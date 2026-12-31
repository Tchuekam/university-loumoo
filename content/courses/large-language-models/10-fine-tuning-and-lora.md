---
title: Fine-Tuning and LoRA
summary: Sometimes a model needs more than better instructions. Learn when further training is worth it, how small adapters make it affordable and what it can break.
practice: 90
objectives:
  - Decide between prompting, retrieval and fine-tuning for a given problem
  - Prepare training, validation and test data without leaking between them
  - Explain how low-rank adaptation and quantisation reduce the memory fine-tuning needs
  - Describe the risks fine-tuning introduces and how to check for them
terms:
  - { term: Fine-tuning, definition: "Continuing to train an existing model on examples for a particular purpose." }
  - { term: Adapter, definition: "A small set of added parameters that is trained while the original model stays fixed." }
  - { term: LoRA, definition: "Low-rank adaptation: learning a change to each chosen weight matrix as the product of two thin matrices." }
  - { term: Quantisation, definition: "Storing numbers with fewer bits, trading a little precision for much less memory." }
  - { term: Data leakage, definition: "Test material, or something very like it, appearing in the training data." }
  - { term: Catastrophic forgetting, definition: "Losing abilities the model had before while learning the new task." }
  - { term: Baseline, definition: "The simplest reasonable solution, against which a more costly one must be compared." }
sources: [hu-2021, dettmers-2023, zhou-2023, gekhman-2024, qi-2023, wu-2023, li-2023, hf-llm-course]
quiz:
  - q: The assistant gives last month's prices. Which remedy fits best?
    options:
      - Fine-tune the model on the current price list
      - Raise the temperature
      - Supply the current prices to the model for each request
      - Add more attention heads
    answer: 2
    why: Figures that change belong in data the application supplies. Training them into the model would be slow, unreliable and out of date again next week.
  - q: In LoRA, what is trained?
    options:
      - Every weight in the model
      - Only the tokenizer
      - Two thin matrices whose product is added to a frozen weight matrix
      - Only the output layer
    answer: 2
    why: The original weights stay fixed, and the small matrices capture the change, far fewer numbers to store and update.
  - q: In the chapter's experiment, the rank 1 adapter left a large loss. Why?
    options:
      - The learning rate was zero
      - The change that was needed had rank 2, which rank 1 cannot express
      - The inputs were missing
      - Adapters cannot reduce loss
    answer: 1
    why: The rank of the adapter limits what kind of change it can make. Rank 2 matched the needed change exactly.
  - q: Why split data by a normalised form of the question, not at random by row?
    options:
      - So that near-identical questions cannot land in both training and test sets
      - To make the training set larger
      - To sort questions alphabetically
      - Random splits are illegal
    answer: 0
    why: A test question that was effectively seen in training flatters the model and hides how it will do on new ones.
  - q: What did a 2024 study find about fine-tuning on facts the model did not already know?
    options:
      - New facts were learned instantly and reliably
      - It had no effect on behaviour
      - Such examples were learned more slowly and, once fitted, increased invented answers
      - It made the model smaller
    answer: 2
    why: The authors concluded that fine-tuning suits teaching a model to use what it knows rather than adding facts.
  - q: After fine-tuning on harmless customer service examples, what should still be checked?
    options:
      - Nothing, harmless data cannot change behaviour
      - Only the file size
      - Only the training loss
      - Safety behaviour, because studies found ordinary fine-tuning could weaken it
    answer: 3
    why: Changing weights can disturb behaviour learned in earlier training, even when the new data is innocent.
  - q: What is the right comparison before adopting a fine-tuned model?
    options:
      - How long training took
      - The fine-tuned model's score on its own training data
      - The number of adapter parameters
      - A good prompt on the unmodified model, measured on the same held-out test set
    answer: 3
    why: Fine-tuning is worth its cost only if it beats the simpler option on data neither has seen.
---

**Fine-tuning** takes a model that already works and trains it further on examples of the task you care about. It can make a small model match a house style, follow an unusual format without long instructions or handle a specialised kind of input. It is also the remedy people reach for too early. A clearer prompt or better retrieval often achieves the same at a fraction of the effort.

## Decide what is missing

Start with the failure. Ask whether the model lacks a fact, an instruction or a skill. Facts that change belong in data supplied at the time of the request. Behaviour that can be described belongs in the prompt. Fine-tuning is for what is hard to describe but easy to show, or for making a cheaper model do what a larger one already does.

