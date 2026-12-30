---
title: Lists and Tuples
summary: Keeping many values in order, changing them safely, sorting and transforming them, and knowing when two names refer to the same list.
practice: 90
objectives:
  - Create lists and change them with the appropriate method.
  - Predict when two names refer to the same list, and copy a list when you mean to.
  - Sort, filter and transform lists with sorted, key functions and comprehensions.
  - Use tuples for fixed groups of values and unpack them into names.
terms:
  - term: List
    definition: An ordered collection of values that can be changed, written in square brackets.
  - term: Tuple
    definition: An ordered collection that cannot be changed after it is created, usually written in parentheses.
  - term: Mutable
    definition: Able to be changed in place after it is created, as lists are and strings are not.
  - term: Alias
    definition: A second name for the same object, so that a change made through one name is visible through the other.
  - term: Shallow copy
    definition: A new list holding the same items, so that items which are themselves lists are still shared.
  - term: List comprehension
    definition: An expression that builds a list from another sequence, optionally keeping only some items.
  - term: Stable sort
    definition: A sort that keeps items with equal keys in their original order, as Python's does.
  - term: Unpacking
    definition: Assigning the items of a sequence to several names in one statement.
sources:
  - python-tutorial
  - python-library
  - cisa-heartbleed
quiz:
  - q: "After `a = [1, 2]`, `b = a` and `b.append(3)`, what is `a`?"
    options:
      - "[1, 2]"
      - "[3]"
      - "[1, 2, 3]"
      - "An error, because a was not changed"
    answer: 2
    why: b = a gives the same list a second name, so appending through b changes the list that a refers to.
  - q: "What does `result = [3, 1, 2].sort()` leave in result?"
    options:
      - "None"
      - "[1, 2, 3]"
      - "[3, 1, 2]"
      - "A TypeError is raised"
    answer: 0
    why: sort changes the list in place and returns None. Use sorted to get a new list back.
  - q: Which of these creates a tuple containing exactly one item?
    options:
      - "(5)"
      - "[5]"
      - "tuple(5)"
      - "(5,)"
    answer: 3
    why: The comma makes the tuple. Parentheses alone only group an expression, and tuple(5) fails because 5 is not a sequence.
  - q: "What is `[x * x for x in range(4) if x % 2 == 0]`?"
    options:
      - "[1, 9]"
      - "[0, 4]"
      - "[0, 1, 4, 9]"
      - "[0, 2]"
    answer: 1
    why: The even numbers in range(4) are 0 and 2, and their squares are 0 and 4.
  - q: Why can removing items from a list inside a for loop over that list skip some of them?
    options:
      - Removing an item ends the loop.
      - Python copies the list before looping.
      - Later items shift into positions the loop has already passed.
      - remove only works on the last item.
    answer: 2
    why: The loop keeps track of a position. After a removal everything moves down one place, so the next item is stepped over.
  - q: What was the underlying mistake in the Heartbleed flaw?
    options:
      - Passwords were stored as plain text.
      - A length stated by the other side was trusted without checking it against the data received.
      - The encryption algorithm was too weak.
      - A loop never terminated.
    answer: 1
    why: The server sent back as many bytes as the request claimed, reading far past the real data.
---

A program rarely deals with one of anything. It handles the books on loan, the marks of a class, the lines of a file, the people waiting for a study room. A **list** keeps any number of values in order under a single name and lets you add, remove and rearrange them. A **tuple** is its fixed-size companion. Together with the dictionaries of the next chapter, they are how programs hold the shape of the data they work with.

## Making lists

A list is written with square brackets, the items separated by commas. It can hold values of any type, though a list usually holds many things of the same kind. An empty list is `[]`, which is often where a program starts before it collects results, and `list` turns other sequences, such as strings and ranges, into lists.

```python
books = ["Dune", "Emma", "Beloved"]
marks = [62, 81, 47]
print(len(books), books[0], books[-1])
print(books[1:])
print("Emma" in books, "Ulysses" in books)
print(list("loan"))
```

```text
3 Dune Beloved
['Emma', 'Beloved']
True False
['l', 'o', 'a', 'n']
```

Indexing, negative indexes, slicing, `len` and `in` work exactly as they do for strings. The difference is what comes next: a list can be changed.

## Changing a list

Lists are **mutable**. You can replace an item by assigning to its position, and a set of methods adds, removes and reorders items in place.

