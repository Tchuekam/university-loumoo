---
title: Decisions, Loops and Functions
summary: How a program chooses and repeats, how to write functions that are easy to trust, and what a function remembers after it returns.
practice: 90
objectives:
  - Control the path of a program with conditions, switch statements and the loop forms.
  - Write functions as declarations, expressions and arrows, with default, rest and object parameters.
  - Explain lexical scope and closures, and use them to keep state private.
  - Separate calculations from side effects so that each can be checked.
terms:
  - term: Function
    definition: A named or anonymous block of code that can be called with arguments and may return a value.
  - term: Parameter
    definition: A name in a function's definition that receives a value when the function is called.
  - term: Argument
    definition: A value supplied to a function when it is called.
  - term: Scope
    definition: The part of a program in which a name can be used.
  - term: Closure
    definition: A function together with the variables of the scopes around its definition, which it can still use later.
  - term: Higher-order function
    definition: A function that takes another function as an argument or returns one.
  - term: Side effect
    definition: Anything a function does besides returning a value, such as printing, saving or changing a variable outside it.
sources:
  - mdn-guide
  - ecma-262
  - mdn-closures
  - glasser-2013
  - eloquent-js
quiz:
  - q: What does a switch statement do if a case has no break or return?
    options:
      - It stops at the end of that case.
      - It continues into the statements of the next case.
      - It raises an error.
      - It starts the switch again.
    answer: 1
    why: This is called falling through. It is occasionally intended and often a bug.
  - q: What is the difference between for...of and for...in on an array?
    options:
      - for...of visits the values; for...in visits property names, including any that are not indexes.
      - for...in is faster and preferred.
      - There is no difference.
      - for...of works only on strings.
    answer: 0
    why: for...in walks property names, which is meant for objects, not for reading a list in order.
  - q: When is a default parameter value used?
    options:
      - Every time the function is called.
      - When the argument is any falsy value.
      - When the argument is null.
      - When the argument is missing or undefined.
    answer: 3
    why: Passing null is passing a value, so the default does not apply.
  - q: What is a closure?
    options:
      - A function that cannot be called twice.
      - The closing brace of a function.
      - A way to stop a loop early.
      - A function that keeps access to the variables around where it was created.
    answer: 3
    why: The variables stay alive as long as some function that uses them is reachable.
  - q: A loop using var creates three functions that each return the loop variable. What do they return after the loop?
    options:
      - 0, 1 and 2
      - 2, 2 and 2
      - undefined three times
      - 3, 3 and 3
    answer: 3
    why: var makes one variable for the whole function, so all three see its final value. let makes a new one each time round.
  - q: Which function is pure?
    options:
      - One that adds a payment to a global total.
      - One that returns the pot for a given number of members and contribution.
      - One that prints a receipt.
      - One that reads the current time to decide a late fee.
    answer: 1
    why: A pure function's result depends only on its arguments and it changes nothing outside itself.
  - q: Why can a closure cause memory to grow?
    options:
      - Variables it captures cannot be freed while the function can still be reached.
      - Every closure copies all the program's data.
      - Closures are compiled again on every call.
      - The engine never frees memory.
    answer: 0
    why: As long as something holds the function, the variables it captured must be kept.
---

Programs that only run from top to bottom can do very little. To be useful, a program must choose between paths, repeat work for each item in a collection and divide itself into parts that can be named, reused and tested. In JavaScript the last of these, the **function**, is unusually powerful: functions are values that can be stored, passed around and returned, and much of the language's style follows from that.

## Choosing a path

The `if` statement runs a block when its condition is truthy, with optional `else if` and `else` branches. When a function has to deal with several cases, returning early from each often reads more clearly than nesting one condition inside another:

```javascript
function lateFee(daysLate) {
  if (daysLate <= 0) return 0;
  if (daysLate <= 7) return 500;
  return 1_000;
}

console.log(lateFee(0), lateFee(3), lateFee(30));
```

```text
0 500 1000
```

For a choice between two values, the **conditional operator** `condition ? a : b` produces one of them inside an expression. Keep it for short cases; nested conditional operators are hard to read.

A `switch` statement compares one value with several cases using strict equality. Each case normally ends with `break` or `return`; without one, execution **falls through** into the next case. Falling through is useful when two cases share an action and a frequent bug otherwise:

```javascript
function followUp(status) {
  switch (status) {
    case 'paid':
      return 'Nothing to do';
    case 'partial':
    case 'late':
      return 'Contact the member';
    default:
      return `Unknown status: ${status}`;
  }
}

console.log(followUp('late'));
console.log(followUp('refunded'));
```

```text
Contact the member
Unknown status: refunded
```

