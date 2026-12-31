---
title: TypeScript Essentials
summary: Adding types to JavaScript so that whole classes of mistakes are found before the program runs.
practice: 110
objectives:
  - Explain what TypeScript checks, what happens to types when code runs and what it cannot check.
  - Annotate values, functions and objects, and let inference do the rest.
  - Use union and literal types, and narrow them safely.
  - Handle missing values under strict checking and choose unknown over any.
terms:
  - term: Type
    definition: A description of the set of values something may hold and of what can be done with them.
  - term: Type annotation
    definition: A written statement of a type, such as a colon followed by number after a parameter.
  - term: Type inference
    definition: The compiler working out a type from the code without being told.
  - term: Type checker
    definition: The program that analyses source code and reports inconsistencies between types before it runs.
  - term: Union type
    definition: A type that allows a value to be one of several types, written with a vertical bar.
  - term: Narrowing
    definition: Using a test in the code to reduce a broad type to a more specific one.
  - term: Strict mode
    definition: A group of checks, including those for null and undefined, that make type checking thorough.
sources:
  - ts-handbook
  - ts-7
  - ts-6
  - node-ts
  - airbnb-ts
  - gao-2017
quiz:
  - q: What happens to type annotations when TypeScript code runs?
    options:
      - They are checked again at run time.
      - They are removed, leaving plain JavaScript.
      - They are turned into comments that slow the program.
      - They are stored in a database.
    answer: 1
    why: Types exist only for checking; they have no effect on the running program.
  - q: In `let total = 0;`, what type does total have?
    options:
      - any
      - number, by inference
      - unknown
      - 0 only
    answer: 1
    why: The initial value tells the checker the type, so no annotation is needed.
  - q: Which type allows only the words paid, late and excused?
    options:
      - string
      - "string[]"
      - "'paid' | 'late' | 'excused'"
      - any
    answer: 2
    why: A union of literal types rejects any other string, including misspellings.
  - q: A value of type number | undefined must be added to 500. What does strict checking require?
    options:
      - Nothing; undefined counts as zero.
      - Converting it to a string first.
      - Handling the undefined case first, for example with ??.
      - Declaring it as any.
    answer: 2
    why: Adding to undefined would give NaN, so the checker insists the case is dealt with.
  - q: How do unknown and any differ?
    options:
      - unknown accepts fewer values.
      - any must be narrowed before use.
      - unknown must be narrowed before use; any switches checking off.
      - There is no difference.
    answer: 2
    why: unknown is the safe type for data whose shape has not been verified.
  - q: Which of these can TypeScript not guarantee?
    options:
      - That a function is called with the right number of arguments.
      - That a misspelt property name is noticed.
      - That a possibly missing value is handled.
      - That data received from a server actually has the declared shape.
    answer: 3
    why: Types describe the program's assumptions; data from outside must be checked while it runs.
  - q: What did the study by Gao, Bird and Barr estimate?
    options:
      - That typed code is 15 times faster.
      - That types remove all bugs.
      - That static types could have caught about 15 per cent of the public bugs they studied.
      - That 15 per cent of developers use types.
    answer: 2
    why: A substantial share of bugs, though far from all, are of kinds a type checker finds.
---

Consider a function that computes a late fee, written in plain JavaScript. Nothing stops a caller from passing the text `'8'` instead of the number `8`, a misspelt property name or nothing at all. The program may even appear to work and produce wrong amounts. **TypeScript** is JavaScript with a type system added: a checker reads the code and reports such mistakes before anything runs, and an editor can show them as you type, with accurate completion and safe renaming.

## What TypeScript is

Every JavaScript program is, apart from a few edge cases, also valid TypeScript. You add **types** to say what values are expected. The type checker, `tsc`, verifies that the program is consistent with them. Running the program is a separate step: the types are removed, leaving JavaScript. Current versions of Node can run a `.ts` file directly by stripping the types, without checking them.

```diagram
type: flow
caption: Checking and running are separate. Types help while writing and disappear when the program runs.
steps:
  - { label: "app.ts", detail: "Code with types" }
  - { label: "tsc", detail: "Checks, reports errors" }
  - { label: "Types removed", detail: "Plain JavaScript" }
  - { label: "Node or browser", detail: "Runs it" }
```

Because types are removed rather than compiled into anything, a few features that would need new JavaScript, such as `enum`, are not supported when Node strips types; a union of literal types does the same job and works everywhere.

