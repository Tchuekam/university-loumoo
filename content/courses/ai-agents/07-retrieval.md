---
title: Retrieval and Knowledge Integration
summary: Finding the right passages for a question with keyword and meaning-based search, combining them, and making every claim in an answer checkable.
practice: 150
objectives:
  - Decide whether a knowledge base should be retrieved from or placed in the context whole.
  - Split documents into chunks that keep their meaning and their source.
  - Implement BM25 keyword search and combine it with semantic search by reciprocal rank fusion.
  - Require citations and verify them in code.
  - Measure retrieval quality separately from the quality of the final answer.
terms:
  - term: Retrieval-augmented generation
    definition: Answering with a model that is first given passages retrieved from a knowledge source for the question at hand.
  - term: Chunk
    definition: A passage of a document, small enough to retrieve and read on its own.
  - term: BM25
    definition: A ranking function for keyword search that rewards rare query words and repeated occurrences, with diminishing returns and a correction for document length.
  - term: Embedding
    definition: A list of numbers representing a piece of text, such that texts with similar meaning have similar lists.
  - term: Reciprocal rank fusion
    definition: A way to merge several ranked lists by adding, for each item, one divided by a constant plus its rank in each list.
  - term: Reranking
    definition: Scoring a shortlist of retrieved passages again with a stronger, slower model before using the best of them.
  - term: Recall at k
    definition: The share of the relevant passages that appear among the first k results.
  - term: Grounding
    definition: Basing an answer on identified sources, so that each claim can be traced to one.
sources:
  - rag
  - bm25
  - rrf
  - anthropic-retrieval
  - anthropic-context
quiz:
  - q: A knowledge base contains about 40,000 tokens of policy text. What should you try first?
    options:
      - Build a vector database with reranking.
      - Put the whole text in the context, with prompt caching.
      - Split it into ten-word chunks.
      - Train a new model on it.
    answer: 1
    why: A small knowledge base fits comfortably in a modern context. Retrieval adds a way to miss things; use it when the material is too large or changes too often.
  - q: A user searches for the error code "TS-999". Which search is most likely to find the exact entry?
    options:
      - Keyword search such as BM25.
      - Semantic search with embeddings.
      - Random sampling.
      - Sorting by date.
    answer: 0
    why: Exact identifiers are matched by words. Embeddings capture meaning and can blur one code into a similar-looking one.
  - q: In reciprocal rank fusion with a constant of 60, document A is ranked 1st by one search and not found by the other; B is ranked 3rd by both. Which scores higher?
    options:
      - A, with 1/61.
      - They tie.
      - B, with 2/63.
      - Neither has a score.
    answer: 2
    why: A scores 1/61, about 0.0164. B scores 1/63 twice, about 0.0317. Agreement between searches counts for more than one high placing.
  - q: Why add context to a chunk before indexing it?
    options:
      - To make the chunk longer for billing.
      - So that a passage which refers to "the company" or "this period" can still be found and understood.
      - Because models cannot read short text.
      - To hide the source.
    answer: 1
    why: A chunk torn from its document often loses the names and dates it depends on. A sentence of context restores them.
  - q: An answer cites a passage for a quotation that the passage does not contain. How should a system catch this?
    options:
      - Ask the model whether it is sure.
      - Trust the citation, since it names a real passage.
      - Remove all citations.
      - Check in code that each quotation appears in the passage it cites.
    answer: 3
    why: Exact quotation is mechanically verifiable. A check in code catches fabricated support that looks convincing to a reader.
  - q: Recall at five is high but answers are still wrong. Where should you look next?
    options:
      - At whether the model used the passages faithfully and whether they actually answer the question.
      - At the size of the index on disk.
      - At the colour of the interface.
      - Nowhere, since retrieval succeeded.
    answer: 0
    why: Retrieval and answering fail separately. Good passages can still be ignored, misread or insufficient.
---

Ask a model about your university's late-submission rule and it will produce a sensible-sounding rule. It may even be the rule at some university. It is not yours unless yours was in front of the model when it answered.

Retrieval puts the right text in front of the model at the right time. The idea was named **retrieval-augmented generation**, or RAG, in a 2020 paper by Lewis and colleagues, which combined a generating model with a searchable index of Wikipedia. Today the same pattern grounds agents in company handbooks, codebases, case law and course notes, and an agent can do better than the original: it can search again when the first results disappoint.

## Do you need retrieval at all?

