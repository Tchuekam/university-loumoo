---
title: Working with Text
summary: Strings, their positions and slices, the methods that clean and split them, formatting output, and the ways text comparisons differ from what people expect.
practice: 75
objectives:
  - Index and slice strings, and predict the result without running the code.
  - Clean, split, join and search text with string methods.
  - Format numbers and columns with f-strings.
  - Explain how Python orders and encodes text, and avoid the mistakes that follow from it.
terms:
  - term: String
    definition: A sequence of characters, the type str, written between quotation marks.
  - term: Index
    definition: The position of a character in a string, counted from 0 at the start or from -1 at the end.
  - term: Slice
    definition: A part of a string chosen by a start, a stop that is not included, and an optional step.
  - term: Method
    definition: A function that belongs to a value and is called with a dot, such as name.upper().
  - term: Immutable
    definition: Unable to be changed after it is created. Methods on strings return new strings.
  - term: f-string
    definition: A string written with a leading f in which expressions in braces are replaced by their values.
  - term: Code point
    definition: The number that Unicode assigns to a character, such as 65 for the letter A.
  - term: Encoding
    definition: A rule for turning characters into bytes, of which UTF-8 is the one used almost everywhere.
sources:
  - python-tutorial
  - python-library
  - y2k
quiz:
  - q: For `word = "library"`, what is `word[1]`?
    options:
      - "l"
      - "i"
      - "b"
      - "y"
    answer: 1
    why: Positions are counted from zero, so index 0 is l and index 1 is i.
  - q: What is `"library"[0:3]`?
    options:
      - "libr"
      - "ibr"
      - "lib"
      - "ary"
    answer: 2
    why: A slice includes the start position and excludes the stop position, giving positions 0, 1 and 2.
  - q: After `name = "amara"` and `name.upper()`, what does `print(name)` show?
    options:
      - amara
      - AMARA
      - Amara
      - An error
    answer: 0
    why: Strings cannot be changed. upper returns a new string, which is discarded here because nothing is assigned to it.
  - q: What does `print("10" < "9")` show?
    options:
      - "False"
      - "10"
      - A TypeError
      - "True"
    answer: 3
    why: Text is compared character by character, and the character 1 comes before 9. Convert to int to compare as numbers.
  - q: Which expression formats `0.256` as a percentage with one decimal place?
    options:
      - 'f"{0.256:.1%}"'
      - 'f"{0.256:%1}"'
      - 'f"{0.256}%"'
      - 'f"{0.256:.1f}%"'
    answer: 0
    why: 'The % format multiplies by 100 and adds the sign, giving 25.6%. Writing `.1f` followed by a percent sign would show 0.3%, because nothing multiplies by 100.'
  - q: A file name check uses `name.endswith(".pdf")`. Which name does it wrongly reject?
    options:
      - report.pdf
      - REPORT.PDF
      - my.report.pdf
      - a.pdf
    answer: 1
    why: The comparison is exact about case. Lower the name first, with name.lower().endswith(".pdf").
---

Names, addresses, search queries, messages, web pages, source code and most data files are text. A large share of everyday programming is taking text apart, checking it, cleaning it and putting it back together. Python is unusually good at this, and the tools in this chapter will serve you in almost every program you write.

## Writing text

A **string** is written between single or double quotation marks; the two mean the same. Choose whichever saves you escaping: `"It's late"` is easier than `'It\'s late'`. A backslash introduces an **escape sequence** for characters that are awkward to type: `\n` is a new line, `\t` a tab, `\"` a quotation mark and `\\` a backslash itself.

```python
print("Line one\nLine two")
print("She said \"hello\"")
print(r"C:\new\table")
```

```text
Line one
Line two
She said "hello"
C:\new\table
```

The `r` before the last string makes it **raw**: backslashes are ordinary characters, which is what you want for Windows paths and, later, for regular expressions. For text spanning several lines, use three quotation marks, and the line breaks become part of the string.

## Text over several lines

A string between three quotation marks may run over several lines, and the line breaks are part of it. The method `splitlines` breaks such a text into its lines, which is the first step in processing anything that arrives as a block, such as a pasted address or the contents of a file:

```python
notice = """Library notice
The reading room closes at 20:00.
Return books at the front desk."""

lines = notice.splitlines()
print(len(lines))
print(lines[0].upper())
print(len(notice), notice.count("\n"))
```

