---
title: Experiments and Learning After Release
summary: Using controlled experiments to learn whether a change caused an effect, reading results with care and knowing when not to test.
practice: 160
objectives:
  - Design a simple controlled experiment with a hypothesis, unit, metric and guardrails.
  - Estimate the sample size needed to detect a change of a given size.
  - Interpret a difference with its uncertainty and practical value.
  - Recognise errors such as stopping early and testing too many things at once.
terms:
  - term: Controlled experiment
    definition: A comparison in which units are assigned at random to different versions, so that differences in results can be attributed to the version.
  - term: Control
    definition: The group that receives the current version, against which others are compared.
  - term: Hypothesis
    definition: A statement of what change is expected to produce what effect and why.
  - term: Sample size
    definition: The number of units needed to detect an effect of a given size with a chosen reliability.
  - term: Confidence interval
    definition: A range of values for the effect that is compatible with the data at a stated level of confidence.
  - term: False positive
    definition: Concluding that there is an effect when the observed difference arose by chance.
  - term: Power
    definition: The chance that an experiment will detect an effect of a given size if it exists.
  - term: Peeking
    definition: Checking results repeatedly and stopping when they look significant, which inflates false positives.
sources:
  - kohavi-thomke
  - miller-ab
quiz:
  - q: Why assign users to versions at random?
    options:
      - Because engineers prefer it
      - So that the results are always positive
      - To make the experiment longer
      - So that the groups are alike apart from the version, on average
    answer: 3
    why: Random assignment balances other influences, so a difference can be attributed to the change.
  - q: Which makes it necessary to have a much larger sample?
    options:
      - Looking for a smaller effect
      - Looking for a very large effect
      - Using a control group
      - Recording results once
    answer: 0
    why: Small differences are harder to tell apart from chance.
  - q: A team checks the result every day and stops the moment it looks significant. What happens?
    options:
      - Nothing changes
      - The result becomes more reliable
      - The control group disappears
      - The chance of a false positive is higher than the stated level
    answer: 3
    why: Repeated looks give chance more opportunities to produce a striking difference.
  - q: A 95 percent confidence interval for a fall in no-shows runs from 0.4 to 3.2 percentage points. Which reading is fair?
    options:
      - The fall is exactly 1.8 points
      - The data are compatible with a modest fall or a larger one, and chance alone is an unlikely explanation
      - There is no effect
      - The test must be repeated because intervals prove nothing
    answer: 1
    why: The interval excludes zero but shows that the size of the effect is uncertain.
  - q: In which situation is a controlled experiment a poor choice?
    options:
      - A busy website comparing two headlines
      - A large service comparing two message wordings
      - A frequent transaction with a clear outcome
      - A change to a safety rule where the worse version could harm people
    answer: 3
    why: It would be unethical to expose some people to likely harm to learn something.
---

After the reminder messages go live, the share of reservers who do not travel seems to fall. It may be the reminders. It may be that the month contains a holiday when people are keen to get home, or that the clerks now call anyone who has not arrived. A before-and-after comparison cannot separate these. A **controlled experiment** can, because at any one time some bookings get the reminder and others, chosen at random, do not.

## The parts of an experiment

Start with a **hypothesis** that says what will change, for whom and why: a reminder sent five hours before departure will reduce the share of reservers who do not travel, because some forget, or realise they cannot come while there is still time to release the seat. Name the **unit** that will be randomised (here the reservation; in other cases the passenger or the agency), the **control** group that keeps the current experience, the **primary metric** that decides the question and the **guardrails** that would stop the test, such as complaints about messages or a rise in releases at the last minute.

Change one thing at a time where possible. If the reminder is sent with a new fare offer, a difference cannot be traced to either.

## A test plan on one page

Writing the plan before the test begins prevents the choices that make results unreliable, such as picking the metric after seeing the numbers. For the reminder test, the plan fits in a table.

| Element | Reminder experiment |
|---|---|
| Hypothesis | A message five hours before departure reduces reservers who do not travel |
| Unit | Each paid reservation |
| Groups | Half receive the reminder, half do not |
| Primary metric | Share of paid reservations that do not travel |
| Guardrails | Complaints about messages; releases in the last hour |
| Smallest change that matters | 8 percent to 6 percent |
| Sample size | About 2,550 reservations in each group |
| Duration | Two full weeks, to include two Fridays |
| Decision | Keep if the fall is clear and worth the message cost; otherwise remove |

The row on duration matters. Stopping after six days would include one Friday and miss the other, and the two days behave very differently.

## Assigning groups

Assignment must be random and repeatable, so that the same reservation always falls in the same group and a later check can reproduce it. A common technique is to apply a hash function, which turns text into an unpredictable number, to the reservation code together with the name of the experiment.

