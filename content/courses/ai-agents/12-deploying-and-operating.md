---
title: Deploying and Operating Agents
summary: Running an agent as a service, with queues for long work, durable state, versioned releases, traces and metrics, cost and privacy, and the routines that keep it safe.
practice: 120
objectives:
  - Choose between synchronous, streamed, background and scheduled execution for a task.
  - Run long work through a queue with durable state, so that restarts neither lose nor repeat it.
  - Version the model, instructions, tools and code together and release changes gradually with a way back.
  - Instrument runs so that traces and metrics answer operational questions.
  - Manage cost, latency and personal data, and prepare for incidents.
terms:
  - term: Worker
    definition: A process that takes jobs from a queue and carries them out.
  - term: Durable state
    definition: Information kept outside the running process, so that it survives restarts and can be read by any worker.
  - term: Release
    definition: One fixed combination of model, instructions, tools and code that can be tested, deployed and rolled back together.
  - term: Canary release
    definition: Sending a small share of traffic to a new release and watching it before sending more.
  - term: Rainbow deployment
    definition: Running old and new versions side by side and moving traffic across gradually, so that work in progress can finish.
  - term: Trace
    definition: The record of one run as a tree of timed steps.
  - term: Span
    definition: One timed step within a trace, such as a model call or a tool call.
sources:
  - otel-genai
  - anthropic-research
  - anthropic-context
quiz:
  - q: A task takes about twenty minutes. Which design suits it best?
    options:
      - A web request that stays open until the answer arrives.
      - A background job with saved state and a notification when it finishes.
      - A new process started by the user's browser.
      - Running the task in the database.
    answer: 1
    why: Connections and processes are interrupted over twenty minutes. A queued job with checkpoints survives and can report when done.
  - q: Two workers must never run the same job at once. What makes claiming safe?
    options:
      - Claiming inside a transaction that locks before reading.
      - Each worker waiting a random moment.
      - Asking the model which worker should run it.
      - Keeping the queue in each worker's memory.
    answer: 0
    why: Reading and marking a job must happen as one step that no other worker can interleave.
  - q: Why should a running job stay on the release it started with?
    options:
      - Old releases are always better.
      - It makes the logs shorter.
      - Its history was produced under those instructions and tools, and may not fit the new ones.
      - Releases cannot be changed.
    answer: 2
    why: Changing tools or instructions halfway can break the pairing of calls and results or change behaviour mid-task.
  - q: Which measure best reflects cost for an agent that sometimes fails?
    options:
      - The price per million tokens.
      - The number of tools.
      - The length of the instructions.
      - Total spend divided by the number of successful tasks.
    answer: 3
    why: Failed runs cost money too. Dividing by successes counts them.
  - q: A canary release gets 5% of users. How should users be assigned?
    options:
      - At random on every request.
      - Deterministically from a hash of the user, so each person sees one version.
      - By alphabetical order of names.
      - Only new users.
    answer: 1
    why: A stable assignment keeps each conversation on one version and makes comparisons meaningful.
  - q: What should happen to the full text of users' conversations in logs?
    options:
      - Kept for ever for debugging.
      - Sent to every developer by email.
      - Kept only as long as needed, protected and redacted where possible.
      - Deleted before anything can be debugged.
    answer: 2
    why: Traces contain personal data. Keep what debugging needs, restrict who reads it and set a retention period.
---

On a laptop, an agent is a script that you watch. As a service, it runs while you sleep, for many people at once, through deployments, outages and price changes, holding data that belongs to others. Nothing in the loop changes. Everything around it does.

This last chapter covers that surrounding system: where runs happen, how their state survives, how changes reach users safely, how you know what is going on and what keeping it running requires.

## Choosing how to run

| Mode | Suits | Example |
|---|---|---|
| Request and response | A few seconds | Classifying an enquiry |
| Streamed response | Up to a minute or two, with someone watching | A chat that shows progress and partial text |
| Background job | Minutes or hours | Researching and writing a report |
| Scheduled run | Recurring checks | A daily scan for approaching deadlines |

Show progress for anything a person waits on. Naming the step under way, such as "reading the fee regulations", tells them the system is alive and lets them stop it if it has misunderstood.

## Queues and workers