The `default` branch matters. A status nobody anticipated should be reported, not silently ignored. In chapter 13 TypeScript will help you prove that every possible case has been handled.

## Repeating work

The classic `for` loop has a start, a condition and a step: `for (let i = 0; i < 12; i++)`. A `while` loop repeats while its condition holds, which suits work whose number of steps is not known in advance. To visit each value in an array or other collection, use `for...of`:

```javascript
const payments = [25_000, 25_000, 0, 25_000];
let total = 0;
let missing = 0;

for (const amount of payments) {
  if (amount === 0) {
    missing += 1;
    continue;
  }
  total += amount;
}
console.log(total, missing);
```

```text
75000 1
```

`continue` skips to the next turn of the loop and `break` leaves it altogether. A similar form, `for...in`, visits the property names of an object, and applied to an array it is a trap:

```javascript
const totals = [10, 20];
totals.note = 'draft';
for (const key in totals) console.log(key);
```

```text
0
1
note
```

It yields the indexes as strings and any other property too. Use `for...of` for values and reserve `for...in` for inspecting objects, if at all.

Two loop mistakes are worth recognising early. The first is being **off by one**: an array of twelve payments has indexes 0 to 11, so `i <= payments.length` reads one item too many and gets `undefined`. The second is changing a list while walking through it by index. Removing an item moves every later item down one place, and the loop then skips the next:

```javascript
const owing = ['Ngozi', 'Tabi', 'Abena'];
for (let i = 0; i < owing.length; i += 1) {
  console.log('Visiting', owing[i]);
  if (owing[i] === 'Ngozi') owing.splice(i, 1);
}
console.log(owing);
```

```text
Visiting Ngozi
Visiting Abena
[ 'Tabi', 'Abena' ]
```

Tabi was never visited. Building a new list of the items to keep, rather than editing the one being read, avoids the problem. A loop whose condition never becomes false runs for ever; in a browser it freezes the page, and in Node you stop it with Ctrl+C.

## Three ways to write a function

A **function declaration** starts with the word `function` and a name. A **function expression** creates a function as a value, often assigned to a `const`. An **arrow function** is a compact form of expression, written with `=>`; when its body is a single expression, that expression is returned without the word `return`.

```javascript
function pot(members, contribution) {
  return members * contribution;
}
const share = function (total, members) {
  return Math.floor(total / members);
};
const label = (name, amount) => `${name}: ${amount} francs`;

console.log(pot(12, 25_000), share(300_000, 12), label('Ngozi', 25_000));
```

```text
300000 25000 Ngozi: 25000 francs
```

A function that reaches its end without `return` gives `undefined`. Function declarations are **hoisted**: they can be called earlier in the file than they are written, because the engine sets them up before running anything. Functions assigned to `const` follow the rules for `const` and cannot be used before that line.

```javascript
console.log(nextTurn(12, 12));

function nextTurn(current, size) {
  return (current % size) + 1;
}
```

```text
1
```

| Form | Can be called before its line | Has its own `this` | Typical use |
|---|---|---|---|
| Declaration | Yes | Yes | Named operations of a module |
| Expression | No | Yes | A function chosen or built at run time |
| Arrow | No | No | Short callbacks passed to other functions |

The meaning of `this`, and why arrows lack their own, belongs with objects in the next chapter.

## Parameters and arguments

JavaScript does not insist that a call supply the number of arguments a function declares. Extra arguments are ignored and missing ones are `undefined`. A **default value** applies when an argument is missing or `undefined`, and a **rest parameter**, written with three dots, collects any remaining arguments into an array:

```javascript
function recordPayment(name, amount = 25_000, ...notes) {
  return `${name} ${amount} (${notes.length} notes)`;
}

console.log(recordPayment('Abena'));
console.log(recordPayment('Abena', undefined, 'by phone', 'late'));
console.log(recordPayment('Abena', null));
```

```text
Abena 25000 (0 notes)
Abena 25000 (2 notes)
Abena null (0 notes)
```

The last line matters: `null` is a value, so the default is not used.

When a function has more than two or three settings, passing them positionally becomes error-prone: nobody remembers what the third `true` meant. Pass one object instead and take it apart in the parameter list, a technique called **destructuring**:

```javascript
function reminder({ name, daysLate = 0, language = 'en' }) {
  if (language === 'fr') return `${name} : ${daysLate} jours de retard`;
  return `${name}: ${daysLate} days late`;
}

console.log(reminder({ name: 'Tabi', daysLate: 4 }));
console.log(reminder({ language: 'fr', name: 'Tabi', daysLate: 4 }));
```

```text
Tabi: 4 days late
Tabi : 4 jours de retard
```

