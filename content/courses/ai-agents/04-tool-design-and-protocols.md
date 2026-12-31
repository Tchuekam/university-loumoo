---
title: Tool Design and Tool Protocols
summary: How to build tools a model can use correctly and safely, and how the Model Context Protocol lets one tool server work with many applications.
practice: 120
objectives:
  - Design a small set of task-shaped tools instead of exposing every function of a system.
  - Write names, descriptions, results and errors that lead a model to the correct next step.
  - Protect actions with side effects through server-side identity, validation and safe repetition.
  - Build and test a Model Context Protocol server, and connect its tools to an agent loop.
  - Judge the risks of using a tool server written by someone else.
terms:
  - term: Affordance
    definition: What an interface invites its user to do; for an agent, what a tool's name, description and output suggest is possible.
  - term: Namespacing
    definition: Giving related tools a shared prefix or suffix, so their scope is clear and similar names do not collide.
  - term: Pagination
    definition: Returning a long result in pages, with a clear way to ask for the next one.
  - term: Idempotency
    definition: The property that performing an operation again has no further effect, which makes repetition safe.
  - term: Model Context Protocol
    definition: An open protocol, usually called MCP, through which applications discover and call tools and other context offered by separate servers.
  - term: Host
    definition: In MCP, the application that runs the model, manages clients and enforces what may be done.
  - term: Server
    definition: In MCP, a program that offers tools, resources and prompts to clients.
  - term: Tool annotation
    definition: A hint attached to an MCP tool, such as whether it only reads data, which clients must not trust from unknown servers.
sources:
  - anthropic-tools
  - mcp-spec
  - mcp-python-sdk
quiz:
  - q: An API offers list_users, list_events and create_event. What is usually the better tool to give an agent that arranges meetings?
    options:
      - All three, so the agent has maximum freedom.
      - A single tool that finds a free time and schedules the meeting.
      - Only list_users.
      - A tool that runs any HTTP request.
    answer: 1
    why: A task-shaped tool saves steps and context and removes chances to go wrong. Wrapping every endpoint leaves the model to do the plumbing.
  - q: A search tool may match thousands of records. What should it do?
    options:
      - Return all of them so nothing is missed.
      - Return an empty result when there are too many.
      - Return a page, say how many more there are and suggest how to narrow the query.
      - Stop the agent with an exception.
    answer: 2
    why: The model needs a usable amount of information and a way to get the rest. Silent truncation or a flood both lead to poor decisions.
  - q: A tool shows a student their grades. Where should the student's identity come from?
    options:
      - From the signed-in session, set by the program and not offered as an argument.
      - From a student_id argument that the model fills in.
      - From the name the user types in the chat.
      - From the system prompt's instruction to be careful.
    answer: 0
    why: If identity is an argument, any text that persuades the model can change whose data is returned. The program already knows who is signed in.
  - q: In MCP, which primitive is meant to be chosen by the model itself?
    options:
      - Prompts
      - Resources
      - Transports
      - Tools
    answer: 3
    why: Tools are model-controlled. Resources are attached by the application and prompts are chosen by the user.
  - q: A tool in an MCPServer raises an ordinary ValueError with a helpful message. What does the model receive?
    options:
      - The full message and a traceback.
      - A generic error naming the tool, without the message.
      - Nothing, and the call never returns.
      - The message, but only in development.
    answer: 1
    why: Version 2 of the Python SDK withholds the text of unexpected exceptions. Raise ToolError for failures you expect, so the model can act on them.
  - q: A third-party MCP server marks a tool as read-only. How should a client treat that?
    options:
      - As proof that the tool is safe to run without asking.
      - As a reason to disable logging.
      - As a hint from an untrusted party that must not decide permissions.
      - As a guarantee enforced by the protocol.
    answer: 2
    why: Annotations are claims made by the server. A client should base permissions on what it has verified, not on what the server says about itself.
---

