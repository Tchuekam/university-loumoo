---
title: Web Application Security
summary: How web applications go wrong, from injected commands to missing access checks, and the habits that prevent the most common and costly flaws.
practice: 150
objectives:
  - Identify the trust boundaries in a web application and check what crosses them.
  - Prevent SQL injection with parameterised queries and cross-site scripting with output encoding.
  - Enforce access control on the server for every request.
  - Use the OWASP Top 10 to review an application's design.
terms:
  - term: Trust boundary
    definition: A point where data or requests pass from a less trusted place to a more trusted one.
  - term: Input validation
    definition: Checking that data has the expected type, length, range and format before using it.
  - term: SQL injection
    definition: An attack in which input is interpreted as part of a database command.
  - term: Parameterised query
    definition: A database command with placeholders, where values are sent separately and never treated as code.
  - term: Cross-site scripting
    definition: A flaw that lets an attacker's script run in another user's browser on a trusted site.
  - term: Session cookie
    definition: A small value the browser stores and sends back to identify a signed-in session.
  - term: Cross-site request forgery
    definition: An attack that makes a signed-in user's browser send a request the user did not intend.
  - term: Access control
    definition: The rules that decide which users may perform which actions on which data.
  - term: Software supply chain
    definition: All the components, tools and services from which a piece of software is built and delivered.
sources:
  - owasp-top10-2025
  - owasp-sqli
  - owasp-xss
  - owasp-csrf
  - cisa-moveit
quiz:
  - q: A booking form builds a database query by joining the typed name into the SQL text. What is the flaw and the standard fix?
    options:
      - Cross-site scripting, fixed with a firewall
      - SQL injection, fixed with parameterised queries
      - Weak encryption, fixed with longer keys
      - A missing certificate, fixed by renewing it
    answer: 1
    why: Sending values separately from the command stops input being read as code.
  - q: A parent changes the number in the web address and sees another family's invoice. What is missing?
    options:
      - A server-side check that this user may see this record
      - A longer web address
      - Encryption of the page in transit
      - A stronger password for the other family
    answer: 0
    why: The server must check ownership on every request, whatever the address says.
  - q: What prevents a comment containing a script tag from running in other people's browsers?
    options:
      - Storing the comment in two places
      - Asking users to be polite
      - Deleting the browser's cookies each night
      - Encoding the comment for the context in which it is displayed
    answer: 3
    why: Encoded characters are shown as text rather than interpreted as markup.
  - q: Which cookie attribute stops page scripts from reading the session cookie?
    options:
      - Max-Age
      - Domain
      - HttpOnly
      - Path
    answer: 2
    why: An HttpOnly cookie is sent with requests but hidden from JavaScript.
  - q: Where must access control be enforced?
    options:
      - On the server
      - Only in the browser, by hiding buttons
      - In the user's memory
      - In the page's title
    answer: 0
    why: Anything the browser does can be changed by the person using it.
  - q: A project uses a library that has a known, actively exploited flaw. Which OWASP Top 10 area does this mainly concern?
    options:
      - Injection
      - Software supply chain failures
      - Logging and alerting failures
      - Cryptographic failures
    answer: 1
    why: The weakness arrives through a third-party component the application depends on.
---

Meridian's booking site takes names, phone numbers and requests from strangers on the internet and turns them into records, emails and invoices. Every such application is exposed to anyone who cares to visit, and many of the largest data breaches began with a mistake in one. This chapter explains the most important of those mistakes from the builder's side, so that you can prevent them, recognise them and ask sensible questions of whoever builds your software. All the examples run entirely on your own computer. Trying such techniques against any site you do not own or have written permission to test is unlawful in most places and harmful everywhere.

## How a web application works

A browser sends a request; a server program receives it, decides what to do, reads or writes a database and sends back a response. The browser is controlled by whoever is using it, so nothing it sends can be trusted, including values the page itself supplied, such as hidden fields, prices and record numbers.

```diagram
type: flow
title: The trust boundaries of a booking request
caption: Data is checked as it crosses into the server, and made safe for wherever it goes next.
steps:
  - label: Browser
    detail: Under the user's control
  - label: Server
    detail: Validate and authorise
  - label: Database
    detail: Values sent as parameters
  - label: Response
    detail: Output encoded for the page
```

A **trust boundary** is wherever data moves from a place you do not control into one you do. Draw them for any system, and each one is a place to ask: what could arrive here that we did not expect?

## Check what comes in

**Input validation** confirms that data has the expected type, length, range and format: an age is a whole number within limits, a date is a real date, a class code is one that exists. Prefer lists of what is allowed over lists of what is forbidden, because attackers are inventive and forbidden lists are never complete. Validate on the server, since checks in the browser help honest users but stop nobody else. Validation reduces trouble, but it is not the main defence against injection; that requires keeping data and commands apart. Apply the same checks wherever data arrives from another system, such as a spreadsheet import or a partner's feed, which is just as untrusted as a form.

