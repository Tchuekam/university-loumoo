---
title: Making Decisions
summary: Comparisons and logical operators, if statements and their branches, and how to design conditions that are complete, readable and safe.
practice: 75
objectives:
  - Write conditions with comparison and logical operators and predict their truth value.
  - Use if, elif and else to choose between alternatives, indented correctly.
  - Explain truthiness and short-circuit evaluation, and use them without falling into their traps.
  - Test a set of rules at their boundaries, and design checks that fail safely.
terms:
  - term: Boolean expression
    definition: An expression whose value is True or False, such as days_late > 0.
  - term: Condition
    definition: The expression an if or while statement tests to decide what to run.
  - term: Block
    definition: A group of statements indented together, which run or are skipped as one.
  - term: Branch
    definition: One of the alternative blocks of an if statement.
  - term: Logical operator
    definition: One of and, or and not, which combine or reverse truth values.
  - term: Short-circuit evaluation
    definition: Stopping as soon as the result of and or or is known, so that the rest is never evaluated.
  - term: Truthiness
    definition: The rule by which any value counts as true or false when used as a condition.
  - term: Boundary value
    definition: An input at or next to the point where a rule changes, where mistakes are most likely.
sources:
  - python-tutorial
  - python-reference
  - applebug
  - nvd-goto-fail
quiz:
  - q: Which of these values all count as false in a condition?
    options:
      - '"False", 0 and []'
      - '0, "0" and None'
      - '0, "" and None'
      - '1, "" and True'
    answer: 2
    why: Zero, empty text and None are false. The non-empty strings "0" and "False" are true.
  - q: 'With `x = 15`, what does `if x > 10: print("A")` followed by `elif x > 5: print("B")` show?'
    options:
      - A and B
      - B
      - Nothing
      - A
    answer: 3
    why: Only the first branch whose condition is true runs. The elif is not even tested.
  - q: What is wrong with `if answer == "yes" or "y":`?
    options:
      - It is a syntax error.
      - It compares answer with both strings at once, which is slow.
      - It is only true when answer is "yes".
      - It is always true, because the non-empty string "y" counts as true.
    answer: 3
    why: Python reads it as (answer == "yes") or ("y"). Write answer in ("yes", "y") instead.
  - q: With `name = ""`, what does `name != "" and name[0] == "A"` produce?
    options:
      - "False, without an error"
      - "True"
      - "IndexError"
      - "None"
    answer: 0
    why: The first part is False, so and stops there and never looks at name[0].
  - q: Which condition is true exactly for ages 13 to 19 inclusive?
    options:
      - age > 13 and age < 19
      - age >= 13 or age <= 19
      - 13 <= age <= 19
      - age in (13, 19)
    answer: 2
    why: The chained comparison includes both ends. Using `>` and `<` misses 13 and 19, joining the two tests with `or` is true for every number and `age in (13, 19)` allows only two values.
  - q: A program grants access only if a check succeeds. Which design is safest?
    options:
      - Set allowed to True, then set it to False if the check fails.
      - Ask the user whether to allow access when the check is unclear.
      - Do not set allowed at all until the end.
      - Set allowed to False, then set it to True only when the check succeeds.
    answer: 3
    why: If a mistake skips part of the logic, a False default refuses access rather than granting it. This is called failing closed.
---

A program that does the same thing every time it runs is rarely useful. The interesting part of most programs is choosing: charge a fine or not, accept a password or reject it, send a reminder today or wait. This chapter is about asking questions of data and acting on the answers, and about making sure that every possible input gets the treatment you intended.

## Asking yes-or-no questions

A **Boolean expression** evaluates to `True` or `False`. The comparison operators are the basic source:

| Operator | Meaning | Example | Value |
|---|---|---|---|
| `==` | equal to | `"a" == "A"` | `False` |
| `!=` | not equal to | `3 != 4` | `True` |
| `<`, `>` | less than, greater than | `5 < 2` | `False` |
| `<=`, `>=` | at most, at least | `7 >= 7` | `True` |
| `in`, `not in` | membership | `"@" in "a@b"` | `True` |

