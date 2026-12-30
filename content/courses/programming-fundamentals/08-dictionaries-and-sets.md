---
title: Dictionaries and Sets
summary: Looking things up by name, counting and grouping, comparing collections, and why hashing makes all of it fast.
practice: 90
objectives:
  - Store and retrieve values by key, and decide deliberately what happens when a key is missing.
  - Count, group and index data with dictionaries.
  - Use sets for membership tests, removing duplicates and comparing collections.
  - Choose between lists, tuples, dictionaries and sets, and explain why lookup by key is fast.
terms:
  - term: Dictionary
    definition: A collection of key and value pairs in which each value is found by its key.
  - term: Key
    definition: The item used to look a value up, unique within its dictionary.
  - term: Value
    definition: What a dictionary stores under a key, which may be any object.
  - term: Set
    definition: An unordered collection of distinct items.
  - term: Hash
    definition: A number computed from a value, used to decide where to store and find it.
  - term: Hashable
    definition: Having a hash that never changes, which is required of dictionary keys and set members.
  - term: Collision
    definition: Two different keys whose hashes point to the same place in a table.
  - term: Inverted index
    definition: A mapping from each word to the documents that contain it, the core of search.
sources:
  - python-tutorial
  - python-library
  - python-reference
  - ocert
quiz:
  - q: "With `d = {\"a\": 1}`, what does `d.get(\"b\", 0)` give?"
    options:
      - "0"
      - "A KeyError"
      - "None"
      - "1"
    answer: 0
    why: get returns the second argument when the key is missing, instead of raising KeyError.
  - q: What does `{}` create?
    options:
      - An empty set
      - An empty dictionary
      - An empty tuple
      - An empty list
    answer: 1
    why: Braces alone make a dictionary. An empty set is written set().
  - q: Which of these can be used as a dictionary key?
    options:
      - '["A", 1]'
      - '("A", 1)'
      - '{"A": 1}'
      - '{"A", 1}'
    answer: 1
    why: A tuple of unchangeable items is hashable. Lists, dictionaries and sets can change, so they cannot be keys.
  - q: "In `counts[word] = counts.get(word, 0) + 1`, what is the 0 for?"
    options:
      - It gives the starting count for a word seen for the first time.
      - It resets the count on every pass.
      - It removes words that appear once.
      - It is the position of the word.
    answer: 0
    why: A new word has no entry yet, so get supplies 0 and the count becomes 1.
  - q: "What is `{1, 2, 3} & {2, 3, 4}`?"
    options:
      - "{1, 2, 3, 4}"
      - "{1, 4}"
      - "{2, 3}"
      - "{1}"
    answer: 2
    why: The ampersand gives the intersection, the items present in both sets.
  - q: Why could a single crafted web request tie up a server in the hash flooding attack?
    options:
      - It sent a file too large to store.
      - Many keys collided, so each insertion had to be compared with all the earlier ones.
      - It crashed the hash function.
      - It guessed the administrator's password.
    answer: 1
    why: With every key in the same place, the work grows with the square of the number of keys.
---

Lists find things by position. Much of the time you want to find them by name instead: the mark belonging to a student, the number of copies of a title, the settings of a user. A **dictionary** stores pairs of keys and values and finds any value from its key, however many pairs it holds. A **set** keeps only the keys, a collection of distinct items that answers membership questions instantly. Between them they solve a surprising share of everyday programming problems.

## Keys and values

A dictionary is written in braces, each key followed by a colon and its value. Square brackets look a value up, assign a new one or update an existing one.

```python
copies = {"Dune": 3, "Emma": 1}
print(copies["Dune"])
copies["Beloved"] = 2
copies["Emma"] -= 1
print(copies)
print(len(copies), "Emma" in copies, 3 in copies)
```

```text
3
{'Dune': 3, 'Emma': 0, 'Beloved': 2}
3 True False
```

`in` asks about keys, not values, which is why `3 in copies` is false even though one title has three copies. Each key appears once: assigning to an existing key replaces its value. A dictionary keeps its keys in the order in which they were added.

## When the key is missing

Asking for a key that is not there raises `KeyError`:

```python
print(copies["Ulysses"])
```

```text
KeyError: 'Ulysses'
```

That is often the right behaviour: if the key must exist, an error at once is better than a wrong answer later. When a missing key is normal, `get` returns `None`, or a value you choose, instead:

```python
print(copies.get("Ulysses"))
print(copies.get("Ulysses", 0))
print(copies.get("Dune", 0))
```

```text
None
0
3
```

To remove an entry, `pop` returns the value as it goes, and `del` simply deletes it:

```python
removed = copies.pop("Emma")
del copies["Beloved"]
print(removed, copies)
```

