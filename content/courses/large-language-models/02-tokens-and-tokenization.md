---
title: Tokens and Tokenization
summary: Models read pieces of text called tokens. How text is cut up decides what a model costs, how much it can hold and how well it handles different languages.
practice: 60
objectives:
  - Explain why models use subword tokens rather than characters or whole words
  - Train a byte-pair encoding tokenizer on a small vocabulary and encode new words with it
  - Account for the effect of language and script on token counts, cost and context
  - Recognise behaviour that comes from tokenization rather than from the model
terms:
  - { term: Tokenizer, definition: "The program that splits text into tokens and turns each into a number, and back again." }
  - { term: Vocabulary, definition: "The fixed set of tokens a model knows, each with its own number." }
  - { term: Byte-pair encoding, definition: "A method that builds a vocabulary by repeatedly joining the most frequent neighbouring pair of symbols." }
  - { term: Subword, definition: "A piece of a word, such as a stem or an ending, used as a token." }
  - { term: Special token, definition: "A reserved token with a structural meaning, such as the end of a document or the start of a speaker's turn." }
  - { term: Chat template, definition: "The fixed pattern that turns a conversation into the single stream of tokens a model reads." }
  - { term: Glitch token, definition: "A token that leads a model to behave strangely, usually because it was rare in training." }
sources: [jm-slp3, hf-llm-course, sennrich-2016, petrov-2023, ahia-2023, glitch-tokens]
quiz:
  - q: Why do most language models use subword tokens instead of whole words?
    options:
      - Whole words cannot be represented as numbers
      - Subwords let a fixed vocabulary spell any text, including rare and new words
      - Subwords make every language use the same number of tokens
      - Whole words would make the model unable to learn grammar
    answer: 1
    why: A finite list of whole words misses names, typos and new coinages. With subwords, common words are one token and rare ones are assembled from pieces.
  - q: In byte-pair encoding, which pair is merged at each step of training?
    options:
      - The pair that occurs most often in the current splits
      - The pair made of the two longest symbols
      - The pair that appears first in the alphabet
      - The pair chosen by a person who reviews the list
    answer: 0
    why: Each step joins the most frequent neighbouring pair, so common letter sequences gradually become single tokens. A fixed rule breaks ties.
  - q: A tokenizer was trained on English text. What happens to text in a script it rarely saw?
    options:
      - It is rejected with an error
      - It is translated into English first
      - It is split into many small pieces, often single bytes
      - It is stored as a single token for the whole sentence
    answer: 2
    why: Few merges apply to unfamiliar sequences, so the text falls apart into small units and needs far more tokens for the same content.
  - q: Why can two languages cost different amounts to process with the same hosted model?
    options:
      - Providers charge a fee for each language
      - The same meaning can need many more tokens in one language than in another
      - Some languages are processed on slower computers by rule
      - Non-English text is always translated twice
    answer: 1
    why: Services charge per token, and token counts for equivalent text differ greatly between languages, so the price of the same content differs.
  - q: A model often miscounts the letters in a word. Which fact about tokenization helps explain this?
    options:
      - The model receives tokens, not individual letters
      - Tokenizers delete vowels to save space
      - Every word is one token, so words have no parts
      - Letters are only visible during training
    answer: 0
    why: A word may reach the model as one or two tokens. It has to have learned their spelling indirectly, which it does imperfectly.
  - q: Why should an application stop user text from being read as a special token?
    options:
      - Special tokens cost more than ordinary ones
      - Special tokens cannot be shown on a screen
      - A user could otherwise imitate the markers that separate instructions from messages
      - The model would forget its vocabulary
    answer: 2
    why: Special tokens mark structure such as whose turn it is. If typed text becomes a real special token, a user can forge a system instruction or end a message early.
  - q: You need the exact length of a long document in tokens before sending it to a model. What should you do?
    options:
      - Count its words and add ten per cent
      - Divide the number of characters by four
      - Run the tokenizer for that model over the document
      - Ask a different model how long it is
    answer: 2
    why: Rules of thumb are rough, especially outside English. Only the model's own tokenizer gives the real count.
---

A network computes with numbers, so before a model can read text the text must be cut into units and each unit given a number. The program that does this is the **tokenizer**, and the units are **tokens**. The choice sounds like plumbing. It decides how much a request costs, how long a document the model can take in, which languages it serves well and some of its strangest mistakes.

## Why not characters or words

