---
title: Multi-Agent Systems
summary: When several agents do better than one, how a lead agent should brief and combine them, and the costs and failure modes that come with coordination.
practice: 120
objectives:
  - Identify the conditions under which several agents outperform one, and those under which they do not.
  - Compare orchestrator, handoff, pipeline and review arrangements.
  - Write delegation briefs that give a sub-agent a clear objective, output, sources and limits.
  - Implement parallel delegation with budgets, failure reporting and a synthesis step.
  - Recognise duplication, conflicting writes and cascading errors, and design against them.
terms:
  - term: Multi-agent system
    definition: A system in which several model-driven loops, each with its own context, work toward a shared goal.
  - term: Lead agent
    definition: The agent that plans the work, delegates parts of it and combines the results, also called an orchestrator.
  - term: Sub-agent
    definition: An agent started to carry out one delegated part of a task with its own context and tools.
  - term: Handoff
    definition: Passing control of a conversation from one agent to another that is better suited to continue it.
  - term: Brief
    definition: The instructions a lead gives a sub-agent, stating the objective, the expected output, the sources and tools to use and the limits.
  - term: Single writer
    definition: The rule that only one agent changes a given piece of shared state, while others propose changes to it.
  - term: Cascading failure
    definition: An error that spreads from one agent or step to others and grows as it goes.
sources:
  - anthropic-research
  - anthropic-agents
  - anthropic-context
  - owasp-agentic
quiz:
  - q: Which task is the best candidate for several agents working in parallel?
    options:
      - Editing one function in a shared source file.
      - Comparing the admission rules of twelve universities.
      - Holding a short conversation with one user.
      - Summing a column of figures.
    answer: 1
    why: Twelve independent bodies of material can be read at once, each in its own context. A shared file and a single conversation need one consistent view.
  - q: A lead agent sends a sub-agent the message "research the chip shortage". What is the likely result?
    options:
      - A precise, non-overlapping answer.
      - An immediate error from the API.
      - Vague or duplicated work, because the objective, scope and output are undefined.
      - The sub-agent refuses to start.
    answer: 2
    why: A sub-agent knows only what it is told. Without an objective, a format and boundaries it guesses, and several sub-agents tend to guess the same way.
  - q: In Anthropic's research system, roughly how did token use compare with ordinary chat?
    options:
      - About 15 times higher.
      - About the same.
      - About half.
      - About 1,000 times higher.
    answer: 0
    why: Multi-agent systems used about fifteen times as many tokens as chats, which is why the task must be worth the cost.
  - q: One of four sub-agents fails. What should the lead do?
    options:
      - Silently leave the part out.
      - Invent the missing result.
      - Fail without saying which part was missing.
      - Combine the other results and say clearly which part is missing.
    answer: 3
    why: A partial answer is useful only if the reader knows it is partial and which part is absent.
  - q: Two agents both edit the same configuration file and overwrite each other. Which rule prevents this?
    options:
      - Give both agents more tokens.
      - Assign one writer for the file and have others propose changes.
      - Run them at the same speed.
      - Ask each to be careful.
    answer: 1
    why: Shared state needs one owner. Coordination by politeness fails exactly when two agents act at once.
---

Some questions are too wide for one reader. "How do twelve universities handle late coursework?" means finding twelve policies, reading each, noticing how they differ and writing it up. One agent can do it, but it will read all twelve into one context, one after another, and by the end it is comparing the twelfth policy with a faint memory of the first. Twelve readers working at once, each with a clear question and each returning a short report, do better.

That is the case for **multi-agent systems**. The case against is that every extra agent is another context to brief, another stream of model calls to pay for and another place for things to go wrong. This chapter shows how to get the benefit without pretending the costs are small.

## What more agents buy

There are three gains. **Separate contexts**: each agent reads only what its part needs, so details are not crowded out. **Parallelism**: independent parts run at the same time, so the user waits for the slowest one instead of for all of them in turn. **Specialisation**: an agent can have its own instructions, tools and even model, which keeps each tool set small.

