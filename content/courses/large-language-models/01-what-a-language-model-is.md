---
title: What a Language Model Is
summary: A language model predicts the next piece of text. This chapter builds one by hand and follows that simple idea to today's large models.
practice: 45
objectives:
  - Explain what a language model computes and how generating text follows from it
  - Build and evaluate a bigram model, and say why it fails on sequences it has not seen
  - Outline how neural networks and the transformer changed what language models can do
  - Judge which tasks suit a large language model and which it handles badly
terms:
  - { term: Language model, definition: "A system that assigns probabilities to text, usually by predicting each next token from the ones before it." }
  - { term: Token, definition: "The unit a model reads and writes: often a word, part of a word or a punctuation mark." }
  - { term: n-gram model, definition: "A language model that predicts the next word from only the previous n − 1 words, using counts from a body of text." }
  - { term: Perplexity, definition: "A measure of how surprised a model is by a text. Lower is better." }
  - { term: Parameter, definition: "One of the numbers inside a neural network that training adjusts." }
  - { term: Hallucination, definition: "A fluent statement from a model that is false or has no support." }
  - { term: Knowledge cutoff, definition: "The date after which a model has seen no training data." }
sources: [jm-slp3, shannon-1948, bengio-2003, vaswani-2017, brown-2020, kalai-2025, hf-llm-course]
quiz:
  - q: A language model has produced the words "The capital of Cameroon is". What does it do next?
    options:
      - Looks the answer up in a database of facts
      - Assigns a probability to each possible next token and picks one
      - Searches the web for the most common continuation
      - Waits for a person to confirm the sentence
    answer: 1
    why: At its core a language model turns the text so far into a probability for every possible next token. Any look-up or search happens only if a program around the model provides it.
  - q: A bigram model gives a sentence a probability of zero. What is the most likely reason?
    options:
      - The sentence is longer than the training text
      - The sentence contains a grammatical error
      - At least one pair of neighbouring words never appeared in the training text
      - The model has too many parameters
    answer: 2
    why: A bigram model multiplies the probabilities of neighbouring pairs, so one unseen pair makes the whole product zero.
  - q: Model A has a perplexity of 12 on a test text and model B a perplexity of 30 on the same text. What can you conclude?
    options:
      - Model A was trained on the test text
      - Model A will answer questions more truthfully
      - Model B has fewer parameters
      - Model A found the text less surprising than model B did
    answer: 3
    why: Lower perplexity means the model assigned higher probability to the text. It says nothing by itself about truthfulness or size.
  - q: What did neural language models add that counting could not?
    options:
      - The ability to run without any training data
      - A guarantee that every output is true
      - The removal of the need for tokens
      - Representations that let what is learned about one word carry over to similar words
    answer: 3
    why: Words are mapped to vectors, and similar words get similar vectors, so a model can give sensible probabilities to sequences it has never seen word for word.
  - q: Which task suits a large language model used on its own, without any other tools?
    options:
      - Reporting today's exchange rate at a particular bank
      - Rewriting a formal letter in plainer English
      - Confirming that a payment reached an account this morning
      - Adding a long column of figures exactly
    answer: 1
    why: Rewriting depends on skill with language, which models have. The other tasks need current or private facts, or exact arithmetic, which call for tools.
  - q: Why can a model state something false in confident, well-formed sentences?
    options:
      - Its parameters are deleted during long conversations
      - It chooses to mislead when a question is hard
      - It is trained to produce likely text, which need not be true
      - It can only produce text that appeared in its training data
    answer: 2
    why: The training objective rewards likely continuations. Where the model lacks reliable knowledge, a likely-sounding guess can still be fluent.
  - q: In the course's example assistant for a farmers' cooperative, which piece is the language model?
    options:
      - The whole application that members see on their phones
      - The database of current market prices
      - The component that turns the assembled text into a continuation
      - The staff member who checks difficult answers
    answer: 2
    why: The product combines a model with instructions, data, tools and people. The model is only the part that generates text.
---

Type "Thank you for your" into a phone, and the keyboard may offer "message", "help" or "email". It has guessed what is likely to come next from text it has seen before. A large language model does the same job on a far greater scale: given some text, it estimates what comes next. Run that step repeatedly, adding each new piece to the input, and you get paragraphs, translations, working code and answers to questions.

