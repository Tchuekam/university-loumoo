---
title: JavaScript, Engines and the Web
summary: Where JavaScript came from, how it changes, what runs it, and how to write, run and read your first programs.
practice: 75
objectives:
  - Explain the difference between the ECMAScript language, an engine and a host such as a browser or Node.js.
  - Describe how new features reach the language and why old behaviour is almost never removed.
  - Run JavaScript from a file and interactively, and declare values with const and let.
  - Read an error message and tell a syntax error from an error raised while the program runs.
terms:
  - term: ECMAScript
    definition: The standard, published by Ecma International as ECMA-262, that defines the JavaScript language.
  - term: Engine
    definition: The program that reads JavaScript and carries it out, such as V8, SpiderMonkey or JavaScriptCore.
  - term: Host
    definition: The surrounding program that runs an engine and gives it abilities such as reading files or changing a web page.
  - term: Runtime
    definition: An engine together with a host, such as a web browser or Node.js.
  - term: TC39
    definition: The committee of Ecma International that decides how the language changes.
  - term: Temporal dead zone
    definition: The stretch of a block before a let or const declaration, where using the name raises an error.
  - term: Automatic semicolon insertion
    definition: The rules by which the language supplies semicolons that the source leaves out.
sources:
  - hopl-js
  - ecma-262
  - tc39-process
  - smooshgate
  - es2026-news
  - mdn-guide
  - eloquent-js
quiz:
  - q: What is the relationship between JavaScript and ECMAScript?
    options:
      - ECMAScript is a newer language that replaced JavaScript.
      - ECMAScript is the standard that defines the language people call JavaScript.
      - ECMAScript is the engine inside the Chrome browser.
      - ECMAScript is a library for building web pages.
    answer: 1
    why: The language is specified in ECMA-262. JavaScript is the common name for implementations of it.
  - q: A script calls a function to read a file from disk. Where does that ability come from?
    options:
      - The host, such as Node.js, not the language itself.
      - The ECMAScript standard.
      - The declaration keyword used for the variable.
      - The text editor.
    answer: 0
    why: The language defines values, objects and control flow. Files, networks and screens are added by whatever runs the engine.
  - q: Why was the proposed array method flatten renamed flat?
    options:
      - The committee preferred shorter names.
      - The name was trademarked.
      - Shipping it broke websites that relied on an older library's own method of that name.
      - It did not work in Node.js.
    answer: 2
    why: A widely used library had added its own flatten, and a new built-in of that name broke pages that depended on it.
  - q: What does `const` guarantee?
    options:
      - The value can never change in any way.
      - The variable is visible everywhere in the program.
      - The value is stored permanently on disk.
      - The name cannot be assigned a different value.
    answer: 3
    why: The binding is fixed. An object held by a const can still have its properties changed.
  - q: What happens when a let variable is read on the line before its declaration in the same block?
    options:
      - It reads as undefined.
      - An error is raised because the name is in its temporal dead zone.
      - The declaration is skipped.
      - The value zero is used.
    answer: 1
    why: let and const names exist from the start of the block but cannot be used until the declaration has run.
  - q: A function writes return on one line and an object on the next. What does it return?
    options:
      - The object.
      - A syntax error stops the program.
      - undefined, because a semicolon is inserted after return.
      - null.
    answer: 2
    why: A line break directly after return ends the statement, so the object below is never returned.
  - q: A file has a missing closing bracket near its end. What happens when you run it?
    options:
      - The lines before the mistake run, then the program stops.
      - The engine adds the bracket and continues.
      - Only the line with the mistake is skipped.
      - Nothing in the file runs, because it cannot be parsed.
    answer: 3
    why: The whole file is parsed before any of it runs, so a syntax error anywhere prevents all of it from running.
---

Almost every page you open in a browser runs programs written in JavaScript. They check what you type into a form, load new messages without reloading the page, draw maps and play video. The same language also runs on servers, in command-line tools and inside desktop and phone applications. This course teaches the language from the beginning, then the parts of the web it usually works with, and then TypeScript, which adds a system of types that catches many mistakes before a program runs.

A single example runs through the chapters. In Cameroon and much of Africa, groups of neighbours, colleagues or traders save together in a rotating savings group, often called a njangi or a tontine: every member pays a fixed contribution each month, and one member receives the whole pot, until everyone has had a turn. An invented treasurer, Mirabel, keeps the records of a group of twelve in a paper notebook. She wants a small web application that shows who has paid, who is due to receive the pot and how much is in hand. By the end of the course you will be able to build it, and to build it so that a mistake in the code is unlikely to cost anyone money.

