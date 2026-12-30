---
title: Building a TypeScript Project
summary: Configuring the checker, running TypeScript directly, testing and automating the checks, and moving an existing JavaScript project across.
practice: 120
objectives:
  - Write and explain a tsconfig.json suited to running TypeScript with Node.
  - Organise files and imports so that code runs without a build step.
  - Test TypeScript code and run type checks and tests automatically on every change.
  - Plan a gradual migration of a JavaScript project to TypeScript.
terms:
  - term: tsconfig.json
    definition: The file that tells the TypeScript checker which files to check and with what rules.
  - term: Type stripping
    definition: Running TypeScript by removing its types, without converting any other syntax.
  - term: Erasable syntax
    definition: TypeScript features that can be removed without changing what the code does, such as annotations and interfaces.
  - term: Type-only import
    definition: An import of types alone, written with import type, which disappears when the code runs.
  - term: Continuous integration
    definition: Running checks and tests automatically on a server whenever code changes.
  - term: Declaration file
    definition: A .d.ts file that describes the types of code without containing the code itself.
sources:
  - ts-tsconfig
  - ts-6
  - ts-7
  - node-ts
  - node-test
  - gh-actions
quiz:
  - q: What does Node do with the types in a .ts file?
    options:
      - It removes them without checking them.
      - It converts them into run-time checks.
      - It checks them and refuses to run code with errors.
      - It requires a separate compiler to remove them first.
    answer: 0
    why: Run the checker separately, for example with tsc --noEmit.
  - q: Which of these cannot be used when Node strips types?
    options:
      - An interface.
      - A type annotation on a parameter.
      - An enum.
      - A generic function.
    answer: 2
    why: An enum creates code at run time, so it cannot simply be erased.
  - q: How should a module that only needs a type import it?
    options:
      - With import type.
      - With require.
      - With a dynamic import.
      - It cannot.
    answer: 0
    why: The import is then removed with the types, and nothing is loaded at run time.
  - q: A bundler builds a TypeScript project successfully. What does that show about type errors?
    options:
      - Nothing, because many bundlers remove types without checking them.
      - Only the tests can contain errors.
      - The bundler has fixed them.
      - There are none.
    answer: 0
    why: Run a type check as a separate step.
  - q: Why run checks in continuous integration as well as on your own computer?
    options:
      - It runs them on every change, from a clean copy, for everyone, without relying on memory.
      - The server is faster.
      - Local checks are not permitted.
      - It replaces the need for tests.
    answer: 0
    why: A clean environment also catches files that were never committed or dependencies not recorded.
  - q: What do allowJs and checkJs make possible during a migration?
    options:
      - Checking existing JavaScript files, using JSDoc comments for types, alongside TypeScript ones.
      - Converting all files to TypeScript automatically.
      - Running JavaScript without Node.
      - Turning off strict checking everywhere.
    answer: 0
    why: The project can gain checking file by file without a single large rewrite.
  - q: What did the TypeScript team do to make type checking much faster in version 7?
    options:
      - Required more powerful computers.
      - Removed most checks.
      - Rewrote the compiler in Go as native code.
      - Cached results in the browser.
    answer: 2
    why: The checks are intended to match version 6, run by a native, parallel program.
---

The previous two chapters used TypeScript one file at a time. A real project needs rules that apply to every file, a way to run and test the code and checks that happen without anyone remembering to run them. This chapter assembles those pieces for a Node application, and then looks at the common situation of moving an existing JavaScript project to TypeScript.

## Layout

A conventional layout keeps source, tests and configuration apart:

```diagram
type: tree
caption: A small TypeScript project for Node that runs its source files directly.
root:
  label: njangi/
  children:
    - label: package.json
      detail: scripts and dependencies
    - label: tsconfig.json
      detail: checking rules
    - label: src/
      detail: "domain, server, web"
    - label: test/
      detail: "*.test.ts"
```

`package.json` sets `"type": "module"`, lists `typescript` and `@types/node` as development dependencies and defines the scripts that everyone uses. Keeping the business rules in `src/domain`, apart from the server and the screens, makes them easy to type, test and reuse, as chapter 9 suggested.

## Configuring the checker

The options below suit a project whose TypeScript files are run directly by Node, following the recommendations in Node's own documentation:

```json
{
  "compilerOptions": {
    "strict": true,
    "target": "esnext",
    "module": "nodenext",
    "types": ["node"],
    "noEmit": true,
    "erasableSyntaxOnly": true,
    "verbatimModuleSyntax": true,
    "rewriteRelativeImportExtensions": true,
    "noUncheckedIndexedAccess": true
  },
  "include": ["src", "test"]
}
```

| Option | Value | Effect |
|---|---|---|
| `strict` | `true` | The thorough checks of chapter 12, on by default since TypeScript 6 |
| `target` | `"esnext"` | Assume a current runtime |
| `module` | `"nodenext"` | Follow Node's module rules |
| `types` | `["node"]` | Load only the listed global type packages; since version 6 none load by default |
| `noEmit` | `true` | Check only, because Node runs the source |
| `erasableSyntaxOnly` | `true` | Reject features Node cannot strip |
| `verbatimModuleSyntax` | `true` | Require `import type` for type-only imports |
| `rewriteRelativeImportExtensions` | `true` | Allow `.ts` in import paths, rewriting them if code is emitted |
| `noUncheckedIndexedAccess` | `true` | Treat elements found by index or key as possibly missing |

TypeScript 6, released in March 2026, changed several defaults, including turning strict checking on and loading no global types unless listed, and deprecated a number of old options that version 7 removed. Projects created earlier often need their configuration updated when they upgrade, so read the release notes rather than silencing errors.

## Running TypeScript directly

Node can run a `.ts` file by removing its types, a feature enabled by default since version 22.18. It does not check them and does not read `tsconfig.json`, so check separately. Two rules follow. First, imports name the actual file, including `.ts`, and imports of types are marked:

```typescript
// file: types.ts
export interface Payment {
  member: string;
  amount: number;
}
export const CONTRIBUTION = 25_000;
```

```typescript
import type { Payment } from './types.ts';
import { CONTRIBUTION } from './types.ts';

const payment: Payment = { member: 'Ngozi', amount: CONTRIBUTION };
console.log(payment);
```

```text
{ member: 'Ngozi', amount: 25000 }
```

Second, only **erasable** syntax is allowed. Features that need new code to be generated, such as `enum`, namespaces containing code and constructor parameter properties, are rejected:

```typescript
enum Method {
  Cash,
  MobileMoney,
}
console.log(Method.Cash);
```

```text
error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
```

Use a union of literal types, or the constant object pattern of chapter 13, instead. The option `erasableSyntaxOnly` makes the checker report these before Node does.

## What the checker does not see

Keeping to this design has one consequence worth stating plainly: the program that runs is not the program that was checked in any enforced way. Node will happily run a file full of type errors, because it only removes the types. The checker is a gate you must choose to close, in the editor while you write, with the `check` script before you commit and in continuous integration before code is merged. If any one of those is skipped, errors can reach users even though the project "uses TypeScript".

The same applies to types that describe other people's code. A declaration file says what a library does; if the library behaves differently, the checker will agree with the declaration and the program will fail at run time. Tests that exercise the real library catch what types cannot.

## Testing

The test runner from chapter 7 understands TypeScript files in current versions of Node: `node --test` finds names such as `fees.test.ts` and runs them with types stripped:

```typescript
// file: fees.ts
export function lateFee(daysLate: number): number {
  return daysLate > 7 ? 500 : 0;
}
```

```typescript
import assert from 'node:assert/strict';
import { it } from 'node:test';
import { lateFee } from './fees.ts';

it('charges a fee only after seven days', () => {
  assert.equal(lateFee(7), 0);
  assert.equal(lateFee(8), 500);
});
```

Because tests are checked too, they cannot quietly call a function in a way the types forbid. The exception is a test of rejected input, such as data from outside, which should pass `unknown` values to the validation function rather than casting around the types.

## Debugging

Node replaces stripped types with spaces, so line and column numbers in errors and in the debugger match your source exactly, without source maps. `node --inspect-brk src/server.ts` lets you step through TypeScript just as through JavaScript. Remember that the values at run time are plain JavaScript values: when something looks impossible according to the types, inspect what actually arrived, because a wrong assertion or an unchecked input is the usual reason.

## Configuration at the edge

The settings a program reads at start are another boundary, and types help only if the values are checked. Environment variables are always strings or missing, so read them once, convert them and fail early with a clear message:

```typescript
interface Config {
  port: number;
  contribution: number;
}

function readConfig(env: Record<string, string | undefined>): Config {
  const number = (name: string, fallback: number): number => {
    const value = Number(env[name] ?? fallback);
    if (!Number.isInteger(value) || value <= 0) throw new Error(`${name} must be a positive whole number`);
    return value;
  };
  return { port: number('PORT', 3000), contribution: number('CONTRIBUTION', 25_000) };
}

console.log(readConfig({ CONTRIBUTION: '30000' }));
console.log(readConfig({ PORT: 'eighty' }));
```

```text
{ port: 3000, contribution: 30000 }
Error: PORT must be a positive whole number
```

The rest of the program receives a `Config` with numbers in it, and never touches `process.env` again.

## Producing JavaScript

Running the source directly suits servers and scripts you control. Other cases need output files. A library published for others should ship JavaScript with **declaration files**, so that users get types without your sources; set `noEmit` to false, choose an `outDir` and turn on `declaration`, and `tsc` writes both, rewriting `.ts` import paths to `.js`. Code for browsers goes through a bundler such as Vite or esbuild, which strips types quickly and produces optimised files with source maps, so that errors in production point back at your original lines. In both cases the type check remains a separate step that must pass before anything is released.

## Rules beyond types

A linter adds checks that the compiler does not make. With TypeScript-aware rules, ESLint can use type information to report a promise that is neither awaited nor handled, a condition that can never be false or an `any` that crept in through a dependency. These are the mistakes of chapter 8 and chapter 13, caught automatically. Adopt the recommended rules first and add others only when they would have prevented a real problem; a linter that reports hundreds of matters of taste is soon ignored.

## Common problems

| Symptom | Likely cause | Remedy |
|---|---|---|
| A relative import cannot be found at run time | The extension is missing | Write `./fees.ts` |
| `process` is unknown to the checker | Node's types are not loaded | Install `@types/node` and list it in `types` |
| A type import fails when run | A type imported without `import type` | Mark it, and use `verbatimModuleSyntax` |
| Errors in the editor but not in CI, or the reverse | Different TypeScript versions | Use the project's version in the editor |
| Code runs although the checker fails | Node only strips types | Run the check before release |

## Reviewing changes

Automated checks cannot judge whether a change is right, only whether it breaks what they know about. A short, focused review by another person covers much of the rest: does the change do what was asked, are the new cases tested, do the names say what they mean, is anything checked too late or not at all? In a typed codebase, a good question for every change is where its new data comes from and whether it is validated there. Keep changes small enough to read in one sitting; large ones are approved without being read.

Not every script needs all of this. A one-off calculation of twenty lines can stay in a single JavaScript file. The tools earn their cost as soon as code will be read, changed or depended on by someone else, including yourself in six months.

## Keeping the project healthy

Write down in the README how to install, run, check and test, and keep it true. State the supported Node version in the `engines` field of `package.json` and in a version file, so that everyone and the server use the same one. Upgrade Node and TypeScript regularly, one step at a time, reading the release notes: small upgrades are routine, while several years of them at once are a project of their own. When a check becomes slow or flaky, fix it rather than skipping it, because a check that people ignore protects nothing.

## A route, typed end to end

The pieces come together in a server route. The domain module defines what a payment is and how to check one; the server only translates between HTTP and the domain. Because the validation returns a discriminated union, the route cannot forget the failing case:

```typescript
// file: domain.ts
export interface Payment {
  member: string;
  amount: number;
}
export type Checked = { ok: true; payment: Payment } | { ok: false; error: string };

export function checkPayment(input: unknown): Checked {
  if (typeof input !== 'object' || input === null) return { ok: false, error: 'not an object' };
  const { member, amount } = input as Record<string, unknown>;
  if (typeof member !== 'string' || member === '') return { ok: false, error: 'member is required' };
  if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
    return { ok: false, error: 'amount must be a positive whole number' };
  }
  return { ok: true, payment: { member, amount } };
}
```

