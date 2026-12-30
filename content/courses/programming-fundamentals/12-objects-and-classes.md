---
title: Objects and Classes
summary: Bundling data with the operations on it, keeping objects valid, and choosing between inheritance and composition.
practice: 105
objectives:
  - Define classes with attributes and methods and create independent objects from them.
  - Keep an object's data valid with methods and properties.
  - Use dataclasses for records and explain what equality means for objects.
  - Choose between inheritance and composition to reuse behaviour.
terms:
  - term: Class
    definition: A description of a kind of object, listing the data it holds and what it can do.
  - term: Object
    definition: A particular instance of a class, with its own data.
  - term: Attribute
    definition: A named value belonging to an object or a class.
  - term: Method
    definition: A function defined in a class and called on an object of it.
  - term: Encapsulation
    definition: Keeping an object's data behind methods that maintain its rules.
  - term: Inheritance
    definition: Defining a class that takes on the behaviour of another and adds or changes some of it.
  - term: Composition
    definition: Building an object from other objects that it holds and uses.
  - term: Polymorphism
    definition: Using objects of different classes through the same method names.
sources:
  - python-tutorial
  - python-reference
  - python-library
  - simula-turing
quiz:
  - q: In a method, what does `self` refer to?
    options:
      - The object the method was called on
      - The class itself
      - The module the class is in
      - The previous method that ran
    answer: 0
    why: In dune.lend(), self is dune, which is how each object reaches its own data.
  - q: What is the purpose of `__init__`?
    options:
      - To set up the attributes of a new object
      - To delete an object
      - To print the object
      - To import the class
    answer: 0
    why: It runs when an object is created and gives it its starting state.
  - q: "A class has `books = []` in its body and a method that appends to `self.books`. After `a.books.append(\"Dune\")` through object a, what is object b's list?"
    options:
      - "[]"
      - "None"
      - "['Dune']"
      - "An AttributeError"
    answer: 2
    why: A list in the class body is one list shared by every object. Create lists in __init__ instead.
  - q: Two objects are created from a plain class with the same values. What does == give?
    options:
      - False, because by default objects are equal only to themselves
      - True, because the values match
      - An error
      - None
    answer: 0
    why: A plain class compares identity. A dataclass, or an __eq__ method, compares the values.
  - q: Why give a property a getter but no setter?
    options:
      - So that the value is never stored
      - So that the value can be read but changed only through methods that check it
      - To make the program faster
      - Because Python requires it
    answer: 1
    why: This protects the rules of the object, such as a balance that must change only through charge and pay.
  - q: Which language introduced classes and objects in the 1960s?
    options:
      - Python
      - Simula
      - COBOL
      - FORTRAN
    answer: 1
    why: Dahl and Nygaard's Simula, designed for simulation, introduced them, and they received the Turing Award for this work.
---

So far, data and the functions that work on it have lived apart: a dictionary holding a book, and somewhere else a function that lends one. As programs grow, the two drift. Some code forgets a rule, or builds a dictionary with a key missing, or changes a count that should only change through a loan. **Classes** bring the data and its operations together, so that the rules live with the thing they govern.

## Where records fall short

A dictionary with a function beside it works until something bypasses the function or forgets the rule:

```python
def lend_record(book):
    book["loaned"] += 1

record = {"title": "Dune", "copies": 1, "loaned": 0}
lend_record(record)
lend_record(record)
print(record["copies"] - record["loaned"])
```

```text
-1
```

The library now has minus one copy of Dune. The function never checked, and even if it had, any other code could still change `loaned` directly. The rule that you cannot lend what you do not have belongs to the book itself, not to whichever function happens to handle it.

## A class and its objects

A **class** describes a kind of thing; an **object** is one of them. The class statement below says that every book has a title, a number of copies and a number on loan, and can report availability and be lent.

```python
class Book:
    def __init__(self, title, copies):
        self.title = title
        self.copies = copies
        self.loaned = 0

    def available(self):
        return self.copies - self.loaned

    def lend(self):
        if self.available() == 0:
            raise ValueError(f"no copies of {self.title} left")
        self.loaned += 1

dune = Book("Dune", 3)
emma = Book("Emma", 1)
dune.lend()
print(dune.title, dune.available())
print(emma.title, emma.available())
```

```text
Dune 2
Emma 1
```

Calling `Book("Dune", 3)` creates a new object and runs its `__init__` method to set it up. Values stored on the object, such as `self.copies`, are its **attributes**; functions defined in the class are its **methods**. Each object has its own attributes, so lending Dune leaves Emma alone.

