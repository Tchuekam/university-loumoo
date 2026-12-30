---
title: "The Agent Loop: Building One from Scratch"
summary: A complete, working agent in about a hundred lines of Python, with every part explained, from tool definitions and the message history to stop conditions, traces and tests.
practice: 120
objectives:
  - Implement the tool-calling loop against a model API without an agent framework.
  - Describe tools with names, descriptions and JSON Schema that a model can act on.
  - Handle every way a model response can end, including failures and truncation.
  - Bound an agent with step, token and repetition limits, and record what it did.
  - Test the loop deterministically by replacing the model with a script.
terms:
  - term: Message history
    definition: The ordered list of user and assistant turns that the program keeps and sends with every request, because the model itself remembers nothing between requests.
  - term: Tool definition
    definition: The name, description and input schema that tell a model what a function does and which arguments it accepts.
  - term: Input schema
    definition: A JSON Schema object describing the arguments of a tool, including their types and which are required.
  - term: Tool call
    definition: A structured request in the model's response, naming a tool and supplying arguments, sometimes called function calling.
  - term: Tool result
    definition: The message block the program sends back with the outcome of a tool call, matched to the call by its identifier.
  - term: Stop reason
    definition: The field of a response that says why the model stopped, such as finishing its answer or asking for a tool.
  - term: Step budget
    definition: The most model requests a run may make before the program ends it.
  - term: Trace
    definition: The recorded sequence of requests, tool calls, results and costs from one run of an agent.
sources:
  - anthropic-tool-docs
  - anthropic-agents
  - anthropic-tools
quiz:
  - q: Why must the program send the whole conversation with each request?
    options:
      - The model keeps no memory between requests, so anything it should know must be in the input.
      - The API charges less for longer requests.
      - Tool definitions expire after one request.
      - The model can only answer the first message.
    answer: 0
    why: A model call is a function of its input. The history, including earlier tool results, is how the model knows what has already happened.
  - q: A tool raises an exception because a file does not exist. What should the loop do?
    options:
      - Stop the run and show the stack trace to the user.
      - Silently return an empty string.
      - Send the model a tool result that says what went wrong and is marked as an error.
      - Retry the same call until it succeeds.
    answer: 2
    why: An informative error is feedback. The model can correct a file name, try another tool or explain the problem; an empty string invites it to invent an answer.
  - q: The model asks for three tools in one response. How should the results be returned?
    options:
      - One request for each result.
      - All three results together in a single user message.
      - Only the first result, ignoring the others.
      - As part of the system prompt.
    answer: 1
    why: Every tool call in a turn needs its matching result, and they belong together in the next user message.
  - q: A response ends because it reached the output token limit while writing a tool call. What is the safe action?
    options:
      - Run the tool with whatever arguments arrived.
      - Treat it as a final answer.
      - Delete the history and start again.
      - Do not run the tool; raise the limit or report the failure.
    answer: 3
    why: Truncated arguments can still look valid. Only a response that stopped in order to use a tool should have its tools run.
  - q: What is the main benefit of testing the loop against a scripted fake model?
    options:
      - It measures how intelligent the model is.
      - It checks the program's own behaviour, such as error handling and limits, exactly and at no cost.
      - It removes the need to evaluate the agent with a real model.
      - It makes the agent run faster in production.
    answer: 1
    why: A script makes the model's behaviour fixed, so the harness can be tested like any other code. Model quality still needs its own evaluation.
  - q: Which check protects a file-reading tool from reading outside its folder?
    options:
      - Asking the model politely to stay in the folder.
      - Limiting the length of the file name.
      - Resolving the requested path and confirming it lies inside the allowed folder.
      - Only allowing lowercase names.
    answer: 2
    why: Arguments from a model are untrusted input. The resolved path must be checked in code, because names such as ../ can climb out of the folder.
---

Most agent tutorials begin by installing a framework. This one does not. The loop at the heart of every agent is short, and writing it yourself once is the fastest way to understand what any framework is doing on your behalf. When an agent misbehaves in production, the person who can read the raw messages and tool results finds the cause in minutes; the person who only knows the framework's vocabulary guesses.

In this chapter you build a study assistant that answers questions about a folder of course notes. It can list the notes, search them and read one. It cannot change anything, which makes it a safe first agent. The examples use Python and Anthropic's Messages API. Other providers' tool-calling interfaces follow the same pattern with different field names, and the structure of the program carries over unchanged.