The simplest choices both fail. If each character were a token, the vocabulary would be tiny, but sequences would be long, and the model would spend much of its effort working out which letters form which words. If each word were a token, sequences would be short, but the vocabulary could never be complete. New names, spelling mistakes, inflected forms and words from other languages would all be unknown.

Modern models sit between the two. Common words are single tokens. Rarer words are built from **subwords**, pieces such as "plant", "ing" or "Yaoun". Anything at all can be spelled from small pieces if need be, so nothing is unknown.

```diagram
type: flow
caption: What happens to text on its way into a model, and on the way back out.
steps:
  - { label: "Text", detail: "Planting starts in March" }
  - { label: "Split", detail: "Pieces from a fixed vocabulary" }
  - { label: "Numbers", detail: "Each piece has an ID" }
  - { label: "Model", detail: "Predicts the next ID" }
  - { label: "Text", detail: "IDs turned back into pieces" }
```

## Byte-pair encoding

The most widely used way to choose the pieces is **byte-pair encoding**, or BPE. It began as a data compression method, and Rico Sennrich and colleagues adapted it for machine translation in 2016 to deal with rare words. The idea fits in one sentence: start with single characters, then repeatedly merge the pair of neighbouring symbols that occurs most often, and record each merge.

The next program runs the method on four words with made-up counts, the same small example used in the Sennrich paper. The underscore marks the end of a word, so that "est" at the end of a word can differ from "est" in the middle.

```python
from collections import Counter

words = {"low": 5, "lower": 2, "newest": 6, "widest": 3}
splits = {word: list(word) + ["_"] for word in words}

def pair_counts():
    pairs = Counter()
    for word, count in words.items():
        symbols = splits[word]
        for pair in zip(symbols, symbols[1:]):
            pairs[pair] += count
    return pairs

def merge(symbols, a, b):
    i = 0
    while i + 1 < len(symbols):
        if symbols[i] == a and symbols[i + 1] == b:
            symbols[i : i + 2] = [a + b]
        i += 1

merges = []
for step in range(1, 9):
    pairs = pair_counts()
    a, b = max(pairs, key=lambda p: (pairs[p], p))
    for word in words:
        merge(splits[word], a, b)
    merges.append((a, b))
    print(f"merge {step}: {a} + {b} (seen {pairs[a, b]} times)")

for word in words:
    print(f"{word:7} -> {' | '.join(splits[word])}")
```

```text
merge 1: t + _ (seen 9 times)
merge 2: s + t_ (seen 9 times)
merge 3: e + st_ (seen 9 times)
merge 4: o + w (seen 7 times)
merge 5: l + ow (seen 7 times)
merge 6: w + est_ (seen 6 times)
merge 7: n + e (seen 6 times)
merge 8: ne + west_ (seen 6 times)
low     -> low | _
lower   -> low | e | r | _
newest  -> newest_
widest  -> w | i | d | est_
```

After eight merges the frequent word "newest" is a single token, "low" is a unit and the common ending "est_" has been discovered. Nobody told the program about endings. A real tokenizer does the same over billions of words for tens or hundreds of thousands of merges, and the number of merges sets the vocabulary size.

## Encoding new text

Training happens once. Afterwards, new text is encoded by applying the recorded merges in the order they were learned.

```python
def encode(word):
    symbols = list(word) + ["_"]
    for a, b in merges:
        merge(symbols, a, b)
    return symbols

for word in ["lowest", "newer", "slowest"]:
    print(f"{word:7} -> {' | '.join(encode(word))}")
```

```text
lowest  -> low | est_
newer   -> ne | w | e | r | _
slowest -> s | low | est_
```

"lowest" never appeared in training, yet it becomes two meaningful pieces. "newer" falls into small fragments because its combination of letters was never frequent enough to merge. Each finished piece is then replaced by its number in the vocabulary. Decoding reverses the process by joining the pieces.

## Bytes and scripts

Computers store text as bytes. In the standard UTF-8 encoding, a plain Latin letter takes one byte, an accented letter usually two and a character from many other writing systems three or four. Many tokenizers, including the one introduced with GPT-2, run BPE over bytes rather than characters. Every possible text can then be represented, because there are only 256 byte values to start from.

```python
for label, word in [("English", "school"), ("French", "école"), ("Amharic", "ትምህርት ቤት"), ("Yoruba", "ilé-ẹ̀kọ́")]:
    print(f"{label:8} {word}: {len(word)} characters, {len(word.encode('utf-8'))} bytes")
```