The call now says what each value means, and the order does not matter.

## Where names can be used

A name declared inside a block or function is visible only there and in anything nested within it. JavaScript uses **lexical scope**: which variable a name refers to is decided by where the code is written, not by where it is called from. When the engine meets a name, it looks in the innermost scope first and then moves outward.

```diagram
type: layers
caption: A name is looked up from the innermost scope outward, ending at the global names the host provides.
layers:
  - { label: "Inner function", detail: "Its parameters and variables" }
  - { label: "Outer function", detail: "Visible to every function inside it" }
  - { label: "Module", detail: "Top-level names of this file" }
  - { label: "Global", detail: "console, Math, Array and the host's names" }
```

A variable declared in an inner scope with the same name as an outer one **shadows** it: inside, only the inner one is seen. Shadowing is legal and sometimes convenient, but a reader can easily mistake one for the other, so prefer distinct names.

Keep variables in the narrowest scope that works. A value that only one function needs belongs inside it, where a reader can see every line that might change it. Variables at the top of a module can be changed by any function in the file, and global variables by any script on the page, so each one widens the search when a value is wrong.

## Closures

Because of lexical scope, a function can use the variables around it. Something less obvious follows: it can still use them after the surrounding function has finished. A function bundled with the variables it captured is called a **closure**.

```javascript
function createLedger() {
  let total = 0;
  return {
    add(amount) {
      total += amount;
      return total;
    },
    balance() {
      return total;
    },
  };
}

const ledger = createLedger();
ledger.add(25_000);
ledger.add(25_000);
console.log(ledger.balance(), ledger.total);
```

```text
50000 undefined
```

`total` lives on inside the two methods, and nothing outside can reach it: there is no property called `total`. The only way to change the balance is through `add`, which could check that the amount is valid. Closures are how many JavaScript programs keep state private, and they are at work every time you pass a callback that uses a variable from around it.

They also explain a famous bug in older code:

```javascript
const withVar = [];
for (var i = 0; i < 3; i++) withVar.push(() => i);
const withLet = [];
for (let j = 0; j < 3; j++) withLet.push(() => j);

console.log(withVar.map((f) => f()), withLet.map((f) => f()));
```

```text
[ 3, 3, 3 ] [ 0, 1, 2 ]
```

Each function captures a variable, not the value it had at that moment. With `var` there is one `i` for the whole loop, and by the time the functions run it is 3. With `let`, each turn of the loop has its own `j`.

> [!CASE] A memory leak made of closures
> In 2013 David Glasser, a developer of the Meteor web framework, described a program whose memory grew without limit. A function ran once a second and replaced a large object with a new one. Inside it, one inner function mentioned the previous object, although it was never called, and another inner function was stored on the new object as a method.
>
> The engine kept one shared record of the outer variables that any inner function of that call used. The stored method therefore held that record alive, the record held the previous object, and the previous object held its own method and its own record. Every second added another link, so every old object survived. Setting the variable to `null` at the end of the function broke the chain. The lesson is not to fear closures, but to remember that whatever a long-lived function can see, it keeps.

The pattern is reproduced below without the timer that made it grow. Run it in your head and see why each new `current` can still reach the one before:

```javascript
let current = null;
function replace() {
  const previous = current;
  const unused = () => previous;
  current = { data: 'x'.repeat(1_000), describe: () => 'current record' };
}
replace();
replace();
```

## Functions as values

A function that accepts or returns another function is a **higher-order function**. The function you pass in is often called a **callback**. This lets one piece of code express the pattern, such as "do something with every item", and another express the particular action:

```javascript
function applyToAll(items, action) {
  const results = [];
  for (const item of items) results.push(action(item));
  return results;
}

console.log(applyToAll(['ngozi', 'tabi'], (name) => name.toUpperCase()));
console.log(applyToAll([25_000, 10_000], (amount) => amount / 1_000));
```

```text
[ 'NGOZI', 'TABI' ]
[ 25, 10 ]
```

Arrays come with methods of exactly this kind, which chapter 5 covers. You will also pass functions to be called later: when a button is clicked, when a reply arrives, when a timer fires.

A function can also build and return another function. This is useful when the same rule applies with different settings. Two njangi groups might charge late fees in the same way but at different rates:

```javascript
function makeLateFee(perDay, cap) {
  return (daysLate) => Math.min(Math.max(daysLate, 0) * perDay, cap);
}

const strictFee = makeLateFee(200, 2_000);
const gentleFee = makeLateFee(50, 500);
console.log(strictFee(3), strictFee(30), gentleFee(30), gentleFee(-2));
```

```text
600 2000 500 0
```

