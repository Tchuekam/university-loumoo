---
title: Errors, Debugging and Testing
summary: Reading what Python tells you when something goes wrong, handling failures you expect, finding the cause of bugs methodically, and writing tests that keep code working.
practice: 105
objectives:
  - Read a traceback to find where an error happened and why.
  - Handle expected failures with try and except, and raise clear errors of your own.
  - Find the cause of a bug by reproducing it, narrowing it down and testing a hypothesis.
  - Write unit tests that cover typical, boundary and invalid input, and use them to catch regressions.
terms:
  - term: Exception
    definition: An object signalling that something went wrong, which stops the program unless it is caught.
  - term: Traceback
    definition: The report of an uncaught exception, showing the chain of calls that led to it.
  - term: Syntax error
    definition: A mistake in the form of the code that prevents it from running at all.
  - term: Logic error
    definition: A mistake that lets the program run and produce a wrong result.
  - term: Breakpoint
    definition: A place where execution pauses so that the program can be inspected.
  - term: Unit test
    definition: A test of one small part of a program, usually a function, on its own.
  - term: Regression
    definition: Something that worked before and stops working after a change.
  - term: Logging
    definition: Recording events as a program runs, each with a level that says how important it is.
sources:
  - python-tutorial
  - python-library
  - reeves-pathfinder
quiz:
  - q: In a traceback, where is the error message itself?
    options:
      - On the first line
      - On the last line
      - In the middle, next to the first call
      - In a separate file
    answer: 1
    why: The traceback lists the calls from the outermost inwards and ends with the exception and its message.
  - q: "Why is `except ValueError:` better than a bare `except:`?"
    options:
      - It runs faster.
      - It catches every possible problem.
      - It handles only the failure you expect, so other bugs are still reported.
      - A bare except is a syntax error.
    answer: 2
    why: A bare except also swallows typos and type mistakes, hiding bugs that should have been seen.
  - q: When does a finally block run?
    options:
      - Only when an exception was raised
      - Only when no exception was raised
      - Whether or not an exception was raised
      - Only at the end of the program
    answer: 2
    why: finally is for cleaning up, which must happen however the try block ends.
  - q: What is the best first step when a user reports a bug?
    options:
      - Reproduce it reliably.
      - Rewrite the affected function.
      - Add a try block around the whole program.
      - Ask the user to try again later.
    answer: 0
    why: Until you can make it happen, you cannot tell whether anything you change has fixed it.
  - q: A test that passed yesterday fails after today's change. What is this called?
    options:
      - A syntax error
      - A breakpoint
      - An assertion
      - A regression
    answer: 3
    why: A regression is working behaviour broken by a change, and tests are how it is caught early.
  - q: What made Mars Pathfinder's computer reset?
    options:
      - A full memory card
      - A low-priority task holding a resource that a high-priority task needed, while medium-priority tasks ran ahead
      - A division by zero in the camera software
      - A radio signal from another spacecraft
    answer: 1
    why: This is priority inversion, and switching on priority inheritance cured it.
---

Programs fail. Files are missing, users type words where numbers belong, networks drop and code contains mistakes. Good programmers are not the ones whose code never fails; they are the ones who can find out quickly why it failed, handle the failures that are to be expected, and arrange matters so that each mistake is found once and does not come back.

## Three kinds of error

A **syntax error** is a mistake in the form of the code, such as a missing colon or an unclosed bracket. Python reports it before running anything, pointing at the place where it gave up reading, which is often just after the real mistake. An **exception** happens while the program runs: the code is well formed but some operation cannot be done. A **logic error** raises nothing at all; the program runs to the end and gives the wrong answer. The first two announce themselves. The third must be found by checking results, which is why the last part of this chapter is about testing.

## Reading a traceback

When an exception is not handled, Python prints a **traceback** and stops. Save this as `marks.py` and run it:

```python
def average(marks):
    return sum(marks) / len(marks)

def report(name, marks):
    print(f"{name}: {average(marks):.1f}")

report("Amara", [81, 67])
report("Jonah", [])
```