To follow along, create a folder called `notes` with a few Markdown files of your own, install the SDK with `pip install anthropic`, provide an API key, and set the environment variable `AGENT_MODEL` to the identifier of a current model that supports tool use. Keeping the model name in configuration, not in code, lets you compare models and upgrade without editing the program.

## The conversation is the state

A model API is stateless. It does not remember your previous request. What looks like a continuing conversation is a list of messages that your program keeps and sends again, in full, every time.

The list alternates between two roles. A **user** message carries what comes from outside the model: the person's question and, later, the results of tools. An **assistant** message carries what the model produced. Each message's content is a list of typed blocks. Three types matter for now:

| Block type | Appears in | Contains |
|---|---|---|
| `text` | User and assistant | Ordinary prose |
| `tool_use` | Assistant | An identifier, a tool name and the arguments |
| `tool_result` | User | The matching identifier, the output and whether it is an error |

A single question to the study assistant therefore produces a short exchange. The diagram shows who says what to whom. The model never touches your files; it asks, and the program decides whether and how to act.

```diagram
type: sequence
caption: One question, one tool call, one answer. The program is the only party that touches the notes.
messages:
  - from: Program
    to: Model
    label: The question, the instructions and the tool definitions
  - from: Model
    to: Program
    label: "A `tool_use` block: search the notes for *binary search*"
  - from: Program
    to: Notes
    label: Runs the search function
  - from: Notes
    to: Program
    label: Three matching lines with their file names
  - from: Program
    to: Model
    label: The whole history plus a `tool_result` block
  - from: Model
    to: Program
    label: A final answer citing the lines
```

Because the history is resent on every step, the cost of a run grows faster than the number of steps: step ten pays again for everything from steps one to nine. Chapter 5 is largely about keeping that history small. For now, the important consequence is simpler. **Whatever you want the model to know must be in the list, and whatever is in the list, the model can use.**

## Describing tools to the model

The model learns about your tools from their definitions, which are sent with every request. A definition has three parts.

| Field | What the model uses it for | A common mistake |
|---|---|---|
| `name` | Choosing between tools | Vague or overlapping names such as `data` and `get_data` |
| `description` | Deciding when to call it, and how | Saying what the function is, not when to use it |
| `input_schema` | Filling in the arguments | Leaving parameters undocumented |

The description is the most underestimated text in an agent. It is read by the model on every turn and functions as part of your instructions. Write it for a capable new colleague who has never seen your system.

```python
TOOLS = [
    {
        "name": "list_notes",
        "description": "List the file names of all course notes. "
                       "Call this first if you do not know what notes exist.",
        "input_schema": {"type": "object", "properties": {}},
    },
    {
        "name": "search_notes",
        "description": "Find lines that contain every word of a query. Returns "
                       "file name, line number and text. Use one to three "
                       "words; if nothing matches, try fewer or other words.",
        "input_schema": {
            "type": "object",
            "properties": {
                "query": {"type": "string", "description": "Words to find"}
            },
            "required": ["query"],
        },
    },
    {
        "name": "read_note",
        "description": "Return the full text of one note. Use a name exactly "
                       "as list_notes or search_notes shows it.",
        "input_schema": {
            "type": "object",
            "properties": {
                "name": {"type": "string", "description": "e.g. week-3.md"}
            },
            "required": ["name"],
        },
    },
]
```

Each description answers a question the model would otherwise have to guess at: when should I call this, what will I get, and what should I do if it finds nothing? Some providers also offer a *strict* mode that guarantees the arguments match the schema. It is worth using where available, but it checks shape, not meaning. A schema can require a string; it cannot know that the string names a file that exists.

## Writing the tools

A tool is an ordinary function with two extra duties. It must explain its outcome in words the model can use, and it must not trust its arguments.

```python
from pathlib import Path

NOTES = Path("notes").resolve()

def list_notes() -> str:
    names = sorted(p.name for p in NOTES.glob("*.md"))
    return "\n".join(names) or "There are no notes."

def search_notes(query: str) -> str:
    words = query.lower().split()
    if not words:
        raise ValueError("The query is empty.")
    hits = []
    for path in sorted(NOTES.glob("*.md")):
        lines = path.read_text(encoding="utf-8").splitlines()
        for number, line in enumerate(lines, start=1):
            if all(word in line.lower() for word in words):
                hits.append(f"{path.name}:{number}: {line.strip()}")
    if not hits:
        return "No line contains all those words. Try fewer or other words."
    extra = len(hits) - 20
    note = f"\n({extra} more matches; narrow the query)" if extra > 0 else ""
    return "\n".join(hits[:20]) + note

def read_note(name: str) -> str:
    path = (NOTES / name).resolve()
    if not (path.is_relative_to(NOTES) and path.suffix == ".md" and path.is_file()):
        raise ValueError(f"No note is called {name!r}. Use list_notes.")
    text = path.read_text(encoding="utf-8")
    if len(text) > 20_000:
        return text[:20_000] + "\n(truncated: the note continues)"
    return text
```

