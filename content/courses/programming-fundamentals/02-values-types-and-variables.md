---
title: Values, Types and Variables
summary: The kinds of data Python works with, how names refer to values, and the traps hidden in numbers and in text typed by a user.
practice: 75
objectives:
  - Identify the type of a value and predict which operations it supports.
  - Explain what assignment does and predict the values of names after a sequence of statements.
  - Convert between text and numbers safely, including text typed by a user.
  - Explain why floating-point arithmetic is approximate and choose a suitable representation for money.
terms:
  - term: Value
    definition: A piece of data a program works with, such as the number 42 or the text "library".
  - term: Type
    definition: The category of a value, which determines what can be done with it, for example int, float, str or bool.
  - term: Variable
    definition: A name that refers to a value and can later be made to refer to a different one.
  - term: Assignment
    definition: The statement, written with =, that makes a name refer to the value of an expression.
  - term: Integer
    definition: A whole number, of any size, of type int.
  - term: Floating-point number
    definition: A number with a fractional part, stored as a binary approximation, of type float.
  - term: Type conversion
    definition: Building a value of one type from a value of another, such as int("42").
  - term: None
    definition: A special value that stands for "no value", the only value of its type.
sources:
  - python-tutorial
  - python-library
  - mco-report
quiz:
  - q: What does `print(type(8 / 2))` show?
    options:
      - "<class 'int'>"
      - "<class 'float'>"
      - "<class 'str'>"
      - "4"
    answer: 1
    why: The / operator always produces a float, even when the division comes out exactly, as here where the value is 4.0.
  - q: After `a = 5`, then `b = a`, then `a = a + 1`, what is `b`?
    options:
      - "6"
      - "5"
      - "a + 1"
      - An error, because b depends on a
    answer: 1
    why: Assignment stores the value that the right-hand side has at that moment. Changing what a refers to later does not change b.
  - q: What does `print("12" + "3")` show?
    options:
      - "15"
      - "123"
      - "12 3"
      - A TypeError
    answer: 1
    why: Both values are text, so + joins them end to end. To add them as numbers, convert each with int first.
  - q: Why does `0.1 + 0.2 == 0.3` evaluate to False?
    options:
      - Python rounds addition down.
      - The == operator does not work with decimals.
      - These decimal fractions have no exact binary representation, so tiny errors appear in the sum.
      - 0.3 is stored as text.
    answer: 2
    why: Floats are stored in binary, where 0.1 and 0.2 are approximations. Compare floats with a tolerance, as math.isclose does.
  - q: What is `int(-3.7)`?
    options:
      - "-4"
      - "-3"
      - "3"
      - A ValueError
    answer: 1
    why: Converting a float to int discards the fractional part, which moves towards zero. Use round or math.floor if you want something else.
  - q: A script runs `age = input("Age? ")` and then `print(age + 1)`. What happens when the user types 19?
    options:
      - It prints 20.
      - It prints 191.
      - It raises TypeError, because age is text and 1 is a number.
      - It prints 19.
    answer: 2
    why: input always returns text. Python refuses to add text and a number rather than guess which you meant.
---

Every program is made of values moving through operations. Before you can reason about what a program does, you need to know what kinds of values exist, what each kind allows, and how the names you write are connected to them. Most of the confusing behaviour beginners meet, from `"1" + "1"` producing `"11"` to a total that is off by a fraction of a penny, comes down to these few ideas.

## Values and types

Every value has a **type**, and the type decides what the value can do. You can ask for it with the built-in function `type`:

```python
print(type(42))
print(type(3.5))
print(type("Amara"))
print(type(True))
print(type(None))
```

```text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'NoneType'>
```

The five you will use constantly are these:

| Type | Holds | Examples |
|---|---|---|
| `int` | Whole numbers of any size | `0`, `-7`, `2_000_000` |
| `float` | Numbers with a fractional part, approximately | `3.5`, `-0.25`, `1e6` |
| `str` | Text | `"Amara"`, `'42'`, `""` |
| `bool` | Truth values | `True`, `False` |
| `NoneType` | The absence of a value | `None` |

