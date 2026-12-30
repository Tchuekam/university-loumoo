---
title: Grounding, Retrieval and Tools
summary: A model alone cannot know your prices or your records. Retrieval brings the right text into the context, and tools let an application act on the model's requests.
practice: 90
objectives:
  - Explain why models state falsehoods and how grounding reduces, but does not remove, them
  - Build a simple retrieval system and explain where word matching fails
  - Describe how a model uses a tool and what the application must check
  - Decide which parts of a problem belong to the model, to data and to ordinary code
terms:
  - { term: Grounding, definition: "Tying a model's answer to sources or data supplied for the request." }
  - { term: Retrieval-augmented generation, definition: "Finding relevant documents for a question and adding them to the context before the model answers." }
  - { term: Embedding search, definition: "Retrieval that compares vectors representing meaning rather than matching words." }
  - { term: Chunk, definition: "A passage that a document is split into so that it can be retrieved on its own." }
  - { term: Tool, definition: "A function the application offers that the model can ask to have run." }
  - { term: Citation, definition: "A pointer from a statement to the passage that supports it." }
sources: [jm-slp3, kalai-2025, lewis-2020, mata-2023, moffatt-2024]
quiz:
  - q: Which best explains why a model may invent a plausible reference?
    options:
      - It is designed to mislead when unsure
      - It generates likely text, and a likely-looking reference need not exist
      - References are removed from all training data
      - It can only copy references it has stored exactly
    answer: 1
    why: The model produces what references usually look like. Without retrieval or checking, nothing ensures the specific one is real.
  - q: In retrieval-augmented generation, what happens before the model writes its answer?
    options:
      - The model is retrained on the documents
      - The documents are deleted to save space
      - Relevant passages are found and placed in the context
      - The temperature is raised
    answer: 2
    why: The model's parameters are unchanged. The application searches for relevant text and supplies it with the question.
  - q: In the chapter's program, why did "How should I keep my corn?" find nothing useful?
    options:
      - It shared no words with the storage document, which speaks of drying and storing maize
      - The program has no storage document
      - Questions cannot be searched
      - Corn is a special token
    answer: 0
    why: Matching words misses synonyms and other forms. Searching by meaning, or adding synonyms, would help.
  - q: When a model asks for a tool to be called, who actually runs it?
    options:
      - The model, inside its parameters
      - The user, by hand
      - The tokenizer
      - The application, after checking the request
    answer: 3
    why: The model only writes a request. Code decides whether it is allowed and valid, runs it and returns the result.
  - q: A model asks to call a function that does not exist. What should the application do?
    options:
      - Create the function
      - Return an error the model can read, and run nothing
      - Run the closest match
      - Stop the whole service
    answer: 1
    why: Requests are untrusted input. Unknown names and wrong arguments should be rejected safely and reported back.
  - q: A tribunal held that an airline was responsible for what its website chatbot told a customer. What follows for design?
    options:
      - Chatbots may say anything if a page elsewhere is correct
      - Only the model maker is ever responsible
      - What an assistant says should be treated as the organisation's own statement and checked accordingly
      - Assistants should never mention prices
    answer: 2
    why: The airline argued the chatbot was separate and lost. The organisation that deploys an assistant answers for its statements.
  - q: An answer cites a passage that was retrieved. What still needs checking?
    options:
      - Nothing, a citation proves it
      - Only the spelling
      - The font of the passage
      - That the passage is current and actually supports the statement
    answer: 3
    why: A model can cite a real passage that says something else, or an out-of-date one.
---

Chapter 1 showed two limits that no amount of training removes: a model knows nothing after its cutoff and nothing private. It will not know today's maize price or what a member owes. Worse, it may answer anyway. This chapter is about giving a model the facts it needs, and keeping the facts it should not invent out of its hands.

## Why models make things up

A model is trained to produce likely text. Where its knowledge is solid, the likely text is usually true. Where it is thin, an obscure date, a little-known person, a figure that changes weekly, the model can still produce text of the right shape. OpenAI and Georgia Tech researchers argued in 2025 that common tests reward this: a guess sometimes scores, while "I don't know" never does, so training and leaderboards nudge models towards guessing.

It helps to separate two kinds of error. A statement can be false about the world, such as a wrong date from the model's own memory. Or it can be unfaithful to the material supplied, saying something the retrieved passage does not say. Grounding mainly attacks the first. The second needs its own checks, and it is often easier to catch, because the source is right there to compare.

