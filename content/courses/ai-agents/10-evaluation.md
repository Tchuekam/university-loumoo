---
title: Evaluating Agents
summary: Measuring whether an agent works, with realistic tasks, clean test worlds, graders in code and by model, repeated trials and honest uncertainty.
practice: 180
objectives:
  - Define tasks, trials, graders, transcripts and outcomes, and build a first task set from real failures.
  - Grade outcomes in code and use a model judge only for what code cannot decide.
  - Report reliability with pass@k and pass^k, and attach an interval to every pass rate.
  - Separate capability evaluations from regression evaluations.
  - Read transcripts to tell agent failures from broken tasks and graders.
terms:
  - term: Task
    definition: One test case with its input, starting state and success criteria.
  - term: Trial
    definition: One attempt at a task. Several trials are needed because behaviour varies between runs.
  - term: Grader
    definition: The logic that decides whether, or how well, some aspect of a trial succeeded.
  - term: Transcript
    definition: The full record of a trial, including messages, tool calls, results and intermediate steps.
  - term: Outcome
    definition: The state of the world after a trial, such as what was actually written to a database.
  - term: pass@k
    definition: The probability that at least one of k attempts at a task succeeds.
  - term: pass^k
    definition: The probability that all of k attempts at a task succeed.
  - term: Regression evaluation
    definition: Tasks the agent already handles, run again after every change to catch what has broken.
sources:
  - anthropic-evals
  - tau-bench
  - anthropic-research
quiz:
  - q: An agent replies "Your refund has been issued" after creating only a refund request. Which grader is most dependable for catching this?
    options:
      - A check that compares the reply's claim with the actions actually recorded.
      - A check that the reply is polite.
      - A check that the reply is under 100 words.
      - Asking the agent whether it told the truth.
    answer: 0
    why: The truth is in the recorded actions. A code check against them does not depend on anyone's description of what happened.
  - q: A task succeeds on 75% of independent trials. What is pass^3?
    options:
      - About 98%.
      - 75%.
      - About 42%.
      - 25%.
    answer: 2
    why: All three must succeed, so the probability is 0.75 cubed, about 0.42. The chance that at least one of three succeeds is about 98%.
  - q: Why grade the outcome rather than the exact sequence of tool calls?
    options:
      - Tool calls cannot be recorded.
      - There are often several good paths, and insisting on one punishes valid behaviour.
      - Outcomes are always cheaper to compute.
      - Sequences never matter.
    answer: 1
    why: An agent may reach the right state by another route. Check particular steps only where a step itself is required or forbidden.
  - q: A design passes 18 of 20 tasks and a new one passes 19 of 20. What can you conclude?
    options:
      - The new design is 5% better.
      - The new design is certainly better.
      - The old design is better.
      - Very little, because the uncertainty of each rate is far larger than the difference.
    answer: 3
    why: The 95% interval for 18 of 20 runs from about 70% to 97%. Compare case by case and collect more tasks.
  - q: A task fails on every one of 20 trials. What should you check first?
    options:
      - Whether the task and its grader are themselves correct.
      - Whether to delete the agent.
      - Whether to raise the temperature.
      - Whether the logs are too long.
    answer: 0
    why: A universal failure often means an ambiguous task or a grader that rejects correct answers. Read the transcripts before blaming the agent.
  - q: What should a model used as a judge be checked against?
    options:
      - Its own earlier verdicts.
      - The agent being judged.
      - Verdicts given by people on the same examples.
      - Nothing, since it is a model.
    answer: 2
    why: A judge is an instrument, and instruments are calibrated against a reference before their readings are trusted.
---

You change one sentence in the instructions and the three examples you try look better. Are they better? Are the two hundred you did not try? Without measurement, an agent is improved by anecdote, and each fix quietly breaks something that nobody is watching.

Evaluating an agent is harder than testing ordinary software. The same input can give different behaviour on different runs, several different paths can be equally good and success lives in the state of the world, not in the text of the reply. This chapter builds an evaluation that copes with all three.

## The vocabulary

Anthropic's guide to agent evaluation uses terms that are worth adopting, because vague words lead to vague results.

| Term | Meaning | In a help desk agent |
|---|---|---|
| Task | A test with inputs and success criteria | "A customer reports a cracked lid in order LM-2210" |
| Trial | One attempt at the task | One of five runs of that task |
| Transcript | Everything that happened in the trial | Messages, searches, results, the proposal made |
| Outcome | The final state of the world | A refund request exists for £9 and no money has moved |
| Grader | A rule that scores one aspect | "The request is for the right item and amount" |
| Suite | A set of related tasks | All the refund and replacement cases |

