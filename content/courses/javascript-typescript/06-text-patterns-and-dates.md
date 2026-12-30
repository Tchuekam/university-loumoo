---
title: Text, Patterns, Dates and JSON
summary: What a string is really made of, how to search text with patterns without freezing a server, and how to handle dates, money and data exchange.
practice: 90
objectives:
  - Explain why the length of a string can differ from the number of characters a person sees, and compare text reliably.
  - Write regular expressions to find, check and replace text, and recognise patterns that can run away.
  - Format numbers, money, dates and lists for readers in different languages.
  - Avoid the common pitfalls of Date, and describe what Temporal offers instead.
  - Turn data into JSON and back, knowing what is lost on the way.
terms:
  - term: Code unit
    definition: A 16-bit number. JavaScript strings are sequences of these, and length counts them.
  - term: Code point
    definition: The number Unicode gives to a character, from zero to just over one million.
  - term: Grapheme cluster
    definition: What a reader sees as one character, which may be made of several code points.
  - term: Regular expression
    definition: A pattern that describes a set of strings, used to search, check and replace text.
  - term: Catastrophic backtracking
    definition: The explosive growth in work when a pattern can match the same text in very many ways and then fails.
  - term: ISO 8601
    definition: A standard written form for dates and times, such as 2026-03-05T18:00:00Z.
  - term: JSON
    definition: A text format for exchanging data, built from objects, arrays, strings, numbers, booleans and null.
sources:
  - mdn-guide
  - ecma-262
  - ecma-402
  - uax29
  - cloudflare-2019
  - mdn-temporal
  - webkit-temporal
  - es2026-news
quiz:
  - q: What does the length of a string count?
    options:
      - Characters as a reader sees them.
      - 16-bit code units.
      - Bytes when saved to disk.
      - Words.
    answer: 1
    why: Characters outside the basic range take two code units, and some visible characters are made of several code points.
  - q: Two strings look identical but compare as unequal. What is a likely cause?
    options:
      - One was typed with a different font.
      - JavaScript compares strings at random.
      - One uses a single accented character and the other a letter followed by a combining accent.
      - The strings are stored in different variables.
    answer: 2
    why: Unicode allows both forms. Normalising both strings makes them comparable.
  - q: Why can `/^(a+)+$/` freeze a program on a long string of a's ending in "!"?
    options:
      - The engine tries a very large number of ways to split the a's before failing.
      - The exclamation mark is illegal in regular expressions.
      - The pattern allocates one gigabyte of memory at once.
      - Anchors force the engine to restart the program.
    answer: 0
    why: Nested repetition gives exponentially many ways to match, and a backtracking engine tries them all.
  - q: What does `new Date(2026, 0, 15).getMonth()` return?
    options:
      - "1"
      - "15"
      - "12"
      - "0"
    answer: 3
    why: Months in the Date object are numbered from 0, so January is 0.
  - q: In a time zone one hour ahead of UTC, what instant is new Date('2026-03-01')?
    options:
      - Midnight local time on 1 March.
      - Midnight UTC on 1 March, which is 01.00 local time.
      - Noon local time on 1 March.
      - An invalid date.
    answer: 1
    why: A date-only string is read as UTC, while a date and time without an offset is read as local time.
  - q: What happens to a Date object when it is turned into JSON and parsed back?
    options:
      - It remains a Date.
      - It is removed.
      - It becomes a string.
      - It becomes a number of seconds.
    answer: 2
    why: JSON has no date type. You must convert the string back yourself.
  - q: Which tool correctly formats 300000 CFA francs for a French-speaking reader in Cameroon?
    options:
      - "amount.toFixed(2) + ' F'"
      - "String(amount).padStart(6, ' ')"
      - "A regular expression that inserts commas"
      - "Intl.NumberFormat with the locale fr-CM and currency XAF"
    answer: 3
    why: The Intl objects apply the conventions of a locale, including separators and the currency's usual form.
---

