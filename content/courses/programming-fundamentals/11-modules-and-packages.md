---
title: Modules, Libraries and Packages
summary: Splitting programs into files, using the standard library, installing other people's code safely and deciding what is worth depending on.
practice: 90
objectives:
  - Split a program into modules and import from them.
  - Find and use what the standard library already provides.
  - Install third-party packages into a virtual environment and record which versions you used.
  - Judge whether a dependency is worth taking on, including its licence and upkeep.
terms:
  - term: Module
    definition: A Python file whose functions and values other code can use by importing it.
  - term: Import
    definition: The statement that loads a module and makes its names available.
  - term: Standard library
    definition: The collection of modules that comes with Python.
  - term: Package
    definition: A distributable bundle of modules, usually installed with pip from the Python Package Index.
  - term: Virtual environment
    definition: A private set of installed packages belonging to one project.
  - term: Dependency
    definition: Code that your program needs in order to work.
  - term: Transitive dependency
    definition: A package that you need only because one of your dependencies needs it.
  - term: Licence
    definition: The terms under which code may be used, changed and shared.
sources:
  - python-tutorial
  - python-library
  - pep8
  - npm-leftpad
quiz:
  - q: "When does the code under `if __name__ == \"__main__\":` run?"
    options:
      - Every time the module is imported
      - Only when the file is run directly
      - Only during testing
      - Never, it is a comment
    answer: 1
    why: A file run directly has the name __main__, while an imported module has its own name, so the block is skipped.
  - q: "After `from math import sqrt`, how do you call the function?"
    options:
      - "math.sqrt(9)"
      - "sqrt(9)"
      - "sqrt.math(9)"
      - "import sqrt(9)"
    answer: 1
    why: This form of import brings the name itself into your file. The module name math is not defined by it.
  - q: Why create a virtual environment for a project?
    options:
      - To make Python run faster
      - To run the program on a remote server
      - To keep its packages and versions separate from other projects
      - To avoid writing a requirements file
    answer: 2
    why: Two projects may need different versions of the same package, and installing into one environment leaves the others alone.
  - q: Your folder contains your own file named random.py, and `random.randint` suddenly fails. Why?
    options:
      - The library was uninstalled.
      - randint was removed from Python.
      - Your file is imported in place of the standard random module.
      - random must be imported twice.
    answer: 2
    why: The folder of the program is searched first, so a file with a module's name hides it.
  - q: Which licence requires a program you distribute that includes the code to be released under the same licence?
    options:
      - MIT
      - GPL
      - Apache 2.0
      - No licence at all
    answer: 1
    why: The GPL is a copyleft licence. MIT and Apache are permissive, and code with no licence grants no right to use it.
  - q: Why did removing the small left-pad package break so many projects?
    options:
      - It contained the npm installer.
      - It stored everyone's passwords.
      - It was part of the JavaScript language.
      - Many of them depended on it indirectly, through other packages.
    answer: 3
    why: Packages depend on other packages, so a tiny one can sit underneath thousands of projects that never named it.
---

No program of any size lives in one file, and very few are written entirely from nothing. Python lets you divide your own work into modules, comes with a large library for common tasks and gives you access to hundreds of thousands of packages written by others. Each of these saves effort. The last also brings risks, which this chapter teaches you to weigh.

## Your own modules

Any Python file is a **module**. Its functions, classes and values can be used from another file in the same folder by **importing** it. Save this as `fines.py`:

```python
# file: fines.py
"""Rules for late-return fines."""

DAILY_RATE = 50
CAP = 1000

def overdue_fine(days_late, grace=2):
    return min(max(days_late - grace, 0) * DAILY_RATE, CAP)

if __name__ == "__main__":
    print("Example:", overdue_fine(9))
```

Then, in another file beside it, import it and use its names through the module's name:

```python
import fines

print(fines.overdue_fine(9), fines.CAP)
print(fines.__doc__)
print(fines.__name__)
```

