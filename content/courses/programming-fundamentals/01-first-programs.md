---
title: Your First Programs
summary: What a program is, how Python carries it out, and how to read what it tells you when something goes wrong.
practice: 60
objectives:
  - Explain what a program is and what the Python interpreter does with it.
  - Run Python both interactively and from a script file.
  - Write expressions with the arithmetic operators and predict their results.
  - Tell a syntax error, an exception and a logic error apart, and read a traceback to find the cause.
terms:
  - term: Program
    definition: A set of instructions, written in a programming language, that a computer carries out to turn inputs into outputs.
  - term: Source code
    definition: The text of a program as a person writes it, before anything runs it.
  - term: Interpreter
    definition: The program that reads Python source code and carries it out.
  - term: Script
    definition: A file of Python code that is run as a whole, conventionally with a name ending in .py.
  - term: Interactive shell
    definition: A mode of the interpreter that reads one line at a time, runs it and shows the result, also called the REPL.
  - term: Expression
    definition: A piece of code that Python evaluates to produce a value, such as 3 * 7.
  - term: Statement
    definition: An instruction that does something, such as naming a value or repeating a step.
  - term: Traceback
    definition: The report Python prints when an exception stops a program, showing where it happened and what kind it was.
sources:
  - python-tutorial
  - moth
quiz:
  - q: What does the Python interpreter do with a script?
    options:
      - It only checks the spelling and waits for you to run each line.
      - It runs all the lines at the same moment.
      - It carries out the statements in order, starting at the top of the file.
      - It rearranges the lines into the most efficient order.
    answer: 2
    why: Unless a statement says otherwise, such as a loop or a condition, Python executes a file from top to bottom, one statement at a time.
  - q: What does `print(7 + 3 * 2)` show?
    options:
      - "20"
      - "13"
      - "17"
      - "12"
    answer: 1
    why: Multiplication is done before addition, so this is 7 + 6.
  - q: Which pair of values does `print(17 // 5, 17 % 5)` show?
    options:
      - 3.4 0
      - 2 3
      - 3 2
      - 4 3
    answer: 2
    why: Floor division gives how many whole fives fit into seventeen, three, and the remainder operator gives what is left, two.
  - q: A program runs to the end without complaint but reports an average of 115.0 for the marks 70 and 90. What kind of problem is this?
    options:
      - A syntax error
      - A logic error
      - A NameError
      - No problem, since Python did not object
    answer: 1
    why: The code is valid Python and runs, but it does not compute what was intended. Only a person, or a test, can notice that.
  - q: Where should you look first in a long traceback?
    options:
      - At the first line, which names the program
      - At the middle, where most of the detail is
      - Nowhere, because running it again usually works
      - At the last line, which names the kind of error and describes it
    answer: 3
    why: The final line states what went wrong. The lines above it show the path to the place where it happened.
  - q: Which line is the best comment?
    options:
      - "# add one to days"
      - "# The library closes on Sundays, so a book due then is due on Monday"
      - "# this is a variable"
      - "# code starts here"
    answer: 1
    why: It records a reason that the code cannot say by itself. The others repeat what the reader can already see.
---

A university library charges a fine for every day a book is late. A librarian could work each fine out by hand: find the due date, count the days, multiply by the rate, and remember that there is no charge on days the library was closed. Done once, this is easy. Done two hundred times on a Monday morning, it is slow, and somebody will eventually count a day wrongly. A program does the same work from the same rules, every time, as fast as the records can be read.

Programming is the craft of writing those rules down precisely enough that a machine can follow them without any judgement of its own. The machine will not guess that you meant the obvious thing, or notice that a number is absurd, unless you have told it to check. That strictness is what makes programs reliable, and it is also why beginners spend much of their time finding out that they did not say quite what they meant. This chapter shows you how to run Python, how it evaluates what you write, and how to read its complaints, which are the most useful teacher you will have.

## What a program is

A **program** is a sequence of instructions that takes some input, does something with it and produces output. The library program takes loan records and today's date and produces a list of fines. A calculator takes numbers and an operation and produces a result. A messaging app takes what you type and what arrives from the network and produces the screen you see. The inputs and outputs differ enormously; the shape does not.

```diagram
type: flow
caption: The basic shape of a program. Much of programming is deciding exactly what happens in the middle box.
steps:
  - label: Input
    detail: Numbers, text, files, clicks, sensor readings
  - label: Program
    detail: Instructions carried out one after another
  - label: Output
    detail: Text, files, pictures, messages, actions
```

The computer itself understands only very simple instructions encoded as numbers. You will not write those. You write **source code** in a programming language, which is designed to be readable by people and unambiguous to machines. Another program, the Python **interpreter**, reads your source code and carries it out. When people say they are "running" a Python program, they mean they have handed their source code to the interpreter.

This course uses Python because its syntax stays out of the way, so you can concentrate on the ideas, and because the same language is used to build websites, analyse data, automate chores and train machine-learning models. The ideas you learn here, such as values, decisions, repetition, functions and data structures, exist in almost every programming language under similar names.

