---
title: Designing with Types
summary: Narrowing, unions that carry data, generics and utility types, and checking the data that crosses into your program.
practice: 120
objectives:
  - Model states with discriminated unions so that impossible combinations cannot be written.
  - Use exhaustiveness checking to find every place a new case must be handled.
  - Write generic functions and types, with constraints where needed.
  - Derive new types from existing ones with utility types and satisfies.
  - Validate untrusted data and turn it into typed values at the boundaries of a program.
terms:
  - term: Discriminated union
    definition: A union of object types that share a property with a different literal value in each, which tells them apart.
  - term: Exhaustiveness check
    definition: A way of making the checker report a case of a union that the code does not handle.
  - term: Generic
    definition: A function or type with a type parameter, filled in differently by each use.
  - term: Constraint
    definition: A requirement that a type parameter must satisfy, written with extends.
  - term: Utility type
    definition: A built-in generic type that derives a new type from another, such as Pick or Partial.
  - term: Type predicate
    definition: A return type of the form value is Type, which narrows the value when the function returns true.
sources:
  - ts-handbook
  - ts-narrowing
  - ts-utility
  - zod
  - slack-ts
quiz:
  - q: What tells the members of a discriminated union apart?
    options:
      - The order in which they are written.
      - A shared property with a different literal value in each.
      - Their names in the source file.
      - The number of properties they have.
    answer: 1
    why: Testing that property narrows the union to one member.
  - q: A new status is added to a union, but one switch does not handle it. How can the checker find out?
    options:
      - It cannot; only tests can.
      - By running the program.
      - By assigning the remaining value to a variable of type never in the default branch.
      - By marking the union readonly.
    answer: 2
    why: The unhandled case is not assignable to never, so the checker reports it.
  - q: "What does <T extends { amount: number }> require of the type argument?"
    options:
      - That it has at least an amount property of type number.
      - That it is exactly an object with one property.
      - That it is a number.
      - That it is an array.
    answer: 0
    why: A constraint sets the minimum the generic code may rely on.
  - q: Which utility type makes every property optional?
    options:
      - Required
      - Pick
      - Omit
      - Partial
    answer: 3
    why: It is useful for updates that change only some fields.
  - q: What does satisfies do?
    options:
      - Converts a value to a type at run time.
      - Checks a value against a type while keeping its more precise inferred type.
      - Forces a value to a type without checking it.
      - Makes a value read-only.
    answer: 1
    why: Unlike an annotation it does not widen the value, and unlike as it does not skip checking.
  - q: Why brand two number types as MemberId and GroupId?
    options:
      - To make them faster.
      - To store them as strings.
      - So that passing one where the other is expected is reported, although both are numbers.
      - To hide them from the debugger.
    answer: 2
    why: Structural typing would otherwise treat them as interchangeable.
  - q: Where should data be validated in a typed program?
    options:
      - At the boundaries, where it enters from users, files or networks.
      - In every function that receives it.
      - Nowhere; the types guarantee it.
      - Only in the tests.
    answer: 0
    why: Once checked and typed at the edge, the rest of the program can rely on it.
---

Basic annotations catch wrong argument types and misspelt names. TypeScript can do much more: with a little design, whole categories of mistake, such as using a receipt before a payment has succeeded, become impossible to write. This chapter shows the tools for that, and the one thing types cannot do by themselves, which is to trust data from outside.

## Narrowing in detail

The checker follows the flow of your code. After a test, it knows more about a value, and allows what that knowledge justifies. `typeof` narrows primitives, `instanceof` class instances, `in` objects by their properties, `Array.isArray` arrays, and a comparison such as `=== null` removes that possibility:

```typescript
function describe(value: string | number[] | Date): string {
  if (typeof value === 'string') return `text of ${value.length}`;
  if (value instanceof Date) return `date in ${value.getFullYear()}`;
  return `list of ${value.length}`;
}

console.log(describe('hello'), '|', describe([1, 2]), '|', describe(new Date(2026, 2, 5)));
```

```text
text of 5 | list of 2 | date in 2026
```

After the first two returns, only the array remains, so `value.length` in the last line is safe.

## Discriminated unions