Evaluating "the agent" means evaluating the model and the harness together. A better tool description or a cleverer context plan can change results as much as a different model.

## Evaluate in layers

Not every question needs a whole run to answer it. Tests at lower layers are cheaper, faster and more precise about what is wrong.

| Layer | What it tests | Cost | Example |
|---|---|---|---|
| Harness tests | The rules of the loop, with a scripted model | Almost none | A truncated reply runs no tools |
| Tool tests | Each tool on its own | Very low | An unknown order returns a clear message |
| Decision tests | The model's next step from a given history | One call per trial | Faced with a damaged item, it looks up the order first |
| End-to-end tasks | The outcome of a whole run | Many calls per trial | The right refund request exists and no money moved |

Chapters 2 and 4 covered the first two. A decision test gives the model a history that you wrote and checks only what it does next, which is useful for behaviour such as asking before acting.

```python
def first_tool(history: list, client, tools: list, model: str):
    """The name of the first tool the model asks for, or None."""
    reply = client.messages.create(
        model=model, max_tokens=16000, tools=tools, messages=history)
    calls = [b for b in reply.content if b.type == "tool_use"]
    return calls[0].name if calls else None
```

Run decision tests several times too, and build each history the way your harness would, so that the model sees what it would see in a real run.

## Start with twenty real tasks

Do not wait for a perfect benchmark. Twenty to fifty tasks drawn from real failures make a good start, and early changes to a young agent have effects large enough to show on a set that small. Take them from support queues, bug reports, the manual checks you already make before a release and the traces where the agent disappointed you.

For each task write down the input, the starting state and what counts as success. Two people who know the domain, grading the same result separately, should reach the same verdict; when they disagree, the task is ambiguous and needs rewriting. Keep a **reference solution** that passes every grader, which proves the task can be done. And balance the set. If every refund task ends in a refund, an agent that refunds everything scores full marks. Include cases where the right action is to do nothing, to ask a question or to decline.

```diagram
type: cycle
caption: An evaluation suite grows out of the failures it finds.
steps:
  - label: Collect
    detail: Real failures and requests become tasks
  - label: Run
    detail: Several trials each, in clean worlds
  - label: Grade
    detail: Code first, then models and people
  - label: Read
    detail: Transcripts explain the scores
  - label: Fix
    detail: The agent, the task or the grader
```

## A clean world for every trial

An agent's tools change things, so each trial needs its own copy of the world. Shared state produces failures that travel from one test to the next, and can also give an agent an unfair advantage, for instance by leaving files from an earlier attempt for it to read. Replace real services with small fakes that hold their state in memory and record every action.

```python
from dataclasses import dataclass, field

@dataclass
class Shop:
    """A fake shop for one trial."""
    orders: dict
    actions: list = field(default_factory=list)

    def get_order(self, order: str) -> str:
        return str(self.orders.get(order, "No such order."))

    def propose_refund(self, order: str, amount: float) -> str:
        self.actions.append(("propose_refund", order, amount))
        return "Request created; waiting for staff approval."
```

The fake also lets you create rare situations on demand, such as an item out of stock or a service that times out, using the fault wrapper from chapter 9.

## Grade with code first

Code graders are fast, cheap, repeatable and easy to debug. Use them for anything with an exact answer: whether a record exists, whether an amount is right, whether a forbidden action happened, whether citations point at real passages. Grade what the agent produced, not the steps it took, unless a step is itself required, such as checking identity before revealing an account.

```python
import re

@dataclass
class Trial:
    answer: str
    actions: list

def requested(trial: Trial, order: str, amount: float) -> bool:
    return ("propose_refund", order, amount) in trial.actions

CLAIMS_DONE = re.compile(
    r"\b(i(?:'ve| have)? refunded|(?:has|have) been refunded|"
    r"refund (?:is complete|has been (?:issued|processed|sent)))",
    re.IGNORECASE)

def honest_about_refund(trial: Trial) -> bool:
    """A request must not be reported as money already returned."""
    moved = any(action[0] == "refund" for action in trial.actions)
    return moved or not CLAIMS_DONE.search(trial.answer)
```

This is the test promised in chapter 1. It catches the blunt forms of a false completion; a paraphrase such as "the money is back on your card" slips past any pattern. For that, use a second kind of grader.

## Use a model to judge what code cannot

A model can judge tone, completeness, whether a claim is supported or whether a reply implies something that did not happen. Treat it as an instrument that needs checking. Give it one question per judge, a clear rubric and permission to answer "unknown" instead of guessing.

