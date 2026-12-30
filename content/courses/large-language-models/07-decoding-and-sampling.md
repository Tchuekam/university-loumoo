---
title: Decoding and Sampling
summary: The model only offers probabilities. The method that picks each token decides whether the output is steady or varied, and whether it fits the form a program needs.
practice: 75
objectives:
  - Implement greedy decoding, temperature, top-k and top-p sampling
  - Choose decoding settings to suit a task and explain the trade-off
  - Explain how constrained decoding guarantees the form of an output but not its truth
  - Explain why the same prompt can give different answers even at temperature zero
terms:
  - { term: Decoding, definition: "The procedure that turns a model's next-token probabilities into an actual sequence." }
  - { term: Greedy decoding, definition: "Always taking the most probable next token." }
  - { term: Temperature, definition: "A number that divides the scores before softmax. Low values sharpen the distribution and high values flatten it." }
  - { term: Top-p sampling, definition: "Sampling only from the smallest set of most probable tokens whose probabilities reach a chosen total. Also called nucleus sampling." }
  - { term: Beam search, definition: "Keeping several partial sequences at each step and extending the most probable ones." }
  - { term: Constrained decoding, definition: "Removing, at each step, tokens that would break a required format." }
  - { term: Stop sequence, definition: "A string that ends generation when it appears." }
sources: [jm-slp3, holtzman-2020, willard-2023, wang-2022, thinking-machines-2025, hf-llm-course]
quiz:
  - q: What does lowering the temperature below 1 do?
    options:
      - Makes unlikely tokens more likely
      - Concentrates probability on the tokens that were already most likely
      - Shortens the output
      - Removes the last token of the vocabulary
    answer: 1
    why: Dividing scores by a number below 1 widens the gaps between them, so softmax favours the leaders more strongly.
  - q: With top-p set to 0.9, which tokens can be chosen?
    options:
      - The nine most probable tokens
      - Every token with probability above 0.9
      - The most probable tokens up to the point where their total reaches 0.9
      - A random 90 per cent of the vocabulary
    answer: 2
    why: The set grows or shrinks with the shape of the distribution, small when the model is confident and larger when it is not.
  - q: Why can greedy decoding miss the most probable sequence?
    options:
      - Its first choices are made without seeing what they lead to
      - It ignores the probabilities altogether
      - It only works for one-word answers
      - It samples at random
    answer: 0
    why: A token that looks best now may lead only to poor continuations, while a slightly weaker one leads to a very likely one.
  - q: A program requires the answer to be one of three crop names. What does constrained decoding guarantee?
    options:
      - That the chosen crop is the right one
      - That the model understood the question
      - That the model is certain
      - That the answer is one of the three names
    answer: 3
    why: It removes other tokens, so the form is guaranteed. Whether the choice is correct is a separate matter.
  - q: Why might two runs at temperature zero differ on a hosted service?
    options:
      - Temperature zero means random sampling
      - Small numerical differences, which can depend on how requests are grouped on the server, can change which token comes first
      - The vocabulary changes between requests
      - The model forgets its parameters
    answer: 1
    why: Floating-point results depend on the order of operations, and in many systems that depends on the batch a request happens to join.
  - q: Which setting suits extracting a total from an invoice into a spreadsheet?
    options:
      - A high temperature for creative variety
      - Top-p of 1 and temperature of 2
      - A low temperature, with the output constrained to the required format
      - Beam search over the whole document
    answer: 2
    why: There is one right answer and a fixed format, so variety only adds errors.
  - q: A response stops in the middle of a sentence. What is the most likely cause?
    options:
      - It reached the limit on the number of output tokens
      - The temperature was too low
      - The tokenizer deleted the ending
      - The model ran out of parameters
    answer: 0
    why: Generation stops at the length limit whether or not the text is finished. Services report this in a stop or finish reason that code should check.
---

After reading the input, the model produces a probability for every token in its vocabulary. It does not choose one. A separate, simple program does, and its settings change the character of the output more than many users realise. The same model can sound mechanical or inventive, repeat itself or wander, depending on this step.

```diagram
type: flow
caption: What happens to the model's scores before a token is emitted. Not every step is used every time.
steps:
  - { label: "Scores", detail: "One per token" }
  - { label: "Constraints", detail: "Forbid invalid tokens" }
  - { label: "Temperature", detail: "Sharpen or flatten" }
  - { label: "Filter", detail: "Keep top-k or top-p" }
  - { label: "Sample", detail: "Draw one token" }
```

## The simplest rule: take the best