Underscores inside a number, as in `2_000_000`, are ignored by Python and help people count the zeros. `1e6` is scientific notation for one million, written as a float. `None` is worth knowing early: many functions return it when they have nothing to report, and `print` itself returns `None`.

Types matter because operators behave differently on different types. `+` adds numbers and joins text. `*` multiplies numbers, and repeats text when one side is a whole number: `"-" * 10` is a line of ten dashes. Mixing types that have no sensible meaning together is an error, which is a feature, since Python refuses to guess:

```python
print("-" * 10)
print("Books: " + 3)
```

```text
----------
TypeError: can only concatenate str (not "int") to str
```

## Names and assignment

A **variable** is a name that refers to a value. The statement `days_late = 6` evaluates the right-hand side and then makes the name `days_late` refer to the result. The `=` sign is an instruction, not a claim of equality: `count = count + 1` is perfectly sensible and means "take the current value of `count`, add one, and let `count` refer to the answer".

```python
count = 10
count = count + 1
count += 5
print(count)
```

```text
16
```

The last but one line uses **augmented assignment**: `count += 5` is shorthand for `count = count + 5`, and there are matching forms `-=`, `*=`, `/=`, `//=`, `%=` and `**=`.

Assignment copies no data. It only points a name at a value. When you write `b = a`, both names now refer to the same value, and reassigning one of them leaves the other where it was.

```diagram
type: columns
title: Names and the values they refer to
caption: Reassigning `a` moves only the name `a`. The name `b` still refers to the value it was given.
columns:
  - title: After `a = 5`
    items:
      - "`a` refers to 5"
  - title: After `b = a`
    items:
      - "`a` refers to 5"
      - "`b` refers to the same 5"
  - title: After `a = a + 1`
    items:
      - "`a` now refers to 6"
      - "`b` still refers to 5"
```

For numbers and text, which cannot be altered in place, this is the whole story. Chapter 7 returns to it for lists, which can be altered, and where two names for one list can surprise you.

Python lets you assign several names at once, which gives a neat way to swap two values without a temporary name:

```python
first, second = "north", "south"
first, second = second, first
print(first, second)
```

```text
south north
```

## Choosing names

Names may contain letters, digits and underscores, and may not begin with a digit. Case matters: `Total` and `total` are different names. A few words, such as `if`, `for`, `class` and `return`, are reserved by the language.

Good names are the cheapest documentation there is. `d` says nothing; `days_late` says what is measured and, roughly, in what unit. Where a unit could be confused, put it in the name: `timeout_seconds`, `price_pence`, `distance_km`. Python's style guide recommends lower case with underscores for variables and functions.

Avoid using the names of built-in functions, such as `str`, `list`, `sum`, `input` or `max`, for your own variables. Python allows it, and the built-in then disappears behind your value:

```text
>>> str = "hello"
>>> str(5)
TypeError: 'str' object is not callable
```

## Whole numbers and fractions

Python's integers have no fixed size. This calculation, which would overflow in many languages, simply works:

```python
print(2 ** 100)
```

```text
1267650600228229401496703205376
```

Floating-point numbers are different. They are stored in binary with a fixed number of significant digits, and most decimal fractions cannot be written exactly in binary, just as one third cannot be written exactly in decimal. The result is a small error that occasionally shows:

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
```

```text
0.30000000000000004
False
```

This is not a bug in Python; the same happens in nearly every language that uses this standard representation. Two habits deal with it. To compare floats, allow a tolerance, which `math.isclose` does for you. To display them, round at the last moment.

```python
import math

