---
title: Workflow Patterns and Planning
summary: Five ways to keep code in charge of a task, three ways an agent plans and corrects itself, and how to choose between them with evidence.
practice: 90
objectives:
  - Choose between chaining, routing, parallel calls, orchestrator and workers, and an evaluator loop for a given task.
  - Implement these patterns in plain Python, with checks written in code wherever a rule can be stated.
  - Explain how reasoning and action interleave in the ReAct pattern and what its published results show.
  - Decide when an agent should write a plan first, and keep that plan honest as results arrive.
  - Use reflection on a failed attempt without letting a model be the only judge of its own work.
terms:
  - term: Prompt chaining
    definition: A fixed sequence of model calls in which each call works on the output of the one before.
  - term: Gate
    definition: A check, ideally written in ordinary code, that stops a chain when an intermediate result is not good enough to continue.
  - term: Routing
    definition: Classifying an input and sending it to the prompt, model or process designed for that class.
  - term: Parallelization
    definition: Running several model calls at once, either on different parts of a task (sectioning) or repeatedly on the same one (voting).
  - term: Orchestrator and workers
    definition: A pattern in which one model call decides at run time how to split a task, other calls carry out the parts and the results are combined.
  - term: Evaluator and optimizer
    definition: A loop in which one call produces a draft and another judges it against stated criteria until it passes or a limit is reached.
  - term: ReAct
    definition: A prompting method that interleaves written reasoning with actions and their observations.
  - term: Reflection
    definition: Turning the outcome of a failed attempt into written advice that is included in the next attempt.
sources:
  - anthropic-agents
  - react
  - plan-solve
  - reflexion
quiz:
  - q: A marketing team always wants the same three things from a product sheet, in order; a summary, then a translation of the summary, then a length check. Which design fits best?
    options:
      - An agent with access to a translation tool.
      - A prompt chain with a gate.
      - An orchestrator that invents subtasks.
      - Three voters on the same question.
    answer: 1
    why: The steps and their order are known in advance, so code should fix them. The length rule is a natural gate written in code.
  - q: What distinguishes orchestrator and workers from simple parallel calls?
    options:
      - The workers must use a smaller model.
      - The calls run one at a time.
      - The subtasks are decided at run time from the input instead of being written in advance.
      - The results are never combined.
    answer: 2
    why: Both fan work out. The difference is who decides how to split it.
  - q: An evaluator loop keeps approving weak drafts. What is the most reliable first fix?
    options:
      - Give the evaluator specific, checkable criteria, and check in code whatever can be checked in code.
      - Raise the number of rounds to fifty.
      - Ask the writer to be more confident.
      - Remove the evaluator and trust the first draft.
    answer: 0
    why: A vague judge produces vague judgments. Concrete criteria and deterministic checks give the loop something real to improve against.
  - q: In the published ReAct experiments on HotpotQA, how did ReAct compare with chain-of-thought reasoning alone?
    options:
      - It was far better in every configuration.
      - It could not be measured.
      - It doubled the score.
      - On its own it scored slightly lower, and combining the two did best.
    answer: 3
    why: Interleaving action with reasoning reduced some errors and introduced others. The strongest results combined the two, which is a reminder to measure rather than assume.
  - q: Why is a passing test suite a better reflection signal than the model's opinion of its own answer?
    options:
      - Tests are cheaper to write than prompts.
      - The signal comes from outside the model, so it does not share the model's blind spots.
      - Models cannot read their own output.
      - Tests remove the need for a step budget.
    answer: 1
    why: A model that misunderstood the task may approve its own misunderstanding. An external check does not.
  - q: A step in an agent's plan turns out to be impossible. What should the agent do?
    options:
      - Mark it done and continue.
      - Stop without explanation.
      - Record what was found, revise the plan and say so.
      - Repeat the step until the budget runs out.
    answer: 2
    why: A plan is a hypothesis about the work. It should change when the evidence does, visibly, so that a person can follow what happened.
---

Chapter 2 gave the model the wheel. This chapter asks how often you should, and what to do when you keep it. A great many useful systems are a handful of model calls arranged by ordinary code. They are cheaper than agents, easier to test and behave the same way today as they did yesterday.

