---
title: Context Engineering
summary: Deciding what the model sees on each step, and keeping long tasks coherent and affordable with just-in-time loading, trimming, compaction and notes.
practice: 90
objectives:
  - Explain why a larger context is not automatically a better one, and measure what an agent sends.
  - Write instructions that are specific enough to guide behaviour and general enough to handle new cases.
  - Choose between loading information in advance and fetching it when it is needed.
  - Implement compaction and note-taking so that a long task survives a full context window.
  - Anticipate the effect of history edits on caching and on models that replay reasoning.
terms:
  - term: Context window
    definition: The maximum amount of text, counted in tokens, that a model can consider in one request, including what it is asked to produce.
  - term: Token
    definition: The unit in which models read and write text, roughly a short word or a piece of a longer one.
  - term: Context engineering
    definition: Deciding which information the model receives on each call, and keeping that set as small and useful as possible.
  - term: Context rot
    definition: The decline in a model's ability to use information accurately as the amount of text in its context grows.
  - term: Just-in-time retrieval
    definition: Keeping short references, such as file paths or queries, and loading the content with a tool only when it is needed.
  - term: Compaction
    definition: Replacing a long history with a summary so that work can continue in a fresh, short context.
  - term: Structured note-taking
    definition: An agent writing progress and findings to storage outside the context, to be read back later.
  - term: Prompt caching
    definition: A provider feature that reuses the processing of an unchanged beginning of a request, lowering its cost and latency.
sources:
  - anthropic-context
  - lost-middle
  - anthropic-research
quiz:
  - q: What is context engineering concerned with that prompt writing alone is not?
    options:
      - Choosing a model with a larger window.
      - Everything the model receives on each call, including tools, results and history.
      - Making the system prompt longer.
      - Training the model on new data.
    answer: 1
    why: A long-running agent's context is mostly tool results and history. Curating all of it, step by step, is the job.
  - q: A window holds 100,000 tokens. Instructions and tools take 10,000, you reserve 10,000 for output and each step adds about 8,000. Roughly how many steps fit?
    options:
      - About 4
      - About 100
      - About 11
      - Unlimited
    answer: 2
    why: There are 80,000 tokens left for history, so the request still fits after ten added steps, which allows about eleven requests in all.
  - q: An agent works with a large log file. Which design usually keeps the context healthiest?
    options:
      - Give it the path and tools to search and read parts of the file.
      - Paste the whole file into the system prompt.
      - Summarize the file once and delete the original.
      - Send the file again at every step.
    answer: 0
    why: A short reference plus search tools loads only what is needed and keeps the original available for checking.
  - q: What should a compaction summary preserve above all?
    options:
      - The exact wording of every tool result.
      - The model's greetings and apologies.
      - Only the latest message.
      - The goal, the facts established and their sources, decisions, failures and what remains.
    answer: 3
    why: After compaction the summary is all the model has of the earlier work, so it must carry what the rest of the task depends on.
  - q: Why can deleting old tool results in place cause an API error with some current models?
    options:
      - Tool results are billed twice if deleted.
      - The model's replayed reasoning is tied to the exact history that produced it.
      - The API forbids short messages.
      - Deleted results are still counted as open tool calls.
    answer: 1
    why: Some providers check that reasoning blocks are replayed in an unchanged conversation. Use server-side editing or start a fresh, summarized conversation instead.
---

The first time a long-running agent fails in an interesting way, it usually fails like this: it was doing well at step eight, and by step forty it has forgotten a constraint stated at the start, repeats a search it already ran or confidently uses a number that a later result corrected. Nothing is broken. The model is reading a very long document, most of it old tool output, and trying to find what matters.

The window a model reads is finite, and everything competes for it: instructions, tool definitions, the history of messages, results and any documents you attach. Deciding what goes in, and what comes out, is **context engineering**. Anthropic's engineers describe the aim as finding the smallest set of high-signal tokens that makes the desired outcome likely.

## What the model actually sees

It helps to list the parts, because each grows in its own way.

