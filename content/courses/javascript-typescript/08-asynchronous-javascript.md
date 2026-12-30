---
title: Asynchronous JavaScript
summary: How one thread handles many waiting tasks at once, and how to write code that waits for results without losing errors or order.
practice: 110
objectives:
  - Describe the call stack, the task queue and the microtask queue, and predict the order in which code runs.
  - Use promises and async and await to express steps that wait for results.
  - Run independent operations concurrently and choose the right combinator for them.
  - Handle errors, timeouts and cancellation in asynchronous code.
  - Recognise race conditions caused by awaiting while holding stale state.
terms:
  - term: Asynchronous operation
    definition: Work whose result arrives later, such as a network request or a timer, without blocking other code.
  - term: Event loop
    definition: The mechanism that takes waiting callbacks from queues and runs them one at a time when the call stack is empty.
  - term: Callback
    definition: A function handed to another function to be called later.
  - term: Promise
    definition: An object that stands for a result that will be available later, fulfilled with a value or rejected with a reason.
  - term: Microtask
    definition: A short job, such as a promise callback, that runs as soon as the current code finishes, before other queued tasks.
  - term: Race condition
    definition: A fault whose effect depends on the order in which concurrent operations happen to finish.
sources:
  - mdn-guide
  - ecma-262
  - html-event-loop
  - node-errors
  - node15
  - eloquent-js
quiz:
  - q: What runs first after the current code finishes?
    options:
      - A setTimeout callback with a delay of zero.
      - Whichever was scheduled last.
      - A click handler.
      - Waiting promise callbacks.
    answer: 3
    why: The microtask queue is emptied before the event loop takes the next task.
  - q: What does an async function return?
    options:
      - Its return value directly.
      - Nothing.
      - A promise for its return value.
      - A callback.
    answer: 2
    why: Even a plain number is wrapped in a promise, and a thrown error becomes a rejection.
  - q: Two independent requests take a second each. How long do they take if awaited one after the other, and together with Promise.all?
    options:
      - About two seconds, then about one second.
      - About one second either way.
      - About two seconds either way.
      - About one second, then about two seconds.
    answer: 0
    why: Starting both before waiting lets their waiting time overlap.
  - q: Which combinator waits for every promise and reports each outcome?
    options:
      - Promise.all
      - Promise.race
      - Promise.any
      - Promise.allSettled
    answer: 3
    why: It never rejects early, so it suits tasks whose failures should not cancel the others.
  - q: Why does names.forEach with an async callback not wait for the work to finish?
    options:
      - forEach runs on another thread.
      - forEach ignores the promises its callbacks return.
      - async functions cannot be callbacks.
      - The array is copied first.
    answer: 1
    why: Use for...of with await to go one at a time, or Promise.all with map to go together.
  - q: What does Node do by default, since version 15, with a rejected promise that nothing handles?
    options:
      - Treats it as an uncaught error and ends the process.
      - Retries the operation.
      - Ignores it silently.
      - Converts it into a warning only.
    answer: 0
    why: The default changed from a warning to throwing, so failures cannot pass unnoticed.
  - q: Two deposits each read the balance, wait, then write the old value plus their amount. What can happen?
    options:
      - The balance is always correct.
      - The program deadlocks.
      - One deposit overwrites the other and is lost.
      - Both deposits are rejected.
    answer: 2
    why: Each works from the same stale value, so the later write discards the earlier one.
---

A web page waiting for data from a server must still scroll and respond to taps. A server waiting for a database must go on answering other requests. JavaScript manages this with a single thread of execution and an arrangement for running code later, when a result has arrived. Understanding that arrangement explains most surprises about the order in which things happen, and it is what makes it possible to do many things at once without threads of your own.

## One thing at a time

JavaScript runs one piece of code at a time. The **call stack** records which functions are running: calling a function adds a frame, returning removes it. While a function runs, nothing else can happen in that program. A calculation that takes five seconds freezes the page for five seconds, however many timers or clicks are waiting:

```javascript
setTimeout(() => console.log('timer'), 0);
const end = Date.now() + 50;
while (Date.now() < end) {
  // busy: nothing else can run
}
console.log('finished busy work');
```

```text
finished busy work
timer
```

The timer was due immediately but could not run until the loop ended. Slow operations such as network requests and file reads are therefore not waited for in this way. Instead, the program asks the environment to start the operation, gives it a function to call when the result is ready, and carries on.

## The event loop

The environment, a browser or Node, does the waiting. When a timer expires or a response arrives, it places the corresponding callback in a queue. The **event loop** takes one callback from the queue whenever the call stack is empty, runs it to completion and takes the next. There are two kinds of queue. Ordinary **tasks** include timers, input events and messages. **Microtasks**, chiefly promise callbacks, have priority: after the current code finishes, all waiting microtasks run before the next task.

```diagram
type: cycle
caption: Each turn of the event loop runs one task, then empties the microtask queue, then lets the browser draw.
steps:
  - { label: "Run a task", detail: "A timer, a click or a message" }
  - { label: "Run microtasks", detail: "All waiting promise callbacks" }
  - { label: "Render", detail: "In a browser, when needed" }
  - { label: "Wait", detail: "Until the next task is queued" }
```

That rule explains the following order:

```javascript
console.log('start');
setTimeout(() => console.log('timeout'), 0);
Promise.resolve().then(() => console.log('promise'));
queueMicrotask(() => console.log('microtask'));
console.log('end');
```

```text
start
end
promise
microtask
timeout
```

All the synchronous code runs first; then the two microtasks, in the order they were queued; then the timer. A delay given to `setTimeout` is therefore a minimum, not a promise: the callback runs when the delay has passed **and** the stack is free.

In a browser, this also explains why pages feel sluggish. The screen cannot be redrawn while a task is running, and performance tools flag any task longer than 50 milliseconds as a **long task**, because people begin to notice a delay in response to a tap at around that point. Splitting work into shorter tasks keeps the interface responsive even when the total amount of work is the same.

## Callbacks

The original way to use an asynchronous result is to pass a **callback**. Older Node interfaces follow a convention in which the first argument is an error and the second the result. It works, but steps that depend on each other become nested inside one another, and each level must handle errors separately:

```javascript
function findMember(name, done) {
  setTimeout(() => done(null, { name, id: 7 }), 5);
}
function findPayments(id, done) {
  setTimeout(() => done(null, [25_000, 25_000]), 5);
}

findMember('Ngozi', (error, member) => {
  if (error) return console.log('lookup failed');
  findPayments(member.id, (error, payments) => {
    if (error) return console.log('payments failed');
    console.log(member.name, payments.length);
  });
});
```

```text
Ngozi 2
```

With five dependent steps the code marches rightwards and errors are easy to lose. Promises were added to the language to fix this.

## Promises

A **promise** is an object representing a result that is not yet available. It starts **pending**, and then either **fulfils** with a value or **rejects** with a reason, once and for all. `then` registers what to do with the value and returns a new promise, so steps can be chained; `catch` handles a rejection from anywhere earlier in the chain; `finally` runs in both cases:

```javascript
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

wait(5, { name: 'Ngozi', id: 7 })
  .then((member) => wait(5, [25_000, 25_000]).then((payments) => ({ member, payments })))
  .then(({ member, payments }) => console.log(member.name, payments.length))
  .catch((error) => console.log('failed:', error.message))
  .finally(() => console.log('done'));
```

```text
Ngozi 2
done
```

Whatever a `then` callback returns becomes the value of the next step; if it returns a promise, the chain waits for it. An error thrown inside a callback rejects the promise, so a single `catch` at the end covers the whole chain.

Older callback interfaces can be wrapped so that they return promises. In Node, `util.promisify` does this for any function that follows the error-first convention, and many built-in modules already offer promise versions, such as `node:fs/promises`:

```javascript
import { promisify } from 'node:util';

function findMember(name, done) {
  setTimeout(() => done(null, { name, id: 7 }), 5);
}

const findMemberAsync = promisify(findMember);
console.log(await findMemberAsync('Ngozi'));
```

```text
{ name: 'Ngozi', id: 7 }
```

## async and await

The `async` and `await` keywords let the same logic read like ordinary sequential code. An `async` function always returns a promise. Inside it, `await` pauses that function until a promise settles, without blocking anything else; a rejection is thrown at the `await`, where `try` and `catch` work as usual:

```javascript
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

async function report(name) {
  try {
    const member = await wait(5, { name, id: 7 });
    const payments = await wait(5, [25_000, 25_000]);
    return `${member.name}: ${payments.length} payments`;
  } catch (error) {
    return `could not report: ${error.message}`;
  }
}

console.log(report('Ngozi') instanceof Promise);
console.log(await report('Ngozi'));
```

```text
true
Ngozi: 2 payments
```

At the top level of a module, `await` can be used directly, as in the last line.

One detail matters for reasoning about order. An `async` function runs immediately, like any other, until it reaches its first `await`. Only the rest is postponed:

```javascript
async function second() {
  console.log('2: inside second');
  await null;
  console.log('5: after the await');
}

console.log('1: start');
second();
console.log('3: after calling second');
queueMicrotask(() => console.log('6: a microtask queued later'));
console.log('4: end of the script');
```

```text
1: start
2: inside second
3: after calling second
4: end of the script
5: after the await
6: a microtask queued later
```

A common mistake is to wrap something that already returns a promise in `new Promise`, adding code and often losing errors along the way. If a function returns a promise, simply `await` it or return it. Reserve `new Promise` for adapting callback or event interfaces, and remember to reject as well as resolve.

## Running things together

Awaiting one operation after another makes the second wait for the first, even when they are independent. Starting both first and then waiting lets them overlap:

```javascript
function fetchPart(name, ms) {
  console.log(`start ${name}`);
  return new Promise((resolve) =>
    setTimeout(() => {
      console.log(`done ${name}`);
      resolve(name);
    }, ms),
  );
}

console.log('one after another');
await fetchPart('balance', 20);
await fetchPart('history', 10);
console.log('together');
await Promise.all([fetchPart('balance', 20), fetchPart('history', 10)]);
```

```text
one after another
start balance
done balance
start history
done history
together
start balance
start history
done history
done balance
```

Four **combinators** wait for several promises in different ways:

| Combinator | Fulfils when | Rejects when |
|---|---|---|
| `Promise.all` | Every promise has fulfilled, giving all values | Any one rejects |
| `Promise.allSettled` | Every promise has settled, giving each outcome | Never |
| `Promise.race` | The first promise settles, if it fulfils | The first to settle rejects |
| `Promise.any` | Any one fulfils | All reject, with an `AggregateError` |

```javascript
const ok = (value, ms) => new Promise((resolve) => setTimeout(resolve, ms, value));
const fail = (reason, ms) => new Promise((_, reject) => setTimeout(reject, ms, new Error(reason)));

const results = await Promise.allSettled([ok('sent', 10), fail('no network', 5)]);
console.log(results.map((r) => r.status));
console.log(await Promise.race([ok('slow', 30), ok('fast', 10)]));
console.log(await Promise.any([fail('first', 5), ok('second', 10)]));
try {
  await Promise.all([ok(1, 10), fail('one failed', 5)]);
} catch (error) {
  console.log(error.message);
}
```

```text
[ 'fulfilled', 'rejected' ]
fast
second
one failed
```

Use `all` when every result is needed, `allSettled` when failures should be reported but not stop the others, such as sending reminders to twelve members, `any` for redundant sources and `race` to take whichever answer comes first. None of them cancels the operations that are no longer needed.