```text
0 {'Dune': 3}
```

## Looping over a dictionary

Looping over a dictionary visits its keys. The methods `values` and `items` give the values, or both together as pairs to unpack:

```python
fees = {"renewal": 0, "late": 50, "lost": 1500}
for name in fees:
    print(name)
for name, pence in fees.items():
    print(f"{name:<8}{pence:>6}")
print(sum(fees.values()), max(fees, key=fees.get))
```

```text
renewal
late
lost
renewal      0
late        50
lost      1500
1550 lost
```

The last line finds the key with the largest value by passing the method `fees.get` as the sorting rule, an example of a function used as a value.

## Changing a dictionary

Two dictionaries can be combined with `|`, or one updated in place with `update`. Where both have a key, the value on the right wins, which makes combining a natural way to apply a user's choices over a set of defaults:

```python
defaults = {"theme": "light", "page_size": 20, "reminders": True}
chosen = {"theme": "dark"}
settings = defaults | chosen
print(settings)
print(defaults["theme"])
```

```text
{'theme': 'dark', 'page_size': 20, 'reminders': True}
light
```

The original dictionaries are not changed by `|`, so the defaults stay the defaults. Changing a value while looping over a dictionary is fine, but adding or removing keys during the loop is not, and Python stops it:

```python
stock = {"Dune": 0, "Emma": 2}
for title in stock:
    if stock[title] == 0:
        del stock[title]
```

```text
RuntimeError: dictionary changed size during iteration
```

Loop over a copy of the keys instead, `for title in list(stock):`, or build a new dictionary with only the entries to keep:

```python
stock = {"Dune": 0, "Emma": 2}
print({title: n for title, n in stock.items() if n > 0})
```

```text
{'Emma': 2}
```

## Counting

Counting how often things occur is one of the most common jobs a dictionary does. Each new item starts at zero and is increased by one:

```python
sentence = "the cat sat on the mat with the hat"
counts = {}
for word in sentence.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)
```

```text
{'the': 3, 'cat': 1, 'sat': 1, 'on': 1, 'mat': 1, 'with': 1, 'hat': 1}
```

The standard library's `Counter` does the same in one line and adds conveniences such as finding the most frequent items:

```python
from collections import Counter

tally = Counter(sentence.split())
print(tally.most_common(2))
```

```text
[('the', 3), ('cat', 1)]
```

To report the results in order of frequency, sort the pairs rather than the dictionary. A key function that returns a tuple puts the largest counts first and breaks ties alphabetically:

```python
def by_count_then_word(pair):
    word, count = pair
    return (-count, word)

for word, count in sorted(counts.items(), key=by_count_then_word)[:3]:
    print(word, count)
```

```text
the 3
cat 1
hat 1
```

Real text needs a little preparation before counting. "The" and "the" are different keys, and so are "mat" and "mat." with a full stop. Lowering the case and stripping punctuation from each word, with `word.strip(".,!?").lower()`, before using it as a key makes the counts mean what you expect. Deciding what counts as the same word is part of the problem, and the dictionary will faithfully follow whatever rule you choose.

## Grouping and records

To gather items under headings, store a list under each key and append to it. The method `setdefault` returns the existing list, or puts an empty one there first:

```python
loans = [("Amara", "Dune"), ("Jonah", "Emma"), ("Amara", "Beloved")]
by_reader = {}
for reader, title in loans:
    by_reader.setdefault(reader, []).append(title)
print(by_reader)
```

```text
{'Amara': ['Dune', 'Beloved'], 'Jonah': ['Emma']}
```

A dictionary is also a convenient **record**, with named fields instead of numbered positions. A list of such records is the usual shape of data read from a file or received from a web service:

```python
book = {"title": "Dune", "author": "Frank Herbert", "year": 1965, "copies": 3}
print(f"{book['title']} by {book['author']} ({book['year']})")
titles = ["Dune", "Emma", "Beloved"]
print({title: len(title) for title in titles})
```

```text
Dune by Frank Herbert (1965)
{'Dune': 4, 'Emma': 4, 'Beloved': 7}
```

The last line is a **dictionary comprehension**, which builds a dictionary the way a list comprehension builds a list. Records like `book` are flexible, and that flexibility has a price: a mistyped key, such as `book["titel"]`, is only discovered when that line runs. Chapter 12 shows how classes give records a fixed shape.

## Nested data

A value can itself be a list or a dictionary, which lets one structure describe a whole collection of related things:

```python
library = {
    "B-101": {"title": "Dune", "copies": 3, "loans": ["amara"]},
    "B-102": {"title": "Emma", "copies": 1, "loans": []},
}

book = library["B-101"]
book["loans"].append("jonah")
free = book["copies"] - len(book["loans"])
print(book["title"], free)
print(library["B-101"]["loans"])
print(library.get("B-999", {}).get("title", "unknown"))
```

```text
Dune 1
['amara', 'jonah']
unknown
```

Each pair of brackets goes one level deeper. Note that `book` is another name for the inner dictionary, not a copy of it, so the new loan shows up when the same entry is reached through `library`. The last line reaches safely into something that may not exist by supplying an empty dictionary as the default at the first step.

Nesting is convenient for data that comes from files and web services, which arrive in exactly this shape. Keep it shallow in your own designs. Beyond two or three levels, a line full of brackets and keys hides what it means, and a function that names each step, or the classes of Chapter 12, will be clearer. When a structure does grow, print it with `json.dumps(library, indent=2)` from the `json` module to see its shape at a glance.

## What can be a key

A dictionary finds a key through its **hash**, a number computed from the value. The hash points almost directly to the place where the entry is kept, so the other entries need not be examined:

```diagram
type: flow
title: Finding a key in a dictionary
caption: The hash of a key points almost directly at its entry, so the others need not be examined.
steps:
  - label: Key
    detail: "`\"Dune\"`"
  - label: Hash
    detail: A number computed from the key
  - label: Slot
    detail: The number selects a place in a table
  - label: Compare
    detail: Confirm that the key found there is equal
```

For this to work, a key's hash must never change, so keys must be **hashable**. Text, numbers and tuples of hashable items qualify; lists, dictionaries and sets do not:

```python
shelf = {["A", 1]: "Dune"}
```

```text
TypeError: unhashable type: 'list'
```

A tuple does the job when a key has several parts:

```python
shelf = {("A", 1): "Dune", ("A", 2): "Emma"}
print(shelf[("A", 2)], shelf["A", 1])
```

```text
Emma Dune
```

Because of hashing, looking up a key, adding one and testing membership take about the same short time whether there are ten entries or ten million. The list method `index` must walk the list; the dictionary goes straight there.

## Why lookup stays fast

As a dictionary fills, Python moves its entries into a larger table from time to time, so that there is always spare room and collisions stay rare. An occasional insertion therefore takes longer while the table is rebuilt, but on average each operation costs about the same however large the dictionary grows. The price is memory, and it is usually well worth paying.

Hashing also follows equality. Values that compare equal must have equal hashes, so `1`, `1.0` and `True` are one and the same key:

```python
mixed = {1: "int"}
mixed[1.0] = "float"
mixed[True] = "bool"
print(mixed)
```

```text
{1: 'bool'}
```

The first key stays and its value is replaced each time. This rarely matters, except when data from different sources mixes numbers and truth values. It is a good reason to convert keys to one type, and one spelling, before storing them.

## Sets

A **set** holds distinct items, with no positions and no duplicates. Its operations are those of the mathematics lesson: intersection `&`, union `|`, difference `-` and symmetric difference `^`.

```python
amara = {"Dune", "Emma", "Beloved"}
jonah = {"Emma", "Ulysses"}
print(sorted(amara & jonah))
print(sorted(amara | jonah))
print(sorted(amara - jonah))
print(sorted(amara ^ jonah))
```

```text
['Emma']
['Beloved', 'Dune', 'Emma', 'Ulysses']
['Beloved', 'Dune']
['Beloved', 'Dune', 'Ulysses']
```

The results are sorted before printing because a set has no order of its own, and the order in which it prints can differ from one run of a program to the next. Sets also remove duplicates. If the original order matters, the keys of a dictionary keep it:

```python
visitors = ["amara", "jonah", "amara", "ngozi", "jonah"]
print(len(set(visitors)))
print(list(dict.fromkeys(visitors)))
print(type({}), type(set()))
```

```text
3
['amara', 'jonah', 'ngozi']
<class 'dict'> <class 'set'>
```

The last line records a trap: `{}` is an empty dictionary, and an empty set must be written `set()`.

Sets also answer questions that would otherwise need a loop inside a loop. Which required readings has a student not yet borrowed? Put both lists into sets and subtract. Which email addresses appear in last term's list and this term's? Intersect them. Each takes one line, and each is fast even for thousands of entries, because every membership test goes straight to its slot:

```python
required = {"Dune", "Emma", "Beloved"}
borrowed = {"Emma", "Ulysses"}
print(sorted(required - borrowed))
print(required <= borrowed)
```

```text
['Beloved', 'Dune']
False
```

The operator `<=` asks whether every item on the left is also on the right, that is, whether the student has borrowed everything required.

## Choosing a collection

| You need | Use |
|---|---|
| Items in order that you can change | list |
| A fixed group of related values | tuple |
| To find something by a name or identifier | dictionary |
| Distinct items, or quick membership tests | set |

The choice shapes the whole program. A search through a list of users for one with a given email address becomes a single lookup if users are kept in a dictionary keyed by email. Before writing a loop that searches, ask whether a dictionary or a set would make it unnecessary.

## A worked example: searching a catalogue

A search box should find every book whose title contains all the words typed. Examining every title for every search is slow for a large catalogue. Instead, build once a mapping from each word to the books that contain it, an **inverted index**:

```python
catalogue = {
    1: "The Art of Computer Programming",
    2: "The Art of War",
    3: "Computer Networks",
}

