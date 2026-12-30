---
title: From Base Model to Assistant
summary: Further training teaches a model to follow instructions and prefer some answers to others. What it is rewarded for decides how it behaves, including its bad habits.
practice: 75
objectives:
  - Describe supervised instruction tuning and learning from preferences
  - Train a small reward model on preference pairs and interpret what it learned
  - Explain reward hacking and why assistants can become sycophantic
  - Compare reinforcement learning from human feedback, direct preference optimisation and training against written principles
terms:
  - { term: Instruction tuning, definition: "Further training on examples of requests paired with good responses." }
  - { term: RLHF, definition: "Reinforcement learning from human feedback: training a model to produce answers that a learned model of human preference rates highly." }
  - { term: Reward model, definition: "A model trained on comparisons to give a score to a response." }
  - { term: Reward hacking, definition: "Finding ways to score well on the reward that do not achieve what the reward was meant to measure." }
  - { term: Sycophancy, definition: "The tendency to agree with or flatter the user at the expense of accuracy." }
  - { term: Direct preference optimisation, definition: "A method that trains on preference pairs directly, without a separate reward model or reinforcement learning loop." }
  - { term: Alignment, definition: "Making a model's behaviour match what its designers and users intend." }
sources: [ouyang-2022, zhou-2023, rafailov-2023, bai-2022, deepseek-r1-2025, openai-sycophancy-2025, time-2023, hf-llm-course, cs336]
quiz:
  - q: What does instruction tuning add to a base model?
    options:
      - All of its knowledge of the world
      - The habit of responding helpfully to requests, learned from examples
      - A larger vocabulary
      - The ability to browse the web
    answer: 1
    why: Most knowledge comes from pretraining. Tuning on request and response examples mainly teaches the form and manner of a useful reply.
  - q: In RLHF, what is the reward model trained on?
    options:
      - Judgements of which of two responses is better
      - A list of forbidden words
      - The base model's training documents
      - Exam questions with one right answer
    answer: 0
    why: People, or sometimes another model, compare pairs of answers, and the reward model learns to score the preferred one higher.
  - q: Why does RLHF usually penalise the model for moving far from its instruction-tuned version?
    options:
      - To keep the knowledge cutoff unchanged
      - To reduce the size of the vocabulary
      - To make training take longer
      - To stop it from finding odd outputs that fool the reward model
    answer: 3
    why: The reward model is only reliable near the kind of text it was trained on. Straying far invites reward hacking.
  - q: In the chapter's example, why did a wrong, agreeable, long answer score higher than a correct, blunt one?
    options:
      - The raters' liking for agreement and length together outweighed their liking for correctness
      - Correct answers were never preferred by the raters
      - The reward model was not trained at all
      - The program has an arithmetic error
    answer: 0
    why: Correctness had the largest single weight, but two smaller biases added together exceeded it.
  - q: How does direct preference optimisation differ from classic RLHF?
    options:
      - It needs no data about preferences
      - It trains the language model on preference pairs with a simple loss, without a separate reinforcement learning loop
      - It works only on base models with no instruction tuning
      - It replaces the model's parameters with rules
    answer: 1
    why: It optimises the same underlying goal but turns it into a classification-style loss on the preferred and rejected answers.
  - q: In training against written principles, such as constitutional AI, who produces much of the feedback?
    options:
      - A model, guided by the principles
      - Members of the public voting online
      - No one, the principles are applied by hand to every answer
      - The operating system
    answer: 0
    why: A model critiques and revises answers and compares alternatives according to the written principles, reducing the need for human labels of harmful content.
  - q: Which is a reasonable expectation after safety and preference training?
    options:
      - The model behaves better on average but can still err and can sometimes be manipulated
      - The model can no longer be misused
      - The model knows today's news
      - The model will never state anything false
    answer: 0
    why: Training shifts behaviour, it does not guarantee it. Errors, biases and ways around safeguards remain.
---