```typescript
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { checkPayment } from './domain.ts';

const server = createServer(async (request, response) => {
  let body = '';
  for await (const chunk of request) body += chunk;
  const result = checkPayment(JSON.parse(body || 'null'));
  response.writeHead(result.ok ? 201 : 422, { 'content-type': 'application/json' });
  response.end(JSON.stringify(result.ok ? result.payment : { error: result.error }));
});
await new Promise<void>((resolve) => server.listen(0, resolve));
const { port } = server.address() as AddressInfo;

for (const body of ['{"member":"Ngozi","amount":25000}', '{"member":"Ngozi","amount":"25000"}']) {
  const response = await fetch(`http://127.0.0.1:${port}/payments`, { method: 'POST', body });
  console.log(response.status, await response.text());
}
server.close();
```

```text
201 {"member":"Ngozi","amount":25000}
422 {"error":"amount must be a positive whole number"}
```

The one assertion, in `checkPayment`, reads properties of a value already known to be an object, and every property is then checked. A fuller route would catch invalid JSON, limit the body size and confirm that the sender may record payments, as chapter 11 described. Everything the route needs to know about payments lives in the domain module, which can be tested without starting a server.

## Automating the checks

Give each check a script, and one that runs them all:

```json
{
  "scripts": {
    "typecheck": "tsc",
    "test": "node --test",
    "check": "npm run typecheck && npm test",
    "start": "node src/server.ts"
  }
}
```

Then run them on every change in **continuous integration**. With GitHub Actions, a workflow file does it:

```yaml
name: checks
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 24
      - run: npm ci
      - run: npm run check
```

```diagram
type: flow
caption: Every change passes the same checks from a clean copy before it is merged.
steps:
  - { label: "Push", detail: "A change is proposed" }
  - { label: "npm ci", detail: "Exact dependencies" }
  - { label: "Type check", detail: "tsc" }
  - { label: "Tests", detail: "node --test" }
  - { label: "Merge", detail: "Only if all pass" }
```

A clean machine also catches what your own hides, such as a file never committed or a package installed by hand. Code for browsers is usually built by a bundler, and many bundlers, like Node, strip types without checking, so keep the type check in the pipeline whatever builds the code.

## Moving a JavaScript project

A large rewrite all at once is risky and rarely finishes. Migrate gradually. Add TypeScript and a configuration with `allowJs` and `checkJs`, which check existing `.js` files too. Types can be written as **JSDoc** comments before any file is renamed:

```javascript
/**
 * @param {number} daysLate
 * @returns {number} the fee in francs
 */
function lateFee(daysLate) {
  return daysLate > 7 ? 500 : 0;
}

console.log(lateFee(9));
```

```text
500
```

The checker reads these comments, and editors use them for completion. Then convert files to `.ts` one at a time, starting with the core of the domain, which others depend on, and leaving screens for later. Where a type is not yet known, use `unknown` and narrow it rather than `any`, or mark the line with `// @ts-expect-error` and a reason, so that it is reported once the problem is fixed. Turn on stricter options one at a time, fixing what each reports. Keep the program working and tested at every step, and merge in small pieces so that reviewers can follow.

> [!CASE] The checker rewrites itself
> The TypeScript compiler was long written in TypeScript itself and ran as JavaScript. On large codebases, checking could take minutes, and editors felt slow. The team ported it to Go, producing a native program that checks in parallel, and released it as TypeScript 7 in July 2026, with type checking designed to match version 6. In its own measurements, a full check of the large Visual Studio Code codebase fell from about 126 seconds to about 11.
>
> The team did not redesign the language at the same time: the goal was the same answers, faster. That discipline, changing one thing while holding behaviour constant and testing it thoroughly, is what makes a large migration manageable, whether of a compiler or of a small application.

## A checklist for a new project

Before writing the first feature, confirm that the checker is strict and covers both source and tests, that `check` runs types and tests with one command, that continuous integration runs it on every change, that the lockfile is committed, that secrets are kept out of the repository and that the README says how to start. Each takes a few minutes at the start and many hours to add once a project has grown around their absence.

## Exercises

1. Set up a new project with the configuration above, move one module from your JavaScript code into it and fix every error.
2. Add the `check` script and a continuous integration workflow, and make it fail on purpose with a type error, then with a failing test.
3. Turn on `noUncheckedIndexedAccess` in a project and explain each error it reports.
4. Write JSDoc types for three functions in a JavaScript file and enable `checkJs`. What does the checker find?
5. Write a migration plan for a project of about twenty files: which files go first, which rules you turn on when and how you will know it is finished.

## Summary

A `tsconfig.json` sets the rules for a whole project. Node runs TypeScript by stripping types, so write erasable syntax, use `import type`, include `.ts` in import paths and check types separately. Test with `node:test`, and run checks and tests on every change from a clean copy. Move existing JavaScript across gradually, starting with JSDoc and the core of the domain, keeping the program working throughout.