A tool is a user interface whose user is a model. That sounds odd until you watch one fail: the agent calls `list_contacts`, receives nine hundred records, loses track of its goal halfway through them and guesses. No prompt fixes that. A better tool does.

Ordinary software interfaces are called by code that was written to use them correctly. A model is different. It chooses whether to call at all, reads your description to decide how, can misread it, and pays for every word you return with room in its limited context. This chapter is about designing for that user, and about the protocol that now lets the same tools serve many applications.

## Fewer, larger tools

The first temptation is to wrap every function your system already has. An agent with forty narrow tools must work out which four to use and in what order, and every definition takes room in every request. Start instead from the tasks the agent must complete and build a few tools that each finish a meaningful piece of one.

| Wrapped from the system | Designed for the task | What improves |
|---|---|---|
| `list_users`, `list_events`, `create_event` | `schedule_meeting` | One call instead of several, and no chance to mismatch identifiers |
| `list_contacts` | `search_contacts` | Only relevant records enter the context |
| `read_logs` | `search_logs` | The agent asks a question instead of reading everything |
| `get_customer`, `list_orders`, `list_tickets` | `get_customer_context` | The related facts arrive together |

Consolidation has a limit. A tool that does many unrelated things through a `mode` argument is as confusing as a pile of small ones. The test is whether a capable person, given only the tool list, would know which to reach for.

## Names and descriptions

Names are read on every turn, so make them distinct. When an agent has tools from several services, a shared prefix such as `library_search` and `timetable_search` keeps them apart. Argument names deserve the same care: `student_id` says more than `student`, and `due_before` with a stated date format says more than `date`.

Write the description as you would brief a new colleague. State what the tool does, when to use it, what it returns, what it cannot do and any convention that is obvious to you but not to them. Compare these two definitions of the same function.

```json
{"name": "search", "description": "Searches the database.",
 "input_schema": {"type": "object",
   "properties": {"q": {"type": "string"}}}}
```

```json
{"name": "library_search_books",
 "description": "Search the university library catalogue by title, author or subject word. Returns up to 10 books with shelf mark and number of copies on the shelf now. Does not search journal articles. If nothing matches, try one distinctive word.",
 "input_schema": {"type": "object",
   "properties": {"query": {"type": "string",
     "description": "One to four words, e.g. 'organic chemistry'"}},
   "required": ["query"]}}
```

Small changes to descriptions can change behaviour a great deal, so treat them like code: keep them under version control and test them.

## Results worth reading

Return the information the model needs to choose its next step, and little else. Names, dates and states are useful. Internal identifiers, timestamps in three formats and links to thumbnails are noise, and long random identifiers invite transcription errors. Where later calls need an identifier, return a short one.

When different steps need different amounts of detail, let the model ask. An argument such as `response_format`, with values `concise` and `detailed`, lets it skim first and look closely second; Anthropic's example concise response used about a third of the tokens of the detailed one. Page long results and say how to get more. A tool result should never be large enough to crowd out the task: Claude Code, for comparison, caps tool responses at 25,000 tokens by default.

```python
COURSES = [
    {"id": 1, "code": "STA 210", "title": "Statistical Inference",
     "lecturer": "Mbeki", "seats": 4},
    {"id": 2, "code": "STA 110", "title": "Introduction to Statistics",
     "lecturer": "Okafor", "seats": 0},
    {"id": 3, "code": "CSC 101", "title": "Programming Fundamentals",
     "lecturer": "Haddad", "seats": 12},
]
PAGE = 2

def search_courses(query: str, response_format: str = "concise",
                   page: int = 1) -> str:
    matches = [c for c in COURSES if query.lower()
               in f"{c['code']} {c['title']} {c['lecturer']}".lower()]
    if not matches:
        return (f"No course matches {query!r}. "
                "Try a subject word or a lecturer's surname.")
    start = (page - 1) * PAGE
    lines = []
    for c in matches[start:start + PAGE]:
        line = f"{c['code']} {c['title']}"
        if response_format == "detailed":
            line += f" | {c['lecturer']} | {c['seats']} seats left"
        lines.append(line)
    remaining = len(matches) - start - PAGE
    if remaining > 0:
        lines.append(f"{remaining} more: ask for page {page + 1} "
                     "or narrow the query.")
    return "\n".join(lines) or f"There is no page {page}."
```