Five arrangements come up again and again. Anthropic's engineers, writing about the systems they had seen succeed in production, described them as composable patterns and advised adding complexity only when simpler designs fall short. After the five, the chapter turns back to agents and to three techniques they use to plan and to recover: reasoning between actions, planning ahead and reflecting on failure.

Every example in the first half uses one small helper. It makes a single call, refuses to treat a cut-off reply as an answer and returns text.

```python
import os
import anthropic

client = anthropic.Anthropic()
MODEL = os.environ["AGENT_MODEL"]

def ask(system: str, text: str, client=client) -> str:
    response = client.messages.create(
        model=MODEL, max_tokens=16000, system=system,
        messages=[{"role": "user", "content": text}])
    if response.stop_reason != "end_turn":
        raise RuntimeError(f"Stopped early: {response.stop_reason}")
    return "".join(b.text for b in response.content if b.type == "text")
```

| Pattern | Who decides the path | Reach for it when |
|---|---|---|
| Prompt chaining | Code, fixed order | A task splits cleanly into steps that are each easier than the whole |
| Routing | A model picks a branch | Inputs fall into distinct kinds that deserve different handling |
| Parallelization | Code, fixed fan-out | Parts are independent, or one judgment should be taken several times |
| Orchestrator and workers | A model decides the parts | The subtasks cannot be known before seeing the input |
| Evaluator and optimizer | Code loops until a check passes | Clear criteria exist and feedback measurably improves drafts |

## Prompt chaining

A chain trades time for accuracy. Instead of asking for everything at once, you ask for one thing, check it and feed it to the next call. Each call has a narrower job, which models do better, and each boundary is a place to inspect the work.

```diagram
type: flow
caption: A chain with a gate. The check between the calls is ordinary code and cannot be persuaded.
steps:
  - label: Extract the facts
    detail: A model call lists dates, amounts and names
  - label: Gate
    detail: Code confirms that every date in the notes survived
  - label: Write the announcement
    detail: A second call writes from the checked facts only
```

Here is the chain for a university announcement written from a meeting's rough notes.

```python
import re

DATE = r"\d{1,2} [A-Z][a-z]+ \d{4}"

def announce(notes: str) -> str:
    facts = ask("List the key facts in these notes, one per line. "
                "Copy dates and amounts exactly.", notes)
    lost = [d for d in re.findall(DATE, notes) if d not in facts]
    if lost:
        raise ValueError(f"The outline lost these dates: {lost}")
    return ask("Write a 120-word announcement using only these facts.",
               facts)
```

The gate is the important line. A date is something code can find and compare, so code should, not a second model asked whether the first one did well. When the gate fails you can retry, fall back to a person or stop. What you should not do is carry on and hope.

## Routing

A router reads the input, assigns it to a category and lets a specialised path take over. A university help desk is a typical case: a question about fees, a question about the timetable and a broken sign-in need different instructions, different data and sometimes different models. Simple categories can go to a small, fast model while difficult ones go to a stronger one.

```python
ROUTES = {
    "fees": "You answer questions about tuition fees and payments.",
    "timetable": "You answer questions about class times and rooms.",
    "technical": "You help with sign-in and software problems.",
}

def route(question: str) -> str:
    label = ask(f"Reply with one word: {', '.join(ROUTES)} or other.",
                question).strip().lower()
    return label if label in ROUTES else "other"

def answer(question: str) -> str:
    label = route(question)
    if label == "other":
        return "I have passed your question to a member of staff."
    return ask(ROUTES[label], question)
```

Two details carry the design. The label is compared with a fixed set, so an unexpected reply becomes `other` instead of an error or a wrong branch. And there is always an exit to a person. Measure the router separately from the answers: a confusion table of true category against chosen category tells you where to improve the classifier's instructions.

## Running calls in parallel

When parts of a task do not depend on one another, run them at the same time. **Sectioning** gives each call a different question. **Voting** asks the same question several times and takes the majority.

```python
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

ASPECTS = {
    "facts": "List factual claims that need a source.",
    "tone": "List sentences that are unclear or unfriendly.",
    "privacy": "List any personal data that should be removed.",
}

def review(document: str) -> dict[str, str]:
    with ThreadPoolExecutor() as pool:
        jobs = {name: pool.submit(ask, prompt, document)
                for name, prompt in ASPECTS.items()}
        return {name: job.result() for name, job in jobs.items()}

def vote(system: str, text: str, voters: int = 3) -> str:
    with ThreadPoolExecutor(max_workers=voters) as pool:
        replies = pool.map(lambda _: ask(system, text).strip().lower(),
                           range(voters))
        winner, count = Counter(replies).most_common(1)[0]
    return winner if count > voters // 2 else "no majority"
```