This has an important consequence: TypeScript cannot check data that arrives while the program is running, such as a server's reply. It verifies that your code is consistent with what you **claim** about that data. Checking the data itself is covered in the next chapter.

## Adding it to a project

Install TypeScript as a development dependency with `npm install --save-dev typescript`, and create a configuration file with `npx tsc --init`. The file, `tsconfig.json`, tells the checker which files belong to the project and how strict to be. Chapter 14 sets one up properly. You can adopt types gradually: rename one `.js` file to `.ts`, fix what the checker reports and move on to the next.

## Annotations

An annotation follows a name with a colon and a type. Parameters are where annotations matter most:

```typescript
function lateFee(days: number): number {
  return days > 7 ? 500 : 0;
}

console.log(lateFee(9));
```

```text
500
```

Passing the wrong kind of value is now an error reported before the program runs. In the examples that follow, output beginning with `error TS` is what the checker reports:

```typescript
function lateFee(days: number): number {
  return days > 7 ? 500 : 0;
}

lateFee('8');
```

```text
error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```

The number after `TS` identifies the kind of error, which is useful when searching for an explanation. The editor underlines the same argument as you type, so most such mistakes are corrected within seconds of being made.

## Inference

You do not have to annotate everything. The checker **infers** types from values, return statements and the way functions are used:

```typescript
let contribution = 25_000;
contribution = 'twenty-five thousand';
```

```text
error TS2322: Type 'string' is not assignable to type 'number'.
```

`contribution` was inferred to be a number from its first value. A good habit is to annotate function parameters, the return types of functions that others call and objects that must match a particular shape, and to let inference handle local variables. Annotations that merely repeat what is obvious add noise.

## Describing objects

An **interface** or a **type alias** names the shape of an object. A `?` marks an optional property and `readonly` forbids reassignment:

```typescript
interface Member {
  readonly id: number;
  name: string;
  phone?: string;
}

const ngozi: Member = { id: 1, name: 'Ngozi', phnoe: '+237 670 000 000' };
ngozi.id = 2;
```

```text
error TS2561: Object literal may only specify known properties, but 'phnoe' does not exist in type 'Member'. Did you mean to write 'phone'?
error TS2540: Cannot assign to 'id' because it is a read-only property.
```

Both mistakes would be silent in JavaScript: the first creates a new, wrong property, and the second changes an identifier that other records refer to. `type Member = { ... }` describes the same shape; interfaces can be extended and are often used for objects, while type aliases can also name unions and other types.

TypeScript compares types by **shape**, not by name. Any object with the required properties of `Member` can be used where a `Member` is expected, even if it was created elsewhere without mentioning the interface.

Shapes can be built from other shapes. An interface can `extend` another, and `&` combines two types into one that has the properties of both:

```typescript
interface Person {
  name: string;
}
interface Member extends Person {
  joined: string;
}
type Treasurer = Member & { canPayOut: true };

const mirabel: Treasurer = { name: 'Mirabel', joined: '2026-01-05', canPayOut: true };
console.log(mirabel.name, mirabel.canPayOut);
```

```text
Mirabel true
```

Because `canPayOut` is typed as the literal `true`, a treasurer without that permission cannot be represented at all.

## Collections

Arrays are written with `[]` after the element type. A **tuple** describes an array of fixed length with a type for each position, and `Record` an object used as a lookup:

```typescript
const amounts: number[] = [25_000, 10_000];
const row: [name: string, amount: number] = ['Ngozi', 25_000];
const totals: Record<string, number> = {};

totals[row[0]] = row[1];
console.log(amounts.reduce((sum, n) => sum + n, 0), totals);
```

```text
35000 { Ngozi: 25000 }
```

Marking an array `readonly` tells readers, and the checker, that a function will not change it:

```typescript
function total(amounts: readonly number[]): number {
  amounts.push(0);
  return amounts.reduce((sum, n) => sum + n, 0);
}
```

```text
error TS2339: Property 'push' does not exist on type 'readonly number[]'.
```

## Functions

Besides parameters and results, functions have types of their own, which describe callbacks:

```typescript
type Formatter = (amount: number) => string;
const francs: Formatter = (amount) => `${amount.toLocaleString('en-GB')} XAF`;

function report(amounts: readonly number[], format: Formatter = francs): string[] {
  return amounts.map(format);
}

console.log(report([25_000, 500]));
```

```text
[ '25,000 XAF', '500 XAF' ]
```