**Greedy decoding** takes the most probable token at every step. It is fast and repeatable, and for short factual or structured answers it often works well. It has two weaknesses. Each choice is made without looking ahead, so it can walk into a poor sequence. And on long text it tends to fall into loops, repeating a phrase because the phrase, once written, makes itself more likely.

**Beam search** looks a little further by keeping several candidate sequences alive. The invented probabilities below show how the first-word favourite can lose.

```python
first = {"the": 0.5, "maize": 0.4, "a": 0.1}
second = {
    "the": {"rain": 0.4, "price": 0.3, "field": 0.3},
    "maize": {"harvest": 0.9, "field": 0.1},
    "a": {"field": 0.6, "price": 0.4},
}

def beam_search(width):
    beams = sorted(((p, [w]) for w, p in first.items()), reverse=True)[:width]
    grown = [(p * q, words + [w]) for p, words in beams for w, q in second[words[0]].items()]
    return max(grown)

for width in [1, 2]:
    p, words = beam_search(width)
    print(f"width {width}: {' '.join(words)} (probability {p:.2f})")
```

```text
width 1: the rain (probability 0.20)
width 2: maize harvest (probability 0.36)
```

A width of 1 is greedy decoding. Beam search was standard for machine translation. For open writing it is seldom used, because the most probable text of all tends to be dull and repetitive.

## Temperature

To get variety we sample: each token is drawn at random in proportion to its probability. **Temperature** adjusts the proportions by dividing the scores before softmax.

```python
import math, random

# invented next-token scores after "The farmers will plant their"
scores = {"maize": 3.2, "beans": 2.6, "crops": 2.3, "cassava": 1.4,
          "seeds": 1.2, "goats": -1.0, "spreadsheet": -3.0}

def softmax(values, temperature=1.0):
    scaled = [v / temperature for v in values]
    top = max(scaled)
    exps = [math.exp(v - top) for v in scaled]
    total = sum(exps)
    return [v / total for v in exps]

for t in [0.5, 1.0, 2.0]:
    probs = softmax(scores.values(), t)
    print(f"T={t}: " + ", ".join(f"{w} {p:.2f}" for w, p in zip(scores, probs) if p >= 0.005))
```

```text
T=0.5: maize 0.66, beans 0.20, crops 0.11, cassava 0.02, seeds 0.01
T=1.0: maize 0.44, beans 0.24, crops 0.18, cassava 0.07, seeds 0.06, goats 0.01
T=2.0: maize 0.30, beans 0.22, crops 0.19, cassava 0.12, seeds 0.11, goats 0.04, spreadsheet 0.01
```

At 0.5 the favourite takes two thirds of the probability. At 2.0 "spreadsheet" becomes possible. As the temperature approaches zero, sampling turns into greedy decoding.

## Cutting off the tail

A large vocabulary has a very long tail of unlikely tokens. Each is improbable, but together they can carry real probability, and one odd token can derail the sentences that follow. **Top-k** sampling keeps only the k most probable tokens. **Top-p**, or nucleus sampling, keeps the smallest set whose total reaches p, so the set is small when the model is confident and large when many continuations are reasonable. It was proposed in a 2019 study by Ari Holtzman and colleagues, which showed that both maximising probability and sampling freely from the whole tail produce poor long text.

The study's observation is worth pausing on. Text written by people is not a string of the most probable words. It is full of small surprises: a particular name, an exact figure, an unexpected turn of phrase. A method that always reaches for the likeliest token produces writing that is smooth and empty, and often circular. A method that samples the whole tail produces writing that wanders. Good settings sit between, and where exactly depends on how much surprise the task calls for.

```python
def top_k(distribution, k):
    best = sorted(distribution.items(), key=lambda item: -item[1])[:k]
    total = sum(p for _, p in best)
    return {w: p / total for w, p in best}

def top_p(distribution, p_limit):
    kept, running = {}, 0.0
    for word, p in sorted(distribution.items(), key=lambda item: -item[1]):
        kept[word] = p
        running += p
        if running >= p_limit:
            break
    return {w: p / running for w, p in kept.items()}

base = dict(zip(scores, softmax(scores.values())))
for name, d in [("top-k 3", top_k(base, 3)), ("top-p 0.9", top_p(base, 0.9))]:
    print(f"{name:9}: " + ", ".join(f"{w} {p:.2f}" for w, p in d.items()))

random.seed(4)
draw = lambda d: random.choices(list(d), weights=list(d.values()))[0]
for name, d in [("greedy", {max(base, key=base.get): 1.0}), ("T=1", base),
                ("T=2", dict(zip(scores, softmax(scores.values(), 2.0)))),
                ("top-p 0.9", top_p(base, 0.9))]:
    print(f"{name:9}: " + " ".join(draw(d) for _ in range(8)))
```