```diagram
type: layers
caption: One request, from the stable parts at the top to the parts that grow with every step.
layers:
  - label: Tool definitions
    detail: Fixed for a run, and sent every time
  - label: Instructions
    detail: Role, goal, constraints and how to know the work is done
  - label: Reference material
    detail: Documents and examples loaded in advance
  - label: History
    detail: Every turn, call and result so far
    items:
      - Questions
      - Tool calls
      - Tool results
      - Notes read back
```

In a long agentic run the bottom layer dwarfs the rest, and most of it is tool results that were useful once.

## More is not always better

A model's ability to recall and use information declines as its context fills, an effect often called **context rot**. Position matters too. Liu and colleagues found that models answering questions over long inputs used material at the beginning and end far better than material in the middle. Later models are better than the ones they tested, but the finding is a standing reason to measure, not to assume, that more text helps.

There is also a hard ceiling. If the window holds \(W\) tokens, instructions and tools take \(F\), you reserve \(O\) for output and each step adds about \(d\), the request at step \(k\) fits while

$$
F + (k-1)\,d + O \le W
$$

With a window of 200,000, \(F\) = 10,000, \(O\) = 16,000 and \(d\) = 8,000, step 22 fits and step 23 does not. A tool that returns 40,000 tokens at once would cut that to a handful.

## Measure before you optimize

Guessing where the tokens go is unreliable. Count them. Anthropic's SDK can count a request without running it, and every response reports what it used.

```python
import os
import anthropic

client = anthropic.Anthropic()
MODEL = os.environ["AGENT_MODEL"]

def measure(system: str, tools: list, messages: list,
            client=client) -> int:
    count = client.messages.count_tokens(
        model=MODEL, system=system, tools=tools, messages=messages)
    return count.input_tokens
```

Log the figure at each step of a real run and you will see which tool fills the window and at which step the run becomes expensive. That picture is usually more surprising than any theory about it, and it tells you which of the techniques below to reach for.

## A context plan

Before building, write down what the context will hold and how each part is kept small. For a research agent with a 200,000-token window, a plan might read as follows. The figures are choices to be tested, not constants.

| Part | Allowance | How it stays within it |
|---|---|---|
| Instructions | 1,500 | Goals and constraints only; reference text lives in files |
| Tool definitions | 2,500 | Five tools, each with a short description |
| Table of contents | 1,000 | Headings of the source documents, loaded once |
| Tool results | 4,000 each | Paged searches; long documents read in sections |
| History | Compact at 100,000 | Summarized into notes, then restarted |
| Output reserve | 16,000 | Set by the output limit on each request |

The plan turns a vague worry about long context into limits that code can enforce and that a trace can check. When a run breaks a limit you know which assumption was wrong.

## Instructions at the right altitude

Instructions fail in two opposite ways. Some are written too low: a long list of if-this-then-that rules that covers yesterday's cases and breaks on tomorrow's. Some are too high: "be helpful and careful", which assumes a shared understanding the model does not have. The useful level describes the goal, the constraints and the judgment you want, with the reasons.

| Too rigid | Too vague | About right |
|---|---|---|
| "If the user says refund, reply with template 4." | "Handle refunds well." | "Refunds over £50 need a colleague's approval, because they cannot be reversed. Gather the order number and the reason first." |
| "Never mention other courses." | "Stay on topic." | "Answer questions about this course. If someone asks about another, say which office can help." |

Organise instructions under headings so that the parts are easy to find and to change. A few well-chosen examples of good behaviour often teach more than a page of rules; choose ones that differ from each other, since near-identical examples teach the model to copy their surface.

The same economy applies to tools. Each definition costs space on every request, and overlapping tools make the model hesitate between them. If you could not say which tool applies, the model cannot either.

## Load just in time

An agent does not need everything in front of it. It needs to know where things are. Give it short references, such as file paths, record identifiers or a list of section headings, and tools to fetch what turns out to matter. A person researching a question does not memorise the library; they keep a list of shelf marks.

References carry information of their own. A file called `2027-fee-schedule.md` in a folder called `policies` tells the model something before it opens it, so name things well. The price of fetching on demand is time and extra steps, and an agent without guidance can wander. Many systems therefore use a hybrid: load a small, stable core in advance, such as a project's instruction file or a table of contents, and leave the rest to be fetched. Claude Code works this way, reading its instruction files up front and finding other files with search tools as needed.