A separate call for each concern often beats one long instruction, because each call attends to one thing. Voting is useful where a single judgment is noisy. If each of three voters were wrong independently with probability 0.2, the majority would be wrong only when at least two are:

$$
3 \times 0.2^{2} \times 0.8 + 0.2^{3} = 0.104
$$

The error halves. In practice the gain is smaller, because copies of one model tend to make the same mistakes on the same inputs, and the cost triples. Measure both before adopting it.

## Orchestrator and workers

Sometimes the split cannot be written down in advance. Asked to update a course handbook after a policy change, the system does not know which sections are affected until it has read the policy. An **orchestrator** call reads the request and produces the list of subtasks; **worker** calls carry them out; a final step combines the results.

```diagram
type: tree
caption: The orchestrator decides the branches after reading the request. A different request would grow a different tree.
root:
  label: Orchestrator
  detail: Reads the new attendance policy and plans the work
  children:
    - label: Worker
      detail: Rewrite the assessment section
    - label: Worker
      detail: Rewrite the absence procedure
    - label: Worker
      detail: Update the student checklist
```

The pattern looks like sectioning, and the difference is who chooses the sections. That freedom needs limits. Ask the orchestrator for a short list in a fixed format, reject lists longer than you are willing to pay for and give each worker a complete brief, because a worker sees only what it is sent. Chapter 8 returns to this pattern when each worker becomes an agent with tools of its own.

## Evaluator and optimizer

The last workflow is a loop: one call writes, another judges, and the writer revises until the judge is satisfied or the rounds run out. It works when two things are true. The criteria can be stated clearly, and feedback actually improves the next draft. A person revising with an editor meets both conditions; asking a model to "make it better" meets neither.

```python
def improve(task: str, max_rounds: int = 3) -> tuple[str, bool]:
    draft = ask("Complete the task.", task)
    for _ in range(max_rounds):
        verdict = ask(
            "You are a strict reviewer. If the draft meets every "
            "requirement of the task, reply PASS. Otherwise list fixes.",
            f"TASK:\n{task}\n\nDRAFT:\n{draft}")
        if verdict.strip().upper().startswith("PASS"):
            return draft, True
        draft = ask("Revise the draft to address the review.",
                    f"TASK:\n{task}\n\nDRAFT:\n{draft}"
                    f"\n\nREVIEW:\n{verdict}")
    return draft, False    # best effort, and the caller must be told
```

The function returns whether the draft passed. A loop that silently hands back its last attempt teaches its users to trust text that no check approved. Whatever can be checked in code, such as word limits, required headings, valid JSON or passing tests, should be checked in code before a model is asked for an opinion.

## Reasoning between actions

Now give control back to the model. An early and influential account of how to do it well is **ReAct**, short for reasoning and acting, published by Yao and colleagues. The idea is that a model should write down what it is thinking between actions: what it knows, what is missing and what to try next. Each action returns an observation, which the next thought can use.

```diagram
type: trace
caption: The ReAct pattern on a two-part question. Written reasoning explains each action and reacts to each observation.
turns:
  - who: Question
    say: Is the lecturer for the statistics module also teaching anything on Friday?
  - who: Model
    say: I need the lecturer's name first, so I will look up the module.
  - who: Model
    call: get_module("statistics")
  - who: Tool
    result: "STA 210, lecturer: Dr Mbeki"
  - who: Model
    say: Now I can search the timetable for Dr Mbeki on Friday.
  - who: Model
    call: find_sessions(lecturer="Mbeki", day="Friday")
  - who: Tool
    result: no sessions
  - who: Model
    say: No. Dr Mbeki teaches STA 210 and has no session on Friday.
```

The original method drove this with example transcripts in the prompt and parsed lines beginning "Thought:" and "Action:" out of plain text. Modern model APIs return tool requests as structured blocks, as you saw in chapter 2, and many models reason before acting without being asked. The plumbing has changed; the principle has not. An agent does better when it can think about each result before choosing the next step, and you do better when you can read that thinking in the trace. Treat the written reasoning as a helpful clue rather than a faithful record of why the model acted.

