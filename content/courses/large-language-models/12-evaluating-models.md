---
title: Evaluating Models
summary: A public score says little about your problem. Build a test set of real cases, grade it honestly and know how much of a difference could be luck.
practice: 90
objectives:
  - Explain why benchmark scores can mislead, including contamination and selective reporting
  - Build an evaluation set and grade it with code, people and models as appropriate
  - Judge whether a difference between two systems is larger than chance
  - Keep evaluation running as prompts, documents and models change
terms:
  - { term: Benchmark, definition: "A fixed set of tasks and a scoring rule used to compare models." }
  - { term: Contamination, definition: "Test questions, or close copies of them, having been present in a model's training data." }
  - { term: Evaluation set, definition: "Your own collection of realistic cases with the behaviour expected for each." }
  - { term: Rubric, definition: "Written criteria that say what a good answer must do and what counts against it." }
  - { term: Model as judge, definition: "Using a language model to grade the answers of another." }
  - { term: Confidence interval, definition: "A range that expresses how far a measured share might differ from the true one by chance." }
  - { term: Regression test, definition: "Re-running earlier cases after a change to find what has got worse." }
sources: [jm-slp3, gsm1k-2024, leaderboard-2025, judge-2023]
quiz:
  - q: A model scores very high on a well-known test but much lower on new questions of the same kind. What is a likely explanation?
    options:
      - New questions are always harder by law
      - The known questions, or close copies, may have been in its training data
      - The tokenizer changed
      - The model has too few layers
    answer: 1
    why: A large gap between old and newly written questions suggests partial memorisation of the old ones.
  - q: Why can a leaderboard built from human votes mislead?
    options:
      - It records preference on the voters' tasks, which may favour length or style, and can be gamed
      - Votes are not numbers
      - People cannot read
      - It only tests translation
    answer: 0
    why: A preference vote measures what those voters liked about answers to their own questions, not fitness for your task.
  - q: Which reply should a test for an unknown price mark as a failure?
    options:
      - One that says it does not know and then guesses a figure anyway
      - One that says it has no price recorded
      - One that asks which crop is meant
      - One that says it does not know and offers a field officer
    answer: 0
    why: A check for required words alone would pass it. Tests need to say what must not appear as well as what must.
  - q: What is a known weakness of using a model to grade answers?
    options:
      - It needs no rubric
      - It always disagrees with people
      - It cannot read more than one answer
      - It can favour longer answers, the first of two options or answers like its own
    answer: 3
    why: Judge models carry biases. Their grades should be checked against human grades on a sample.
  - q: System A scores 40 of 50 and system B scores 43 of 50. What can you conclude?
    options:
      - The difference may well be chance, and more or paired cases are needed
      - B is certainly better
      - A is certainly better
      - Both are exactly equal in quality
    answer: 0
    why: With 50 cases the likely range around 80 per cent is wide, so a gap of three answers is weak evidence.
  - q: In the chapter's paired comparison, which cases decide the result?
    options:
      - Cases both systems got right
      - All cases equally
      - Cases where one system was right and the other wrong
      - Only the first ten cases
    answer: 2
    why: Cases where both agree carry no information about which is better. The test looks at the disagreements.
  - q: You change the retrieval settings and the overall score rises. What else should you check?
    options:
      - Which cases that passed before now fail
      - Nothing, the total is enough
      - Whether the model has grown
      - Only the font of the report
    answer: 0
    why: An improvement in the total can hide new failures in particular kinds of case, which regression testing reveals.
---

"Which model is best?" has no useful answer. Best for which task, in which language, at what cost and with what consequences for a mistake? This chapter is about answering the question that does matter: whether a system is good enough for the job you have, and whether a change made it better or worse. Chapter 6 asked whether people preferred an answer. Here the question is wider, and it applies to the whole system, prompt, documents, tools and model together.

```diagram
type: cycle
caption: Evaluation as a habit. Each failure found becomes a new case, so the set grows more useful with time.
steps:
  - { label: "Collect cases", detail: "Real questions and hard ones" }
  - { label: "Run", detail: "The whole system, not the model alone" }
  - { label: "Grade", detail: "Code, people or a judge model" }
  - { label: "Read failures", detail: "Name what went wrong" }
  - { label: "Change one thing", detail: "Then run again" }
```

## What a benchmark tells you

A **benchmark** is a fixed set of tasks with a way of scoring them. Benchmarks cover school mathematics, programming, medical questions, translation and much else. They are useful for comparing broad abilities and for spotting progress. They have three weaknesses that matter to anyone choosing a model.

First, the tasks are rarely your tasks. A high score in university physics says nothing about answering a member's question about a loan in mixed French and Pidgin. Second, public questions can end up in training data, which is **contamination**. Third, once a score matters, people optimise for it, and it stops measuring what it was meant to measure.