Text is the most common data a program handles: names, messages, amounts typed into forms, dates from a server, files of records. It looks simple until a name has an accent, a phone number has spaces, a date arrives from another time zone or a search pattern meets a string it was not designed for. This chapter deals with each of these.

## What a string is made of

Computers store text as numbers. **Unicode** assigns every character a number called a **code point**, covering practically every writing system as well as symbols and emoji. JavaScript strings are sequences of 16-bit **code units**. Common characters take one unit; characters beyond the first 65,536 code points, including most emoji, take two, called a surrogate pair. The `length` property counts units, not what you see:

```javascript
console.log('Zo\u00eb'.length, '👍'.length, '👍'.codePointAt(0).toString(16));

const family = '👨‍👩‍👧';
console.log(family.length, [...family].length);
const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
console.log([...segmenter.segment(family)].length);
```

```text
3 2 1f44d
8 5
1
```

The family emoji is one symbol on screen, five code points (three people joined by two invisible joiners) and eight code units. Spreading a string with `[...text]` splits it into code points, and `Intl.Segmenter` splits it into **grapheme clusters**, what a reader calls characters. This matters when you truncate a message to fit a space, or count the characters of a name in any alphabet: cutting at a code unit can leave half a character behind.

```diagram
type: layers
caption: One visible symbol can be several code points, and each code point one or two code units.
layers:
  - { label: "What a reader sees", detail: "One grapheme cluster: the family emoji" }
  - { label: "Code points", detail: "Five: three people and two joiners" }
  - { label: "Code units", detail: "Eight, which is what `length` reports" }
```

Accents bring a second surprise. The letter É can be stored as one code point, or as E followed by a separate combining accent. Both display identically and compare as different:

```javascript
const typed = '\u00c9milie';
const pasted = 'E\u0301milie';
console.log(typed === pasted, typed.length, pasted.length);
console.log(typed.normalize('NFC') === pasted.normalize('NFC'));
```

```text
false 6 7
true
```

Text copied from different devices can arrive in either form, so a lookup by name fails for no visible reason. Normalise text with `normalize('NFC')` when it enters your program, and compare names for a reader's language with `localeCompare`, or an `Intl.Collator` when you sort many.

A search box should usually ignore both case and accents, so that typing "emilie" finds Émilie. An `Intl.Collator` with its sensitivity set to `base` treats letters that differ only in those ways as equal:

```javascript
const collator = new Intl.Collator('fr', { sensitivity: 'base' });
const members = ['Ngozi', 'Émilie', 'Tabi'];
console.log(members.find((name) => collator.compare(name, 'emilie') === 0));
```

```text
Émilie
```

Keep the name as the member typed it, and ignore the differences only while comparing. A person's name is not yours to simplify.

## Working with text

Most everyday jobs use a handful of methods: `split` and `join` to break text apart and reassemble it, `trim` to remove surrounding spaces, `replaceAll`, `startsWith`, `endsWith`, `includes` and `padStart`. A record copied from a spreadsheet can be taken apart like this:

```javascript
const line = '  Ngozi ; 25 000 ; 2026-03  ';
const [name, amount, month] = line.split(';').map((part) => part.trim());
console.log(name, Number(amount.replaceAll(' ', '')), month);
console.log(String(7).padStart(3, '0'), 'njangi'.startsWith('nj'));
```

```text
Ngozi 25000 2026-03
007 true
```

Template literals, met in chapter 1, build new strings from values. A function placed directly before a template literal, called a **tag**, receives the fixed parts and the values separately, which libraries use to escape values safely when building HTML or database queries.

## Regular expressions

A **regular expression** is a pattern for text, written between slashes. Its flags change how it behaves: `g` finds all matches, `i` ignores case and `u` or `v` treat the pattern as full Unicode.