Retrieval is a way of choosing part of the material, and choosing can go wrong. If everything fits in the context, you can skip the choice. Anthropic's guidance for knowledge bases under about 200,000 tokens is to include the whole thing in the prompt and use prompt caching to keep it affordable. Reach for retrieval when the material is larger than that, changes often, must be filtered by permission or when cost per question matters at volume.

## The pipeline

```diagram
type: flow
caption: Preparation happens once per document. Search, ranking and answering happen for every question.
steps:
  - label: Collect
    detail: Gather documents and record where each came from
  - label: Chunk
    detail: Split into passages that make sense alone
  - label: Index
    detail: Build keyword and embedding indexes
  - label: Search
    detail: Find candidates for the question
  - label: Rank
    detail: Merge and rerank to a short list
  - label: Answer with citations
    detail: The model answers from the passages and names them
```

## Preparing the documents

Most retrieval failures that look like search problems begin earlier, in what was indexed. Text pulled from web pages carries menus and cookie notices; text pulled from PDFs carries running headers, page numbers and columns read in the wrong order. Look at the extracted text before indexing it. A page of output that a person cannot follow will not serve a model either.

Keep, with each document, the facts you will need to filter and cite: its title, its address, the date it took effect, its version and who may read it. Remove duplicates and superseded versions, or a search will happily return last year's rule beside this year's. Decide how updates arrive. When a document changes, replace all of its chunks; when it is withdrawn, delete them. An index that is only ever added to drifts away from the truth it was built to serve.

## Chunking

A chunk is the unit that gets found and quoted. Too large, and a single relevant sentence drags pages of noise with it; too small, and the sentence loses the heading and the names that give it meaning. Split along the structure the author already made, such as headings and paragraphs, and pack paragraphs together up to a modest size. Keep the source and heading with every chunk.

```python
import re

def chunks(name: str, text: str, limit: int = 800) -> list[dict]:
    """Split on headings, then pack paragraphs up to `limit` characters."""
    out: list[dict] = []
    heading, buffer = name, ""

    def flush() -> None:
        nonlocal buffer
        if buffer.strip():
            out.append({"id": f"{name}#{len(out) + 1}",
                        "heading": heading, "text": buffer.strip()})
        buffer = ""

    for part in re.split(r"\n\s*\n", text):
        if part.startswith("#"):
            flush()
            first, _, part = part.partition("\n")
            heading = first.lstrip("# ")
        if buffer and len(buffer) + len(part) > limit:
            flush()
        buffer += part + "\n\n"
    flush()
    return out
```

The identifier matters as much as the text: it is what an answer will cite. Keep it stable when a document is edited, or citations saved last month will point somewhere else.

## Keyword search with BM25

Keyword search finds passages that share words with the question. **BM25** is the ranking function that has served as the standard for decades, described in depth by Robertson and Zaragoza. For a query \(q\) and a passage \(d\) it adds up, over the query's words,

$$
\mathrm{score}(q,d) = \sum_{t \in q} \mathrm{IDF}(t) \, \frac{f_{t,d}\,(k_1+1)}{f_{t,d} + k_1 L_d}
$$

$$
L_d = 1 - b + b \, \frac{|d|}{\mathrm{avgdl}}
$$

Here \(f_{t,d}\) is how often word \(t\) occurs in the passage, \(|d|\) is the passage length and \(\mathrm{avgdl}\) the average length. \(\mathrm{IDF}(t)\) is larger for words found in few passages, so "plagiarism" counts for more than "the". The fraction rewards repeated occurrences with diminishing returns, and the length factor \(L_d\) stops long passages from winning merely by containing more words. Common settings are \(k_1\) between 1.2 and 2 and \(b\) about 0.75.

```python
import math
from collections import Counter

def words(text: str) -> list[str]:
    return re.findall(r"[a-z0-9]+", text.lower())

class BM25:
    def __init__(self, docs: list[str], k1: float = 1.5,
                 b: float = 0.75):
        self.docs = [Counter(words(d)) for d in docs]
        self.lengths = [sum(c.values()) for c in self.docs]
        self.mean = sum(self.lengths) / len(docs)
        self.found_in = Counter(t for c in self.docs for t in c)
        self.k1, self.b = k1, b

    def score(self, query: str, i: int) -> float:
        total = 0.0
        for term in set(words(query)):
            f = self.docs[i][term]
            if not f:
                continue
            n = self.found_in[term]
            idf = math.log((len(self.docs) - n + 0.5) / (n + 0.5) + 1)
            length = 1 - self.b + self.b * self.lengths[i] / self.mean
            total += idf * f * (self.k1 + 1) / (f + self.k1 * length)
        return total

    def search(self, query: str, k: int = 5) -> list[int]:
        scored = [(self.score(query, i), i) for i in range(len(self.docs))]
        return [i for s, i in sorted(scored, reverse=True)[:k] if s > 0]
```