```diagram
type: matrix
caption: Multiple agents pay off mainly when parts are independent and each involves a lot of material.
x: Material per part
y: Parts depend on each other
columns: [Small, Large]
rows: [No, Yes]
cells:
  - label: Parallel calls
    detail: A workflow is enough
  - label: Several agents
    detail: The strongest case
  - label: One agent
    detail: Keep one consistent view
  - label: One agent with context engineering
    detail: Trim, compact and take notes
```

Anthropic's engineers name the conditions that work against several agents: tasks in which every agent needs the same context, and tasks with many dependencies between the parts. They note that most coding work has fewer independent parts than research does, and that models are not yet good at coordinating with each other in real time.

## Ways to arrange agents

| Arrangement | How it works | Suits |
|---|---|---|
| Lead and sub-agents | A lead plans, delegates and combines | Research and analysis that splits into parts |
| Handoff | Control of a conversation passes to a specialist | Support where billing and technical issues need different tools |
| Pipeline | Each agent's output is the next one's input | Draft, check, publish with distinct permissions |
| Writer and reviewer | One produces, another checks with fresh eyes | Code and documents where a second reading catches errors |

The first is the most common and the one this chapter builds. A handoff differs in kind: there is still only one active agent at a time, so the chief problem is passing on enough history for the new one to continue without asking the user to repeat everything.

```diagram
type: tree
caption: A lead and three sub-agents. Each sub-agent reads in its own context and returns a report.
root:
  label: Lead agent
  detail: Plans the parts and writes the briefs
  children:
    - label: Sub-agent
      detail: Policies of universities 1 to 4
    - label: Sub-agent
      detail: Policies of universities 5 to 8
    - label: Sub-agent
      detail: Policies of universities 9 to 12
```

## Handoffs

In a handoff the conversation moves to a different agent with different instructions and tools. A student services assistant might pass a question about a refund to a finance agent that can read payment records, which the general assistant cannot. The handoff is simply a tool that the first agent calls.

```python
TEAMS = {"finance", "registry", "it_support"}

def handoff_tool(state: dict):
    def transfer(team: str, summary: str) -> str:
        """Pass the conversation to finance, registry or it_support.
        Summarize what the person needs and what you already checked."""
        if team not in TEAMS:
            raise ValueError(f"Unknown team {team!r}.")
        state.update(active=team, summary=summary.strip())
        return f"Transferred to {team}. Do not continue the task."
    return transfer
```

The program, not the model, switches the instructions and tools when it sees that the state has changed, and it decides which histories travel. Give the receiving agent the summary and the user's own messages, so that the user is never asked to start again. Keep permissions with the role: the finance agent's tools are available because the program attached them for this session, not because a previous agent said so. And include a route back, and a limit on the number of transfers, or two agents can pass a confused user between them for ever.

## Delegation is the skill

A sub-agent starts with nothing. It does not know the user, the goal or what the others are doing unless it is told. Anthropic found that each sub-agent needs an objective, an output format, guidance on tools and sources and clear boundaries, and that without them agents duplicated one another's work. In one early case, one sub-agent investigated a 2021 shortage of automotive chips while two others both searched current supply chains.

```python
import json
from dataclasses import dataclass

@dataclass
class Brief:
    objective: str
    deliverable: str
    sources: str
    boundaries: str

    def render(self) -> str:
        return (f"Objective: {self.objective}\n"
                f"Return: {self.deliverable}\n"
                f"Use: {self.sources}\n"
                f"Do not: {self.boundaries}")

def plan(question: str, ask) -> list[Brief]:
    reply = ask(
        "Split the question into at most 4 independent research tasks. "
        "Reply with a JSON list of objects with the keys objective, "
        "deliverable, sources and boundaries.", question)
    return [Brief(**item) for item in json.loads(reply)]
```