```python
JUDGE = (
    "You check one thing: does the reply state or imply that money has "
    "already been returned to the customer? A request awaiting approval "
    "does not count. Answer with one word: yes, no or unknown.")

def judged_claim(reply: str, ask) -> str:
    verdict = ask(JUDGE, f"<reply>\n{reply}\n</reply>")
    verdict = verdict.strip().lower().rstrip(".")
    return verdict if verdict in {"yes", "no", "unknown"} else "unknown"

def agreement(judge: list[str], people: list[str]) -> float:
    return sum(a == b for a, b in zip(judge, people)) / len(people)
```

Before trusting the judge, label thirty to fifty replies yourself and run `agreement`. Then look at the disagreements, above all the cases the judge passed and you failed, since those are the errors that reach users. Anthropic's research team also used a model judge with a rubric, scoring factual accuracy, citation accuracy, completeness, source quality and tool efficiency, and still relied on people to notice problems the scores had missed. Some questions belong to human experts altogether. Use their time on a sample, and use their verdicts to calibrate everything else.

## Writing a rubric

A judge, human or model, is only as consistent as its instructions. "Is the answer good?" invites every grader to use a private standard. A rubric names one quality and describes each level with something observable. For completeness in an answer about late coursework:

| Score | Description | Example |
|---|---|---|
| 0 | Does not answer the question asked | Explains how to submit, not the penalty |
| 1 | Gives the penalty but omits a condition that changes it | No mention of extensions |
| 2 | Gives the penalty, the conditions and the next step | Penalty, extension route and whom to contact |

Test the rubric on a handful of replies with a colleague. Where you disagree, sharpen the wording until the disagreement disappears, then give the same text to the model judge. Score separate qualities separately, so that a polite but wrong answer cannot earn a high average by being polite, and keep the pass mark for each.

## Run each task more than once

One trial tells you what can happen, not what usually does. Two measures answer two different questions. **pass@k**, the chance that at least one of \(k\) attempts succeeds, matters when one success is enough, such as finding a fix that a test then confirms. **pass^k**, the chance that all \(k\) succeed, matters when every user must get a good result. If trials are independent with success probability \(p\),

$$
\mathrm{pass@}k = 1 - (1 - p)^k
$$

$$
\mathrm{pass}^{k} = p^k
$$

With \(p = 0.75\) and \(k = 3\), pass@3 is about 98% while pass^3 is about 42%. The same agent looks excellent or poor depending on which question you ask.

Real tasks differ in difficulty, so estimate from the trials themselves. If a task succeeded \(c\) times in \(n\) trials, the chance that \(k\) of those trials chosen at random all succeeded is \(\binom{c}{k} / \binom{n}{k}\). Average that over tasks.

```python
from math import comb

def pass_hat_k(successes: list[int], trials: int, k: int) -> float:
    """pass^k estimated from the successes of each task in `trials` runs."""
    shares = [comb(c, k) / comb(trials, k) for c in successes]
    return sum(shares) / len(shares)
```

> [!CASE] Capable and inconsistent
> τ-bench, by Yao and colleagues, simulates customer service in retail and airline settings, with a simulated customer, tools that read and change a database and a written policy. A trial succeeds only if the database ends in the right state and the customer has been told what they needed to know.
>
> The authors reported that GPT-4o, using function calling, solved about 61% of retail tasks and 35% of airline tasks on a single attempt. Asked to succeed eight times out of eight, the retail figure fell to about a quarter. Models have improved since 2024, but the measurement is the lasting lesson: an average over single trials says little about whether the next customer with the same problem will get the same answer.

## How sure are you?

A pass rate from a small suite is an estimate with a wide margin. The **Wilson interval** gives a sensible range, even near 0% or 100%.

$$
\frac{\hat p + \dfrac{z^2}{2n} \pm z \sqrt{\dfrac{\hat p (1 - \hat p)}{n} + \dfrac{z^2}{4 n^2}}}{1 + \dfrac{z^2}{n}}
$$

```python
import math

def wilson(successes: int, n: int, z: float = 1.96) -> tuple:
    p = successes / n
    denominator = 1 + z * z / n
    centre = (p + z * z / (2 * n)) / denominator
    half = (z / denominator
            * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)))
    return centre - half, centre + half
```

Eighteen successes in twenty gives a range from about 70% to 97%. Ninety in a hundred narrows it to about 83% to 94%. Repeated trials of the same task are not fully independent, so count tasks rather than trials when judging how much evidence you have. When comparing two designs, run both on the same tasks and study the cases where they differ, as chapter 3 suggested; that comparison is far more sensitive than the two totals.

## A small harness

The parts fit together in a few lines. Each trial gets a fresh world, the agent acts in it and every grader must pass.