> [!CASE] Cases that never existed
> In 2023 two lawyers in New York filed a brief in Mata v. Avianca that cited several court decisions ChatGPT had produced. The cases did not exist, though their names, citations and quoted passages looked authentic. When asked, the model had affirmed that one was real.
>
> Judge P. Kevin Castel fined the lawyers and their firm 5,000 dollars in June 2023. He wrote that there is nothing inherently improper about using a reliable AI tool for assistance. The failure was filing its output without checking it, and then standing by it when questioned.

**Grounding** reduces the problem by putting the relevant facts into the context and asking the model to answer from them. It does not end it. A model can still misread a passage, combine two that should be kept apart or fill a gap with a guess.

## Retrieval-augmented generation

A company's documents are usually far larger than a context window, and most are irrelevant to any one question. **Retrieval-augmented generation**, a term from a 2020 paper by Patrick Lewis and colleagues, finds the relevant passages first and then asks the model to answer using them.

```diagram
type: flow
caption: Retrieval-augmented generation. Documents are prepared once; search and answering happen for every question.
steps:
  - { label: "Split documents", detail: "Into passages that stand alone" }
  - { label: "Index", detail: "Words, vectors or both" }
  - { label: "Search", detail: "Find passages for the question" }
  - { label: "Assemble", detail: "Instructions, passages, question" }
  - { label: "Answer", detail: "With the source shown" }
```

Splitting matters more than it sounds. A passage cut mid-rule can reverse its meaning, and one with no heading may not say which year it applies to. Each **chunk** should carry its title and date. The index is rebuilt when documents change, so a corrected price reaches the assistant without any change to the model, which is one of the main attractions of the design.

## A search you can read

The program below scores short documents against a question using word counts, giving more weight to rarer words, a scheme known as TF-IDF. The documents are invented.

```python
import math, re
from collections import Counter

documents = {
    "loans": "Input loans are repaid after harvest. The last repayment day is 30 November.",
    "prices": "This week the cooperative pays 14,500 francs for a bag of maize.",
    "meetings": "Members meet on the first Friday of each month at the market office.",
    "storage": "Dry maize well before storing it in sealed bags off the floor.",
}
STOP = {"the", "a", "of", "is", "are", "on", "at", "in", "for", "it", "my", "i", "do", "how",
        "when", "should", "this", "each", "after", "before"}

def words(text):
    return [w for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in STOP]

counts = {name: Counter(words(text)) for name, text in documents.items()}
spread = Counter(w for c in counts.values() for w in c)

def vector(c):
    return {w: n * (math.log(len(documents) / spread[w]) + 1) for w, n in c.items() if w in spread}

def cosine(a, b):
    dot = sum(a[w] * b.get(w, 0) for w in a)
    size = math.sqrt(sum(v * v for v in a.values()) * sum(v * v for v in b.values()))
    return dot / size if size else 0.0

def search(question):
    q = vector(Counter(words(question)))
    scored = sorted(((cosine(q, vector(c)), name) for name, c in counts.items()), reverse=True)
    return [(name, round(score, 2)) for score, name in scored[:2]]

for question in ["When is the last loan repayment day?", "How should I keep my corn?"]:
    print(question, search(question))
```

```text
When is the last loan repayment day? [('loans', 0.58), ('storage', 0.0)]
How should I keep my corn? [('storage', 0.0), ('prices', 0.0)]
```

The first question finds the right passage. The second finds nothing, although the storage document answers it: it speaks of maize and storing, not corn and keeping. A score of zero is also a warning that the two names listed are arbitrary, so a real system sets a threshold below which it says it found nothing.

## Splitting documents into passages

A retriever returns passages, not whole documents, so how documents are cut decides what can be found. Passages of a few paragraphs usually work better than single sentences, which lose their context, or whole files, which bury the point. Splitting at headings and paragraphs keeps ideas together, and repeating the heading in each passage keeps the context that a bare paragraph lacks.

```python
handbook = """# Input loans (2026 season)
Loans are for seed and fertiliser. They are repaid after harvest.

The last repayment day is 30 November.

# Storage
Dry maize well before storing it."""

def chunks(text):
    title, result = "", []
    for block in text.split("\n\n"):
        lines = block.split("\n")
        if lines[0].startswith("# "):
            title, lines = lines[0][2:], lines[1:]
        result.append(f"[{title}] " + " ".join(lines))
    return result

for chunk in chunks(handbook):
    print(chunk)
```