## Injection

**Injection** happens when input is mixed into a command and then interpreted as part of it. The classic example is a database query assembled from text. The program below uses a small database that lives only in memory.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("create table pupils (name text, parent_phone text)")
db.executemany("insert into pupils values (?, ?)",
               [("Awa", "555-0101"), ("Ben", "555-0102")])


def unsafe(name):
    query = f"select * from pupils where name = '{name}'"
    return db.execute(query).fetchall()


def safe(name):
    query = "select * from pupils where name = ?"
    return db.execute(query, (name,)).fetchall()


crafted = "x' OR '1'='1"
print("unsafe:", unsafe(crafted))
print("safe:  ", safe(crafted))
```

```text
unsafe: [('Awa', '555-0101'), ('Ben', '555-0102')]
safe:   []
```

In the unsafe version, the quote mark in the input ends the intended value early, and the rest changes the meaning of the query so that every row matches. In the safe version, the `?` placeholder tells the database that whatever arrives is a value and only a value. **Parameterised queries** are the standard defence, and every mainstream database library supports them. Also give the application's database account only the permissions it needs, so that a mistake elsewhere cannot drop tables or read unrelated data. The same principle, keeping data apart from instructions, applies to operating system commands and other interpreters.

## Cross-site scripting

If a website displays something a user typed without treating it as text, the browser may treat it as part of the page, including any script inside it. That script then runs with the site's authority in the browser of every visitor who sees it, where it can act as them. This is **cross-site scripting**. The defence is **output encoding**: converting characters that have special meaning into harmless forms for the place where they are shown.

```python
import html

comment = "<script>sendToStranger(document.cookie)</script>"
print("<p>" + comment + "</p>")
print("<p>" + html.escape(comment) + "</p>")
```

```text
<p><script>sendToStranger(document.cookie)</script></p>
<p>&lt;script&gt;sendToStranger(document.cookie)&lt;/script&gt;</p>
```

The first line would run as a script; the second displays as harmless text. Modern web frameworks encode by default, and most problems arise when a developer switches the protection off to allow formatting. If users must be allowed some formatting, pass it through a well-maintained sanitising library. A **Content Security Policy** header, which limits where scripts may come from, adds a second layer.

## Sessions, cookies and forged requests

After sign-in, the server usually sends a **session cookie** that the browser returns with every request. Three attributes protect it: `Secure`, so it is sent only over HTTPS; `HttpOnly`, so page scripts cannot read it; and `SameSite`, so that it is not sent with most requests that come from other sites. Sessions should also end: give them a sensible lifetime, end them on the server when the user signs out and issue a fresh session identifier at sign-in.

Because the browser attaches cookies automatically, a malicious page elsewhere can try to make a signed-in user's browser submit a request, such as changing a payment address. This is **cross-site request forgery**. The defences are a secret token, unpredictable and checked on every state-changing request, supported by `SameSite` cookies, and never performing changes through a simple link that only reads should use. Most frameworks provide these; make sure they are switched on.

## Access control

The most common serious flaw is also the simplest: the server does not check whether this user may do this thing. A page that hides a button has not protected the action behind it.

```python
records = {214: {"owner": "parent-7", "fee": 150},
           215: {"owner": "parent-9", "fee": 90}}


def view_invoice(record_id, user):
    record = records.get(record_id)
    if record is None or record["owner"] != user:
        return "not found"
    return record["fee"]


print(view_invoice(214, "parent-7"))
print(view_invoice(215, "parent-7"))
```

```text
150
not found
```

The check is made on the server, against the signed-in user, for every request. The reply is the same for a missing record and a forbidden one, so that nobody can learn which record numbers exist. Deny by default, check permissions in one shared place rather than in scattered code and test with two different accounts to confirm that neither can reach the other's data.

## Designing one feature: password reset

Small features hide large risks, and a password reset is the classic example, because it lets someone in without the password. Design it by asking what a stranger could do at each step.

```diagram
type: flow
title: A safer password reset
caption: Each step closes one route by which a stranger could take over an account.
steps:
  - label: Request
    detail: Same reply whether or not the account exists
  - label: Token
    detail: Random, single use, short-lived
  - label: Delivery
    detail: Sent to the address already on file
  - label: Reset
    detail: New password checked against leaked lists
  - label: Clean up
    detail: End old sessions and tell the owner