Long tasks do not belong inside a web request. The request should record a job and return; a **worker** picks it up, runs the loop and stores the result. The queue absorbs bursts, limits how many runs execute at once and lets work survive a restart.

```diagram
type: flow
caption: A long task as a queued job. State is saved at every step, so any worker can finish it.
steps:
  - label: Accept
    detail: Record the job and reply at once
  - label: Claim
    detail: One worker takes it
  - label: Run
    detail: The loop saves a checkpoint each step
  - label: Store
    detail: Result and trace are written down
  - label: Notify
    detail: The person learns it is done
```

Many queueing services exist. The mechanism is small enough to see in SQLite.

```python
import sqlite3
import time

def connect(path: str = "jobs.db") -> sqlite3.Connection:
    db = sqlite3.connect(path, isolation_level=None)
    db.execute(
        "CREATE TABLE IF NOT EXISTS jobs (id INTEGER PRIMARY KEY, "
        "question TEXT, state TEXT DEFAULT 'queued', "
        "claimed REAL, answer TEXT)")
    return db

def claim(db, stale_after: float = 600):
    """Take a waiting job, or one whose worker has gone quiet."""
    now = time.time()
    db.execute("BEGIN IMMEDIATE")
    row = db.execute(
        "SELECT id, question FROM jobs WHERE state = 'queued' "
        "OR (state = 'running' AND claimed < ?) ORDER BY id LIMIT 1",
        (now - stale_after,)).fetchone()
    if row:
        db.execute("UPDATE jobs SET state = 'running', claimed = ? "
                   "WHERE id = ?", (now, row[0]))
    db.execute("COMMIT")
    return row
```

`BEGIN IMMEDIATE` takes the write lock before reading, so two workers cannot claim the same row. A job whose worker has died stays marked as running until its claim grows stale, after which another worker takes it over. So a live worker must keep its claim fresh.

```python
def work_once(db, run) -> bool:
    job = claim(db)
    if not job:
        return False
    job_id, question = job

    def heartbeat() -> None:
        db.execute("UPDATE jobs SET claimed = ? WHERE id = ?",
                   (time.time(), job_id))

    try:
        state, answer = "done", run(job_id, question, heartbeat)
    except Exception as error:
        state, answer = "failed", f"{type(error).__name__}: {error}"
    db.execute("UPDATE jobs SET state = ?, answer = ? WHERE id = ?",
               (state, answer, job_id))
    return True
```

The `run` function calls `heartbeat` at each step and resumes from the checkpoint of chapter 9 if one exists. Set the stale period longer than the longest single step, and rely on the action ledger for safety: if a slow worker is wrongly presumed dead and two run the same job, the ledger still performs each effect once.

## State lives outside the process

Histories, checkpoints, memories and records of actions belong in a database, keyed by conversation or job. Then any worker can continue any task, and replacing a machine loses nothing. Guard against two messages in one conversation being processed at once, for instance with a per-conversation lock, or their tool calls and results will interleave into a history the API rejects. Keep personal data only as long as needed, and make deletion reach every copy.

## Where the worker runs

The worker is an ordinary process, and the usual choices apply. A long-running server or container suits steady traffic and long tasks. Serverless functions suit short, bursty work, but they limit how long a run may last, so a long task must checkpoint and continue in a new invocation. Managed agent services run the loop and provide an isolated workspace for code, which saves operating effort and gives less control over the details. Whatever you choose, keep the harness itself portable: a plain function that takes a history and tools will move between these hosts, while logic tangled into a particular platform will not.

If the agent runs code or commands, give each run its own sandbox that is destroyed afterwards, as chapter 11 advised. Containers share the host's kernel, so for hostile input prefer stronger isolation, such as a virtual machine per run.

## One conversation at a time

People send a second message before the first is answered. If both are processed at once, each run reads the history as it was, and their results are appended in an unpredictable order. In a single process, a lock per conversation is enough.

```python
import threading
from collections import defaultdict

locks: dict = defaultdict(threading.Lock)

def handle(conversation: str, message: str, history: dict, run) -> str:
    """Process one message while holding the conversation's lock."""
    with locks[conversation]:
        messages = history.setdefault(conversation, [])
        messages.append({"role": "user", "content": message})
        answer = run(messages)
        messages.append({"role": "assistant", "content": answer})
        return answer
```