## A language made in a hurry

JavaScript was designed and first implemented in May 1995 by Brendan Eich at Netscape, whose browser was then the most widely used. The first prototype took about ten days. Netscape wanted a small language that people who were not professional programmers could put directly inside web pages, alongside the larger Java language that it was also promoting. The language was briefly called Mocha and then LiveScript before being renamed JavaScript, a name chosen for marketing reasons that has confused people ever since. JavaScript is not a version of Java, and the two have little in common beyond some of their punctuation.

Microsoft soon shipped its own implementation in Internet Explorer, and the two behaved differently in ways that made life hard for anyone writing pages. Netscape asked Ecma International, a standards body, to publish a single specification. The first edition of ECMA-262, which defines the language under the name **ECMAScript**, appeared in 1997. A large redesign intended as the fourth edition was abandoned after years of disagreement. The fifth edition came out in 2009, and in 2015 a sixth edition, usually called ES2015 or ES6, added much of what modern code looks like: classes, modules, promises, `let` and `const`. Since then a new edition has been published every June. The 2026 edition, the seventeenth, was approved on 30 June 2026.

Allen Wirfs-Brock, who edited the standard, and Eich later wrote a long history of these decades. It is worth reading for one reason above the gossip: many of the language's strangest corners are not mistakes anyone would make twice, but choices made quickly, then preserved because pages already depended on them.

```diagram
type: timeline
caption: Turning points in the history of JavaScript.
events:
  - { time: "1995", label: "First implementation", detail: "Written at Netscape for its browser" }
  - { time: "1997", label: "ECMAScript 1", detail: "The first standard" }
  - { time: "2009", label: "ES5", detail: "Strict mode and better support for data" }
  - { time: "2015", label: "ES2015", detail: "Classes, modules, promises, let and const" }
  - { time: "Since 2016", label: "Yearly editions", detail: "Smaller additions each June" }
```

## How the language changes

The language is maintained by **TC39**, a committee of Ecma whose members include browser makers, other companies and invited experts. A proposed feature moves through numbered stages, and each stage records a higher level of agreement and maturity.

| Stage | Meaning |
|---|---|
| 0 | An idea someone has written down |
| 1 | The committee agrees the problem is worth solving |
| 2 | A preferred design has been chosen, with draft text |
| 2.7 | The design is approved; tests and trial implementations follow |
| 3 | Engines are expected to implement it |
| 4 | Finished: it ships in engines, has tests and joins the next edition |

This process has one rule that shapes everything else, often summed up as **do not break the web**. A page written in 2005 that nobody maintains must still work in a browser released this year. The committee therefore adds new features far more readily than it changes or removes old ones. The result is a language in which there are often two or three ways to do something: an old one with surprising edges and a newer one designed to avoid them. This course teaches the newer ways and explains the old ones well enough that you can read them.

> [!CASE] The method that could not be called flatten
> A proposal to add a method that flattens nested arrays was well advanced, and the natural name for it was `flatten`. When an early version of Firefox shipped it in 2018, at least one popular website stopped working. A widely used older library called MooTools had added its own, different `flatten` method to arrays, and because the built-in one was not listed among an array's properties in the same way, part of the library's copying mechanism silently lost it. Pages that relied on the copied method broke.
>
> The proposal's author joked that the method could be renamed `smoosh`; some readers took this seriously, and a public argument followed that became known as SmooshGate. In May 2018 the committee settled on the name `flat`, which shipped with its companion `flatMap`. The episode shows the rule in practice: when a new feature collides with old code on real websites, it is the new feature that moves.

## Engines and hosts

The text of a program does nothing by itself. A program called an **engine** reads it and carries it out. The best known engines are V8, used by Chrome, Edge and Node.js; SpiderMonkey, used by Firefox; and JavaScriptCore, used by Safari and by the Bun runtime. Each implements the same standard, and differences between them are now small compared with the early years.

The standard defines only the language: numbers, strings, objects, functions, how control moves and a library of general tools such as arrays, maps and promises. It says nothing about web pages, files or networks. Those come from the **host**, the program that contains the engine. A browser provides objects that represent the page, events such as clicks and a function for making web requests. **Node.js**, released in 2009, puts the V8 engine in a host that can read files, open network connections and serve web pages to others. An engine together with a host is called a **runtime**.