## Getting Python running

You need Python 3, version 3.10 or newer. Installers for Windows and macOS are available from python.org, and most Linux systems already include it. Open a terminal (called Terminal on macOS and Linux, and PowerShell or Command Prompt on Windows) and ask for the version:

```bash
python3 --version
```

On Windows the command is often `py` or `python` rather than `python3`. If you see a version beginning with 3, you are ready. If you see "command not found", the interpreter is either not installed or not on the list of places your terminal searches, which the installer usually offers to fix.

You also need a plain-text editor for writing files. Any code editor will do: it should show line numbers, colour the parts of your code and indent for you. A word processor will not, because it may silently replace straight quotation marks with curly ones, which Python does not understand.

## Talking to the interpreter

Type `python3` with nothing after it and you enter the **interactive shell**. It shows a prompt, `>>>`, reads a line, runs it and prints the result, then waits again. The initials REPL, for "read, evaluate, print, loop", describe exactly this. It is the quickest way to try something out.

```text
>>> 7 / 2
3.5
>>> "Amara" + " " + "Bello"
'Amara Bello'
>>> print("Amara")
Amara
>>> exit()
```

Notice the difference between the second and third lines. When you type an expression at the prompt, the shell shows you its value in the form you would type it, so text appears with quotation marks. When you call `print`, you ask for the text itself, without them. In a script there is no prompt echoing values back: nothing appears unless your code prints it.

## Writing and running a script

Anything you want to keep goes into a file. A file of Python code is called a **script**, and by convention its name ends in `.py`. Create a file called `fines.py` containing these lines:

```python
print("Library fines")
days_late = 6
daily_rate = 0.50
print("Days late:", days_late)
print("Fine in pounds:", days_late * daily_rate)
```

Run it from the same folder with `python3 fines.py`. The interpreter executes the statements from the first line to the last and prints:

```text
Library fines
Days late: 6
Fine in pounds: 3.0
```

Three things are worth noticing. The order matters: `days_late` must be given a value before the line that uses it. The function `print` accepts several items separated by commas and puts a space between them. And the fine appears as `3.0` rather than `3`, because multiplying by `0.50` produced a number with a fractional part; Chapter 2 explains the difference.

`print` has two settings that are useful early on. `sep` changes what goes between the items, and `end` changes what goes after the last one, which is normally a new line.

```python
print(2026, 9, 14, sep="-")
print("Loading", end="...")
print("done")
```

```text
2026-9-14
Loading...done
```

## Expressions and statements

An **expression** is anything Python can evaluate to a value: `42`, `days_late * daily_rate`, `"fine" + "s"`, or `print("hi")`, whose value happens to be nothing. A **statement** is a complete instruction. `days_late = 6` is a statement that attaches a name to a value. Expressions are the building blocks inside statements.

Python's arithmetic operators behave mostly as in school mathematics, with a few additions that programmers use constantly:

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` `-` `*` | Add, subtract, multiply | `6 * 7` | `42` |
| `/` | Divide, keeping the fraction | `7 / 2` | `3.5` |
| `//` | Floor division: divide and round down | `7 // 2` | `3` |
| `%` | Remainder after floor division | `7 % 2` | `1` |
| `**` | Raise to a power | `2 ** 10` | `1024` |

The usual order of operations applies: powers first, then multiplication, division, floor division and remainder, then addition and subtraction. Operators of equal rank are applied from left to right, except powers, which group from the right. Parentheses override the order, and it is good practice to add them whenever a reader might have to think about it.

```python
print(7 + 3 * 2)
print((7 + 3) * 2)
print(17 // 5, 17 % 5)
print(2 ** 3 ** 2)
```

```text
13
20
3 2
512
```

The pair `//` and `%` deserves special attention because it turns up everywhere. Seventeen books shared between five shelves put three on each with two left over. A duration of 135 minutes is `135 // 60` hours and `135 % 60` minutes. A number is even exactly when `n % 2` is zero.

## Following a program by hand

Before trusting a program, or when it does something you did not expect, step through it yourself the way the interpreter does: one statement at a time, writing down what each name holds after each line. Programmers call this **tracing**, and it is the most reliable way to find a gap between what you meant and what you wrote. Consider a script that works out the change from a payment:

```python
price = 17
paid = 50
change = paid - price
tens = change // 10
rest = change % 10
print(tens, "ten-pound notes and", rest, "pounds")
```

```text
3 ten-pound notes and 3 pounds
```

Tracing it gives a table with a row for every line that changes something:

| Line run | `price` | `paid` | `change` | `tens` | `rest` |
|---|---|---|---|---|---|
| `price = 17` | 17 | | | | |
| `paid = 50` | 17 | 50 | | | |
| `change = paid - price` | 17 | 50 | 33 | | |
| `tens = change // 10` | 17 | 50 | 33 | 3 | |
| `rest = change % 10` | 17 | 50 | 33 | 3 | 3 |

