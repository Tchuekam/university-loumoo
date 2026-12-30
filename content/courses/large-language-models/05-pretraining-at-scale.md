---
title: Pretraining at Scale
summary: A model first learns from an enormous body of text. Here is where that text comes from, how much computation it takes and how the two are balanced.
practice: 75
objectives:
  - Describe the pretraining objective and the kind of model it produces
  - Outline how raw web text is turned into training data
  - Estimate the computation and time needed to train a model of a given size
  - Explain what scaling laws say and why teams do not always follow the compute-optimal point
terms:
  - { term: Pretraining, definition: "The first and largest training stage, in which a model learns to predict the next token over a vast body of text." }
  - { term: Base model, definition: "The result of pretraining, which continues documents but has not yet been taught to follow instructions." }
  - { term: Deduplication, definition: "Removing repeated or nearly repeated text from a dataset." }
  - { term: FLOP, definition: "One floating-point operation, such as an addition or multiplication. Training budgets are counted in them." }
  - { term: Scaling law, definition: "A fitted relationship showing how a model's loss falls as parameters, data and computation grow." }
  - { term: Checkpoint, definition: "A saved copy of a model and optimiser during training, from which the run can resume." }
  - { term: Data parallelism, definition: "Training in which copies of a model on many processors each handle different examples and then combine their gradients." }
sources: [jm-slp3, fineweb-2024, llama3-2024, kaplan-2020, hoffmann-2022, gunasekar-2023, shumailov-2024, deepseek-2024, cs336]
quiz:
  - q: What is the training objective during pretraining?
    options:
      - To give high probability to the next token at every position of the training text
      - To answer questions correctly according to a person
      - To memorise a list of facts chosen by the developer
      - To produce the shortest possible reply
    answer: 0
    why: Every position of every document provides an example, and the loss is the cross-entropy of the true next token.
  - q: You prompt a base model with "How do I store maize after harvest?" What is a likely response?
    options:
      - A polite, structured answer addressed to you
      - More text of the kind such a line might appear in, perhaps further questions
      - A refusal on safety grounds
      - Silence until a system message is added
    answer: 1
    why: A base model continues documents. A question may be followed, on the web, by other questions, so it may carry on the list instead of answering.
  - q: Why is near-duplicate text removed from training data?
    options:
      - Duplicates cannot be tokenized
      - Repeated pages waste computation and encourage memorisation
      - Models refuse to read the same page twice
      - It is required to make the vocabulary smaller
    answer: 1
    why: Copies spend the budget on the same content and make the model more likely to reproduce it word for word.
  - q: Using six operations per parameter per token, what dominates the computation of training a large model?
    options:
      - The size of the vocabulary alone
      - The product of the number of parameters and the number of training tokens
      - The number of attention heads
      - The number of special tokens
    answer: 1
    why: Every token passes forward and backward through nearly all the parameters, so the cost scales with their product.
  - q: What did the 2022 study behind the Chinchilla model conclude about a fixed compute budget?
    options:
      - All of it should go into more parameters
      - A model should see each token at least twenty times
      - Data matters only for small models
      - Parameters and training tokens should be scaled up together
    answer: 3
    why: Its experiments found that earlier large models were undertrained, and that size and data should grow roughly in step.
  - q: A company expects its model to answer billions of requests. Why might it train a smaller model on more tokens than the compute-optimal point suggests?
    options:
      - A smaller model is cheaper every time it is used
      - Extra tokens reduce the vocabulary
      - Larger models cannot be checkpointed
      - Smaller models need no training data
    answer: 0
    why: Compute-optimal training ignores the cost of running the model afterwards. Heavy use can justify extra training to get a smaller one.
  - q: The DeepSeek-V3 report's figure of about 5.6 million dollars covers what?
    options:
      - Only the cost of collecting the data
      - All research, salaries, hardware and earlier experiments
      - The final training run at an assumed rental price per GPU hour
      - The price of running the model for a year
    answer: 2
    why: The authors state that the figure excludes prior research and experiments, so it is not the whole cost of building the model.
---

Everything a language model knows about language and the world it first learns by predicting the next token, over more text than a person could read in thousands of lifetimes. This stage is **pretraining**. It is the most expensive part of building a model and the one that sets its ceiling.