```diagram
type: layers
caption: A JavaScript program relies on the language and on whatever the host adds.
layers:
  - { label: "Your program", detail: "The njangi application" }
  - { label: "Host features", detail: "Browser: page, events, storage. Node: files, servers" }
  - { label: "The language", detail: "ECMAScript, carried out by an engine" }
  - { label: "Operating system", detail: "Manages memory, files, screen and network" }
```

The distinction matters when you read examples. `console.log`, which prints a line, is provided by both browsers and Node although it is not part of the language standard. `document`, which represents a web page, exists only in browsers. Reading a file with `node:fs` works only in Node and other server runtimes. When a program fails with a message that some name is not defined, the first question to ask is whether that name belongs to the language or to a particular host.

## From text to running program

An engine does not read a file one line at a time and run each as it goes. It first **parses** the whole file, turning the text into a structured representation and checking that it follows the grammar of the language. Only then does it run. Modern engines start by interpreting a compact form of the program and watch which parts run often. Those parts are compiled into machine code while the program runs, which is called **just-in-time compilation**, and recompiled if the assumptions made about them turn out to be wrong.

```diagram
type: flow
caption: What an engine does with a file. Nothing runs unless the whole file parses.
steps:
  - { label: "Source text", detail: "The file you wrote" }
  - { label: "Parse", detail: "Check the grammar and build a structure" }
  - { label: "Interpret", detail: "Start running a compact form" }
  - { label: "Compile hot code", detail: "Turn frequently used parts into machine code" }
```

Two consequences follow. A mistake of grammar, such as a missing bracket, stops the whole file from running, even if the mistake is on the last line. A mistake that is only discovered while running, such as using a name that does not exist, stops the program at that moment, after everything before it has already happened. In a payment program the second kind is the more dangerous.

## Running your first programs

You need two things: a text editor and a runtime. For most of this course the runtime is Node.js, because it runs a file with one command and prints results in the terminal. Install the current long-term support release from the Node website; the examples also run on version 22.18 or later, which you will need for the TypeScript chapters. Every browser also has a console, usually opened with the F12 key or from its developer tools menu, where you can type JavaScript and see the result at once.

Save this as `njangi.js`:

```javascript
const group = 'Ntarinkon Njangi';
const members = 12;
const contribution = 25_000;

console.log(`${group}: ${members} members`);
console.log('Monthly pot:', members * contribution, 'francs');
```

Then run `node njangi.js` in a terminal opened in the same folder:

```text
Ntarinkon Njangi: 12 members
Monthly pot: 300000 francs
```

A few things in this short program recur everywhere. Text is written between quotation marks and is called a **string**. A string between backticks may contain `${...}`, and the expression inside is evaluated and placed into the text. Underscores inside a number, as in `25_000`, are ignored by the engine and help a reader count the digits. `console.log` accepts several values and prints them separated by spaces.

Typing `node` with no file name starts an interactive session, sometimes called a REPL, which reads one line, evaluates it and prints the value. It is the quickest way to check how something behaves.

## Naming values

A program keeps values under names. Modern JavaScript declares names with `const` or `let`. Use `const` unless the name must later be given a different value; a reader who sees `const` knows the name will keep referring to the same thing.

```javascript
const contribution = 25_000;
let collected = 0;

collected = collected + contribution;
collected += contribution;
console.log(collected);
```

```text
50000
```

Assigning a new value to a `const` name is an error raised while the program runs:

```javascript
const pot = 300_000;
pot = 0;
```

```text
TypeError: Assignment to constant variable.
```

What `const` fixes is the link between the name and the value, not the value's contents. If the value is an object, its properties can still change:

```javascript
const member = { name: 'Ngozi', paid: false };
member.paid = true;
console.log(member);
```

```text
{ name: 'Ngozi', paid: true }
```

A name declared with `let` or `const` belongs to the **block** in which it is written, the part between the nearest pair of braces. It cannot be used before its declaration, even though the engine already knows it exists. The stretch of code from the start of the block to the declaration is called the **temporal dead zone**:

```javascript
console.log(rounds);
let rounds = 12;
```

```text
ReferenceError: Cannot access 'rounds' before initialization
```

Older code declares variables with `var`. A `var` belongs to the whole surrounding function rather than to the block, may be declared twice and, when read before its assignment, gives the value `undefined` instead of an error. Each of these has caused real bugs. You will meet `var` in older code and tutorials; you have no reason to write it.