```diagram
type: columns
title: One class, many objects
caption: The class describes the shape once; each object holds its own values.
columns:
  - title: "The class `Book`"
    items:
      - "Attributes `title`, `copies`, `loaned`"
      - "Methods `available`, `lend`"
  - title: "The object `dune`"
    items:
      - "`title` is Dune"
      - "`copies` is 3, `loaned` is 1"
  - title: "The object `emma`"
    items:
      - "`title` is Emma"
      - "`copies` is 1, `loaned` is 0"
```

## What self means

The first parameter of a method, conventionally `self`, receives the object the method was called on. `dune.lend()` is another way of writing `Book.lend(dune)`:

```python
print(Book.available(dune), type(dune).__name__, isinstance(dune, Book))
```

```text
2 Book True
```

The built-in types you have been using are classes too. `"abc".upper()` calls a method on an object of the class `str`, and your classes now behave the same way. The rules of an object are enforced where the data lives, so no caller can lend a book that is not there:

```python
emma.lend()
emma.lend()
```

```text
ValueError: no copies of Emma left
```

## Objects are shared, not copied

Assignment gives an object another name, as it did for lists. Passing an object to a function hands over the object itself, so a method called inside the function changes the caller's object:

```python
first = Book("Dune", 2)
second = first
second.lend()
print(first.available(), first is second)
```

```text
1 True
```

That is usually what you want: there is one book, and everyone should see its true state. When you need an independent copy, say for trying out a change, the `copy` module makes one, with `copy.copy` for the object itself and `copy.deepcopy` for the object and everything it holds.

## Making objects readable

Printing an object of a plain class shows only its class and memory address. Define `__repr__` to give a description useful for debugging, written, where possible, like the code that would create it:

```python
class Member:
    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return f"Member({self.name!r})"

print(Member("Amara"))
print([Member("Jonah")])
print(Member("Amara") == Member("Amara"))
```

```text
Member('Amara')
[Member('Jonah')]
False
```

The last line surprises newcomers. By default two objects are equal only if they are the very same object, whatever their attributes hold. Methods with double underscores, such as `__init__`, `__repr__` and `__eq__`, are Python's hooks: define them and your objects take part in printing, comparison and more.

There is a second method for display. `__str__` gives the friendly form that `print` uses, while `__repr__` is the precise form for programmers, used in the shell and inside lists. If you write only one, write `__repr__`, since `print` falls back to it.

```python
class Price:
    def __init__(self, pence):
        self.pence = pence

    def __str__(self):
        return f"£{self.pence / 100:.2f}"

    def __repr__(self):
        return f"Price({self.pence})"

print(Price(1999))
print([Price(50)])
```

```text
£19.99
[Price(50)]
```

## Teaching objects to compare

The double-underscore methods let your objects work with Python's operators and built-ins. `__eq__` defines what `==` means, and `__lt__`, for "less than", is all that `sorted` needs:

```python
class Reservation:
    def __init__(self, reader, day):
        self.reader = reader
        self.day = day

    def __eq__(self, other):
        if not isinstance(other, Reservation):
            return NotImplemented
        return (self.reader, self.day) == (other.reader, other.day)

    def __lt__(self, other):
        return (self.day, self.reader) < (other.day, other.reader)

queue = [Reservation("jonah", 3), Reservation("amara", 1), Reservation("al", 3)]
print([r.reader for r in sorted(queue)])
print(Reservation("al", 3) == Reservation("al", 3))
```

```text
['amara', 'al', 'jonah']
True
```

Returning `NotImplemented` for an unrelated kind of object lets Python try the other side or answer `False`, instead of failing on a missing attribute. One consequence to know: a class that defines `__eq__` but no `__hash__` cannot be put in a set or used as a dictionary key, since equal objects must have equal hashes.

## Dataclasses for records

For classes that mainly hold data, the `dataclass` decorator writes `__init__`, `__repr__` and `__eq__` for you from a list of fields:

```python
from dataclasses import dataclass, field

@dataclass
class Loan:
    title: str
    days_late: int = 0
    notes: list = field(default_factory=list)

first = Loan("Dune", 3)
second = Loan("Dune", 3)
print(first)
print(first == second, first is second)
```

```text
Loan(title='Dune', days_late=3, notes=[])
True False
```

The annotations name the fields and their expected types. `field(default_factory=list)` gives each object its own list, avoiding the shared default of Chapter 6. Compared with the dictionaries of Chapter 8, a class fixes the shape of a record in one place:

| | Dictionary | Class or dataclass |
|---|---|---|
| Shape | Any keys, added at any time | Attributes declared in one place |
| Behaviour | In separate functions | Methods beside the data |
| A mistyped name when reading | `KeyError` when that line runs | `AttributeError`, and editors can warn first |
| Suits | Data whose fields arrive from outside | Things your program has rules about |