## One simple objective, repeated

The objective is the cross-entropy loss of chapter 3, applied at every position of every document. No one labels anything: the text supplies its own answers. Predicting well turns out to require a great deal. To continue a proof the model benefits from tracking the argument; to continue a recipe, from knowing what usually follows frying onions; to continue a letter in French, from French grammar and the conventions of letters.

The product is a **base model**. It does not answer questions so much as continue documents. Given "How do I store maize after harvest?", it may well produce three more questions, because on the web a question like that often sits in a list of questions. Chapter 6 explains how a base model is turned into an assistant.

## Where the text comes from

Training sets draw mainly on web pages, much of them from Common Crawl, a non-profit archive that crawls the web and publishes what it finds. They add books, reference works, scientific papers, source code and discussion forums. Which sources are used, and whether their licences or the law permit it, is now the subject of disputes and court cases, discussed in chapter 13.

Raw web data is mostly unusable: menus, adverts, spam, machine-generated filler and endless copies. It passes through a sequence of filters. The published description of FineWeb, an open English dataset of about 15 trillion tokens built from 96 Common Crawl snapshots, gives a representative pipeline.

```diagram
type: funnel
caption: Stages that turn raw web crawl into training text, as in the FineWeb pipeline. Each stage keeps less than the one before.
stages:
  - { label: "Raw crawl files", detail: "Everything the crawler fetched" }
  - { label: "Text extraction", detail: "Strip page layout and code" }
  - { label: "Basic filtering", detail: "Remove obvious junk and unwanted languages" }
  - { label: "Deduplication", detail: "Drop repeated and near-repeated pages" }
  - { label: "Quality filters", detail: "Heuristics and classifiers for useful text" }
```

The FineWeb authors reported that each stage improved the models trained on the result, and that an educational subset selected by a classifier did better still. Choosing data is now treated as research in its own right.

## Choosing the mixture

A training set is a recipe. The team decides how much of each kind of text goes in, and often shows some kinds more than once because they are unusually valuable.

| Source | What it contributes | What to watch |
|---|---|---|
| Web pages | Breadth of topics, styles and languages | Spam, duplication and uneven quality |
| Books | Long, sustained argument and narrative | Copyright and licensing |
| Source code | Programming, and precise structure | Licences and copied secrets |
| Scientific and reference text | Careful factual and technical writing | A narrow range of styles |
| Forums and conversation | Questions, answers and informal speech | Personal data and abuse |

The mixture decides what a model is good at. A model given little Cameroonian Pidgin or Fulfulde will handle them poorly however large it is, because there is nothing to learn from. Adding more text in a language helps, and for languages with little written online that means collecting and digitising it, work that communities and researchers across Africa have been doing. Masakhane, a grassroots research community, is one example of people building datasets and models for African languages themselves.

> [!PRACTICE] Write the recipe
> Suppose you had to build training text for a model that will help farmers in your region in two local languages and in English or French. List the sources you could lawfully use, what each would teach, who holds rights in it and what would be missing. Then decide which one gap you would pay to fill first, and say how you would know it had worked.

## Removing duplicates

Exact copies are easy to find. Near copies, such as the same press release with one word changed, need a measure of similarity. A common idea is to compare the sets of short word sequences, called **shingles**, that two pages contain.

```python
def shingles(text, n=3):
    words = text.lower().split()
    return {" ".join(words[i:i + n]) for i in range(len(words) - n + 1)}

def overlap(a, b):
    x, y = shingles(a), shingles(b)
    return len(x & y) / len(x | y)

page = "the cooperative pays members every friday at the market office"
copy = "the cooperative pays members each friday at the market office"
other = "maize should be planted soon after the first heavy rains"
print(f"near copy: {overlap(page, copy):.2f}")
print(f"different page: {overlap(page, other):.2f}")
```

```text
near copy: 0.45
different page: 0.00
```

One changed word altered three of the eight shingles. On a whole page, where most shingles are untouched, a near copy scores close to 1. Comparing every pair of billions of pages would be impossible, so real pipelines use compact fingerprints, such as MinHash, that place similar pages together without comparing everything with everything.

