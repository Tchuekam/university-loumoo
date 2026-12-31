---
title: Attention and the Transformer
summary: Attention lets every position in a text draw on the ones before it. You will compute it by hand and assemble the block from which modern language models are built.
practice: 90
objectives:
  - Explain queries, keys and values and compute an attention weight
  - Implement one attention head with a causal mask in plain Python
  - Describe the parts of a transformer block and what each is for
  - Explain why the cost of attention grows quickly with the length of the context
terms:
  - { term: Attention, definition: "An operation that builds each position's output as a weighted mix of information from other positions." }
  - { term: Query, definition: "The vector a position uses to say what it is looking for." }
  - { term: Key, definition: "The vector a position offers to be matched against queries." }
  - { term: Value, definition: "The information a position passes on to those that attend to it." }
  - { term: Causal mask, definition: "The rule that stops a position from attending to later positions." }
  - { term: Attention head, definition: "One complete set of query, key and value projections. Models run many in parallel." }
  - { term: Residual connection, definition: "Adding a layer's input to its output, so that information and gradients can pass straight through." }
  - { term: Positional encoding, definition: "Information about where each token stands, which attention alone would not know." }
sources: [vaswani-2017, jm-slp3, devlin-2019, nayak-2019, su-2021, tenney-2019, ainslie-2023, dao-2022, deepseek-2024, jain-2019, wiegreffe-2019, karpathy-gpt, b31-attention]
quiz:
  - q: What determines how much one position attends to another?
    options:
      - The match between the first position's query and the second's key
      - The distance between them alone
      - The number of letters in each word
      - A list of grammar rules supplied by the developer
    answer: 0
    why: The dot product of query and key gives a score, and softmax over the scores gives the weights. Position can influence the vectors, but no rule of distance decides by itself.
  - q: In the chapter's example, "meets" puts 0.84 of its attention on "cooperative". What does its output mostly consist of?
    options:
      - The query vector of "the"
      - The key vector of "meets"
      - The average of all four value vectors in equal parts
      - The value vector of "cooperative"
    answer: 3
    why: The output is the weighted sum of value vectors, so a weight of 0.84 makes that value dominate.
  - q: Why are attention scores divided by the square root of the key length?
    options:
      - To make the program run faster
      - To prevent later positions from being read
      - To turn the weights into whole numbers
      - To stop large scores from pushing softmax into giving nearly all weight to one position
    answer: 3
    why: Dot products of longer vectors spread more widely. Without scaling, softmax saturates and gradients become very small.
  - q: What does the causal mask achieve during training?
    options:
      - Each position predicts the next token using only earlier ones, so a whole text trains many predictions at once
      - It lets the model learn from future tokens first
      - It removes the need for positional information
      - It hides rare words from the model
    answer: 0
    why: With later positions hidden, every position is a valid next-token example, and they can all be computed in parallel.
  - q: A transformer had no positional information at all. What would it be unable to tell apart well?
    options:
      - Words in different languages
      - Short and long vocabularies
      - Capital and small letters
      - "Sentences with the same words in a different order, such as who paid whom"
    answer: 3
    why: Attention matches content, not place. Without position, and apart from the effect of the mask, order carries no signal.
  - q: What is the purpose of a residual connection?
    options:
      - To delete the output of weak layers
      - To compress the context
      - To let each layer add a correction while the original signal passes through unchanged
      - To translate between languages
    answer: 2
    why: Adding the input back makes deep stacks trainable, because information and gradients have a direct path.
  - q: A context of 10,000 tokens is made ten times longer. Roughly how much more work does plain attention do over the whole text?
    options:
      - The same amount
      - About ten times as much
      - About twice as much
      - About a hundred times as much
    answer: 3
    why: Every position is compared with every earlier one, so the number of pairs grows with the square of the length.
---

The network of chapter 3 could look at only two words, with separate weights for each. **Attention** removes that limit. At every position it asks which other positions are relevant, gathers information from them in proportion, and does so with the same learned parameters wherever it looks. The design built around it, the **transformer**, was introduced in 2017 for translation and now underlies almost every large language model.

## Queries, keys and values

Consider "The cooperative still meets". To predict what follows, or simply to represent "meets" well, it helps to know who does the meeting. Attention gives each position three vectors, all computed from the token's current representation by learned matrices:

- a **query**, expressing what this position is looking for;
- a **key**, describing what this position has to offer;
- a **value**, the information handed over if it is chosen.

The relevance of position j to position i is the dot product of i's query and j's key. Softmax turns the scores for position i into weights that add to one, and the output is the weighted sum of the values. Written for all positions at once, with queries, keys and values stacked into matrices, this is the formula from the 2017 paper:

$$
\begin{gathered}
\text{Attention}(Q, K, V) = \\
\text{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d_k}}\right) V
\end{gathered}
$$

where \(d_k\) is the length of each key.

```diagram
type: flow
caption: How one position gathers information from the others.
steps:
  - { label: "Query meets keys", detail: "One dot product per position" }
  - { label: "Scale", detail: "Divide by the square root of key length" }
  - { label: "Mask", detail: "Hide later positions" }
  - { label: "Softmax", detail: "Scores become weights" }
  - { label: "Mix values", detail: "Weighted sum is the output" }
```

## One head in Python

The vectors below are chosen by hand, with two numbers each, so that "meets" is looking for something like a subject. In a real model nobody chooses them; training does.

```python
import math

def softmax(z):
    top = max(z)
    exps = [math.exp(v - top) for v in z]
    total = sum(exps)
    return [v / total for v in exps]

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

tokens = ["the", "cooperative", "still", "meets"]
# hand-chosen to show the mechanism; a model learns how to compute these
queries = [[0.0, 0.0], [0.5, 0.0], [0.0, 1.0], [2.0, 0.0]]
keys    = [[0.1, 0.0], [2.0, 0.0], [0.0, 1.0], [0.0, 0.5]]
values  = [[0.0, 0.0], [1.0, 0.0], [0.0, 1.0], [0.2, 0.2]]

def attend(queries, keys, values):
    d = len(keys[0])
    outputs, weights = [], []
    for i, q in enumerate(queries):
        scores = [dot(q, k) / math.sqrt(d) for k in keys[:i + 1]]   # no looking ahead
        w = softmax(scores)
        weights.append(w)
        outputs.append([sum(a * v[j] for a, v in zip(w, values)) for j in range(len(values[0]))])
    return outputs, weights

outputs, weights = attend(queries, keys, values)
for token, row in zip(tokens, weights):
    print(f"{token:12}", " ".join(f"{a:.2f}" for a in row))
print("output for 'meets':", [round(v, 2) for v in outputs[-1]])
```

```text
the          1.00
cooperative  0.34 0.66
still        0.25 0.25 0.50
meets        0.06 0.84 0.05 0.05
output for 'meets': [0.85, 0.06]
```

Each row is one position, and each column the weight it puts on a token at or before it. "meets" places 0.84 of its attention on "cooperative", so its output is mostly that word's value. The representation of the verb now carries information about its subject.

## Why divide by the square root

With two numbers per vector the scaling hardly matters. With hundreds it does. A dot product adds up one term per dimension, so its typical size grows with the square root of the length. Large scores make softmax give nearly all the weight to one position, and then small changes to the parameters barely change the output, which stalls learning.

```python
import random

random.seed(0)
d = 512
q = [random.gauss(0, 1) for _ in range(d)]
others = [[random.gauss(0, 1) for _ in range(d)] for _ in range(8)]
raw = [dot(q, k) for k in others]
print(f"largest weight without scaling: {max(softmax(raw)):.3f}")
print(f"largest weight with scaling:    {max(softmax([s / math.sqrt(d) for s in raw])):.3f}")
```

```text
largest weight without scaling: 1.000
largest weight with scaling:    0.470
```

## Looking only backwards

A model that predicts the next token must not see it. The **causal mask** removes, for every position, all later positions: in the program, `keys[:i + 1]`; in real implementations, setting those scores to minus infinity before softmax. The mask also makes training efficient. A text of a thousand tokens provides a thousand prediction exercises, each with its own context, computed in a single parallel pass.

## Many heads

One head can express one kind of relevance at a time. Transformers run several **attention heads** side by side, each with its own query, key and value matrices, and join their outputs. One head may come to track which noun a pronoun refers to, another the previous token, another matching brackets in code. Nobody assigns these roles, and most heads do things that are harder to name. The base model of the 2017 paper used 8 heads of 64 numbers each, adding up to its representation size of 512.

