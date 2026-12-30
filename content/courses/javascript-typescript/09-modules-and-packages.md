---
title: Modules, Packages and the Toolchain
summary: Splitting a program into files that depend on each other clearly, using other people's code safely and the tools that keep a project reliable.
practice: 100
objectives:
  - Organise code into modules with named and default exports, and explain how modules are loaded.
  - Read and write a package.json and understand semantic version ranges.
  - Use a lockfile and npm ci to make installations reproducible.
  - Judge the risk of a dependency and reduce exposure to attacks on the supply chain.
  - Explain what formatters, linters and bundlers do.
terms:
  - term: Module
    definition: A file with its own scope that exports some values and imports others.
  - term: Package
    definition: A folder of code with a package.json describing it, published to or installed from a registry.
  - term: Dependency
    definition: A package that a project needs to run or to be built.
  - term: Semantic versioning
    definition: A numbering scheme, major.minor.patch, in which the parts signal breaking changes, new features and fixes.
  - term: Lockfile
    definition: A generated file recording the exact version and checksum of every installed package.
  - term: Bundler
    definition: A tool that combines many modules into a few optimised files for delivery to a browser.
  - term: Supply chain attack
    definition: An attack that reaches victims through software they depend on rather than directly.
sources:
  - mdn-modules
  - node-esm
  - npm-docs
  - semver
  - npm-blog-leftpad
  - left-pad
  - chalk-2025
  - cisa-shaihulud
quiz:
  - q: How many times is a module's code run when three other modules import it?
    options:
      - Once.
      - Three times.
      - Once per imported name.
      - Never, until a function is called.
    answer: 0
    why: A module is evaluated on first import and the same instance is shared afterwards.
  - q: What can an importing module do with an imported binding declared with let?
    options:
      - Reassign it.
      - Read it and see later changes made by the exporting module, but not reassign it.
      - Copy it once; later changes are not seen.
      - Delete it.
    answer: 1
    why: Imports are live, read-only views of the exporter's variables.
  - q: What versions does the range ^2.3.1 accept?
    options:
      - Only 2.3.1.
      - Any version from 2.3.1 upwards, including 3.0.0.
      - 2.3.1 and later patch releases of 2.3 only.
      - 2.3.1 and later versions below 3.0.0.
    answer: 3
    why: The caret allows changes that do not alter the left-most non-zero number.
  - q: Why use npm ci on a build server?
    options:
      - It updates every dependency to the newest version.
      - It installs exactly what the lockfile records and fails if it disagrees with package.json.
      - It skips security checks to save time.
      - It publishes the package.
    answer: 1
    why: The same input gives the same installation every time.
  - q: What did the removal of the left-pad package show?
    options:
      - That small packages cannot be published.
      - That npm was not reachable from Europe.
      - That a tiny dependency deep in the tree can break thousands of builds.
      - That lockfiles are unnecessary.
    answer: 2
    why: Projects depended on it indirectly without knowing they did.
  - q: How did attackers take over popular packages in September 2025?
    options:
      - By guessing the registry's administrator password.
      - By exploiting a bug in Node.
      - By changing developers' lockfiles directly.
      - By sending a maintainer a convincing email that led to a fake sign-in page.
    answer: 3
    why: With the maintainer's account, they could publish malicious versions under trusted names.
  - q: What does a linter do?
    options:
      - Finds likely mistakes and style problems by analysing the code without running it.
      - Combines files for the browser.
      - Encrypts the source code.
      - Runs the tests faster.
    answer: 0
    why: It catches problems such as unused variables or unhandled promises early.
---

A small script fits in one file. A real application has thousands of lines, several people working on it and many pieces of code written elsewhere. Modules divide a program into files with clear boundaries, packages let projects share code, and a set of tools checks, assembles and delivers it. Each brings benefits and risks, and both matter.

## Modules

A **module** is a file with its own scope. Nothing declared in it is visible elsewhere unless it is **exported**, and another file uses it by **importing** it. A module can export several values by name and, optionally, one **default**:

```javascript
// file: money.js
export const CURRENCY = 'XAF';

export function format(amount) {
  return `${amount.toLocaleString('en-GB')} ${CURRENCY}`;
}

export default function total(amounts) {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}
```

A named import uses braces and the exported names; the default import chooses its own name; `* as` gathers everything into one object:

```javascript
import total, { CURRENCY, format } from './money.js';
import * as money from './money.js';

console.log(format(total([25_000, 25_000])));
console.log(CURRENCY, Object.keys(money));
```

```text
50,000 XAF
XAF [ 'CURRENCY', 'default', 'format' ]
```

A relative path begins with `./` or `../` and, in Node and in browsers, includes the file extension. A bare name, such as `express` or `node:fs`, refers to an installed package or a built-in module. Named exports are usually the better choice, because editors can find and rename them reliably and every file uses the same name.

## How modules behave

Each module runs **once**, the first time it is imported, and every importer shares the same instance. Imports are **live bindings**: they are read-only views of the exporter's variables, so later changes are visible but the importer cannot assign to them:

```javascript
// file: counter.js
export let count = 0;
export function increment() {
  count += 1;
}
```

```javascript
import { count, increment } from './counter.js';

console.log(count);
increment();
console.log(count);
count = 10;
```

```text
0
1
TypeError: Assignment to constant variable.
```

Sharing one instance is useful for things such as a database connection, and a trap when a module keeps changeable data that tests then share. Modules are always in strict mode, so accidental globals are errors, and they allow `await` at the top level.

When a module is needed only sometimes, for example a language pack or a rarely used screen, a **dynamic import** loads it on demand and returns a promise:

```javascript
// file: greet-fr.js
export const greet = (name) => `Bonjour ${name}`;
```

```javascript
const language = 'fr';
const { greet } = await import(`./greet-${language}.js`);
console.log(greet('Ngozi'));
```

```text
Bonjour Ngozi
```

JSON files can be imported too, with an attribute that states their type: `import rules from './rules.json' with { type: 'json' };`.

## Drawing module boundaries

A good module has one reason to change and a small set of exports that others can understand without reading its insides. Money formatting belongs together; so does everything about payments. A file called `utils.js` that collects unrelated helpers tends to grow into a tangle that everything imports.

Dependencies between modules should flow in one direction: the parts that deal with screens and requests import the rules of the business, not the other way round. When two modules import each other, a **circular import**, one of them may run before the values it needs exist, which raises an error or yields `undefined` depending on the order. The cure is usually to move the shared piece into a third module that both import.

```diagram
type: tree
caption: A layout for a small application, with the rules of the group kept apart from the server and the screens.
root:
  label: njangi/
  detail: package.json and lockfile
  children:
    - label: src/domain/
      detail: "members, payments, rules: no screens, no network"
    - label: src/server/
      detail: "requests, database"
    - label: src/web/
      detail: "pages, forms"
    - label: test/
      detail: "mirrors src/"
```

Keeping the rules in a part of the program that knows nothing of screens or databases makes them easy to test and lets the same code run in the browser and on the server.

## Configuration and secrets

Values that differ between your computer and the server, such as a database address or a port, belong outside the code. Node programs usually read them from **environment variables**, available as `process.env`, and Node can load them from a file with `node --env-file=.env server.js`. Read and check them in one place when the program starts, so that a missing setting fails at once rather than halfway through a request:

```javascript
function readConfig(env) {
  const contribution = Number(env.CONTRIBUTION ?? '25000');
  if (!Number.isInteger(contribution) || contribution <= 0) {
    throw new Error('CONTRIBUTION must be a positive whole number');
  }
  return { contribution, databaseUrl: env.DATABASE_URL ?? 'file:njangi.db' };
}

console.log(readConfig({ CONTRIBUTION: '30000' }));
console.log(readConfig({}));
```

```text
{ contribution: 30000, databaseUrl: 'file:njangi.db' }
{ contribution: 25000, databaseUrl: 'file:njangi.db' }
```

Never commit passwords or keys to version control: once pushed, assume they are public, and replace them. List the file holding local secrets in `.gitignore`, and give teammates an example file with the names but not the values. Anything bundled for a browser can be read by every visitor, so secrets belong only on servers.