```

| What a stranger might try | Control |
|---|---|
| Learn which parents have accounts | Identical message and timing for known and unknown addresses |
| Guess the reset link | Long random token from a secure generator, stored only as a hash |
| Reuse an old link from an email archive | Expires after a short time and works once |
| Flood a parent with reset emails | Limit requests per account and per source |
| Keep a stolen session after the reset | Sign out every existing session |

Notice that several controls concern what the server does and says, not the look of the page. A reviewer who only tries the happy path, entering a correct address and following the link, will miss all of them.

## Accepting files

If parents can upload a document, treat it as hostile until shown otherwise. Accept only the few types the feature needs, check the actual content rather than trusting the file name, limit the size, give the stored file a new random name and keep it where the web server will serve it only as a download, never run it. Scan uploads for malware where possible, and check on every download that the person asking is allowed to see that file.

## Headers that help

Browsers obey instructions sent with each page. Besides Strict Transport Security and a Content Security Policy, the header `X-Content-Type-Options: nosniff` stops the browser guessing that a text file is a script, and a frame restriction in the Content Security Policy stops other sites from displaying your pages invisibly on top of theirs to capture clicks. These cost little and are worth setting once, in one place, for every response.

## The OWASP Top 10

The Open Worldwide Application Security Project publishes a widely used list of the most critical risks in web applications, revised in 2025.

| Rank | Category | In plain words |
|---|---|---|
| 1 | Broken access control | Users can do or see what they should not |
| 2 | Security misconfiguration | Unsafe settings, defaults and exposed features |
| 3 | Software supply chain failures | Vulnerable or tampered components and build tools |
| 4 | Cryptographic failures | Weak or missing protection of sensitive data |
| 5 | Injection | Input treated as commands |
| 6 | Insecure design | Flaws built into the plan, not just the code |
| 7 | Authentication failures | Weak ways of proving identity and managing sessions |
| 8 | Software or data integrity failures | Trusting code or data without verifying it |
| 9 | Security logging and alerting failures | Attacks go unrecorded or unnoticed |
| 10 | Mishandling of exceptional conditions | Errors handled badly, leaking data or failing open |

Use it as a review checklist, not a complete standard. Insecure design in particular cannot be tested away afterwards; it asks whether security was considered when the feature was planned, for instance whether anyone asked what happens if a parent requests a thousand password resets.

## Secrets, components and errors

Passwords, API keys and signing keys do not belong in source code or in a repository, where they are copied and remain in the history. Keep them in environment settings or a secrets manager and replace any that are exposed. Keep a list of the third-party libraries and services the application uses, update them, remove unused ones and install only from trusted sources. Show users a plain error message and keep the details, such as stack traces and database messages, in protected logs. When something fails, fail safely: refuse the action rather than allow it.

## Records and testing

An application should record sign-ins, failed access checks, changes to payment details and errors, with the time, the account and the source, so that an intrusion leaves traces somebody can read. Never write passwords, tokens or full card numbers into logs, which are often less protected than the database. Decide who looks at alerts and what counts as unusual, such as hundreds of refused requests from one address.

Testing for security can be modest and still effective. Sign in as two different users and try to reach each other's records by changing numbers in addresses and requests. Run a tool that reports known vulnerabilities in the libraries the application uses, and fix what it finds in order of exploitation and exposure. Scanners such as OWASP ZAP can probe a test copy of your own application, never a live system belonging to someone else, and never without the owner's written permission. Findings become tasks with owners, not a report that nobody opens.

> [!CASE] MOVEit Transfer, 2023
> MOVEit Transfer is a product organisations use to exchange files securely. In late May 2023, criminals from the CL0P group began exploiting a previously unknown SQL injection flaw in it, later numbered CVE-2023-34362, against servers reachable from the internet. According to a joint advisory from US agencies, they installed a web shell, a small program that gives remote control through a web page, called LEMURLOOT, and used it to steal data. The vulnerability was added to the Known Exploited Vulnerabilities catalogue in early June. Organisations that had done nothing wrong themselves were affected because they or their suppliers ran the product. The attackers did not need encryption to extort their victims; having the files was enough.

The case shows why the basics matter and why they are not the whole answer. A query built without parameters in one product exposed files belonging to many organisations. For users of such software, the lessons are to limit which internet addresses can reach it, apply vendor fixes immediately, watch for unexpected files and accounts and avoid keeping data on the transfer server longer than necessary.

## Exercises

1. Run the injection program and then try the safe function with a name containing an apostrophe, such as O'Brien. Explain why the safe version handles it and the unsafe version fails.
2. Add a role to the invoice example so that the bursar may view any invoice but not change it, and write two tests that would catch a mistake.
3. Draw the trust boundaries of an online library's renewal feature and list one check at each.
4. Take any web form you have used and write the validation rules the server should apply to each field.
5. Using the OWASP list, review a design that emails parents a link to view their child's report without signing in. Name the risks and propose a better design.

## Summary

Treat everything from the browser as untrusted, validate it on the server and keep it apart from commands with parameterised queries and output encoding. Protect session cookies, guard state-changing requests against forgery and check authorisation on every request. The OWASP Top 10 helps review designs and code, secrets and dependencies need care and errors should fail safely.