Some results cannot be made small: a long log, a report, an export with a thousand rows. Do not put them in the context. Save the full text where the agent can reach it and return a short description with the means to read parts of it.

```python
from pathlib import Path
from uuid import uuid4

OUT = Path("outputs")

def keep_large(text: str, limit: int = 4000) -> str:
    """Return short results as they are; save long ones."""
    if len(text) <= limit:
        return text
    OUT.mkdir(exist_ok=True)
    path = OUT / f"{uuid4().hex[:8]}.txt"
    path.write_text(text, encoding="utf-8")
    lines = text.splitlines()
    head = "\n".join(lines[:10])
    return (f"{len(lines)} lines saved to {path}. "
            f"Search that file for details. It begins:\n{head}")
```

Give the agent tools to search such a file and read ranges of it, as you would give a person who works with large documents. The context then holds a summary and the few lines that matter, while the rest stays available for checking.

## Errors that teach

An error message is the next thing the model reads, so it should say what went wrong and what to do about it. The same rule helps human users; it matters more here because the model will try something whatever you say.

| Unhelpful | Helpful |
|---|---|
| `KeyError: 'sid'` | No student with ID 'sid'. IDs look like S1234567; search by surname to find one. |
| Invalid date | The date must be YYYY-MM-DD. You sent '3 March'. |
| Error 403 | You may view this record but not change it. Ask a member of the registry to make the change. |
| Failed | The timetable service did not respond in 10 seconds. Nothing was changed; you may try once more. |

Notice the last message. After a failure that could have half-happened, the most important information is whether anything changed.

## Actions that change things

Separate tools that read from tools that write, so permissions can differ. Then make writing tools defend themselves, because the arguments arrive from a model that may be wrong or misled.

**Take identity from the session, never from the model.** A tool that shows a student their grades should not accept a student number. The program knows who is signed in and binds that in.

```python
GRADES = {"s001": {"STA 210": 68}, "s002": {"STA 210": 81}}

def grade_tool(signed_in_student: str):
    def my_grades() -> str:
        """Return the signed-in student's grades."""
        marks = GRADES.get(signed_in_student, {})
        return "\n".join(f"{c}: {m}" for c, m in marks.items()) or "None."
    return my_grades
```

No sentence in any document can persuade `my_grades` to reveal another student's marks, because the choice is not offered. The same technique fixes the account a payment tool draws on, the folder a file tool works in and the recipient list of a message tool.

**Make repetition safe.** Agents retry, and so do networks. An action performed twice can send two emails or charge a fee twice. The program, not the model, should recognise a repeated request.

```python
import hashlib
import json

DONE: dict[str, str] = {}

def once(run_id: str, name: str, arguments: dict, action) -> str:
    raw = json.dumps([run_id, name, arguments], sort_keys=True)
    key = hashlib.sha256(raw.encode()).hexdigest()
    if key in DONE:
        return f"Already done earlier in this run: {DONE[key]}"
    DONE[key] = action(**arguments)
    return DONE[key]
```

In a real system the record of completed actions lives in a database, written in the same transaction as the action or checked by the receiving service. **Show before doing** for anything consequential: a `propose_refund` that creates a pending request, as in chapter 1, is safer than a `refund` that moves money.

## Several calls at once

A model may ask for several tools in one turn, for instance to check three modules together. Reading tools can run side by side, which shortens the wait. Writing tools are safer one at a time and in the order requested, so that a failure is seen before the next action is taken.

```python
from concurrent.futures import ThreadPoolExecutor

READ_ONLY = {"find_modules", "check_eligibility", "my_registrations"}

def run_calls(calls, execute) -> list[dict]:
    if all(call.name in READ_ONLY for call in calls):
        with ThreadPoolExecutor() as pool:
            return list(pool.map(execute, calls))
    return [execute(call) for call in calls]
```

