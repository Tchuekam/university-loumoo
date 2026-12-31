---
title: Algorithms, Recursion and Program Design
summary: How the work of a program grows with its input, searching and sorting, functions that call themselves, and how to take a problem from description to working program.
practice: 120
objectives:
  - Compare algorithms by how their work grows with the size of the input.
  - Implement linear search, binary search and a simple sort, and know when to use the library versions.
  - Write recursive functions with a base case that every path reaches.
  - Plan a small program from a description before writing it.
terms:
  - term: Algorithm
    definition: A precise sequence of steps that solves a problem for every valid input.
  - term: Order of growth
    definition: How the work done by an algorithm increases as its input gets larger, often written in big O notation.
  - term: Linear search
    definition: Finding an item by examining the items one at a time.
  - term: Binary search
    definition: Finding an item in sorted data by repeatedly halving the part that could contain it.
  - term: Recursion
    definition: Solving a problem by having a function call itself on smaller parts of it.
  - term: Base case
    definition: The input a recursive function answers directly, without calling itself.
  - term: Memoisation
    definition: Remembering results already computed so that each is computed only once.
  - term: Overflow
    definition: A result too large for the space that holds it, which in many languages wraps round to a wrong value.
sources:
  - python-tutorial
  - python-library
  - bloch-search
quiz:
  - q: About how many comparisons does binary search need, at most, to search a million sorted items?
    options:
      - "1,000,000"
      - "1,000"
      - "20"
      - "2"
    answer: 2
    why: Each comparison halves what remains, and a million halves to one in about twenty steps.
  - q: What must be true of a list before binary search can be used on it?
    options:
      - It must contain only numbers.
      - It must be sorted.
      - It must have an even length.
      - It must contain no duplicates.
    answer: 1
    why: The method decides which half to discard by comparing with the middle item, which only works if the items are in order.
  - q: Comparing every item of a list of n items with every other takes work proportional to what?
    options:
      - "log n"
      - "n"
      - "n squared"
      - "n log n"
    answer: 2
    why: There are about n times n divided by 2 pairs, so doubling n roughly quadruples the work.
  - q: What must every recursive function have to finish?
    options:
      - A base case that the recursive calls move towards
      - A global counter
      - A while loop inside it
      - At least two recursive calls
    answer: 0
    why: Without a base case that is eventually reached, the calls continue until Python raises RecursionError.
  - q: Why is the cached version of the Fibonacci function so much faster?
    options:
      - It uses a different formula.
      - It prints less.
      - It runs on several processors.
      - Each value is computed once and then looked up.
    answer: 3
    why: The plain version recomputes the same small values hundreds of thousands of times.
  - q: What was the bug Joshua Bloch described in 2006 in binary search?
    options:
      - The list was sorted in the wrong order.
      - It used recursion without a base case.
      - The search stopped after one step.
      - Adding two large positions to find the middle could overflow a fixed-size integer.
    answer: 3
    why: In languages with fixed-size integers the sum wraps round, so the midpoint becomes negative for very large arrays.
---

You now have the materials: values, decisions, loops, functions, collections, files, tests and classes. This last chapter is about using them well. Two programs can give the same answers, one in a moment and the other after an hour. Knowing why, and knowing how to get from a problem to a design before writing code, is where programming becomes engineering.

## Counting the work

An **algorithm** is a precise method for solving a problem. To compare two of them, count the basic steps each takes as the input grows, rather than timing them on your own computer, which changes with the machine and the day. Searching a list item by item is a **linear search**:

```python
def linear_search(items, target):
    steps = 0
    for index, item in enumerate(items):
        steps += 1
        if item == target:
            return index, steps
    return None, steps

numbers = list(range(1, 1_000_001))
print(linear_search(numbers, 1_000_000))
```

```text
(999999, 1000000)
```

In the worst case, the work is proportional to the size of the list: ten times the data, ten times the steps. We write this as **O(n)**, read "order n", where n is the size of the input. The notation ignores constant factors, since what matters for large inputs is the shape of the growth.

## Halving the problem