Each returned arrow is a closure over its own `perDay` and `cap`. The settings are fixed once, when the function is made, and every later call is simple. `Math.min` and `Math.max` keep the fee between zero and the cap without a single `if`.

## Designing a function

A good function does one job that its name describes. `totalPaid` says what it returns; `processData` says nothing. Keep the number of parameters small, work at one level of detail, and deal with impossible input at the top, so that the rest of the body can assume the values make sense. When input cannot be handled, raise an error that says what was wrong rather than returning a plausible but false number:

```javascript
function shareOf(pot, members) {
  if (!Number.isInteger(members) || members < 1) {
    throw new RangeError(`members must be a positive whole number, got ${members}`);
  }
  return Math.floor(pot / members);
}

console.log(shareOf(300_000, 12));
console.log(shareOf(300_000, 0));
```

```text
25000
RangeError: members must be a positive whole number, got 0
```

Without the check, dividing by zero would give `Infinity`, and `Math.floor` would pass it on to a screen or a report. A `throw` statement stops the function and reports the problem to whoever called it; chapter 7 explains how callers catch errors and decide what to do.

## Keeping calculations separate

A function is **pure** if its result depends only on its arguments and it changes nothing else. Printing, saving, sending a message, reading the clock and changing outside variables are **side effects**. Programs need them, but they are easier to reason about when calculations are pure and the effects sit at the edges:

```javascript
function totalPaid(payments) {
  let total = 0;
  for (const payment of payments) total += payment.amount;
  return total;
}

function summary(payments, members, contribution) {
  const due = members * contribution;
  const paid = totalPaid(payments);
  return { paid, outstanding: due - paid };
}

console.log(summary([{ amount: 25_000 }, { amount: 25_000 }], 12, 25_000));
```

```text
{ paid: 50000, outstanding: 250000 }
```

`summary` can be tested with invented payments, and the same input always gives the same output. The code that loads the real records and shows them on screen is separate and thin. This separation is one of the most useful habits in programming, in any language.

A function may also call itself, which is **recursion**. It suits data that nests inside itself, such as a payment record that contains groups of payments:

```javascript
function sumNested(items) {
  let sum = 0;
  for (const item of items) sum += Array.isArray(item) ? sumNested(item) : item;
  return sum;
}
console.log(sumNested([25_000, [10_000, [5_000]], 2_000]));
```

```text
42000
```

Every recursive function needs a case that does not call itself, or it will run until the engine stops it with a stack overflow error.

## A worked example: the payout calendar

Mirabel's first request is a calendar showing who receives the pot each month. The calculation needs a loop, a little arithmetic on months and nothing that touches the outside world, so it can be a pure function:

```javascript
function payoutCalendar(members, startMonth, year) {
  const rows = [];
  for (let turn = 0; turn < members.length; turn += 1) {
    const monthsAfter = startMonth - 1 + turn;
    const month = String((monthsAfter % 12) + 1).padStart(2, '0');
    rows.push(`${year + Math.floor(monthsAfter / 12)}-${month}: ${members[turn]}`);
  }
  return rows;
}

for (const row of payoutCalendar(['Ngozi', 'Tabi', 'Abena', 'Fon'], 11, 2026)) {
  console.log(row);
}
```

```text
2026-11: Ngozi
2026-12: Tabi
2027-01: Abena
2027-02: Fon
```

Counting months from zero, then using the remainder for the month and the whole-number quotient for the year, carries the calendar correctly from December into January. `padStart` adds a leading zero so that the months line up and sort properly as text. The function says nothing about where the names came from or where the rows will be shown, which is why it can later be reused on a web page unchanged.

## Exercises

1. Write `payoutOrder(members, startIndex)` that returns the order in which members receive the pot, starting from the given position and wrapping around. Make it pure and test it with a group of five.
2. Rewrite `lateFee` with a `switch` and then as a chain of conditional operators. Say which you would keep, and why.
3. Write `createCounter()` that returns functions to increase, decrease and read a count, and show that two counters do not share state.
4. Predict the output of the `var` loop example if the functions are called inside the loop instead of after it. Then check.
5. Take the `summary` function and add a rule that a member who paid more than the contribution is recorded as having paid in advance. Keep the function pure, and write three example calls that exercise the rule.

## Summary

Programs choose with `if`, the conditional operator and `switch`, and repeat with `for`, `while` and `for...of`. Functions can be declarations, expressions or arrows; they accept missing and extra arguments, and default, rest and object parameters make calls clearer. Names follow lexical scope, and a function keeps access to the variables around its definition, which is called a closure. Closures give private state and callbacks, and also keep their captured values alive. Separate pure calculations from side effects, so that the calculations can be checked on their own.