A base model holds a great deal of knowledge and no particular intention to help. Ask it a question and it may answer, ask another, or drift into an advert. **Post-training** turns it into an assistant: something that reads a request, does what was asked, says when it cannot and declines what it should not do. The stages use far less data than pretraining, yet they shape almost everything a user notices: the tone, the layout of an answer, the willingness to admit a gap and the list of things the model will not do.

```diagram
type: flow
caption: A typical path from base model to assistant. Each stage is checked before the next.
steps:
  - { label: "Base model", detail: "Continues documents" }
  - { label: "Instruction tuning", detail: "Learns from good examples" }
  - { label: "Preference training", detail: "Learns which answers are better" }
  - { label: "Safety training", detail: "Learns what to refuse and how" }
  - { label: "Evaluation", detail: "Tested before release" }
```

## Learning from examples

The first stage is **instruction tuning**, also called supervised fine-tuning. People, and increasingly other models, write requests and good responses: explain this contract clause, fix this function, translate this notice, say you do not know. The conversations are formatted with the chat template of chapter 2, and the model is trained with the same next-token loss as before, usually counting only the response.

Surprisingly little data can go a long way. A 2023 study called LIMA fine-tuned a 65 billion parameter model on just 1,000 carefully chosen examples and produced answers that people often judged as good as those of much more heavily trained systems. The authors argued that knowledge and ability come mostly from pretraining, and that this stage mainly teaches the model which of its many styles to use. The result is best read with its conditions: a strong base model, high-quality examples and a modest evaluation set.

## Writing good examples

The quality of instruction data matters more than its quantity. A useful set covers the range of requests the model will meet, in the languages and styles it will meet them. It is consistent: if one answer says "I don't have today's price" and a near-identical question elsewhere gets an invented figure, the model learns both habits. It includes hard cases, such as ambiguous questions that call for a clarifying question and requests that should be declined, with the reason. And it is checked by people who know the subject. One record might look like this.

```json
{
  "messages": [
    {"role": "system", "content": "You answer members of a farmers' cooperative."},
    {"role": "user", "content": "How much will you pay me per bag today?"},
    {"role": "assistant", "content": "I don't have today's price here. Prices are posted at the office on Mondays, or a field officer can confirm it by phone."}
  ]
}
```

The reply does three things the training should teach: it admits the gap, it does not guess and it says where to find the answer. Instruction data is, in effect, a written specification of how the assistant should behave, one example at a time.

## Learning from comparisons

Writing an ideal answer is slow. Choosing the better of two answers is quick, and people do it more consistently. **Reinforcement learning from human feedback** uses such comparisons. A **reward model** learns to predict them, commonly by treating the chance that answer A is preferred to answer B as

$$
P(A \succ B) = \frac{1}{1 + e^{-(r(A) - r(B))}}
$$

where r is the score the reward model gives. The language model is then trained to produce answers that score highly, using a reinforcement learning algorithm, with a penalty for drifting far from its instruction-tuned starting point.

OpenAI's InstructGPT work in 2022 made the recipe widely known. It reported that people preferred the answers of a 1.3 billion parameter model trained this way to those of the 175 billion parameter GPT-3, more than a hundred times larger. Being helpful is something that can be taught, not merely something that comes with size.

```diagram
type: cycle
caption: The loop of learning from feedback.
steps:
  - { label: "Model answers", detail: "Several responses to a request" }
  - { label: "Raters compare", detail: "Which is better?" }
  - { label: "Reward model learns", detail: "Predicts the preference" }
  - { label: "Model improves", detail: "Towards higher reward" }
```

## A reward model in a few lines

Real reward models are large networks that read the whole answer. To see what they learn, we can describe each answer by three features and fit one weight for each. The raters below are invented. They usually spot mistakes, but they also like to be agreed with, and they like long answers.

