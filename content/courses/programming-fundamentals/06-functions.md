---
title: Functions
summary: Putting steps behind a name, passing values in and getting results back, where names live, and how to design functions that are easy to test and hard to misuse.
practice: 90
objectives:
  - Define and call functions that take parameters and return values.
  - Explain the difference between printing a value and returning it.
  - Predict which value a name refers to inside and outside a function.
  - Use default and keyword arguments without falling into the mutable default trap.
  - Design small functions with one purpose, document them and check them with assertions.
terms:
  - term: Function
    definition: A named block of code that runs when it is called and can hand back a value.
  - term: Parameter
    definition: A name listed in a function's definition that receives a value when the function is called.
  - term: Argument
    definition: The value supplied for a parameter in one particular call.
  - term: Return value
    definition: What a function hands back to the code that called it, which is None if it returns nothing explicitly.
  - term: Scope
    definition: The part of a program in which a name can be used.
  - term: Local variable
    definition: A name assigned inside a function, visible only there and discarded when the call ends.
  - term: Docstring
    definition: A string at the start of a function that says what it does, shown by help and by editors.
  - term: Side effect
    definition: Anything a function does besides returning a value, such as printing, writing a file or changing an object it was given.
  - term: Assertion
    definition: A statement that checks that a condition holds and stops the program with an error if it does not.
sources:
  - python-tutorial
  - python-reference
  - pep8
  - ariane
quiz:
  - q: "A function ends with `print(n * 2)` and has no return statement. What does `x = double(4)` followed by `print(x)` show?"
    options:
      - "8, then 8"
      - "Only 8"
      - "None, then 8"
      - "8, then None"
    answer: 3
    why: Calling the function prints 8. Because nothing is returned, the value stored in x is None, which print then shows.
  - q: "In `def area(width, height):` and the call `area(3, 4)`, what are 3 and 4?"
    options:
      - Arguments
      - Local variables of the caller
      - Parameters
      - Return values
    answer: 0
    why: Parameters are the names in the definition, width and height. Arguments are the values supplied in a call.
  - q: "`total = 0` is set at the top of a file, and a function `add(n)` runs `total = n`. What is `total` after `add(5)`?"
    options:
      - "0"
      - "5"
      - "None"
      - An UnboundLocalError is raised
    answer: 0
    why: Assigning inside the function creates a new local name. The global total is untouched.
  - q: "What is printed by calling `add_hold(\"Dune\")` and then `add_hold(\"Emma\")` if the function is defined with `queue=[]` and appends to it?"
    options:
      - "['Dune'] then ['Emma']"
      - "['Emma'] then ['Emma']"
      - "['Dune'] then ['Dune', 'Emma']"
      - An error on the second call
    answer: 2
    why: The default list is created once, when the function is defined, and shared by every call that does not pass a queue.
  - q: "For `def greet(name, greeting=\"Hello\", end=\"!\"):`, which call is valid?"
    options:
      - 'greet(greeting="Hi", "Amara")'
      - "greet()"
      - 'greet("Amara", name="Jonah")'
      - 'greet("Amara", end="?")'
    answer: 3
    why: name is given by position and end by keyword. Of the others, one puts a positional argument after a keyword argument, one leaves out name and one supplies name twice.
  - q: What went wrong in the software of Ariane 501?
    options:
      - A division by zero in the engine controller
      - A loop never terminated
      - The rocket was given the wrong launch date
      - A conversion of a large floating-point number into a 16-bit integer overflowed, in code reused from Ariane 4
    answer: 3
    why: The value fitted on Ariane 4 but not on the faster trajectory of Ariane 5, and the failure of both inertial units lost the guidance.
---

As programs grow, the same few lines start to appear in more than one place, and the story the program tells gets lost in detail. A **function** solves both problems. It gathers a piece of work under a name, so that the rest of the program can ask for that work without caring how it is done. Learning to divide a program into good functions is the most important step from writing scripts to writing software.

## Defining and calling

A function is defined with the keyword `def`, a name, parentheses and a colon, followed by an indented body. Defining it does nothing visible. The body runs only when the function is **called**, by writing its name followed by parentheses.

```python
def greet():
    print("Welcome to the library.")

greet()
greet()
```

```text
Welcome to the library.
Welcome to the library.
```

The definition must run before the call, so functions are usually placed near the top of a file, above the code that uses them. A function may also call other functions, including ones defined later in the file, as long as they exist by the time it actually runs.

## Parameters and arguments

A function becomes useful when it can work with different values. The names inside the parentheses of the definition are **parameters**; the values supplied in a call are **arguments**. Each argument is matched to a parameter, by default in order.