`map` returns results in the order of the calls, so each result stays beside its request. The set of read-only tools is written by you, from knowledge of your own code. For a tool from someone else's server, its own claim to be read-only is not enough to put it there.

## A worked design: module registration

Suppose an agent helps students register for modules. Start from the tasks: find modules that fit, check whether a student may take one and ask to be registered.

| Tool | Reads or writes | Returns | Guard |
|---|---|---|---|
| `find_modules` | Reads | Matching modules with seats and times | Signed-in users only |
| `check_eligibility` | Reads | Whether this student may register, and why not | Identity from the session |
| `request_registration` | Writes a request | A reference and what happens next | Repeats the eligibility check; one request per module |
| `my_registrations` | Reads | Current and pending modules | Identity from the session |

Four tools cover the job. What was left out matters as much. There is no tool to edit another student's record, raise a module's capacity or run a database query; a case that needs those goes to a person. The eligibility check runs inside `request_registration` even though there is a tool for it, because a model might skip the first call, and a rule that matters cannot depend on the model remembering it.

## Test tools with an agent

A tool can be correct and still unusable. The way to find out is to give it to an agent and watch. Write realistic tasks that need several calls, run them, and record accuracy, the number of calls, tokens used and the errors returned. Then read the transcripts. Repeated calls suggest results are too thin or pages too small. Repeated bad arguments point to an unclear name or description. Hold some tasks back and use them only to confirm that a change generalizes, so you do not tune the tools to your own examples.

> [!CASE] A date nobody asked for
> When Anthropic launched Claude's web search tool, they found that Claude was appending "2025" to its search queries. Nothing in the user's question asked for it, and the extra word skewed the results. The search engine was working and so was the model, in the sense that each did what it was told. The fix was in the tool's description, which was improved to steer the model away from the habit.
>
> The episode shows why reading transcripts matters. A test that only checked final answers would have shown somewhat worse results with no explanation. The queries in the trace showed the cause at once.

## Why a protocol

Suppose you have three applications that use models and five systems they should reach. Writing each connection by hand means fifteen integrations. The **Model Context Protocol** replaces most of that with one interface: a system is wrapped once as an MCP server, and any application that speaks the protocol can use it.

The protocol names three roles. The **host** is the application that runs the model and controls what is allowed. Inside it, a **client** manages the connection to one server. A **server** offers capabilities, and three kinds matter most.

| Primitive | Who decides to use it | Example |
|---|---|---|
| Tools | The model | `search_notes`, `create_ticket` |
| Resources | The application | A file or a database schema attached as context |
| Prompts | The user | A "review this draft" command chosen from a menu |

Messages are JSON-RPC 2.0. A local server usually runs as a subprocess and talks over standard input and output; a remote one is reached over HTTP. In the revision of the specification dated 28 July 2026, each request carries what the server needs to know about the client, so a server does not have to remember a session between calls.

```diagram
type: sequence
caption: A host discovers what a server offers, then calls a tool when the model asks for it.
messages:
  - from: Client
    to: Server
    label: "`tools/list`: what can you do?"
  - from: Server
    to: Client
    label: Names, descriptions and input schemas
  - from: Client
    to: Server
    label: "`tools/call` with the name and arguments the model chose"
  - from: Server
    to: Client
    label: Content for the model, with a flag if the call failed
```

## Building a server

The official Python SDK turns ordinary functions into MCP tools, taking the name from the function, the description from its docstring and the schema from its type hints. The code below targets version 2 of the SDK; install it with `pip install "mcp>=2"`. Version 1 used a different class name, so check which version an example was written for.