```text
350 1000
Rules for late-return fines.
fines
```

The string at the top of the file is the module's docstring. Notice that importing did not print the example. Every module has a variable `__name__`: it is the module's own name when imported, and `"__main__"` when the file is run directly. So the last block of `fines.py` runs only when you type:

```text
$ python fines.py
Example: 350
```

This idiom lets one file serve both as a library and as a small program, and keeps imports free of surprising side effects. A module is run only the first time it is imported; later imports reuse it.

## Ways of importing

| Statement | What you then write |
|---|---|
| `import math` | `math.sqrt(2)` |
| `from math import sqrt` | `sqrt(2)` |
| `import statistics as stats` | `stats.mean(values)` |

```python
from fines import overdue_fine
from fines import DAILY_RATE as rate

print(overdue_fine(4), rate)
```

```text
100 50
```

Importing the module and writing `fines.overdue_fine` keeps it obvious where each name comes from. Importing names directly is convenient for a few well-known ones. Avoid `from module import *`, which brings in everything and can silently overwrite your own names. By convention, imports go at the top of the file, in three groups separated by blank lines: the standard library, third-party packages, then your own modules.

## How Python finds a module

When you write `import fines`, Python looks through a list of folders, held in `sys.path`, and loads the first match. The folder of the program you ran comes first, then the standard library and the installed packages. A module that "cannot be found" is usually in a folder not on that list, and one that behaves strangely is often a different file with the same name. Every module written in Python records where it came from:

```python
import statistics

print(statistics.__file__.endswith("statistics.py"))
```

```text
True
```

When several modules belong together, put them in a folder, called a **package** in this sense too, with an empty file named `__init__.py`, and import with dots, as in `from planner import storage`. The same word also names the bundles installed from the Index, described below.

## Writing modules others can use

A module is a small promise to whoever imports it, including you in six months. Give it a docstring that says what it is for, and give its public functions names that will not need to change. A leading underscore, as in `_parse_row`, tells readers that a name is an internal helper they should not rely on; Python does not enforce this, but everyone follows it.

Keep the top level of a module quiet. Code outside functions runs at import, so a module that asks a question, opens a network connection or writes a file when imported will surprise whoever uses it, and will make testing painful. Define things at the top level and do things inside functions. Pass settings in as parameters, with sensible defaults like `DAILY_RATE`, rather than expecting callers to change the module's globals, which would change the behaviour for every other user of the module too.

## The standard library

Before writing something common, check whether Python already has it. The **standard library** is extensive, documented and maintained with the language.

| Module | What it is for |
|---|---|
| `math` | Square roots, rounding, logarithms, trigonometry |
| `statistics` | Means, medians, standard deviations |
| `datetime` | Dates, times and the intervals between them |
| `random` | Random choices; use `secrets` for passwords and tokens |
| `collections` | `Counter`, `deque` and other containers |
| `pathlib`, `shutil` | Paths, and copying or removing files |
| `csv`, `json` | The data formats of Chapter 9 |
| `re` | Regular expressions for patterns in text |
| `argparse`, `logging`, `unittest` | Command lines, logs and tests |

Dates are a good example of work not to do by hand, with their months of different lengths and leap years:

```python
import datetime

borrowed = datetime.date(2026, 3, 1)
due = borrowed + datetime.timedelta(days=21)
print(due, due.strftime("%A"))
print((datetime.date(2026, 4, 1) - due).days, "days late on 1 April")
```

```text
2026-03-22 Sunday
10 days late on 1 April
```

Random numbers can be made repeatable by setting a **seed**, which is valuable when testing something that involves chance:

```python
import random

random.seed(42)
first = [random.randint(1, 100) for _ in range(3)]
random.seed(42)
again = [random.randint(1, 100) for _ in range(3)]
print(first == again)
```

```text
True
```