| Piece | Matches |
|---|---|
| `\d`, `\w`, `\s` | A digit; a letter, digit or underscore; white space |
| `.` | Any character except a line break |
| `[abc]`, `[^abc]` | One of these; anything but these |
| `a?`, `a*`, `a+` | Zero or one; zero or more; one or more |
| `a{4}`, `a{2,5}` | Exactly four; between two and five |
| `^`, `$` | Start and end of the text |
| `(...)`, `(?<name>...)` | A group, optionally named |
| `x\|y` | Either x or y |

`test` answers yes or no, `match` and `matchAll` return the matched text and groups, and `replace` rewrites it. Named groups make the results readable:

```javascript
const text = 'Paid 25000 on 2026-03-05 and 10000 on 2026-04-02';
const pattern = /(?<amount>\d+) on (?<date>\d{4}-\d{2}-\d{2})/g;

for (const { groups } of text.matchAll(pattern)) {
  console.log(groups.date, groups.amount);
}
console.log(text.replace(/(\d{4})-(\d{2})-(\d{2})/g, '$3/$2/$1'));
```

```text
2026-03-05 25000
2026-04-02 10000
Paid 25000 on 05/03/2026 and 10000 on 02/04/2026
```

To check that a whole string has a certain form, anchor the pattern with `^` and `$`; without them it only needs to find a match somewhere inside. A Cameroonian mobile number, nine digits beginning with 6 and optionally prefixed by +237, can be checked after removing spaces:

```javascript
const mobile = /^(\+237)?6\d{8}$/;
for (const number of ['670000000', '+237 670 000 000', '770000000']) {
  console.log(number, mobile.test(number.replace(/\s/g, '')));
}
```

```text
670000000 true
+237 670 000 000 true
770000000 false
```

One trap deserves notice. A pattern with the `g` flag remembers where its last match ended, so calling `test` twice can give different answers:

```javascript
const digit = /\d/g;
console.log(digit.test('a1'), digit.test('a1'));
```

```text
true false
```

Leave `g` off patterns used only for testing.

Sometimes the pattern is built from what a user typed, such as a search box that highlights matches. Characters like `.`, `(` and `?` have special meanings, so they must be escaped first, or the search finds the wrong things or raises an error:

```javascript
const escapePattern = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const query = 'late (march)';
console.log(new RegExp(query).test('Fee: late (March)'));
console.log(new RegExp(escapePattern(query), 'i').test('Fee: late (March)'));
```

```text
false
true
```

Without escaping, the parentheses form a group instead of matching themselves, so the plain search fails. Newer engines provide this function ready made as `RegExp.escape`. When a simple `includes` on lower-cased text would do, use that instead and avoid the problem.

## When patterns run away

Most engines, including those in JavaScript, match patterns by **backtracking**: they try one way of matching, and if it fails they go back and try another. Some patterns offer an enormous number of ways to match the same text. In `/^(a+)+$/`, a run of a's can be divided between the inner and outer repetition in countless ways, and when the text ends with something else, the engine tries them all before giving up. Each extra letter roughly doubles the work. Twenty letters are instant; a few dozen can take longer than you are willing to wait:

```javascript
const risky = /^(a+)+$/;
console.log(risky.test('aaaaaaaaaaaaaaaaaaaa!'));
```

```text
false
```

A JavaScript program runs on a single thread, so while a pattern is backtracking nothing else happens: the page freezes, or a server answers no one. An attacker who can send text to such a pattern can bring a service down, which is known as a regular expression denial of service.

> [!CASE] One pattern that stopped a large network
> On 2 July 2019, Cloudflare, whose servers stand in front of a great many websites, deployed a new rule to its web application firewall. The rule contained a regular expression that backtracked catastrophically. Processor use reached 100 per cent on the machines handling web traffic worldwide, and for about 27 minutes visitors to sites behind Cloudflare saw errors.
>
> The company's own account explains that several things had to go wrong together: the pattern itself, a protection against excessive processor use that had been removed by mistake some weeks earlier, and a deployment process that sent rules everywhere at once. The firewall used a backtracking engine of the same family as JavaScript's. The lesson is to treat patterns as code that can fail in production, to test them against long and hostile input and to limit how much text they see.

