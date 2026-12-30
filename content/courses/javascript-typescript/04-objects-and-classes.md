---
title: Objects, Prototypes and Classes
summary: How JavaScript groups data with behaviour, why copying is subtler than it looks, and how inheritance really works underneath classes.
practice: 90
objectives:
  - Create objects, read their properties safely and take them apart with destructuring.
  - Distinguish copying a reference from copying an object, and choose a shallow or a deep copy.
  - Predict the value of this and keep it from being lost.
  - Explain the prototype chain, write classes with private state and prefer composition where it is simpler.
  - Recognise prototype pollution and prevent it when handling data from outside.
terms:
  - term: Property
    definition: A named value belonging to an object. A property whose value is a function is often called a method.
  - term: Reference
    definition: The link by which a variable points to an object; assigning it copies the link, not the object.
  - term: Shallow copy
    definition: A new object whose properties hold the same values as the original's, so nested objects are still shared.
  - term: Prototype
    definition: An object that another object delegates to when a property is not found on itself.
  - term: Class
    definition: A syntax for describing objects that share methods, built on prototypes.
  - term: Private field
    definition: A property whose name starts with # and can be used only inside the class that declares it.
  - term: Prototype pollution
    definition: An attack that adds or changes properties on a shared prototype, so that they appear on unrelated objects.
sources:
  - mdn-guide
  - ecma-262
  - mdn-prototypes
  - snyk-lodash
  - nvd-10744
  - eloquent-js
quiz:
  - q: After `const b = a;` where a is an object, what is true?
    options:
      - b is an independent copy of a.
      - b and a refer to the same object.
      - b is frozen.
      - b contains only the property names.
    answer: 1
    why: Assignment copies the reference. A change made through either name is visible through both.
  - q: An object is copied with spread syntax. What happens to an array inside it?
    options:
      - It is copied too.
      - It is removed.
      - Both copies share the same array.
      - It becomes read-only.
    answer: 2
    why: Spread makes a shallow copy. Use structuredClone when nested data must also be copied.
  - q: A method is stored in a variable and then called on its own, in a module. What is this inside it?
    options:
      - The object it came from.
      - The global object.
      - The function itself.
      - undefined.
    answer: 3
    why: this is decided by how a function is called. A plain call has no object, and in strict mode this is undefined.
  - q: Where does JavaScript look for a property that an object does not have itself?
    options:
      - In the object's prototype, then that object's prototype, until null.
      - In every variable in the program.
      - In the class file on disk.
      - Nowhere; the result is an error.
    answer: 0
    why: This chain of delegation is how methods are shared, including those of classes.
  - q: What is a private field?
    options:
      - A property hidden from the debugger.
      - A property that only code inside the class can access.
      - A property that cannot be changed.
      - A property stored on the server.
    answer: 1
    why: Its name begins with # and using it outside the class is a syntax error.
  - q: What makes a recursive merge of untrusted JSON dangerous?
    options:
      - It is slow.
      - It loses numbers.
      - A key such as __proto__ can lead it to write onto Object.prototype.
      - JSON cannot contain objects.
    answer: 2
    why: The merge follows the prototype link and changes an object that every ordinary object shares.
  - q: What does Object.freeze protect?
    options:
      - The whole structure, however deeply nested.
      - Only functions.
      - Nothing in strict mode.
      - Only the object's own top-level properties.
    answer: 3
    why: Nested objects remain changeable unless they are frozen too.
---

Most of the data in a real program is structured: a member has a name, a phone number and a payment history; a group has members, rules and a calendar. In JavaScript the basic tool for structure is the **object**, a collection of named properties that can hold any value, including functions. Arrays, dates and functions are objects too, so what you learn here applies to them.

## Creating and reading objects

The simplest way to make an object is with a **literal** in braces. Read a property with a dot when its name is a valid identifier and known in advance, or with square brackets when it is not:

```javascript
const member = { name: 'Ngozi', paid: false, 'phone number': '+237 670 000 000' };
const field = 'paid';

console.log(member.name, member['phone number']);
console.log(member[field], member.address, 'address' in member);
console.log(Object.keys(member));
```