Notice three habits. First, the "nothing found" case is a sentence that suggests what to do, not an empty result. An agent that receives an empty string often assumes the tool failed, or worse, fills the gap from its own imagination. Second, output is capped. A search for the word "the" should not place a whole library into the context. Third, `read_note` resolves the path and confirms that it is still inside the notes folder. Without that check, an argument such as `../.env` would read your API key.

> [!WARNING] Tool arguments are untrusted input
> The arguments come from a model, and the model's input can include text written by someone else: a web page it read, an email, a document. Validate arguments exactly as you would validate a form submitted by a stranger.

## The loop

With tools in hand, the agent is a loop around the API call. Read it once from top to bottom; the sections after it explain each decision.

```python
import os
import anthropic

client = anthropic.Anthropic()        # reads ANTHROPIC_API_KEY
MODEL = os.environ["AGENT_MODEL"]
FUNCTIONS = {"list_notes": list_notes, "search_notes": search_notes,
             "read_note": read_note}
SYSTEM = """You answer a student's questions about their course notes.
Find the relevant passage with the tools before answering.
Cite the file and line for each claim, like (week-3.md:12).
If the notes do not contain the answer, say so plainly."""

def execute(call) -> dict:
    """Run one tool call and describe the outcome, failures included."""
    try:
        if call.name not in FUNCTIONS:
            raise ValueError(f"There is no tool called {call.name}.")
        output, failed = FUNCTIONS[call.name](**call.input), False
    except Exception as error:        # the model should hear about it
        output, failed = f"{type(error).__name__}: {error}", True
    return {"type": "tool_result", "tool_use_id": call.id,
            "content": output, "is_error": failed}

def run(question: str, client=client, max_steps: int = 8) -> str:
    messages = [{"role": "user", "content": question}]
    for step in range(1, max_steps + 1):
        response = client.messages.create(
            model=MODEL, max_tokens=16000, system=SYSTEM,
            tools=TOOLS, messages=messages)
        messages.append({"role": "assistant", "content": response.content})

        if response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason != "tool_use":
            raise RuntimeError(f"Stopped early: {response.stop_reason}")

        calls = [b for b in response.content if b.type == "tool_use"]
        messages.append({"role": "user", "content": [execute(c) for c in calls]})
    raise RuntimeError(f"No answer after {max_steps} steps.")
```

Two lines deserve care. The assistant message is appended with `response.content` exactly as received, not rebuilt from the text. The content can include tool calls and, for models that reason before answering, thinking blocks that the API expects to see again unchanged. And every tool call in a response receives its result, all together in one user message, even when one of them failed.

The `execute` function catches every exception on purpose. In most programs that would hide bugs. Here the error is information the model can act on: a missing file invites a search, a bad argument invites a corrected one. Log the full exception for yourself while sending the model the short version.

## What the history looks like

It is worth printing the message list once and reading it. After the study assistant has answered one question with one search, it holds four entries.

```json
[
  {"role": "user", "content": "When is the midterm?"},
  {"role": "assistant", "content": [
    {"type": "tool_use", "id": "toolu_01", "name": "search_notes",
     "input": {"query": "midterm"}}]},
  {"role": "user", "content": [
    {"type": "tool_result", "tool_use_id": "toolu_01",
     "content": "week-6.md:4: Midterm on 14 March in room B2.",
     "is_error": false}]},
  {"role": "assistant", "content": [
    {"type": "text",
     "text": "The midterm is on 14 March in room B2 (week-6.md:4)."}]}
]
```

The third entry has the role `user`, although no person wrote it. The role means "from outside the model", and your program is outside the model. The identifier ties the result to the call that asked for it, which matters when one turn requests several tools. The API checks this pairing: a history in which a tool call has no matching result is rejected. When you later trim or summarize old turns to save space, remove a call and its result together, never one without the other.