> [!CASE] What reasoning alongside action bought, and what it did not
> The ReAct authors compared their method with reasoning alone (chain of thought) and acting alone. On HotpotQA, a set of questions that need several facts from Wikipedia, reasoning alone scored 29.4 on exact match, acting alone 25.7 and ReAct 27.4. ReAct on its own was not the best. Combining it with several sampled chains of thought, using one to back up the other, did best at 35.1.
>
> On ALFWorld, a text game in which an agent carries out household tasks, the picture was different. ReAct succeeded on 71% of tasks against 45% for acting without reasoning, and far ahead of the imitation-learning baseline the authors compared with.
>
> The lesson is not that one method wins. Reasoning helped most where a long chain of actions had to stay on course, and helped least where the model's own knowledge was already doing most of the work. These results are from 2022 models; the habit of comparing a design against simpler baselines on your own task is what carries over.

## Planning ahead

Reasoning one step at a time can drift. For longer tasks, ask for a plan first. **Plan-and-Solve** prompting, studied by Wang and colleagues for reasoning problems, asks a model to devise a plan and then carry it out, which reduced errors from skipped steps in their experiments. Agents borrow the same idea: draw up a list of steps, execute them and revise the list as results arrive.

A plan is most useful when it is data that the program can see, not a paragraph lost in the history. Give the agent a tool that records its plan, and another that marks a step complete only with evidence.

```python
PLAN: list[dict] = []

def set_plan(steps: list[str]) -> str:
    PLAN[:] = [{"step": s, "done": False, "evidence": ""} for s in steps]
    return show_plan()

def finish_step(number: int, evidence: str) -> str:
    if not 1 <= number <= len(PLAN):
        raise ValueError(f"There is no step {number}.")
    if not evidence.strip():
        raise ValueError("Say what shows that this step is done.")
    PLAN[number - 1].update(done=True, evidence=evidence)
    return show_plan()

def show_plan() -> str:
    return "\n".join(
        f"{n}. [{'x' if s['done'] else ' '}] {s['step']}"
        for n, s in enumerate(PLAN, start=1))
```

The evidence requirement is a small piece of honesty built into the tool. A model can still write weak evidence, but a reviewer can now see it, and an evaluator can check it. Coding agents keep task lists for the same reason: the list survives a long run, shows progress to the person waiting and makes it obvious when a step was skipped. Revising the plan is expected, not a failure. A plan that cannot change is a workflow that the model wrote.

## Reflection and retrying

When an attempt fails and the failure can be detected, the next attempt can learn from it. **Reflexion**, proposed by Shinn and colleagues, has the agent turn the signal from its environment, such as failing tests or a lost game, into a short written lesson that is placed in the context of the next try. No model is retrained. In their experiments on the HumanEval programming problems, the method solved 91% of tasks on the first counted submission, compared with 80% for the strongest model they compared against.

```python
def solve(task: str, attempt, check, max_tries: int = 3) -> str:
    lessons: list[str] = []
    for _ in range(max_tries):
        answer = attempt(task, lessons)
        passed, report = check(answer)
        if passed:
            return answer
        lessons.append(ask(
            "In two sentences, say what to do differently next time.",
            f"TASK: {task}\nATTEMPT: {answer}\nCHECK FAILED: {report}"))
    raise RuntimeError("No attempt passed the check.")
```

The `check` argument matters more than the rest of the function. It should be something the model cannot talk its way past: a test run, a schema validation, a balance that must sum to zero. If the only judge is the model that produced the answer, a confident mistake survives every round. Note also what the loop costs: up to three attempts and two reflections, so measure whether the extra passes earn their price on your task.

## When a step fails

A chain of four calls has four places to fail. The service can be unavailable, a reply can be cut off, a gate can reject the output or a later step can discover that an earlier one was wrong. Decide for each boundary what happens before it happens.

The choices are few. **Retry** suits faults that are likely to differ next time, such as a busy service or a reply that broke the required format; tell the model what the gate objected to, so the second attempt has something to work with. **Fall back** to something simpler that is safe: a fixed template, a cached answer or a plain statement that the task could not be completed. **Escalate** to a person when a wrong result would be costly. What to avoid is the silent fallback, in which a failed step returns an empty string and the next call writes confidently around the gap.

