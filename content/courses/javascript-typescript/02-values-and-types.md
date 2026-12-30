---
title: Values, Types and Conversion
summary: The kinds of value JavaScript has, how numbers and text really behave, and what happens when one type is used where another is expected.
practice: 75
objectives:
  - Name the primitive types, tell them apart from objects and test a value's type reliably.
  - Predict the behaviour of floating-point arithmetic and handle money and large identifiers safely.
  - Explain truthiness, the two equality operators and implicit conversion.
  - Choose between || and ?? when supplying a default, and reach into possibly missing data with ?. .
terms:
  - term: Primitive
    definition: A value that is not an object and cannot be changed, such as a number, a string or a boolean.
  - term: Floating point
    definition: A way of storing numbers with a fixed number of binary digits, which makes many decimal fractions inexact.
  - term: Safe integer
    definition: A whole number between minus and plus 2 to the 53rd power minus 1, which a JavaScript number stores exactly.
  - term: BigInt
    definition: A primitive type for whole numbers of any size, written with a trailing n.
  - term: Coercion
    definition: Automatic conversion of a value from one type to another when an operation requires it.
  - term: Truthy and falsy
    definition: Whether a value behaves as true or false where a condition is expected.
  - term: Nullish
    definition: Being null or undefined, the two values that stand for the absence of a value.
sources:
  - mdn-guide
  - ecma-262
  - mdn-equality
  - x-ids
  - snowflake-2010
  - eloquent-js
quiz:
  - q: What does `typeof null` return?
    options:
      - '"null"'
      - '"undefined"'
      - '"object"'
      - '"boolean"'
    answer: 2
    why: It is a mistake from the first implementation that cannot be fixed without breaking existing pages.
  - q: Why is `0.1 + 0.2 === 0.3` false?
    options:
      - Numbers are stored in binary, and none of the three decimals is held exactly.
      - The === operator does not work with decimals.
      - JavaScript rounds every result to one decimal place.
      - The addition is done on strings.
    answer: 0
    why: The sum of the two approximations differs from the approximation of 0.3 in the last binary digit.
  - q: A server sends an identifier of 9007199254740993 as a JSON number. What is the safest fix?
    options:
      - Round it with Math.round.
      - Multiply it by 1.0.
      - Store it in a var instead of a const.
      - Have the server send it as a string.
    answer: 3
    why: The number is beyond the safe range, so it is already inexact once parsed. A string keeps every digit.
  - q: Which of these values is truthy?
    options:
      - '""'
      - '"0"'
      - "0"
      - "NaN"
    answer: 1
    why: Any non-empty string is truthy, including the string containing the character zero.
  - q: What does `'25000' + 500` produce?
    options:
      - "25500"
      - '"25500"'
      - '"25000500"'
      - A TypeError
    answer: 2
    why: When either side of + is a string, the other is converted to a string and the two are joined.
  - q: A late fee is set to 0. Which expression keeps it rather than replacing it with 500?
    options:
      - "fee ?? 500"
      - "fee || 500"
      - "fee && 500"
      - "!fee || 500"
    answer: 0
    why: The ?? operator falls back only for null and undefined, while || also replaces 0 and the empty string.
  - q: What does `NaN === NaN` evaluate to?
    options:
      - "true"
      - "undefined"
      - An error
      - "false"
    answer: 3
    why: NaN is defined as unequal to everything, including itself. Use Number.isNaN to test for it.
---

Every value in a JavaScript program has a type, but a name does not: the same variable may hold a number now and a string later. The language is therefore called **dynamically typed**, and it will often convert a value from one type to another without being asked. Much of what people find strange about JavaScript comes from this chapter's territory, and almost all of it becomes predictable once the rules are known.

## Primitives and objects

There are seven **primitive** types: number, bigint, string, boolean, undefined, null and symbol. A primitive cannot be altered; an operation on one produces a new value. Everything else is an **object**: plain collections of named properties, arrays, functions, dates, maps and the rest. Objects can be changed, and two objects are equal only if they are the very same object. Chapter 4 treats objects in detail.

```diagram
type: tree
caption: The types of value. Everything that is not a primitive is an object.
root:
  label: Values
  children:
    - label: Primitives
      detail: Cannot be changed, compared by content
      children:
        - { label: "number, bigint" }
        - { label: "string, boolean" }
        - { label: "undefined, null" }
        - { label: "symbol" }
    - label: Objects
      detail: Can be changed, compared by identity
      children:
        - { label: "plain objects, arrays, functions, dates, maps" }
```

The `typeof` operator reports the type of a value as a string:

```javascript
console.log(typeof 25_000, typeof 'Ngozi', typeof false, typeof undefined);
console.log(typeof null, typeof {}, typeof [], typeof console.log);
```

```text
number string boolean undefined
object object object function
```

Two of these answers are traps. `typeof null` is `'object'`, an error in the first implementation that has been kept because changing it would break pages. Arrays are also reported as `'object'`; use `Array.isArray(value)` to recognise one. To check for `null`, compare with `null` directly.

A **symbol** is a unique value used mainly as a property name that cannot collide with any other. You will rarely create one yourself, though the language uses a few, such as `Symbol.iterator`, to let objects take part in loops.

## Numbers

JavaScript has one ordinary number type. Every number, whole or not, is a 64-bit **floating-point** value of the kind defined by the IEEE 754 standard, the same "double" used in many languages. It stores about fifteen to seventeen significant decimal digits, and it stores them in binary. Decimal fractions such as one tenth have no exact binary form, just as one third has no exact decimal form, so each is held as a very close approximation:

```javascript
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
```

```text
0.30000000000000004
false
true
```

When two calculated fractions must be compared, test whether their difference is very small, not whether they are identical.

Money calls for more care than comparison. The dependable approach is to work in whole numbers of the smallest unit: cents for a currency that has them. The CFA franc used in Cameroon has no smaller unit in everyday use, so amounts in francs are already whole numbers. Division is where fractions enter, and a program must decide what happens to the remainder:

```javascript
const pot = 100_000;
console.log(pot / 3);
console.log(Math.floor(pot / 3), pot % 3);
```

```text
33333.333333333336
33333 1
```

Splitting 100,000 francs three ways gives 33,333 francs each and one franc over. The code cannot decide who receives it; the group must, and the program should record that rule rather than leave a fraction to round silently in a report.

Numbers also include three special values. `Infinity` and `-Infinity` result from overflow or from dividing by zero. `NaN`, short for "not a number", results from an operation with no sensible numeric answer, such as converting the word `'twelve'` to a number. `NaN` spreads through calculations: any arithmetic involving it gives `NaN` again. It is also unequal to everything, including itself, so test for it with `Number.isNaN(value)`.

## Rounding and displaying numbers

The `Math` object gathers the usual functions. Four of them turn a fraction into a whole number, and they differ for negative values:

```javascript
console.log(Math.round(2.5), Math.round(-2.5), Math.trunc(-2.5), Math.floor(-2.5));
console.log((1234.5678).toFixed(2), typeof (1234.5678).toFixed(2));
console.log((1.005).toFixed(2));
```

```text
3 -2 -2 -3
1234.57 string
1.00
```

`Math.round` moves a half upwards, towards positive infinity, so -2.5 becomes -2. `Math.floor` always goes down and `Math.trunc` simply discards the fraction. The method `toFixed` is for display: it returns a string, not a number, and it rounds the value actually stored. The last line shows 1.005 rounding to 1.00, because the nearest double to 1.005 is very slightly below it. Where exact decimal rounding matters, as with interest or tax in a currency that has cents, work in whole numbers of the smallest unit or use a decimal arithmetic library.

## Large integers and BigInt

A double has 53 bits for its digits, so it can represent every whole number exactly only up to 2 to the 53rd power. The largest such **safe integer** is `Number.MAX_SAFE_INTEGER`, which is a little over nine thousand million million. Beyond it, neighbouring whole numbers share a representation:

```javascript
console.log(Number.MAX_SAFE_INTEGER);
console.log(9007199254740992 === 9007199254740993);
```

```text
9007199254740991
true
```

That sounds remote until a system hands you identifiers that large.

> [!CASE] Tweet identifiers that JavaScript could not hold
> In 2010 Twitter introduced a new system, called Snowflake, for generating the identifiers of tweets. The new identifiers packed a timestamp and other fields into 64 bits, and the company warned developers that they would soon pass 53 bits. A JavaScript program reading such an identifier from JSON would silently get a slightly different number, pointing to the wrong tweet or to none.
>
> Twitter's remedy was to send each identifier twice, as a number and as a string whose field name ended in `_str`, and to tell developers to use the string. The documentation of the service, now called X, still gives that advice. The lesson generalises: an identifier is a label, not a quantity, and labels belong in strings.

You can watch the damage happen, and avoid it:

```javascript
const reply = '{"id": 9007199254740993, "id_str": "9007199254740993"}';
const tweet = JSON.parse(reply);
console.log(tweet.id);
console.log(tweet.id_str);
console.log(BigInt(tweet.id_str) + 1n);
```