Because `francs` is declared to be a `Formatter`, its parameter needs no annotation. A function that returns nothing useful has the type `void`.

## Unions and literal types

A **union** allows one of several types. Combined with **literal types**, which are single specific values, it can state exactly which strings are allowed:

```typescript
type Status = 'paid' | 'late' | 'excused';

function message(status: Status): string {
  return status === 'paid' ? 'Thank you' : 'Please pay';
}

console.log(message('paid'), '/', message('late'));
```

```text
Thank you / Please pay
```

A misspelling such as `message('piad')` is now rejected. To use a value of a union type, narrow it with a test, and the checker follows along:

```typescript
function show(value: number | string): string {
  if (typeof value === 'number') return value.toLocaleString('en-GB');
  return value.trim();
}

console.log(show(25_000), show('  paid  '));
```

```text
25,000 paid
```

Inside the `if`, `value` is known to be a number; after it, a string.

## A typed summary

Here the pieces come together in the monthly summary of chapter 3. The types describe the records, what the function needs and exactly what it returns, so a caller cannot misuse the result without the checker noticing:

```typescript
interface Payment {
  member: string;
  amount: number;
  month: `${number}-${number}`;
}

interface Summary {
  total: number;
  count: number;
  missing: string[];
}

function summarise(members: readonly string[], payments: readonly Payment[], month: string): Summary {
  const inMonth = payments.filter((p) => p.month === month);
  const payers = new Set(inMonth.map((p) => p.member));
  return {
    total: inMonth.reduce((sum, p) => sum + p.amount, 0),
    count: inMonth.length,
    missing: members.filter((m) => !payers.has(m)),
  };
}

console.log(summarise(['Ngozi', 'Tabi'], [{ member: 'Ngozi', amount: 25_000, month: '2026-03' }], '2026-03'));
```

```text
{ total: 25000, count: 1, missing: [ 'Tabi' ] }
```

The `month` property uses a **template literal type**, which accepts only strings of the form number, hyphen, number. It catches `'March'`, though not a month numbered 99: types narrow the possibilities but rarely express every rule. If a later change adds a field to `Summary`, the checker points at the function until it provides it.

## Missing values

Under **strict** checking, which current versions of TypeScript enable by default, `null` and `undefined` are not silently accepted. A lookup that may fail says so in its type, and you must deal with it:

```typescript
const paid = new Map<string, number>([['Ngozi', 25_000]]);
const amount = paid.get('Tabi');
console.log(amount + 500);
```

```text
error TS18048: 'amount' is possibly 'undefined'.
```

In plain JavaScript this printed `NaN`. Decide what absence means, and write it: `(amount ?? 0) + 500`, or a check that reports the missing record. The postfix `!` operator claims that a value is present; it silences the error without making the claim true, so use it sparingly.

Be careful when narrowing by truthiness. Zero and the empty string are **falsy**, so a test like `!balance` treats a balance of zero as if there were none, and the checker cannot know that you did not mean it:

```typescript
function balanceLine(balance?: number): string {
  if (!balance) return 'no balance recorded';
  return `balance ${balance}`;
}

console.log(balanceLine(0));
console.log(balanceLine(5000));
```

```text
no balance recorded
balance 5000
```

Test for exactly what you mean: `if (balance === undefined)` keeps zero as a real value. Optional chaining and `??`, from chapter 2, work as they do in JavaScript, and the checker understands them: after `member?.phone ?? 'none'`, the result is a string.

## any and unknown

The type `any` switches checking off for a value and everything obtained from it:

```typescript
const loose: any = 'text';
console.log(loose.toFixed(2));
```

```text
TypeError: loose.toFixed is not a function
```

The checker accepted it, and it failed when run. The type `unknown` also accepts any value but permits nothing until you have narrowed it, which makes it the right type for data from outside:

```typescript
const data: unknown = JSON.parse('{"amount": 25000}');
console.log(data.amount);
```

```text
error TS18046: 'data' is of type 'unknown'.
```

Aim to have no `any` in your code. Where it is unavoidable, keep it in as small a place as possible and convert to a precise type at once.

