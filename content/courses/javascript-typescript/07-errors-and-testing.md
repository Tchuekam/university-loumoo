---
title: Errors, Debugging and Testing
summary: What happens when something goes wrong, how to report it usefully, how to find the cause and how to stop it coming back.
practice: 100
objectives:
  - Raise errors with useful types and messages, and catch them only where something can be done.
  - Keep the original cause when translating one error into another.
  - Debug a fault methodically, using the stack trace and narrowing down the cause.
  - Write automated tests with Node's test runner and assertion library, covering edge cases.
terms:
  - term: Exception
    definition: A value thrown to signal that normal execution cannot continue.
  - term: Stack trace
    definition: The list of function calls that were in progress when an error was created, most recent first.
  - term: Assertion
    definition: A check that a condition holds, which raises an error if it does not.
  - term: Unit test
    definition: An automated test of one small piece of code in isolation.
  - term: Regression test
    definition: A test written for a bug that has been fixed, so that the bug cannot return unnoticed.
  - term: Edge case
    definition: An input at the limit of what is allowed, where mistakes are most likely.
sources:
  - mdn-guide
  - ecma-262
  - node-test
  - node-assert
  - azure-2012
  - eloquent-js
quiz:
  - q: A statement in a try block throws. What happens next?
    options:
      - The rest of the try block is skipped and the catch block runs.
      - The next statement in the try block runs.
      - The program always stops.
      - The catch block runs after the whole try block has finished.
    answer: 0
    why: Control jumps straight from the throwing statement to the nearest enclosing catch.
  - q: When does a finally block run?
    options:
      - Only when an error is thrown.
      - Only when no error is thrown.
      - However the try block ends, including by return or by an error.
      - Only if there is no catch block.
    answer: 2
    why: It is the place for tidying up that must happen in every case.
  - q: Why throw an Error object rather than a string?
    options:
      - Strings cannot be thrown.
      - An Error carries a name, a message and a stack trace.
      - Errors run faster.
      - Strings are converted to numbers.
    answer: 1
    why: The stack trace and type make the fault far easier to locate and to handle selectively.
  - q: What is the purpose of the cause option?
    options:
      - To stop the error from being caught.
      - To retry the operation.
      - To choose the error's name.
      - To keep the underlying error when raising a more meaningful one.
    answer: 3
    why: Readers of the log see both what the program was doing and what actually failed.
  - q: Why is an empty catch block usually a mistake?
    options:
      - It is a syntax error.
      - It hides failures, so the program carries on with missing or wrong data.
      - It makes errors appear twice.
      - It prevents finally from running.
    answer: 1
    why: A silent failure surfaces later and far from its cause.
  - q: What is the best first step in debugging?
    options:
      - Rewrite the function.
      - Add error handling around it.
      - Find a reliable way to make the fault happen.
      - Delete the last change without reading it.
    answer: 2
    why: Without a way to reproduce the fault you cannot tell whether any change has fixed it.
  - q: What caused the 2012 leap-day outage of Windows Azure described in this chapter?
    options:
      - A certificate end date was computed by adding one to the year, giving a day that does not exist.
      - The servers' clocks ran out of numbers.
      - A regular expression backtracked.
      - A power cut in one region.
    answer: 0
    why: 29 February 2013 is not a date, so creating the certificate failed.
---

Every program meets conditions it did not expect: a missing value, a file that is not there, text that cannot be read as a number, a network that drops. A program that ignores them produces wrong results quietly, which for a savings group means wrong balances. This chapter shows how JavaScript reports problems, where to deal with them, how to find a fault methodically and how automated tests keep fixed faults from returning.

## Errors in JavaScript

When the engine cannot carry on, it creates an **error** object and **throws** it. The object has a `name`, a `message` and a **stack trace**, the chain of function calls that led there. Unless something catches it, the program stops and prints it. The built-in types tell you what kind of problem occurred:

| Error | Raised when | Typical cause |
|---|---|---|
| `TypeError` | A value is used in a way its type does not allow | Reading a property of `undefined` |
| `ReferenceError` | A name does not exist | A misspelt variable |
| `RangeError` | A value is outside the allowed range | Endless recursion |
| `SyntaxError` | Text cannot be parsed | Invalid code or JSON |
| `AggregateError` | Several failures are reported together | Every attempt in `Promise.any` failing |

```javascript
try {
  const member = undefined;
  console.log(member.name);
} catch (error) {
  console.log(error.name);
  console.log(error.message);
  console.log(error instanceof TypeError);
}
```

```text
TypeError
Cannot read properties of undefined (reading 'name')
true
```

## Throwing and catching

Your own code raises errors with `throw`. A `try` block holds code that might fail; if something throws, the rest of the block is skipped and the `catch` block runs with the thrown value. A `finally` block runs afterwards in every case:

```javascript
function withdraw(balance, amount) {
  if (amount > balance) {
    throw new RangeError(`cannot withdraw ${amount} from ${balance}`);
  }
  return balance - amount;
}

try {
  console.log(withdraw(50_000, 80_000));
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
} finally {
  console.log('checked');
}
```

```text
RangeError: cannot withdraw 80000 from 50000
checked
```

`finally` runs even when the `try` or `catch` block returns, which makes it the right place to release whatever was acquired, such as closing a file or switching off a loading indicator:

```javascript
function read() {
  try {
    return 'from try';
  } finally {
    console.log('finally runs first');
  }
}
console.log(read());
```

```text
finally runs first
from try
```

A message should say what was expected and what was found. `cannot withdraw 80000 from 50000` can be acted on; `invalid input` cannot. Include the values that matter, but never passwords or other secrets, because messages end up in logs. And always throw an `Error` object, or one that extends it, rather than a bare string, which carries no stack trace and no type.

## Custom errors and causes

A class that extends `Error` gives a problem its own type, so that code can handle it without reading message text, and can carry the data needed to respond:

```javascript
class InsufficientFundsError extends Error {
  constructor(balance, amount) {
    super(`balance ${balance} is less than ${amount}`);
    this.name = 'InsufficientFundsError';
    this.balance = balance;
    this.amount = amount;
  }
}

function payOut(fund, amount) {
  if (amount > fund) throw new InsufficientFundsError(fund, amount);
  return fund - amount;
}

try {
  payOut(275_000, 300_000);
} catch (error) {
  if (!(error instanceof InsufficientFundsError)) throw error;
  console.log(`Short by ${error.amount - error.balance}`);
}
```

```text
Short by 25000
```

Note the second line of the `catch`: an error of any other kind is thrown again. A catch block should handle the problem it expects and let everything else continue on its way.

Low-level errors often need translating into something meaningful to the caller. The `cause` option keeps the original attached:

```javascript
function loadSettings(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error('settings file is not valid JSON', { cause: error });
  }
}

try {
  loadSettings('{ contribution: 25000 }');
} catch (error) {
  console.log(error.message);
  console.log(error.cause.name);
}
```

```text
settings file is not valid JSON
SyntaxError
```

Whoever reads the log now sees both what the program was doing and what actually went wrong.

## Where to handle errors

Catch an error only where you can do something about it: show the user a message, try again, use a default that is genuinely safe or record the failure and continue with other work. Everywhere else, let it travel up to a caller that knows more. It helps to separate two kinds of failure. **Expected** failures are part of normal use, such as a user typing a word where an amount is wanted. **Bugs** are mistakes in the program, such as reading a property of `undefined`. Expected failures deserve a clear response; bugs should be loud, logged and fixed, not papered over.

The worst response is an empty `catch`, which throws away the evidence. Compare collecting the problems:

```javascript
function readAmount(text) {
  const cleaned = text.replaceAll(' ', '');
  if (!/^\d+$/.test(cleaned)) throw new TypeError(`not an amount: ${JSON.stringify(text)}`);
  return Number(cleaned);
}

const problems = [];
let total = 0;
for (const text of ['25000', '25 000', 'paid']) {
  try {
    total += readAmount(text);
  } catch (error) {
    problems.push(error.message);
  }
}
console.log(total, problems);
```