```text
top-k 3  : maize 0.51, beans 0.28, crops 0.21
top-p 0.9: maize 0.47, beans 0.26, crops 0.19, cassava 0.08
greedy   : maize maize maize maize maize maize maize maize
T=1      : crops maize beans maize maize maize maize cassava
T=2      : cassava cassava cassava maize beans crops cassava seeds
top-p 0.9: crops maize beans beans beans maize beans maize
```

The last four lines show eight independent draws under each rule. Variety is visible, and so is its price: at temperature 2 the favourite hardly appears.

## Stopping and repetition

Generation ends when the model emits its end token, when a **stop sequence** appears or when a length limit is reached. A reply cut off by the limit looks like a finished one to careless code, so check the reason the service reports for stopping. Some systems also offer repetition penalties that lower the scores of tokens already used. They reduce loops but, set too high, make a model avoid words it needs, such as a name it must repeat. A penalty cannot tell a tiresome loop from a necessary repetition, so prefer fixing the cause, often a vague or very long prompt, before reaching for it.

## What the application should do with the output

Whatever settings are used, the program that receives the text has work to do. It should read the reason generation stopped, parse the output instead of trusting its shape and decide in advance what happens when parsing fails: retry once, fall back to a simpler answer or pass the case to a person. It should also record the settings alongside each reply, so that when something odd reaches a user, the same conditions can be tried again. These few lines of code do more for reliability than any choice of temperature, and they are easy to leave until something breaks.

## Making output fit a program

When software reads the answer, a friendly sentence where a value was expected is a failure. **Constrained decoding** removes, at every step, any token that would break the required format: a fixed list of choices, a number, or JSON that follows a schema. Many hosted services call this structured output.

```python
allowed = {"maize", "beans", "cassava"}        # the only values the program accepts
masked = {w: s for w, s in scores.items() if w in allowed}
probs = softmax(masked.values())
print(", ".join(f"{w} {p:.2f}" for w, p in zip(masked, probs)))
```

```text
maize 0.58, beans 0.32, cassava 0.10
```

The constraint guarantees the form and nothing else. If the right answer is "none of these" and the list does not include it, the model is forced to choose a wrong one. Give constrained outputs an honest way out, such as an "unknown" option.

## How the constraint is enforced

The difficulty is that a format is defined over characters, while the model chooses tokens that may span several of them. A constrained decoder turns the required format into a machine that tracks where it is, "inside a string", "expecting a comma", and before each step works out which tokens in the vocabulary could legally come next. Research published in 2023 showed how to prepare this in advance, so that the check adds little time at each step.

The design of the format still matters. Fields are written in order, and each is generated in the light of the ones before. A schema that asks for a verdict first and the reasons afterwards commits the model before it has worked anything out; asking for the relevant facts first and the verdict last tends to do better. Keep names descriptive, since the model reads them.

## Sampling more than once

Sampling also offers a simple way to buy reliability: ask several times and take the most common answer, a method called **self-consistency**. It works when wrong answers are varied and the right one is consistent. The imagined model below is right only six times in ten.

```python
import math, random
from collections import Counter

def one_answer():
    # an imagined model: right 6 times in 10, otherwise wrong in varied ways
    return random.choices(["48", "42", "56", "46"], weights=[6, 2, 1, 1])[0]

random.seed(0)
for n in [1, 5, 15]:
    right = 0
    for trial in range(2000):
        votes = Counter(one_answer() for _ in range(n))
        right += votes.most_common(1)[0][0] == "48"
    print(f"{n:2} samples: majority right {right / 2000:.0%} of the time")
```

```text
 1 samples: majority right 60% of the time
 5 samples: majority right 80% of the time
15 samples: majority right 96% of the time
```

The gain costs as many times the computation, and it vanishes if the model makes the same mistake every time. Agreement shows consistency, not correctness. A model that misreads a price list will misread it fifteen times with perfect agreement.

## Reading the model's confidence

The probability the model gave each chosen token is usually recorded as a logarithm. Exponentiating it shows where the model hesitated. The values here are invented.

```python
# invented log probabilities for one reply about a price
reply = [("The", -0.05), (" price", -0.3), (" is", -0.02),
         (" 14", -2.1), (",500", -1.7), (" francs", -0.4)]
for token, logprob in reply:
    p = math.exp(logprob)
    flag = "   check this" if p < 0.5 else ""
    print(f"{token!r:10} {p:5.0%}{flag}")
```

```text
'The'        95%
' price'     74%
' is'        98%
' 14'        12%   check this
',500'       18%   check this
' francs'    67%
```