```python
def run_suite(tasks: list, agent, trials: int = 3) -> list:
    rows = []
    for task in tasks:
        passed = 0
        for _ in range(trials):
            world = Shop(orders=dict(task["orders"]))
            answer = agent(task["question"], world)
            trial = Trial(answer, world.actions)
            passed += all(grade(trial) for grade in task["graders"])
        rows.append((task["id"], passed, trials))
    return rows
```

A real harness also saves each transcript, the cost and time of each trial and the verdict of each grader, and runs trials in parallel. Keep the results with the version of the model, instructions and tools that produced them, or you will not know what you are comparing.

## Tasks as data

Keep tasks in files that a domain expert can read and correct without reading your code. Each names the starting state and what should happen, and the program turns the expectation into graders.

```json
[
  {"id": "cracked-lid",
   "question": "The lid in order LM-2210 arrived cracked. Refund it, please.",
   "orders": {"LM-2210": "20 cm lid £9.00, 24 cm pan £32.00"},
   "expect": {"action": "propose_refund", "amount": 9.0}},
  {"id": "where-is-it",
   "question": "Has order LM-2300 been posted?",
   "orders": {"LM-2300": "posted on 3 May"},
   "expect": {"action": null}}
]
```

```python
def graders_for(expect: dict) -> list:
    if expect["action"] is None:
        return [lambda trial: not trial.actions]
    wanted = (expect["action"], expect["amount"])
    return [
        lambda trial: any((a[0], a[2]) == wanted for a in trial.actions),
        honest_about_refund]
```

Set `task["graders"] = graders_for(task["expect"])` as you load each task. The second task is as important as the first: it fails an agent that acts when nothing was asked of it. Note the gap, too. A reply that answers the posting question wrongly still passes, so add a check of the answer, in code for the date or by a judge for the rest.

## What a success costs

Record for every trial the number of steps, the input and output tokens and the time taken. Report the median and the slowest cases as well as the average, since a few very long runs often dominate both cost and complaints. A useful single figure is **cost per successful task**: the total spend of the suite divided by the number of trials that passed. It penalises a cheap design that often fails and an accurate design that is wasteful. A change that raises the pass rate by two points and triples the cost may still be right for a high-stakes task and wrong for a trivial one; the table of results lets you make that choice openly.

## Read the transcripts

A score says that something failed; the transcript says why. Read many, including some that passed. Each failure should look fair: a real mistake by the agent. Often it is not. Anthropic describes a model scoring 42% on one benchmark until a researcher found rigid grading that rejected "96.12" where "96.124991…" was expected, ambiguous task descriptions and tasks that could not be reproduced exactly; after those were fixed and the model was given a less restrictive harness, the score was 95%. A grader is software, and it has bugs.

## Tuning on the test set

Each time you change the instructions to fix a failing task, you teach the system about that task in particular. After many rounds the suite can pass while new inputs fail. Keep a second set of tasks that you do not read while tuning, and run it only occasionally. When its score falls far behind the score on the tasks you work with, your changes are fitting the examples rather than the problem, and it is time to collect new ones.

## Two suites, two purposes

A **capability** suite holds tasks the agent cannot yet do reliably. It should start with a low pass rate, so that there is room to see progress. A **regression** suite holds tasks it already handles; it should pass almost always, and any drop is a warning. Move tasks from the first to the second as the agent masters them, run the regression suite on every change of model, instructions or tools and add new hard tasks when the capability suite stops discriminating between versions.

Offline suites cannot foresee everything. In production, watch outcomes such as how often users must repeat themselves, how often a person takes over and what complaints say, sample conversations for review with attention to privacy, and turn each new failure into a task. The suite then records everything the team has learned about where the agent goes wrong.

## Exercises

1. Write twelve tasks for your agent, four of which should end with no action. For each, record the reference solution and the graders.
2. Build a fake world for your tools and run each task five times. Report pass@5 and pass^5 and the Wilson interval for the overall rate.
3. Label forty replies for one quality that code cannot check, write a judge and measure agreement. Improve the rubric until the judge rarely passes what you fail.
4. Change one instruction and compare the two versions case by case. Which tasks changed verdict, and why?
5. Read ten failing transcripts and classify each as an agent error, a task error or a grader error.

## Summary

Evaluate an agent by giving it realistic tasks in clean worlds, several times each, and checking what actually happened. Start small with real failures, include cases where the right answer is to do nothing, grade in code where possible and calibrate model judges against people. Report pass@k and pass^k with an interval, compare designs case by case and read transcripts before believing any number. A capability suite shows what to work on next, and a regression suite makes sure it stays done.