Suppose a payment is waiting, paid or failed. A paid one has a receipt and a failed one a reason. A tempting design uses one object with optional fields and several booleans, which allows nonsense such as a payment both paid and failed, with no receipt. A **discriminated union** describes each state separately, with a shared property that identifies it:

```typescript
type Payment =
  | { status: 'pending'; amount: number }
  | { status: 'paid'; amount: number; receipt: string }
  | { status: 'failed'; amount: number; reason: string };

function describe(payment: Payment): string {
  switch (payment.status) {
    case 'pending':
      return `waiting for ${payment.amount}`;
    case 'paid':
      return `paid, receipt ${payment.receipt}`;
    case 'failed':
      return `failed: ${payment.reason}`;
  }
}

console.log(describe({ status: 'paid', amount: 25_000, receipt: 'R-7' }));
```

```text
paid, receipt R-7
```

Each branch may use only what that state has. Reading `receipt` without checking the status is an error:

```typescript
type Payment =
  | { status: 'pending'; amount: number }
  | { status: 'paid'; amount: number; receipt: string };

function receiptOf(payment: Payment): string {
  return payment.receipt;
}
```

```text
error TS2339: Property 'receipt' does not exist on type 'Payment'.
```

```diagram
type: tree
caption: Each state of a payment carries exactly the information that exists in that state.
root:
  label: Payment
  children:
    - label: pending
      detail: amount
    - label: paid
      detail: amount, receipt
    - label: failed
      detail: amount, reason
```

The same shape fits many situations: a request that is loading, has data or has an error; a form field that is empty, invalid or valid.

## Handling every case

When a new state is added, every place that switches on it needs updating. The type `never`, to which nothing can be assigned, turns a forgotten case into an error. After all cases are handled, the value left over should be impossible:

```typescript
type Payment = { status: 'pending' } | { status: 'paid' } | { status: 'refunded' };

function describe(payment: Payment): string {
  switch (payment.status) {
    case 'pending':
      return 'waiting';
    case 'paid':
      return 'done';
    default: {
      const unreachable: never = payment;
      return unreachable;
    }
  }
}
```

```text
error TS2322: Type '{ status: "refunded"; }' is not assignable to type 'never'.
```

The error names the missing case exactly. Add `case 'refunded'` and it disappears. In a large program, this turns "find everywhere that cares about payment status" from a search into a list the checker prints for you.

## States in an interface

The same technique describes what a screen is showing. A request for a group's payments is loading, has arrived or has failed, and only one of these has data:

```typescript
type Request<T> =
  | { state: 'loading' }
  | { state: 'ready'; data: T }
  | { state: 'failed'; message: string };

function view(request: Request<number[]>): string {
  if (request.state === 'loading') return 'Loading…';
  if (request.state === 'failed') return `Could not load: ${request.message}`;
  return `${request.data.length} payments`;
}

console.log(view({ state: 'loading' }));
console.log(view({ state: 'ready', data: [25_000, 25_000] }));
console.log(view({ state: 'failed', message: 'offline' }));
```

```text
Loading…
2 payments
Could not load: offline
```

With three separate variables, `isLoading`, `data` and `error`, nothing prevents a screen showing a spinner and an error at once, or an empty list while loading that looks like "no payments". The union makes each screen state exactly one of the three.

## Generics

Some functions work for any type and should keep track of which. A **type parameter** stands for the type of each use:

```typescript
function last<T>(items: readonly T[]): T | undefined {
  return items.at(-1);
}

const name = last(['Ngozi', 'Tabi']);
const amount = last([25_000]);
console.log(name?.toUpperCase(), amount?.toFixed(0));
```

```text
TABI 25000
```

`name` is known to be a string and `amount` a number, which `any` would have lost. A **constraint** states what the generic code needs:

```typescript
function totalOf<T extends { amount: number }>(items: readonly T[]): number {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

console.log(totalOf([{ amount: 25_000, member: 'Ngozi' }, { amount: 500, member: 'Tabi' }]));
```

```text
25500
```

Types can be generic too. A result that is either a value or an explanation of failure serves any kind of value:

```typescript
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function parseAmount(text: string): Result<number> {
  const cleaned = text.replaceAll(' ', '');
  return /^\d+$/.test(cleaned)
    ? { ok: true, value: Number(cleaned) }
    : { ok: false, error: `not an amount: ${text}` };
}

const parsed = parseAmount('25 000');
console.log(parsed.ok ? parsed.value + 500 : parsed.error);
```