```text
3
LIBRARY NOTICE
80 2
```

A new line is a character like any other, written `\n`, and it counts towards the length. It is easy to forget that it is there: text read from a file usually ends each line with one, and comparing such a line with `"yes"` fails until you `strip` it away.

Python joins adjacent string literals automatically, which gives a tidy way to write a long message across several source lines without putting line breaks into the text:

```python
message = (
    "Your loan of 'Clean Code' is due tomorrow. "
    "Renew it online or return it to the front desk."
)
print(len(message.splitlines()))
```

```text
1
```

## Positions and slices

A string is a sequence, and each character has a position, or **index**. Counting starts at zero, which takes a little getting used to and then feels natural. Negative indexes count from the end.

```python
title = "Programming Fundamentals"
print(title[0], title[1], title[-1])
print(len(title))
```

```text
P r s
24
```

`len` gives the number of characters, so the last index is always `len(title) - 1`. Asking for a position that does not exist is an error rather than an empty result:

```python
print(title[30])
```

```text
IndexError: string index out of range
```

A **slice** takes a run of characters. `title[a:b]` runs from position `a` up to but not including position `b`. Leaving out `a` means "from the start", and leaving out `b` means "to the end". A third number is a step, and a step of `-1` walks backwards.

```python
print(title[0:11])
print(title[12:])
print(title[:4] + "...")
print(title[::-1])
```

```text
Programming
Fundamentals
Prog...
slatnemadnuF gnimmargorP
```

Excluding the stop position seems odd at first, but it has useful consequences. The length of `s[a:b]` is `b - a`, and `s[:n] + s[n:]` always rebuilds the original string, with nothing lost or repeated. Unlike indexing, slicing past the end is forgiving: `title[:100]` simply returns the whole string.

```diagram
type: columns
title: Indexes of the word LOAN
caption: Each character has a position counted from the start and another counted from the end.
columns:
  - title: From the start
    items:
      - "0 is L"
      - "1 is O"
      - "2 is A"
      - "3 is N"
  - title: From the end
    items:
      - "-4 is L"
      - "-3 is O"
      - "-2 is A"
      - "-1 is N"
```

## Building messages people can read

Programs talk to people, and small grammatical slips make them look careless. A common one is "1 days". The conditional expression `"s" if n != 1 else ""` chooses the ending:

```python
for_one = 1
for_many = 5
print(f"{for_one} day{'s' if for_one != 1 else ''} late")
print(f"{for_many} day{'s' if for_many != 1 else ''} late")
```

```text
1 day late
5 days late
```

Within an f-string, the braces can hold any expression, but a line that needs a long one is easier to read if you compute the value first and give it a name. The goal of formatting is a message that a person can act on: say what happened, to which thing, and in what units.

## Strings cannot be changed

Strings are **immutable**. No operation alters a string in place; every operation that seems to change one actually builds a new string. Trying to overwrite a character is an error:

```python
title[0] = "p"
```

```text
TypeError: 'str' object does not support item assignment
```

This matters more than it sounds, because forgetting it produces silent bugs. A method such as `upper` returns a new string and leaves the old one alone, so writing `name.upper()` on its own line does nothing useful. Keep the result: `name = name.upper()`.

## Cleaning, splitting and joining

Strings come with many **methods**, functions called on the value with a dot. These are the ones you will reach for most:

| Method | What it returns |
|---|---|
| `s.strip()` | The text without spaces and line breaks at either end |
| `s.lower()`, `s.upper()` | The text in lower or upper case |
| `s.split()` | A list of the words, splitting on any run of spaces |
| `s.split(",")` | A list of the parts between commas |
| `", ".join(parts)` | One string, the parts separated by a comma and a space |
| `s.replace(a, b)` | The text with every `a` replaced by `b` |
| `s.startswith(a)`, `s.endswith(a)` | `True` or `False` |
| `s.find(a)` | The position of the first `a`, or -1 if absent |
| `s.count(a)` | How many times `a` appears |

```python
raw = "  Amara Bello  "
clean = raw.strip()
print(repr(clean))
print(clean.upper(), clean.lower())
print(clean.split())
print("-".join(["2026", "09", "14"]))
print("amara@loumoo.example".split("@"))
print("report.pdf".endswith(".pdf"))
```