## The older system: CommonJS

Before the language had modules, Node created its own, **CommonJS**, which uses `require` and `module.exports`. A great deal of existing code and many packages still use it. In Node, files ending `.cjs` are CommonJS, files ending `.mjs` are standard modules, and `.js` files follow the `type` field of the nearest `package.json`. Standard modules can import CommonJS ones:

```javascript
// file: legacy.cjs
module.exports = { lateFee: 500 };
```

```javascript
import legacy from './legacy.cjs';
console.log(legacy.lateFee);
```

```text
500
```

Recent versions of Node also let `require` load standard modules, provided they do not use top-level `await`. New projects should use standard modules, which work in browsers and servers alike.

## Packages and package.json

A **package** is a folder with a `package.json` describing it: its name, version, type of modules, commands and dependencies. The package manager **npm**, included with Node, downloads packages from a public registry into a `node_modules` folder:

```json
{
  "name": "njangi",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "test": "node --test"
  },
  "dependencies": {
    "express": "^5.0.0"
  },
  "devDependencies": {
    "eslint": "^9.0.0"
  }
}
```

`dependencies` are needed to run the program; `devDependencies` only to develop and build it. `npm run` followed by a script name runs that command, giving everyone on the project the same way to start and test it.

## Versions

Published versions are numbered following **semantic versioning**: `MAJOR.MINOR.PATCH`. A patch release fixes bugs, a minor release adds features without breaking existing use and a major release may break things. A dependency is usually specified as a range:

| Range | Accepts | Meaning |
|---|---|---|
| `2.3.1` | Only 2.3.1 | An exact pin |
| `~2.3.1` | 2.3.1 up to, not including, 2.4.0 | Patch updates |
| `^2.3.1` | 2.3.1 up to, not including, 3.0.0 | Minor and patch updates |
| `^0.3.1` | 0.3.1 up to, not including, 0.4.0 | Versions below 1.0 promise little |

The scheme describes the author's intent. A minor release can still contain a bug or an unintended change, which is why ranges alone are not enough.

## Lockfiles and reproducible installs

When npm installs, it records the exact version of every package, including the dependencies of dependencies, together with a checksum of each, in `package-lock.json`. Commit that file. The command `npm ci` then installs exactly what it records, refuses to proceed if it does not match `package.json` and never changes it, so a build today and a build next month use the same code.

```diagram
type: flow
caption: Version ranges are resolved once into a lockfile, and every later installation follows it.
steps:
  - { label: "package.json", detail: "Ranges you accept" }
  - { label: "npm resolves", detail: "Picks versions" }
  - { label: "package-lock.json", detail: "Exact versions and checksums" }
  - { label: "npm ci", detail: "Same files everywhere" }
```

Updating is then a deliberate act: run `npm outdated` to see what has changed, update, run the tests and commit the new lockfile, ideally in small steps so that a failure points to its cause.

> [!CASE] Eleven lines that broke the builds
> In March 2016, after a dispute with npm over a package name, one developer removed all of their packages from the registry, more than 250 of them. Among them was left-pad, a function of eleven lines that adds characters to the start of a string. Very widely used tools depended on it, directly or through other packages, and their builds began failing around the world.
>
> npm restored the package after about two hours and changed its rules to limit the removal of published packages that others depend on. The episode showed how much modern software rests on small pieces written by strangers, often without its users knowing they depend on them. The standard library now does the job: `String.prototype.padStart`.

## The supply chain

A typical application installs hundreds of packages. Each is code that runs with your program's permissions, and some run scripts during installation. Attackers therefore target popular packages and their maintainers, or publish packages with names close to popular ones, known as typosquatting.