Because the sequence can be reproduced, `random` must never be used to make passwords or security tokens; the `secrets` module exists for that. Patterns in text are the job of regular expressions, a small language of their own:

```python
import re

message = "Loans LM-2024-0042 and LM-2025-0007 are ready."
print(re.findall(r"LM-\d{4}-\d{4}", message))
```

```text
['LM-2024-0042', 'LM-2025-0007']
```

To explore a module, `help(datetime.date)` shows its documentation in the shell, and the library reference at docs.python.org describes every module with examples. One trap is worth knowing now: a file of yours named after a module, such as `random.py` or `csv.py`, is imported in place of the real one, and the errors that follow are baffling. Choose other names.

## Reading the documentation

The library reference describes each function with its signature, and two symbols in it are worth learning. In `sorted(iterable, /, *, key=None, reverse=False)`, the parameters before `/` can only be given by position, and those after `*` only by name. So the key function must be written as `key=...`:

```python
sorted(["pear", "fig"], len)
```

```text
TypeError: sorted expected 1 argument, got 2
```

The entry also says what is returned and which exceptions to expect, and its examples are often the quickest way in. Search engines frequently return answers for old versions of Python, so check the version shown at the top of the documentation page against your own, which `python --version` prints.

Combining a few library tools usually takes only a few lines. A library that closes at weekends should never set a due date on a Saturday or Sunday:

```python
def due_date(borrowed, weeks=3):
    due = borrowed + datetime.timedelta(weeks=weeks)
    while due.weekday() >= 5:      # 5 is Saturday, 6 is Sunday
        due += datetime.timedelta(days=1)
    return due

print(due_date(datetime.date(2026, 3, 14)))
print(due_date(datetime.date(2026, 3, 2)))
```

```text
2026-04-06
2026-03-23
```

The first loan was made on a Saturday, so three weeks later is also a Saturday, and the date moves on to Monday.

## Packages from the Index

The Python Package Index, PyPI, holds packages for almost everything, from web servers to scientific computing. The tool `pip` installs them. Install into a **virtual environment**, a private set of packages for one project, rather than into the Python your whole system shares:

```text
$ python -m venv .venv
$ source .venv/bin/activate        (on Windows: .venv\Scripts\activate)
(.venv) $ python -m pip install requests
(.venv) $ python -m pip freeze > requirements.txt
```

The first command creates the environment in a folder called `.venv`; the second switches your terminal to use it. `pip freeze` records the exact versions installed, so that someone else can recreate the same set with `python -m pip install -r requirements.txt`. Commit `requirements.txt` to version control, never the `.venv` folder. The environment can always be rebuilt from the file, and it contains thousands of files that are particular to your computer and operating system. If something goes badly wrong inside it, delete the folder and create it again, which takes a minute and cannot damage anything else. A popular package worth knowing is `pytest`, which runs tests written as plain functions with `assert`, more briefly than `unittest`.

## Deciding what to depend on

Each **dependency** is code that runs inside your program with all its permissions, maintained by people you may never meet. It usually brings **transitive dependencies** of its own. Before adding one, ask:

| Question | Why it matters |
|---|---|
| Is it maintained, with recent releases and answered issues? | Unmaintained code keeps its bugs and security holes |
| What licence is it under? | It decides what you may do with your program |
| What does it pull in? | Every extra package is another risk |
| Is the name exactly right? | Attackers publish look-alike names to catch typing mistakes |
| Could a few lines of your own do the job? | The smallest dependency is none |

On licences, the permissive ones, such as MIT and Apache 2.0, allow use in almost any program provided the copyright notice and licence travel with the code. The GPL requires a program you distribute that includes GPL code to be released under the GPL as well. Code published with no licence grants no right to use it at all.

