---
title: Files and Data
summary: Keeping information after a program ends, reading and writing text, CSV and JSON, and making sure nothing is lost or corrupted on the way.
practice: 90
objectives:
  - Read and write text files with the with statement and an explicit encoding.
  - Work with paths and folders using pathlib.
  - Exchange data as CSV and JSON, and know what each format loses.
  - Save data so that a failure cannot corrupt it, and check that nothing goes missing when it is loaded.
terms:
  - term: File
    definition: Named data kept on a storage device, which outlives the program that wrote it.
  - term: Path
    definition: The address of a file or folder, such as reports/march.txt.
  - term: Working directory
    definition: The folder against which relative paths are resolved, usually where the program was started.
  - term: Context manager
    definition: An object used with with that is closed or released automatically when the block ends.
  - term: CSV
    definition: A plain-text table with one row per line and values separated by commas.
  - term: JSON
    definition: A text format for nested data made of objects, arrays, strings, numbers, true, false and null.
  - term: Serialisation
    definition: Turning data in memory into text or bytes that can be stored or sent, and reading it back.
  - term: Atomic replacement
    definition: Swapping a new file into place in one step, so that readers see either the old version or the new one.
sources:
  - python-tutorial
  - python-library
  - register-phe
quiz:
  - q: "What happens when an existing file is opened with mode `\"w\"`?"
    options:
      - New text is added at the end.
      - An error is raised because the file exists.
      - Its contents are erased before anything is written.
      - The file is opened for reading only.
    answer: 2
    why: The w mode empties the file at once. Use a to append or x to refuse to overwrite.
  - q: Why is a file normally opened in a with block?
    options:
      - It makes reading faster.
      - The file is closed when the block ends, even if an error occurs inside it.
      - It encrypts the file.
      - It creates missing folders.
    answer: 1
    why: A closed file is one whose writes have been handed to the operating system and whose resources are released.
  - q: A CSV row contains a count of 4. What does csv.DictReader give you for it?
    options:
      - "The integer 4"
      - "The float 4.0"
      - "The boolean True"
      - "The text '4'"
    answer: 3
    why: CSV has no types. Every value arrives as text and must be converted by your program.
  - q: "What is `json.loads(json.dumps({1: (2, 3)}))`?"
    options:
      - "{'1': [2, 3]}"
      - "{1: (2, 3)}"
      - "{1: [2, 3]}"
      - "A TypeError"
    answer: 0
    why: JSON object keys are always strings, and it has only arrays, which come back as lists.
  - q: Why save data to a temporary file and then rename it over the original?
    options:
      - To make the file smaller.
      - So that a crash during writing cannot leave a half-written file in place of the good one.
      - Because Python cannot write to an existing file.
      - To keep the file hidden.
    answer: 1
    why: The rename happens in one step, after the new contents are complete.
  - q: What check would have revealed the lost records in the 2020 Public Health England incident?
    options:
      - Checking that the file name ended in .csv
      - Encrypting the results
      - Comparing the number of records loaded with the number received
      - Using a faster computer
    answer: 2
    why: Rows beyond the format's limit were left out without an error, and only a count would show that fewer came out than went in.
---

Everything a program holds in variables disappears when it ends. A library system that forgot its loans at closing time would be of little use. **Files** keep data between runs and carry it between programs, and most real software spends much of its effort reading them, writing them and coping with what it finds inside.

## Writing and reading text

The built-in `open` gives access to a file. The second argument, the mode, says what you intend to do; the `encoding` says how characters become bytes, and you should always state it, for the reasons in Chapter 3.

```python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Return Dune by Friday.\n")
    file.write("Renew Emma online.\n")

with open("notes.txt", encoding="utf-8") as file:
    content = file.read()

print(repr(content))
print(len(content))
```

```text
'Return Dune by Friday.\nRenew Emma online.\n'
42
```

The `with` statement opens the file and guarantees that it is closed when the indented block ends, even if an error occurs inside it. An unclosed file may not have been fully written, so use `with` every time. `write` adds exactly what you give it, so line breaks are yours to include.

You may have wondered why the encoding is written out when the program works without it. Without it, many versions of Python choose an encoding that depends on the computer, so a program that reads a file correctly on your laptop can fail on another machine. Stating `encoding="utf-8"` makes it behave the same everywhere.

Reading line by line is usually better than reading everything at once, since it works however large the file is. Each line keeps its line break, which `strip` removes:

```python
with open("notes.txt", encoding="utf-8") as file:
    for number, line in enumerate(file, start=1):
        print(number, line.strip())
```

```text
1 Return Dune by Friday.
2 Renew Emma online.
```

The mode decides what happens to a file that is already there:

| Mode | Purpose | If the file exists | If it does not |
|---|---|---|---|
| `"r"` | Read, the default | Reads it | Error |
| `"w"` | Write | Empties it first | Creates it |
| `"a"` | Append | Adds at the end | Creates it |
| `"x"` | Create | Error | Creates it |

The `"w"` mode deserves respect: the old contents are gone the moment the file is opened, before you have written anything. Appending keeps them:

```python
with open("notes.txt", "a", encoding="utf-8") as file:
    file.write("Collect the reserved book.\n")

with open("notes.txt", encoding="utf-8") as file:
    print(len(file.readlines()))
```

```text
3
```

Asking to read a file that does not exist raises an error that names it:

```python
with open("missing.txt", encoding="utf-8") as file:
    print(file.read())
```

```text
FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'
```

## Finding files next to your program

A relative path depends on where the program is run from, which is a common reason for a script that works in one terminal and fails in another. When a data file belongs beside the program, build its path from the program's own location, which Python provides in the name `__file__`:

```text
data_file = Path(__file__).parent / "books.csv"
```

For files the user chooses, do the opposite: accept the path they give, relative to where they are, as every command-line tool does.

## Large files and long logs

Reading a whole file into one string is fine for a settings file and risky for a server log of several gigabytes, which may not fit in memory. A loop over the file object reads it a line at a time, so memory use stays small however long the file is:

```python
with open("server.log", "w", encoding="utf-8") as log:
    for number in range(10000):
        level = "ERROR" if number % 1000 == 0 else "INFO"
        log.write(f"{level} event {number}\n")

errors = 0
with open("server.log", encoding="utf-8") as log:
    for line in log:
        if line.startswith("ERROR"):
            errors += 1
print(errors)
```

```text
10
```

The same loop would work on a file a thousand times longer. Writing is the same in reverse: write records one at a time as you produce them, rather than building one enormous string first. The first block above did exactly that with ten thousand lines.

## Paths and folders

A **path** says where a file is. A **relative path**, such as `notes.txt` or `reports/march.txt`, starts from the program's **working directory**, usually the folder it was run from, which is not necessarily the folder containing the program. An **absolute path** starts from the root of the file system. The `pathlib` module handles paths for every operating system, joining parts with `/`:

```python
from pathlib import Path

folder = Path("reports")
folder.mkdir(exist_ok=True)
report = folder / "march.txt"
report.write_text("Loans: 412\n", encoding="utf-8")
print(report.exists(), report.name, report.stem, report.suffix)
print(report.read_text(encoding="utf-8").strip())
print(sorted(path.name for path in folder.glob("*.txt")))
```

```text
True march.txt march .txt
Loans: 412
['march.txt']
```

`read_text` and `write_text` are convenient for small files handled in one go, and `glob` finds every file matching a pattern. When a program cannot find a file that you are sure exists, print `Path.cwd()`, the current working directory; the answer is usually there.

## When the encoding is wrong

A file is a sequence of bytes, and it does not record which encoding was used to write it. Reading UTF-8 as something else usually produces no error, only nonsense, which may be saved again and spread:

```python
Path("names.txt").write_text("Zoë, Séamus\n", encoding="utf-8")
print(Path("names.txt").read_text(encoding="latin-1").strip())
```

```text
ZoÃ«, SÃ©amus
```

Another trap comes from spreadsheet programs, which often begin an exported text file with an invisible **byte order mark**. Read as plain UTF-8, it sticks to the first column name, and a lookup of `row["reader"]` then fails although the heading looks right on screen. The encoding `utf-8-sig` removes it:

```python
Path("export.csv").write_bytes(b"\xef\xbb\xbfreader,title\n")
print(repr(Path("export.csv").read_text(encoding="utf-8").split(",")[0]))
print(repr(Path("export.csv").read_text(encoding="utf-8-sig").split(",")[0]))
```

```text
'\ufeffreader'
'reader'
```

When text from a file looks right but does not compare equal, print it with `repr`, which reveals characters that the screen hides.

## Tables as CSV

Spreadsheets, databases and countless services exchange tables as **CSV**, comma-separated values. It looks simple enough to handle with `split`, and it is not. A value may itself contain a comma, and then it is quoted:

```python
print('jonah,"Emma, annotated",0'.split(","))
```

```text
['jonah', '"Emma', ' annotated"', '0']
```

The `csv` module applies the quoting rules for you. `DictWriter` and `DictReader` treat each row as a dictionary keyed by the column names; open the file with `newline=""`, as the module's documentation asks, so that line endings are handled correctly.

```python
import csv

rows = [
    {"reader": "amara", "title": "Dune", "days_late": 4},
    {"reader": "jonah", "title": "Emma, annotated", "days_late": 0},
]
with open("returns.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=["reader", "title", "days_late"])
    writer.writeheader()
    writer.writerows(rows)

print(Path("returns.csv").read_text(encoding="utf-8").strip())
```