```python
def describe_loan(title, days_late):
    print(f"{title}: {days_late} days late")

describe_loan("Dune", 3)
describe_loan(3, "Dune")
```

```text
Dune: 3 days late
3: Dune days late
```

The second call is not an error to Python, only to the reader. When two parameters have the same type, nothing warns you that they have been swapped, which is one reason to name parameters clearly and to keep their number small.

## Returning values

Most functions should compute something and hand it back, rather than print it. The `return` statement ends the function immediately and sends a value to the caller, which can store it, combine it or pass it on.

```python
def fine_for(days_late):
    if days_late <= 2:
        return 0
    return min((days_late - 2) * 50, 1000)

print(fine_for(1), fine_for(9), fine_for(60))
total = fine_for(9) + fine_for(12)
print(total)
```

```text
0 350 1000
850
```

The first `return` leaves the function early for the simple case, so the rest can assume that there is something to charge. A function with no `return` statement, or with `return` alone, gives back `None`.

```diagram
type: sequence
title: What happens during a call
caption: The caller waits while the function runs, then carries on with the value it returns.
messages:
  - from: Main program
    to: fine_for
    label: "call with `days_late = 9`"
  - from: fine_for
    to: Main program
    label: "return 350"
  - from: Main program
    to: print
    label: "call with the result"
```

A call is an expression, and Python evaluates it in a fixed order. It first works out each argument. It then creates the parameters as new local names referring to those values, and runs the body until it reaches a `return` or the end. Finally the returned value takes the place of the call, and evaluation carries on. In `total = fine_for(9) + fine_for(12)`, the first call runs to completion before the second begins, and only then are the two results added. When a result surprises you, follow this order by hand, noting what each parameter refers to in each call.

The difference between printing and returning is the source of much early confusion, because in the interactive shell both make a value appear on the screen.

| | `print(value)` | `return value` |
|---|---|---|
| Who receives it | The person looking at the terminal | The code that called the function |
| Can the program use it afterwards | No | Yes |
| Does the function stop there | No | Yes |

```python
def show_fine(days_late):
    print(fine_for(days_late))

result = show_fine(9)
print(result)
```

```text
350
None
```

A function that only prints cannot be used to work out a total, cannot be tested automatically and cannot be reused in a web page or a file. Let the functions that calculate return values, and keep printing in the small part of the program that talks to the user.

A function can return several values at once, separated by commas, which the caller can unpack into separate names:

```python
def charged_days_and_fine(days_late):
    charged = max(days_late - 2, 0)
    return charged, min(charged * 50, 1000)

charged, pence = charged_days_and_fine(9)
print(charged, pence)
```

```text
7 350
```

## Where names live

A name assigned inside a function is a **local variable**. It exists only while that call is running and is invisible from outside. Each call gets fresh locals, so two calls never interfere with each other.

```python
rate = 50

def charge(days):
    amount = days * rate
    return amount

print(charge(3))
print(amount)
```

```text
150
NameError: name 'amount' is not defined
```

The function can read `rate`, which was assigned at the top level of the file and is therefore **global**. When Python meets a name inside a function, it searches outwards, layer by layer:

```diagram
type: layers
title: Where Python looks for a name
caption: A name used inside a function is searched for from the innermost layer outwards.
layers:
  - label: Local
    detail: Names assigned in the current function
  - label: Enclosing
    detail: Names of a function that contains this one
  - label: Global
    detail: Names assigned at the top level of the file
  - label: Built-in
    detail: Names Python provides, such as print and len
```

Reading a global is allowed; assigning to it is not what it seems. An assignment anywhere in a function makes that name local for the whole function, even on lines before the assignment:

```python
count = 0

def record_loan():
    count = count + 1

record_loan()
```

```text
UnboundLocalError: cannot access local variable 'count' where it is not associated with a value
```

Python has a `global` statement that would make this work, but it is rarely the right answer. A function that quietly changes a variable elsewhere is hard to follow and hard to test, because what it does depends on history that its call does not show. Pass values in and return results instead:

```python
def record_loan(count):
    return count + 1

count = 0
count = record_loan(count)
count = record_loan(count)
print(count)
```

```text
2
```

Now everything the function depends on is visible in its parentheses, and everything it produces is visible in what it returns.

## Default and keyword arguments

A parameter can have a **default value**, used when the caller does not supply one. Callers can also name arguments, a **keyword argument**, which makes a call read like a sentence and lets them skip defaults they do not need to change.