> [!CASE] Eleven lines that broke the build
> On 22 March 2016 the developer Azer Koçulu removed all of his packages from npm, the registry used by JavaScript projects, after a dispute over the name of one of them. Among them was left-pad, eleven lines that added characters to the start of a piece of text until it reached a given length. Many projects depended on it without knowing, because some package they used depended on it in turn. Builds began to fail around the world with a message that the package could not be found. About two hours later npm restored it from a backup, and it afterwards made it much harder to remove a package that others depend on.

Python has had this particular function built in all along, as `str.rjust` and `str.zfill`:

```python
print("42".rjust(5, "0"), "42".zfill(5))
```

```text
00042 00042
```

A removal is only one way a dependency can fail you. A new version can change behaviour, a maintainer can stop working on it, and an account can be taken over by someone who publishes a harmful release under the same trusted name.

The lesson is not to refuse dependencies, which would mean rewriting much that is better written by others, but to know what you depend on, to pin its versions and to prefer the standard library for small jobs. A project that others must rebuild can also require that each downloaded file match a recorded fingerprint, with pip's hash-checking mode.

## When an import fails

The most common import error says that a module cannot be found:

```python
import frobnicate
```

```text
ModuleNotFoundError: No module named 'frobnicate'
```

If it is one of your own files, check that it is in the folder you are running from and that the name matches exactly. If it is a package you installed, the usual cause is that it went into a different Python from the one now running: you installed it outside the virtual environment, or forgot to activate it. Running pip as `python -m pip` installs into exactly the Python that `python` starts, which removes most of the confusion, and `python -m pip list` shows what that Python can see.

## Keeping dependencies healthy

Installing a package runs somebody else's code, sometimes during the installation itself, so check the name carefully and follow the link to its source before you install something unfamiliar. Once it is in your project, record the version you tested in `requirements.txt`, as `name==1.4.2`, so that tomorrow's release cannot change your program's behaviour without your knowing.

Then update on purpose rather than never. Old versions accumulate known security flaws. Many projects number releases as major, minor and patch: a change in the first number warns of changes that may break your code, the second adds features and the third fixes faults. Read the change notes, update one package at a time and run your tests after each, which is one of the moments when tests earn their keep.

## Organising a project

As a program grows, give each part a place:

```diagram
type: tree
title: A small project
caption: Keeping the program, its tests and its description separate makes each easy to find.
root:
  label: study-planner
  children:
    - label: README.md
      detail: What it does and how to run it
    - label: requirements.txt
      detail: The packages it needs
    - label: planner
      detail: The modules of the program
    - label: tests
      detail: Files named test_*.py
```

Put the code that starts the program in a function, conventionally `main`, and call it under the `__name__` guard. Accepting the arguments as a parameter makes it easy to test:

```python
# file: app.py
import argparse

from fines import overdue_fine

def main(argv=None):
    parser = argparse.ArgumentParser(description="Work out a late fine.")
    parser.add_argument("days_late", type=int)
    args = parser.parse_args(argv)
    print(f"£{overdue_fine(args.days_late) / 100:.2f}")

if __name__ == "__main__":
    main()
```

```python
import app

app.main(["9"])
```

```text
£3.50
```

Run from the terminal, `python app.py 9` prints the same. With `argv` left as `None`, `argparse` reads the real command line.

## Exercises

1. Move the functions from a program of yours into a module, and import them into a short main file.
2. Use `datetime` to find how many days there are until your next birthday, and which weekday it falls on.
3. Use `statistics` to report the mean and median of a list of marks.
4. Create a virtual environment, install a package, record the versions and recreate the environment in a second folder.
5. Choose a package you have heard of and answer the five questions in the table about it.
6. Write a module with a function and an example under the `__name__` guard, and show that importing it prints nothing.

## Summary

A module is a file of Python, imported by name, and the `__name__` guard lets it be both library and program. The standard library covers dates, statistics, data formats, patterns, command lines, logging and testing. Third-party packages belong in a virtual environment with recorded versions. Every dependency brings maintenance, licence and security questions, including those of the packages underneath it, so add them deliberately.
