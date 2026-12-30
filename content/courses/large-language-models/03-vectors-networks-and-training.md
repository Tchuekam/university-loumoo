---
title: Vectors, Networks and Training
summary: Inside a language model are lists of numbers and simple arithmetic repeated at great scale. You will build a small network in plain Python and watch it learn.
practice: 90
objectives:
  - Explain how words become vectors and what it means for two vectors to be similar
  - Compute a softmax and a cross-entropy loss by hand
  - Describe how gradient descent adjusts the parameters of a network
  - Train a small neural language model and recognise overfitting
terms:
  - { term: Embedding, definition: "A learned list of numbers that represents a token." }
  - { term: Layer, definition: "One step of a network, usually a weighted sum of inputs followed by a simple function." }
  - { term: Softmax, definition: "A function that turns any list of scores into probabilities that add to one." }
  - { term: Cross-entropy, definition: "The loss used to train language models: the negative logarithm of the probability given to the correct next token." }
  - { term: Gradient, definition: "For each parameter, how fast the loss would change if that parameter were increased slightly." }
  - { term: Learning rate, definition: "The size of the step taken against the gradient at each update." }
  - { term: Overfitting, definition: "Fitting the training data's accidents so closely that performance on new data gets worse." }
sources: [jm-slp3, bengio-2003, mikolov-2013, bolukbasi-2016, nissim-2020, karpathy-gpt]
quiz:
  - q: What is an embedding in a language model?
    options:
      - A list of the sentences in which a word appeared
      - A learned vector of numbers that stands for a token
      - The position of a token in the vocabulary
      - A rule of grammar attached to a word
    answer: 1
    why: Each token has its own vector. The numbers are not written by hand but adjusted during training along with the rest of the network.
  - q: A network scores three words 2.0, 1.0 and 0.1. What does softmax do with these scores?
    options:
      - Picks the highest and discards the others
      - Divides each by their sum, which is 3.1
      - Exponentiates each and divides by the total, giving probabilities that add to one
      - Ranks them and assigns one half, one third and one sixth
    answer: 2
    why: Softmax raises e to each score and normalises. Here the result is about 0.66, 0.24 and 0.10, and all probabilities are positive whatever the scores.
  - q: The correct next word received probability 0.8 from one model and 0.1 from another. Which has the larger cross-entropy loss on this example?
    options:
      - The model that gave 0.1
      - The model that gave 0.8
      - Both have the same loss
      - The loss cannot be computed from the probability
    answer: 0
    why: The loss is the negative logarithm of that probability, about 0.22 for 0.8 and 2.30 for 0.1. Less probability on the truth means more loss.
  - q: What happens during one step of gradient descent?
    options:
      - The network is rebuilt with more layers
      - Every parameter is set to a new random value
      - The training text is rewritten to be easier
      - Each parameter moves a little in the direction that reduces the loss
    answer: 3
    why: The gradient says how the loss changes with each parameter, and each is moved slightly against it.
  - q: In the chapter's experiment, the loss kept falling while the model's prediction for an unseen sequence got worse. What is this called?
    options:
      - Tokenization
      - Overfitting
      - Softmax saturation
      - Quantization
    answer: 1
    why: Longer training fitted the accidental gaps in eighteen examples. Success on the training data stopped meaning success on anything new.
  - q: Why can a neural model give a sensible probability to a word pair it never saw, when a counting model cannot?
    options:
      - It stores every possible sentence in advance
      - It asks another program when it is unsure
      - What it learns about each word is shared across the contexts the word appears in
      - It never assigns a probability below one half
    answer: 2
    why: Parameters are reused across examples, so evidence about one word in one setting affects predictions in others.
  - q: Why is some data held back and never used for training?
    options:
      - To measure how the model does on text it has not learned from
      - To make training run faster
      - Because softmax cannot process all of it
      - To give the model a rest between epochs
    answer: 0
    why: Loss on training data can fall simply through memorising. Only unseen data shows whether the model generalises.
