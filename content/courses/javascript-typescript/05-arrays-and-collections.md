---
title: Arrays, Maps, Sets and Iteration
summary: Working with lists of things without writing fragile loops, choosing the right collection, and producing values only when they are needed.
practice: 90
objectives:
  - Search, transform and summarise arrays with their built-in methods.
  - Tell which methods change an array and use the copying alternatives where shared data must not change.
  - Sort correctly, including numbers, names with accents and records with several keys.
  - Choose between an array, an object, a Map and a Set.
  - Read and write simple iterables and generators.
terms:
  - term: Array
    definition: An ordered list of values, indexed from zero, with a length.
  - term: Comparator
    definition: A function that tells a sort which of two elements should come first.
  - term: Stable sort
    definition: A sort that keeps elements which compare as equal in their original order.
  - term: Map
    definition: A collection of key and value pairs whose keys can be of any type and keep insertion order.
  - term: Set
    definition: A collection that holds each value at most once.
  - term: Iterable
    definition: An object that can produce its values one at a time, so that for...of and spread can use it.
  - term: Generator
    definition: A function marked with * that yields a series of values, pausing between them.
sources:
  - mdn-guide
  - ecma-262
  - mdn-iteration
  - mdn-set
  - v8-sort
  - v8-stable-sort
quiz:
  - q: What does `[25000, 5000, 100000].sort()` produce?
    options:
      - "[5000, 25000, 100000]"
      - "[100000, 5000, 25000]"
      - "[100000, 25000, 5000]"
      - An error, because numbers cannot be sorted
    answer: 2
    why: Without a comparator, elements are converted to strings and compared character by character.
  - q: Which method changes the array it is called on?
    options:
      - map
      - toSorted
      - splice
      - slice
    answer: 2
    why: splice removes and inserts in place. toSpliced is its copying counterpart.
  - q: What does reduce do on an empty array with no initial value?
    options:
      - Returns 0.
      - Raises a TypeError.
      - Returns undefined.
      - Returns an empty array.
    answer: 1
    why: There is no first element to start from, so always supply an initial value for sums.
  - q: When is a Map preferable to a plain object?
    options:
      - When keys are arbitrary, such as names typed by users, or not strings.
      - When the data will be written as JSON directly.
      - When there are only two keys.
      - When order does not matter at all.
    answer: 0
    why: A Map has no inherited keys, accepts any key type and reports its size.
  - q: What is a stable sort?
    options:
      - One that keeps equal elements in their original order.
      - One that never throws errors.
      - One that runs in constant time.
      - One that works only on numbers.
    answer: 0
    why: Stability lets you sort by one key and then another without losing the first ordering.
  - q: What does a generator function do when called?
    options:
      - Returns an iterator that runs the body piece by piece as values are asked for.
      - Returns nothing.
      - Starts a new thread.
      - Runs completely and returns an array.
    answer: 0
    why: Each call to next runs up to the following yield and pauses there.
  - q: Which expression gives the members who paid in March but not in April?
    options:
      - march.intersection(april)
      - march.union(april)
      - april.difference(march)
      - march.difference(april)
    answer: 3
    why: difference keeps the elements of the first set that are not in the second.
---

Programs spend most of their time on collections: a list of payments, the set of members who have paid, a lookup from phone number to name. JavaScript gives several kinds of collection and a rich set of methods for them. Used well, they replace hand-written loops, with their counters and off-by-one mistakes, by short statements of what is wanted.

## Arrays

An **array** is an ordered list. Elements are numbered from zero, `length` gives the count and `at(-1)` reads from the end. `push` and `pop` add and remove at the end; `unshift` and `shift` do the same at the start, which is slower for long arrays because every element moves.

```javascript
const rota = ['Ngozi', 'Tabi', 'Abena'];
rota.push('Fon');
console.log(rota.length, rota[0], rota.at(-1));

const recipient = rota.shift();
rota.push(recipient);
console.log(recipient, rota);
```

```text
4 Ngozi Fon
Ngozi [ 'Tabi', 'Abena', 'Fon', 'Ngozi' ]
```

Taking the first name and putting it at the back is exactly how a rotating savings group works. An array can hold values of any types, although in well-designed programs each array holds one kind of thing, so that code reading it knows what to expect from every element. Reading a position that does not exist, such as `rota[10]`, gives `undefined` rather than an error.