```text
50000 [ 'not an amount: "paid"' ]
```

The total is correct for the rows that could be read, and the row that could not is reported. When a failure is entirely expected, returning a result that says so can be clearer than throwing, because the caller cannot forget that it might fail:

```javascript
function parseAmount(text) {
  const cleaned = text.replaceAll(' ', '');
  return /^\d+$/.test(cleaned)
    ? { ok: true, value: Number(cleaned) }
    : { ok: false, reason: 'Enter a whole number of francs' };
}

console.log(parseAmount('10 000'));
console.log(parseAmount('ten'));
```

```text
{ ok: true, value: 10000 }
{ ok: false, reason: 'Enter a whole number of francs' }
```

At the outermost level of a program, such as the handler of a web request, one final catch records anything unexpected and answers the user with a polite, general message, without exposing internal details.

## Messages for people and records for developers

One failure needs two different reports. The person using the program needs to know what happened in their terms and what to do next: "That payment was not saved. Check your connection and try again." A stack trace would only alarm them, and may reveal how the system is built. The developer needs the opposite: the error's type and message, the stack, the cause and the facts of the operation, such as which group and which month.

```javascript
function recordFailure(error, context) {
  const entry = {
    at: '2026-03-05T17:00:00Z',
    level: 'error',
    message: error.message,
    ...context,
  };
  console.log(JSON.stringify(entry));
  return 'That payment was not saved. Please try again.';
}

const shown = recordFailure(new Error('database is read-only'), { group: 'ntarinkon', month: '2026-03' });
console.log(shown);
```

```text
{"at":"2026-03-05T17:00:00Z","level":"error","message":"database is read-only","group":"ntarinkon","month":"2026-03"}
That payment was not saved. Please try again.
```

The time is fixed here so that the example prints the same thing every time; a real logger records the current time. Logs written as one JSON object per line can be searched and counted by tools. Leave out passwords, access tokens and as much personal information as you can, because logs are copied, kept and read by more people than the data they came from.

## Reading a stack trace

A stack trace is the most useful clue you will get. Read it from the top. The first line gives the type and message; each following line names a function, the file, the line and the column, from where the error was created outwards to the start of the program:

```text
RangeError: not enough in the fund
    at payOut (file:///home/mirabel/njangi/d.mjs:3:58)
    at monthlyRun (file:///home/mirabel/njangi/d.mjs:4:25)
    at file:///home/mirabel/njangi/d.mjs:5:7
```

Here the error arose in `payOut`, which was called by `monthlyRun`. The cause is often not on the first line: the function that failed may have been given bad data by its caller, so follow the chain until the wrong value first appears.

## Debugging methodically

Debugging is a search. Guessing and changing code at random wastes hours and often adds new faults. A disciplined cycle works:

```diagram
type: cycle
caption: Each pass through the cycle narrows the search until the cause is found.
steps:
  - { label: "Reproduce", detail: "Make the fault happen on demand" }
  - { label: "Observe", detail: "Read the message, inspect values" }
  - { label: "Hypothesise", detail: "Say what you think is wrong" }
  - { label: "Test it", detail: "Predict, then check one thing" }
  - { label: "Fix and guard", detail: "Correct it and add a test" }
```

Reproducing the fault comes first: without that you cannot know whether a change has helped. Then narrow it down. If a report is wrong, check the data halfway through the pipeline; if it is right there, the fault is after that point, otherwise before. Each check halves the search. Version control helps too: `git bisect` finds which change introduced a fault by testing the middle of the history repeatedly.

`console.log` is a perfectly good tool when used deliberately; print the value and a label. `console.table` lays out records readably:

```javascript
console.table([
  { member: 'Ngozi', amount: 25_000 },
  { member: 'Tabi', amount: 10_000 },
]);
```