```text
25500
```

The caller cannot reach `value` without checking `ok`, so the failure cannot be forgotten. Use generics when the relationship between types matters; if a type parameter appears only once, it is probably not needed.

## Keys and lookups

`keyof T` is the union of a type's property names, and `T[K]` is the type of property `K`. Together they type functions that work with property names passed as values, such as picking one column from a list of records:

```typescript
interface Payment {
  member: string;
  amount: number;
}

function column<T, K extends keyof T>(rows: readonly T[], key: K): T[K][] {
  return rows.map((row) => row[key]);
}

const rows: Payment[] = [{ member: 'Ngozi', amount: 25_000 }, { member: 'Tabi', amount: 10_000 }];
console.log(column(rows, 'member'), column(rows, 'amount'));
```

```text
[ 'Ngozi', 'Tabi' ] [ 25000, 10000 ]
```

The first call returns strings and the second numbers, and a misspelt key is rejected:

```typescript
function column<T, K extends keyof T>(rows: readonly T[], key: K): T[K][] {
  return rows.map((row) => row[key]);
}

column([{ member: 'Ngozi', amount: 25_000 }], 'ammount');
```

```text
error TS2345: Argument of type '"ammount"' is not assignable to parameter of type '"amount" | "member"'.
```

## Deriving types

Keeping several similar types in step by hand invites drift. **Utility types** derive them from one source:

| Utility | Produces |
|---|---|
| `Partial<T>` | All properties optional |
| `Required<T>` | All properties required |
| `Readonly<T>` | All properties read-only |
| `Pick<T, K>` | Only the named properties |
| `Omit<T, K>` | All but the named properties |
| `Record<K, V>` | An object with keys K and values V |
| `ReturnType<F>` | What a function type returns |
| `Awaited<P>` | What a promise resolves to |

```typescript
interface Member {
  id: number;
  name: string;
  phone: string;
  joined: string;
}
type NewMember = Omit<Member, 'id' | 'joined'>;
type MemberUpdate = Partial<NewMember>;

function create(data: NewMember): Member {
  return { id: 1, joined: '2026-01-05', ...data };
}

const update: MemberUpdate = { phone: '+237 670 000 000' };
const ngozi: Member = { ...create({ name: 'Ngozi', phone: '' }), ...update };
console.log(ngozi.id, ngozi.name, ngozi.phone);
```

```text
1 Ngozi +237 670 000 000
```

Adding a property to `Member` flows into both derived types automatically.

## satisfies

An annotation checks a value but also widens it to the declared type. With `Record<string, number>`, any key is allowed, so a misspelling compiles and returns `undefined`:

```typescript
const fees: Record<string, number> = { late: 500 };
console.log(fees.lateness);
```

```text
undefined
```

`satisfies` checks the value against a type but keeps the precise type it inferred, so the same mistake is caught:

```typescript
const fees = { late: 500, missedMeeting: 1_000 } satisfies Record<string, number>;
console.log(fees.lateness);
```

```text
error TS2339: Property 'lateness' does not exist on type '{ late: number; missedMeeting: number; }'.
```

It is especially useful for configuration objects and lookup tables.

## Extra properties, and replacing enums

The complaint about unknown properties seen in the last chapter applies only to an object literal written directly where a type is expected. An object that already exists may carry more properties than the type mentions, because it still has everything required:

```typescript
interface Payment {
  amount: number;
}

const raw = { amount: 25_000, amout: 1 };
const payment: Payment = raw;
console.log(payment.amount, Object.keys(payment));
```

```text
25000 [ 'amount', 'amout' ]
```

That is deliberate: it lets a function that needs only `amount` accept any richer record. It also means that a type does not strip anything, so send to a server only the fields you choose, not whatever an object happens to hold.

Where other languages use enumerations, TypeScript code that runs by stripping types uses a constant object and a type derived from it, which gives names, a list of values and a type at once:

```typescript
const Method = { cash: 'cash', mobileMoney: 'mobile-money' } as const;
type Method = (typeof Method)[keyof typeof Method];

const chosen: Method = Method.mobileMoney;
console.log(chosen, Object.values(Method));
```