To create an array of a given size, use `Array.from` with a length and a function that builds each element. Avoid `fill` with an object, which puts the **same** object in every position:

```javascript
const shared = Array(3).fill({ paid: false });
shared[0].paid = true;
console.log(shared.map((slot) => slot.paid));

const separate = Array.from({ length: 3 }, () => ({ paid: false }));
separate[0].paid = true;
console.log(separate.map((slot) => slot.paid));
```

```text
[ true, true, true ]
[ true, false, false ]
```

Marking one member as paid in the first version marked everyone, because there was only one record. The same applies to any reference stored more than once. When an array is built from data, `Array.from` also accepts other collections, such as a `Set` or the characters of a string, and can transform each element as it goes.

## Searching and testing

Several methods take a function and apply it to elements until they find an answer. `find` returns the first element that passes the test, or `undefined`; `findIndex` returns its position, or -1; `findLast` searches from the end. `some` asks whether any element passes and `every` whether all do. `includes` checks for a particular value.

```javascript
const payments = [
  { member: 'Ngozi', amount: 25_000, month: '2026-03' },
  { member: 'Tabi', amount: 10_000, month: '2026-03' },
  { member: 'Abena', amount: 25_000, month: '2026-03' },
];

console.log(payments.find((p) => p.amount < 25_000)?.member);
console.log(payments.some((p) => p.amount === 0), payments.every((p) => p.month === '2026-03'));
console.log(payments.findIndex((p) => p.member === 'Zora'));
```

```text
Tabi
false true
-1
```

Note that `every` on an empty array returns `true` and `some` returns `false`. "All payments are complete" is trivially true when there are none, which may not be what a report should say.

## Transforming

Three methods do most of the work of turning one list into another. `map` builds a new array by applying a function to each element. `filter` keeps the elements that pass a test. `reduce` combines all elements into one value, such as a total, starting from an initial value:

```javascript
const payments = [
  { member: 'Ngozi', amount: 25_000 },
  { member: 'Tabi', amount: 10_000 },
  { member: 'Abena', amount: 25_000 },
];

const short = payments
  .filter((p) => p.amount < 25_000)
  .map((p) => `${p.member} owes ${25_000 - p.amount}`);
const total = payments.reduce((sum, p) => sum + p.amount, 0);
console.log(short, total);
```

```text
[ 'Tabi owes 15000' ] 60000
```

```diagram
type: flow
caption: A pipeline passes each result to the next step and leaves the original list unchanged.
steps:
  - { label: "All payments", detail: "Three records" }
  - { label: "filter", detail: "Keep those below the contribution" }
  - { label: "map", detail: "Turn each into a sentence" }
  - { label: "Report", detail: "Ready to show" }
```

Always give `reduce` its initial value. Without one it uses the first element, and on an empty list there is none:

```javascript
const none = [];
console.log(none.reduce((sum, n) => sum + n, 0));
console.log(none.reduce((sum, n) => sum + n));
```

```text
0
TypeError: Reduce of empty array with no initial value
```

For nested lists, `flat` removes a level of nesting, and `flatMap` maps and then flattens one level, which suits turning each element into several:

```javascript
console.log([[25_000, 25_000], [25_000], []].flat());
console.log(['Ngozi Tabi', 'Fon'].flatMap((line) => line.split(' ')));
```

```text
[ 25000, 25000, 25000 ]
[ 'Ngozi', 'Tabi', 'Fon' ]
```

Each step of a pipeline creates a new array. For hundreds or thousands of items this costs nothing you would notice; for millions, a single loop or the lazy iterators described below are better.

## Common surprises with callbacks

The array methods call your function with more than the element: they also pass its index and the whole array. A function that accepts a second argument for some other purpose will receive the index by accident:

```javascript
console.log(['10', '10', '10'].map(parseInt));
console.log(['10', '10', '10'].map((text) => Number(text)));
```

```text
[ 10, NaN, 2 ]
[ 10, 10, 10 ]
```

`parseInt` takes a second argument, the base of the number system. It received 0, which means decimal; then 1, which is not a valid base; then 2, so `'10'` was read as binary. Pass an arrow that forwards only what you mean to.