Two options are worth knowing. Declaring a dataclass with `order=True` generates comparisons that go through the fields in order, so that sorting needs no further code. Declaring it with `frozen=True` forbids changes after creation. A frozen dataclass is safe to share between parts of a program, and because it can never change, it has a hash and can be used in sets and as a dictionary key:

```python
@dataclass(frozen=True)
class Edition:
    title: str
    year: int

editions = {Edition("Dune", 1965), Edition("Dune", 1965)}
print(len(editions))
```

```text
1
```

## Other ways to create an object

Data often arrives in another shape, such as a row from a CSV file in which everything is text. A **class method** can offer a second way of building an object, keeping the conversion next to the class it serves. It receives the class itself, conventionally named `cls`, instead of an object:

```python
class Visit:
    def __init__(self, reader, minutes):
        self.reader = reader
        self.minutes = minutes

    @classmethod
    def from_row(cls, row):
        return cls(row["reader"], int(row["minutes"]))

visit = Visit.from_row({"reader": "amara", "minutes": "45"})
print(visit.reader, visit.minutes + 15)
```

```text
amara 60
```

The rest of the program receives objects whose values already have the right types, and if the file format changes, one method changes with it.

## Shared and individual attributes

A name assigned in the class body, outside any method, is a **class attribute**, shared by all objects. That is right for constants such as a daily rate, and wrong for anything that each object should own:

```python
class Shelf:
    books = []

    def add(self, title):
        self.books.append(title)

left, right = Shelf(), Shelf()
left.add("Dune")
print(right.books)
```

```text
['Dune']
```

Both shelves share one list. Create per-object containers in `__init__`, as in `self.books = []`.

## Protecting an object's rules

An object is only trustworthy if its data cannot be changed into nonsense. By convention, an attribute starting with an underscore is private to the class. A **property** lets other code read it without being able to set it:

```python
class Account:
    def __init__(self):
        self._owed = 0

    @property
    def owed(self):
        return self._owed

    def charge(self, pence):
        if pence < 0:
            raise ValueError("a charge cannot be negative")
        self._owed += pence

    def pay(self, pence):
        if not 0 < pence <= self._owed:
            raise ValueError("payment must be between 1 and the amount owed")
        self._owed -= pence

account = Account()
account.charge(350)
account.pay(100)
print(account.owed)
account.owed = 0
```

```text
250
AttributeError: property 'owed' of 'Account' object has no setter
```

The balance can now change only through `charge` and `pay`, each of which checks its argument. This is **encapsulation**: the rest of the program asks the object to do things, rather than reaching in and rearranging its data. The underscore is a convention rather than a lock, but it tells everyone where the rules are.

## Inheritance

When one kind of thing is a special case of another, a class can **inherit** from it, taking its attributes and methods and changing what differs:

```python
class Item:
    daily_rate = 50

    def __init__(self, title):
        self.title = title

    def fine(self, days_late):
        return max(days_late, 0) * self.daily_rate

    def describe(self):
        return f"{type(self).__name__}: {self.title}"

class Film(Item):
    daily_rate = 100

class ReferenceBook(Item):
    def fine(self, days_late):
        return super().fine(days_late) + 500

for item in [Item("Emma"), Film("Arrival"), ReferenceBook("Atlas")]:
    print(item.describe(), item.fine(2))
```

```text
Item: Emma 100
Film: Arrival 200
ReferenceBook: Atlas 600
```

`Film` changes one value; `ReferenceBook` replaces a method and uses `super()` to build on the original. The loop treats all three alike, asking each for its fine and receiving the right answer for its kind. Using different classes through the same method names is **polymorphism**, and in Python it needs no shared parent: any object with a `fine` method would work in that loop.

You have been using inheritance already. `class NotEnoughCopies(Exception)` in Chapter 10 made a new kind of exception, which `except Exception` also catches because it is one. `class AccountTest(unittest.TestCase)` inherits the `assert` methods and all the machinery that runs tests. Many libraries and frameworks work this way: you subclass one of their classes and fill in the methods that describe your own case.

## Composition

Most relationships are not "is a" but "has a". A member is not a kind of list of loans; a member has loans. Building an object from others that it holds is **composition**:

```python
class Member:
    def __init__(self, name, limit=8):
        self.name = name
        self.limit = limit
        self.loans = []

    def borrow(self, item):
        if len(self.loans) >= self.limit:
            raise ValueError(f"{self.name} already has {self.limit} items")
        self.loans.append(item)

    def total_fine(self, days_late):
        return sum(item.fine(days_late) for item in self.loans)

amara = Member("Amara")
amara.borrow(Film("Arrival"))
amara.borrow(Item("Emma"))
print(amara.total_fine(3))
```

```text
450
```

`Member` knows nothing about films; it only asks each item for its fine. Prefer composition unless the new class truly can stand in anywhere the old one is used. Deep chains of inheritance are hard to follow, because the behaviour of one object is scattered over several classes.