| Operation | What it does | What it returns |
|---|---|---|
| `items.append(x)` | Adds `x` at the end | `None` |
| `items.insert(i, x)` | Inserts `x` before position `i` | `None` |
| `items.extend(other)` | Adds every item of `other` | `None` |
| `items.remove(x)` | Removes the first `x`, or raises an error | `None` |
| `items.pop()` or `items.pop(i)` | Removes the last item, or item `i` | The item removed |
| `items.index(x)` | Finds the first `x` | Its position |
| `items.sort()` | Sorts the list in place | `None` |

```python
loans = ["Dune"]
loans.append("Emma")
loans.insert(0, "Beloved")
loans[1] = "Dune (reserved)"
print(loans)
returned = loans.pop()
loans.remove("Beloved")
print(returned, loans)
```

```text
['Beloved', 'Dune (reserved)', 'Emma']
Emma ['Dune (reserved)']
```

Notice the last column of the table. Methods that change a list return `None`, a deliberate signal that the change happened to the list itself. Assigning the result throws the list away:

```python
loans = ["Emma", "Dune"]
loans = loans.append("Beloved")
print(loans)
```

```text
None
```

Adding and removing at the end of a list is quick however long the list is. Inserting or removing at the front means shifting every other item along, which grows slower as the list grows. A list works well as a **stack**, where the last item added is the first removed. For a **queue**, where people leave from the front, the standard library provides `deque`:

```python
from collections import deque

queue = deque(["Amara", "Jonah"])
queue.append("Ngozi")
print(queue.popleft())
print(list(queue))
```

```text
Amara
['Jonah', 'Ngozi']
```

## Searching a list

`in` says whether a value is present, `index` where it first appears and `count` how often. Questions about a condition rather than an exact value are answered by `any` and `all`, which test each item in turn. They are written like a comprehension without the square brackets, and they stop as soon as the answer is known.

```python
marks = [81, 35, 67, 22, 92]
print(marks.index(67), marks.count(92))
print(any(mark < 40 for mark in marks))
print(all(mark >= 20 for mark in marks))

first_fail = None
for mark in marks:
    if mark < 40:
        first_fail = mark
        break
print(first_fail)
```

```text
2 1
True
True
35
```

An empty list is worth a thought here: `any` of nothing is `False`, and `all` of nothing is `True`. A check that "all loans have been returned" passes for someone with no loans at all, which is usually right and occasionally not.

All of these look at items one by one from the start, so finding something in a list of a million items can take a million comparisons. That is fine for a few hundred items and searched once. When a program looks things up repeatedly in a large collection, the dictionaries and sets of the next chapter do it almost instantly.

## One list or two

Assignment never copies a list. It gives the same list another name, an **alias**.

```python
waiting = ["Amara", "Jonah"]
today = waiting
today.append("Ngozi")
print(waiting)
```

```text
['Amara', 'Jonah', 'Ngozi']
```

If you meant to keep the original unchanged, make a copy with `waiting.copy()`, `list(waiting)` or the slice `waiting[:]`.

```diagram
type: columns
title: Two names for one list, or two lists
caption: Assignment adds a second name; copying creates a second list.
columns:
  - title: After `today = waiting`
    items:
      - "One list with two names"
      - "A change through either name is seen through both"
  - title: After `today = waiting.copy()`
    items:
      - "Two separate lists"
      - "A change to one leaves the other alone"
```

The same rule governs functions. A parameter receives the same list the caller has, not a copy. A method such as `append` inside the function therefore changes the caller's list, while assigning a new value to the parameter only moves the local name:

```python
def add_fine(fines, amount):
    fines.append(amount)

def clear_fines(fines):
    fines = []

account = [50]
add_fine(account, 200)
clear_fines(account)
print(account)
```

```text
[50, 200]
```

Changing a list that was passed in is a side effect. It is sometimes exactly what you want, but the function's name and docstring should say so, and a function whose name suggests that it only calculates should never do it.

## Lists of lists

An item of a list can be another list, which represents a table or a grid. Two indexes pick a row and then a column:

```python
seats = [["free", "taken"], ["free", "free"]]
print(seats[0][1], len(seats), len(seats[0]))
```

```text
taken 2 2
```

To visit every seat, loop over the rows and then over each row. The outer loop hands over whole rows and the inner loop the seats within one of them, so no indexes are needed at all:

```python
free = 0
for row in seats:
    for seat in row:
        if seat == "free":
            free += 1
print(free)
```

```text
3
```

Building a grid with multiplication looks neat and is wrong, because it repeats the same inner list rather than making new ones:

```python
grid = [[0] * 3] * 3
grid[0][0] = 1
print(grid)

grid = [[0] * 3 for _ in range(3)]
grid[0][0] = 1
print(grid)
```

```text
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

The second form creates a new row on each pass; the underscore is a name by convention for a value that is not used. For the same reason, a **shallow copy** of a list of lists copies only the outer list. The function `copy.deepcopy` copies the inner ones too.

## Changing a list while looping over it

A `for` loop over a list walks along its positions. Removing items during the walk shifts later items back, and the loop steps over one of them:

```python
marks = [30, 35, 80, 20]
for mark in marks:
    if mark < 40:
        marks.remove(mark)
print(marks)
```

```text
[35, 80]
```

The mark of 35 survived because it moved into the place the loop had just left. Do not change the length of a list you are looping over. Build a new one instead.

## Comprehensions

Building one list from another is so common that Python has a compact form for it, the **list comprehension**. It reads as "this expression, for each item, if this condition holds".

```python
marks = [81, 35, 67, 22, 92]
passing = [mark for mark in marks if mark >= 40]
boosted = [min(mark + 5, 100) for mark in marks]
print(passing)
print(boosted)
print(sum(passing) / len(passing), max(marks), min(marks))
```

```text
[81, 67, 92]
[86, 40, 72, 27, 97]
80.0 92 22
```

A comprehension says what the new list contains without the bookkeeping of creating an empty list and appending to it. Keep them short. When the rule needs several steps or nested conditions, an ordinary loop is clearer.

## Choosing between a loop and a comprehension

Both produce the same list, and the choice is about the reader. A comprehension suits a single transformation with a single condition, and reads as a description of the result. A loop suits work with several steps, a running total, an early exit or a message for some items. A comprehension used only for its side effects, such as printing each item, builds a list of `None` values that nobody wants; write a plain loop instead.

```python
titles = ["  dune", "EMMA ", "beloved"]
tidy = [title.strip().title() for title in titles]
print(tidy)
```

```text
['Dune', 'Emma', 'Beloved']
```

The same three steps of cleaning, written as a loop, would take four lines and say less. Note that each string method returns a new string, so the original `titles` list is untouched.

## Tuples and unpacking

A **tuple** is an ordered collection that cannot be changed. It is usually written in parentheses, and it is the comma, not the parentheses, that makes it: `(5,)` is a tuple of one item, while `(5)` is just the number five.

```python
point = (3, 4)
point[0] = 5
```

```text
TypeError: 'tuple' object does not support item assignment
```

| | List | Tuple |
|---|---|---|
| Written | `["a", "b"]` | `("a", "b")` |
| Can be changed | Yes | No |
| Typical use | Any number of items of the same kind | A fixed group of related values |
| Can be a dictionary key | No | Yes, if its items can be |

A tuple suits a record whose positions have meanings, such as a name and a mark. **Unpacking** gives those positions names, and a starred name collects whatever is left over:

```python
record = ("Amara", 81)
name, mark = record
first, *middle, last = [10, 20, 30, 40]
print(name, mark)
print(first, middle, last)
```

```text
Amara 81
10 [20, 30] 40
```

This is what happens when a function returns two values: it returns one tuple, which the caller unpacks. It is also why `for name, mark in results` works over a list of pairs.

## Sorting

`items.sort()` rearranges a list in place; `sorted(items)` returns a new sorted list and leaves the original alone. Both accept `reverse=True` and a `key` function, which computes from each item the value to compare.

```python
def mark_of(record):
    name, mark = record
    return mark

results = [("Amara", 81), ("Jonah", 67), ("Ngozi", 92), ("Al", 67)]
ranked = sorted(results, key=mark_of, reverse=True)
for position, (name, mark) in enumerate(ranked, start=1):
    print(position, name, mark)
```

```text
1 Ngozi 92
2 Amara 81
3 Jonah 67
4 Al 67
```

Python's sort is **stable**: Jonah and Al, with equal marks, stay in their original order. When ties should be broken by another rule, make the key a tuple. Tuples are compared item by item, so this sorts by mark from highest to lowest and then by name:

```python
def by_mark_then_name(record):
    name, mark = record
    return (-mark, name)

print(sorted(results, key=by_mark_then_name))
```

```text
[('Ngozi', 92), ('Amara', 81), ('Al', 67), ('Jonah', 67)]
```

For a short key used once, Python allows an unnamed function written with `lambda`, as in `sorted(results, key=lambda record: record[1])`. A named function is usually easier to read.

## Summarising a list of numbers

The built-ins `sum`, `min` and `max` answer the common questions, and dividing the sum by the length gives the mean. The mean can mislead when one value is far from the rest. The **median**, the middle value once the numbers are in order, is often a better description of the typical case:

```python
def median(values):
    ordered = sorted(values)
    middle = len(ordered) // 2
    if len(ordered) % 2 == 1:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2