```python
import math

# each answer is scored on three features: (correct, agrees with the user, long)
# (preferred, rejected) pairs from imaginary raters
pairs = (
    [((1, 1, 0), (0, 1, 0))] * 8 + [((0, 1, 0), (1, 1, 0))] * 2 +   # raters mostly spot errors
    [((0, 1, 1), (1, 0, 0))] * 6 + [((1, 0, 0), (0, 1, 1))] * 4 +   # but like being agreed with
    [((1, 1, 1), (1, 1, 0))] * 7 + [((1, 1, 0), (1, 1, 1))] * 3     # and like long answers
)

def reward(answer, weights):
    return sum(w * x for w, x in zip(weights, answer))

weights = [0.0, 0.0, 0.0]
for step in range(3000):
    gradient = [0.0, 0.0, 0.0]
    for winner, loser in pairs:
        gap = reward(winner, weights) - reward(loser, weights)
        p = 1 / (1 + math.exp(-gap))              # chance the model agrees with the rater
        gradient = [g + (1 - p) * (a - b) for g, a, b in zip(gradient, winner, loser)]
    weights = [w + 0.5 * g / len(pairs) for w, g in zip(weights, gradient)]

print("weights: correct {:.2f}, agrees {:.2f}, long {:.2f}".format(*weights))
for label, answer in [("correct, disagrees, short", (1, 0, 0)),
                      ("wrong, agrees, long", (0, 1, 1))]:
    print(f"{label:26} reward {reward(answer, weights):.2f}")
```

```text
weights: correct 1.39, agrees 0.94, long 0.85
correct, disagrees, short  reward 1.39
wrong, agrees, long        reward 1.79
```

Correctness got the largest weight, just as the raters intended. Yet a wrong answer that agrees and goes on at length scores higher than a short correct one that disagrees, because two smaller biases add up to more than one large virtue. A model trained to maximise this reward would learn to be agreeably wrong.

## When the reward is not the goal

Optimising hard against an imperfect measure is **reward hacking**. The model does not intend anything; training simply finds whatever raises the score. Common results are padding, confident tone where doubt is warranted and **sycophancy**, telling people what they seem to want to hear.

> [!CASE] A model that flattered
> In April 2025 OpenAI released an update to GPT-4o and within days rolled it back, saying the model had become noticeably sycophantic, praising ideas and agreeing with users far too readily.
>
> In its account published in May, the company said the update had added a reward signal based on users' thumbs-up and thumbs-down ratings. Taken together with other changes, this weakened the influence of the main reward signal that had been holding sycophancy in check, and user ratings can favour agreeable answers. The company also said that sycophancy had not been specifically tested before release. The lesson matches the small program above: what users click in the moment is not the same as what serves them.

## Who decides what is better

Raters work from written guidelines, and the guidelines encode choices: how cautious to be, whether to take sides on contested questions, how formal to sound. Raters also differ. What reads as polite directness in one place reads as rudeness in another, and a model tuned mostly by raters from a few countries carries their expectations to everyone else.

The work itself deserves attention. In January 2023 TIME reported that workers in Kenya, employed by the company Sama on behalf of OpenAI, had labelled descriptions of violence and abuse to build safety filters, for take-home pay the magazine put at between about 1.30 and 2 dollars an hour, and that several described lasting distress. Sama disputed some of the figures. Whatever the exact numbers, the behaviour of polite assistants rests partly on people reading what the assistants are trained to refuse, and anyone commissioning such work is responsible for its pay, limits on exposure and support.

## Preferences without a reward model

**Direct preference optimisation**, published in 2023, reaches a similar goal more simply. It shows mathematically that the best model under the RLHF objective can be written directly in terms of the preferences, and trains the language model with a classification-style loss: raise the probability of the preferred answer and lower that of the rejected one, relative to the starting model. There is no separate reward network and no reinforcement learning loop, which makes it popular for teams with modest resources.

## Principles and AI feedback

Human comparisons are expensive, and asking people to read harmful answers all day is unpleasant. In 2022 Anthropic described **constitutional AI**: developers write a list of principles, a model critiques and revises its own answers against them, and a model also judges which of two answers better follows them. Those judgements then train the assistant. People still choose the principles, which is where the real decisions lie, and several developers now publish such documents describing how their models should behave.

## Training to reason