```text
┌─────────┬─────────┬────────┐
│ (index) │ member  │ amount │
├─────────┼─────────┼────────┤
│ 0       │ 'Ngozi' │ 25000  │
│ 1       │ 'Tabi'  │ 10000  │
└─────────┴─────────┴────────┘
```

A **debugger** pauses the program so that you can look at every variable and step through line by line. In the browser, open the developer tools and click a line number in the sources panel to set a breakpoint, or write `debugger` in the code. For Node, `node --inspect-brk script.js` lets the same tools attach. Stepping through a loop for the first few iterations often shows in a minute what reading the code did not.

Explaining the problem aloud, to a colleague or even to an object on your desk, is surprisingly effective: putting each assumption into words tends to expose the one that is false.

In the debugger, a **conditional breakpoint** pauses only when an expression is true, such as `amount <= 0`, which saves stepping through hundreds of correct iterations. A **watch** expression shows a value as it changes, and the call stack panel lets you climb back to the callers and inspect their variables, which is often where the wrong value came from. For code that talks to a server, the browser's network panel shows each request and response, so you can tell whether the fault is in what was sent, what came back or what the page did with it.

## Where faults usually hide

After a few projects, the same causes recur. Checking this list first often saves an hour:

| Symptom | Likely cause |
|---|---|
| `undefined` where a value was expected | A misspelt property name, or an asynchronous result used before it arrived |
| Numbers joined like text | A value from a form or file was never converted to a number |
| A change appears in two places | Two names refer to the same object or array |
| A loop misses or repeats an item | An off-by-one boundary, or the array changed during the loop |
| Works on one machine only | Different time zone, language, Node version or configuration |
| Works first time, fails second | State left over between calls, such as a global pattern or a shared default |

Each of these appeared in an earlier chapter, and each can be caught by a test that exercises it: a second call, a second time zone, or input that arrives as text.

## Assertions and tests

An **assertion** states what should be true and raises an error if it is not. Node's `assert` module, imported in its strict form, provides the common ones:

```javascript
import assert from 'node:assert/strict';

const lateFee = (days) => (days > 7 ? 500 : 0);
assert.equal(lateFee(0), 0);
assert.equal(lateFee(7), 0);
assert.equal(lateFee(8), 500);
assert.throws(() => null.name, TypeError);
console.log('all checks passed');

try {
  assert.deepEqual({ paid: [1, 2] }, { paid: [1, 3] });
} catch (error) {
  console.log(error.name, error.code);
}
```

```text
all checks passed
AssertionError ERR_ASSERTION
```

A **test** is code that runs other code and asserts what should happen. Kept in files and run by a tool after every change, tests catch mistakes while they are still cheap to fix. Node has a test runner built in. Suppose the ledger lives in its own file:

```javascript
// file: ledger.js
export function createLedger() {
  const payments = [];
  return {
    record(member, amount, month) {
      if (!Number.isInteger(amount) || amount <= 0) {
        throw new RangeError('amount must be a positive whole number');
      }
      if (payments.some((p) => p.member === member && p.month === month)) {
        throw new Error(`${member} already has a payment for ${month}`);
      }
      payments.push({ member, amount, month });
    },
    total: (month) =>
      payments.filter((p) => p.month === month).reduce((sum, p) => sum + p.amount, 0),
  };
}
```

A test file imports it and describes its behaviour, one case per `it`. The words in `describe` and `it` should read as a specification:

```javascript
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createLedger } from './ledger.js';

describe('the ledger', () => {
  it('totals the payments of one month only', () => {
    const ledger = createLedger();
    ledger.record('Ngozi', 25_000, '2026-03');
    ledger.record('Tabi', 10_000, '2026-04');
    assert.equal(ledger.total('2026-03'), 25_000);
  });

  it('rejects a second payment for the same month', () => {
    const ledger = createLedger();
    ledger.record('Ngozi', 25_000, '2026-03');
    assert.throws(() => ledger.record('Ngozi', 25_000, '2026-03'), /already has a payment/);
  });
});
```