Avoid nested repetition such as `(a+)+` and overlapping alternatives such as `(a|a)*`, limit the length of input before matching it, and prefer simple string methods where they will do.

## Numbers, money and lists for people

The `Intl` objects format values according to the conventions of a **locale**, a language and region such as `en-GB` or `fr-CM`. They know which separators to use, where the currency goes and how dates are written:

```javascript
const amount = 300_000;
console.log(new Intl.NumberFormat('en-GB').format(amount));
console.log(new Intl.NumberFormat('fr-CM', { style: 'currency', currency: 'XAF' }).format(amount));

const due = new Date(2026, 2, 5);
console.log(new Intl.DateTimeFormat('en-GB', { dateStyle: 'full' }).format(due));
console.log(new Intl.DateTimeFormat('fr-CM', { dateStyle: 'long' }).format(due));
console.log(new Intl.ListFormat('fr').format(['Ngozi', 'Tabi', 'Abena']));
```

```text
300,000
300 000 FCFA
Thursday, 5 March 2026
5 mars 2026
Ngozi, Tabi et Abena
```

The spaces in the franc amount are special characters that stop it from breaking across two lines. Do not write your own formatting with regular expressions or string slicing; a locale-aware formatter handles cases you have not thought of. Format values only for display, and keep numbers and dates as numbers and dates inside the program.

## Dates and time

The built-in `Date` object dates from the first version of the language and copied a design from early Java. It represents an instant, counted in milliseconds since the start of 1970 in UTC, but most of its methods speak in the local time zone of the computer, and its conventions surprise almost everyone:

```javascript
console.log(new Date('2026-03-01').toISOString());
console.log(new Date('2026-03-01T00:00').toISOString());
console.log(new Date(2026, 1, 29).toDateString());

const end = new Date(2026, 0, 31);
end.setMonth(end.getMonth() + 1);
console.log(end.toDateString());
```

```text
2026-03-01T00:00:00.000Z
2026-02-28T23:00:00.000Z
Sun Mar 01 2026
Tue Mar 03 2026
```

These results come from a computer one hour ahead of UTC, as in Cameroon. A date written without a time is read as midnight UTC, but a date with a time and no offset is read as local, so the two strings above are an hour apart, and in a time zone behind UTC the first would fall on the previous day. Months are numbered from zero. Impossible dates such as 29 February 2026 are silently rolled forward, and adding a month to 31 January lands in March.

Practical rules follow. Store instants as ISO 8601 strings with an explicit offset or a final `Z`. Treat a calendar date, such as a due date, as a string like `2026-03-05` rather than as a moment. Be explicit about time zones when formatting. And test date code with the last days of months, the end of February and the turn of the year.

## Calendar dates and time zones

A due date is not an instant. "5 March" means the same day to a member in Bamenda and a member in Toronto, so keep it as a string such as `2026-03-05`. Strings in this form sort correctly as they stand, year first. When you need arithmetic, do it in UTC, where there is no daylight saving and every day has 24 hours:

```javascript
function addDays(isoDate, days) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

console.log(addDays('2026-02-27', 2), addDays('2026-12-31', 1));
console.log(['2026-03-05', '2025-12-30', '2026-02-28'].toSorted());
```

```text
2026-03-01 2027-01-01
[ '2025-12-30', '2026-02-28', '2026-03-05' ]
```

A meeting, by contrast, happens at one instant that reads differently in different places. Store the instant once, and let the formatter convert it to each reader's zone, using names from the international time zone database such as `Africa/Douala`:

```javascript
const meeting = new Date('2026-03-05T17:00:00Z');
for (const timeZone of ['Africa/Douala', 'America/Toronto', 'Asia/Shanghai']) {
  const local = new Intl.DateTimeFormat('en-GB', { timeZone, dateStyle: 'medium', timeStyle: 'short' });
  console.log(timeZone.padEnd(16), local.format(meeting));
}
```