---

Chapter 1 described a network that turns words into vectors and vectors into probabilities. This chapter opens it up. Nothing inside is mysterious: there are multiplications and additions, two or three simple functions and a procedure for adjusting numbers until predictions improve. A large language model does these things with billions of numbers, but the principle fits in a program of sixty lines.

## Words as vectors

A network needs numbers as input. The crudest option is to give each word a long list with a 1 in its own position and 0 everywhere else. Such a list says nothing about meaning: every word is equally different from every other.

An **embedding** replaces it with a shorter list of numbers that are learned. Words used in similar ways can end up with similar lists. We measure similarity with the **cosine** of the angle between two vectors: close to 1 when they point the same way, near 0 when they are unrelated. The vectors below are invented to show the arithmetic.

```python
import math

# invented three-number vectors, to show the arithmetic
vectors = {
    "maize":   [0.9, 0.8, 0.1],
    "beans":   [0.8, 0.9, 0.2],
    "tractor": [0.1, 0.2, 0.9],
}

def cosine(u, v):
    product = sum(a * b for a, b in zip(u, v))
    return product / math.sqrt(sum(a * a for a in u) * sum(b * b for b in v))

for other in ["beans", "tractor"]:
    print(f"maize and {other}: {cosine(vectors['maize'], vectors[other]):.2f}")
```

```text
maize and beans: 0.99
maize and tractor: 0.30
```

Real embeddings have hundreds or thousands of numbers. No single number stands for an idea such as "crop". The information is spread across the whole vector, and only relationships between vectors are meaningful.

## A network in three steps

A language model's forward pass, from context to prediction, has a simple outline. The token vectors pass through **layers**. Each layer computes weighted sums of its inputs, adds a constant called a bias and applies a simple function. That function, the **activation**, must not be a straight line, or a stack of layers would collapse into a single one. Common choices are tanh, which squeezes values into the range from −1 to 1, and ReLU, which replaces negative values with zero.

```diagram
type: flow
caption: One forward pass, from two words of context to a probability for every word.
steps:
  - { label: "Context", detail: "Two words" }
  - { label: "Embeddings", detail: "Look up each word's vector" }
  - { label: "Hidden layer", detail: "Weighted sums, then tanh" }
  - { label: "Output layer", detail: "One score per word" }
  - { label: "Softmax", detail: "Scores become probabilities" }
```

## Softmax and the loss

The output layer produces one score, often called a **logit**, for each word in the vocabulary. Scores can be any size and may be negative. **Softmax** converts them into probabilities by raising e to each score and dividing by the total:

$$
p_i = \frac{e^{z_i}}{\sum_j e^{z_j}}
$$

Take three words with scores 2.0, 1.0 and 0.1.

| Word | Score | e to the score | Probability | Loss if this word was correct |
|---|---|---|---|---|
| maize | 2.0 | 7.389 | 0.659 | 0.42 |
| beans | 1.0 | 2.718 | 0.242 | 1.42 |
| tractor | 0.1 | 1.105 | 0.099 | 2.32 |

The last column is the **cross-entropy** loss, the negative natural logarithm of the probability given to the word that actually came next. It is zero only when the model gave that word probability 1, and it grows quickly as the probability approaches zero. Averaged over a text and exponentiated, it is the perplexity of chapter 1, so lowering the loss and lowering perplexity are the same thing.

## Learning by gradient descent

Training starts with random parameters, which give useless predictions. For one example we compute the loss, then ask of every parameter: if this number rose slightly, would the loss rise or fall, and how steeply? The collection of answers is the **gradient**. We then move every parameter a small step the other way. The size of the step is set by the **learning rate**.

```diagram
type: cycle
caption: The training loop. It is repeated millions or billions of times in a large model.
steps:
  - { label: "Predict", detail: "Forward pass" }
  - { label: "Measure", detail: "Compute the loss" }
  - { label: "Attribute", detail: "Gradient for every parameter" }
  - { label: "Adjust", detail: "Small step downhill" }
```