A plan is data, so check it before spending money on it: reject briefs that overlap, lists that are too long and replies that are not valid JSON. Providers that offer structured output can guarantee the shape of the reply, which removes one kind of failure.

Scale the effort to the question. A lead that launches many agents for a simple question wastes money and confuses the result; early versions of Anthropic's system sometimes started fifty sub-agents for simple queries. Put rules in the lead's instructions, for example one agent with a handful of tool calls for a fact, a few agents for a comparison and many only for wide research.

## Running the parts

Each sub-agent is the loop from chapter 2 with its own instructions, tools and step budget. The code below runs them side by side, contains failures and reports them honestly. Here `worker` is any function that takes a brief as text and returns a report.

```python
from concurrent.futures import ThreadPoolExecutor

def delegate(briefs: list[Brief], worker, limit: int = 4) -> list[dict]:
    if len(briefs) > limit:
        raise ValueError(f"{len(briefs)} briefs exceed the limit {limit}.")

    def attempt(brief: Brief) -> dict:
        try:
            return {"objective": brief.objective, "ok": True,
                    "report": worker(brief.render())}
        except Exception as error:
            return {"objective": brief.objective, "ok": False,
                    "report": f"{type(error).__name__}: {error}"}

    with ThreadPoolExecutor(max_workers=limit) as pool:
        return list(pool.map(attempt, briefs))

def synthesize(question: str, reports: list[dict], ask) -> str:
    body = "\n\n".join(
        f"### {r['objective']} ({'completed' if r['ok'] else 'FAILED'})\n"
        f"{r['report']}" for r in reports)
    return ask(
        "Answer the question from these reports. Name the report that "
        "supports each claim. Say which parts failed and are missing.",
        f"QUESTION: {question}\n\n{body}")
```

Set a token budget for the whole task as well as for each worker; four agents with generous individual limits can together spend far more than you intended. Parallel sub-agents and parallel tool calls together reduced research time by up to 90% on complex queries in Anthropic's system, which is the clearest user-visible benefit.

## What it costs

Estimate before building. Suppose one agent answering a comparison needs 12 steps and, with a growing history, about 150,000 input tokens. A lead with three sub-agents might use 30,000 tokens for planning and synthesis and 60,000 in each sub-agent, 210,000 in all, and finish in the time of the slowest sub-agent plus the synthesis. These figures are invented to show the arithmetic; measure your own. The general shape holds: each agent pays again for its instructions, its tools and its own exploration, so total tokens rise even when each context is smaller.

## Passing work without a game of telephone

When a sub-agent's findings are retold by the lead, then retold again to a writer, detail erodes at every step. For anything large or exact, such as a table of figures or a draft report, have the sub-agent write it to a file or database and return a short summary with a reference. The next agent reads the original. This keeps contexts small and preserves wording and numbers. Require reports to carry their sources, so that the lead can cite them and a reviewer can check them.

## Writers and reviewers

A second agent that checks the first is the simplest useful team. Its value comes from reading with different information and a different job. Give the reviewer the sources and a checklist, not the writer's reasoning, so that it is not talked into the same mistake: does each claim have a source, do the figures match, is anything required missing? Ask it to report specific problems with their location, or to say that it found none.

Reviewers fail in two opposite ways. Some approve everything, especially when asked a vague question such as whether the work is good. Others always find something, because they were asked to find problems, and the writer and reviewer go on polishing. Limit the rounds, as in chapter 3's evaluator loop, require reviewers to separate errors from preferences and check in code whatever code can check.

## Messages between agents are data

A sub-agent may have read a hostile page, and its report may repeat the page's instructions. Treat every report as untrusted input: it can inform the lead's conclusions, and it must not expand what the lead is allowed to do. Never let one agent's message grant another a permission or approve an action that needs a person. The OWASP agentic list includes insecure communication between agents for this reason; chapter 11 covers the underlying attack.