```text
mobile-money [ 'cash', 'mobile-money' ]
```

## When shapes are not enough

Because types are compared by shape, two numbers are interchangeable even when they mean different things. A **branded type** adds a property that exists only for the checker, so that a member's identifier cannot be passed where a group's is expected:

```typescript
type MemberId = number & { readonly brand: 'member' };
type GroupId = number & { readonly brand: 'group' };

function remove(group: GroupId, member: MemberId): string {
  return `removed ${member} from ${group}`;
}

const member = 7 as MemberId;
const group = 3 as GroupId;
remove(member, group);
```

```text
error TS2345: Argument of type 'MemberId' is not assignable to parameter of type 'GroupId'.
```

Create branded values in one place, where the number is first read from storage, so that the `as` assertion appears once.

## Designing signatures

A function's types are its contract, so make them say what the function needs and no more. Accept `readonly` arrays, so that callers know their data will not change and can pass read-only lists. Return precise types rather than `object` or `any`. When a function has more than two or three parameters, or several of the same type, take one object instead: `transfer({ from, to, amount })` cannot silently swap the two accounts, while `transfer(a, b, 500)` can.

Keep types as simple as the problem. TypeScript can express remarkably intricate relationships, but a type that takes a paragraph to explain will be worked around with `any` by the next person. Name the types that describe the domain, such as `Payment`, `Month` or `MemberId`, and reuse them; the names become the vocabulary of the program. When the checker and your intention disagree, first suspect the design, then the type, and only last reach for an assertion.

## Encoding rules in types

Some rules can be stated in the type itself. A list that must never be empty, such as the order in which members receive the pot, can be written as a tuple with at least one element. Its first element is then certain to exist:

```typescript
type NonEmpty<T> = readonly [T, ...T[]];

function nextRecipient(rota: NonEmpty<string>): string {
  return rota[0];
}

console.log(nextRecipient(['Ngozi', 'Tabi']).toUpperCase());
nextRecipient([]);
```

```text
error TS2345: Argument of type '[]' is not assignable to parameter of type 'NonEmpty<string>'.
```

A list that comes from storage has the type `string[]`, so it must be checked once, `if (list.length === 0)`, before it can be used as `NonEmpty`. The check happens in one place, and every function after it is spared a case that cannot occur. Read-only types work the same way: `readonly` properties, `ReadonlyArray` and `ReadonlyMap` state that a value is not to be changed, although they protect only that level and only within the checker.

## Testing the types themselves

A test can also assert that misuse is **rejected**. The comment `// @ts-expect-error` says that the next line must produce an error; if it does not, the checker complains about the comment. This keeps a design's guarantees from silently weakening:

```typescript
type Status = 'paid' | 'late';
const mark = (status: Status) => status;

// @ts-expect-error: only the listed statuses are allowed
mark('unknown');

// @ts-expect-error: this call is valid, so the directive is wrong
mark('paid');
```

```text
error TS2578: Unused '@ts-expect-error' directive.
```

The first directive is satisfied, silently; the second is reported because the line below it is correct. Keep a few such checks next to the types whose guarantees matter most.

## Documenting with types

Types document what code expects far more reliably than comments, because the checker keeps them honest. A comment placed above a declaration with `/** ... */` appears when someone hovers over the name in an editor, so use it for what a type cannot say: the unit of a number, what an empty list means, why a rule exists. `amount: number` is clearer as `/** Whole francs, always positive. */ amount: number`. A type alias such as `type Francs = number` names the intention, though it does not stop other numbers being used; only a brand does that.

## Data from outside

JSON from a server, a form, a file or the browser's storage arrives with no guarantee of its shape. The same is true of values from the address bar, of environment variables and of messages from other windows: each is a boundary, and each deserves a check. Treat it as `unknown` and check it before giving it a type. A **type predicate** is a function whose return type tells the checker what a `true` result means:

```typescript
interface Payment {
  member: string;
  amount: number;
}

function isPayment(value: unknown): value is Payment {
  return (
    typeof value === 'object' && value !== null &&
    'member' in value && typeof value.member === 'string' &&
    'amount' in value && Number.isInteger(value.amount)
  );
}

const input: unknown = JSON.parse('[{"member":"Ngozi","amount":25000},{"member":"Tabi","amount":"25000"}]');
const rows = Array.isArray(input) ? input : [];
const payments = rows.filter(isPayment);
console.log(payments.length, rows.length);
```