The gradients are computed by **backpropagation**, which applies the chain rule of calculus from the output back towards the input, reusing work at each step. For softmax followed by cross-entropy the result at the output is pleasingly simple: the error for each word is the probability the model gave it, minus 1 for the correct word and minus 0 for the others.

A learning rate that is too small makes training crawl. One that is too large overshoots, and the loss jumps about or grows without limit.

## A language model in plain Python

The program below is a complete neural language model. It reads two words and predicts the third. The training sentences are invented, and one combination, "grower plants beans", is deliberately absent. A counting model would give it probability zero.

```python
import math, random

sentences = [
    "the farmer plants maize", "the farmer plants beans",
    "the farmer sells maize", "the farmer sells beans",
    "the trader sells maize", "the trader sells beans",
    "the grower sells maize", "the grower sells beans",
    "the grower plants maize",   # "grower plants beans" is left out on purpose
]
vocab = sorted({w for s in sentences for w in s.split()})
index = {w: i for i, w in enumerate(vocab)}
V, D, H = len(vocab), 3, 8       # words, numbers per word, hidden units

# each example: two words of context and the word that came next
data = []
for s in sentences:
    w = [index[t] for t in s.split()]
    data += [((w[i], w[i + 1]), w[i + 2]) for i in range(len(w) - 2)]

random.seed(1)
def matrix(rows, cols):
    return [[random.uniform(-0.5, 0.5) for _ in range(cols)] for _ in range(rows)]

E = matrix(V, D)                 # one vector per word
W1, b1 = matrix(H, 2 * D), [0.0] * H      # hidden layer
W2, b2 = matrix(V, H), [0.0] * V          # output layer

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def softmax(z):
    top = max(z)
    exps = [math.exp(v - top) for v in z]
    total = sum(exps)
    return [v / total for v in exps]

def forward(context):
    x = E[context[0]] + E[context[1]]     # join the two word vectors
    h = [math.tanh(dot(row, x) + b) for row, b in zip(W1, b1)]
    p = softmax([dot(row, h) + b for row, b in zip(W2, b2)])
    return x, h, p

parameters = V * D + H * 2 * D + H + V * H + V
print(f"{V} words, {len(data)} examples, {parameters} parameters")
```

```text
8 words, 18 examples, 152 parameters
```

Subtracting the largest score before exponentiating, in `softmax`, changes nothing mathematically but prevents very large numbers from overflowing.

The training step runs the same calculation backwards. Each line passes the error one stage further towards the input, all the way to the two word vectors.

```python
def train_step(context, target, rate=0.1):
    x, h, p = forward(context)
    dz = [p[j] - (j == target) for j in range(V)]      # error at the output
    dh = [sum(W2[j][k] * dz[j] for j in range(V)) for k in range(H)]
    da = [dh[k] * (1 - h[k] ** 2) for k in range(H)]   # back through tanh
    dx = [sum(W1[k][i] * da[k] for k in range(H)) for i in range(2 * D)]
    for j in range(V):
        W2[j] = [w - rate * dz[j] * hk for w, hk in zip(W2[j], h)]
        b2[j] -= rate * dz[j]
    for k in range(H):
        W1[k] = [w - rate * da[k] * xi for w, xi in zip(W1[k], x)]
        b1[k] -= rate * da[k]
    for n, word in enumerate(context):
        E[word] = [e - rate * g for e, g in zip(E[word], dx[n * D:(n + 1) * D])]
    return -math.log(p[target])          # the loss before this update
```

## Watching it learn

One pass through all the training examples is called an **epoch**. We train for 300, printing the average loss and the probability the model gives to the sequence it has never seen.