```text
Ngozi +237 670 000 000
false undefined false
[ 'name', 'paid', 'phone number' ]
```

Reading a property that does not exist gives `undefined`, not an error, which lets a misspelt name pass unnoticed. The `in` operator and `Object.hasOwn` ask whether a property exists at all. `Object.keys`, `Object.values` and `Object.entries` list an object's own properties, and they are the usual way to loop over one.

Two shorthands keep literals short. A variable can be used as a property of the same name, and a property name can be computed in square brackets:

```javascript
const name = 'Tabi';
const month = 'march';
const record = { name, [`${month}Paid`]: true };
console.log(record);
```

```text
{ name: 'Tabi', marchPaid: true }
```

## Walking and reshaping objects

`Object.entries` turns an object into a list of name and value pairs, and `Object.fromEntries` turns such a list back into an object. Together they let you transform one object into another without changing the original:

```javascript
const owed = { Ngozi: 25_000, Tabi: 0, Abena: 10_000 };

for (const [name, amount] of Object.entries(owed)) {
  if (amount > 0) console.log(`${name} owes ${amount}`);
}

const withFee = Object.fromEntries(
  Object.entries(owed).map(([name, amount]) => [name, amount > 0 ? amount + 500 : 0]),
);
console.log(withFee);
console.log(owed.Ngozi);
```

```text
Ngozi owes 25000
Abena owes 10000
{ Ngozi: 25500, Tabi: 0, Abena: 10500 }
25000
```

The `map` method, covered properly in the next chapter, builds a new list by applying a function to each element of another. The order of properties is predictable: names that look like array indexes come first in numeric order, then the rest in the order they were added. Code that depends on a particular order is usually better served by an array, whose order is its purpose.

## References and copies

A variable does not contain an object; it holds a **reference** to one. Assigning the variable, or passing it to a function, copies the reference. Two names then lead to the same object, and a change through one is seen through the other. Equality follows the same rule: `===` asks whether two references point to the very same object, not whether two objects look alike.

Making a copy therefore requires deciding how deep to go:

```javascript
const original = { name: 'Abena', history: [25_000] };
const alias = original;
const shallow = { ...original };
const deep = structuredClone(original);

original.name = 'Abena N.';
original.history.push(25_000);

console.log(alias.name, alias.history.length);
console.log(shallow.name, shallow.history.length);
console.log(deep.name, deep.history.length);
console.log(alias === original, shallow === original);
```

```text
Abena N. 2
Abena 2
Abena 1
true false
```

The **spread** syntax `{ ...original }` creates a new outer object, but the `history` array inside it is the same array, so the new payment appears in the shallow copy. `structuredClone` copies the whole structure.

| Technique | New outer object | Nested data copied | Limits |
|---|---|---|---|
| `b = a` | No | No | Same object under two names |
| `{ ...a }` or `[...a]` | Yes | No | Own properties only |
| `structuredClone(a)` | Yes | Yes | Cannot copy functions |
| `JSON.parse(JSON.stringify(a))` | Yes | Yes | Drops `undefined` and functions; dates become strings |

Much of the trouble in user interfaces comes from one part of a program changing an object that another part believed was its own. A simple discipline prevents most of it: functions that receive data should not alter it, but return new values.

## Destructuring

**Destructuring** takes values out of an object or array into names, and the rest operator gathers what is left:

```javascript
const member = { name: 'Fon', contact: { town: 'Bamenda' }, paid: true };
const { name, contact: { town }, ...other } = member;
console.log(name, town, other);

const [first, , third = 'nobody'] = ['Ngozi', 'Tabi'];
console.log(first, third);
```

```text
Fon Bamenda { paid: true }
Ngozi nobody
```

The pattern on the left mirrors the shape of the data on the right. Defaults apply when a value is `undefined`, and in arrays a gap between commas skips an element. Destructuring shortens code and documents which parts of a structure a function uses.

## Comparing objects

Because `===` compares references, two objects with identical contents are not equal. The language has no built-in comparison of contents, and a hand-written one must decide what to do about nesting, order and missing properties. For tests, Node's `assert` module provides a deep comparison, and in application code it is usually clearer to compare the particular properties that matter, such as an identifier:

```javascript
import assert from 'node:assert/strict';

const first = { name: 'Ngozi', history: [25_000] };
const second = { name: 'Ngozi', history: [25_000] };

console.log(first === second);
assert.deepStrictEqual(first, second);
console.log('same contents');
console.log(first.name === second.name);
```

```text
false
same contents
true
```

`assert.deepStrictEqual` throws an error if any value differs, so reaching the next line means the contents match. You will use it throughout chapter 7 to check results.

## Methods and this

A function stored as a property can refer to its object with the word `this`. The value of `this` is not fixed by where the function is written; it is decided **by how the function is called**. In `account.deposit(25_000)` it is `account`. Take the method out and call it by itself, and there is no object:

```javascript
const account = {
  balance: 0,
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  },
};

console.log(account.deposit(25_000));
const deposit = account.deposit;
console.log(deposit(25_000));
```

```text
25000
TypeError: Cannot read properties of undefined (reading 'balance')
```

This is exactly what happens when a method is passed as a callback, for example to a button's click handler. There are two usual remedies. The `bind` method creates a copy of the function with `this` fixed, and an arrow function, which has no `this` of its own, uses the one from the surrounding code:

```javascript
const account = {
  balance: 0,
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  },
};

const later = account.deposit.bind(account);
console.log(later(25_000));
console.log([10_000, 5_000].map((amount) => account.deposit(amount)));
```

```text
25000
[ 35000, 40000 ]
```

For the same reason, do not write object methods as arrows: an arrow's `this` is the one outside the object, not the object itself.

## Prototypes

Every object has a hidden link to another object, its **prototype**, or to `null`. When a property is not found on an object, the engine looks on the prototype, then on the prototype's prototype, and so on. This is why every array has `map` and `filter` although no array stores them: they live once on `Array.prototype`.

```javascript
const list = [1, 2, 3];
console.log(Object.getPrototypeOf(list) === Array.prototype);
console.log(Object.hasOwn(list, 'map'), 'map' in list);

const shared = {
  describe() {
    return `${this.name} pays ${this.amount}`;
  },
};
const ngozi = Object.create(shared);
ngozi.name = 'Ngozi';
ngozi.amount = 25_000;
console.log(ngozi.describe(), Object.keys(ngozi));
```

```text
true
false true
Ngozi pays 25000 [ 'name', 'amount' ]
```

`Object.create` makes an object with a chosen prototype. The `describe` method is found on `shared`, but runs with `this` set to `ngozi`.

```diagram
type: flow
caption: The search for a property walks the prototype chain until it succeeds or reaches null.
steps:
  - { label: "ngozi", detail: "Own properties: name, amount" }
  - { label: "shared", detail: "describe" }
  - { label: "Object.prototype", detail: "toString and other common methods" }
  - { label: "null", detail: "Not found: the result is undefined" }
```

## Classes

A **class** describes a kind of object: how to build one and which methods all of them share. It is a clearer way of writing what prototypes already do; the methods are placed on the class's `prototype` object.

```javascript
class Member {
  static #count = 0;
  #payments = [];

  constructor(name) {
    this.name = name;
    Member.#count += 1;
  }

  pay(amount) {
    if (!Number.isInteger(amount) || amount <= 0) {
      throw new RangeError('amount must be a positive whole number');
    }
    this.#payments.push(amount);
  }

  get total() {
    return this.#payments.reduce((sum, amount) => sum + amount, 0);
  }

  static get count() {
    return Member.#count;
  }
}

const tabi = new Member('Tabi');
tabi.pay(25_000);
tabi.pay(10_000);
console.log(tabi.name, tabi.total, Member.count);
console.log(Object.keys(tabi), tabi.payments);
```

```text
Tabi 35000 1
[ 'name' ] undefined
```

Several features appear here. The `constructor` runs when an object is created with `new`. Names beginning with `#` are **private**: they exist only inside the class, so outside code cannot append a payment that skips the check in `pay`. A `get` method is read like a property, so `tabi.total` computes the sum each time and can never fall out of step with the payments. `static` members belong to the class itself rather than to each object. The `reduce` method, which adds up the list, is explained in the next chapter.