## Trim what is finished

A tool result is often needed once. Twenty steps later the model has drawn its conclusion, and the raw text is dead weight. One remedy is to blank old results while keeping each call paired with a result.

```python
def clear_old_results(messages: list, keep: int = 3) -> list:
    results = [block for message in messages
               if isinstance(message["content"], list)
               for block in message["content"]
               if isinstance(block, dict)
               and block.get("type") == "tool_result"]
    for block in results[:-keep or None]:
        block["content"] = "(cleared; call the tool again if needed)"
    return messages
```

> [!WARNING] Editing history can invalidate the model's reasoning
> Some current models tie their reasoning blocks to the exact conversation that produced them, and the API can reject a request whose earlier turns have changed. With such a model, do not edit the history yourself. Use the provider's server-side clearing of old results, or compact into a fresh conversation as below.

Editing has a second cost. Prompt caching reuses the unchanged beginning of a request, and a change early in the history discards the cached part from that point. Keep instructions and tools byte-for-byte stable, add to the end rather than rewriting the middle, and trim in occasional large steps rather than a little on every turn.

## Make caching work

Because each step resends everything before it, caching the unchanged beginning of a request saves a great deal on long runs. Anthropic's API can manage this for you with one parameter, and reports what happened.

```python
def cached_step(system: str, tools: list, messages: list,
                client=client):
    response = client.messages.create(
        model=MODEL, max_tokens=16000, system=system, tools=tools,
        messages=messages, cache_control={"type": "ephemeral"})
    usage = response.usage
    print("new", usage.input_tokens,
          "written", usage.cache_creation_input_tokens,
          "read", usage.cache_read_input_tokens)
    return response
```

Writing to the cache costs somewhat more than ordinary input, and reading from it costs a small fraction, so it pays when the same prefix is used again within the cache's lifetime, which a running agent does. Check the figures: if `read` stays at zero across steps, something near the start of the request is changing. The usual culprits are a date or time written into the instructions, a tool list assembled in varying order, or JSON serialized with keys in random order. Very short prefixes are not cached at all.

## Compaction

When the history approaches the limit, summarize it and continue in a fresh context. The simplest form is the safest: write the summary into a single new message and replay nothing else.

```python
def get(block, name):
    if isinstance(block, dict):
        return block.get(name)
    return getattr(block, name, None)

def render(messages: list) -> str:
    lines = []
    for message in messages:
        content = message["content"]
        if isinstance(content, str):
            lines.append(f"{message['role']}: {content}")
            continue
        for block in content:
            kind = get(block, "type")
            if kind == "text":
                lines.append(f"{message['role']}: {get(block, 'text')}")
            elif kind == "tool_use":
                lines.append(
                    f"call {get(block, 'name')} {get(block, 'input')}")
            elif kind == "tool_result":
                lines.append(f"result: {get(block, 'content')}")
    return "\n".join(lines)

SUMMARY = ("Summarize this agent's work so it can continue without the "
           "transcript. Keep the goal, facts found with their sources, "
           "decisions, failed attempts and what remains. Omit raw output.")

def compact(messages: list, task: str, client=client) -> list:
    response = client.messages.create(
        model=MODEL, max_tokens=4000, system=SUMMARY,
        messages=[{"role": "user", "content": render(messages)}])
    notes = "".join(b.text for b in response.content if b.type == "text")
    return [{"role": "user", "content":
             f"TASK: {task}\n\nNOTES FROM EARLIER WORK:\n{notes}\n\n"
             "Continue the task from these notes."}]
```

Trigger it between steps, after tool results have been added, when the reported input size passes your limit. If you use prompt caching, add the cached token counts to the input count, because they are reported separately. The hard part is the summary. Test it on long transcripts: first check that nothing needed later is lost, and only then make it shorter. Providers increasingly offer compaction as a built-in option, which saves you this code but not the testing.

## Notes outside the window

Compaction happens to the agent. Note-taking is something the agent does: it writes down progress and findings as it goes, in a file or database, and reads them back when needed.