## A worked example: the library as an object

The library itself can be an object that holds books and offers the operations a desk needs. The methods `__len__` and `__contains__` let it be used with `len` and `in`:

```python
class Library:
    def __init__(self):
        self._books = {}

    def add(self, book):
        self._books[book.title] = book

    def lend(self, title):
        if title not in self._books:
            raise KeyError(f"unknown title {title}")
        self._books[title].lend()

    def available(self):
        return [t for t, book in self._books.items() if book.available() > 0]

    def __len__(self):
        return len(self._books)

    def __contains__(self, title):
        return title in self._books

library = Library()
library.add(Book("Dune", 2))
library.add(Book("Emma", 1))
library.lend("Emma")
print(len(library), "Dune" in library, "Ulysses" in library)
print(library.available())
```

```text
2 True False
['Dune']
```

Each class has one area of responsibility. `Book` knows how many copies it has and refuses to lend more. `Library` knows which books exist and hands the request to the right one. Neither needs to know how the other stores its data, which means the library could later keep its books in a database, or a book could track which member has each copy, without changing the other class.

## Testing objects

Objects with rules are excellent things to test, because the rules say exactly what should happen. A `setUp` method runs before each test, giving every test a fresh object so that they cannot affect one another. Test what must be refused, and that a refused operation changes nothing:

```python
import io
import unittest

class AccountTest(unittest.TestCase):
    def setUp(self):
        self.account = Account()
        self.account.charge(100)

    def test_payment_reduces_amount(self):
        self.account.pay(40)
        self.assertEqual(self.account.owed, 60)

    def test_overpayment_is_refused(self):
        with self.assertRaises(ValueError):
            self.account.pay(150)
        self.assertEqual(self.account.owed, 100)

    def test_negative_charge_is_refused(self):
        with self.assertRaises(ValueError):
            self.account.charge(-5)

tests = unittest.defaultTestLoader.loadTestsFromTestCase(AccountTest)
result = unittest.TextTestRunner(stream=io.StringIO()).run(tests)
print(result.testsRun, "tests,", len(result.failures), "failures")
```

```text
3 tests, 0 failures
```

## Deciding what the classes are

A useful first pass is to describe the problem in a few sentences and underline the nouns and verbs. "A member borrows copies of a book and returns them; late returns are charged to the member's account." The nouns suggest classes, `Member`, `Book`, `Account`, and the verbs suggest methods, `borrow`, `give_back`, `charge`. Then ask of each rule which object has the information needed to enforce it. The limit on loans belongs to the member, the number of copies to the book and the balance to the account.

Not every noun deserves a class. A title is just a string, and a date is already a class that the standard library provides. Be wary, too, of a single class that knows everything, often called `LibraryManager` or `System`, which collects every method and every rule. Splitting responsibilities is what makes classes worth having. A good sign is that each class can be explained, and tested, on its own.

## Where classes came from

> [!CASE] Simula and the idea of objects
> In the 1960s Ole-Johan Dahl and Kristen Nygaard, at the Norwegian Computing Center, were designing a language for simulation: customers in queues, ships in ports, machines in factories. Each thing in a simulated world had its own data and its own behaviour, and many were of the same kind. Their language Simula, particularly Simula 67, let a programmer describe a class once, create as many objects of it as needed and define new classes that extended existing ones. The ideas passed into many later languages, including C++, Java and Python, and Dahl and Nygaard received the ACM Turing Award for 2001 for this work.

The origin explains what classes are for. They suit programs that model things with state and rules: accounts, bookings, vehicles, game pieces, documents. A function that turns one value into another needs no class around it, and Python does not ask for one. Reach for a class when several functions keep passing the same data around, or when data has rules that every change must respect.

## Exercises

1. Write a `Ticket` class with an event, a price and a sold flag, with `sell` and `refund` methods that refuse to do the wrong thing twice.
2. Rewrite the waiting list of Chapter 7 as a class `WaitingList` with `join`, `serve_next` and `__len__`.
3. Turn a record dictionary from Chapter 8 into a dataclass, and compare two equal records.
4. Give `Account` a method `history()` that returns every charge and payment, without letting the caller change the history.
5. Add a `Magazine` class with no fine at all, and check that `total_fine` works without changing `Member`.
6. For each pair, say whether inheritance or composition fits: a car and an engine; a savings account and an account; a playlist and a song.

## Summary

A class describes a kind of object; `__init__` sets up each instance, and methods act on the object passed as `self`. `__repr__` makes objects readable, and dataclasses write the routine methods for record types. Keep rules inside the class with checking methods and properties, and create lists in `__init__`, not in the class body. Inherit when the new class truly is a kind of the old one; otherwise compose. Objects with the same methods can be used in the same way, whatever their classes.