print(math.isclose(0.1 + 0.2, 0.3))
print(round(2.0 / 3, 2))
print(round(2.5), round(3.5))
```

```text
True
0.67
2 4
```

The last line surprises people: `round` sends a value exactly halfway between two integers to the even one, a convention that avoids a consistent upward drift when many values are rounded.

Money should not be kept in floats. The reliable choices are to count in the smallest unit, pence or cents, using integers, or to use the `decimal` module, which does decimal arithmetic exactly:

```python
price_pence = 1999
total_pence = price_pence * 3
print(total_pence // 100, "pounds", total_pence % 100, "pence")

from decimal import Decimal

print(Decimal("0.10") + Decimal("0.20"))
```

```text
59 pounds 97 pence
0.30
```

## Working with numbers

A handful of built-in functions and the `math` module cover most everyday arithmetic. `abs` removes a sign, `min` and `max` pick the smallest or largest of their arguments, and `divmod` returns the quotient and remainder of floor division together. The `math` module adds rounding in a chosen direction and functions such as square roots.

```python
import math

print(abs(-12), min(3, 9, 4), max(3, 9, 4))
print(divmod(135, 60))
print(math.floor(7.8), math.ceil(7.2))
print(math.sqrt(144))
```

```text
12 3 9
(2, 15)
7 8
12.0
```

Choosing the direction of rounding is a real decision, not a detail. If eggs come in boxes of six and you have 40 eggs to pack, you need `math.ceil(40 / 6)`, which is 7 boxes, because a part-filled box is still a box. If you are asking how many full boxes you can fill, you need `40 // 6`, which is 6. The same numbers give different right answers depending on the question, and no rounding function can know which question you asked.

Floats also have limited precision: about fifteen to seventeen significant digits. Beyond that, small changes vanish entirely, which matters when you add a small amount to a very large one.

```python
big = 1e16
print(big + 1 == big)
print(10**16 + 1 == 10**16)
```

```text
True
False
```

The float version cannot tell the two numbers apart; the integer version can, because integers are exact at any size. When every unit counts, as with money, identifiers and counts, use integers.

## Converting between types

You can build a value of one type from another by calling the type's name as a function. `int("42")` turns text into a number, `str(42)` turns a number into text, and `float("2.5")` reads a fraction.

```python
print(int("42") + 1)
print(str(42) + "nd Street")
print(float("2.5") * 2)
print(int(3.9), int(-3.7))
```

```text
43
42nd Street
5.0
3 -3
```

Converting a float to an integer throws away the fractional part rather than rounding. And conversion fails loudly when the text does not describe a value of that type:

```python
print(int("3.5"))
```

```text
ValueError: invalid literal for int() with base 10: '3.5'
```

The message tells you the exact text Python could not read, which is often the quickest route to the cause, such as a stray space, a currency symbol or a comma used as a decimal separator.

Converting to a truth value follows its own rules, which Chapter 4 relies on heavily. Zero, empty text and `None` count as false; every other number and every non-empty text counts as true. The last of these catches people who expect the word "False" to be false:

```python
print(bool(0), bool(""), bool(None))
print(bool(5), bool("no"), bool("False"))
```

```text
False False False
True True True
```

`bool("False")` is true because the text is not empty. To read a yes-or-no answer from a user, compare the text itself, for example `answer == "yes"`.

Python converts automatically in only a few safe cases. Adding an integer to a float produces a float, so `2 + 0.5` is `2.5`, and you rarely need to think about it. It never converts between text and numbers for you.

## Text typed by a user

The function `input` shows a prompt, waits for the user to type a line and returns what was typed, always as text, even if it looks like a number.

```python
# The user types: 19
age = input("How old are you? ")
print(age + age)
print(int(age) + 1)
```

```text
How old are you? 19
1919
20
```

The second line joins two pieces of text; the third converts first and then adds. Convert input as soon as you receive it, so that the rest of the program works with the right type. Chapter 10 shows how to handle a user who types something that cannot be converted.

## Constants and unexplained numbers

A bare number in the middle of a calculation is a question left for the reader. What is the `0.5` in `days_late * 0.5`? Why `14`? Give such values names, and write names that are meant not to change in capital letters, a convention that Python does not enforce but every reader recognises:

```python
DAILY_RATE_PENCE = 50
MAX_FINE_PENCE = 1000

days_late = 23
fine_pence = min(days_late * DAILY_RATE_PENCE, MAX_FINE_PENCE)
print(fine_pence)
```

```text
1000
```

When the library raises the daily rate, one line changes, at the top of the file, rather than every place where the number happens to appear. Just as important, nobody has to guess whether another `50` elsewhere in the program means the same thing.

## A worked example: splitting a bill

Four students share a bill of £87.50 and want to split it fairly. Dividing floats gives £21.875 each, which nobody can pay. Working in pence with integers gives an exact answer:

```python
total_pence = 8750
people = 4
share, leftover = divmod(total_pence, people)
print("Each pays", share, "pence")
print("Left over:", leftover, "pence")
```

```text
Each pays 2187 pence
Left over: 2 pence
```

The remainder is real money that somebody must pay, so the program has to decide what happens to it. A fair and simple rule is that the first `leftover` people pay one penny more: two pay £21.88 and two pay £21.87, and the four payments add up to exactly £87.50. The point is less the rule than the habit it shows. When a calculation cannot come out evenly, decide explicitly where the difference goes, and check that the parts add back to the whole:

```python
paid = (share + 1) * leftover + share * (people - leftover)
print(paid == total_pence)
```

```text
True
```

## When the types disagree

A `TypeError` almost always means that a value is not of the type you assumed. The quickest way to find out is to ask. Printing `type(x)` next to the value itself shows both what you have and what kind of thing it is, and `repr` shows text with its quotation marks, so that a stray space or a number that is really text becomes visible:

```python
reading = " 42"
print(type(reading), repr(reading))
print(int(reading) + 1)
```

```text
<class 'str'> ' 42'
43
```

Here `int` happens to forgive the leading space, but a comparison such as `reading == "42"` would fail, and the cause would be invisible in ordinary output. When data arrives from outside your program, from a user, a file or a web page, assume nothing about its type or its tidiness until you have checked.

The function `isinstance` asks the same question in a form a program can act on: `isinstance(reading, str)` is `True` here. You will use it sparingly. In most code, it is better to convert data to the right type once, where it enters the program, than to check types again and again further in.

## Numbers without units

A number in a program carries no unit. Python cannot know that one variable holds metres and another feet, and will add them without complaint.

> [!CASE] Mars Climate Orbiter
> In September 1999 NASA lost contact with the Mars Climate Orbiter as it arrived at the planet. The mishap investigation board found that the root cause lay in a piece of ground software: a file of small thruster forces was produced in pound-force seconds, while the navigation software that read it expected the metric unit, newton-seconds. Each firing was therefore treated as having about 4.45 times less effect on the trajectory than it really had, 4.45 being the conversion between the two units. The numbers were well formed and the programs ran. What was missing was a shared, checked agreement about what the numbers meant.

The lesson for your own code is modest and practical. Name values with their units, convert to one agreed unit at the point where data enters your program, and check that values are in a plausible range. A later chapter on testing shows how to make such checks run automatically.

## Exercises

1. Predict the type of each expression, then check with `type`: `7 // 2`, `7 / 7`, `"7" * 3`, `3 > 2`, `print("x")`.
2. Write a script that asks for a price in pounds and pence, such as `12.50`, and prints the price of three of them, keeping the arithmetic exact. Use `Decimal`.
3. Trace the values of `x`, `y` and `z` through `x = 2`, `y = x * 3`, `x = y - x`, `z = x * y` before running it.
4. Write a temperature converter that reads degrees Celsius and prints degrees Fahrenheit, using the formula F = C × 9/5 + 32, rounded to one decimal place.
5. Find the smallest positive whole number `n` for which `0.1 * n` does not equal `n / 10` when printed. Try values by hand in the shell and explain what you see.

## Summary

Every value has a type, which decides what operations mean: numbers add and text joins. A variable is a name pointing at a value, and assignment moves the name without copying anything. Integers are exact and unbounded; floats are binary approximations that should be compared with a tolerance and never used for money. Conversion functions turn text into numbers and fail loudly on text they cannot read, and `input` always returns text. Numbers carry no units, so your names and checks must.