| Keyword | Belongs to | Can be reassigned | Read before declaration |
|---|---|---|---|
| `const` | The nearest block | No | Raises an error |
| `let` | The nearest block | Yes | Raises an error |
| `var` | The whole function | Yes | Gives `undefined` |

## Expressions, statements and semicolons

An **expression** produces a value: `members * contribution`, `'Ngozi'` and `collected >= 300_000` are all expressions. A **statement** does something: a declaration, a loop, a condition. Statements usually end with a semicolon. The language will supply a semicolon where one is missing, by rules called **automatic semicolon insertion**. The rules mostly do what you expect and occasionally do not. The best-known surprise is a line break directly after `return`:

```javascript
function receipt(amount) {
  return
  { amount };
}

console.log(receipt(25_000));
```

```text
undefined
```

A semicolon is inserted straight after `return`, so the function returns nothing, and the braces below are read as an ordinary block that does nothing. Keep the value on the same line as `return`, or open a bracket on that line. Many teams write semicolons explicitly and let an automatic formatter enforce the style, which removes the question entirely.

Comments, which the engine ignores, start with `//` for the rest of a line or are enclosed in `/* */`. Write them to explain why the code does something, since the code itself already says what it does.

## Modules and strict mode

Larger programs are split into files called **modules**, which share values with `export` and `import` and are covered in chapter 9. Code in a module runs in **strict mode**, a setting introduced in 2009 that turns several silent mistakes into errors: assigning to a name that was never declared, for example, fails instead of creating a global variable by accident. The examples in this course run as modules. Files ending in `.mjs` are always modules, and a `package.json` file containing `"type": "module"` makes ordinary `.js` files modules too.

## Reading errors

Errors are the engine's main way of telling you what went wrong, and each message names a type. A **SyntaxError** means the text does not follow the grammar, so nothing ran. A **ReferenceError** means a name could not be found or used. A **TypeError** means a value was used in a way its type does not allow, such as calling something that is not a function.

```javascript
const members = 12;
members();
```

```text
TypeError: members is not a function
```

Under the message, a runtime prints a **stack trace**: the file and line where the error happened and the chain of function calls that led there. Read the message first, then the topmost line of the trace that names one of your own files. Resist the habit of changing code at random until the message disappears. Ask what value the program actually had at that point, print it with `console.log` if you do not know, and then decide what is wrong.

## Where TypeScript comes in

Some mistakes are visible without running anything. If `contribution` is a number, then `contribution.toUpperCase()` can never work. **TypeScript**, developed by Microsoft and first released in 2012, is JavaScript with type annotations added. A checker reads the program, works out what type each value has and reports uses that cannot be right. The types are then removed and ordinary JavaScript runs.

```typescript
const contribution = 25_000;
contribution.toUpperCase();
```

```text
error TS2339: Property 'toUpperCase' does not exist on type '25000'.
```

The message names the type as `25000` because a `const` that holds that number can never hold anything else. TypeScript is not a different language to be learned instead of JavaScript: every behaviour you learn in the first eleven chapters is exactly the behaviour of a TypeScript program when it runs. That is why this course teaches JavaScript first.

## Exercises

1. Write `njangi.js` from this chapter and change it to print the pot for a group of fifteen members who each pay 10,000 francs a month, and the total each member receives over a full cycle.
2. In the Node interactive session, evaluate `0.1 + 0.2`, `7 / 2`, `7 % 2` and `2 ** 10`. Write down what you expected before pressing Enter, and note any surprise for the next chapter.
3. Type the `const` object example, then try to assign a whole new object to `member`. Read the error and explain in one sentence why changing `member.paid` was allowed but this is not.
4. Introduce three mistakes into your file, one at a time: delete a closing bracket, misspell `console`, and call a number as a function. For each, record the error type and whether any output appeared before it.
5. Find out from the documentation of your browser's console how to run the njangi program there. Then try `document.title` in the browser console and in Node, and explain the difference in behaviour.

## Summary

JavaScript was written at Netscape in 1995 and standardised as ECMAScript, which is now revised every year by the TC39 committee. Because old pages must keep working, the language grows by adding features rather than removing them, as the renaming of `flatten` to `flat` showed. An engine carries out the language; a host such as a browser or Node.js adds files, networks and pages. A file is parsed in full before it runs, so grammar errors stop everything, while other errors stop the program where they occur. Declare names with `const`, or `let` when they must change. Watch for the automatic semicolon after a bare `return`, read error messages for their type and location, and expect TypeScript to catch some mistakes before the program ever runs.