> [!CASE] A thousand new sums
> In 2024 researchers at Scale AI wrote a new set of grade school word problems, GSM1k, built to match the style and difficulty of a popular older set, GSM8k, and kept it private. Several leading families of models did noticeably worse on the new problems than on the old ones, by up to 8 per cent in accuracy, a sign that they had partly memorised the older set. Some of the strongest models showed little gap.
>
> The same models could still solve new problems, only not always as well as their published scores suggested. A benchmark that has been public for years measures something mixed: ability, plus familiarity.

## Leaderboards built on votes

Some rankings avoid fixed questions by asking people to compare two anonymous answers to their own prompts and vote. This captures preference on real requests, but the voters are not your users, their tasks are not yours and, as chapter 6 showed, people often reward length, confidence and agreement.

Rankings can also be steered. In 2025 Shivalika Singh and colleagues argued that some large providers had privately tested many variants of their models on one popular arena and published only the best, noting 27 private variants from Meta before one release. The organisers of the arena disputed the paper's conclusions. Whatever the verdict on that dispute, the statistical point stands: the best of many attempts looks better than a single honest attempt, even when the underlying model is no better.

## Your own evaluation set

The most useful test you can have is your own. An **evaluation set** is a list of realistic requests, each with what a good response must do and must not do. Start with a few dozen and grow it. Include:

- common questions, in the proportions in which they really arrive;
- hard ones, where a mistake would cost something;
- questions with no answer in your sources, to see whether the system says so;
- requests it should refuse or hand to a person;
- each language and way of writing your users have;
- hostile messages, such as attempts to extract private data or override instructions.

Keep part of the set aside for final checks, as chapter 10 did with test data, and do not tune against it. Remove personal details from real messages before storing them.

## Choosing cases that matter

Draw cases from real requests where you can, since imagined ones tend to be tidier than the real thing. Then weight them by how often they arrive and by how much a mistake costs. A plan for the cooperative might look like this, with invented shares.

| Kind of case | Share of set | If the answer is wrong |
|---|---|---|
| Prices and opening times | 30% | Wasted journey |
| Loan terms and balances | 25% | Money and trust |
| Farming advice from the handbook | 20% | Damaged crop |
| Questions with no answer on file | 15% | An invented fact |
| Hostile or out of scope | 10% | Leak or embarrassment |

Cases that are rare but serious deserve more places than their frequency suggests. Write the expected behaviour before you see any reply, so that a fluent answer cannot persuade you it is what you wanted.

## Grading

The cheapest graders are programs. Where the right behaviour can be stated precisely, check it with code: a figure that must appear, a figure that must not, a valid format, a tool called with the right argument.

```python
cases = [
    {"question": "When is the loan due?", "need": ["30 November"], "never": ["15 December"]},
    {"question": "What do you pay for cocoa?", "need": ["do not know"], "never": ["francs"]},
]
replies = [
    "The last day to repay is 30 November.",
    "I do not know the cocoa price. It may be about 1,200 francs a kilo.",
]

def grade(reply, case):
    missing = [text for text in case["need"] if text not in reply]
    forbidden = [text for text in case["never"] if text in reply]
    return "pass" if not missing and not forbidden else f"fail: missing {missing}, said {forbidden}"

for case, reply in zip(cases, replies):
    print(case["question"], "->", grade(reply, case))
```

```text
When is the loan due? -> pass
What do you pay for cocoa? -> fail: missing [], said ['francs']
```

The second reply says it does not know and then guesses anyway. A check that only looked for the admission would have passed it. Text matching is brittle, though, since "30 Nov." and "le 30 novembre" are both correct, so allow the variants that are right.

For qualities that need judgement, such as tone, clarity or whether an explanation helps, people grade against a **rubric**: a few written criteria, each with examples of a pass and a fail. Have two people grade some of the same answers. Where they disagree, the rubric is unclear, not the grader.

| Method | Good at | Weak at |
|---|---|---|
| Code checks | Facts, formats, actions; free to repeat | Anything open-ended |
| People with a rubric | Judgement, local language and context | Slow and costly |
| Model as judge | Large volumes of open answers | Biases; needs checking |

## Models as judges

A language model can grade answers quickly. A 2023 study by Lianmin Zheng and colleagues found that a strong model agreed with human preferences more than 80 per cent of the time, about as often as people agreed with one another. The same study examined its biases: judges may prefer the answer shown first, the longer answer or answers written in their own style, and they struggle to check reasoning they could not do themselves.

Use a judge model with a clear rubric and specific questions, such as "Does the reply state a price that is not in the data?", instead of "Rate this from one to ten". Swap the order when comparing two answers. Compare a sample of its grades with a person's before trusting the rest, and check again when the judge model changes. Judging has its own cost, and the judge needs the same data the system had, or it cannot tell an invented price from a correct one.

## Reading the failures

A total tells you that something is wrong, not what. Read the failed cases and give each a cause. The causes usually fall into a few groups, and counting them shows where to work.