```python
def next_word(a, b, word):
    return forward((index[a], index[b]))[2][index[word]]

for epoch in range(1, 301):
    random.shuffle(data)
    loss = sum(train_step(c, t) for c, t in data) / len(data)
    if epoch in (1, 10, 50, 300):
        unseen = next_word("grower", "plants", "beans")
        print(f"epoch {epoch:3}: loss {loss:.3f}, 'grower plants' -> beans {unseen:.2f}")
```

```text
epoch   1: loss 1.984, 'grower plants' -> beans 0.12
epoch  10: loss 0.810, 'grower plants' -> beans 0.29
epoch  50: loss 0.706, 'grower plants' -> beans 0.26
epoch 300: loss 0.636, 'grower plants' -> beans 0.02
```

The loss falls steadily. It cannot reach zero, because the data itself is uncertain: "the farmer plants" is followed by maize in one sentence and beans in another, so the best any model can do is split the probability.

The last column tells a more interesting story. After ten epochs the model gives 0.29 to "beans" after "grower plants", although it never saw those words together. It has learned that beans and maize follow "plants", and applies that to the grower. By epoch 300 the figure has fallen to 0.02. The model has now learned the accident that, in these eighteen examples, growers only ever planted maize. It fits the training data slightly better and the world worse. This is **overfitting**.

```python
for a, b in [("the", "farmer"), ("farmer", "plants"), ("grower", "plants")]:
    p = forward((index[a], index[b]))[2]
    best = sorted(zip(p, vocab), reverse=True)[:2]
    print(f"{a} {b}: " + ", ".join(f"{w} {q:.2f}" for q, w in best))
```

```text
the farmer: sells 0.60, plants 0.40
farmer plants: beans 0.55, maize 0.44
grower plants: maize 0.98, beans 0.02
```

| | Counting model | Neural model |
|---|---|---|
| What is stored | A count for every observed sequence | A fixed set of parameters |
| Unseen sequence | Probability zero without extra tricks | A probability based on related evidence |
| Cost of training | One pass over the text | Many passes of gradient descent |
| Main risk | Missing data | Overfitting and opaque errors |

## When a network will not learn

Neural networks fail quietly. A mistake in the gradients rarely raises an error: the loss just falls more slowly than it should, or not at all. Three checks catch most problems.

First, look at the loss before any training. With eight equally likely words it should be near the natural logarithm of 8, about 2.08, and the first epoch above is close to that. A much larger figure means the initial scores are badly scaled. Second, try to fit a handful of examples exactly. A working network can drive their loss almost to zero, so failure points to a bug and not to the data. Third, compare a gradient from your formula with one measured by nudging the parameter up and down and watching the loss.

```python
def loss_of(context, target):
    return -math.log(forward(context)[2][target])

context, target = (index["the"], index["farmer"]), index["plants"]
x, h, p = forward(context)
analytic = (p[target] - 1) * h[0]        # gradient of one output weight

step = 1e-5
W2[target][0] += step
up = loss_of(context, target)
W2[target][0] -= 2 * step
down = loss_of(context, target)
W2[target][0] += step                    # put the weight back
numeric = (up - down) / (2 * step)
print(f"from the formula {analytic:.6f}, from nudging {numeric:.6f}")
```

```text
from the formula -0.592020, from nudging -0.592020
```

The two agree, so this part of the backward pass is right. Measuring gradients by nudging needs two forward passes per parameter, which is why it is used for checking and never for training.

## The shapes and the size

Written as matrices, our network is compact. The embedding table has one row per word, and each layer is a matrix that multiplies the vector coming into it. Keeping track of these shapes is the quickest way to understand any model and to estimate what it needs.

| Part | Shape in our program | Parameters | Grows with |
|---|---|---|---|
| Embedding table | 8 × 3 | 24 | Vocabulary and vector length |
| Hidden layer | 8 × 6, plus 8 biases | 56 | Context length and hidden size |
| Output layer | 8 × 8, plus 8 biases | 72 | Hidden size and vocabulary |