```text
reader,title,days_late
amara,Dune,4
jonah,"Emma, annotated",0
```

```python
with open("returns.csv", newline="", encoding="utf-8") as file:
    for row in csv.DictReader(file):
        print(row["reader"], row["title"], repr(row["days_late"]))
```

```text
amara Dune '4'
jonah Emma, annotated '0'
```

The number 4 went in and the text `'4'` came out. CSV has no types, so your program must convert each column, and decide what an empty cell means.

## Nested data as JSON

**JSON** stores nested structures of the kind you built in Chapter 8, and nearly every web service speaks it. The `json` module converts between Python data and JSON text:

```python
import json

state = {"loans": {"amara": ["Dune"]}, "rate": 50, "open": True, "note": None}
text = json.dumps(state, indent=2)
print(text)
print(json.loads(text) == state)
```

```text
{
  "loans": {
    "amara": [
      "Dune"
    ]
  },
  "rate": 50,
  "open": true,
  "note": null
}
True
```

`dumps` and `loads` work with text; `dump` and `load`, without the s, work directly with files. Python's `True` becomes `true` and `None` becomes `null`. Not everything survives the trip unchanged: object keys are always text, and tuples come back as lists.

```python
data = {1: ("a", "b")}
print(json.loads(json.dumps(data)))
```

```text
{'1': ['a', 'b']}
```

| | CSV | JSON |
|---|---|---|
| Shape | A flat table | Nested objects and lists |
| Types | Everything is text | Text, numbers, truth values, null |
| Opens in a spreadsheet | Yes | Not directly |
| Typical use | Reports and data exports | Settings, web services, saved state |

Python also offers `pickle`, which can store almost any object and load it again. Use it only for data your own program wrote and nobody else could have changed: loading a pickle can run any code its author chose, so a pickle from an untrusted source is as dangerous as running their program. CSV and JSON carry data only, which makes them the safe choice for anything that travels.

## Saving without losing data

A program that saves its state by overwriting one file has a moment of danger. If it is interrupted halfway through writing, by a crash, a full disk or a lost connection, the old data is gone and the new data is incomplete. The standard remedy is to write the whole new version to a temporary file and only then rename it over the original. The rename happens in one step, an **atomic replacement**, so the file is always either the old version or the new one.

```diagram
type: cycle
title: How a program keeps data between runs
caption: The file is the program's memory. Each change is made to a copy in memory and then written back safely.
steps:
  - label: Load
    detail: Read the file, or start empty if there is none
  - label: Change
    detail: Update the data in memory
  - label: Save
    detail: Write a temporary file, then rename it over the original
```

```python
def load_state(path):
    if not path.exists():
        return {"loans": {}}
    return json.loads(path.read_text(encoding="utf-8"))

def save_state(state, path):
    temporary = path.with_suffix(".tmp")
    temporary.write_text(json.dumps(state, indent=2), encoding="utf-8")
    temporary.replace(path)

store = Path("library.json")
state = load_state(store)
state["loans"].setdefault("amara", []).append("Dune")
save_state(state, store)
print(load_state(store))
```

```text
{'loans': {'amara': ['Dune']}}
```

This pattern of load, change and save is the heart of many small programs. It assumes that only one program writes the file at a time. When several people or processes change the same data, use a database, which is built to handle that.

## Keeping a history

Overwriting a file keeps only the latest state. When you need to know how it got there, or to recover from a mistake, append a record of each event instead. Writing one JSON object per line, a format often called JSON Lines, makes each record independent, so a damaged line does not spoil the rest:

```python
def record_event(path, event):
    with open(path, "a", encoding="utf-8") as file:
        file.write(json.dumps(event) + "\n")

record_event("events.jsonl", {"reader": "amara", "action": "borrow"})
record_event("events.jsonl", {"reader": "amara", "action": "return"})

with open("events.jsonl", encoding="utf-8") as file:
    events = [json.loads(line) for line in file]
print(len(events), events[-1]["action"])
```

```text
2 return
```

The current state, such as which books are out, can always be worked out by replaying the events in order, and a question nobody thought of at the time, such as how often Amara renews, can still be answered later.

## Files from the command line

Useful scripts take the names of their files as arguments, so that they work on any file without being edited: `python count_errors.py server.log`. The `argparse` module reads the arguments, checks that the required ones are present and writes a help message for `--help`:

```python
import argparse

parser = argparse.ArgumentParser(description="Count the errors in a log file.")
parser.add_argument("path", help="the log file to read")
parser.add_argument("--level", default="ERROR", help="the level to count")

args = parser.parse_args(["server.log", "--level", "INFO"])
print(args.path, args.level)
```