```text
9007199254740992
9007199254740993
9007199254740994n
```

The last line uses **BigInt**, a primitive type for whole numbers of any size. Write a BigInt with a trailing `n`, or convert with `BigInt(...)`. It is exact but has no fractions, and it cannot be mixed with ordinary numbers in arithmetic without saying which you mean:

```javascript
console.log(1n + 1);
```

```text
TypeError: Cannot mix BigInt and other types, use explicit conversions
```

## Strings

A string is a sequence of text, written with single quotes, double quotes or backticks. Backtick strings, called **template literals**, can contain expressions in `${...}` and may run over several lines. Strings cannot be changed in place. Methods such as `toUpperCase`, `trim`, `slice`, `replace` and `split` return new strings and leave the original alone, which is a common source of confusion:

```javascript
let name = 'ngozi';
name.toUpperCase();
console.log(name);
console.log(name.toUpperCase(), name[0].toUpperCase() + name.slice(1));
```

```text
ngozi
NGOZI Ngozi
```

The first call produced a new string that was thrown away. To keep a result, assign it to a name. The length of a string and the way it counts characters outside the most common alphabets are less obvious than they look, and chapter 6 returns to them.

Primitives seem to have methods, as `name.toUpperCase()` shows. The engine briefly wraps the primitive in an object to find the method, then discards the wrapper. The constructors `String`, `Number` and `Boolean` can also be called with `new`, which creates a real object that behaves unexpectedly:

```javascript
const text = 'njangi';
const boxed = new String('njangi');
console.log(text.length, text.toUpperCase());
console.log(typeof text, typeof boxed, boxed === text);
```

```text
6 NJANGI
string object false
```

Never use `new` with these three. Called without it, `String(value)`, `Number(value)` and `Boolean(value)` are the right way to convert a value.

## Truthiness

A condition in an `if` statement or loop does not require a boolean. Any value is accepted and treated as either **truthy** or **falsy**. There are only a few falsy values, and everything else is truthy:

```javascript
const values = [0, -0, 0n, '', null, undefined, NaN, false, '0', 'false', [], {}];
console.log(values.map(Boolean).join(' '));
```

```text
false false false false false false false false true true true true
```

The last four surprise people. The string `'0'`, the string `'false'`, an empty array and an empty object are all truthy. A form field that contains the text "0" is not empty, and an empty list of payments is not "nothing". Test the thing you mean: `payments.length === 0` says exactly what it checks.

## Equality and comparison

JavaScript has two equality operators. `===`, **strict equality**, is true only if both values have the same type and the same content. `==`, **loose equality**, first converts values of different types according to a long table of rules, some of which are hard to remember and not always consistent:

```javascript
console.log('5' == 5, '5' === 5);
console.log(null == undefined, null === undefined);
console.log('' == 0, '0' == 0, '' == '0');
console.log(NaN === NaN, Object.is(NaN, NaN));
```

```text
true false
true false
true true false
false true
```

The third line shows that loose equality is not even transitive: the empty string equals zero and `'0'` equals zero, but the empty string does not equal `'0'`. Use `===` and `!==`, and convert values explicitly when their types differ. The one idiom worth knowing is `value == null`, which is true for both `null` and `undefined` and nothing else. `Object.is` behaves like `===` except that it treats `NaN` as equal to itself and distinguishes `0` from `-0`.

The ordering operators `<` and `>` compare numbers numerically and strings character by character, so `'100' < '9'` is true. Convert numeric text to numbers before comparing it.

## Implicit and explicit conversion

When an operator receives a type it cannot use directly, the language performs **coercion**. The `+` operator is the most treacherous case, because it means both addition and joining strings. If either side is a string, the other is converted and the two are joined. Other arithmetic operators convert strings to numbers:

```javascript
const input = '25000';
console.log(input + 500);
console.log(input - 500);
console.log(Number(input) + 500);
console.log(Number(''), Number('12 francs'), Number.parseInt('12 francs', 10));
```

```text
25000500
24500
25500
0 NaN 12
```

Everything typed into a web form arrives as a string, so a payment program that adds a new contribution with `+` without converting it will record 25,000,500 francs instead of 25,500. Convert at the boundary where data enters, with `Number(...)` for a value that must be a number in full, and then check the result. Notice that `Number('')` is `0`, not `NaN`: an empty field must be rejected before conversion. `Number.parseInt` reads digits from the start of a string and ignores the rest, which is useful for something like `'12px'` and dangerous for a payment.