Scale the numbers up and the same arithmetic applies. A vocabulary of 50,000 tokens with 768 numbers each gives an embedding table of 38.4 million parameters before any other layer exists. A model of 175 billion parameters stored with four bytes each occupies 700 gigabytes, or 350 gigabytes at two bytes, which explains why large models are spread across many processors. Graphics processors matter because nearly all the work is matrix multiplication, thousands of independent multiply-and-add operations that they can perform at once.

## What this model cannot do

Our network reads exactly two words. It could be rebuilt to read ten, but each position would have its own weights, the parameter count would grow with the length, and what was learned about a word in the third position would not help in the seventh. It could never use something said a hundred words earlier.

Language often requires just that. In "The cooperative that farmers from three villages near the river started years ago still meets on Fridays", the verb "meets" agrees with "cooperative", twelve words back. What is needed is a way for each position to look at any earlier position and take what is relevant from it, using the same parameters wherever it looks. That is attention, the subject of the next chapter.

## Training at full scale

Real training follows the same loop with refinements. Gradients are averaged over a **batch** of many examples before each update, which steadies the direction and suits graphics processors. Optimisers such as **Adam** adapt the step size for each parameter. Frameworks such as PyTorch compute gradients automatically, so nobody writes `train_step` by hand.

Because loss on the training data always flatters, part of the data is held back as a **validation set** that the model never learns from. When validation loss stops falling while training loss continues downwards, the model has begun to overfit. Remedies include stopping early, collecting more data and methods that discourage large or fragile parameter values. Large language models train on so much text that they often see most of it only once, which makes simple repetition less of a danger, though memorisation of repeated passages still occurs.

> [!CASE] What embeddings absorb
> In 2013 Tomas Mikolov and colleagues showed that vectors trained on large text collections have a striking regularity: the difference between "king" and "man", added to "woman", lands near "queen". Arithmetic on vectors seemed to capture relationships.
>
> In 2016 Tolga Bolukbasi and colleagues applied the same arithmetic to vectors trained on news articles and reported that "man is to computer programmer as woman is to homemaker". The vectors had absorbed associations present in the text, and a system built on them, for ranking job applicants for instance, could act on those associations.
>
> A later study by Malvina Nissim and colleagues added a caution about the method itself: standard analogy code refused to return any of the input words as the answer, which can exaggerate how surprising or biased a result looks. Both points stand. Models learn the regularities of their data, including unwelcome ones, and the tools used to probe them need checking too.

> [!PRACTICE] Predict, then run
> Before running any change to the program, write down what you expect the loss and the three final predictions to do. Change one thing at a time: the seed, the number of hidden units or the order of the sentences. Changing the seed alone moves the unseen probability a great deal: with seeds 0 to 4 it ranged from 0.22 to 0.53 after ten epochs. A single training run is one sample, and a claim about a method should not rest on it, which is why careful studies report several runs. In every one of those five runs the model gave the unseen sequence far more than the zero a counting model would give.

## Exercises

1. Compute softmax and the loss by hand for scores 3.0, 3.0 and 0.0 when the second word is correct.
2. Run the network with `D` set to 1 and then 8. Record the loss at epoch 300 and the unseen probability at epoch 10.
3. Change the learning rate to 1.0 and then 0.001. Describe what happens to the loss in each case.
4. Add the sentence "the grower plants beans" to the data. Predict how the three final probabilities will change, then check.
5. Split your own list of at least twenty short sentences into training and validation sets. Print both losses every ten epochs and find where the validation loss is lowest.

## Summary

A language model represents each token by a learned vector, passes these through layers of weighted sums and simple nonlinear functions, and turns the final scores into probabilities with softmax. Training lowers the cross-entropy loss by computing how each parameter affects it and stepping downhill, many times over. Because parameters are shared, a network can make sensible predictions about sequences it has never seen, and because it is so good at fitting, it can also learn the accidents of its data. Held-out data is how we tell the difference.