The method `forEach` calls a function for each element and discards whatever it returns, so it cannot be used to build a value, and it does not wait for asynchronous work, a point chapter 8 returns to. When you want a new list, use `map`; when you want to perform an action for each item and may need to stop early or wait, use `for...of`. A function passed to `filter` should return a value that says keep or drop, and one passed to `sort` should return a number, not `true` or `false`, which would be converted to 1 and 0 and order the elements wrongly.

## Changing or copying

Some methods change the array they are called on; others leave it alone and return a new one. Confusing them is a classic source of bugs, because an array passed into a function is shared with the caller. Recent editions added copying versions of the common mutating methods:

| Changes the array | Returns a new array instead |
|---|---|
| `sort` | `toSorted` |
| `reverse` | `toReversed` |
| `splice` | `toSpliced` |
| `array[i] = value` | `with(i, value)` |
| `push` | `[...array, value]` |

```javascript
const order = ['Tabi', 'Ngozi', 'Abena'];
const sorted = order.toSorted();
console.log(sorted, order);

const swapped = order.with(0, 'Fon');
console.log(swapped, order);
```

```text
[ 'Abena', 'Ngozi', 'Tabi' ] [ 'Tabi', 'Ngozi', 'Abena' ]
[ 'Fon', 'Ngozi', 'Abena' ] [ 'Tabi', 'Ngozi', 'Abena' ]
```

Use the copying methods by default. Mutate deliberately, when the array is private to the code that changes it.

The copying methods copy the **array**, not the objects inside it. A sorted copy still refers to the same records, so changing a record through the copy changes it in the original too:

```javascript
const records = [{ name: 'Tabi', paid: false }, { name: 'Abena', paid: false }];
const view = records.toSorted((a, b) => a.name.localeCompare(b.name));
view[0].paid = true;
console.log(records.map((r) => `${r.name}:${r.paid}`));
```

```text
[ 'Tabi:false', 'Abena:true' ]
```

To change one record without affecting others, make a new record and a new array that contains it:

```javascript
const records = [{ name: 'Tabi', paid: false }, { name: 'Abena', paid: false }];
const updated = records.map((r) => (r.name === 'Abena' ? { ...r, paid: true } : r));
console.log(records[1].paid, updated[1].paid, updated[0] === records[0]);
```

```text
false true true
```

Records that did not change are reused, which costs nothing and lets code that compares references notice exactly which ones are new. User interface libraries rely on this pattern to redraw only what changed.

## Sorting

Without an argument, `sort` converts elements to strings and compares them character by character. That is rarely what is wanted for numbers:

```javascript
const amounts = [25_000, 5_000, 100_000];
console.log(amounts.toSorted());
console.log(amounts.toSorted((a, b) => a - b));
```

```text
[ 100000, 25000, 5000 ]
[ 5000, 25000, 100000 ]
```

A **comparator** receives two elements and returns a negative number if the first should come first, a positive number if the second should, and zero if their order does not matter. For numbers, `a - b` sorts ascending and `b - a` descending.

Text needs care too. The default comparison orders by character codes, so capital letters come before small ones and accented letters after all of them. For names in French or English, use `localeCompare`, which follows the rules of a language:

```javascript
const names = ['Zora', 'Émilie', 'Emile', 'abena'];
console.log(names.toSorted());
console.log(names.toSorted((a, b) => a.localeCompare(b, 'fr')));
```

```text
[ 'Emile', 'Zora', 'abena', 'Émilie' ]
[ 'abena', 'Emile', 'Émilie', 'Zora' ]
```

To order by two keys, either compare the second when the first is equal, or sort twice: first by the secondary key, then by the primary one. The second method works only because the sort is **stable**:

```javascript
const debts = [
  { name: 'Tabi', owing: 10_000 },
  { name: 'Abena', owing: 25_000 },
  { name: 'Fon', owing: 10_000 },
  { name: 'Ngozi', owing: 25_000 },
];

const result = debts
  .toSorted((a, b) => a.name.localeCompare(b.name))
  .toSorted((a, b) => b.owing - a.owing);
console.log(result.map((r) => `${r.name} ${r.owing}`).join(', '));
```