```diagram
type: tree
caption: Choosing a remedy. Try the branches in order of cost.
root:
  label: What is going wrong?
  children:
    - label: Missing or changing facts
      detail: Retrieval or tools
    - label: Unclear expectations
      detail: Better prompt and examples
    - label: Style or format still wrong
      detail: Fine-tune on good examples
    - label: Too slow or too dear
      detail: Fine-tune a smaller model
```

Before training anything, build the **baseline**: the best prompt you can write for the unmodified model, scored on a test set. Everything later is compared with it. Keep a record of what the baseline got wrong, because those failures are the case for training and the first examples you will need. If the list is short, or the mistakes come from missing facts, stop here.

## The data

Training data is a set of inputs paired with ideal outputs, in the chat format of the target model. A few hundred excellent, varied examples often beat many thousands of rough ones, as the LIMA study of chapter 6 suggested. Split the data three ways: training, validation, to decide when to stop and which settings to use, and test, touched only at the end.

The split must prevent **data leakage**. If "When is the loan due?" is in training and "when is the loan due" in the test set, the test measures memory. Splitting by a normalised form of the question keeps such twins together.

```python
import hashlib

def split(question):
    key = " ".join(question.lower().split()).rstrip("?")     # ignore case, spacing, final "?"
    bucket = int(hashlib.sha256(key.encode()).hexdigest(), 16) % 10
    return {0: "test", 1: "validation"}.get(bucket, "train")

for question in ["When is the loan due?", "when is the  loan due", "How much is a bag of beans?",
                 "Can my son join?", "My sacks have weevils"]:
    print(f"{question!r:28} {split(question)}")
```

```text
'When is the loan due?'      train
'when is the  loan due'      train
'How much is a bag of beans?' test
'Can my son join?'           validation
'My sacks have weevils'      train
```

Normalising catches only surface twins. Paraphrases need a similarity check, such as the shingle comparison of chapter 5. Data from real users also carries names, phone numbers and circumstances: get consent, remove what is not needed and remember that a fine-tuned model can repeat what it was trained on.

## Preparing examples

Most services and libraries take one record per line, each a short conversation that ends with the reply you want. The record below is spread over several lines for reading.

```json
{"messages": [
  {"role": "system", "content": "Answer members briefly, in their language, using only the data given."},
  {"role": "user", "content": "<data>Repayment deadline: 30 November</data>\nJe dois rembourser quand ?"},
  {"role": "assistant", "content": "La date limite est le 30 novembre. Si vous avez une difficulté, un agent de terrain peut vous aider."}
]}
```

Look at what this example teaches. The date arrives in the message, so the model learns to read a supplied figure and answer in the member's language, not to memorise a deadline that will change. Examples should cover the range of real requests, including those the assistant must refuse or pass to a person, in roughly the proportions that matter. Have someone who knows the work read a sample, since whatever is wrong or careless in the data will be learned as faithfully as the rest.

Simple checks catch mistakes before they are paid for.

```python
import json, re

lines = [
    '{"messages": [{"role": "user", "content": "Je dois rembourser quand ?"}, {"role": "assistant", "content": "Le 30 novembre."}]}',
    '{"messages": [{"role": "user", "content": "How do I join?"}]}',
    '{"messages": [{"role": "user", "content": "Call me on 6 99 00 00 00"}, {"role": "assistant", "content": "A field officer will."}]}',
    'not json',
]

def problems(line):
    try:
        messages = json.loads(line)["messages"]
    except (ValueError, KeyError, TypeError):
        return ["not a valid record"]
    found = []
    if not messages or messages[-1]["role"] != "assistant":
        found.append("does not end with a reply")
    if any(re.search(r"\d[\d ]{7,}\d", m["content"]) for m in messages):
        found.append("possible phone number")
    return found

for number, line in enumerate(lines, 1):
    print(number, problems(line) or "ok")
```

```text
1 ok
2 ['does not end with a reply']
3 ['possible phone number']
4 ['not a valid record']
```

A pattern like this finds only the obvious. Names, villages and personal circumstances need a human eye.

## How many examples

There is no fixed number. A narrow format may visibly change after a few dozen good examples, while broader behaviour needs hundreds or thousands. A practical guide is a learning curve: tune on a quarter, a half and all of the data, and score each result on the validation set. If quality is still rising at full size, more data is worth collecting. If it has flattened, spend the effort on better examples or a better prompt. Add examples for the cases that fail, not more of those already handled. A larger model can draft examples to fill gaps, but a person should check them, and the test set should come from real requests, or it will flatter the result.

Many providers offer fine-tuning as a service: you upload a file and receive a model name. That removes the hardware problem. Read what happens to your data, how long it is kept and what becomes of the tuned model when its base model is retired.

## The memory problem