Each right-hand side is worked out using the values at that moment, and only then is the result stored under the name on the left. Nothing is recalculated later: if a line further down changed `price`, `change` would keep the value 33 until some statement assigned it again. That rule, simple as it is, explains a large share of the surprises beginners meet, and a trace table exposes each of them in a minute or two.

## Readable code

Code is read far more often than it is written, mostly by you, a few weeks later, having forgotten what you meant. Python's style guide, PEP 8, records the habits the community follows: indent with four spaces, put spaces around `=` and operators, keep lines reasonably short, and use lower-case names with underscores such as `days_late`.

A **comment** begins with `#` and runs to the end of the line. Python ignores it. A good comment explains why something is done, since the code already says what is done:

```python
daily_rate = 0.50      # set by the library committee, reviewed each September
grace_days = 2         # books returned within two days are not charged
chargeable = max(days_late - grace_days, 0)
print("Fine in pounds:", chargeable * daily_rate)
```

```text
Fine in pounds: 2.0
```

The function `max` returns the largest of its arguments, so a book only one day late is charged nothing rather than a negative amount. A comment such as `# subtract grace days from days late` would add nothing that the line does not already say.

## When things go wrong

Every programmer, at every level, spends much of their time with code that does not work. It helps to know that there are three quite different kinds of trouble.

A **syntax error** means the interpreter cannot understand the text at all. It reports the problem before running any line of the file. A missing closing quotation mark is typical:

```python
print("Hello)
```

```text
SyntaxError: unterminated string literal (detected at line 1)
```

An **exception** happens while the program is running, when an instruction cannot be carried out. Dividing by zero is one; using a name that has never been given a value is another:

```python
total = 12
print(totl)
```

```text
NameError: name 'totl' is not defined. Did you mean: 'total'?
```

When an exception stops a script, Python prints a **traceback**: the chain of calls that led to the failing line, with file names and line numbers, followed by the kind of exception and a message. Read it from the bottom. The last line says what went wrong; the line just above shows where. Recent versions of Python often suggest a fix, as here, and it is worth reading the suggestion before anything else, though it is a guess and not always right.

A **logic error** is the hardest of the three, because Python does not report it at all. The program runs and produces an answer, and the answer is wrong:

```python
# Intended: the average of two marks.
print(70 + 90 / 2)
```

```text
115.0
```

Division is done before addition, so this computes 70 plus 45. The fix is `(70 + 90) / 2`. Nothing but your own checking would have caught it, which is why you should work out what a program ought to print before you run it.

> [!CASE] The moth in the relay
> On 9 September 1947, operators of the Harvard Mark II, an electromechanical computer built from relays, traced a fault to a moth caught between the contacts of one of them. They taped the insect into the machine's log book and wrote beside it, "First actual case of bug being found". The log book is now held by the Smithsonian. The joke only works because engineers already called faults "bugs", a usage that goes back to the nineteenth century, so the moth did not give the word its meaning. It remains a good reminder that faults are an ordinary part of building machines, to be found, recorded and fixed without drama. The Smithsonian notes that the book was probably not the computing pioneer Grace Hopper's own, although she and her colleagues did much to popularise the words "bug" and "debugging".

## A way of working

A few habits will save you hours.

**Write a little, then run it.** Ten new lines with one mistake are easy to fix. A hundred new lines with several interacting mistakes are not.

**Predict before you run.** Say what you expect to see. If the output matches, you have confirmed your understanding; if it does not, you have found something worth knowing, either a bug or a gap in your picture of how Python works.

**Change one thing at a time.** If you change three things and the problem disappears, you do not know which change fixed it, or whether the other two broke something else.

**Keep the error message.** Read it in full, then search the official documentation for the exception name if you do not understand it. Copying an error into a search box without reading it usually wastes time.

The official Python tutorial covers the material of this chapter from a slightly different angle and is a good second explanation whenever something here does not click.

## Exercises

1. Run `python3 --version` on your computer and write down the result. Start the interactive shell, work out how many seconds there are in the month of October using one expression, and leave the shell.
2. Write a script `minutes.py` that prints a duration of 500 minutes as hours and minutes, using `//` and `%`. Your output should read `8 hours and 20 minutes`.
3. Predict the output of each of these, then check: `print(10 - 4 - 3)`, `print(2 * 3 ** 2)`, `print(-7 // 2)`, `print(-7 % 2)`. Explain any result that surprised you.
4. Break your script from exercise 2 on purpose in three ways: remove a parenthesis, misspell a name, and change the calculation so that it runs but gives the wrong answer. Record the message, or the lack of one, in each case.
5. Extend `fines.py` so that the fine is capped at 10 pounds however late the book is. The function `min` returns the smallest of its arguments.

## Summary

A program is a precise list of instructions that turns input into output, and the Python interpreter carries it out, line by line. The interactive shell is for trying things; scripts are for keeping them. Expressions produce values and statements do things, and the arithmetic operators include floor division and remainder alongside the familiar ones. Errors come in three kinds: syntax errors stop a program before it starts, exceptions stop it while it runs and leave a traceback to read from the bottom, and logic errors produce wrong answers quietly. Working in small steps and predicting results before running them is the fastest way to learn.