Sometimes running everything at once is too much: sending thousands of messages together may exceed a service's limits or exhaust memory. The answer is to keep a fixed number of operations in progress and start the next as each finishes:

```javascript
async function mapWithLimit(items, limit, task) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const index = next;
      next += 1;
      results[index] = await task(items[index]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

let running = 0;
let most = 0;
const sent = await mapWithLimit(['a', 'b', 'c', 'd', 'e'], 2, async (item) => {
  running += 1;
  most = Math.max(most, running);
  await new Promise((resolve) => setTimeout(resolve, 5));
  running -= 1;
  return item.toUpperCase();
});
console.log(sent, most);
```

```text
[ 'A', 'B', 'C', 'D', 'E' ] 2
```

Each worker takes the next item, waits for it and takes another. The results keep the order of the input, whatever order the operations finish in.

## Errors that slip away

An `await` without `try` passes a rejection to the caller, which is fine as long as some caller handles it. Forgetting to await is more dangerous. The function returns before the work has finished, and a failure has no one to catch it:

```javascript
async function save() {
  throw new Error('disk full');
}

save();
console.log('after calling save');
```

```text
after calling save
Error: disk full
```

The process ended with the error. A related mistake is passing an `async` function to `forEach`, which ignores the promises it returns, so the next line runs before the work is done:

```javascript
const send = (name) =>
  new Promise((resolve) => setTimeout(() => resolve(console.log(`sent to ${name}`)), 10));
const names = ['Ngozi', 'Tabi'];

names.forEach(async (name) => {
  await send(name);
});
console.log('all sent?');
await send('the treasurer');
```

```text
all sent?
sent to Ngozi
sent to Tabi
sent to the treasurer
```

Write `for (const name of names) await send(name);` to go one at a time, or `await Promise.all(names.map(send))` to go together. Code-checking tools can warn about promises that are neither awaited nor handled.

> [!CASE] When Node stopped ignoring lost failures
> For years, a rejected promise that nothing handled only printed a warning in Node, and the program carried on. Services could run for a long time in a broken state: a failed database write, a warning lost among other log lines and data that was never saved.
>
> Version 15, released in October 2020, changed the default so that an unhandled rejection is treated as an uncaught error, which ends the process. The change surprised applications that had been relying on the old behaviour without knowing it, and in doing so revealed failures that had been there all along. It is a good example of choosing to fail loudly: a crash that is noticed and restarted is usually safer than a silent loss.

## Cancelling and timing out

Some operations should not be waited for indefinitely. An `AbortController` produces a **signal** that can be passed to `fetch` and many other interfaces; calling `abort` cancels the work and rejects its promise. `AbortSignal.timeout` creates a signal that aborts by itself:

```javascript
const slow = (signal) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, 1000, 'done');
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

const controller = new AbortController();
setTimeout(() => controller.abort(), 10);

for (const signal of [controller.signal, AbortSignal.timeout(20)]) {
  try {
    await slow(signal);
  } catch (error) {
    console.log(error.name);
  }
}
```

```text
AbortError
TimeoutError
```

Temporary failures, such as a busy server, are often worth retrying, with a growing delay between attempts so that a struggling service is not overwhelmed. Retry only operations that are safe to repeat. Sending a payment twice is not, unless the server can recognise the repeat by an identifier you send with it.

## Timers, and waiting for a pause

`setTimeout` runs a function once after a delay, and `setInterval` repeatedly. Both return a handle that `clearTimeout` or `clearInterval` cancels. An interval does not wait for the previous run to finish, so for repeated asynchronous work it is safer to schedule the next timeout only after the work is done, or the runs can pile up.

A common use of timers is **debouncing**: waiting until events stop arriving before acting. A search box that queries a server on every keystroke wastes requests and may show results out of order:

```javascript
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

const search = debounce((text) => console.log(`searching for ${text}`), 20);
search('N');
search('Ng');
search('Ngo');
```