This course explains how such models are built, how they behave and how to use them well. It assumes you can read simple Python. Each mechanism is shown first in a small form that you can run yourself, and then at the scale used in practice.

## Predicting the next piece

A **language model** assigns probabilities to text. In the form that matters here, it takes a sequence and returns a probability for every possible next unit. The units are **tokens**, which are usually words or pieces of words; chapter 2 explains how they are made. For now, treat each word as one token.

Suppose the input is "The rains came early, so the farmers planted their". A good model gives high probability to "maize", "seeds" and "crops", a little to "beans" and almost none to "spreadsheet". These numbers add up to one across the whole vocabulary, which may hold a hundred thousand tokens or more.

Generation is a loop. The model produces the probabilities, a program picks one token according to them, the token is appended to the input and the model runs again. It stops when it produces a special end token or reaches a length limit set by the program.

```diagram
type: cycle
caption: Text is generated one token at a time, each choice becoming part of the next input.
steps:
  - { label: "Read the text so far" }
  - { label: "Score every possible next token" }
  - { label: "Choose one token" }
  - { label: "Append it and repeat" }
```

Two consequences are worth keeping in mind from the start. The model writes no plan down before it begins: whatever it does to prepare an answer happens inside those repeated steps, or in text it has already written. And the choice of token is a separate decision made by the program, which is why the same prompt can give different answers on different occasions (chapter 7).

## Counting: the n-gram model

The oldest way to estimate these probabilities is to count. Take a body of text, called a **corpus**, and record how often each word follows each other word. To predict the next word, look at the last one and use the recorded proportions. This is a **bigram model**. Looking at the last two words gives a trigram model, and in general an **n-gram model** uses the previous n − 1 words.

Here is a complete bigram model over five sentences. The markers `<s>` and `</s>` stand for the start and end of a sentence, so the model also learns how sentences begin and end.

```python
from collections import Counter, defaultdict

corpus = """
the farmer plants maize in march
the farmer plants beans in april
the farmer sells maize in july
the trader buys maize at the market
the farmer sells beans at the market
"""

following = defaultdict(Counter)
for line in corpus.strip().split("\n"):
    words = ["<s>"] + line.split() + ["</s>"]
    for previous, word in zip(words, words[1:]):
        following[previous][word] += 1

def probabilities(previous):
    counts = following[previous]
    total = sum(counts.values())
    return {word: count / total for word, count in counts.most_common()}

for previous in ["farmer", "maize", "the"]:
    row = ", ".join(f"{w} {p:.2f}" for w, p in probabilities(previous).items())
    print(f"after {previous!r}: {row}")
```

```text
after 'farmer': plants 0.50, sells 0.50
after 'maize': in 0.67, at 0.33
after 'the': farmer 0.57, market 0.29, trader 0.14
```

Everything the model knows is in that table of counts. It has no idea what a farmer is. It only records that "farmer" was followed by "plants" twice and by "sells" twice.

> [!CASE] Shannon's approximations to English
> In 1948 Claude Shannon, founding information theory at Bell Labs, generated text from statistics of English to show how much structure counting captures. Letters drawn at random produced gibberish. Letters drawn according to how often they follow one another produced strings that looked vaguely English. Choosing whole words according to which word tends to follow which produced phrases such as "the head and in frontal attack on an English writer", locally plausible and globally meaningless. Shannon built these samples by hand, turning to pages of a book to find the next word.
>
> The experiment shows both halves of the story. More context produces more convincing text, and short context cannot keep a sentence on its subject.

## Measuring a model

To compare models we need a number. The natural one asks how much probability a model gives to text that really occurred. For a sentence of words \(w_1, \dots, w_N\), a model assigns a probability to each word given those before it, and the sentence's probability is their product. Long products of small numbers become tiny, so programs add logarithms instead.

**Perplexity** turns the average log probability back into an interpretable quantity:

$$
\text{PPL} = \exp\!\left(-\frac{1}{N}\sum_{i=1}^{N} \log p_i\right)
$$

Here PPL stands for perplexity, \(N\) is the number of words and \(p_i\) is the probability the model gave to word \(i\) after the words before it.

A perplexity of 1 would mean the model was certain of every word and always right. A perplexity of 100 means it was about as uncertain as if it had to choose evenly among 100 words at each step. Comparisons are meaningful only between models measured on the same text with the same way of splitting it into tokens.