fines = [0, 50, 100, 150, 5000]
print(sum(fines) / len(fines), median(fines))
print(median([4, 1, 3, 2]))
```

```text
1060.0 100
2.5
```

One lost reference book lifts the mean fine above a thousand pence, although four borrowers in five owe 150 or less. The function sorts a copy, so the caller's list keeps its order, and it assumes the list is not empty. The standard library's `statistics` module provides `mean` and `median` ready made; writing them once shows what they do.

## A worked example: a waiting list

A study room is booked, and people queue for it. The rules are simple: joining twice must not give two places, the person at the front goes next, and an empty queue is not an error.

```python
def join_queue(people, name):
    """Add name to the end of people unless already there; return the position."""
    if name not in people:
        people.append(name)
    return people.index(name) + 1

def serve_next(people):
    """Remove and return the first person, or None if nobody is waiting."""
    if not people:
        return None
    return people.pop(0)

waiting_list = []
print(join_queue(waiting_list, "Amara"))
print(join_queue(waiting_list, "Jonah"))
print(join_queue(waiting_list, "Amara"))
print(serve_next(waiting_list), waiting_list)
```

```text
1
2
1
Amara ['Jonah']
```

Each decision in the problem statement is visible in the code. The duplicate check is one line; the empty case returns `None`, which the caller must handle; and both functions say in their docstrings that they change the list. `pop(0)` shifts every remaining name, which is perfectly fine for a study room and not for a server handling thousands of requests a second, where `deque` would be the right choice. Test it with the awkward cases: serving an empty queue, and joining again after being served.

## Trusting the length

A list knows its own length, and asking for a position beyond it raises `IndexError`. Much of the software underneath Python is written in languages where nothing checks that, and reading past the end of a buffer simply returns whatever is in memory next.

> [!CASE] Heartbleed
> In April 2014 a serious flaw was disclosed in OpenSSL, a library used by a large share of the web to encrypt connections. A "heartbeat" message asks the other side to confirm it is still there by sending some data, stating its length, and receiving the same data back. The affected code, in versions 1.0.1 to 1.0.1f, did not check the stated length against the data actually received. A request could claim up to 64 kilobytes while containing almost nothing, and the reply was filled with whatever lay in the server's memory beyond it, which could include passwords and private keys. Version 1.0.1g fixed the check.

The logic is easy to imitate, with a list standing in for memory:

```python
memory = list("bird") + list("|key=9f3a|pw=hunter2")

def reply(claimed_length):
    return "".join(memory[:claimed_length])

print(reply(4))
print(reply(20))
```

```text
bird
bird|key=9f3a|pw=hun
```

The request's own data was four characters long, and the second reply handed out sixteen characters that belonged to someone else. The defence is to compare what a message claims with what it contains, and to refuse when they disagree:

```python
def reply_checked(payload, claimed_length):
    if claimed_length != len(payload):
        return None
    return payload

print(reply_checked("bird", 4))
print(reply_checked("bird", 20))
```

```text
bird
None
```

The lesson applies far beyond memory: a length, a count, a price or a user's identity that arrives from outside is a claim, and it should be checked against what you know.

## Exercises

1. Start with an empty list of study-room bookings. Add three names, insert one at the front, remove one by name, and print the list after each step.
2. Write `second_largest(numbers)` that returns the second largest value without changing the list it is given.
3. Explain, then check, what `a = [[1], [2]]; b = a.copy(); b[0].append(9)` does to `a`.
4. Given a list of prices, use comprehensions to make the list of prices above £10 and the list of all prices with a 20% discount, rounded to two places.
5. Sort a list of `(title, author, year)` tuples by author and then by year.
6. Write `remove_all(items, value)` that returns a new list without any occurrence of `value`, and check it on a list with two in a row.

## Summary

Lists hold ordered, changeable collections: methods add, remove and sort in place and return `None`. Assignment and argument passing share a list rather than copying it, and a shallow copy still shares inner lists. Do not change a list's length while looping over it; build a new one, often with a comprehension. Tuples group a fixed set of values and unpack into names. `sorted` with a key orders data by any rule, stably. A claimed length or size from outside your program should always be checked against the data itself.