## Counting the computation

Training cost is counted in floating-point operations. A widely used approximation is about six operations for each parameter for each training token: two for the forward pass and four for the backward pass. With N parameters and D tokens,

$$
\text{FLOPs} \approx 6 \times N \times D
$$

Meta reported training its 405 billion parameter Llama 3 model on 15.6 trillion tokens, about \(3.8 \times 10^{25}\) operations, which matches the formula. The next program turns that budget into time and money under stated assumptions. The speed per processor and the hourly price are assumptions for illustration, not Meta's figures.

```python
def training_flops(parameters, tokens):
    return 6 * parameters * tokens        # a standard approximation

budget = training_flops(405e9, 15.6e12)
print(f"405 billion parameters, 15.6 trillion tokens: {budget:.1e} operations")

gpus, speed = 16_384, 400e12              # assumed sustained speed, below peak
days = budget / (gpus * speed) / 86_400
hours = gpus * days * 24
print(f"{days:.0f} days on {gpus:,} GPUs, or {hours / 1e6:.0f} million GPU hours")
print(f"at 2 dollars per GPU hour: {2 * hours / 1e6:.0f} million dollars")

# rule of thumb from compute-optimal training: about 20 tokens per parameter
n = (budget / (6 * 20)) ** 0.5
print(f"same budget split by that rule: {n / 1e9:.0f} billion parameters, "
      f"{20 * n / 1e12:.1f} trillion tokens")
```

```text
405 billion parameters, 15.6 trillion tokens: 3.8e+25 operations
67 days on 16,384 GPUs, or 26 million GPU hours
at 2 dollars per GPU hour: 53 million dollars
same budget split by that rule: 562 billion parameters, 11.2 trillion tokens
```

## Scaling laws

Why are models so large? In 2020 researchers at OpenAI, led by Jared Kaplan, reported that the loss of language models falls smoothly and predictably, following power laws, as parameters, data and computation grow. A small experiment could therefore forecast the result of a large one, which made very large investments less of a gamble. Their fits suggested that extra compute was best spent mainly on bigger models.

In 2022 a team at DeepMind, led by Jordan Hoffmann, trained more than 400 models and reached a different balance: parameters and training tokens should grow together. To show it, they trained Chinchilla with the same compute budget as their earlier model Gopher.

| Model | Parameters | Training tokens | Outcome |
|---|---|---|---|
| Gopher | 280 billion | 300 billion | Larger but undertrained |
| Chinchilla | 70 billion | 1.4 trillion | Better on a wide range of tests |

The result changed practice. A rough rule taken from it, about twenty tokens per parameter, is the one used in the program above. Treat such rules with caution: the fitted numbers depend on the data, the architecture and the training method, and scaling laws predict loss, not whether a model can do a particular task.

## Past the optimal point

Compute-optimal training asks how to get the lowest loss for a given training budget. It ignores what happens afterwards. A model that will answer billions of requests costs money every time it runs, and a smaller model is cheaper on every one of them. Teams therefore often train smaller models on far more than twenty tokens per parameter. Meta's 405 billion model, at about 38 tokens per parameter, and its much smaller models trained on the same data, both reflect this trade-off. The same logic applies to anyone choosing a model for a product: a small model trained on a great deal of data may serve a narrow job better, and far more cheaply, than a large one.

## Running a training job

No single processor can hold such a model. The work is divided in several ways at once.

| Method | What is divided | Main cost |
|---|---|---|
| Data parallelism | Different examples on different copies | Sharing gradients after each step |
| Tensor parallelism | Each large matrix across processors | Constant communication inside a layer |
| Pipeline parallelism | Different layers on different processors | Processors waiting for one another |

Numbers are mostly stored in shorter 16-bit formats, which halves memory and speeds up arithmetic. The learning rate is raised gradually at the start and lowered towards the end. The state of the run is saved at intervals as **checkpoints**, because something will fail.