```python
import hashlib

def group(reservation_code, experiment="reminder-v1"):
    digest = hashlib.sha256(f"{experiment}:{reservation_code}".encode()).digest()
    return "reminder" if digest[0] % 2 else "control"

for code in ["SC-4821", "SC-4822", "SC-4823", "SC-4824"]:
    print(code, group(code))

codes = [f"SC-{n}" for n in range(10_000)]
print("Share in the reminder group:", sum(group(c) == "reminder" for c in codes) / len(codes))
```

```text
SC-4821 control
SC-4822 reminder
SC-4823 control
SC-4824 reminder
Share in the reminder group: 0.504
```

Including the experiment's name means a later test does not put the same people in the same groups again, which would carry one test's effects into the next. Record the assignment with the reservation, even for those who receive nothing, and check early that the two groups are close to equal in size.

```diagram
type: flow
title: The reminder experiment
caption: Only the reminder differs between the two groups; everything else happens to both.
steps:
  - label: Paid reservation
    detail: Created by the normal flow.
  - label: Random assignment
    detail: Reminder or control, recorded.
  - label: Five hours before departure
    detail: Reminder group receives a message, with time left to release.
  - label: Departure
    detail: Travel or no-show recorded for both groups.
  - label: Comparison
    detail: At the planned end of the test.
```

## How many observations are enough?

Small differences need many observations to be told apart from chance. The **sample size** depends on the current rate, the smallest change worth detecting, the accepted chance of a **false positive** (often 5 percent) and the **power**, the chance of detecting a real effect of that size (often 80 percent).

The share of reservers who do not travel is about 8 percent. A reminder that brought it to 6 percent would be worth having.

```python
from math import ceil, sqrt
from statistics import NormalDist

def per_group(p1, p2, alpha=0.05, power=0.8):
    z_alpha = NormalDist().inv_cdf(1 - alpha / 2)
    z_power = NormalDist().inv_cdf(power)
    p_bar = (p1 + p2) / 2
    spread = z_alpha * sqrt(2 * p_bar * (1 - p_bar)) + z_power * sqrt(p1 * (1 - p1) + p2 * (1 - p2))
    return ceil((spread / (p1 - p2)) ** 2)

print("8% to 6%:", per_group(0.08, 0.06))
print("8% to 7%:", per_group(0.08, 0.07))
```

```text
8% to 6%: 2554
8% to 7%: 10890
```

Halving the size of the change to be detected roughly quadruples the observations needed. About 2,550 reservations per group, some 5,100 in total, can be gathered in around two weeks at 360 reservations a day, the volume once every departure takes them. A change of one point would take about four times as long. A handy approximation, given by Evan Miller among others, is that each group needs about 16 times the variance divided by the square of the difference; it lands close to the figure above.

## Reading the result

The test runs for its planned two weeks. The control group contains 2,600 reservations, of which 211 did not travel (8.1 percent). The reminder group contains 2,590, of which 163 did not travel (6.3 percent). The difference is 1.8 points, with a 95 percent **confidence interval** from about 0.4 to 3.2 points.

The interval does not include zero, so chance alone is an unlikely explanation. It also shows that the true effect could be small, about half a point, or rather large. Statistical significance is not the same as importance. Ask what the change is worth: at 360 reservations a day, 1.8 points is about six or seven more seats used or released each day, against the cost of sending messages. It is worth keeping, and worth noting that the estimate is uncertain.

Report the change both ways. A fall of 1.8 points from 8.1 percent is a relative reduction of about 22 percent, which sounds larger than 1.8 points and, on its own, can mislead. Analyse people in the group they were assigned to, even if a message failed to arrive. Dropping the failures would compare only those who received the message with everyone else, and those people may differ in ways that have nothing to do with the reminder.

## The temptation to stop early

It is tempting to look at the numbers each day and stop as soon as they look convincing. Doing so raises the chance of a false alarm far above the stated 5 percent, because chance gets many opportunities to produce a striking difference. The simulation below runs 1,000 experiments in which the change does nothing, and counts how often each habit reports an effect.

```python
import random
from math import sqrt

random.seed(7)
TRUE_RATE = 0.08          # both groups: the change does nothing
LOOKS, STEP = 10, 250     # look after every 250 bookings per group

def significant(a, b, n):
    p = (a + b) / (2 * n)
    se = sqrt(2 * p * (1 - p) / n)
    return abs(a - b) / n > 1.96 * se

def one_test():
    a = b = 0
    any_look = False
    for look in range(1, LOOKS + 1):
        a += sum(random.random() < TRUE_RATE for _ in range(STEP))
        b += sum(random.random() < TRUE_RATE for _ in range(STEP))
        any_look = any_look or significant(a, b, look * STEP)
    return any_look, significant(a, b, LOOKS * STEP)

results = [one_test() for _ in range(1000)]
print("Stop at the first 'significant' look:", sum(early for early, _ in results))
print("Look once, at the planned end:       ", sum(final for _, final in results))
```