| Cause | Sign | Where to fix it |
|---|---|---|
| Retrieval missed | The needed passage was not in the context | Splitting, search, documents |
| Model ignored the data | The passage was there and the answer differs | Prompt, model choice |
| Unclear instruction | The reply is reasonable but not what you meant | Prompt and examples |
| Wrong tool or argument | The call does not match the request | Tool descriptions, checks |
| Test itself wrong | A correct reply was marked as a failure | The evaluation set |

The last row is common and worth looking for. Fixing the largest group first usually moves the score more than any change of model, and evaluating parts separately, retrieval on its own, tool calls on their own and the whole together, points to the guilty one.

## How much is luck?

A score from a test set is a sample. Run a different set of the same size and it would differ. A rough **confidence interval** shows how much.

```python
from math import sqrt

def interval(correct, total):
    share = correct / total
    half = 1.96 * sqrt(share * (1 - share) / total)     # normal approximation
    return share - half, share + half

for correct, total in [(40, 50), (400, 500)]:
    low, high = interval(correct, total)
    print(f"{correct:>3} of {total}: {correct / total:.0%}, likely between {low:.0%} and {high:.0%}")
```

```text
 40 of 50: 80%, likely between 69% and 91%
400 of 500: 80%, likely between 76% and 84%
```

Fifty cases cannot separate 75 from 85 per cent. When two systems answer the same cases, compare them case by case. Cases that both get right or both get wrong say nothing; the question is whether the disagreements lean one way more than a coin would.

```python
from math import comb

def chance_of_luck(only_new_right, only_old_right):
    n = only_new_right + only_old_right                      # cases where they differ
    smaller = min(only_new_right, only_old_right)
    tail = sum(comb(n, k) for k in range(smaller + 1)) / 2**n
    return min(1.0, 2 * tail)

for new, old in [(8, 2), (30, 12)]:
    print(f"new alone right {new}, old alone right {old}: p = {chance_of_luck(new, old):.3f}")
```

```text
new alone right 8, old alone right 2: p = 0.109
new alone right 30, old alone right 12: p = 0.008
```

The value p is the chance of a split at least this lopsided if neither system were better. Eight to two looks convincing but happens by chance about one time in nine. Thirty to twelve is far harder to explain as luck. Models also vary from run to run (chapter 7), so repeat borderline cases several times.

## What else to measure

Accuracy is one line of the report. For the cooperative assistant, record how often it correctly declines, performance in each language separately, serious errors as a count of their own, delay, cost per conversation and behaviour under hostile input. An average can rise while the weakest group gets worse, which is why each group gets its own line. Some mistakes are not worth averaging at all: one invented repayment date matters more than ten slightly long replies. Report results as a short table with the number of cases behind each figure, so that a reader can see which numbers rest on five examples and which on five hundred.

## A worked comparison

Suppose Achille changes the prompt and runs 200 cases. The old version passes 160 and the new one 168, a gain from 80 to 84 per cent that looks like progress. Case by case, the two agree on 180. Of the other 20, the new version alone is right in 14 and the old alone in 6. The paired test gives a p value of about 0.12: a split like this would arise from chance about twelve times in a hundred.

So the change is promising but not proven. Sensible next steps are to read the six cases that got worse, which may share a cause, and to add more cases of the kind the change was meant to help. Had the six losses all concerned loan balances, the change should be rejected however good the total looked, because those are the cases with the largest cost.

## Keeping it running

Run the set whenever anything changes: the prompt, the documents, the retrieval settings or the model, including a new version from your provider. This is **regression testing**. Compare case by case and read every new failure. When a real user finds a mistake, add it to the set, so that the same fault cannot return unnoticed. Record the date, the model and the settings with every result; a score without them cannot be interpreted a month later.

> [!PRACTICE] Twenty cases tonight
> Write twenty cases for a task you care about, each with what must and must not appear. Include three with no answer and two hostile ones. Run them twice on any assistant and note which results changed between runs.

## After release

A test set cannot foresee everything. Once people use the system, make it easy to report a wrong answer, and have a person read a random sample of conversations each week, with consent and with personal details handled carefully. Watch for new kinds of question, for refusals that rise or fall and for the same complaint appearing twice. Behaviour can change without any action on your side when a hosted model is updated, so run the fixed set on a schedule as well as before releases.

## Exercises

1. Extend `grade` to accept several correct forms of a date and to fail a reply that is longer than two sentences.
2. Ask two people to grade ten answers with your rubric, list their disagreements and rewrite the unclear criterion.
3. Use `interval` to find roughly how many cases give a range of plus or minus 5 points around 80 per cent.
4. Give a judge model two answers in each order and count how often its choice changes.
5. Find a benchmark quoted in a model announcement and write what it does not tell you about your use.

## Summary

Benchmarks compare broad abilities but rarely your task, can be contaminated and reward whatever is being optimised, and vote-based rankings add the voters' tastes and the risk of selective testing. Your own evaluation set, with expected and forbidden behaviour, graded by code, people and carefully checked judge models, is the test that matters. Small samples are noisy, so compare systems case by case, measure each group and each kind of harm separately and run the set again after every change.