```text
Abena 25000, Ngozi 25000, Fon 10000, Tabi 10000
```

> [!CASE] The sort that was stable only for small lists
> The language did not always require stable sorting. Until 2018, V8, the engine in Chrome and Node.js, used a quicksort that was not stable for arrays longer than ten elements, while using a stable method for shorter ones. A program that relied on the previous order of equal records could pass every test with a handful of sample rows and then shuffle them with real data.
>
> In 2018 V8 replaced its sort with TimSort, a stable merge sort, in version 7.0, which shipped with Chrome 70. The 2019 edition of the standard then made stability a requirement for every engine. The history is a reminder that tests with small, tidy data can miss behaviour that depends on size.

## Grouping

A common report needs items grouped by some property. `Object.groupBy` does it in one step, returning an object whose properties are the group names:

```javascript
const payments = [
  { member: 'Ngozi', month: '2026-03' },
  { member: 'Tabi', month: '2026-04' },
  { member: 'Abena', month: '2026-03' },
];

const byMonth = Object.groupBy(payments, (p) => p.month);
console.log(Object.keys(byMonth), byMonth['2026-03'].length);
```

```text
[ '2026-03', '2026-04' ] 2
```

`Map.groupBy` does the same into a `Map`, which is better when the group keys are objects or other non-strings.

## Maps

A **Map** holds key and value pairs. Unlike an object, it accepts keys of any type, keeps them in insertion order, has a `size` and carries no inherited keys that might collide with data:

```javascript
const balances = new Map([['Ngozi', 50_000]]);
balances.set('Tabi', 25_000);
balances.set('Ngozi', (balances.get('Ngozi') ?? 0) + 25_000);
console.log(balances.size, balances.get('Ngozi'), balances.has('constructor'));

for (const [name, amount] of balances) console.log(name, amount);
```

```text
2 75000 false
Ngozi 75000
Tabi 25000
```

Use a plain object for a record with a fixed set of known properties, and a `Map` for a lookup table whose keys come from data. A `Map` does not turn into JSON by itself; convert it with `Object.fromEntries(map)` or `[...map]` before saving.

A related type, `WeakMap`, holds its keys weakly: if nothing else refers to a key object, it can be freed along with its value. It is useful for attaching extra information to objects you do not own without keeping them alive for ever, which avoids the leak described in chapter 3.

## Sets

A **Set** holds each value once. It is the natural way to remove duplicates and to ask questions about membership. Recent editions added the operations of set theory:

```javascript
const march = new Set(['Ngozi', 'Tabi', 'Abena']);
const april = new Set(['Tabi', 'Fon', 'Ngozi']);

console.log([...march.intersection(april)]);
console.log([...march.difference(april)]);
console.log([...march.union(april)]);
console.log([...new Set([25_000, 25_000, 10_000])]);
```

```text
[ 'Ngozi', 'Tabi' ]
[ 'Abena' ]
[ 'Ngozi', 'Tabi', 'Abena', 'Fon' ]
[ 25000, 10000 ]
```

Checking `set.has(value)` takes about the same time however large the set is, while `array.includes` searches element by element. When you test membership repeatedly, build a set first.

## Choosing a collection

The choice of collection shapes the code that follows. A list where order matters, such as the payout rota, is an array. A record with known fields, such as a member, is an object. A lookup whose keys come from data is a `Map`. A collection where the only question is "is it in there" is a `Set`.

| Need | Collection | Typical operations |
|---|---|---|
| An ordered list | Array | `map`, `filter`, `toSorted`, `at` |
| A record with fixed fields | Object | property access, destructuring |
| A lookup by arbitrary key | Map | `get`, `set`, `has`, `size` |
| Unique values and membership | Set | `add`, `has`, `union`, `difference` |

Size changes the choice. Searching an array with `find` or `includes` examines elements one by one, so doing it inside another loop grows with the product of the two sizes. With twelve members this is instant. A cooperative with 50,000 members and 600,000 payments would compare billions of pairs. Building an index once, a `Map` from member to their payments, turns each later question into a single step:

```javascript
const payments = [
  { member: 'Ngozi', amount: 25_000 },
  { member: 'Tabi', amount: 10_000 },
  { member: 'Ngozi', amount: 25_000 },
];

const byMember = new Map();
for (const payment of payments) {
  const list = byMember.get(payment.member) ?? [];
  list.push(payment);
  byMember.set(payment.member, list);
}

console.log(byMember.get('Ngozi').length, byMember.get('Fon') ?? 'no payments');
```

```text
2 no payments
```

This is the same idea as an index in a book or in a database: a little extra memory and preparation buy fast answers.

## A worked report

Mirabel wants a monthly statement: each member who has paid anything, how much, and whether it covers the contribution, listed by name. Every part of the chapter appears in a few lines:

```javascript
const contribution = 25_000;
const payments = [
  { member: 'Tabi', month: '2026-03', amount: 10_000 },
  { member: 'Ngozi', month: '2026-03', amount: 25_000 },
  { member: 'Tabi', month: '2026-03', amount: 15_000 },
  { member: 'Abena', month: '2026-02', amount: 25_000 },
];

const statement = Object.entries(Object.groupBy(
  payments.filter((p) => p.month === '2026-03'),
  (p) => p.member,
))
  .map(([member, list]) => ({ member, total: list.reduce((sum, p) => sum + p.amount, 0) }))
  .toSorted((a, b) => a.member.localeCompare(b.member))
  .map(({ member, total }) => `${member}: ${total} ${total >= contribution ? 'complete' : 'short'}`);

console.log(statement);
```

```text
[ 'Ngozi: 25000 complete', 'Tabi: 25000 complete' ]
```

Filter to the month, group by member, total each group, sort by name and format. Each step can be checked alone by printing its result. Notice what the statement does not show: members who paid nothing do not appear at all, because they have no payments to group. To list them as owing, start from the list of members and look up each one's total, an important difference that exercise 1 asks you to handle.

## Iteration and generators

Arrays, strings, maps and sets all work with `for...of` and spread because they are **iterable**: each can hand out its values one at a time through a standard method. Your own objects can join them. A **generator** is the easiest way to write one. It is a function marked with `*`, and each `yield` hands out a value and pauses until the next is requested:

```javascript
function* months(year, month) {
  while (true) {
    yield `${year}-${String(month).padStart(2, '0')}`;
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }
}

let shown = 0;
for (const label of months(2026, 11)) {
  console.log(label);
  if (++shown === 3) break;
}
```

```text
2026-11
2026-12
2027-01
```

The loop inside the generator never ends, yet the program does, because values are produced only when asked for. This is called **lazy** evaluation. Since 2025 the standard also gives iterators their own `map`, `filter` and `take`, which work lazily:

```javascript
function* naturals() {
  for (let n = 1; ; n += 1) yield n;
}

const firstRound = naturals()
  .map((n) => n * 25_000)
  .filter((amount) => amount % 100_000 === 0)
  .take(3)
  .toArray();
console.log(firstRound);
```

```text
[ 100000, 200000, 300000 ]
```

A class becomes iterable by defining a generator under the special name `Symbol.iterator`, after which it works everywhere arrays do:

```javascript
class Rota {
  #names;
  constructor(names) {
    this.#names = names;
  }
  *[Symbol.iterator]() {
    yield* this.#names;
  }
}

console.log([...new Rota(['Ngozi', 'Tabi'])]);
```

```text
[ 'Ngozi', 'Tabi' ]
```

## Exercises

1. Given a list of payments with member, amount and month, write functions that return the total per month, the members who have not paid this month and the three largest single payments, none of which changes the list.
2. Explain the output of `['10', '9', '1'].sort()` and then sort it numerically without converting the array first.
3. Use sets to find members who paid in every one of the last three months.
4. Write a generator that produces the payout recipient for each month indefinitely from a list of members, and print the first fifteen for a group of four.
5. Sort a list of records by town and then by name in two ways, one with a single comparator and one with two sorts, and check that they agree.

## Summary

Arrays are ordered lists with methods for searching, transforming and summarising them. Prefer the copying methods, supply an initial value to `reduce`, and give `sort` a comparator, using `localeCompare` for names. Sorting has been stable since 2019. Use a `Map` for lookups with keys from data and a `Set` for membership and set operations. Iterables let values be consumed one at a time, and generators and iterator helpers produce them only when needed.