index = {}
for book_id, title in catalogue.items():
    for word in title.lower().split():
        index.setdefault(word, set()).add(book_id)

def search(query):
    matches = set(catalogue)
    for word in query.lower().split():
        matches &= index.get(word, set())
    return [catalogue[book_id] for book_id in sorted(matches)]

print(search("art"))
print(search("computer art"))
print(search("war networks"))
```

```text
['The Art of Computer Programming', 'The Art of War']
['The Art of Computer Programming']
[]
```

Each search starts with every book and keeps only those found under each word in turn. A word nobody has used gives an empty set, so the result is empty. Search engines are built on the same idea, with far more care over word forms, punctuation and ranking.

## A worked example: the returns desk

At the end of the day, the library wants to know who owes what, and who returned everything on time and deserves a thank-you message. The day's returns arrive as rows, each with a reader, a title and the number of days late:

```python
returns = [
    ("amara", "Dune", 4),
    ("jonah", "Emma", 0),
    ("amara", "Beloved", 9),
    ("ngozi", "Ulysses", 1),
]

def fine_for(days_late):
    return min(max(days_late - 2, 0) * 50, 1000)

owed = {}
punctual = set()
for reader, title, days_late in returns:
    pence = fine_for(days_late)
    if pence:
        owed[reader] = owed.get(reader, 0) + pence
    else:
        punctual.add(reader)

print(owed)
print(sorted(punctual - set(owed)))
```

```text
{'amara': 450}
['jonah', 'ngozi']
```

The dictionary gathers each reader's total, starting from zero at the first fine. The set records everyone who returned something without a fine, and the set difference removes anyone who also had a late item, so the thank-you goes only to those whose returns were all free. Summarising rows by some key is one of the commonest shapes in data work. It is what a spreadsheet's pivot table and a database's `GROUP BY` do, and the recipe is always the same: loop over the rows, choose the key, and update what is stored under it.

## When hashing is attacked

The speed of dictionaries rests on keys being spread evenly. If many keys land in the same place, each must be compared with the others, and the table behaves like a slow list.

> [!CASE] Hash flooding
> In December 2011, at the Chaos Communication Congress in Berlin, the researchers Alexander Klink and Julian Wälde showed that many web platforms were exposed to a simple attack, recorded as advisory oCERT-2011-003. Web servers put the fields of a submitted form into a hash table, and the hash functions then in use were predictable. An attacker could prepare thousands of field names that all collided, so that each new one had to be compared with every one before it. The work grew with the square of the number of fields, and a single modest request could keep a processor busy for minutes. Python added optional randomisation of text hashes in releases published in 2012 and enabled it by default from version 3.3.

Randomisation means that the hash of a piece of text differs from one run of Python to the next, so an attacker cannot prepare colliding keys in advance. It is also why the printed order of a set of strings is unpredictable. The wider lesson is that a data structure's typical speed and its worst-case speed can differ greatly, and that input chosen by someone else may aim for the worst case.

## Exercises

1. Store the prices of five items in a dictionary, ask for an item name and print its price, or a helpful message if it is not sold.
2. Count the letters in a sentence typed by the user, ignoring case and spaces, and print the three most common.
3. Given a list of `(student, course)` pairs, build a dictionary from each course to the set of students on it, and print the courses both of two students take.
4. Explain why `{(1, 2): "a"}` works and `{[1, 2]: "a"}` does not.
5. Extend the search example so that it ignores punctuation, so that "War," matches "war".
6. Write `invert(mapping)` that turns `{"Amara": "Dune", "Jonah": "Dune"}` into `{"Dune": ["Amara", "Jonah"]}`.

## Summary

Dictionaries map keys to values and find them quickly through hashing. Missing keys raise `KeyError` unless you use `get`, and `setdefault` makes grouping easy. Sets hold distinct items and compare collections with intersection, union and difference. Keys and set members must be hashable, which rules out lists. Choose the collection by the question you need to answer, and remember that average speed is not worst-case speed when others choose your input.