```text
'Amara Bello'
AMARA BELLO amara bello
['Amara', 'Bello']
2026-09-14
['amara', 'loumoo.example']
True
```

`split` and `join` are mirror images: one breaks a string into a list of pieces, the other glues a list of pieces back into a string. Lists are the subject of Chapter 7; for now, read the square brackets as "these pieces, in order". To ask whether one string appears inside another, use `in`:

```python
email = "amara@loumoo.example"
print("@" in email, "gmail" in email)
```

```text
True False
```

## Finding things in text

Three tools answer the three usual questions. `in` answers *whether* a piece is there; `find` answers *where*, giving the first position or -1; and `count` answers *how many times*. There is also `index`, which works like `find` but raises an exception when the piece is missing, which is preferable when its absence means something has gone wrong.

```python
line = "2026-09-14 ERROR disk full on server-2"
print("ERROR" in line, line.find("ERROR"), line.find("WARNING"))
print(line.count("-"))
date = line[:10]
message = line[line.find("ERROR") + len("ERROR"):].strip()
print(date, "|", message)
```

```text
True 11 -1
3
2026-09-14 | disk full on server-2
```

The last two lines show a pattern you will use often: find a landmark, then slice relative to it. It works when the layout of the text is fixed and known. When it is more complicated than that, for example when a field may or may not be present, Python's regular expressions, in the `re` module, describe patterns precisely, and are worth learning once the basics here are comfortable.

## Cleaning text from the outside world

Text typed by people or copied from other systems is rarely tidy. It arrives with extra spaces, inconsistent capitals, and prefixes or suffixes you do not want. A few idioms cover most of it. Calling `split` with no argument and joining the pieces with single spaces removes leading, trailing and doubled spaces at once. `removeprefix` and `removesuffix` take off a known beginning or end, and leave the string alone if it is not there.

```python
messy = "   Dr.   Ngozi    Okafor  "
tidy = " ".join(messy.split())
print(repr(tidy))
print(tidy.removeprefix("Dr. "))
print("report.final.pdf".removesuffix(".pdf"))
```

```text
'Dr. Ngozi Okafor'
Ngozi Okafor
report.final
```

Be cautious with methods that try to be clever. `title` capitalises the first letter of every run of letters, and it treats an apostrophe as the end of a run, so it damages ordinary English and many names:

```python
print("it's a student's library".title())
```

```text
It'S A Student'S Library
```

Names are especially varied: some have several capitals, some none, some particles that are written in lower case. The safest rule is to store a name as the person typed it, apart from trimming spaces, and to change its case only for comparison.

## Formatting with f-strings

Building messages by joining pieces with `+` and `str` soon becomes unreadable. An **f-string**, written with an `f` before the opening quote, lets you put expressions directly inside braces:

```python
name = "Amara"
score = 0.8746
views = 1234567
print(f"{name} scored {score:.1%}")
print(f"{views:,} views")
print(f"Receipt no. {7:03d}")
print(f"[{name:<8}][{name:>8}][{name:^8}]")
```

```text
Amara scored 87.5%
1,234,567 views
Receipt no. 007
[Amara   ][   Amara][ Amara  ]
```

What follows the colon is a format description. `.2f` means two digits after the point; `%` shows a fraction as a percentage; `,` groups thousands; `03d` pads a whole number with zeros to three digits; and `<`, `>` and `^` align text left, right or centred within a given width. Widths are what make columns line up in plain-text reports:

```python
print(f"{'Item':<10}{'Price':>8}")
print(f"{'Notebook':<10}{4.5:>8.2f}")
print(f"{'Pen':<10}{1.2:>8.2f}")
```

```text
Item         Price
Notebook      4.50
Pen           1.20
```

A small convenience for checking your work: `{expression = }` prints both the expression and its value.

```python
late = 6
print(f"{late * 50 = }")
```

```text
late * 50 = 300
```

## How text is ordered

Strings are compared one character at a time, using the number that represents each character. That gives alphabetical order for words in the same case, and surprises elsewhere:

```python
print("apple" < "banana")
print("Zebra" < "apple")
print("10" < "9")
```

```text
True
True
True
```

All capital letters come before all lower-case letters, so "Zebra" sorts before "apple", and "10" comes before "9" because the first characters, 1 and 9, decide it. To compare words regardless of case, compare `casefold()` versions, which handle languages beyond English better than `lower`. To compare numbers held as text, convert them first.