Note the difference between `=`, which assigns, and `==`, which asks whether two values are equal. Comparisons can be chained as in mathematics, which reads well for ranges:

```python
mark = 68
print(0 <= mark <= 100)
```

```text
True
```

## Comparing different kinds of value

Ordering comparisons such as `<` make sense only between values that can be ordered. Numbers compare with numbers and text with text; asking whether text is less than a number is an error:

```python
print("19" < 20)
```

```text
TypeError: '<' not supported between instances of 'str' and 'int'
```

Equality is more forgiving, and that forgiveness hides bugs. `==` between values of different kinds is simply `False`, with no complaint:

```python
answer = "20"
print(answer == 20)
print(20 == 20.0)
```

```text
False
True
```

The first line is the classic result of forgetting to convert input: the program runs, the condition is never true, and nothing tells you why. Integers and floats, being both numbers, compare by value, so `20 == 20.0` is true. Comparing two floats that were calculated, rather than typed, needs the tolerance described in Chapter 2: use `math.isclose` rather than `==`.

## if, elif and else

An `if` statement runs a **block** of statements only when its condition is true. The condition ends with a colon, and the block is indented, by convention with four spaces. The indentation is not decoration: it is how Python knows which statements belong to the `if`.

```python
days_late = 3
if days_late > 0:
    print("This item is overdue.")
    print("Days late:", days_late)
print("Thank you.")
```

```text
This item is overdue.
Days late: 3
Thank you.
```

The last line is not indented, so it runs whether or not the book is late. An `else` block runs when the condition is false, and `elif`, short for "else if", adds further questions in between. Python tests the conditions from the top and runs the block of the first one that is true, then skips the rest.

```python
if mark >= 70:
    grade = "A"
elif mark >= 60:
    grade = "B"
elif mark >= 50:
    grade = "C"
elif mark >= 40:
    grade = "D"
else:
    grade = "F"
print(grade)
```

```text
B
```

Order matters. Because only the first true branch runs, each condition here silently assumes that the ones above were false: `mark >= 60` really means "at least 60 but below 70". Put the tests in the wrong order, `mark >= 40` first, and everyone who passes gets a D.

```diagram
type: tree
title: How the grade is chosen
caption: Each question is asked only if the ones before it were answered no.
root:
  label: "`mark >= 70`?"
  children:
    - label: Yes
      detail: Grade A
    - label: No
      detail: Ask the next question
      children:
        - label: "`mark >= 60`?"
          detail: Yes gives B
        - label: "`mark >= 50`?"
          detail: Yes gives C
        - label: "`mark >= 40`?"
          detail: Yes gives D, no gives F
```

## Combining conditions

The logical operators `and`, `or` and `not` combine questions. `a and b` is true only when both are true; `a or b` is true when at least one is; `not a` reverses it.

| `a` | `b` | `a and b` | `a or b` |
|---|---|---|---|
| True | True | True | True |
| True | False | False | True |
| False | True | False | True |
| False | False | False | False |

```python
is_member = True
books_out = 5
has_fines = False
may_borrow = is_member and books_out < 8 and not has_fines
print(may_borrow)
```

```text
True
```

`not` binds most tightly, then `and`, then `or`. So `a or b and c` means `a or (b and c)`, which is rarely what a reader assumes at a glance. Use parentheses whenever you mix them. Naming a compound condition, as `may_borrow` does above, is often clearer than writing it inside the `if`: the name says what the combination means.

## Saying no clearly

Conditions that negate things quickly become hard to follow. Two rules, known as De Morgan's laws, let you move a `not` inwards and often make the meaning plain: `not (a and b)` is the same as `(not a) or (not b)`, and `not (a or b)` is the same as `(not a) and (not b)`. In words, "it is not the case that the book is both overdue and reserved" means "it is not overdue, or it is not reserved".

```python
overdue = True
reserved = False
print(not (overdue and reserved), (not overdue) or (not reserved))
print(not (overdue or reserved), (not overdue) and (not reserved))
```

```text
True True
False False
```

Prefer names that state things positively. `if is_available:` reads at once; `if not is_unavailable:` makes the reader untangle two negatives. When a condition grows long, split it into named parts, as `may_borrow` did above, so that each line says one thing.