> [!CASE] Fifty-four days of interruptions
> Meta's report on Llama 3 describes a 54-day window of pretraining on a cluster of 16,384 NVIDIA H100 processors. In that window the job was interrupted 466 times: 47 interruptions were planned and 419 were not. About 78 per cent of the unplanned ones were traced to confirmed or suspected hardware problems, with faulty processors and their memory the largest single causes. Only two were central processor failures.
>
> The team still kept training running for more than 90 per cent of the time, because failures were detected and the run restarted from checkpoints quickly, largely by automation. At this scale, reliability engineering is part of machine learning.

## Steps, batches and the learning rate

Training proceeds in **steps**. In each, a batch of text, often millions of tokens spread across the processors, passes forward and backward, and the parameters are updated once. A large run takes hundreds of thousands of steps or more. The learning rate changes along the way. A common schedule raises it from zero over an initial warm-up, when the random parameters make gradients erratic, and then lets it fall smoothly along a cosine curve.

```python
import math

def learning_rate(step, peak=3e-4, warmup=2_000, total=100_000):
    if step < warmup:
        return peak * step / warmup                       # climb slowly
    progress = (step - warmup) / (total - warmup)
    return peak * 0.5 * (1 + math.cos(math.pi * progress))    # then ease off

for step in [0, 1_000, 2_000, 51_000, 100_000]:
    print(f"step {step:7,}: {learning_rate(step):.2e}")
```

```text
step       0: 0.00e+00
step   1,000: 1.50e-04
step   2,000: 3.00e-04
step  51,000: 1.50e-04
step 100,000: 0.00e+00
```

Engineers watch the loss, the size of the gradients and the loss on held-out documents as the run proceeds. A sudden spike may mean a bad batch of data or a faulty processor, and rolling back to the last checkpoint is often the remedy.

## Synthetic data and its limits

Good human-written text is finite, and much of the easily gathered web has been used. Models are increasingly trained partly on text written by other models. Used with care this works well: one study, known as phi-1, found that a small model trained on filtered and generated "textbook" material did surprisingly well on programming tests for its size. Used carelessly it can go wrong. Research published in 2024 showed that models trained repeatedly on their own output, each generation learning from the last, lose the rare parts of the original data and drift towards bland or broken text, a process its authors called model collapse. The lesson is not that synthetic data is harmful, but that it must be checked, mixed with real data and kept from feeding on itself.

## What it costs

Published figures are hard to compare, because each counts different things.

> [!CASE] Reading a training bill
> In December 2024 the Chinese company DeepSeek published a report on its V3 model. It gave about 2.8 million hours on NVIDIA H800 processors for the training run and, at an assumed rental price of 2 dollars per hour, a cost of about 5.6 million dollars. The figure drew worldwide attention because it was far below what many expected for a model of its quality.
>
> The report itself says what the number leaves out: earlier research and experiments on architectures, algorithms and data. It also leaves out the price of buying the hardware and paying the team. The number answers the question "what would renting the processors for the final run have cost?", which is useful and much narrower than "what did the model cost?"

Few organisations pretrain large models at all. Most, including any like Achille's cooperative, start from a model someone else has pretrained. Knowing how pretraining works still matters, because it explains the model's knowledge cutoff, its uneven handling of languages with little text online and why it sometimes reproduces passages it has seen often.

## Exercises

1. Using the six-operations rule, estimate the computation for a 7 billion parameter model trained on 2 trillion tokens, and the time on 512 processors at your chosen sustained speed.
2. Change `n` in the shingle program to 2 and 5 and explain how the near-copy score changes.
3. For a budget of 1e22 operations, find the parameter and token counts suggested by the twenty-tokens rule.
4. Read a model's published report or model card and list what it says about its training data, its knowledge cutoff and its compute. Note what is missing.
5. A language has a million web pages in a given crawl and English has billions. Name two effects you would expect on a model and one way to reduce them.

## Summary

Pretraining teaches a model to predict the next token across trillions of tokens, producing a base model that continues documents. Its data comes mostly from the web and is cleaned, deduplicated and filtered for quality, and these choices shape what the model can do. The computation is roughly six operations per parameter per token, which puts frontier training at months on thousands of processors. Scaling laws make the results of large runs predictable enough to plan, though the compute-optimal balance is often deliberately passed to make a model cheaper to use. Training at this size depends as much on recovering from failures as on mathematics, and published costs mean only what their authors say they include.