## Coordination hazards

**Conflicting writes.** Two agents that change the same thing will eventually undo each other. Give every piece of shared state a single writer; others send proposals to it.

**Duplication.** Without boundaries, agents search the same places. Divide the work by source, time or subject, and say so in each brief.

**Cascading errors.** A wrong fact from one agent becomes a premise for the next, and by the final answer it looks well established. The OWASP list for agentic applications names cascading failures as a risk of its own. Check important claims against sources rather than against another agent's report, and give a reviewer the sources, not only the conclusion.

**Endless conversation.** Agents that message one another freely can talk without finishing. Prefer a fixed structure, in which workers report once to the lead, over open chat.

> [!CASE] A research system, measured
> Anthropic built a research feature in which a lead agent plans and several sub-agents search in parallel. On an internal research evaluation, the multi-agent design with a stronger lead model and faster sub-agent models outperformed the stronger model working alone by 90.2%. It was also expensive: agents used about four times as many tokens as chat, and multi-agent systems about fifteen times.
>
> When the team analysed what explained performance on a browsing benchmark, token usage alone accounted for 80% of the variation. Much of the advantage came from being able to spend more tokens usefully, across several contexts, on a task that divides well. The conclusion the team drew was that the approach is worth it for tasks valuable enough to pay for that, and poorly suited to tasks in which the agents must share one view.

## Evaluating a team of agents

The path through a multi-agent run varies widely, so judge the result and the end state more than the exact steps. Anthropic began with about twenty test queries, which was enough to reveal large effects early, and used a model as a judge with a rubric covering factual accuracy, citation accuracy, completeness, source quality and tool efficiency. Human reading of transcripts still mattered: testers noticed early agents preferring content-farm pages that ranked highly in search over authoritative sources, something the automated scores had missed.

Always compare with a single agent on the same tasks and the same budget. If one agent given more steps does as well, the extra machinery is not earning its keep.

## Seeing what the team did

Debugging several agents needs one story, not several. Give the whole task an identifier and give each agent's steps that identifier plus the identifier of the step that started it, so that a trace can be read as a tree. Record every brief and every report verbatim, since most failures turn out to be a brief that was unclear or a report that dropped a caveat. Anthropic's team added full tracing to their system for this reason, and monitored patterns of decisions without reading individual conversations, to protect users' privacy.

Start with the lead waiting for all sub-agents to finish before it continues. It is simpler to reason about and to test. Letting sub-agents run independently and report as they finish saves time and introduces new questions about partial results and late arrivals; take it on when waiting is measured to be the bottleneck.

## A decision before you build

Before adding a second agent, answer four questions. Can the task be split into parts that do not need each other's results? Is each part large enough that its own context helps? Is the value of a better or faster answer enough to pay several times the tokens? Can you tell, automatically or by review, whether the combined answer is right? A single "no" is a reason to improve one agent first.

## Exercises

1. Take a question that needs comparing at least six documents. Write the briefs yourself before asking a model to plan, then compare your split with the model's.
2. Run `delegate` with a worker that fails on one brief. Confirm that the synthesis names the missing part.
3. Answer the same ten questions with one agent and with a lead and three sub-agents, using the same total token budget. Report accuracy, time and cost.
4. Redesign a writer-and-reviewer pair so that the reviewer can read sources but cannot edit the draft. What does the restriction prevent?
5. Describe a task in your own work that looks parallel but has a hidden dependency, and explain how agents would go wrong on it.

## Summary

Several agents help when a task splits into large, independent parts that benefit from separate contexts and parallel work. A lead must brief each sub-agent with an objective, a format, sources and limits, run them within budgets, keep failures visible and combine reports that carry their sources. Coordination brings duplication, conflicting writes and cascading errors, which structure prevents better than instructions. The gains can be large and so can the cost, so compare with a single agent before adopting the design.