## Truthiness and short circuits

Any value can be used as a condition. Zero, empty text, `None` and empty collections count as false; nearly everything else counts as true. This allows short, readable tests:

```python
name = ""
if not name:
    print("Please enter a name.")
```

```text
Please enter a name.
```

`and` and `or` use **short-circuit evaluation**: they stop as soon as the answer is certain. If the left side of `and` is false, the right side is never evaluated. This is useful for guarding an operation that would fail:

```python
print(name != "" and name[0] == "A")
```

```text
False
```

Put the parts in the other order and the guard comes too late:

```python
print(name[0] == "A" and name != "")
```

```text
IndexError: string index out of range
```

Two traps deserve special mention. The first is writing a condition the way you would say it in English. "If the answer is yes or y" does not translate word for word:

```python
answer = "no"
if answer == "yes" or "y":
    print("Confirmed")
```

```text
Confirmed
```

Python reads this as `(answer == "yes") or "y"`, and the non-empty string `"y"` is true, so the block runs whatever the answer was. Write `answer in ("yes", "y")`, which asks whether the answer is one of the listed values. The second trap is comparing with `True`: `if has_fines == True:` says nothing that `if has_fines:` does not.

To test for the special value `None`, use `is None` rather than `== None`. `is` asks whether two names refer to the very same object, and there is only one `None`.

```python
due_date = None
print(due_date is None)
```

```text
True
```

## Flat is easier than nested

An `if` can contain another `if`, and that inner one another. Each level of indentation adds a condition the reader must hold in mind, and by the third level it is easy to lose track of which `else` belongs to what. Compare two ways of deciding whether a student may book a study room:

```python
is_enrolled = True
has_fines = False
hours_requested = 5

if is_enrolled:
    if not has_fines:
        if hours_requested <= 3:
            print("Booked")
        else:
            print("Too many hours")
    else:
        print("Pay your fines first")
else:
    print("Students only")
```

```text
Too many hours
```

The same rules written as a flat chain are shorter and easier to check, because each problem has one condition and one message, listed in the order they are tested:

```python
if not is_enrolled:
    print("Students only")
elif has_fines:
    print("Pay your fines first")
elif hours_requested > 3:
    print("Too many hours")
else:
    print("Booked")
```

```text
Too many hours
```

Handling the refusals first and leaving the successful case to the end is a habit worth forming. It will serve you again in functions, where each refusal can return immediately and the rest of the code can assume that everything is in order.

## Choosing between values

When the whole purpose of a decision is to pick one of two values, a **conditional expression** says so compactly:

```python
days_late = 4
status = "overdue" if days_late > 0 else "on time"
print(status)
```

```text
overdue
```

Keep these for simple cases. A conditional expression inside another one is hard to read, and an `if` statement is better.

Python 3.10 added `match`, which compares one value against several patterns. For choosing among fixed commands it is tidier than a long chain of `elif`:

```python
command = "extend"
match command:
    case "borrow":
        print("Borrowing")
    case "renew" | "extend":
        print("Renewing")
    case "return":
        print("Returning")
    case _:
        print("Unknown command")
```

```text
Renewing
```

The `_` pattern catches everything else, and you should almost always include it, so that an unexpected value produces a clear message instead of silence.

## Making sure every case is handled

The hardest part of writing conditions is not the syntax but the completeness. A rule stated in a sentence usually leaves cases open. "Children pay no fine, staff pay half, and nobody is charged for the first two days" does not say what a child who is also a member of staff pays, or whether the cap applies before or after the discount. Writing the cases as a table exposes the gaps before you write code:

| Member | Days late | Fine |
|---|---|---|
| Child | any | nothing |
| Anyone else | 0 to 2 | nothing |
| Staff | 3 or more | 25p for each day beyond 2, at most £10 |
| Others | 3 or more | 50p for each day beyond 2, at most £10 |

```python
days_late = 9
member = "student"
if member == "child" or days_late <= 2:
    fine = 0
elif member == "staff":
    fine = (days_late - 2) * 25
else:
    fine = (days_late - 2) * 50
fine = min(fine, 1000)
print(f"Fine: {fine} pence")
```