Save it as `ledger.test.js` and run `node --test`, which finds files with names like this and reports each case as passed or failed, with the difference between expected and actual values when an assertion fails. `node --test --watch` reruns them as you edit. Notice that each test creates its own ledger. Tests that share data pass or fail depending on the order they run in, which makes failures impossible to trust.

## What to test

Test behaviour that matters, through the same interface the rest of the program uses, not the private details, so that you can change the inside freely. Choose inputs where mistakes hide: zero, one and many; the empty list; negative and very large numbers; text with accents and spaces; the last day of a month, the end of February and the turn of the year. A table of cases keeps them readable:

```javascript
import assert from 'node:assert/strict';
import { it } from 'node:test';

const daysLate = (due, paid) => (Date.parse(paid) - Date.parse(due)) / 86_400_000;

const cases = [
  ['2026-03-05', '2026-03-05', 0],
  ['2026-02-28', '2026-03-01', 1],
  ['2028-02-28', '2028-03-01', 2],
  ['2026-12-30', '2027-01-02', 3],
];

for (const [due, paid, expected] of cases) {
  it(`paying on ${paid} when due on ${due} is ${expected} days late`, () => {
    assert.equal(daysLate(due, paid), expected);
  });
}
```

When you find a bug, write a test that fails because of it before fixing it. The test proves that you understood the fault, shows that the fix works and stays behind as a **regression test**. Tests cannot prove a program correct, but they make changing it safe.

> [!CASE] A leap day that stopped a cloud
> On 29 February 2012, Microsoft's Windows Azure suffered a long disruption to its computing services. Virtual machines created a certificate that was meant to be valid for one year, computing the end date by adding one to the year of the current date. On leap day that gave 29 February 2013, a day that does not exist, so the certificate could not be created and new machines failed to start.
>
> The platform treated repeated failures as a sign of broken hardware and moved the machines to other servers, where the same fault occurred, spreading the damage. Microsoft's account of the incident describes the bug as this date calculation. JavaScript would not even have complained: `new Date('2013-02-29')` silently gives 1 March 2013. A test using a leap day as input would have found such a fault in minutes.

## Checking your own assumptions

Tests check behaviour from outside. Some programs also check, while running, that facts that must always hold still do. In a savings group, the money paid out in a cycle should equal the money paid in. If it does not, something is wrong, and continuing would make it worse:

```javascript
function closeRound(contributions, payout) {
  const received = contributions.reduce((sum, amount) => sum + amount, 0);
  if (received !== payout) {
    throw new Error(`round does not balance: received ${received}, paid out ${payout}`);
  }
  return 'round closed';
}

console.log(closeRound([25_000, 25_000, 25_000], 75_000));
console.log(closeRound([25_000, 25_000], 75_000));
```

```text
round closed
Error: round does not balance: received 50000, paid out 75000
```

Such a check costs one line and turns a silent loss into an immediate, explained failure. Put checks at the edges, where data enters the program, and at the few places where a wrong value would be expensive.

## Exercises

1. Write `parseContribution(text)` that returns a number or throws a custom `ContributionError` with a helpful message, and tests for at least six inputs.
2. Given a function that loads members from JSON, translate both invalid JSON and a missing name into errors with a clear message and the original as `cause`.
3. Take a bug from your own code, or make one, and write down each step of the debugging cycle as you find it.
4. Write a test file for your `Group` class from chapter 4, covering an empty group, a duplicate member and a member who has not paid.
5. Write a function that adds one year to an ISO date and handles 29 February deliberately. State your choice and test it.

## Summary

Errors carry a type, a message and a stack trace. Throw specific types with informative messages, translate low-level errors while keeping the cause, and catch only where you can respond. Read stack traces from the top and follow them to where the bad value began. Debug by reproducing, narrowing down and testing one hypothesis at a time. Automated tests with `node:test` and `assert`, aimed at edge cases, turn each fixed bug into permanent protection.