## Where a word is

Attention compares contents. Swap two earlier words and, without further information, a position would gather exactly the same mixture. Since order carries meaning, "the trader paid the farmer" against "the farmer paid the trader", the model must be told where things are.

The original design added a **positional encoding** to each embedding: a pattern of sines and cosines at different frequencies, different for every position.

```python
def position_vector(position, d=8):
    return [math.sin(position / 10000 ** (i / d)) if i % 2 == 0
            else math.cos(position / 10000 ** ((i - 1) / d)) for i in range(d)]

for p in [0, 1, 2, 50]:
    print(f"{p:3}", " ".join(f"{v:+.2f}" for v in position_vector(p)))
```

```text
  0 +0.00 +1.00 +0.00 +1.00 +0.00 +1.00 +0.00 +1.00
  1 +0.84 +0.54 +0.10 +1.00 +0.01 +1.00 +0.00 +1.00
  2 +0.91 -0.42 +0.20 +0.98 +0.02 +1.00 +0.00 +1.00
 50 -0.26 +0.96 -0.96 +0.28 +0.48 +0.88 +0.05 +1.00
```

The first pair of numbers changes quickly from one position to the next and the later pairs very slowly, rather like the hands of a clock. Many current models use a different scheme, **rotary position embedding**, which turns the query and key vectors by an angle that depends on position, so that their match reflects how far apart they are.

## The transformer block

Attention moves information between positions. It is paired with a small **feed-forward network**, applied to each position separately, which processes what has been gathered. Two further devices make it possible to stack many such pairs. A **residual connection** adds each part's input to its output, so each layer contributes a correction while the signal passes through. **Layer normalisation** rescales the numbers at each position to keep them in a manageable range.

```diagram
type: layers
caption: One transformer block, in the arrangement common in current models. The input enters at the top.
layers:
  - { label: "Normalise", detail: "Keep the numbers in a steady range" }
  - { label: "Attention", detail: "Gather information from earlier positions" }
  - { label: "Add", detail: "Put the block's input back" }
  - { label: "Normalise again", detail: "Before the second part" }
  - { label: "Feed-forward network", detail: "Process each position on its own" }
  - { label: "Add", detail: "Put the input of this part back" }
```

The 2017 paper normalised after adding rather than before; normalising first turned out to train more stably in deep stacks. The feed-forward part is wider inside than the representation around it, four times as wide in the original design, and holds a large share of a model's parameters.

## From tokens to a prediction

A language model is the same block repeated, from a handful of times to around a hundred. Token embeddings enter at the bottom. Each block enriches every position's representation with context. After the last one, a final layer turns each position's vector into one score per vocabulary entry, and softmax gives the probabilities for the next token.

```diagram
type: flow
caption: The full path of a transformer language model.
steps:
  - { label: "Token IDs" }
  - { label: "Embeddings", detail: "Plus position information" }
  - { label: "Block × N", detail: "Attention and feed-forward" }
  - { label: "Output layer", detail: "A score for each token" }
  - { label: "Softmax", detail: "Next-token probabilities" }
```

## Counting a block's parameters

The shapes are worth following once. A sequence of n tokens enters a block as an n by d table, one row of d numbers per position. Each of the query, key and value projections is a d by d matrix, shared by all positions, and a fourth matrix combines the outputs of the heads. The feed-forward network widens each row to a larger size and brings it back. Using the sizes of the 2017 base model, d = 512 and an inner width of 2,048, the weights per block are as follows.

| Part | Matrices | Weights |
|---|---|---|
| Query, key, value and output projections | 4 matrices of 512 × 512 | 1,048,576 |
| Feed-forward network | 512 × 2,048 and 2,048 × 512 | 2,097,152 |
| Normalisation | A few vectors of length 512 | About 2,000 |

Two things stand out. The parameter count does not depend on the length of the text, because every position shares the same matrices. And the feed-forward network is the larger part, about two thirds of the block.

One economy is common at the ends of the stack. The output layer needs one vector per vocabulary entry, to be compared with the final representation, and the embedding table already holds one vector per entry. Many models use the same table for both, which is called **weight tying** and saves tens of millions of parameters. What the blocks in between compute is harder to describe. Studies that probe the representations inside BERT suggest that earlier layers tend to hold information about form and grammar and later ones information tied to meaning, though the division is far from tidy.