```text
Amara: 74.0
Traceback (most recent call last):
  File "marks.py", line 8, in <module>
    report("Jonah", [])
    ~~~~~~^^^^^^^^^^^^^
  File "marks.py", line 5, in report
    print(f"{name}: {average(marks):.1f}")
                     ~~~~~~~^^^^^^^
  File "marks.py", line 2, in average
    return sum(marks) / len(marks)
           ~~~~~~~~~~~^~~~~~~~~~~~
ZeroDivisionError: division by zero
```

Read it from the bottom. The last line names the exception and gives its message. Above it, each pair of lines shows one call still in progress: the innermost, where the error happened, is last, and the outermost, where the story began, is first. The markers underline the exact part of each line involved (your paths will be longer than the ones shown). Here the division failed inside `average` because `marks` was empty, but the decision that caused it was made on line 8, where an empty list was passed. The traceback shows both.

These are the exceptions you will meet most:

| Exception | Usual cause |
|---|---|
| `NameError` | A name used before it has a value, often a spelling mistake |
| `TypeError` | An operation on a value of the wrong type |
| `ValueError` | A value of the right type but unacceptable, such as `int("ten")` |
| `IndexError` | A position outside a list or string |
| `KeyError` | A dictionary key that does not exist |
| `AttributeError` | A method or attribute the object does not have |
| `FileNotFoundError` | A path that leads to no file |
| `ZeroDivisionError` | Division by zero |

## Handling expected failures

Some failures are part of normal life. A user will type "twelve"; a settings file will not yet exist. A `try` statement runs a block and, if a named exception occurs inside it, runs the matching `except` block instead of stopping:

```python
def parse_count(text):
    try:
        return int(text)
    except ValueError:
        return None

print(parse_count("12"), parse_count("twelve"))
```

```text
12 None
```

The optional `else` block runs when no exception occurred, and `finally` runs in every case, which makes it the place for tidying up:

```python
def read_total(path):
    try:
        file = open(path, encoding="utf-8")
    except FileNotFoundError:
        print("No file yet; starting at zero.")
        return 0
    else:
        with file:
            return int(file.read())
    finally:
        print("Checked", path)

print(read_total("total.txt"))
```

```text
No file yet; starting at zero.
Checked total.txt
0
```

Keep the `try` block small, containing only the operation that may fail, and name the exception you expect. A bare `except:`, or one that catches everything, hides mistakes you never meant to handle:

```python
def total_price(prices):
    total = 0
    for price in prices:
        try:
            total += price
        except:
            pass
    return total

print(total_price([3, "4", 5]))
```

```text
8
```

The text `"4"` should have been an error that someone noticed. Instead it vanished, and the total is quietly wrong. Python programmers often prefer to attempt an operation and handle its failure rather than test every condition beforehand, but that only works when each handler is precise.

## Raising exceptions

A function that cannot do what it was asked should say so. The `raise` statement raises an exception of your choosing, with a message that helps whoever sees it:

```python
def lend(available, requested):
    if requested < 1:
        raise ValueError("requested must be at least 1")
    if requested > available:
        raise ValueError(f"only {available} available, {requested} requested")
    return available - requested

print(lend(3, 2))
lend(1, 2)
```

```text
1
ValueError: only 1 available, 2 requested
```

Raising is better than returning a special value such as -1, which a caller can forget to check and then use in a calculation. When callers need to tell your failure apart from others, define your own exception type. The line `class NotEnoughCopies(Exception):` creates one; classes are explained in Chapter 12.

```python
class NotEnoughCopies(Exception):
    pass

try:
    raise NotEnoughCopies("2 requested, 1 available")
except NotEnoughCopies as error:
    print("Sorry:", error)
```

```text
Sorry: 2 requested, 1 available
```

## Where to catch

An exception that a function does not handle passes to whatever called it, then to that caller's caller, until something catches it or the program stops. So there is no need to catch errors at the point where they happen. Catch them where something useful can be done. A function that converts and checks a value raises; the part of the program that is talking to the user catches, because only it knows how to ask again or what to report.

```python
def parse_age(text):
    age = int(text)
    if not 5 <= age <= 120:
        raise ValueError(f"{age} is not a plausible age")
    return age

for text in ["34", "ten", "200"]:
    try:
        print(parse_age(text))
    except ValueError as error:
        print("Rejected:", error)
```