Read in order, the list is also the complete explanation of the answer. The model claimed a date and a room, and the second and third entries show where they came from. If the answer had named a room that appears nowhere in the list, you would know at once that the model had made it up.

## Every way a response can end

A response carries a `stop_reason`. A loop that only checks for two values will one day treat a truncated or refused response as success.

| Stop reason | Meaning | What the loop should do |
|---|---|---|
| `end_turn` | The model finished | Return the answer |
| `tool_use` | The model wants tools run | Run them and continue |
| `max_tokens` | Output was cut off | Do not run tools; raise the limit or report failure |
| `refusal` | The model declined for safety reasons | Stop, record it and tell the user |
| `pause_turn` | A long server-side tool turn paused | Append the content and send again |

Providers add values over time, so the safe default is the one the code already takes: run tools only when the reason is `tool_use`, finish only when it is `end_turn`, and treat anything else as a failure that a person should see. The SDK already retries temporary network and server errors a couple of times by itself, so the loop does not need its own retry around the request.

## Knowing when to stop

A loop needs a way to end that does not depend on the model's judgment. The step budget in `run` is the minimum. Real systems add more:

- **A token budget.** Add up `response.usage.input_tokens` and `response.usage.output_tokens` each step and stop when the total passes a limit. This is your spending cap for one run.
- **A time budget.** A person waiting at a screen needs an answer, or an honest failure, in seconds or minutes, not hours.
- **A repetition check.** An agent that calls the same tool with the same arguments again and again is stuck. Remember each call and, on a repeat, return a message that says so.

```python
import json

seen = set()

def execute_once(call) -> dict:
    key = (call.name, json.dumps(call.input, sort_keys=True))
    if key in seen:
        return {"type": "tool_result", "tool_use_id": call.id, "is_error": True,
                "content": "You already made this exact call. Use that "
                           "result, or try different arguments."}
    seen.add(key)
    return execute(call)
```

The message is deliberately specific. "Error" would invite another identical attempt; naming the problem gives the model a way out. Create a new `seen` set for every run, and do not apply the check to tools whose answer is expected to change, such as one that reports the status of a job.

What should the user receive when a budget runs out? Not a confident answer assembled from partial evidence. Return what was established, say that the limit was reached and say what remains unknown. An honest partial result is useful. A fabricated complete one is not.

## What a run costs

The loop resends the whole history at every step, so input grows with each one. Suppose the instructions and tool definitions take \(F\) tokens and each step adds about \(d\) tokens of calls and results. Step \(k\) then sends roughly \(F + (k-1)d\) tokens, and a run of \(n\) steps sends

$$
nF + d\,\frac{n(n-1)}{2}
$$

input tokens in total. Take \(F = 1500\) and \(d = 2000\). Eight steps send about 68,000 input tokens. Sixteen steps send about 264,000: twice as many steps, nearly four times the input. Multiply by your provider's price per million tokens, add the output, and you have the cost of one run. Multiply by the number of runs you expect in a month before you promise anyone the feature.

Three things bring the figure down, in rising order of effort. Keep tool results small, since each one is paid for again at every later step. Use prompt caching where the provider offers it, which charges a much lower price for input it has recently processed. For long runs, remove or summarize old results, the subject of chapter 5.

## Seeing what happened: traces

When an agent gives a wrong answer, the question is always the same: what did it see, and what did it do? Without a record you cannot know, and because runs vary you may not be able to reproduce the failure.

Write one line of JSON per step to a file. That is enough to start.

```python
import json, time

def log(run_id: str, **event) -> None:
    with open("traces.jsonl", "a", encoding="utf-8") as trace:
        trace.write(json.dumps({"run": run_id, "at": time.time(), **event}) + "\n")

# In run(): set run_id = uuid.uuid4().hex before the loop, then after
# each response:
log(run_id, step=step, stop=response.stop_reason,
    tokens_in=response.usage.input_tokens,
    tokens_out=response.usage.output_tokens,
    calls=[{"tool": b.name, "input": b.input}
           for b in response.content if b.type == "tool_use"])
```

| Record | Why you will want it |
|---|---|
| Question, model, system prompt version | To reproduce the run and compare versions |
| Each tool call and its arguments | To see the path the agent chose |
| Size and error status of each result | To find the tool that floods or fails |
| Token counts and duration per step | To explain cost and latency |
| Final answer and why the run ended | To grade it and to count failures |