> [!CASE] Phished maintainers, poisoned packages
> On 8 September 2025, a maintainer of several very popular packages, including `chalk` and `debug`, received an email apparently from npm support, from a look-alike domain, asking them to renew their two-factor authentication. The page captured their sign-in, and the attackers published malicious versions of about eighteen packages that together are downloaded some two billion times a week. The injected code tried to redirect cryptocurrency transactions in browsers. The bad versions were removed within hours.
>
> Later that month, a self-replicating worm known as Shai-Hulud compromised hundreds of further packages by stealing developers' access tokens and using them to publish infected versions of their other packages. The US cybersecurity agency CISA advised organisations to check their dependencies and rotate credentials.

No single measure removes the risk, but together these reduce it. Depend on as few packages as you reasonably can, and prefer the standard library. Before adding one, look at how widely it is used, whether it is maintained and how many dependencies it brings. Keep the lockfile and use `npm ci`. Do not rush to install a version published hours ago. Run `npm audit` to find known vulnerabilities, and read what it reports rather than accepting every automatic fix. Protect publishing accounts with security keys, which fake sign-in pages cannot capture, and keep secrets out of places that installed code can read.

## When a vulnerability is reported

`npm audit` compares your lockfile with a database of published advisories and reports each affected package, how serious the problem is and which of your dependencies brought it in. Not every report matters equally: a flaw in a tool that only runs on your own machine during a build is less urgent than one in code that handles requests from strangers. For each, ask whether the vulnerable function can be reached with data an attacker controls.

Usually the fix is to update the direct dependency that brings the package in. If its author has not yet released a fix, the `overrides` field in `package.json` can force a patched version of an indirect dependency; test carefully, and remove the override once it is no longer needed. When a package is abandoned, replace it. Write down decisions to accept a risk, with the reason and a date to revisit it, so that the next person does not have to repeat the investigation.

## Permission to use code

Code on a public registry is not automatically free to use. Each package should state a **licence**, shown in its `package.json`, and the licence decides what you may do:

| Licence | In short |
|---|---|
| MIT, BSD, ISC | Use freely, keep the copyright notice |
| Apache 2.0 | Similar, and grants patent rights |
| GPL | If you distribute a program that includes it, release your source under the GPL too |
| AGPL | As GPL, and also when users reach the program over a network |
| None stated | No permission is granted; do not use it |

A licence applies to indirect dependencies too. Organisations often keep a list of acceptable licences and check it automatically; if a licence matters to a product you intend to sell, ask a lawyer before building on it, not after.

## Tools around the code

Several kinds of tool sit between the code you write and the code that runs:

| Tool | What it does | Examples |
|---|---|---|
| Formatter | Lays code out consistently | Prettier, Biome |
| Linter | Finds likely mistakes without running code | ESLint, Biome, Oxlint |
| Type checker | Verifies types before running | TypeScript |
| Bundler | Combines and optimises files for browsers | Vite, esbuild, Rollup, webpack |
| Test runner | Runs automated tests | node:test, Vitest, Jest |

A **bundler** follows the imports from an entry file, combines the modules it finds, removes code that nothing uses, which is called **tree shaking**, compresses the result and can split it so that a page loads only what it needs. It also produces **source maps**, which let the browser show errors in your original files. Formatters end arguments about layout, and linters catch problems such as a promise that nobody awaits. Run them all from `package.json` scripts, and automatically when code is committed, so that nothing depends on anyone remembering.

## Exercises

1. Split the njangi ledger into modules for money, members and payments, with a single entry file, and draw which imports which.
2. Explain why changing an exported object is visible to every importer, and when that could cause a problem in tests.
3. For a project of your own, list its direct dependencies and, with `npm ls --all`, count the indirect ones. Choose one you could remove and explain how.
4. Write the range that accepts fixes but no new features for version 4.2.7, and say which of 4.2.9, 4.3.0 and 5.0.0 each of `~`, `^` and an exact pin would accept.
5. Add a formatter and a linter to a small project, and describe two real problems the linter found.

## Summary

Modules give each file its own scope, exporting what others need; they run once and share live, read-only bindings. CommonJS remains in older code. `package.json` records a project and its dependencies with semantic version ranges, and the lockfile with `npm ci` makes installs reproducible. Every dependency is trusted code, so keep them few, check them and protect publishing accounts. Formatters, linters, type checkers and bundlers turn source files into reliable, efficient programs.