```text
[Input loans (2026 season)] Loans are for seed and fertiliser. They are repaid after harvest.
[Input loans (2026 season)] The last repayment day is 30 November.
[Storage] Dry maize well before storing it.
```

The second passage now says which loans and which season it concerns. Without the heading it would be a date with no meaning, and last year's version of it would look identical.

## Searching by meaning

**Embedding search** turns each passage and each question into a vector, using a model trained so that texts with similar meaning lie close together, and returns the nearest passages. It can connect corn with maize, and often a question in French with a passage in English. It is weaker than word matching for exact things, such as a product code or a member number, so many systems run both and merge the results. Evaluate retrieval on its own: for a set of real questions, check whether the passage that answers each one appears in the results. If it does not, no model can answer well.

## Measuring retrieval

Retrieval can be tested without any model at all. Write real questions, note which passage answers each, and count how often it appears among the first few results. This measure is often called recall at k.

```python
tests = [
    ("When is the last loan repayment day?", "loans"),
    ("What does a bag of maize cost this week?", "prices"),
    ("Where do members meet each month?", "meetings"),
    ("How should I keep my corn?", "storage"),
    ("Can I pay back the money later?", "loans"),
]

def found_at(k):
    hits = 0
    for question, wanted in tests:
        names = [name for name, score in search(question)[:k] if score > 0]
        hits += wanted in names
    return hits / len(tests)

print(f"right passage first: {found_at(1):.0%}, in the first two: {found_at(2):.0%}")
```

```text
right passage first: 60%, in the first two: 60%
```

Looking further down the list gains nothing here, because the two failures share no words with their passages at all. That tells the developer what to fix: not the number of results but the matching. Keep such a set and run it after every change to the documents, the splitting or the search.

## Asking for citations

When passages are placed in the context, give each an identifier and ask the model to cite the ones it used. The application can then show the source beside the answer, check that the cited identifier was actually supplied and, as in chapter 8, verify quoted words. Instruct the model to say when the passages do not answer the question, and test that it does, with questions whose answers are deliberately missing.

## Do you need retrieval at all?

If everything the assistant may need fits comfortably in the context, a few pages of rules and a price list, the simplest design is to include all of it every time. There is no search to go wrong, and repeated prefixes are often cheaper, as chapter 8 noted. Retrieval earns its complexity when the material is too large to include, changes often, differs by user or must be shown as a source. Start with the simple design and add retrieval when a measurement says it is needed.

## When retrieval goes wrong

| Symptom | Likely cause | Remedy |
|---|---|---|
| Right document, wrong answer | Passage cut apart or missing its heading | Split on structure; keep titles and dates |
| Out-of-date figure | Old versions still indexed | Remove or mark superseded documents |
| Nothing found | Different words or language | Add search by meaning; record what people ask |
| Another person's details appear | Search ignores permissions | Filter by user before searching |
| Confident answer with no source | Model filled the gap | Require citations; set a score threshold |

The fourth row is the most serious. A retrieval system must enforce the same permissions as the records behind it, filtering what a user may see before anything reaches the model. Telling the model not to reveal something it has been given is not a control.

## Tools

Some facts should not be searched for in text at all. A balance lives in a database; a sum should be computed. **Tool use** lets the model ask the application to run a function. The application describes the available functions and their parameters; the model replies with a structured request; the application runs it and returns the result, which the model then puts into words.

```diagram
type: sequence
caption: One question answered with a tool. The model requests; the application decides and acts.
messages:
  - { from: Member, to: Application, label: "What do you pay for maize?" }
  - { from: Application, to: Model, label: "Question and tool list" }
  - { from: Model, to: Application, label: "Request get_price(maize)" }
  - { from: Application, to: Database, label: "Checked query" }
  - { from: Database, to: Application, label: "14,500 francs" }
  - { from: Application, to: Model, label: "Tool result" }
  - { from: Model, to: Application, label: "Answer in words" }
```

The request is text written by a model, so treat it as untrusted input. The application checks that the tool exists, that the arguments are valid and that this user is allowed to make this request.