```text
34
Rejected: invalid literal for int() with base 10: 'ten'
Rejected: 200 is not a plausible age
```

The `as error` gives the exception a name, so that its message can be shown. Here one handler covers both failures, the one raised by `int` and the one raised by the function, because both mean the same thing to the caller: this input is not usable. When a program must stop, a traceback is useful to a programmer and alarming to everyone else, so the outermost layer of an application often catches what is left, records the details in a log and shows the user a short, honest message.

Keep `assert` for a different purpose. An assertion states something that must be true if your own code is correct, and can be switched off when Python runs. An exception reports something that can happen even when the code is correct, such as bad input or a missing file, and must always be checked.

## Finding the cause of a bug

Debugging is investigation, and it goes faster as a routine than as guesswork.

```diagram
type: cycle
title: Debugging as a method
caption: Each turn of the cycle rules something out, until only the cause is left.
steps:
  - label: Reproduce
    detail: Find input that makes it happen every time
  - label: Narrow
    detail: Cut away code and data until little is left
  - label: Hypothesise
    detail: State what you think is wrong
  - label: Test
    detail: Check the statement directly
  - label: Fix and protect
    detail: Repair it and add a test
```

Reproducing comes first, because until you can make a fault happen you cannot know that you have removed it. The simplest instrument is `print`. The form `{x=}` shows both the name and the value:

```python
def fine_for(days_late):
    return min(max(days_late - 2, 0) * 50, 1000)

def total_fines(days):
    total = 0
    for late in days:
        total = fine_for(late)
        print(f"{late=} {total=}")
    return total

print(total_fines([9, 4]))
```

```text
late=9 total=350
late=4 total=100
100
```

The trace shows the total being replaced instead of growing: the loop says `=` where it needs `+=`.

For harder problems, write `breakpoint()` in the code. Execution pauses there in Python's debugger, `pdb`, where you can look around and step forward:

| Command | What it does |
|---|---|
| `p total` | Show the value of an expression |
| `n` | Run the current line and stop at the next |
| `s` | Step into a function being called |
| `c` | Continue until the next breakpoint |
| `l` | List the code around this point |
| `w` | Show the chain of calls that led here |
| `q` | Quit the debugger |

Editors offer the same features with buttons. Whichever you use, form a guess about what a value should be before you look at it; a surprise is where the bug is.

Two habits shorten the search. Change one thing at a time: if you change three and the fault disappears, you do not know which one mattered, and the other two may be new faults. And when you are stuck, explain the code aloud, line by line, to a colleague or even to an object on your desk. Saying what each line is supposed to do very often exposes the assumption that is false.

## Logging

`print` calls added for debugging have to be removed afterwards. **Logging** records events permanently, each with a level, so that detail can be switched on or off without touching the code:

```python
import logging
import sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO,
                    format="%(levelname)s: %(message)s")
logging.debug("checking row 3")
logging.info("loaded 412 loans")
logging.warning("2 rows rejected")
```

```text
INFO: loaded 412 loans
WARNING: 2 rows rejected
```

The debug message is hidden because the level is set to `INFO`. Programs that run unattended should log enough that you can reconstruct afterwards what happened, without logging passwords or other private data.

## Testing

A **unit test** runs a small piece of code with known input and checks the result. The standard library's `unittest` module organises tests as methods of a class, each with a name that says what it checks:

```python
import io
import unittest

def overdue_fine(days_late):
    return min(max(days_late - 2, 0) * 50, 1000)

class OverdueFineTest(unittest.TestCase):
    def test_grace_period_is_free(self):
        self.assertEqual(overdue_fine(2), 0)

    def test_first_charged_day(self):
        self.assertEqual(overdue_fine(3), 50)

    def test_fine_is_capped(self):
        self.assertEqual(overdue_fine(100), 1000)

    def test_rejects_text(self):
        with self.assertRaises(TypeError):
            overdue_fine("3")

tests = unittest.defaultTestLoader.loadTestsFromTestCase(OverdueFineTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(tests)
print(result.testsRun, "tests,", len(result.failures), "failures")
```

```text
4 tests, 0 failures
```

The last three lines run the tests from inside this example. In a project, put the tests in a file whose name begins with `test`, such as `test_fines.py`, which imports the function from your program, and run them all from the terminal:

```text
$ python -m unittest
....
----------------------------------------------------------------------
Ran 4 tests in 0.000s

OK
```

The value of tests appears when the code changes. Suppose someone "simplifies" the grace period by one day. The tests notice at once:

```python
def overdue_fine(days_late):
    return min(max(days_late - 1, 0) * 50, 1000)

tests = unittest.defaultTestLoader.loadTestsFromTestCase(OverdueFineTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(tests)
for test, report in result.failures:
    print(test.id().split(".")[-1])
    print(report.strip().splitlines()[-1])
print(len(result.failures), "failures")
```

```text
test_first_charged_day
AssertionError: 100 != 50
test_grace_period_is_free
AssertionError: 50 != 0
2 failures
```

That is a **regression**, caught before anyone was charged. Good tests cover a typical case, the boundaries, invalid input and every bug you have fixed, so that it cannot quietly return. When a test fails, decide which is wrong, the code or the test, before changing either.

## Writing tests worth having

Each test should check one behaviour and be able to run on its own, in any order. A clear shape helps: set up the input, call the code, check the result. Name the test after the behaviour, so that a failure reads as a sentence about what broke, such as `test_grace_period_is_free`.

Choose cases from the rules rather than from the code. For the fine calculator, the rules mention a grace period, a daily rate and a cap, so test each side of the grace period, a day well inside the charged range and both sides of the cap. A test written by looking only at the code tends to repeat its mistakes. Test what a function promises, not how it does it, so that you can rewrite its insides without rewriting the tests.

Finally, make sure a test can fail. Before trusting a new test, break the code on purpose, or run the test before the code is written, and watch it fail for the expected reason. A test that passes no matter what gives false comfort, which is worse than none. When a bug is reported, write the failing test first, then fix the code and watch it pass. The test then stays behind as a permanent guard.

## When the fault cannot be reproduced on your desk

Some faults appear only in the real system, under real conditions of timing and load. Then the ability to record what happened becomes the difference between understanding and guessing.

> [!CASE] The resets on Mars
> Shortly after Mars Pathfinder landed in July 1997, its computer began resetting itself, losing data each time. A high-priority task that moved information around the spacecraft needed a shared resource that was sometimes held by a low-priority task collecting weather data. Before the low-priority task could finish and release it, tasks of medium priority ran ahead of it, so the important task was kept waiting, and a watchdog, finding it late, reset the computer. Engineers ran an identical system on Earth with detailed event tracing switched on until, after less than 18 hours, the reset happened again and the trace showed why. The fix was to enable priority inheritance, which lets a task holding something that a more urgent task needs borrow its priority until it lets go, and they sent that change to the spacecraft.

The episode repays study. The fault depended on exact timing, the hardest kind to reproduce. It was found by repeating the conditions with observation switched on, not by rereading the code and guessing. And the repair was possible because the system had been built so that it could be changed after deployment. Ordinary programs benefit from the same habits: log enough to see what happened, and keep a way to reproduce the conditions.

## Exercises

1. Cause a `NameError`, a `TypeError`, a `ValueError`, an `IndexError` and a `KeyError` on purpose, and read each traceback from the bottom up.
2. Write `read_age()` that keeps asking until the input is a whole number from 5 to 120, with a different message for text and for numbers out of range.
3. The function `largest` below fails for some lists. Find one, write a test that shows the failure, then fix it: `best = 0`, `for x in values: if x > best: best = x`, `return best`.
4. Write a test class for `is_leap_year` from Chapter 6 with at least four years.
5. Add logging to a program that processes returns, with `INFO` for each return and `WARNING` for any fine above £5.
6. Put `breakpoint()` inside the first version of `total_fines` and watch `total` change with `p total` and `n`.

## Summary

Syntax errors stop code before it runs, exceptions stop it while running and logic errors produce wrong answers quietly. Read tracebacks from the bottom. Catch only the exceptions you expect, keep `try` blocks small and raise clear errors when you cannot do what was asked. Debug by reproducing, narrowing and testing hypotheses, with `print`, `pdb` and logs as instruments. Unit tests record what the code should do, catch regressions and are most valuable at boundaries and wherever a bug has already been found.