> [!CASE] How many bugs do types catch?
> In 2017, researchers Zheng Gao, Christian Bird and Earl Barr took public bugs that had been fixed in JavaScript projects on GitHub and checked whether adding type annotations would have revealed them before release. Both Flow and TypeScript, the two type systems studied, detected about 15 per cent, a substantial share for bugs that had already passed review and testing.
>
> Airbnb, after analysing its own post-mortem reports, said that 38 per cent of the bugs examined could have been prevented by TypeScript, and reported this while moving its large codebase to it. The two figures measure different things in different codebases. Neither says that types replace tests; both say that a meaningful fraction of mistakes can be found before anyone runs the code.

## The types at a glance

| Type | Example | Allows |
|---|---|---|
| `number`, `string`, `boolean` | `25_000`, `'Ngozi'`, `true` | Primitive values |
| Literal | `'paid'` | That one value |
| Union | `number \| undefined` | Any of the listed types |
| Array and tuple | `string[]`, `[string, number]` | Lists, of any or fixed length |
| Object | `{ name: string }` | Values with at least these properties |
| Function | `(n: number) => string` | Functions of that shape |
| `unknown` | | Anything, unusable until narrowed |
| `never` | | No value at all |

`never` appears where something cannot happen, such as a function that always throws, or a branch after every case of a union has been handled. It is useful for checking that nothing was forgotten, as the next chapter shows.

## Reading the errors

A type error names a file, a line and a code, and then says what it expected and what it got. In long messages about nested objects, the last line is usually the most specific, naming the property that does not fit. Hovering over a name in the editor shows the type the checker has worked out for it, which is often the quickest way to discover why it disagrees with you. Fix the first error first: later ones are frequently consequences of it.

## What types do not do

Types change nothing about how the program runs. They do not validate input, and they cannot tell that a formula is wrong when its parts have the right types:

```typescript
function share(pot: number, members: number): number {
  return members / pot;
}

console.log(share(300_000, 12));
```

```text
0.00004
```

Both parameters are numbers and so is the result, so the checker is satisfied, although the division is upside down. Only a test, such as asserting that twelve members share a pot of 300,000 as 25,000 each, catches this. Types and tests find different mistakes, and a serious project uses both.

## Types for JavaScript libraries

Much of the ecosystem is written in JavaScript. Many packages include **type declarations**, files ending `.d.ts` that describe their exports without containing any code. Others are described by community packages under the `@types` scope, installed as development dependencies, such as `@types/node` for Node's built-in modules. If a library has neither, its imports are typed as `any`, and you can write a small declaration of the parts you use. Treat declarations as claims: they can be out of date or wrong, so test the behaviour you rely on.

## Assertions about types

Writing `value as Member` tells the checker to treat a value as a type it cannot verify. It does not convert or check anything, so a wrong assertion produces exactly the failure types were meant to prevent:

```typescript
const input = JSON.parse('{"amount": "25000"}') as { amount: number };
console.log(input.amount + 500);
```

```text
25000500
```

The amount was a string, and the assertion hid it. Prefer narrowing, which tests the value, or validation, described in the next chapter. One assertion is safe and useful: `as const` freezes a value's type to exactly what is written, so that a list of months becomes a list of those particular strings:

```typescript
const months = ['2026-01', '2026-02'] as const;
type Month = (typeof months)[number];

const due: Month = '2026-02';
console.log(months.length, due);
```

```text
2 2026-02
```

Now `Month` updates itself when the list changes, and any other string is rejected. Deriving types from values in this way keeps one source of truth.

## Checking a project

Run the checker over a whole project with `npx tsc --noEmit`, which reports errors without writing files, and run it automatically before code is merged. Editors run the same checker continuously and show errors as you type. In 2026, TypeScript 7 replaced the compiler with a native version written in Go that performs the same checks several times faster, which matters most in large projects.

## Exercises

1. Add types to the ledger from chapter 7 and fix every error the checker reports, without using `any`.
2. Define types for a member, a payment and a group, and write a function that summarises a month, returning a precisely typed result.
3. Write a function that accepts an amount as either a number or a string such as `'25 000'` and always returns a number, handling both cases by narrowing.
4. Find an error that TypeScript reports in your code that would not have caused a failure, and explain why the checker was still right to report it.
5. Explain, with an example, why a program that type-checks can still receive data that does not match its types.

## Summary

TypeScript adds types that are checked before running and removed afterwards. Annotate parameters and shapes, and let inference do the rest. Interfaces and type aliases describe objects by their shape; unions of literal types state allowed values exactly, and narrowing uses them safely. Strict checking forces missing values to be handled, `unknown` is the safe type for unverified data and `any` gives up the benefits. Types catch many mistakes, but not all, and not wrong data from outside.