```python
# server.py
from pathlib import Path
from mcp.server.mcpserver import MCPServer
from mcp.server.mcpserver.exceptions import ToolError

NOTES = Path("notes").resolve()
server = MCPServer("course-notes")

@server.tool()
def search_notes(query: str) -> str:
    """Find lines in the course notes that contain every word of the
    query. Returns file name, line number and text."""
    words = query.lower().split()
    hits = [f"{p.name}:{n}: {line.strip()}"
            for p in sorted(NOTES.glob("*.md"))
            for n, line in enumerate(p.read_text().splitlines(), 1)
            if words and all(w in line.lower() for w in words)]
    return "\n".join(hits[:20]) or "No matching line. Try other words."

@server.tool()
def read_note(name: str) -> str:
    """Return one note. Use a name exactly as search_notes shows it."""
    path = (NOTES / name).resolve()
    if not (path.is_relative_to(NOTES) and path.is_file()):
        raise ToolError(f"No note is called {name!r}. Search first.")
    return path.read_text()

if __name__ == "__main__":
    server.run()
```

The `ToolError` matters. The SDK treats any other exception as a crash: the model is told only that the tool failed, and the message stays in the server's log. That protects internal details, and it also means that your careful error text reaches the model only if you raise the right type.

The same SDK provides a client that can connect to a server object in memory, which makes testing quick.

```python
import asyncio
from mcp import Client
from server import server

async def main() -> None:
    async with Client(server) as client:
        listed = await client.list_tools()
        tools = [{"name": t.name, "description": t.description,
                  "input_schema": t.input_schema} for t in listed.tools]
        print([t["name"] for t in tools])
        result = await client.call_tool("search_notes",
                                        {"query": "midterm"})
        print(result.is_error, result.content[0].text)

asyncio.run(main())
```

Tools are not the only thing a server offers. A resource is data the host can attach, addressed by a URI, and a prompt is a template the user picks. Both are declared the same way; add these to `server.py`.

```python
@server.resource("notes://index")
def index() -> str:
    """The names of all notes."""
    return "\n".join(sorted(p.name for p in NOTES.glob("*.md")))

@server.prompt()
def revise(topic: str) -> str:
    """Plan a revision session on one topic."""
    return (f"Using the course notes, plan one hour of revision on "
            f"{topic}. Cite the note and line for every fact.")
```

The list comprehension in the client is the bridge to chapter 2. MCP's tool description maps directly onto the `tools` argument of a model request, and `call_tool` replaces the local function call inside `execute`. The loop itself does not change.

## Trusting someone else's server

A tool server is both code that runs and text that your model reads. A server you did not write can misbehave in either way. Its descriptions enter your prompt, so a hostile description can instruct the model; its results enter the context, so they can carry injected instructions; and a local server runs with whatever access your process gives it. The annotations a server attaches, such as `readOnlyHint` or `destructiveHint`, are claims rather than guarantees, and the protocol's own library warns clients never to base decisions on them when the server is untrusted.

Before connecting a server, know who publishes it, pin the version you reviewed, give it the narrowest credentials that work and require a person's approval for actions that matter. The specification expects hosts to obtain the user's consent before invoking a tool. Chapter 11 returns to these threats and to defences that do not depend on the model noticing them.

## Exercises

1. List the tools you would give an agent that helps with module registration. Justify each, and name one endpoint you deliberately left out.
2. Rewrite the description of `search_notes` for a version of the server whose notes are organised by week. Test both descriptions on ten questions and compare the first query the model tries.
3. Add a `response_format` argument to `search_notes`. Measure how many tokens each form uses on the same query.
4. Write a test that calls `read_note` with `../server.py` and checks both that the call is marked as an error and that the message tells the model what to do.
5. Find a published MCP server you might use. Read its tool descriptions and code, and write half a page on what it can read, what it can change and what you would restrict.

## Summary

Tools are interfaces designed for a model. Build a few that match real tasks, name and describe them as you would for a new colleague, return only what informs the next step, page what is long and write errors that say what to do. Protect actions by binding identity in code, validating arguments and making repetition harmless, and test tools by watching an agent use them. MCP packages tools in servers that many hosts can use; it standardises the connection, not the trust, which you still have to decide server by server.