```python
def ask_checked(system: str, text: str, problems,
                attempts: int = 2) -> str:
    feedback = ""
    for _ in range(attempts):
        reply = ask(system, text + feedback)
        found = problems(reply)
        if not found:
            return reply
        feedback = f"\n\nYour last reply had these problems: {found}"
    raise ValueError(f"Still failing after {attempts} attempts: {found}")
```

Here `problems` is a function that returns a description of what is wrong, or an empty string. It might check a word limit, parse JSON or compare totals. Keep the input and output of every step as you go. When the fourth call fails you can run it again alone instead of paying for the first three, and when a final result is wrong you can see which step introduced the error. For work that runs longer than a few seconds, write these records to disk; chapter 9 builds checkpoints on the same idea.

## Choosing and combining

Patterns compose. A router can send hard cases to an agent; a chain can end in an evaluator loop; an agent's tool can itself be a chain. Start from the simplest design that could work and move down this list only when measurement shows the need.

| Design | Predictability | Typical cost | Add it when |
|---|---|---|---|
| One call | Highest | One request | It is the starting point |
| Chain or router | High | A few requests | One prompt handles some inputs or steps badly |
| Parallel or evaluator loop | Moderate | Several requests | Accuracy matters more than speed and you can measure it |
| Orchestrator and workers | Lower | Many requests | The subtasks depend on the input |
| Agent | Lowest | Open-ended, within a budget | The path depends on what is discovered |

> [!EXAMPLE] Designing an enquiry system
> A university receives several hundred emails a week about entry requirements, deadlines and fees, and a few that are complaints or appeals. Begin with a router. Each common category gets a chain that fetches the relevant official page, drafts a reply and checks in code that every date and amount in the draft appears on that page. Complaints and appeals go straight to a person with no drafted reply, because judgment and tone matter there and mistakes are expensive.
>
> An evaluator loop for tone is tempting. First measure whether staff actually rewrite the drafts for tone, and add the loop only if they do. Nothing here needs an agent. If one category later turns out to require searching several systems, that branch alone can become an agent while the rest stay as they are.

## Proving that a pattern helps

Every pattern in this chapter costs more calls than a single prompt. The only way to know whether the extra calls buy anything is to compare designs on the same inputs. Collect inputs that look like real ones, awkward ones included, and write down what a good result must contain for each. A few dozen will reveal large differences; detecting small ones takes hundreds.

```python
def compare(designs: dict, cases: list, good) -> dict:
    results = {}
    for name, design in designs.items():
        results[name] = [good(design(text), expected)
                         for text, expected in cases]
        print(f"{name:8} {sum(results[name])}/{len(cases)} passed")
    return results
```

Look past the totals. The informative comparison is case by case: which inputs did the second design fix, and which did it break? A change from 24 passes to 27 may hide five cases fixed and two broken, and those two tell you what to repair. Record cost and time beside each score, because a design that is slightly better and five times dearer may not be the one you want. Chapter 10 turns this habit into a proper evaluation harness with repeated runs and honest uncertainty.

## Exercises

1. Take a task you know well, such as screening applications or preparing a weekly report, and draw it as a chain. Mark each gate and say whether code or a model checks it. Explain any gate that needs a model.
2. Build the help-desk router with twenty test questions, including five that belong to no category. Report a confusion table and describe the worst confusion.
3. Run `vote` with three voters on thirty yes-or-no questions with known answers. Compare its error rate and cost with a single call. Does the gain match the independence formula?
4. Add `set_plan` and `finish_step` to your agent from chapter 2 and give it a question that needs at least three notes. Read the trace: did the plan change, and was the evidence convincing?
5. Write a task for `solve` whose check is a set of unit tests. Record how often the second and third attempts succeed after a failed first one.

## Summary

Workflows keep the path in code. Chaining splits a task and checks between steps, routing sends each kind of input its own way, parallel calls divide or repeat work, an orchestrator decides the parts at run time and an evaluator loop revises until a stated standard is met. Inside agents, interleaved reasoning helps each step respond to the last result, an explicit plan keeps long work coherent and reflection turns a detected failure into advice for the next try. The common thread is evidence: gates and checks in code where possible, a measured comparison with a simpler design, and an honest report when the standard was not met.