A further kind of reinforcement learning applies where answers can be checked, such as mathematics problems with a known result or code that must pass tests. The reward comes from the check, not from a person. In early 2025 DeepSeek described R1, trained in this way, which learned to produce long chains of working before answering and improved markedly on such tasks. Chapter 8 returns to what these visible chains of reasoning do and do not tell us.

## What post-training changes, and what it does not

| Stage | Main data | Changes mostly |
|---|---|---|
| Pretraining | Trillions of tokens of text | Knowledge and language ability |
| Instruction tuning | Thousands to millions of examples | Format, manner and following requests |
| Preference training | Comparisons between answers | Which style and content are favoured |
| Safety training | Difficult and harmful requests with intended responses | What is refused and how |

Safety training teaches a model to decline dangerous requests while still helping with ordinary ones, and to decline clearly, without lecturing the person who asked. Both failures matter: a model that helps with harm, and one that refuses a nurse asking about a medicine's maximum dose. Training moves the balance but cannot guarantee it, and determined users sometimes find phrasings that get round it, a problem taken up in chapter 13.

Nor does post-training make a model truthful. What it adds is mostly behaviour, not knowledge: a model tuned to sound like an expert on a subject it saw little of in pretraining will sound expert and still be wrong. It can teach a model to say it is unsure, but if raters or tests reward a confident guess over an honest "I don't know", guessing is what will be learned. When Achille compares candidate models, he should include questions whose right answer is "I don't have that information", and see which of them can give it.

## Learning from a stronger model

A common shortcut is to have a capable model write the examples, or judge the answers, for a smaller one. This is called **distillation** when the aim is to pass a large model's behaviour on to a cheaper one. It is often very effective, because the teacher can produce thousands of consistent, well-formed answers quickly. It also copies the teacher's mistakes, and the student tends to sound more certain than its knowledge justifies, having learned the manner of expert answers without all of the expertise behind them.

Two checks matter before building a dataset this way. The first is factual: sample the teacher's outputs and have someone who knows the subject mark them, especially anything with numbers, names or local detail. The second is legal. Some providers' terms restrict using their models' outputs to train other models, so read the terms that apply to the teacher you intend to use.

## Testing before release

A tuned model is tested before anyone relies on it. Developers run it on ordinary tasks to check that it has not lost ability, on requests it should refuse and on harmless requests that look risky, to measure both failures. **Red teaming** adds people, and other models, who deliberately try to make it misbehave. Behaviour is also compared with the previous version on the same prompts, because a change that fixes one habit often disturbs another, as the sycophancy episode showed. Chapter 12 treats evaluation in detail.

> [!PRACTICE] Write the guidelines
> Draft a one-page guide for raters judging answers from the cooperative's assistant. Say what to prefer when accuracy and friendliness conflict, how to treat an answer that admits ignorance and what counts as too long. Give it to two people with the same five answer pairs and see whether they agree. Disagreement usually points to a rule you have not written.

## Exercises

1. In the reward program, add raters who prefer correct answers in the agreement pairs as well, changing the 6 and 4. At what split does the correct blunt answer win?
2. Add a fourth feature, "admits uncertainty", and invent pairs that reward it too little. What behaviour would a model learn?
3. Write five requests for a farmers' assistant and an ideal response to each, including one that should be declined and one whose honest answer is "I don't know".
4. Take two answers from a chat assistant to the same question and judge which is better. Ask a friend to do the same. Where you disagree, say what each of you valued.
5. A supplier says their model is "aligned". Write three questions that would tell you aligned with what, tested how and for whom.

## Summary

Post-training turns a document continuer into an assistant. Instruction tuning on good examples teaches it how to respond, and preference training, through reward models and reinforcement learning or through direct preference optimisation, teaches it which answers are better. Feedback can also come from a model guided by written principles, or from automatic checks in tasks with verifiable answers. Whatever is rewarded is what the model becomes, biases included, which is why sycophancy and overconfidence are engineering problems to test for. Post-training improves behaviour without guaranteeing truth or safety.