With several servers, the lock must live in the shared database, as the job claim does. A queue can also serve the purpose, by processing each conversation's messages in order. Tell the user when a message is waiting, and let them cancel a run that their second message has made pointless.

## Secrets and configuration

Keys for the model provider and for tools are configuration, not code. Keep them in the deployment's secret store or environment, give each environment its own, and rotate them on a schedule and after any suspected leak. Never put them in instructions, tool results or logs. Separate development from production completely, including their data: the incident in chapter 9 began with an agent that could reach a live database while its owner believed changes were frozen.

## Version everything together

The behaviour of an agent comes from the model, the instructions, the tool definitions and the harness. Change any one and it is a different agent. Treat the combination as one **release** with an identifier, and record that identifier on every run.

```python
import hashlib
import json
from dataclasses import asdict, dataclass

@dataclass(frozen=True)
class Release:
    model: str
    instructions: str
    tools: tuple
    harness: str

    def version(self) -> str:
        raw = json.dumps(asdict(self), sort_keys=True)
        return hashlib.sha256(raw.encode()).hexdigest()[:12]
```

Name an exact model version where the provider offers one, so that behaviour changes when you decide, not when a default moves. Store a job's release with the job and finish it on that release, since its history was written under those instructions and tools.

## Releasing without surprises

A safe release passes the regression suite of chapter 10, then meets real traffic a little at a time.

```diagram
type: funnel
caption: Each stage admits more traffic only if the measures of the one before hold.
stages:
  - label: Regression suite
    detail: No tasks lost
  - label: Shadow runs
    detail: Real inputs, no actions taken
  - label: Canary
    detail: A few percent of users
  - label: Everyone
    detail: The old release kept ready to return
```

In a shadow run the new release processes real inputs with its actions switched off, so that its choices can be compared with the old one's. For a canary, assign users by a stable hash, so that each person sees one version throughout.

```python
def bucket(user: str, salt: str) -> int:
    digest = hashlib.sha256(f"{salt}:{user}".encode()).hexdigest()
    return int(digest[:8], 16) % 100

def choose(user: str, stable: Release, candidate: Release,
           share: int) -> Release:
    """Give `share` percent of users the candidate release."""
    return candidate if bucket(user, candidate.version()) < share else stable
```

Long-running agents make releases harder, because work is always in progress. Anthropic described using **rainbow deployments** for its research system: old and new versions run together while traffic moves gradually across, so that agents already running are not broken by an update. Rolling back should be as easy as rolling forward, and tested before it is needed.

> [!CASE] Operating a multi-agent research system
> Anthropic reported several production problems with its research feature that a demonstration would not show. Agents run for a long time and hold state, so small system errors could derail a run, and restarting from the beginning was expensive and frustrating; the team built resumption from the point of failure, together with retries and checkpoints. Agents are not deterministic, so reproducing a user's complaint was hard; full tracing of decisions let engineers see why an agent had failed, and they monitored patterns of behaviour without reading the content of individual conversations, to protect privacy. Updates could break agents mid-run, which led to rainbow deployments.

## Seeing what happens

A **trace** records one run as a tree of **spans**: each model call, tool call and sub-agent, with its timing and result. The OpenTelemetry project is defining shared conventions for this, including span types for invoking an agent and executing a tool. They are still marked as in development, so names may change, but using them lets standard tools read your traces.

```python
import uuid
from contextlib import contextmanager

@contextmanager
def span(trace: str, name: str, record, **attributes):
    """Time one step and record it, whether or not it fails."""
    entry = {"trace": trace, "span": uuid.uuid4().hex[:8],
             "name": name, **attributes}
    start = time.monotonic()
    try:
        yield entry
        entry["status"] = "ok"
    except Exception as error:
        entry["status"] = type(error).__name__
        raise
    finally:
        entry["seconds"] = round(time.monotonic() - start, 3)
        record(entry)
```

Wrap each tool call in `span(run_id, "execute_tool", log, tool=call.name)` and each run in an `invoke_agent` span, and add token counts from each response to the entry. From the records, compute what you need to operate:

- **Outcomes**: the share of runs that complete, refuse, exhaust a budget, fail on a tool or reach a person.
- **Latency**: the typical and the slowest five percent, which users feel most.
- **Cost**: tokens per run and cost per successful task.
- **Tools**: error rates and timeouts for each.
- **Approvals**: how often people refuse what the agent proposes.