The whole method is a few lines, runs instantly on thousands of passages and is easy to explain when it returns something surprising. It does not know that "lateness" and "late submission" are the same subject.

## Semantic search with embeddings

An **embedding model** turns a text into a vector of numbers, trained so that texts with similar meaning lie close together. To search, embed every chunk once, embed the question and rank chunks by the angle between the vectors, usually as cosine similarity.

$$
\cos(\mathbf{a}, \mathbf{b}) = \frac{\mathbf{a} \cdot \mathbf{b}}{\lVert \mathbf{a} \rVert \, \lVert \mathbf{b} \rVert}
$$

```python
def cosine(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.hypot(*a) * math.hypot(*b))

def semantic_search(question: str, vectors: list, embed,
                    k: int = 5) -> list[int]:
    query = embed(question)
    ranked = sorted(range(len(vectors)),
                    key=lambda i: cosine(query, vectors[i]), reverse=True)
    return ranked[:k]
```

The `embed` function is whichever embedding model you choose; its provider's documentation gives the call. Two rules are easy to break. Use the same model for chunks and questions, and re-embed everything when you change it. For large collections, a vector index trades a little accuracy for speed; for a few thousand chunks, comparing every vector is fine.

## Combining the two

Each search has blind spots. Keyword search misses paraphrases; embeddings can blur exact identifiers. Run both and merge the lists. Their scores are not comparable, but their ranks are. **Reciprocal rank fusion**, introduced by Cormack and colleagues, gives each passage

$$
\mathrm{RRF}(d) = \sum_{r \in R} \frac{1}{k + \mathrm{rank}_r(d)}
$$

where \(R\) is the set of ranked lists and \(k\) is a constant, usually 60.

```python
def fuse(rankings: list[list[int]], k: int = 60) -> list[int]:
    scores: dict[int, float] = {}
    for ranking in rankings:
        for rank, doc in enumerate(ranking, start=1):
            scores[doc] = scores.get(doc, 0.0) + 1 / (k + rank)
    return sorted(scores, key=scores.get, reverse=True)
```

A passage that both searches rank reasonably well rises above one that a single search ranks first. A **reranker**, a model that reads the question and a passage together and scores the match, can then reorder the best hundred or so and pass on the top few. It is slower and costs more, so it is applied only to a shortlist.

## Keeping the meaning of a chunk

A chunk that says "the fee rose by 3% over the previous year" is useless if it no longer says which fee or which year. **Contextual retrieval** repairs this: before indexing, a model reads the whole document and writes a short note situating each chunk, which is added to the chunk for both kinds of search.

```python
def contextualize(document: str, chunk: str, ask) -> str:
    note = ask(
        "In one or two sentences, say where this excerpt sits in the "
        "document and what it refers to. Reply with those sentences only.",
        f"<document>\n{document}\n</document>\n"
        f"<excerpt>\n{chunk}\n</excerpt>")
    return f"{note}\n{chunk}"
```

The `ask` function is the helper from chapter 3. Sending the whole document for every chunk is expensive unless the document is cached between calls, so process one document's chunks together.

> [!CASE] What context and reranking bought in one study
> Anthropic measured retrieval failures as the share of relevant passages missing from the top twenty results, averaged over several collections. Ordinary embeddings failed 5.7% of the time. Adding a context note to each chunk before embedding cut this to 3.7%, a reduction of 35%. Adding the same treatment to BM25 and combining the two cut it to 2.9%, 49% lower than the start. Reranking the results cut it to 1.9%, a reduction of 67%.
>
> The absolute numbers belong to their collections. The shape of the result is worth carrying: several modest techniques, each addressing a different kind of miss, compounded into a large gain, and each step was measured before the next was added.

## Answers that can be checked

Give the model the passages with their identifiers and require a citation for each claim. Ask it to quote the few words that support an important claim; a quotation can be verified by a program.

```python
def unsupported(answer: str, passages: dict[str, str]) -> list[str]:
    """Find quotations that their cited passage does not contain."""
    problems = []
    for quote, ref in re.findall(r'"([^"]{8,})"\s*\[([^\]]+)\]', answer):
        source = " ".join(passages.get(ref, "").split()).lower()
        if " ".join(quote.split()).lower() not in source:
            problems.append(f"{quote!r} is not in {ref}")
    return problems
```