If the list is sorted, much better is possible. Look at the middle item: if it is too small, the target can only be in the upper half; if too large, only in the lower half. Each comparison discards half of what is left. This is **binary search**, the method you use, more or less, to find a word in a dictionary.

```python
def binary_search(items, target):
    low, high = 0, len(items) - 1
    steps = 0
    while low <= high:
        steps += 1
        middle = (low + high) // 2
        if items[middle] == target:
            return middle, steps
        if items[middle] < target:
            low = middle + 1
        else:
            high = middle - 1
    return None, steps

print(binary_search(numbers, 1_000_000))
print(binary_search(numbers, 0))
```

```text
(999999, 20)
(None, 19)
```

Twenty steps instead of a million. The loop keeps a simple promise, an invariant in the sense of Chapter 5: if the target is anywhere in the list, it lies between positions `low` and `high`. Every pass shrinks that range, so the loop must end. In real programs use the standard library's `bisect` module, which is tested and fast:

```python
import bisect

marks = [35, 47, 62, 81, 90]
print(bisect.bisect_left(marks, 62), bisect.bisect_left(marks, 70))
```

```text
2 3
```

It returns the position where a value is, or where it should be inserted to keep the list in order.

## How growth differs

| Items | Halving, about | Linear | Sorting well, about | Comparing all pairs |
|---|---|---|---|---|
| 10 | 4 | 10 | 33 | 45 |
| 1,000 | 10 | 1,000 | 10,000 | 500,000 |
| 1,000,000 | 20 | 1,000,000 | 20 million | 500 billion |

For small inputs any method will do, and the clearest one is best. For large ones the order of growth dominates everything else. The last column is **quadratic**, O(n²), and typically comes from a loop inside a loop. Finding whether a list has duplicates shows the difference:

```python
def has_duplicate_slowly(items):
    comparisons = 0
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            comparisons += 1
            if items[i] == items[j]:
                return True, comparisons
    return False, comparisons

def has_duplicate(items):
    return len(set(items)) < len(items)

data = list(range(2000))
print(has_duplicate_slowly(data))
print(has_duplicate(data))
```

```text
(False, 1999000)
False
```

Two million comparisons for two thousand items, against one pass that builds a set. At a million items the first would run for hours. The fix was not a clever trick but the right data structure, which is the most common kind of speed-up.

## Measuring rather than guessing

Counting steps predicts how a program will scale; a clock tells you how long it takes today. `time.perf_counter` measures elapsed time precisely:

```python
import time

def seconds_taken(function, argument):
    start = time.perf_counter()
    function(argument)
    return time.perf_counter() - start

print(seconds_taken(has_duplicate_slowly, data) > seconds_taken(has_duplicate, data))
```

```text
True
```

For careful comparisons of small pieces of code, the `timeit` module runs them many times and reduces the noise from other activity on the computer. For a whole program, a **profiler**, such as `cProfile`, shows where the time goes. Use them before changing anything, because intuition about what is slow is often wrong. Optimising a part that takes one percent of the time can at best save one percent, however clever the change.

The cost of common operations is worth knowing by heart:

| Operation | List | Dictionary or set |
|---|---|---|
| Is this value present? | O(n) | O(1) on average |
| Add at the end | O(1) on average | O(1) on average |
| Insert or remove at the front | O(n) | Not applicable |
| Visit every item | O(n) | O(n) |

## Sorting

Sorting is a good exercise in algorithm design. **Selection sort** finds the smallest item and puts it first, then the smallest of the rest, and so on:

```python
def selection_sort(items):
    result = list(items)
    for i in range(len(result)):
        smallest = i
        for j in range(i + 1, len(result)):
            if result[j] < result[smallest]:
                smallest = j
        result[i], result[smallest] = result[smallest], result[i]
    return result

print(selection_sort([62, 35, 90, 47, 81]))
```

```text
[35, 47, 62, 81, 90]
```

It is easy to understand and quadratic. In practice, use `sorted`, which is far faster, stable and works with any key. Writing a sort yourself is for learning how sorting works, not for using in programs.

## Recursion

A function may call itself. **Recursion** suits problems that contain smaller copies of themselves. It needs a **base case**, answered directly, and a recursive case that moves towards it. The factorial of 5 is 5 times the factorial of 4, and the factorial of 1 is 1:

```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

```text
120
```

Recursion is at its best with nested data, where the depth is unknown in advance. A loop handles one level; a recursive call handles all of them:

```python
def total(values):
    result = 0
    for value in values:
        if isinstance(value, list):
            result += total(value)
        else:
            result += value
    return result

print(total([1, [2, 3], [4, [5, [6]]]]))
```

```text
21
```

Forget the base case, or never approach it, and the calls pile up until Python stops them:

```python
def forever(n):
    return forever(n + 1)

forever(0)
```

```text
RecursionError: maximum recursion depth exceeded
```

Python limits the depth to about a thousand calls by default, so for long chains, such as walking a list of a million items, use a loop.

## Recursion or a loop

Anything written recursively can also be written with a loop, sometimes with a list that keeps track of what is still to be done. Here is the nested total again, with an explicit **stack** instead of recursive calls:

```python
def total_with_stack(values):
    result = 0
    pending = list(values)
    while pending:
        value = pending.pop()
        if isinstance(value, list):
            pending.extend(value)
        else:
            result += value
    return result

print(total_with_stack([1, [2, 3], [4, [5, [6]]]]))
```

```text
21
```

The recursive version is shorter and mirrors the shape of the data. The loop has no depth limit and can handle structures nested thousands deep. Choose the recursive form when the depth is modest and it reads more clearly, and the loop when depth is unbounded or the recursion is a plain chain.

## Divide and conquer

**Merge sort** shows recursion's power. Split the list in half, sort each half by the same method and merge the two sorted halves by repeatedly taking the smaller front item. A list of one item is already sorted, which is the base case.

```diagram
type: tree
title: Merge sort splits, then merges
caption: The list is halved until each part holds one item; sorted parts are merged on the way back up.
root:
  label: "62 35 90 47"
  detail: merges to 35 47 62 90
  children:
    - label: "62 35"
      detail: merges to 35 62
      children:
        - label: "62"
        - label: "35"
    - label: "90 47"
      detail: merges to 47 90
      children:
        - label: "90"
        - label: "47"
```

```python
def merge_sort(items):
    if len(items) <= 1:
        return items
    middle = len(items) // 2
    left, right = merge_sort(items[:middle]), merge_sort(items[middle:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]

print(merge_sort([62, 35, 90, 47, 81, 35]))
```

```text
[35, 35, 47, 62, 81, 90]
```

There are about log₂ n levels of splitting and each level does about n steps of merging, which gives O(n log n), the growth of the "sorting well" column.

## Remembering answers

Some recursive functions compute the same values again and again. The naive Fibonacci function, in which each number is the sum of the two before it, is the classic example. The counter below is there only to show how much work is done:

```python
from functools import cache

calls = 0

def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(25), calls)

@cache
def fib_fast(n):
    return n if n < 2 else fib_fast(n - 1) + fib_fast(n - 2)