```text
server.log INFO
```

In a real script, call `parser.parse_args()` with no argument, and it reads what was typed on the command line; passing a list, as here, is how you try it out or test it. The course project at the end of this module is a command-line program of exactly this kind.

## Reading data you did not write

Files from elsewhere contain surprises: missing values, extra commas, words where numbers belong, a different encoding. Check each record, keep the good ones and report the others by line number. Silently skipping bad rows is how data goes missing without anyone noticing. Decide for each kind of problem whether to reject the row, supply a default or stop altogether. A default such as zero for a missing number is particularly risky, because nothing downstream can tell it from a real zero.

```python
lines = ["amara,4", "jonah,two", "ngozi"]
good, rejected = [], []
for number, line in enumerate(lines, start=1):
    parts = line.split(",")
    if len(parts) == 2 and parts[1].isdigit():
        good.append((parts[0], int(parts[1])))
    else:
        rejected.append(number)
print(good)
print("Rejected lines:", rejected)
```

```text
[('amara', 4)]
Rejected lines: [2, 3]
```

> [!CASE] Sixteen thousand missing results
> In early October 2020 Public Health England announced that 15,841 positive coronavirus test results, with specimen dates from 25 September to 2 October, had been left out of the daily figures, which also delayed the tracing of the contacts of those people. The agency described a data file that had exceeded its maximum size. Press reports traced the cause to a step that used the old .xls spreadsheet format, whose sheets hold at most 65,536 rows. Results beyond the limit did not make it through. A comparison between the number of records received and the number passed on would have shown the loss on the first day.

Newer spreadsheet files hold more than a million rows, but every format and every system has a limit somewhere. The defence is to count. A loading step should refuse to continue when it cannot account for every record:

```python
def load_all(rows, capacity):
    loaded = rows[:capacity]
    if len(loaded) != len(rows):
        raise ValueError(f"only {len(loaded)} of {len(rows)} rows fit")
    return loaded

print(len(load_all(list(range(3)), capacity=10)))
load_all(list(range(12)), capacity=10)
```

```text
3
ValueError: only 10 of 12 rows fit
```

Notice the difference between this and the slice alone, which would quietly have returned the first ten rows. A program that stops with a clear message costs someone an afternoon; one that carries on with part of the data can cost far more.

## A worked example: from a messy file to a report

A reading room records visits in a CSV file, and at the end of the week the librarian wants the total minutes for each reader. The file was typed by hand, so some entries are wrong. The program reads it, checks each row, adds up the good ones and writes both the totals and the problems to a report:

```python
Path("visits.csv").write_text(
    "reader,minutes\namara,45\njonah,thirty\nngozi,20\namara,15\n",
    encoding="utf-8",
)

totals, problems = {}, []
with open("visits.csv", newline="", encoding="utf-8") as file:
    for line_number, row in enumerate(csv.DictReader(file), start=2):
        if not row["minutes"].isdigit():
            problems.append(f"line {line_number}: {row['minutes']!r} is not a number")
            continue
        reader = row["reader"]
        totals[reader] = totals.get(reader, 0) + int(row["minutes"])

save_state({"totals": totals, "problems": problems}, Path("report.json"))
print(Path("report.json").read_text(encoding="utf-8"))
```

```text
{
  "totals": {
    "amara": 60,
    "ngozi": 20
  },
  "problems": [
    "line 3: 'thirty' is not a number"
  ]
}
```

Each technique from this chapter has a part: the `csv` module handles the format, the check protects the totals, the `!r` in the f-string shows the offending text exactly as it is, and the atomic save means a half-written report is never left behind. The line count starts at 2 because the header is line 1, so the number matches what a spreadsheet would show. Above all, the report says what it could not use. Whoever reads it knows that Jonah's visit is missing from the totals and can correct the source, instead of trusting a figure that is quietly incomplete.

## Exercises

1. Write a program that asks for a diary entry and appends it, with today's date from `datetime.date.today()`, to a file.
2. Count the lines, words and characters in a text file.
3. Write a list of books to CSV, read it back and print the total number of copies.
4. Save a dictionary of settings as JSON, change one setting and save it again with an atomic replacement.
5. Explain what is lost when a tuple of dates is saved as JSON, and how you would restore it.
6. Make a loader for a CSV of marks that reports every rejected row with its line number and reason, and refuses to continue if more than one in ten rows is bad.

## Summary

Open files with `with` and state the encoding. The `"w"` mode erases before writing, `"a"` appends and `"x"` refuses to overwrite. `pathlib` handles paths and folders. CSV carries flat tables as text, and JSON carries nested data with a few types; neither preserves everything Python has. Save important data to a temporary file and rename it into place, check every record you read, and count records so that nothing disappears unnoticed.