Ordering matters whenever people read a sorted list. A directory that places every capitalised surname before every lower-case one, or lists file 10 before file 9, looks broken even though the program is doing exactly what it was told. Deciding what "in order" should mean for your readers, whether that is ignoring case, ignoring accents, or comparing the numbers inside names as numbers, is part of the design of a program, not something the language can settle for you. Chapter 7 shows how to hand Python such a rule when sorting.

> [!CASE] The Year 2000 problem
> For decades, many programs stored years as two digits to save scarce memory and disk space: 1999 was written "99". Code that subtracted or compared such years assumed they all belonged to the same century. As 2000 approached, "00" threatened to be read as 1900, or, compared as text, to sort before "99", so that something expiring in 2000 would appear to have expired already. Governments and companies spent years finding and repairing affected code. The United States Senate's special committee on the problem reported afterwards that about 100 billion dollars had been spent in the United States on preparation, and judged it money well spent.

The comparison that caused trouble takes two lines to reproduce:

```python
expiry, today = "00", "99"
print("Expired!" if expiry < today else "Still valid")
```

```text
Expired!
```

The `if ... else` inside `print` chooses between two values, and is explained in the next chapter. The fix is to store the whole year, and to compare dates as dates rather than as text.

## Characters and bytes

Every character has a number, its **code point**, assigned by the Unicode standard, which covers the writing systems of the world, symbols and emoji. `ord` gives the number for a character and `chr` the character for a number.

```python
print(ord("A"), ord("a"), ord("é"), chr(8364))
```

```text
65 97 233 €
```

To be stored in a file or sent over a network, characters must become bytes, and the rule for doing so is an **encoding**. UTF-8, the dominant one, uses one byte for the basic Latin letters and two to four bytes for other characters, so the number of characters and the number of bytes can differ:

```python
word = "café"
print(len(word), len(word.encode("utf-8")))
```

```text
4 5
```

If you ever see text such as `cafÃ©`, bytes written with one encoding have been read with another. Saying which encoding you mean when you open files, as Chapter 9 does, prevents it.

The same visible character can also be stored in more than one way. The letter é may be a single code point, or an ordinary e followed by a combining accent. The two look identical on screen and are not equal, which matters when you compare names typed on different devices. Normalising both to one form fixes it:

```python
import unicodedata

precomposed = "caf\u00e9"
combined = "cafe\u0301"
print(precomposed == combined, len(precomposed), len(combined))
print(unicodedata.normalize("NFC", combined) == precomposed)
```

```text
False 4 5
True
```

## A worked example: checking an identifier

A university gives students identifiers such as `LM-2024-0042`: a fixed prefix, the year of entry and a number. A program that accepts one typed by a person should check its shape before trusting it.

```python
# The user types: lm-2024-0042
student_id = input("Student ID: ").strip().upper()
prefix, year, number = student_id.split("-")
valid = prefix == "LM" and len(year) == 4 and year.isdigit() and number.isdigit()
print(valid, year, int(number))
```

```text
Student ID: lm-2024-0042
True 2024 42
```

The first line cleans the input, removing stray spaces and accepting lower case. The second splits it into three named parts. The third states every rule the identifier must satisfy, joined by `and`, which is true only if all of them are. Typing something with the wrong number of dashes would still raise an error on the second line; handling that gracefully is a job for Chapters 4 and 10.

## Exercises

1. Without running it, write down the value of each: `"university"[3]`, `"university"[-3:]`, `"university"[1:5]`, `"university"[::2]`. Check your answers.
2. Ask for a full name and print the person's initials in capitals, so that "amara ngozi bello" gives "A.N.B.".
3. Print a receipt for three items with names on the left and prices right-aligned to two decimal places, with a total underneath.
4. A palindrome reads the same backwards. Write a script that decides whether a phrase such as "Never odd or even" is one, ignoring case and spaces.
5. Given an email address typed by a user, print the part before the `@` and the domain after it. Decide what should happen if there is no `@`.

## Summary

A string is an immutable sequence of characters. Indexes start at zero, slices include their start and exclude their stop, and every method returns a new string rather than changing the old one. `strip`, `split`, `join`, `replace` and their relatives clean and reshape text, and f-strings format values into readable output. Comparisons follow code points, so case and digit strings can mislead. Characters are numbers, and turning them into bytes requires an encoding, normally UTF-8.