```text
Fine: 350 pence
```

Then try the program at the **boundary values**, where a rule changes: 2 days and 3 days late, and the number of days at which the cap is reached, for staff and for others. Most mistakes in conditions are of the "one too many" or "one too few" kind, `<` written for `<=`, and testing the boundaries finds them. Chapter 10 shows how to write such checks once and run them whenever the program changes.

## A worked example: from a written rule to code

Policies arrive as sentences, and sentences are slippery. Suppose the library's rule reads: "Members may borrow up to eight items. Items cannot be borrowed by anyone who owes more than £5, except that students in their final year may still borrow course books." Before writing any code, restate it as separate questions, each with a yes-or-no answer. Does the person have fewer than eight items? Do they owe £5 or less? Are they a final-year student asking for a course book? Then decide how the answers combine: the limit on items applies to everyone, and the debt rule has one exception.

```python
books_out = 3
owed_pence = 800
year_of_study = 3
final_year = 3
is_course_book = True

under_limit = books_out < 8
debt_ok = owed_pence <= 500
exception = year_of_study == final_year and is_course_book

print(under_limit and (debt_ok or exception))
```

```text
True
```

Naming each question keeps the last line close to the sentence it implements, so that a librarian could check it. It also shows where the sentence was unclear. Does "up to eight items" allow a ninth if eight are already out? We decided that it does not. Does "owes more than £5" include exactly £5? We decided that £5 is still allowed, since £5 is not more than £5. Does the exception also lift the limit of eight? Written as above, it does not. Each of those is a question for whoever owns the policy, and a program forces you to answer it. Writing down the answers, and testing the values on either side of each limit, is how a vague rule becomes a reliable one.

## Failing closed

When a decision protects something, such as money, private data or access to a system, ask what happens if the logic goes wrong. A safe design starts from refusal and grants permission only when every check has passed:

```python
role = "guest"
allowed = False
if role == "librarian" or role == "admin":
    allowed = True
print(allowed)
```

```text
False
```

If a future edit introduces a mistake in the condition, the likely result is that someone is wrongly refused, which will be noticed and reported, rather than wrongly admitted, which may not be.

> [!CASE] Apple's "goto fail"
> In February 2014 Apple released urgent updates to iOS and, soon after, to OS X for a flaw in the code that checked the identity of secure websites. One line, `goto fail;`, had been written twice in a row. The first copy belonged to an `if` statement; the second, although indented to look as if it did too, always ran, because in the C language indentation does not group statements. Execution jumped past the final check of the server's signature while the function still reported success, so an attacker able to intercept a connection could impersonate a website. In Python, indentation does group statements, which rules out this particular confusion, but not its cousin: a line indented one level too little or too much silently moves in or out of a decision. Read the indentation of every check as carefully as its condition, and test that bad input is actually refused.

The bug survived because nothing tested the case that mattered: a signature that should be rejected. A test suite that only checks that good input is accepted would have passed. Whenever you write a check, try it with input it must refuse.

## Exercises

1. Write a condition that is true for leap years: divisible by 4, except centuries, unless divisible by 400. Test it on 1900, 2000, 2024 and 2025.
2. Ask for a temperature in Celsius and print "freezing", "cold", "mild" or "hot" for ranges you choose. List the boundary values you tested.
3. A cinema charges £12 for adults, £8 for under-16s and over-65s, and half price on Tuesdays. Write the decision table first, then the code.
4. Rewrite `if x > 0: if x < 10: print("small")` as a single condition with a chained comparison.
5. A password must be at least 12 characters, contain a digit and not contain the user name. Print a specific message for each rule that fails, and "accepted" only if all pass.

## Summary

Comparisons produce Boolean values, and `and`, `or` and `not` combine them, evaluating only as much as they need. An `if` statement runs the block of the first true condition among `if` and `elif`, or the `else` block, and indentation defines the blocks. Any value has a truth value, which makes some tests short and others deceptive. Designing conditions means listing the cases, testing the boundaries and, where something is protected, starting from refusal.