```python
import math

def sentence_probability(sentence):
    words = ["<s>"] + sentence.split() + ["</s>"]
    total = 0.0
    for previous, word in zip(words, words[1:]):
        p = probabilities(previous).get(word, 0.0)
        if p == 0.0:
            return None, len(words) - 1
        total += math.log(p)
    return total, len(words) - 1

for sentence in ["the farmer sells maize at the market",
                 "the trader sells maize at the market",
                 "the farmer plants cassava in march"]:
    log_p, n = sentence_probability(sentence)
    if log_p is None:
        print(f"{sentence}: probability 0")
    else:
        print(f"{sentence}: perplexity {math.exp(-log_p / n):.2f}")
```

```text
the farmer sells maize at the market: perplexity 1.71
the trader sells maize at the market: probability 0
the farmer plants cassava in march: probability 0
```

The second sentence is perfectly good English, yet the model says it is impossible, because it never saw "trader sells". The third fails because "cassava" never appeared at all. Counting models were improved for decades with tricks that move some probability to unseen events, known as **smoothing**, and with much larger corpora. The underlying weakness remained: a count for one phrase tells the model nothing about similar phrases.

## The neural turn

In 2003 Yoshua Bengio and colleagues described a **neural language model** that attacked this weakness. Each word is represented by a list of numbers, a vector, and a neural network computes the probabilities of the next word from the vectors of the previous ones. Both the vectors and the network are learned from text.

The gain is **generalisation**. If "trader" and "farmer" end up with similar vectors, because they appear in similar places, then what the model learns about one carries over to the other. A sentence the model has never seen can still receive a sensible probability.

The numbers that training adjusts, in the vectors and in the network, are the model's **parameters**. Training works by showing the model real text, measuring how little probability it gave to the word that actually came next, and nudging every parameter so that this word would be a little more likely next time. Chapter 3 works through this process.

Early neural language models looked at only a few previous words. Recurrent networks, popular in the 2010s, carried a running summary forward through a sentence, so that in principle the distant past could matter. In practice the summary faded, and training them was slow because words had to be processed one after another.

## The transformer and large models

In 2017 researchers at Google introduced the **transformer** in a paper titled "Attention Is All You Need". Its central operation, attention, lets the model relate every word in the input directly to every other word, and it can process the positions of a sequence in parallel on the graphics processors used for training. Chapter 4 takes the mechanism apart.

Parallel training made it practical to use far more data and far larger networks. In 2020 OpenAI's GPT-3 paper described a model with 175 billion parameters that could perform tasks it had not been specifically trained for, such as translation or answering questions, when shown a few examples in its input. Researchers then found ways to make such models follow instructions and hold conversations (chapter 6), and in late 2022 chat assistants reached the general public.

```diagram
type: timeline
caption: Milestones on the way to today's large language models.
events:
  - { time: "1948", label: "Shannon", detail: "Text generated from word statistics" }
  - { time: "2003", label: "Neural language model", detail: "Words as vectors, learned with a network" }
  - { time: "2017", label: "Transformer", detail: "Attention replaces recurrence" }
  - { time: "2020", label: "GPT-3", detail: "Learning tasks from examples in the input" }
  - { time: "2022", label: "Chat assistants", detail: "Instruction-following models reach the public" }
```

## What "large" means

Three quantities have grown together. The first is the number of parameters, now commonly in the billions and in some systems far more. The second is the amount of training text, measured in trillions of tokens. The third is the computation spent, which needs thousands of specialised processors running for weeks or months. Chapter 5 explains how these quantities trade against one another.

Size is not the whole story. A smaller model trained carefully on good data can beat a larger, older one, and a small model that runs cheaply is often the better engineering choice for a narrow task.

## Strengths and weaknesses

A large language model has absorbed patterns from an enormous amount of writing. That gives it real skills and real gaps, and the two are easy to confuse because the output sounds equally assured in both cases.

| Often reliable | Often unreliable | Why the second is hard |
|---|---|---|
| Rewriting, summarising and translating widely used languages | Exact arithmetic over long inputs | It predicts text rather than calculating |
| Explaining well-documented ideas | Obscure facts, names, dates and citations | Thin training data invites a plausible guess |
| Drafting code in popular languages | Events after its knowledge cutoff | It was never shown them |
| Sorting and labelling messages | Anything private, such as your own records | It has never seen them |