```text
English  school: 6 characters, 6 bytes
French   école: 5 characters, 6 bytes
Amharic  ትምህርት ቤት: 8 characters, 22 bytes
Yoruba   ilé-ẹ̀kọ́: 9 characters, 16 bytes
```

Python counts what the standard calls code points, so the tone marks in the Yoruba word count separately. The point stands either way: the same idea starts as far more raw units in some scripts than in others, and only merges learned from plenty of text in that language will bring the number down.

## Other ways to build a vocabulary

Byte-pair encoding is one member of a family. **WordPiece**, used by Google's BERT models, also merges pieces step by step but prefers merges that raise the likelihood of the training text rather than simply the most frequent pair. The **unigram** method works in the other direction: it starts with a large set of candidate pieces and removes those that contribute least. Both, like BPE, end with a list of pieces and a rule for splitting new text.

A further choice is what to do with spaces. Many languages do not put them between words, so a tokenizer that assumes they do will serve those languages badly. The SentencePiece library treats the space as an ordinary symbol, often shown as "▁", and works directly on raw text. This also means the original text can be rebuilt exactly from the tokens.

| Unit | Vocabulary size | Sequence length | Unknown words | Typical problem |
|---|---|---|---|---|
| Characters | Very small | Very long | None | Much computation spent on spelling |
| Whole words | Unlimited in principle | Short | Frequent | Names and typos are lost |
| Subwords | Fixed, tens or hundreds of thousands | Moderate | None with a byte fallback | Uneven across languages |
| Bytes only | 256 | Very long | None | Expensive to train and run |

Vocabulary size is itself a trade-off. A larger vocabulary makes sequences shorter, which saves computation at every step, but each token needs its own learned vector and rare tokens get little practice.

## Special tokens and chat templates

A vocabulary also holds **special tokens** that stand for structure rather than text: the end of a document, the start of a message, whose turn it is. A chat system turns a conversation into one long sequence using a **chat template**. The template differs between models, but a typical one looks like this, with invented marker names:

```text
<|system|>You answer questions for members of the cooperative.<|end|>
<|user|>When is the maize input loan due?<|end|>
<|assistant|>
```

The model continues the text after the last marker, and its special end token tells the program to stop. Two practical rules follow. First, use the template that the model was trained with; a wrong template often produces rambling or oddly formatted replies. Second, never let text typed by a user turn into real special tokens. If it could, someone could type a fake system message and have the model treat it as an instruction from the application.

## Tokens are money and space

Hosted models usually charge per token, separately for input and output. Every model also has a **context window**, a maximum number of tokens it can consider at once, covering the instructions, the conversation, any documents and the reply.

A common rule of thumb for English is about four characters, or three quarters of a word, per token. It is only a rule of thumb. Code, tables, long numbers and many languages behave very differently, so when the figure matters, count with the tokenizer of the model you will actually use. Libraries such as the Hugging Face tokenizers, and the token-counting endpoints of hosted services, do this.

Numbers deserve a note. Some tokenizers split a long number into irregular chunks, so the model sees "1,250,000" as a handful of pieces that do not line up with thousands. This is one reason arithmetic is harder for models than it looks.

## Budgeting a request

The context window is shared by everything the model reads and writes in one call, so it has to be budgeted like any other limit. A typical request from Achille's assistant might contain the pieces below. The figures are illustrative estimates for an English conversation, not measurements.

```python
budget = {
    "instructions": 400,
    "price list and calendar": 1500,
    "retrieved documents": 2500,
    "conversation so far": 1200,
    "new question": 80,
    "reserved for the reply": 500,
}
window = 8000
used = sum(budget.values())
for part, tokens in budget.items():
    print(f"{part:24} {tokens:5}  {tokens / used:5.1%}")
print(f"{'total':24} {used:5}  of {window}")
for factor in [1, 2, 4]:
    needed = used * factor
    print(f"language needing {factor}x tokens: {needed:6}  fits: {needed <= window}")
```

```text
instructions               400   6.5%
price list and calendar   1500  24.3%
retrieved documents       2500  40.5%
conversation so far       1200  19.4%
new question                80   1.3%
reserved for the reply     500   8.1%
total                     6180  of 8000
language needing 1x tokens:   6180  fits: True
language needing 2x tokens:  12360  fits: False
language needing 4x tokens:  24720  fits: False
```