> [!PRACTICE] Draw the shapes
> For a model with a vocabulary of 32,000, representations of 1,024 numbers, an inner width of 4,096 and 12 blocks, work out the size of the embedding table and the weights in the blocks. Ignore normalisation. Then say which would grow if you doubled the vocabulary, and which if you doubled the number of blocks.

## Encoders and decoders

The original transformer had two halves for translation. An **encoder** read the source sentence with every position attending to every other, in both directions. A **decoder** wrote the translation left to right, using the causal mask and also attending to the encoder's output. Trained on the standard English to German benchmark of the time, the large version reached a score of 28.4 on the BLEU measure, beating previous systems, after three and a half days on eight graphics processors.

| Family | Attention direction | Typical use | Example |
|---|---|---|---|
| Encoder only | Both directions | Classifying, searching, extracting | BERT |
| Decoder only | Backwards only | Generating text | GPT models and most chat systems |
| Encoder and decoder | Both, then backwards | Translation, some summarising | The 2017 translation model |

> [!CASE] Reading a search query in both directions
> In October 2019 Google announced that it was using BERT, an encoder-only transformer, to interpret search queries. One of its published examples was "2019 brazil traveler to usa need a visa". The important word is "to": the person is a Brazilian going to the United States. Google said its earlier system had missed this and returned pages about Americans travelling to Brazil.
>
> Attention helps because each word can be represented in the light of all the others, those after it as well as those before. A decoder-only model reads only backwards at each position, which suits writing. Understanding a fixed query has no reason to hide the rest of the sentence, so the choice of mask follows from the task.

## The price of looking everywhere

Every position is compared with every earlier position, so the number of comparisons grows with the square of the length.

| Context length in tokens | Pairs compared per head, per block |
|---|---|
| 1,000 | about 500,000 |
| 10,000 | about 50 million |
| 100,000 | about 5 billion |

This quadratic growth is why long context windows are expensive and why much engineering goes into computing attention efficiently. One saving is immediate. During generation the keys and values of earlier tokens do not change, so they can be stored and reused. This **key–value cache** turns repeated work into memory use, and chapter 11 shows what that costs.

## Variations you will meet

The block described here is the common core, and published models vary it to save money or memory. In **grouped-query attention**, several query heads share one set of keys and values, shrinking the cache used during generation. **Sliding-window** attention lets a position look only at a recent stretch, relying on stacked layers to carry information further. In a **mixture of experts**, the single feed-forward network is replaced by several, and each token is routed to only a few of them, so a model can hold many more parameters than it uses for any one token; DeepSeek-V3 is a published example. **FlashAttention** computes exactly the same result as ordinary attention while moving far less data between levels of memory, which makes it considerably faster in practice.

## Reading attention weights with care

Attention weights are easy to draw as coloured grids, and it is tempting to read them as the model's reasons. Studies have shown that this can mislead. In one, very different weight patterns could often be found that left a model's prediction almost unchanged, and a reply argued that the conclusion depends on how the test is done. A safe position is that the weights show where information was drawn from at one step, in one head, of one layer. In a model with many layers, information has already been mixed several times before it is attended to, so a single map is a clue to investigate and not an explanation to report to a user.

## Exercises

1. In the attention program, change the query of "meets" to `[0.0, 2.0]`. Predict which word it will attend to most, then run it.
2. Remove the causal mask by using all of `keys`. Which rows change, and why is the result unsuitable for next-token prediction?
3. Write a function that runs two heads with different queries and keys and joins their outputs into one list.
4. Compute the number of compared pairs for your own estimate of the length in tokens of a long report, then for a whole book.
5. Using the positional encoding function, find two positions whose first pair of numbers are nearly equal and check whether the later pairs distinguish them.

## Summary

Attention scores each earlier position by matching a query against its key, turns the scores into weights and returns a weighted mix of values. Scaling keeps softmax from saturating, a causal mask stops a generating model from seeing what it is predicting, several heads capture different relations at once and position information restores word order. A transformer block pairs attention with a feed-forward network and wraps both in residual connections and normalisation; a language model stacks many such blocks between an embedding table and an output layer. The design trains well in parallel, and its chief cost is that attention grows with the square of the context length.