Ask for quotations in the form `"exact words" [identifier]`, run the check and, when it fails, send the problems back for a correction, as `ask_checked` does in chapter 3. The check does not prove that the claim follows from the quotation, but it removes the most dangerous failure: support that does not exist. The instructions should also give an honest way out: when the passages do not answer the question, say so.

> [!EXAMPLE] One question through the whole system
> A student asks, "I'm two days late with my essay. What happens?" The keyword search ranks a passage headed *Late submission* first, because it shares the word "late". The semantic search also finds it, and adds a passage on *Extensions for illness*, which shares no words with the question but is about the same situation. Fusion puts *Late submission* first and *Extensions* second.
>
> The model answers that five marks are deducted per day and that an extension can be requested for illness, quoting a short phrase from each passage with its identifier. The check confirms that both quotations appear where they are cited. Had the model added that the penalty stops after a week, with no passage saying so, a reader could see that the sentence has no citation, and an evaluation that looks for unsupported claims would catch it.
>
> The answer ends by saying what the passages do not cover: whether this essay already has an agreed extension. That is a matter for the student's record, which calls for a different tool.

## Permissions and freshness

A retrieval system can leak as easily as it can inform. If staff guidance and student handbooks share an index, a student's question must never be answered from the staff pages. Filter by permission **before** ranking, in code, using the identity of the signed-in person.

```python
def visible(passages: list[dict], roles: set[str]) -> list[dict]:
    return [p for p in passages if p["audience"] in roles]
```

Do not retrieve everything and ask the model to withhold what the reader may not see. Give it only what it may use. For freshness, store the effective date and prefer the current version; where rules changed recently, include the date in the answer so that the reader can judge it.

## Retrieval as a tool

In the classic pipeline, the program searches once and the model answers. An agent can treat search as a tool instead: it searches, reads what came back, notices that the term used in the documents differs from the question's and searches again. It can follow a reference from one document to another, which single-shot retrieval cannot. The price is more model calls and more variable behaviour, so give it a search budget, show it which passages it has already seen and keep the citation check.

## Choosing an approach

| Approach | Finds well | Misses | Add it when |
|---|---|---|---|
| Whole text in context | Everything, with no search step | Nothing, until the text outgrows the window | The material is small and stable |
| Keyword search | Names, codes and exact phrases | Paraphrases and synonyms | Users share the documents' vocabulary |
| Embeddings | Meaning across different wording | Exact identifiers, at times | Users ask in their own words |
| Fused keyword and embeddings | Both of the above | Passages that need their surroundings to make sense | One method alone leaves clear gaps |
| Fusion with reranking and chunk context | Harder, more specific questions | Questions the documents cannot answer | Measured recall is still too low |

Each row costs more than the one above in money, latency and parts to maintain. Move down only when your test questions show what is being missed.

## Measuring retrieval

Measure the search on its own before judging answers. Collect questions with the passages that should be found, then compute **recall at k**: the share of relevant passages among the first \(k\) results, averaged over questions.

```python
def recall_at_k(results: list[list[str]], wanted: list[set[str]],
                k: int = 5) -> float:
    shares = [len(set(found[:k]) & need) / len(need)
              for found, need in zip(results, wanted)]
    return sum(shares) / len(shares)
```

Where do the questions come from? The best source is real ones: search logs, help-desk messages and the questions students actually ask, with the right passages marked by someone who knows the material. Model-written questions are a useful start but tend to reuse the passage's own words, which flatters keyword search. Precision, the share of returned passages that are relevant, matters too when the context is tight.

Then judge answers: is each claim supported by a cited passage, is anything important missing and does the answer decline when the material does not contain it? Include questions that have no answer in your collection. A system that has only ever been tested on answerable questions has never practised saying "I don't know".

## Exercises

1. Chunk ten pages of real documentation with `chunks`. Read the results and fix the two worst splits, either in the function or in the documents.
2. Index the chunks with `BM25` and write twenty questions with the chunk each should find. Report recall at one and at five.
3. Add an embedding model and fuse the two rankings. Compare recall on the same twenty questions, and study any question that got worse.
4. Ask your agent for quoted citations and run `unsupported` on fifty answers. How often is support missing, and what kind of question causes it?
5. Add five questions that your documents cannot answer. Change the instructions until the agent declines them without declining answerable ones.

## Summary

Retrieval grounds answers in material the model did not learn, or learned out of date. Skip it when the material fits in the context. Otherwise chunk along the document's structure, search by words and by meaning, fuse the rankings, rerank the shortlist and give each chunk enough context to stand alone. Require citations and check quotations in code, let an agent search again when the first attempt misses and measure retrieval and answering separately, including on questions that have no answer.