| Expression | Result | Reason |
|---|---|---|
| `'3' + 4` | `'34'` | A string joins |
| `'3' * 4` | `12` | Multiplication converts to number |
| `true + 1` | `2` | true converts to 1 |
| `null + 1` | `1` | null converts to 0 |
| `undefined + 1` | `NaN` | undefined converts to NaN |
| `[] + {}` | `'[object Object]'` | Both convert to strings |

## Validating what arrives

The safest place to deal with types is where data enters the program: a form field, a file, a reply from a server. Check it there, once, turn it into the type the rest of the program expects, and refuse anything else with a reason. The function below accepts a monthly contribution typed by a treasurer:

```javascript
function readContribution(text) {
  const trimmed = text.trim();
  if (trimmed === '') return { ok: false, reason: 'empty' };
  if (!/^\d+$/.test(trimmed)) return { ok: false, reason: 'digits only' };
  const amount = Number(trimmed);
  if (amount < 1 || amount > 1_000_000) return { ok: false, reason: 'out of range' };
  return { ok: true, amount };
}

for (const text of ['25000', ' 25000 ', '', 'abc', '25000.5', '-1', '1e5', '0']) {
  console.log(JSON.stringify(text), JSON.stringify(readContribution(text)));
}
```

```text
"25000" {"ok":true,"amount":25000}
" 25000 " {"ok":true,"amount":25000}
"" {"ok":false,"reason":"empty"}
"abc" {"ok":false,"reason":"digits only"}
"25000.5" {"ok":false,"reason":"digits only"}
"-1" {"ok":false,"reason":"digits only"}
"1e5" {"ok":false,"reason":"digits only"}
"0" {"ok":false,"reason":"out of range"}
```

The check `/^\d+$/` is a **regular expression**, a pattern for text, meaning "one or more digits and nothing else". It is stricter than `Number`, which also accepts forms such as `'1e5'` for a hundred thousand or `'0x10'` for sixteen, neither of which a treasurer means. The function never guesses: it returns either a number the program can rely on or an explanation the screen can show. Later chapters repeat this pattern for data from servers, and TypeScript can describe the two possible results so precisely that forgetting to check them becomes an error.

## Missing values

Two values stand for "nothing". `undefined` is what you get from a variable with no value, a missing property or a function that returns nothing. `null` is a value a programmer assigns to mean that something is deliberately empty. Together they are called **nullish**.

Two operators make missing data easier to handle. **Optional chaining**, written `?.`, stops and gives `undefined` if the thing on its left is nullish, instead of raising an error. **Nullish coalescing**, written `??`, supplies a fallback only when its left side is nullish. It differs from the older `||`, which replaces any falsy value:

```javascript
const settings = { lateFee: 0 };
console.log(settings.lateFee || 500);
console.log(settings.lateFee ?? 500);
console.log(settings.treasurer?.name);
console.log(settings.treasurer?.name ?? 'not set');
```

```text
500
0
undefined
not set
```

A group that has decided to charge no late fee has set the fee to zero. With `||` the program would charge 500 francs anyway. Use `??` whenever `0`, `''` or `false` is a legitimate value, which in practice is most of the time.

Optional chaining should be used where absence is expected, such as an optional treasurer. Sprinkling it everywhere hides real mistakes: if a member record must always have a name, let the program fail loudly when it does not.

## Exercises

1. Cameroonian mobile numbers have nine digits and begin with 6. Write a function that accepts a number typed with spaces, with or without the prefix `+237`, and returns it in the form `+2376XXXXXXXX`, or `null` with a reason. Test it with at least eight inputs, including empty and malformed ones.
2. Split a pot of 1,000,000 francs among seven members in whole francs. Print each share and the remainder, and state in one sentence a fair rule for who receives the extra francs.
3. Without running it, predict the output of `console.log(1 + '2' + 3, 1 + 2 + '3', '4' - '1', '4' + - '1')`. Then run it and explain every difference.
4. Write a test that shows why an identifier field must be a string, using a number above the safe range.
5. A record may contain `nickname: ''`, meaning the member prefers no nickname, or no `nickname` property at all. Write one expression that shows the nickname when the property is absent as the member's first name, but keeps the empty string when it was chosen.

## Summary

JavaScript has seven primitive types and objects, and its values carry types even though its variables do not. All ordinary numbers are floating point, so fractions are approximate and whole numbers are exact only up to 2 to the 53rd power; use whole units for money, strings or BigInt for large identifiers. Strings cannot be changed in place. Only a handful of values are falsy. Prefer `===`, convert explicitly at the boundary where data arrives, and use `??` and `?.` to handle missing values without discarding legitimate zeros and empty strings.