Training needs far more memory than use. Holding the weights of a 7 billion parameter model in 16-bit numbers takes about 14 gigabytes, and training also stores gradients, optimiser state and intermediate values, several times as much again. Two ideas bring this within reach of a single processor.

## Low-rank adaptation

**LoRA**, introduced by Edward Hu and colleagues in 2021, freezes the original weights W and learns only a change to them, written as the product of two thin matrices:

$$
W' = W + B A
$$

If W has d rows and d columns, B has d rows and r columns and A has r rows and d columns, where the rank r is small, often between 4 and 64. For d = 4,096 and r = 8, that is 65,536 trainable numbers in place of about 16.8 million, 256 times fewer. The next program fits a small adapter where the change the data calls for has rank 2.

```python
import random

def rand_matrix(rows, cols, scale=1.0):
    return [[random.gauss(0, scale) for _ in range(cols)] for _ in range(rows)]

def apply(m, v):
    return [sum(a * b for a, b in zip(row, v)) for row in m]

def matmul(a, b):
    return [[sum(x * y for x, y in zip(row, col)) for col in zip(*b)] for row in a]

def add(a, b):
    return [[x + y for x, y in zip(r, s)] for r, s in zip(a, b)]

random.seed(0)
d = 6
frozen = rand_matrix(d, d)                                    # "pretrained" weights
change = matmul(rand_matrix(d, 2), rand_matrix(2, d))         # the needed change has rank 2
target = add(frozen, change)
inputs = rand_matrix(40, d)

def train(rank, steps=400, rate=0.005):
    B = [[0.0] * rank for _ in range(d)]                      # zero: no change at the start
    A = rand_matrix(rank, d, 0.1)
    def loss():
        W = add(frozen, matmul(B, A))
        return sum((p - t) ** 2 for x in inputs
                   for p, t in zip(apply(W, x), apply(target, x))) / len(inputs)
    start = loss()
    for _ in range(steps):
        for x in inputs:
            h = apply(A, x)
            pred = [f + l for f, l in zip(apply(frozen, x), apply(B, h))]
            error = [p - t for p, t in zip(pred, apply(target, x))]
            back = [sum(B[i][k] * error[i] for i in range(d)) for k in range(rank)]
            B = [[b - rate * error[i] * h[k] for k, b in enumerate(row)] for i, row in enumerate(B)]
            A = [[a - rate * back[k] * x[j] for j, a in enumerate(row)] for k, row in enumerate(A)]
    return start, loss()

for rank in [1, 2]:
    start, end = train(rank)
    print(f"rank {rank}: {2 * d * rank:2} trainable of {d * d}, loss {start:6.2f} -> {end:.2f}")
```

```text
rank 1: 12 trainable of 36, loss  96.33 -> 10.52
rank 2: 24 trainable of 36, loss  96.33 -> 0.00
```

A rank 1 adapter cannot express a rank 2 change, however long it trains. Rank 2 fits it exactly. Real tasks have no clean rank, so it is chosen by trying a few values on validation data. A higher rank can express more, at the price of more memory and more room to memorise a small dataset. Adapters are small files, so one base model can serve several tasks, each with its own adapter, and an adapter can be merged into the weights so that it costs nothing extra to run.

## Quantisation and QLoRA

**Quantisation** stores each number in fewer bits. At 16 bits, a 7 billion parameter model needs about 14 gigabytes for its weights; at 4 bits, about 3.5. **QLoRA**, published in 2023 by Tim Dettmers and colleagues, keeps the frozen model in a special 4-bit format and trains LoRA adapters at higher precision. The authors reported fine-tuning a 65 billion parameter model on a single 48 gigabyte graphics processor, where ordinary 16-bit fine-tuning would need over 780 gigabytes, with little loss of quality.

| Model size | Weights at 16 bits | Weights at 4 bits |
|---|---|---|
| 7 billion parameters | 14 GB | 3.5 GB |
| 70 billion parameters | 140 GB | 35 GB |

These figures are the weights alone. Training and serving both need more on top.

## Knowing when to stop

Training runs in passes over the data, called epochs. The loss on the training examples keeps falling long after the model has stopped getting better on new ones. So the loss is also measured on the validation set after each epoch, and training stops when it has not improved for a while. This is **early stopping**.

```python
def best_epoch(validation_losses, patience=2):
    best, chosen, waited = float("inf"), None, 0
    for epoch, loss in enumerate(validation_losses, 1):
        if loss < best:
            best, chosen, waited = loss, epoch, 0
        else:
            waited += 1
            if waited > patience:
                print(f"stopped after epoch {epoch}")
                break
    return chosen, best

print(best_epoch([1.90, 1.42, 1.15, 1.04, 1.08, 1.06, 1.21, 1.38]))
```