Two lessons follow. Most of a request is usually material the application chose to include, not the user's question, so trimming documents and old turns saves far more than shortening instructions by a sentence. And a design that fits comfortably in one language may not fit at all in another. Applications normally decide in advance what to drop first, such as the oldest turns or the lowest-ranked document, rather than letting a request fail.

## Languages are not treated equally

A tokenizer learns its merges from the text it was built on. If that text was mostly English, English comes out short and other languages long. Researchers have measured the gap. A 2023 study led by Aleksandar Petrov compared translations of the same sentences and found that some languages needed up to about fifteen times as many tokens as others, depending on the tokenizer. A separate study by Orevaoghene Ahia and colleagues, covering 22 languages on a commercial service, found differences of around five times and noted that the languages that cost more also tended to perform worse, and were often spoken where the service was least affordable.

The consequences compound. A user of a disadvantaged language pays more for the same answer, waits longer for it, fits less history into the context window and often gets a weaker answer too.

For Achille's assistant this is a practical question, not an abstract one. French and English are likely to be handled efficiently. Cameroonian Pidgin, with its own spellings, may be split into many pieces, and a local language written with tone marks may fare much worse. Before promising anything he should run sample messages in each language through the tokenizer of each candidate model and compare the counts.

## Strange behaviour that starts in the tokenizer

Some odd habits of models have nothing to do with reasoning. Asked how many times a letter appears in a word, a model may fail because it never saw the letters: the word arrived as one or two tokens, and it must have learned their spelling indirectly. Trailing spaces, capital letters and punctuation can change which tokens appear, and so change an answer.

> [!CASE] SolidGoldMagikarp
> In February 2023 two researchers, Jessica Rumbelow and Matthew Watkins, reported that certain strings made GPT-2 and GPT-3 behave bizarrely. Asked to repeat "SolidGoldMagikarp", the models could answer with something unrelated or refuse. The strings had their own tokens in the vocabulary.
>
> The likely explanation is a mismatch between two sets of data. SolidGoldMagikarp was a username that appeared over and over in the text used to build the tokenizer, frequent enough to earn a token, but hardly at all in the text used to train the model. The model had a slot for the token and almost no experience of it. The general lesson is that a model's parts are built at different times from different data, and the gaps between them show up as behaviour.

> [!PRACTICE] Count before you guess
> Take one paragraph in English and translate it into another language you know. Use any public token-counting tool to count both versions for one model. Record the ratio of tokens and the ratio of words, and note which is larger.

## Testing a tokenizer before you commit

Choosing a model means choosing its tokenizer, and a short test reveals most problems in advance. Collect twenty or so messages that resemble the real ones, including names of places and people, prices, dates, local words and the mixtures of languages that people actually type. Then record, for each candidate model, the number of tokens per message and per language.

Look beyond the totals. Inspect how a few important words are split: the name of the cooperative, the crops it buys, the currency. A word broken into many fragments is not necessarily handled badly, but it is a warning to test the model's use of that word with particular care. Check too what happens to numbers with separators and to accented text copied from different keyboards, since two strings that look identical on screen can be stored as different characters. Normalising text to one standard form before tokenizing avoids that last trap.

Keep the test messages. When the provider releases a new model, rerunning them takes minutes and shows at once whether costs have changed.

## Exercises

1. Run the BPE program with 4 merges instead of 8 and explain which words change and why.
2. Add the word "lowest" with a count of 4 to the training words. Which merges change, and does "newer" encode differently afterwards?
3. Write a function that takes a list of texts and returns the average number of bytes per character for each. Apply it to short samples in three languages you can read or copy from a reliable source.
4. A service charges the same price per input token in every language. Estimate what a month of 2,000 questions of 40 words each would cost in English if the price is 2 units of money per million tokens, then repeat for a language needing three times as many tokens. State your assumption about tokens per word.

## Summary

Text reaches a model as numbered tokens from a fixed vocabulary. Byte-pair encoding builds that vocabulary by merging the most frequent neighbouring symbols, so common words become single tokens while rare ones are spelled from pieces, and working over bytes lets any text be represented. Special tokens and chat templates give a conversation its structure and must not be forgeable by users. Because merges are learned from particular data, languages and scripts differ sharply in how many tokens they need, which changes price, speed and capacity. Some puzzling model behaviour, from miscounted letters to glitch tokens, begins at this first step.
