---
title: Repetition
summary: while and for loops, the patterns that solve most repetitive problems, and how to be sure a loop will finish and count correctly.
practice: 90
objectives:
  - Choose between while and for, and write each correctly.
  - Apply the common loop patterns of counting, accumulating, searching and validating input.
  - Argue that a loop terminates by identifying what gets smaller or closer to the end each time.
  - Trace a loop by hand and avoid off-by-one errors with range.
terms:
  - term: Loop
    definition: A statement that runs a block of code repeatedly.
  - term: Iteration
    definition: One pass through the body of a loop.
  - term: Accumulator
    definition: A variable that gathers a result across iterations, such as a running total.
  - term: range
    definition: A built-in that produces a sequence of whole numbers from a start up to but not including a stop.
  - term: Infinite loop
    definition: A loop whose condition never becomes false and that never breaks out.
  - term: Off-by-one error
    definition: A loop that runs one time too many or one time too few, usually because of a boundary.
  - term: Sentinel
    definition: A special input value that signals that there is no more data.
  - term: Loop invariant
    definition: A statement that is true before every iteration and helps to show that the loop computes the right result.
sources:
  - python-tutorial
  - python-reference
  - zune
quiz:
  - q: Which numbers does `list(range(2, 10, 3))` contain?
    options:
      - 2, 5, 8
      - 2, 5, 8, 11
      - 3, 6, 9
      - 2, 4, 6, 8
    answer: 0
    why: range starts at 2 and adds 3 each time while the number is below 10.
  - q: How many times does the body of `for i in range(1, 5):` run?
    options:
      - "5"
      - "4"
      - "6"
      - "1"
    answer: 1
    why: The numbers are 1, 2, 3 and 4. The stop value is never included.
  - q: After `total = 0` and `for n in range(1, 4):` with the body `total += n`, what is total?
    options:
      - "3"
      - "10"
      - "6"
      - "4"
    answer: 2
    why: The loop adds 1, then 2, then 3.
  - q: What does `break` do inside a loop?
    options:
      - Ends the program
      - Skips the rest of this iteration and starts the next
      - Leaves the innermost loop at once
      - Restarts the loop from the beginning
    answer: 2
    why: break leaves the loop it is in and continues after it. continue is the one that moves to the next iteration.
  - q: In the Zune clock bug, why did the loop never finish?
    options:
      - The year was stored as text.
      - On day 366 of a leap year, no branch changed days, so the condition stayed true.
      - range was given a negative step.
      - break was placed outside the loop.
    answer: 1
    why: A loop can only end if each pass moves it towards the end. In one case nothing changed at all.
  - q: Which loop is the natural choice for asking a user for input until it is valid?
    options:
      - A for loop over range(10)
      - A while loop that breaks when the input passes the checks
      - A nested for loop
      - No loop, just one if statement
    answer: 1
    why: The number of attempts is not known in advance, which is what while is for.
---

Computers earn their keep by doing things many times. Sending a reminder to every borrower with an overdue book, totalling the sales of a month, searching a file for a word, asking again when a user mistypes: each is the same step applied repeatedly. A **loop** says what the step is and when to stop. Getting the step right is usually easy. Getting the stopping right is where the care goes.

## while: repeat as long as something is true

A `while` loop tests a condition and, if it is true, runs its body; then it tests again. It is the loop to use when you do not know in advance how many repetitions there will be. Paying off a balance in fixed instalments is an example, since the number of months depends on the amounts:

```python
balance = 1000
months = 0
while balance > 0:
    balance -= 150
    months += 1
print(months, balance)
```

```text
7 -50
```

The loop ran seven times. The final balance is negative because the last instalment was larger than what remained, a detail that a real program would handle, and that you only notice by checking the values at the end.

```diagram
type: cycle
caption: A while loop checks its condition before every pass, including the first, so its body may run no times at all.
steps:
  - label: Check the condition
    detail: If false, leave the loop
  - label: Run the body
    detail: The indented statements
  - label: Something changes
    detail: So that the condition can eventually become false
```

The third step is the one beginners forget. If nothing in the body moves towards making the condition false, the loop never ends:

```text
count = 1
while count <= 3:
    print(count)      # count never changes: this prints 1 for ever
```

If a program seems stuck, press Ctrl+C in the terminal to stop it. The traceback shows which line it was on, which is usually inside the loop that would not finish.

## for: once for each item

A `for` loop takes the items of a sequence one at a time and runs its body for each. It is the loop to use when you are working through a collection or repeating a known number of times. A string is a sequence of characters:

```python
for letter in "loan":
    print(letter.upper())
```

```text
L
O
A
N
```

To repeat a fixed number of times, or to work with numbers, use `range`. `range(n)` produces the numbers from 0 up to `n - 1`; `range(a, b)` from `a` up to `b - 1`; and a third argument sets the step, which may be negative. Turning a range into a list shows its contents:

```python
print(list(range(5)))
print(list(range(2, 11, 3)))
print(list(range(10, 0, -2)))
```

```text
[0, 1, 2, 3, 4]
[2, 5, 8]
[10, 8, 6, 4, 2]
```

The stop value is never included, for the same reason as with slices: `range(n)` contains exactly `n` numbers, and `range(a, b)` contains `b - a`. Forgetting this is the most common source of **off-by-one errors**. To count from 1 to 10 inclusive you need `range(1, 11)`.

A for loop can often be written as a while loop with a counter, but the for version is shorter and cannot forget to advance the counter. Prefer it whenever you can.

## Tracing a loop

The surest way to understand a loop is to trace it, writing one row for every pass. Take the instalment loop above with a smaller balance of 500:

| Pass | `balance` before | `balance` after | `months` |
|---|---|---|---|
| 1 | 500 | 350 | 1 |
| 2 | 350 | 200 | 2 |
| 3 | 200 | 50 | 3 |
| 4 | 50 | -100 | 4 |

The condition `balance > 0` is tested before each row, and the fifth test fails because the balance is -100. The loop therefore ran four times. Writing out even the first two and the last two passes of a loop is usually enough to reveal an off-by-one error: does the first pass use the first item, and does the last pass use the last one? When a loop gives a wrong answer, print the values inside it on each pass and compare them with the trace you expected. The first row where they differ is where the bug is.

## Loop patterns

A small number of patterns, combined, solve most repetitive problems. It is worth learning them by name, because recognising which one a problem needs is half the work.

| Pattern | What it keeps | Typical use |
|---|---|---|
| Count | A number that goes up when something matches | How many marks are passes? |
| Accumulate | A running total or a growing string | The sum of a day's sales |
| Best so far | The largest or smallest seen | The highest mark |
| Search | Nothing, or the first match | The first free seat |
| Validate | The latest input | Ask until the answer makes sense |

Accumulating starts from an empty value, 0 for sums, 1 for products, `""` for text, and adds to it on each pass:

```python
total = 0
for n in range(1, 101):
    total += n
print(total)
```

```text
5050
```

Finding the best so far starts from the first item and replaces it whenever something better appears. The square brackets below make a list, a collection covered in Chapter 7; `marks[1:]` is every item after the first.

```python
marks = [62, 81, 47, 90, 73]
best = marks[0]
passes = 0
for mark in marks:
    if mark >= 40:
        passes += 1
    if mark > best:
        best = mark
print(best, passes)
```

```text
90 5
```

Python has built-ins for the commonest of these, `sum`, `max`, `min` and `len`, and you should use them. Writing the loop yourself matters when the rule is your own: the highest mark among resit candidates, or the total of items that are both unpaid and overdue.

A search stops as soon as it has its answer, using `break`:

```python
for n in range(2, 100):
    if n % 7 == 0 and n % 5 == 0:
        print("First multiple of both:", n)
        break
```

```text
First multiple of both: 35
```

The statement `continue` skips the rest of the current pass and moves to the next item. It is a tidy way to set aside cases that need no work:

```python
for word in "the quick brown fox".split():
    if len(word) < 4:
        continue
    print(word)
```

```text
quick
brown
```

## Building output as you go

A loop can also build text, one piece per pass. A bar chart in plain characters is a few lines, using the repetition of strings:

```python
for day, loans in [("Mon", 14), ("Tue", 22), ("Wed", 9)]:
    bar = "#" * (loans // 2)
    print(f"{day} {bar} {loans}")
```

```text
Mon ####### 14
Tue ########### 22
Wed #### 9
```

Each pair in the list is unpacked into two names at once, `day` and `loans`, which is the same multiple assignment you met in Chapter 2.

## Asking until the answer is usable

Input from people is often wrong the first time. A `while True` loop with a `break` inside it keeps asking until the input passes your checks:

```python
# The user types: many / -3 / 4
while True:
    text = input("Copies to borrow (1-5): ")
    if text.isdigit() and 1 <= int(text) <= 5:
        break
    print("Please enter a number from 1 to 5.")
copies = int(text)
print("Borrowing", copies)
```

```text
Copies to borrow (1-5): many
Please enter a number from 1 to 5.
Copies to borrow (1-5): -3
Please enter a number from 1 to 5.
Copies to borrow (1-5): 4
Borrowing 4
```

`isdigit` is true only for text made of digits, so both "many" and "-3" are rejected before `int` is ever called; short-circuit evaluation ensures that `int(text)` runs only when it is safe. A related pattern reads items until a special **sentinel** value, such as an empty line, says that there are no more:

```python
# The user types: 12.50 / 3.20 / (nothing)
total = 0.0
count = 0
while True:
    entry = input("Price (blank to finish): ")
    if entry == "":
        break
    total += float(entry)
    count += 1
print(f"{count} items, {total:.2f} in total")
```

```text
Price (blank to finish): 12.50
Price (blank to finish): 3.20
Price (blank to finish): 
2 items, 15.70 in total
```

## Counting positions and pairing items

Sometimes you need the position of each item as well as the item. `enumerate` provides both, and `zip` walks along two sequences side by side:

```python
for position, book in enumerate(["Dune", "Emma", "Beloved"], start=1):
    print(f"{position}. {book}")

for name, mark in zip(["Amara", "Jonah"], [81, 67]):
    print(name, mark)
```

```text
1. Dune
2. Emma
3. Beloved
Amara 81
Jonah 67
```

Both are clearer and safer than managing an index by hand with `range(len(...))`, which is the habit of programmers arriving from other languages.

## Common mistakes

A few errors account for most broken loops, and each has a recognisable symptom. Setting up the accumulator inside the loop resets it on every pass, so the result is just the last item:

```python
for price in [4, 9, 2]:
    total = 0
    total += price
print(total)
```

```text
2
```

The line `total = 0` belongs before the loop. Changing the loop variable inside a `for` loop does not affect which item comes next, because `for` takes the next item from the sequence regardless:

```python
for number in range(3):
    print(number)
    number += 10
```

```text
0
1
2
```

And a `while` loop that counts up to the length of something with `<=` runs one time too many, asking for an item that does not exist:

```python
word = "cat"
position = 0
while position <= len(word):
    print(word[position])
    position += 1
```

```text
c
a
t
IndexError: string index out of range
```

A `for letter in word` loop cannot make this mistake, which is one more reason to prefer `for` when you are working through a collection.

## Loops inside loops

The body of a loop can contain another loop. The inner loop runs completely on every pass of the outer one, which is how you produce tables, compare every item with every other, or walk a grid:

```python
for row in range(1, 4):
    line = ""
    for column in range(1, 4):
        line += f"{row * column:4d}"
    print(line)
```

```text
   1   2   3
   2   4   6
   3   6   9
```

The cost multiplies: three rows of three columns is nine operations, but a thousand by a thousand is a million. When a program that was fast on test data becomes slow on real data, look first for one loop inside another. Chapter 13 returns to this.

## Choosing the loop that fits

Ask one question: do you know, before the loop starts, what it will go through? If you are processing each item of a list, each character of a string or a fixed number of rounds, the answer is yes, and a `for` loop states it directly. If you will only know when to stop by looking at what happens, the answer is no, and you need `while`. Waiting for a valid answer, halving a number until it drops below a limit and reading until a sentinel appears are all of that kind. Some problems can be written either way, and then the better version is the one in which the stopping rule is easiest to see:

```python
savings = 1000.0
years = 0
while savings < 2000:
    savings *= 1.04
    years += 1
print(years, round(savings, 2))
```

```text
18 2025.82
```

Nobody knows in advance that eighteen years are needed; the loop finds out. Growth that compounds is a good example of why a loop is worth writing even when a formula exists: the loop is easy to check by hand for the first few years and easy to change when the rule becomes more complicated, for instance when a deposit is added each year.

## Will it finish, and is it right?

Two questions are worth asking of every loop. The first is whether it terminates. Point to something that changes on every pass and cannot change for ever: the balance goes down by 150 until it is no longer positive; the range has a fixed number of items. If you cannot point to it, be suspicious. Termination is not always obvious. The following loop halves even numbers and turns odd ones into three times the number plus one. It has reached 1 for every starting value anyone has tried, but whether it does so for all of them is a famous unsolved problem, the Collatz conjecture:

```python
n, steps = 27, 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print(steps)
```

```text
111
```

The second question is whether it computes the right thing, and a **loop invariant** helps: a statement that holds before every pass. In the accumulating loop above, "`total` is the sum of all the numbers processed so far" is true before the first pass, when nothing has been processed and `total` is 0, and each pass keeps it true. When the loop ends, everything has been processed, so `total` is the sum of everything. Thinking this way turns "it seems to work" into a reason.

> [!CASE] The Zune that stopped on New Year's Eve
> On 31 December 2008, the last day of a leap year, many of Microsoft's 30-gigabyte Zune music players froze. A widely published reconstruction of the faulty clock code showed a loop converting a count of days since 1980 into a year and a day of the year. Each pass subtracted 365 days, or 366 in a leap year, but in a leap year it did so only if more than 366 days remained. On day 366 of 2008 neither branch changed anything, the loop condition stayed true, and the device spun for ever. Microsoft told owners that the problem would resolve itself when the date changed, which it did.

Here is the logic in Python, with a limit on the attempts so that it cannot spin for ever:

```python
year, days = 1980, 10593    # day 10593 is 31 December 2008
for attempt in range(1000):
    if days <= 365:
        break
    leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
    if leap:
        if days > 366:
            days -= 366
            year += 1
    else:
        days -= 365
        year += 1
print(year, days, attempt)
```

```text
2008 366 999
```

After a thousand attempts the values are exactly as they were: stuck. The repair is to compute the length of the current year once and compare with that:

```python
year, days = 1980, 10593
while True:
    leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
    length = 366 if leap else 365
    if days <= length:
        break
    days -= length
    year += 1
print(year, days)
```

```text
2008 366
```

Now every pass that does not end the loop subtracts a positive number of days, so the loop must finish. The original defect would only show on one day in every four years, which is why testing with ordinary dates would not have found it. Dates at the edges of years, and leap years in particular, belong in any test of date code.

## Exercises

1. Print the squares of the numbers from 1 to 12 in a two-column table, then the sum of the squares.
2. Write a guessing game: the program holds a secret number from 1 to 100 and tells the user "higher" or "lower" until they guess it, then reports the number of guesses.
3. Count the vowels in a sentence typed by the user, using a loop and `in`.
4. Without running it, say what `for i in range(5): if i == 2: continue; print(i)` would print if written over several lines, then check.
5. Print all the prime numbers below 100 with a loop inside a loop. Then make it stop testing a number as soon as you know it is not prime.
6. A savings account earns 4% a year. Using a while loop, find how many years it takes £1,000 to double, and state what gets closer to the stopping point on each pass.

## Summary

A `while` loop repeats as long as a condition holds, and a `for` loop runs once for each item of a sequence, with `range` supplying numbers up to but not including its stop. Counting, accumulating, tracking the best, searching with `break` and validating input cover most problems. `enumerate` and `zip` supply positions and pairs, and nested loops multiply their costs. For every loop, identify what guarantees that it ends and what is true before each pass, and test the awkward days, such as the last day of a leap year.