```python
def format_price(pence, currency="£", decimals=2):
    return f"{currency}{pence / 100:.{decimals}f}"

print(format_price(1999))
print(format_price(1999, "€"))
print(format_price(1999, decimals=0))
```

```text
£19.99
€19.99
£20
```

Parameters with defaults come after those without, and in a call, positional arguments come before keyword ones. Writing them the other way round is a syntax error:

```text
>>> format_price(currency="€", 1999)
SyntaxError: positional argument follows keyword argument
```

## The mutable default trap

A default value is worked out once, when the function is defined, not each time it is called. For numbers and text this makes no difference. For values that can change, such as lists, which Chapter 7 covers properly, it produces one of Python's best-known surprises:

```python
def add_hold(title, queue=[]):
    queue.append(title)
    return queue

print(add_hold("Dune"))
print(add_hold("Emma"))
```

```text
['Dune']
['Dune', 'Emma']
```

Every call that does not pass a queue shares the same list, which remembers what earlier calls put in it. The usual remedy is to use `None` as the default and make a new list inside the function:

```python
def add_hold(title, queue=None):
    if queue is None:
        queue = []
    queue.append(title)
    return queue

print(add_hold("Dune"))
print(add_hold("Emma"))
```

```text
['Dune']
['Emma']
```

## Removing repetition

Copied code is the clearest sign that a function is missing. When the same lines appear several times with small differences, the differences become the parameters and the shared shape becomes the body:

```python
def charge_line(kind, count, price_pence):
    total = count * price_pence
    return f"{kind}: £{total / 100:.2f}"

print(charge_line("Books", 3, 200))
print(charge_line("Films", 2, 350))
print(charge_line("Games", 1, 500))
```

```text
Books: £6.00
Films: £7.00
Games: £5.00
```

The gain is more than shortness. If each line must later show a currency code, one change does it, and no copy can be forgotten, which is how copied code usually goes wrong. Judge repetition by meaning rather than appearance, though. Two rules that happen to look alike today, such as a late fine and a reservation fee, may change for different reasons tomorrow. Merging them ties them together, and the next change to one of them will require pulling them apart again.

## Designing good functions

A good function does one job that you can describe in a sentence without using "and". Its name says what the job is: a verb for actions, such as `send_reminder`, and a question for yes-or-no answers, such as `is_overdue`. Python's convention is lower case with underscores. If you find yourself adding a comment to explain what a stretch of code does, that stretch may want to be a function whose name is the comment.

Prefer functions without **side effects** where you can. A function that only takes arguments and returns a result, called a pure function, gives the same answer every time, which makes it easy to understand, to test and to reuse. Side effects are necessary, since a program must eventually print, save or send something, but keeping them in a few clearly named places makes the rest of the program far easier to trust.

A **docstring**, a string on the first line of the body, records what the function does, what its parameters mean and anything the caller must respect. Editors show it as you type, and `help` prints it.

```python
def overdue_fine(days_late, daily_rate=50, cap=1000, grace=2):
    """Return the fine in pence for an item returned days_late days late.

    The first grace days are free, and the fine never exceeds cap.
    """
    chargeable = max(days_late - grace, 0)
    return min(chargeable * daily_rate, cap)

print(overdue_fine(9))
print(overdue_fine.__doc__.splitlines()[0])
```

```text
350
Return the fine in pence for an item returned days_late days late.
```

The defaults turn the unexplained numbers of earlier examples into named settings that a caller can change. Python also lets you annotate the expected types, as in `def overdue_fine(days_late: int) -> int:`. The annotations are not enforced when the program runs, but editors and checking tools use them to warn you before you make a mistake.

## Checking a function as you write it

Because a pure function's answer depends only on its arguments, you can check it at once. An **assertion** states something that should be true and stops the program if it is not.

```python
assert overdue_fine(0) == 0
assert overdue_fine(2) == 0
assert overdue_fine(3) == 50
assert overdue_fine(22) == 1000
assert overdue_fine(100) == 1000
print("All checks passed")
```

```text
All checks passed
```

Choose the arguments at the boundaries, as in Chapter 4: the last free day, the first charged day, the first day at the cap. When an assertion fails, the message you attach tells you what was expected:

```python
assert overdue_fine(1) == 50, "one day late should cost 50p"
```

```text
AssertionError: one day late should cost 50p
```

Here the check is wrong, not the function, since the first two days are free. Both possibilities are worth considering whenever a check fails. Assertions are for catching your own mistakes during development, and Python can be told to skip them, so never use them to validate what a user types. Chapter 10 moves these checks into a separate test file that can be run with one command.

## Functions are values