```text
1 2
```

The second row's amount is text, so it is rejected, and `payments` is typed as `Payment[]`. The checker trusts the predicate, so a careless predicate that checks too little is as dangerous as a wrong assertion: test it with bad input. For larger shapes, a schema library such as Zod lets you describe the data once and derives both the validation and the type from it.

```diagram
type: flow
caption: Data is checked once at the edge; inside, the types can be trusted.
steps:
  - { label: "Outside", detail: "unknown" }
  - { label: "Validate", detail: "Reject what is wrong" }
  - { label: "Inside", detail: "Precise types" }
  - { label: "Output", detail: "Formatted for people" }
```

Sometimes it is more convenient to stop than to branch. An **assertion function** either returns, telling the checker that the value has the type, or throws:

```typescript
function assertAmount(value: unknown): asserts value is number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value <= 0) {
    throw new TypeError(`not a positive whole amount: ${JSON.stringify(value)}`);
  }
}

const raw: unknown = JSON.parse('25000');
assertAmount(raw);
console.log(raw.toFixed(0));
assertAmount('25 000');
```

```text
25000
TypeError: not a positive whole amount: "25 000"
```

## Asynchronous code and errors

A promise carries the type of its result, written `Promise<T>`, and an `async` function returning a number has the return type `Promise<number>`. A generic helper can combine fetching with validation, so that nothing unchecked leaves it. The caller passes the function that turns unknown data into the type it wants:

```typescript
async function getJson<T>(url: string, parse: (value: unknown) => T): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return parse(await response.json());
}

function amounts(value: unknown): number[] {
  if (Array.isArray(value) && value.every((v) => typeof v === 'number')) return value;
  throw new TypeError('expected a list of amounts');
}

const list = await getJson('data:application/json,[25000,10000]', amounts);
console.log(list.reduce((sum, n) => sum + n, 0));
```

```text
35000
```

The `data:` address stands in for a server, so that the example runs anywhere. The type of `list` is inferred as `number[]` from the parser.

Errors are `unknown` too. Anything can be thrown in JavaScript, so under strict checking a caught value must be narrowed before its properties are used:

```typescript
try {
  JSON.parse('{');
} catch (error) {
  console.log(error.message);
}
```

```text
error TS18046: 'error' is of type 'unknown'.
```

Write `if (error instanceof Error)` and handle the message there, and decide what to do with anything else.

> [!CASE] Moving a desktop application to TypeScript
> In 2017, engineers at Slack described converting the code of their desktop application, which runs on several operating systems, from JavaScript to TypeScript. Annotating most of the codebase took about six months, during which new code was already written in TypeScript. The checker uncovered many bugs along the way, and the team reported that it increased confidence in changes, caught easy mistakes before they were committed and made the code document itself.
>
> They also disallowed implicit `any`, so that wherever the checker could not work out a type, someone had to state it. The lesson is that the benefit comes from types that describe the program accurately, not from the file extension.

## Where to start in an existing program

Types pay off fastest at the places where mistakes are expensive and data changes hands: money, identifiers, dates and everything that arrives from outside. Define those types first and let them spread inwards, fixing what the checker finds as you go. Trying to type every corner at once stalls; typing the core of the domain well changes how the whole program is written.

## Exercises

1. Model a loan from the group as a discriminated union with requested, approved, repaying and closed states, giving each only the data it has, and write a function that describes any loan with an exhaustiveness check.
2. Write a generic `groupBy` function with a precise return type, and use it for payments by month.
3. Define a `Member` type and derive from it the types for creating, updating and displaying a member.
4. Write `parseGroup(input: unknown): Result<Group>` that reports the first problem it finds, and test it with at least five bad inputs.
5. Find a place in your code with two booleans that cannot both be true, and replace them with a union.

## Summary

Narrowing lets the checker follow your tests. Discriminated unions describe states so that impossible ones cannot be written, and `never` finds unhandled cases. Generics keep type relationships, utility types derive related types from one source and `satisfies` checks without losing precision. Branded types separate values with the same shape. Data from outside is `unknown` until validated, and once checked at the boundary it can be trusted within.