```text
stopped after epoch 7
(4, 1.04)
```

The weights kept are those saved at epoch 4, not the last ones. The learning rate matters as much as the number of epochs: too high and the model loses earlier abilities, too low and nothing changes. Change one setting at a time and record each run.

## Other ways to adapt a model

LoRA describes how weights are changed, not what they learn from. That depends on the method.

| Method | What it learns from | Typical use |
|---|---|---|
| Supervised fine-tuning | Inputs paired with ideal outputs | Style, format, a specific task |
| Preference tuning | Which of two replies is better | Tone and judgement that are easier to compare than to write |
| Distillation | Outputs of a larger model | A cheaper model for a task already solved |
| Continued pretraining | Plain text from a field or language | New vocabulary, before the other steps |

If you distil from a hosted model, read its terms first: many providers restrict using their outputs to train other models.

## What can go wrong

The first risk is **overfitting**: with a few hundred examples, training loss falls quickly while validation loss soon rises. Stop when it does. The second is **forgetting**: a model tuned hard on one task may get worse at others, including languages it handled before.

The third surprises people. A 2023 study by Xiangyu Qi and colleagues found that fine-tuning weakened the safety training of aligned models, dramatically with a handful of adversarial examples and noticeably even with ordinary datasets. The fourth concerns facts. Research by Zorik Gekhman and colleagues found that fine-tuning examples containing knowledge the model lacked were learned slowly, and that once learned they made it more likely to invent answers. Teach behaviour by fine-tuning; supply facts by retrieval.

> [!CASE] A model built for finance
> In 2023 Bloomberg described BloombergGPT, a 50 billion parameter model trained from the start on a large collection of financial documents along with general text. It did well on financial tasks for its time.
>
> Later that year, researchers at Queen's University and J.P. Morgan tested ChatGPT and GPT-4 on financial text tasks. Both generally did better than BloombergGPT where the figures could be compared and handled numerical reasoning well, yet smaller models fine-tuned for a single task still had the edge in places, such as picking out company names and other entities. Training a specialist can be right, but general models keep improving, so the comparison has to be measured, and repeated, rather than assumed.

## Judging the result

Run the baseline and the tuned model on the same test inputs. Where quality is a matter of judgement, show the two replies side by side without saying which is which, in random order, and have people choose. Then look beyond the task. Ask questions in the other languages the assistant serves, include a few arithmetic and general questions to detect forgetting, and repeat the safety tests you ran on the base model. Compare cost and delay too, since a smaller tuned model that matches a large one is a real gain.

With a few dozen test cases, a difference of two or three answers may be luck. Chapter 12 shows how to tell.

## Living with a tuned model

An adapter only fits the base model it was trained on. When that model is updated or withdrawn, you tune again and test again, so keep the data, the settings and the results together with the version of the base model. Check the licence of an open-weight model, because some restrict certain uses. Removing one person's information from trained weights is difficult, which is one more reason to keep personal details out of the training data. And keep the untuned setup ready, so that you can switch back in a few minutes if problems appear.

## A sensible plan

For Achille, the order is clear. First a good prompt and the cooperative's price list and rules. Then retrieval for the longer guidance. Only if a measured failure remains, for instance replies in Pidgin that stay poor despite examples, does fine-tuning come up, and then with consented data, a held-out test set, a LoRA adapter on an open-weight model and safety checks before anything reaches members.

## Exercises

1. In the low-rank program, try rank 3 and explain the result. Then make `change` of rank 1 and compare ranks 1 and 2.
2. Extend `split` to treat "what's" and "what is" as the same, and write two other normalisations that matter for your language.
3. Work out the trainable parameters for ranks 8 and 64 on a 4,096 by 4,096 matrix, and as a share of the full matrix.
4. Write a one-page plan to decide whether fine-tuning is justified for a task you know: baseline, data, test set, success measure and safety check.
5. Extend the record checker to flag two records with the same final user message. It has to look across lines, not at one record at a time. Test it on a file with a known duplicate.

## Summary

Fine-tuning continues training on examples of a specific task and is worth it only when prompting and retrieval fall short on a measured test. Data needs careful splitting, consent and quality. LoRA trains small low-rank changes to frozen weights, and quantisation shrinks the memory those weights occupy, together making fine-tuning possible on modest hardware. It can overfit, forget, weaken safety behaviour and, when used to inject facts, encourage invention, so every tuned model is tested against its baseline before use.