print(fib_fast(25), fib_fast.cache_info().misses)
```

```text
75025 242785
75025 26
```

The `@cache` line makes Python remember each result by its argument. This technique, **memoisation**, turns a quarter of a million calls into twenty-six computations. It trades memory for time and suits pure functions, those whose answer depends only on their arguments.

## A bug in the midpoint

> [!CASE] Nearly all binary searches are broken
> In June 2006 Joshua Bloch, who had written parts of Java's standard library, reported that the binary search he had written for it contained a bug that had lain in wait for about nine years. The version he had learned from, proved correct and tested in Jon Bentley's textbook Programming Pearls, had the same flaw. The midpoint was calculated as (low + high) / 2. In languages whose integers have a fixed size, the sum of two large positions can exceed the largest value and wrap round to a negative number, and the search then fails. The fault appears only with arrays of about a billion elements or more, a size that was inconceivable in the 1980s, when the book was written. Writing low + (high - low) / 2 avoids the sum altogether.

Python's integers grow as needed, so the version above is safe in Python. The wider point is not about one line: code that has worked for years has worked for the inputs it has met. When data becomes a thousand times larger than anyone imagined, the assumptions need checking again.

## When fast enough is enough

Speed matters when someone waits or when a cost is paid, and not otherwise. A script that runs once a week and finishes in two seconds needs no improvement, while a search that runs on every keystroke may need to answer in a few hundredths of a second. State the size you expect and the time you can afford before choosing a method. A list searched twenty times with fifty items in it is better left as a plain list that anyone can read than turned into an elaborate index. When you do need speed, change the method or the data structure first, since that can turn hours into seconds, and only then tune individual lines, which rarely gains more than a small factor.

## From a problem to a program

Before writing code for anything larger than an exercise, work through the problem on paper.

First, state what the program must do, with examples of input and output, including awkward ones: an empty list, a missing file, a name typed twice. Second, decide what data it keeps and in what shapes: which records, which collections, what goes in a file. Third, write down the functions or classes, with a sentence for each saying what it does, and check that each rule has a home. Fourth, build the smallest version that runs from start to finish, even if it does only one thing. Then grow it a feature at a time, running the tests after each step. Fifth, only when it is correct, look for what is slow, and measure before changing anything.

For the course project, a study planner, the data might be a list of tasks, each a dataclass with a title, a module, a due date and a done flag, saved as JSON. The functions might load and save, add a task, mark one done and list what is due soon, with a small command-line layer on top. Every part of that design can be tested on its own, and every technique in it has appeared in this course.

It helps to write the signatures and docstrings first and then fill them in. Here is one function of the planner, with its data:

```python
import datetime
from dataclasses import dataclass

@dataclass
class Task:
    title: str
    module: str
    due: datetime.date
    done: bool = False

def due_soon(tasks, today, days=7):
    """Unfinished tasks due between today and days from now, soonest first."""
    limit = today + datetime.timedelta(days=days)
    soon = [t for t in tasks if not t.done and today <= t.due <= limit]
    return sorted(soon, key=lambda task: task.due)

tasks = [
    Task("Essay", "History", datetime.date(2026, 5, 8)),
    Task("Lab report", "Physics", datetime.date(2026, 5, 4)),
    Task("Reading", "History", datetime.date(2026, 5, 20)),
]
for task in due_soon(tasks, datetime.date(2026, 5, 1)):
    print(task.due, task.title)
```

```text
2026-05-04 Lab report
2026-05-08 Essay
```

Passing `today` in, rather than asking the computer for it inside the function, is what makes this testable: a test can choose any date it likes. The docstring also forces a decision that the description left open. Tasks already overdue are not "due soon" under this rule; if they should appear, the rule and its test need to say so.

## Code that others can read

A program is read far more often than it is written, mostly by you, later, when you have forgotten how it works. Give functions and variables names that say what they mean, keep functions short enough to see at once, and follow the language's conventions, set out for Python in the style guide PEP 8, so that nothing distracts from the logic. Write comments for what the code cannot say: why a rule exists, which case an odd line handles, where a formula came from. A comment that repeats the code adds nothing and soon goes out of date.

Keep your work under version control with a tool such as Git, committing each time a small step works. You can then try an idea freely, see exactly what changed when something breaks and return to the last good state in seconds. When you are not sure whether a change made things better, the history and the tests together will tell you.

## Exercises

1. Count the steps linear and binary search take to find the first, the middle and the last item of a sorted list of 10,000 numbers.
2. Change `binary_search` to return the first position of a value that appears several times.
3. Write a recursive function that reverses a string, and one that counts the files in a folder and all its subfolders.
4. Time `has_duplicate_slowly` and `has_duplicate` with `time.perf_counter` for 1,000, 2,000 and 4,000 items, and compare the growth with the prediction.
5. Without running it, say what `merge_sort` does with an empty list, and with a list that is already sorted.
6. Write the design for the course project on one page: data, functions, file format and five example commands with their expected output.

## Summary

The cost of an algorithm is how its work grows with the input: halving is far better than scanning, and scanning far better than comparing all pairs. Binary search needs sorted data and a careful invariant; use `bisect` and `sorted` in real programs. Recursion fits nested problems and divide-and-conquer methods, provided every call moves towards a base case, and caching avoids repeated work. Design before writing: examples, data, responsibilities, a small working version, tests and then growth.