```text
Africa/Douala    5 Mar 2026, 18:00
America/Toronto  5 Mar 2026, 12:00
Asia/Shanghai    6 Mar 2026, 01:00
```

For the member in Shanghai the meeting falls on the next day, which is worth saying in an invitation. Never convert between zones by adding a fixed number of hours: offsets change with daylight saving in many countries, and governments sometimes change the rules.

## Temporal

A replacement called **Temporal** has been designed to fix these problems, with separate types for a calendar date, a time of day, an exact instant and a date and time in a named zone, all immutable. It reached the final stage of the standards process in March 2026, for inclusion in the 2027 edition, and is now supported by current versions of Chrome, Firefox and Safari and by Node.js 26. On older versions you need a polyfill, a library that provides the same interface.

```javascript
// needs Node 26
const start = Temporal.PlainDate.from('2026-01-31');
console.log(start.add({ months: 1 }).toString()); // 2026-02-28

const meeting = Temporal.ZonedDateTime.from('2026-03-05T18:00[Africa/Douala]');
console.log(meeting.withTimeZone('America/Toronto').toString());
// 2026-03-05T12:00:00-05:00[America/Toronto]

const christmas = Temporal.PlainDate.from('2026-12-25');
console.log(start.until(christmas, { largestUnit: 'day' }).days); // 328
```

Adding a month to 31 January gives the last day of February instead of spilling into March, a meeting time carries its zone with it, and the number of days between two dates is a single method. Where your target environments support it, prefer Temporal for new code; you will still meet `Date` for many years.

## Exchanging data with JSON

**JSON** is the usual format for data sent between programs and saved to files. It allows objects, arrays, strings, numbers, booleans and `null`, and nothing else. `JSON.stringify` writes it and `JSON.parse` reads it:

```javascript
const record = { name: 'Ngozi', joined: new Date(2026, 0, 5), note: undefined, total: 75_000 };
const text = JSON.stringify(record);
console.log(text);

const back = JSON.parse(text);
console.log(typeof back.joined, back.note);
const revived = JSON.parse(text, (key, value) => (key === 'joined' ? new Date(value) : value));
console.log(revived.joined.getFullYear(), revived.total + 1);
```

```text
{"name":"Ngozi","joined":"2026-01-04T23:00:00.000Z","total":75000}
string undefined
2026 75001
```

The date became a string, and in UTC it reads as 4 January, although the member joined on 5 January local time: a calendar date stored as an instant has moved. The `undefined` property vanished. Functions and class methods are dropped too, and large integers lose precision, as chapter 2 showed. A second argument to `parse`, the **reviver**, can turn strings back into dates.

Text from outside may not be valid JSON at all, and `parse` then raises a `SyntaxError` that your program should catch. Even valid JSON may not have the shape you expect. Check the fields you rely on before using them, a task that TypeScript alone cannot do, as chapter 13 explains.

## Exercises

1. Write `truncate(name, max)` that shortens a name to at most `max` visible characters, adding an ellipsis, without splitting an emoji or an accented letter.
2. Write a pattern for amounts such as `25 000`, `25000` or `25.000` francs that rejects letters and negative numbers, and test it with ten inputs, including a very long one.
3. Format the same amount and date for three locales of your choice and describe two differences in conventions.
4. Given due dates as strings like `2026-03-05`, write a function that returns how many days late a payment is, without creating instants that shift with the time zone.
5. Write `loadMembers(text)` that parses JSON, checks that it is an array of objects with a name and a whole-number contribution, and reports the first problem it finds.

## Summary

Strings are sequences of 16-bit units, so visible characters may take several, and normalisation makes equal-looking text compare equal. Regular expressions search and check text; nested repetition can make them run for an impractically long time. Use `Intl` to format for people. `Date` counts months from zero, reads date-only strings as UTC and rolls impossible dates forward, so keep calendar dates as strings or use Temporal where available. JSON carries only basic types, so restore and check data after parsing it.