A model that states something false or unsupported in a fluent way is said to **hallucinate**. The word is loose, but the cause is not mysterious. The model is trained to produce likely text, and a likely sentence is not always a true one. Researchers at OpenAI and Georgia Tech argued in 2025 that the way models are usually scored makes matters worse: a test that gives credit for a correct guess and nothing for "I don't know" rewards guessing.

Every model also has a **knowledge cutoff**: a date after which it has seen nothing. Asked about something later, it may say it does not know, or it may invent an answer that matches older patterns.

## Open and hosted models

A developer can reach a model in two main ways. A **hosted model** runs on its maker's computers and is called over the internet through a programming interface, usually paid for by the amount of text processed. An **open-weight model** is published as a file of parameters that anyone with suitable hardware can download and run, under whatever licence the maker attaches.

Each has costs that are easy to overlook. A hosted model needs no hardware and is often the most capable option, but every request leaves your systems, the price and behaviour can change and the service needs a working connection. An open-weight model keeps data where you put it and can be adapted freely within its licence, but someone must provide the hardware, keep it running and check the licence's conditions. "Open-weight" also does not mean open in the full sense: the training data and the code used to produce the model are often not published.

For Achille the choice is not obvious. Members' phones have patchy connections, the cooperative has no server room and the field officers are not engineers. He will need figures on quality and cost before deciding, and chapters 11 and 12 show how to get them.

## A model is not a product

People often say "the model" when they mean a whole application. The difference matters for design, cost and responsibility.

```diagram
type: layers
caption: A product built on a language model. Only one layer is the model itself.
layers:
  - { label: "Interface", detail: "The app or messaging service a person uses" }
  - { label: "Application", detail: "Rules, logging, limits and checks written by developers" }
  - { label: "Context", detail: "Instructions, the conversation and retrieved documents" }
  - { label: "Model", detail: "Turns the context into the next tokens" }
  - { label: "Data and tools", detail: "Databases, search and programs the application can call" }
```

The model produces text. The application decides what text the model sees, what it is allowed to do with the output and what a person finally receives. When an assistant gives a wrong price, the fault may lie in the model, in the data it was given or in the code around it, and finding out which is the first step to fixing it.

## The running example

Achille is a developer at an invented farmers' cooperative in Dschang, in the West Region of Cameroon. The cooperative has several hundred members, and its two field officers spend much of each week answering the same questions by phone: when to plant, what the cooperative pays per bag this week, how to apply for an input loan. Achille has been asked whether an assistant on members' phones could answer some of these, in French and English, and perhaps in Cameroonian Pidgin.

The question runs through the course. Each chapter gives him something to decide: what the text costs to process, whether a general model is enough, how to give it current prices, whether to train it further, how to check its answers and what could go wrong. The cooperative and its people are invented so that we can change the details freely; the problems are ordinary ones.

> [!PRACTICE] Draw the boundary
> Before reading on, list five questions a member might send. For each, write what a model would need in order to answer it correctly: general farming knowledge, this week's figures, the member's own records or a human decision. Keep the list. You will return to it in chapters 9 and 13.

## Exercises

1. Add three sentences of your own to the corpus in the bigram example and predict the new probabilities for the words after "the" before running the code.
2. Extend the program to a trigram model. Find a sentence that the bigram model accepts but the trigram model rejects, and explain why.
3. Change `probabilities` so that every word in the vocabulary receives a small extra count, often called add-k smoothing. Compare the perplexity of the three test sentences for k = 1 and k = 0.1.
4. Take an answer from any chat assistant about a subject you know very well. Mark each claim as correct, wrong or unverifiable, and note which kind of weakness in this chapter each error resembles.

## Summary

A language model assigns probabilities to what comes next in a text, and generating text means choosing a next token and repeating. Counting word pairs gives a working model in a few lines, but it cannot handle anything it has not seen. Neural networks fixed this by representing words as learned vectors that let knowledge carry over between similar words, and the transformer made it practical to train such networks on very large amounts of text. The resulting large language models write and transform language well, yet they remain predictors of likely text: they can be fluent and wrong, they know nothing after their cutoff and they see only what they are given. A product built on a model is more than the model, and most of the engineering lies in the parts around it.