Alert on changes, not only on failures. A rise in budget exhaustion often reveals a broken tool or a shift in behaviour before anyone complains. Traces hold users' words, so restrict who can read them, redact what you can and delete them on schedule.

## Cost and speed

Most of an agent's cost is input tokens, paid again at every step. Cache the stable prefix, as in chapter 5, and keep results short. Use a smaller model for simple, high-volume steps where the suite shows it is good enough. Run independent calls in parallel. For work nobody is waiting for, batch processing is usually cheaper. Set a budget for each run and a daily limit for the whole service, so that a bug or an abusive user cannot spend without bound.

Providers limit how many requests and tokens you may send per minute. A queue with a fixed number of workers keeps you inside the limit; retries that respect the provider's waiting time, as in chapter 9, handle the rest.

## Limits for each user

A global budget protects the service; a per-user limit protects users from one another. A **token bucket** allows short bursts while bounding the average. Each user's bucket refills at a steady rate, and each run takes from it.

```python
class Bucket:
    def __init__(self, capacity: float, per_second: float,
                 clock=time.monotonic):
        self.capacity, self.rate, self.clock = capacity, per_second, clock
        self.level, self.seen = capacity, clock()

    def take(self, amount: float = 1.0) -> bool:
        now = self.clock()
        self.level = min(self.capacity,
                         self.level + (now - self.seen) * self.rate)
        self.seen = now
        if amount > self.level:
            return False
        self.level -= amount
        return True
```

A bucket of capacity five refilling once a minute lets a student ask five questions at once and then one a minute. When a request is refused, say why and when to try again. Charge by estimated cost rather than by request if some requests are far more expensive than others.

## People and data

Tell users what the agent can and cannot do, when it is acting and when a person will follow up. Offer a way to reach a human that does not require persuading the agent. Know what data leaves your system: what you send to a model provider, how long it is retained there and under what agreement. Send only what the task needs. Where the law gives people rights over their data, such as access and deletion, design for those requests before the first one arrives.

## Learning from incidents

When something goes wrong, contain it first and explain it afterwards. Then write down what happened, in order, with the traces; what each safeguard did or failed to do; and what will change. Look for the condition that made the error possible, not the person who triggered it, or people will stop reporting problems. Give every action an owner and a date. An incident is closed when the failing case is in the evaluation suite and the change that fixes it has been released.

User feedback is the cheapest monitor you have. A button to report a wrong answer, attached to the trace of that run, turns a complaint into a reproducible case. Watch also for silent signals, such as people rephrasing the same question, abandoning a run halfway or undoing what the agent did.

## Running it day to day

Operating an agent is a routine, not an event. Review a sample of traces every week. Turn each failure into an evaluation task. Re-run the suites when a provider changes a model or a tool's service changes. Keep a switch that stops the agent or one of its tools at once, and practise using it. Before launch, be able to answer yes to each of these:

| Question | Chapter |
|---|---|
| Is every run bounded in steps, time and money? | 2, 9 |
| Are consequential actions recorded, repeat-safe and approved where needed? | 4, 9 |
| Has the trifecta been removed or controlled? | 11 |
| Does this exact release pass the regression suite? | 10 |
| Can any run be traced, and any tool switched off? | 12 |
| Can a person's data be shown to them and deleted? | 6, 12 |

## Exercises

1. Put your agent behind the job queue. Kill a worker mid-run and confirm that another finishes the job without repeating an action.
2. Define a release for your agent. Change one tool description and confirm that the version changes.
3. Trace twenty runs. From the records alone, report the outcome shares, the slowest run and the cost per successful task.
4. Write a one-page plan for releasing a new model version, including the measure that would make you roll back.
5. Write the privacy notice a student would see before using your assistant, in plain words.

## Summary

A service needs more than a loop. Run long work as queued jobs whose state lives in a database, version model, instructions, tools and code as one release, and move changes to users in stages with a way back. Trace every run, watch outcomes, latency and cost, and keep both spending and access bounded. Treat people's data with care, keep a way to stop the agent and feed every failure back into the evaluation suite. That routine, more than any single technique in this course, is what makes an agent worth trusting.