Traces often contain personal or confidential text, because tool results do. Decide who may read them and how long they are kept before the first real user arrives, not after.

## Testing the harness without a model

The loop is ordinary code, so test it as ordinary code. A fake client that replies from a script makes the model's behaviour fixed, and the tests run in milliseconds at no cost.

```python
from types import SimpleNamespace as NS
import pytest

def scripted(*replies):
    queue = iter(replies)
    return NS(messages=NS(create=lambda **request: next(queue)))

def reply(stop, *content):
    return NS(stop_reason=stop, content=list(content))

def test_unknown_tool_is_reported_to_the_model():
    call = NS(type="tool_use", id="t1", name="delete_notes", input={})
    fake = scripted(
        reply("tool_use", call),
        reply("end_turn", NS(type="text", text="I cannot delete notes.")))
    assert run("Delete everything", client=fake) == "I cannot delete notes."

def test_truncated_response_never_runs_tools():
    call = NS(type="tool_use", id="t1", name="read_note", input={"name": "a.md"})
    with pytest.raises(RuntimeError, match="max_tokens"):
        run("Summarize a.md", client=scripted(reply("max_tokens", call)))
```

Add a test for each rule the harness promises: the step budget ends a model that never stops asking; a failing tool produces a result marked as an error; a path outside the folder is refused. These tests say nothing about how clever the model is. That needs evaluation on real questions, the subject of chapter 10. They guarantee that when the model does something odd, your program does something sensible.

## Faults you will meet

The same few faults appear in almost every first agent. Knowing the symptom shortens the search.

| Symptom | Likely cause | Repair |
|---|---|---|
| The API rejects the request after a tool ran | A tool call without a matching result | Return one result per call, together, in the next user message |
| The model makes the same call again and again | The result did not answer the question, or was empty | Say what was found and what to try; add a repetition check |
| The answer contains facts no tool returned | A tool failed quietly | Report failures as errors with a useful message |
| Cost rises much faster than expected | Large results are resent at every step | Cap, filter and paginate output |
| The answer misses something that is in a file | The text was cut without saying so | Mark truncation and offer a way to read the rest |

None of these is a failure of the model's intelligence. Each is a gap in what the program told the model or in what it checked, which is why the first place to look when an agent misbehaves is its trace.

## What frameworks add

Once the loop is clear, a helper is a convenience and no longer a mystery. Provider SDKs offer *tool runners* that generate schemas from function signatures and run the loop for you. Agent development kits and orchestration frameworks add sessions, sub-agents, built-in file and search tools, and tracing. Use them when they save real work. Keep in mind what remains yours in every case: the design of the tools, the limits, the permissions and the evaluation. No library can decide which actions your agent should be allowed to take.

> [!CASE] The tools took more work than the prompt
> Describing an agent built to solve real software issues from the SWE-bench benchmark, Anthropic's engineers wrote that they "actually spent more time optimizing our tools than the overall prompt". One problem appeared after the agent moved out of the project's root directory: it made mistakes with tools that accepted relative file paths. The team changed the tool to require absolute paths, and the model then used it without those mistakes.
>
> The lesson is general. When an agent errs repeatedly in the same way, look at the shape of the tool before rewriting the instructions. An argument that is hard to get wrong is worth more than a paragraph asking the model to get it right.

## Exercises

1. Build the study assistant with at least five notes of your own. Ask one question whose answer is in a single file, one that needs two files and one that the notes cannot answer. Record the tool calls for each, and explain any surprise.
2. Add a token budget and a time budget to `run`. When either is exceeded, return a partial report that lists the files already read. Write a scripted test for each budget.
3. Remove the description from `search_notes`, leaving only its name and schema. Run ten questions with and without the description, and compare how often the first call is useful. Report the numbers, not an impression.
4. Change `read_note` so that it accepts an optional starting line and number of lines, and returns line numbers. Update its description. Does the agent's use of the tool change?
5. Try to make `read_note` escape its folder, using your own test strings. Then explain why the check uses the resolved path, not the text of the argument.

## Summary

An agent is a loop that sends the history and tool definitions to a model, runs the tools it asks for, appends the results and repeats until the model finishes or a limit is reached. The message history is the only memory the model has. Tool definitions are instructions, and tool results are feedback, so both deserve careful writing. Run tools only when the model stopped in order to use them, report errors back as errors, bound every run, record every step and test the harness with a scripted model. Everything else in this course builds on this small program.