A function is a value like any other: it can be given another name, stored in a list or passed to another function. Writing `shout` refers to the function itself; `shout("loan")` calls it.

```python
def shout(text):
    return text.upper() + "!"

def apply_to_each(action, items):
    for item in items:
        print(action(item))

apply_to_each(shout, ["loan", "fine"])
print(sorted(["Ngozi", "Al", "Beatrice"], key=len))
```

```text
LOAN!
FINE!
['Al', 'Ngozi', 'Beatrice']
```

The second use is the one you will meet most often. The built-in `sorted` accepts a function as its `key` and orders items by what the function returns, here their length. Chapter 7 puts this to work. A function can also call itself, which is called recursion and is the subject of part of Chapter 13.

## A worked example: a program in three functions

Here is the fine calculator from earlier chapters, divided by responsibility. One function deals with the user, one applies the rules and one turns a number into a message:

```diagram
type: flow
title: The fine program as three functions
caption: Each function has one job, and values pass from one to the next.
steps:
  - label: "`read_days`"
    detail: Asks until the user types a whole number
  - label: "`overdue_fine`"
    detail: Applies the rules and returns pence
  - label: "`describe`"
    detail: Turns pence into a sentence
```

```python
# The user types: soon / 9
def read_days(prompt):
    while True:
        text = input(prompt)
        if text.isdigit():
            return int(text)
        print("Enter a whole number of days.")

def describe(pence):
    if pence == 0:
        return "No fine."
    return f"Please pay £{pence / 100:.2f}."

days = read_days("Days late: ")
print(describe(overdue_fine(days)))
```

```text
Days late: soon
Enter a whole number of days.
Days late: 9
Please pay £3.50.
```

Each part can now be read, tested and changed on its own. If the library moves its rules to a website, `overdue_fine` and `describe` move unchanged, and only the part that asks the question is replaced.

## Reusing code and its assumptions

A function makes reuse easy, and reuse carries with it every assumption the function makes about its inputs. Those assumptions are part of what the function promises, and they need recording and checking.

> [!CASE] The loss of Ariane 501
> On 4 June 1996 the first Ariane 5 rocket left its flight path and broke up about 40 seconds after launch. The inquiry board, chaired by the mathematician Jacques-Louis Lions, reported the following month. Both inertial reference units, which told the flight computer where the rocket was pointing, had shut down. Each ran software reused from Ariane 4, in which a value related to horizontal velocity was converted from a 64-bit floating-point number into a 16-bit integer. On Ariane 4 the value always fitted. Ariane 5 gained horizontal speed much faster, the number became too large for 16 bits, and the resulting error stopped both units, which then sent diagnostic data that the flight computer treated as flight data. The function that failed served no purpose after lift-off on the new rocket.

The code did exactly what it had been written to do, for a rocket it had not been written for. A conversion that checks its range states the assumption where nobody can miss it:

```python
def to_int16(value):
    """Convert value to a signed 16-bit integer, refusing values that do not fit."""
    if not -32768 <= value <= 32767:
        raise ValueError(f"{value} does not fit in 16 bits")
    return int(value)

print(to_int16(1234.5))
print(to_int16(40000.0))
```

```text
1234
ValueError: 40000.0 does not fit in 16 bits
```

The `raise` statement, explained in Chapter 10, stops with an error of your choosing. Failing loudly is not enough on its own, since on a rocket, stopping is also a disaster. It does mean that a test on the new flight path would have found the problem on the ground, where it could be fixed.

## Exercises

1. Write `room_area(width_m, length_m)` that returns the floor area in square metres, and use it to total the area of three rooms.
2. Write `is_leap_year(year)` returning `True` or `False`, with assertions for 1900, 2000, 2024 and 2025.
3. Turn the grade chain from Chapter 4 into a function `grade(mark)`, and assert its result on both sides of every boundary.
4. Predict the output, then check it: `x = 10`, a function `def bump(x): x = x + 1; return x`, then `print(bump(x), x)`.
5. Write `read_number(prompt, low, high)` that keeps asking until the user types a whole number in the range, and use it to read both an age and a number of tickets.
6. Find a program from an earlier exercise in which one block of code does two jobs, and split it into two functions with descriptive names.

## Summary

A function gathers work under a name. Parameters receive the arguments of a call, and `return` hands a result back to the caller, which printing does not do. Names assigned inside a function are local; pass values in and return results rather than changing globals. Defaults and keywords make calls clearer, but a default is created once, so use `None` for lists and other changeable values. Small functions with one purpose, a docstring and a few assertions at the boundaries are easy to trust, and every function's assumptions deserve a written record.