```python
import json

PRICES = {"maize": 14500, "beans": 32000}

def get_price(crop):
    if crop not in PRICES:
        return {"error": f"no price recorded for {crop}"}
    return {"crop": crop, "francs_per_bag": PRICES[crop]}

TOOLS = {"get_price": get_price}

def run_tool(request_text):
    request = json.loads(request_text)
    tool = TOOLS.get(request.get("tool"))
    if tool is None:
        return {"error": "no such tool"}
    try:
        return tool(**request.get("arguments", {}))
    except TypeError:
        return {"error": "wrong arguments"}

# things a model might send back
for request in ['{"tool": "get_price", "arguments": {"crop": "maize"}}',
                '{"tool": "get_price", "arguments": {"crop": "cocoa"}}',
                '{"tool": "get_price", "arguments": {"product": "maize"}}',
                '{"tool": "delete_member", "arguments": {"id": 4}}']:
    print(run_tool(request))
```

```text
{'crop': 'maize', 'francs_per_bag': 14500}
{'error': 'no price recorded for cocoa'}
{'error': 'wrong arguments'}
{'error': 'no such tool'}
```

Only the first request returns a price; the others are turned away without anything being run. Returning clear errors lets the model correct itself or tell the user it cannot help. A function that changes something, records a repayment or deletes a member, needs far stricter controls than one that reads a price, usually a person's approval. The course on AI agents takes up systems that chain many such steps.

Tools can be described to a model in many ways. The **Model Context Protocol**, published in late 2024, is one open standard that lets the same tool work with different assistants. A standard makes connecting easier; it does not make a tool safe. Each one added widens what a mistaken or manipulated model can reach, so offer only what the task needs, give each tool the narrowest permission that works and keep a log of every call with its arguments and result.

## Who is responsible for the answer

> [!CASE] The chatbot and the bereavement fare
> In 2022 a passenger asked Air Canada's website chatbot about reduced fares after a death in the family. It told him he could apply after travelling. The airline's policy page said otherwise, and it refused the refund. Before British Columbia's Civil Resolution Tribunal, Air Canada argued, among other things, that it could not be held liable for information from the chatbot.
>
> In February 2024 the tribunal rejected that argument, found negligent misrepresentation and ordered the airline to pay him the difference. The page being correct elsewhere did not excuse a wrong answer. The decision comes from a small-claims body and binds no higher court, but the principle is one any organisation should assume: what your assistant says, you have said.

## Dividing the work

| Need | Best handled by |
|---|---|
| Understanding a message in several languages | The model |
| Current prices, balances, calendars | A database, reached by a tool |
| Policies and guidance written in documents | Retrieval, with the source shown |
| Arithmetic, dates, totals | Ordinary code |
| Loan decisions and complaints | A person, helped by the above |

For the cooperative, most questions fall in the middle three rows. The model's job is to understand the question and phrase the answer. The facts come from records, and the decisions stay with people. Drawing that line early also makes testing easier, since each part can be checked for the one thing it is meant to do, and a fault found in one does not hide in another.

## Who keeps the knowledge current

A grounded assistant is only as good as its documents, and documents age. Someone must own each source, know when it was last checked and have the authority to withdraw it. For the cooperative that might be the accountant for prices and loan terms and a field officer for planting advice. Make the date of each passage visible to the member, so that an old figure announces itself. And keep a route back: when a member says an answer was wrong, record the question, the passages retrieved and the reply, find which of them was at fault and fix that one.

> [!PRACTICE] Sources and owners
> List every source your assistant would need. For each, write who owns it, how often it changes, who may see it and what should happen when it is out of date. A source with no owner is a source you should not use yet.

## Exercises

1. Add synonyms to the search program so that "corn" finds the storage document, then add a threshold and handle questions below it.
2. Write ten member questions with the passage that answers each, and report how often the right passage comes first.
3. Add a `get_loan_balance` tool that requires a member number and refuses to reveal another member's balance.
4. Redraw the sequence for a request the application must refuse.
5. Take an answer with a citation from any assistant, open the source and judge whether it supports the claim.

## Summary

Models invent plausible text where their knowledge is thin, and tests that reward guessing make this worse. Grounding puts facts into the context: retrieval finds passages, and tools fetch data or act through code that checks every request. Word search misses synonyms and embedding search misses exact strings, so both have a place, and retrieval should be measured on its own. The organisation that deploys an assistant is answerable for what it says, which is reason to keep facts in records, sums in code and serious decisions with people.