```python
from pathlib import Path

NOTEBOOK = Path("agent-notes.md")

def save_note(heading: str, text: str) -> str:
    with NOTEBOOK.open("a", encoding="utf-8") as book:
        book.write(f"## {heading}\n{text.strip()}\n\n")
    return f"Saved under {heading!r}."

def read_notes() -> str:
    if not NOTEBOOK.exists():
        return "No notes yet."
    return NOTEBOOK.read_text(encoding="utf-8")
```

Offer both as tools and say in the instructions when to use them: record a finding with its source as soon as it is established, and read the notes before starting a new part of the task. Notes survive compaction, a restart and a handover to another agent.

> [!CASE] An agent that kept its own diary
> Anthropic describes Claude playing the game Pokémon over thousands of steps, far more than fits in any context window. Without being told how to organise them, it kept running counts of its progress, such as how many steps it had spent training on a particular route and how many levels a Pokémon had gained toward a target. It drew maps of the areas it had explored and noted which combat strategies worked against which opponents. After its context was reset, it read its own notes and carried on.
>
> The notes were valuable because they recorded state and conclusions, not transcripts. That is the pattern to copy: write down what a capable colleague would need to take over.

## What should stay out

Some things do not belong in the context at any size. Secrets such as API keys and passwords can be repeated back by the model or stored in a trace; keep them inside tools, which use them without revealing them. Personal data should be fetched only for the task that needs it and removed from logs that do not. Stale data is its own hazard: a price or a timetable loaded at the start of a week-long task will be quoted with confidence after it has changed, so fetch volatile facts when they are used.

Text from outside, such as web pages, emails and uploaded files, deserves a clear label saying where it came from and that it is material to read rather than instructions to follow. Labelling helps a model keep the two apart, and it is not a security boundary. Chapter 11 explains what is.

## Sub-agents as a context tool

A second agent brings a second, empty context. A lead agent can hand it a focused question, let it read tens of thousands of tokens of material and receive back a short answer; in Anthropic's account, such returns are often one or two thousand tokens. The lead's context stays clean, at the price of more model calls overall. Chapter 8 treats this as an architecture in its own right.

| Technique | Fits | Main risk |
|---|---|---|
| Trimming old results | Many large, one-time results | Removing something needed later |
| Compaction | Long back-and-forth on one task | A summary that loses a detail |
| Notes | Work with clear milestones | Notes that record noise or errors |
| Sub-agents | Research that divides into parts | Cost, and poor briefs |

## Diagnosing a context problem

When an agent misbehaves late in a run, check whether the context explains it before rewriting anything.

| What you see | Likely cause | First thing to try |
|---|---|---|
| Forgets a constraint stated at the start | The constraint is buried under results | Keep constraints in the instructions, not in a message |
| Repeats a search it already ran | The earlier result was trimmed or is hard to find | Keep a short note of searches and findings |
| Uses a value that was later corrected | Both versions are in the history | Summarize, keeping only the current value and its source |
| Slows down and costs more each step | Large results are carried forward | Cap results; clear or compact finished ones |
| Loses the thread after compaction | The summary omitted state | Add the missing items to the summary instructions |

Each row is testable. Change one thing, run the same long task again and compare. Two or three such tasks kept as regression tests will catch most context problems before users do.

## Exercises

1. Log `measure` at every step of your agent on a task that needs ten steps. Chart the input size and name the largest contributor.
2. Rewrite one rigid instruction and one vague one from an agent you know so that each gives the goal, the constraint and the reason. Test both versions on five inputs.
3. Add `compact` to your agent with a deliberately small limit so that it triggers twice. Check what was lost by asking afterwards about a detail from the first step.
4. Give your agent `save_note` and `read_notes`. Kill the program halfway through a task, start it again and see whether it can continue. What did its notes lack?
5. Using your own window size and step size, compute when compaction must happen, then verify it against a real run.

## Summary

The context is a budget, and accuracy as well as cost depends on how it is spent. Measure what each step sends. Write instructions that explain goals and constraints, keep the tool set small, and fetch material when it is needed rather than carrying it from the start. When history grows, clear results that are finished, summarize into a fresh conversation or keep notes outside the window, remembering that rewriting history affects caching and, on some models, the validity of the request. The test of each choice is whether the agent still knows, at the end, what it needed from the beginning.