The words of the sentence are secure; the figure is not. That pattern is typical of a number being guessed, and it is worth catching. The signal has limits. A low probability may only mean that there were many reasonable wordings, and a high one can accompany a confident error learned from bad data. Use it to decide what to check, never to decide what is true.

## Streaming and length

Because tokens are produced one at a time, an application can show each as it arrives. Streaming does not make the whole reply faster, but the first words appear quickly, which people find far more tolerable than a blank screen. It has one cost: a program that checks or filters the output must do so before showing it, or accept that part of a bad answer is already visible.

## Why the same prompt can differ

With sampling, variation is intended. Yet hosted models often differ between runs even at temperature zero. Computers round at every step, and the order of additions affects the last digits: in Python, `(0.1 + 0.2) + 0.3` gives 0.6000000000000001 while `0.1 + (0.2 + 0.3)` gives 0.6. When two tokens are nearly tied, such a difference decides the winner, and every later token follows from it.

> [!CASE] Tracing the variation to batching
> In September 2025 researchers at Thinking Machines Lab published an analysis of why temperature-zero outputs vary. The usual explanation, that parallel processors add numbers in a random order, was not the main cause. The computations for a given input were repeatable. What varied was the batch: services process many users' requests together, the size of the group depends on load at that moment and some kernels produce slightly different results for different batch sizes.
>
> They showed that rewriting those kernels to behave identically at any batch size made the outputs repeatable, at some cost in speed. For users of hosted services the practical point stands: do not assume identical answers, and test a system over several runs.

## Choosing settings

| Task | Temperature | Other |
|---|---|---|
| Extracting fields from a document | Low | Constrain the format |
| Classifying a member's message | Low | Fixed list including "other" |
| Answering a factual question | Low to moderate | Ground in sources, chapter 9 |
| Drafting a newsletter | Moderate | Top-p around 0.9 |
| Brainstorming names | Higher | Generate several and choose |

These are starting points, not rules. Some hosted models, particularly those built to reason at length, fix these settings or ignore them, so read your provider's documentation. Where an interface returns **log probabilities** for the chosen tokens, they can flag uncertain extractions for a person to check. Treat them as a hint: a model can be very sure and wrong.

## Testing a setting before trusting it

It is tempting to change the temperature, try two questions and conclude that the new value is better. Two questions prove very little, because sampling makes single replies vary by chance. A useful test is small but disciplined.

Collect thirty to a hundred real inputs for the task, with what a good answer must contain. Run each input several times under the current setting and under the new one, changing nothing else. Score the outputs without knowing which setting produced them, by rule where the answer is checkable and by a person where it is not. Then compare both the average score and the worst cases, since a setting that is usually a little better and occasionally absurd may not be an improvement at all.

| Record | Why it matters |
|---|---|
| Model name and version | Behaviour changes when the model is updated |
| Every decoding setting | So the result can be repeated |
| Number of runs per input | To separate chance from effect |
| Outputs, not just scores | Failures are learned from by reading them |
| Cost and time per reply | A gain may not be worth its price |

## Reasoning before answering

Some recent models write a long passage of working before their reply, and services usually count those tokens as output. A length limit that was generous for short answers can then be used up before the answer begins, leaving an empty or truncated reply. Where such a model is used, set the limit with the working in mind and check the stop reason. The working also costs time and money, which is worth paying for a hard calculation and wasteful for a greeting. Chapter 8 returns to when step by step reasoning helps.

> [!PRACTICE] Settings on paper
> For each of these, write down the decoding settings you would start with and the one risk you would test for: turning a voice note into a form, answering "when does the loan fall due?", suggesting five slogans for a harvest fair and summarising a meeting.

## Exercises

1. Add temperature 0.1 to the first sampling loop and explain the result.
2. Write `min_p(distribution, threshold)`, which keeps tokens whose probability is at least the threshold times that of the best token, and compare it with top-p when one token dominates.
3. Extend `beam_search` to three words and construct probabilities where width 2 still misses the best sequence.
4. Ask a chat assistant the same open question five times and the same arithmetic question five times. Record what varies.
5. For Achille's assistant, choose settings for three message types: a price question, a planting-advice question and a request to write a meeting reminder. Justify each.

## Summary

A decoding method turns probabilities into text. Greedy decoding is repeatable but short-sighted, beam search looks further, and temperature with top-k or top-p trades predictability for variety while trimming the unlikely tail. Length limits and stop sequences end output, and constrained decoding guarantees its shape without guaranteeing its truth. Outputs can differ between runs even at temperature zero, so anything that matters should be tested repeatedly and checked by something other than the model.