## Inheritance and composition

A class can **extend** another, inheriting its methods and adding or replacing some. The subclass calls the parent's constructor with `super` before using `this`:

```javascript
class Account {
  constructor(owner) {
    this.owner = owner;
    this.balance = 0;
  }
  deposit(amount) {
    this.balance += amount;
  }
  toString() {
    return `${this.owner}: ${this.balance}`;
  }
}

class GoalAccount extends Account {
  constructor(owner, goal) {
    super(owner);
    this.goal = goal;
  }
  toString() {
    return `${super.toString()} of ${this.goal}`;
  }
}

const savings = new GoalAccount('Abena', 100_000);
savings.deposit(40_000);
console.log(String(savings), savings instanceof Account);
```

```text
Abena: 40000 of 100000 true
```

Inheritance ties a subclass closely to its parent's details, and hierarchies several levels deep become hard to change. An alternative is **composition**: build an object from smaller parts, each responsible for one thing.

```javascript
const balancePart = (state) => ({
  add: (amount) => {
    state.balance += amount;
  },
  balance: () => state.balance,
});
const historyPart = (state) => ({
  record: (entry) => state.history.push(entry),
  history: () => [...state.history],
});

function createFund() {
  const state = { balance: 0, history: [] };
  return { ...balancePart(state), ...historyPart(state) };
}

const fund = createFund();
fund.add(25_000);
fund.record('March: Ngozi');
console.log(fund.balance(), fund.history());
```

```text
25000 [ 'March: Ngozi' ]
```

Neither approach is always right. Use a class when you have many objects of one clear kind; compose when you are mixing capabilities.

## Keeping objects valid

An object is easiest to trust if it cannot exist in an impossible state. A constructor or factory function can refuse bad input, and private fields can ensure that every change passes through a method that checks it. The same idea applies to plain objects: create them in one place that validates, rather than assembling them by hand all over the program.

```javascript
function createMember({ name, phone, monthly }) {
  if (typeof name !== 'string' || name.trim() === '') {
    throw new TypeError('a member needs a name');
  }
  if (!Number.isInteger(monthly) || monthly <= 0) {
    throw new RangeError('monthly contribution must be a positive whole number');
  }
  return Object.freeze({ name: name.trim(), phone: phone ?? null, monthly });
}

console.log(createMember({ name: ' Ngozi ', monthly: 25_000 }));
createMember({ name: 'Tabi', monthly: -1 });
```

```text
{ name: 'Ngozi', phone: null, monthly: 25000 }
RangeError: monthly contribution must be a positive whole number
```

After this function returns, every other part of the program can assume a member has a name and a sensible contribution, and need not check again. The object is frozen, so changes are made by creating a new member, `{ ...member, monthly: 30_000 }`, preferably through the same validating function.

## Modelling the njangi

Before writing classes, sketch the things the program is about and what each knows. A group has a name, rules and members. A member has a name and a phone number. A payment records who paid, how much, for which month and when. It is tempting to store a running total on each member, but a total that can be computed from payments should be computed, or the two will one day disagree.

```diagram
type: tree
caption: One way to model the group. Totals are computed from payments rather than stored.
root:
  label: Group
  detail: name, rules
  children:
    - label: Members
      detail: "name, phone"
    - label: Payments
      detail: "member id, amount, month, date received"
    - label: Calendar
      detail: "order in which members receive the pot"
```

Payments refer to members by an identifier rather than by holding the member object itself. Names can change and two members may share one, and data that will be saved as text or sent to a server cannot contain references. With this shape, "how much has Tabi paid this year" is a filter and a sum over payments, and correcting a mistake means fixing one record instead of several totals.

## Protecting data

`Object.freeze` makes an object's own properties read-only. It is shallow, so nested objects remain open to change:

```javascript
const rules = Object.freeze({ contribution: 25_000, fees: { late: 500 } });
rules.fees.late = 1_000;
console.log(rules.fees.late);
rules.contribution = 30_000;
```