```text
searching for Ngo
```

Each call cancels the previous timer, so only the last one survives. The function returned by `debounce` is a closure that remembers its own timer, as in chapter 3.

## Work that does not wait

Asynchronous code helps with **waiting**, not with **computing**. An `await` on a slow network request lets other work proceed; a long loop does not, however it is wrapped in promises, because it occupies the only thread. A server that compresses a large file or resizes images inside a request handler makes every other user wait.

For heavy computation, move the work off the main thread: web workers in the browser and worker threads in Node run JavaScript on separate threads that communicate by sending messages. Alternatively, break the work into small pieces and yield between them so that other tasks can run, or hand the job to a separate service that processes a queue. First measure, though. Most programs in everyday applications spend their time waiting, not calculating, and the tools of this chapter are enough.

## Shared state across await

Because only one piece of code runs at a time, ordinary statements cannot interrupt each other. But every `await` is a point where other code may run, and state read before it may be out of date after it. Two deposits made at nearly the same moment show the fault:

```javascript
let balance = 0;
const pause = () => new Promise((resolve) => setTimeout(resolve, 5));

async function deposit(amount) {
  const current = balance;
  await pause();
  balance = current + amount;
}

await Promise.all([deposit(25_000), deposit(25_000)]);
console.log(balance);
```

```text
25000
```

One deposit has vanished, because both started from a balance of zero. This is a **race condition**. Read and update shared values without an `await` between them, or make operations queue so that only one runs at a time. In a real system the same problem occurs between different servers, where the database must enforce the rule, for example by adding to the stored balance in a single operation rather than reading and writing it back.

## Streams of results

An **async generator** produces values over time, and `for await...of` consumes them as they arrive. It suits paged results from a server, where the next page is fetched only when needed:

```javascript
async function* members() {
  for (const page of [['Ngozi', 'Tabi'], ['Abena']]) {
    await new Promise((resolve) => setTimeout(resolve, 5));
    yield* page;
  }
}

for await (const name of members()) console.log(name);
console.log(await Array.fromAsync(members()));
```

```text
Ngozi
Tabi
Abena
[ 'Ngozi', 'Tabi', 'Abena' ]
```

`Array.fromAsync` collects the values into an array when you want them all at once.

## Testing code that waits

A test for asynchronous code must itself wait: return the promise or use an `async` test function, or the test finishes before the work and passes whatever happens. Waiting for real delays makes tests slow and unreliable, so Node's test runner can replace the timers with ones you control, and advance time at will:

```javascript
import assert from 'node:assert/strict';
import { it } from 'node:test';

it('sends the reminder after one day without waiting a day', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let sent = false;
  setTimeout(() => {
    sent = true;
  }, 86_400_000);

  t.mock.timers.tick(86_399_999);
  assert.equal(sent, false);
  t.mock.timers.tick(1);
  assert.equal(sent, true);
});
```

The test checks both that nothing happens too early and that the reminder is sent on time, in a few milliseconds.

## Exercises

1. Predict, then check, the output of a program that mixes synchronous logs, two timers with different delays and two promise chains. Explain each position.
2. Write `withTimeout(promise, ms)` that rejects with a helpful error if the promise takes too long, and test both outcomes.
3. Send reminders to a list of members, at most three at a time, and report which failed without stopping the others.
4. Write `retry(task, attempts)` with a doubling delay, and tests showing that it succeeds on a later attempt and gives up after the last.
5. Fix the deposit race in two ways, one by restructuring the function and one with a queue, and test both with many concurrent deposits.

## Summary

JavaScript runs one piece of code at a time and uses the event loop to run callbacks later, giving priority to promise callbacks. Promises and `async`/`await` express sequences of waiting steps with ordinary error handling. Start independent operations before awaiting them, choose the combinator that matches how failures should be treated and never leave a promise unhandled. Use signals for cancellation and timeouts, and treat every `await` as a place where shared state may change.