```text
Stop at the first 'significant' look: 194
Look once, at the planned end:        48
```

Looking once gives false alarms about 5 percent of the time, as promised. Stopping at the first significant look gives them about four times as often. The simple cure is to fix the sample size before starting and to judge the result then. Where early stopping is necessary, for example to halt a harmful change, use methods designed for repeated looks and say so.

## Other traps

Testing many things at once multiplies chances of a false find: with twenty metrics, one or so will appear to move by chance. Name the primary metric in advance. New features sometimes get extra use because they are new, so give an experiment long enough for the novelty to fade and to cover full weeks, since Fridays differ from Tuesdays. Check that the groups are the size the design intended; a lopsided split often signals a fault in assignment or recording. And remember that an average can hide groups for whom a change is worse, such as passengers with old handsets who receive reminders late.

## Looking at groups within the result

After the planned comparison it is reasonable to look at a few groups named in advance, such as Friday against other days or people with basic against smartphone handsets. Treat what you find as a clue to test next, not as a conclusion. Each extra group is another chance for a difference to appear by accident, and small groups give wide intervals. If a reminder seemed to help on Fridays and not midweek, say so, and plan a test with enough Friday and midweek reservations to find out.

## Writing up the result

A short account protects the lesson from memory. It says what was tested, on whom and for how long, what was found with its uncertainty, what was decided and what remains unknown.

> [!EXAMPLE] Readout of the reminder test
> "For two weeks, 5,190 paid reservations were split at random. Without a reminder 8.1 percent did not travel; with one, 6.3 percent. The fall of 1.8 points (95 percent interval 0.4 to 3.2) is about six or seven seats a day. Complaints did not change. We will keep the reminder, review the message cost in a month and not assume the same effect for longer journeys."

The last sentence matters as much as the figures, since it warns the next reader where the finding stops.

## When not to run an experiment

Experiments need enough observations. A service with forty reservations a week will not detect a two-point change for years, and the team should instead watch a few users closely. Some changes should not be tested at all: withholding a safety warning from half of passengers to see what happens would be wrong. Some are obvious fixes that need no test, such as a broken link. And some are strategic choices, such as entering a new city, that cannot be split into random halves.

## Learning without an experiment

When random assignment is not possible, evidence can still be strengthened. Compare two places that are alike in other ways, such as introducing reminders at the Douala agency two weeks before Yaoundé and watching the difference between them. Use the order of a staged rollout in the same way, treating departures not yet covered as a rough comparison. Look at several weeks before the change as well as after it, so that a swing that was already under way is not credited to the change. Ask people why they behaved as they did.

None of these removes the risk that something else changed at the same time, so state the confidence honestly: "no-shows fell after reminders began, at both agencies, though the school holiday started the same week." A reader can then weigh it. Do not call a comparison of this kind an experiment, because the word promises a protection that random assignment gives and these methods do not.

## Learning and deciding

A result is the start of a decision. Keep the change, alter it or remove it, and write down which and why. A record of past experiments, including those that showed no effect, keeps the team from repeating them and reminds it how often confident predictions fail. Share results that disappoint as promptly as those that please, so that the team learns to expect honest reports rather than good news. Add a conversation with a few users to learn why the numbers moved, because an experiment says that something happened and seldom why.

> [!CASE] The headline Bing nearly ignored
> In 2012 an employee of Microsoft's Bing search engine suggested a change to the way advertisement headlines were shown: lengthen the title line by joining it with text from the first line below. It was judged a low priority and waited for months. When an engineer finally ran a small controlled experiment, the change produced such an unusual rise in revenue that an alert flagged it as suspicious. The team checked, and the gain was real: revenue rose by about 12 percent, worth more than 100 million dollars a year, without evident harm to measures of users' experience. Writing about such cases, Ron Kohavi and Stefan Thomke argue that people are poor at guessing which ideas will pay, and that cheap controlled experiments are how a company finds out.

## Exercises

1. Write a hypothesis, unit, primary metric and two guardrails for testing a new wording of a payment reminder.
2. Use the function above to find the sample size needed to detect a change from 20 percent to 25 percent, and from 20 percent to 21 percent.
3. Change the number of looks in the simulation to 2 and to 20 and report how the false alarm count changes.
4. A test shows a 0.3 point gain with an interval from minus 0.2 to 0.8. Write the message you would send to a director.
5. Name a change in your own work that should not be tested with an experiment, and explain how you would learn about it instead.

## Summary

A controlled experiment separates the effect of a change from everything else by assigning units at random. It needs a hypothesis, a unit, a primary metric, guardrails and a planned sample size, which grows quickly as the effect sought gets smaller. Results should be read with their uncertainty and practical value, and judged at the planned time, since repeated peeking inflates false alarms. Some questions cannot or should not be answered by experiment. The Bing headline shows how poorly intuition can rank ideas, and why careful testing repays its cost.