```text
1000
TypeError: Cannot assign to read only property 'contribution' of object '#<Object>'
```

The shared nature of prototypes also creates a security problem. A function that copies properties from one object into another, recursively, can be led to write onto `Object.prototype` if the source contains a key named `__proto__`:

```javascript
function merge(target, source) {
  for (const key in source) {
    if (typeof source[key] === 'object' && source[key] !== null) {
      target[key] ??= {};
      merge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

merge({}, JSON.parse('{"__proto__": {"isTreasurer": true}}'));
const visitor = {};
console.log(visitor.isTreasurer, Object.hasOwn(visitor, 'isTreasurer'));
```

```text
true false
```

An empty object now claims to be the treasurer, because every ordinary object inherits from the one that was changed. This is **prototype pollution**.

> [!CASE] Prototype pollution in lodash
> lodash is one of the most widely used JavaScript libraries, depended on directly or indirectly by a very large number of projects. In July 2019 the security company Snyk disclosed that its `defaultsDeep` function could be tricked, with a crafted object using a `constructor` key, into adding or changing properties of `Object.prototype`. The issue was recorded as CVE-2019-10744 and fixed in version 4.17.12.
>
> The attack needs no flaw in the engine. It uses the language's own delegation against a program that trusted the names of keys in outside data. A single careless helper function, copied into thousands of projects, put all of them at risk until they updated.

The defence is to decide which keys you accept instead of copying whatever arrives:

```javascript
const allowed = ['contribution', 'lateFee', 'language'];

function readSettings(input) {
  const settings = {};
  for (const key of allowed) {
    if (Object.hasOwn(input, key)) settings[key] = input[key];
  }
  return settings;
}

console.log(readSettings(JSON.parse('{"lateFee": 500, "__proto__": {"isTreasurer": true}}')));
console.log({}.isTreasurer);
```

```text
{ lateFee: 500 }
undefined
```

Where keys really are arbitrary, such as a lookup table of names entered by users, use a `Map`, covered next, which does not involve prototypes at all. Keep libraries up to date, because merge and clone helpers have been a recurring source of this flaw.

## Classes or plain objects

Both styles work, and large codebases usually contain both. Data that is saved, sent over a network or shown on screen is simplest as plain objects: they survive conversion to JSON and back unchanged, can be copied with spread and are easy to compare in tests. A class instance turned into JSON loses its methods and its private fields, so it has to be rebuilt after loading.

Classes earn their place when an object must protect a rule across many operations, as an account protects its balance, or when several kinds of object must be used in the same way by code that does not care which it has. A useful question is what would go wrong if another part of the program changed a property directly. If the answer is "nothing", a plain object and a few pure functions are enough. If the answer is "the books would no longer balance", keep the property private and offer methods that keep the rule true. Either way, decide in one place how objects of that kind are made, so that there is only one place to change when the rule changes.

The same advice applies to the njangi. Members and payments are records that will be stored and sent, so plain objects suit them. The group's ledger, which must never accept a payment from someone who is not a member or record the same month twice, is a good candidate for a class.

## Exercises

1. Write a function `applyPayment(member, amount)` that returns a new member object with the payment added to its history, without changing the original. Show that the original is unchanged.
2. Build a `Group` class with a private list of members, a method to add one, a getter for the monthly pot and a method that returns a copy of the list. Show that changing the returned list does not change the group.
3. Explain, using the rule for `this`, why `setTimeout(account.deposit, 100, 25_000)` would fail, and fix it in two ways.
4. Draw the prototype chain of an object created from your `Group` class, naming which properties live where.
5. Write `safeAssign(target, source)` that copies only a list of permitted keys, and write a test that shows a `__proto__` key has no effect.

## Summary

Objects are collections of named properties, and variables hold references to them, so copying must be deliberate: spread copies one level and `structuredClone` copies the whole structure. `this` depends on how a function is called, and `bind` or arrows keep it from being lost. Property lookup follows the prototype chain, which classes build on; private fields protect invariants, and composition is often simpler than inheritance. Because prototypes are shared, copying keys from untrusted data can pollute every object, so accept only the keys you expect.
