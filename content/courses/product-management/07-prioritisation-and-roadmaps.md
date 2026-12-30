---
title: Prioritisation and Roadmaps
summary: Comparing ideas with reach, impact, confidence and effort, delight and necessity and the cost of delay, then showing the plan without pretending to certainty.
practice: 150
objectives:
  - Score ideas with RICE and explain what the score leaves out.
  - Classify features as basic, performance or delighting with the Kano model.
  - Use the cost of delay to reason about order, including dependencies.
  - Build an outcome-based roadmap and separate commitments from forecasts.
terms:
  - term: Prioritisation
    definition: Deciding the order in which work will be done, which includes deciding what will not be done.
  - term: RICE
    definition: A scoring method that multiplies reach, impact and confidence and divides by effort.
  - term: Kano model
    definition: A way of classifying features by how their presence or absence affects satisfaction.
  - term: Cost of delay
    definition: What is lost, in money or other value, for each period that something is not yet available.
  - term: Dependency
    definition: A piece of work that must be done before another can be done or can work.
  - term: Roadmap
    definition: A statement of where the product is heading and the current thinking about the work, usually by time horizon.
  - term: Commitment
    definition: A promise about a result or date that others may rely on.
  - term: Forecast
    definition: A current estimate that is expected to change as knowledge improves.
sources:
  - intercom-rice
  - kano-wiki
  - netflix-recs
quiz:
  - q: In RICE, what does a lower confidence score do to an idea's result?
    options:
      - It raises it, because risk is exciting
      - It doubles the effort
      - It has no effect
      - It lowers it, reflecting uncertainty about the estimates
    answer: 3
    why: Confidence multiplies the score, so weak evidence reduces it.
  - q: A feature scores highest on RICE but cannot work until a lower-scoring one exists. What should the team do?
    options:
      - Sequence the prerequisite first, since a score does not capture dependencies
      - Drop both features
      - Build the high scorer first anyway
      - Add more reach to the prerequisite until it wins
    answer: 0
    why: Scoring compares ideas in isolation; order must also respect what each needs.
  - q: In the Kano model, what is a must-be quality?
    options:
      - One that delights when present and is not missed when absent
      - One that nobody notices
      - One whose absence causes dissatisfaction, while its presence adds little
      - One that improves satisfaction steadily as it gets better
    answer: 2
    why: Basic expectations are taken for granted and noticed mainly when they fail.
  - q: Item A loses 600,000 francs each month it is delayed and takes three months. Item B loses 300,000 francs each month and takes one month. Which has the higher cost of delay divided by duration?
    options:
      - Item A, at 600,000
      - Item B, at 300,000 against 200,000 for A
      - Item A, because it is larger
      - They are equal
    answer: 1
    why: A gives 600,000 divided by 3, or 200,000; B gives 300,000, so B comes first.
  - q: Which entry belongs on an outcome-based roadmap?
    options:
      - Add a blue button to the home screen
      - Hold four meetings
      - Rewrite the database
      - Reduce the share of paid reservers who do not travel
    answer: 3
    why: It names the change sought, leaving the team free to choose how to achieve it.
---

The list of ideas grows faster than the team's ability to build them. After the concierge trial it includes the shared seat register, reservation by message with mobile money, departure reminders, a loyalty scheme, a smartphone application and parcel tracking. Each has a supporter. Prioritisation is the part of the job where the product manager's judgement is most exposed, and where a method helps most, provided nobody mistakes the method for the judgement.

## Scoring with RICE

Sean McBride described the **RICE** method while at the software company Intercom. It asks four questions about each idea. **Reach**: how many people or events will it affect in a period? **Impact**: how much will it move the goal for each one, on a fixed scale from 0.25 for minimal to 3 for massive? **Confidence**: how sure are we of these estimates, usually 100, 80 or 50 percent? **Effort**: how many person-months of work? The score is reach times impact times confidence, divided by effort.

```python
ideas = {
    "SMS reservation with mobile money": (20_000, 2, 0.8, 6),
    "Shared seat register for clerks": (108_000, 0.5, 0.8, 4),
    "Departure reminder messages": (20_000, 0.5, 0.8, 0.5),
    "Loyalty points": (10_000, 1, 0.5, 5),
    "Smartphone application": (12_000, 1, 0.5, 12),
    "Parcel tracking": (3_000, 1, 0.5, 6),
}

def rice(reach, impact, confidence, effort):
    return reach * impact * confidence / effort

for name, values in sorted(ideas.items(), key=lambda item: rice(*item[1]), reverse=True):
    print(f"{rice(*values):>7,.0f}  {name}")
```

```text
 16,000  Departure reminder messages
 10,800  Shared seat register for clerks
  5,333  SMS reservation with mobile money
  1,000  Loyalty points
    500  Smartphone application
    250  Parcel tracking
```

The reach figures are passenger journeys per quarter. About 1,200 passengers travel each day, or roughly 108,000 in a quarter, which is the reach of a register that affects every seat sold. Reservations reach the share who book ahead, assumed here to be about 20,000.

The table is a starting point for discussion. Reminders score highest because they are tiny, yet they cannot exist before reservations. The register scores second and is a prerequisite for reservations to work at all. The order that makes sense is therefore register, reservations and then reminders, which no single score produces. Scores also inherit every guess behind them. Change the impact of reservations from 2 to 3 and their score rises to 8,000, still below the register's. A team should check how sensitive a ranking is before trusting it, and should notice when two ideas are too close to separate.

## Basic, performance and delight

The **Kano model**, introduced in 1984 by Noriaki Kano and colleagues, sorts features by how they affect satisfaction. A **must-be** quality is expected: its absence angers, its presence earns little credit. A **one-dimensional** or performance quality satisfies more the better it is done. An **attractive** quality delights when present and is not missed when absent. Some features are **indifferent** and a few are **reverse**, meaning some people prefer not to have them.

| Feature for a reserving passenger | Likely class | What it means for priority |
|---|---|---|
| The reserved seat is actually available on arrival | Must-be | Failure here cancels everything else |
| Reservation takes little time | One-dimensional | Improve steadily |
| Choosing a window seat | Attractive | Worth adding once the basics hold |
| A points balance | Indifferent for many | Low priority until shown otherwise |
| Forced creation of an account before reserving | Reverse | Avoid |

The classes are usually assigned with paired questions, asking how someone would feel if a feature were present and how they would feel if it were absent. A second, practical point is that categories drift: what delights this year, such as an arrival message, is expected the next.

## The cost of delay

Some work loses value by waiting. A reminder that arrives after the holiday season has passed is worth less than one that arrives before it. The **cost of delay** asks what is lost for each month something is not available, in money or in another unit a team can compare. Dividing it by the duration of the work favours items that are valuable and quick, a method sometimes called CD3.

| Item | Cost of delay per month | Duration | Cost of delay divided by duration |
|---|---|---|---|
| Reminder messages | 150,000 francs | 0.25 months | 600,000 |
| Shared seat register | 900,000 francs | 2 months | 450,000 |
| Reservation by message | 1,200,000 francs | 3 months | 400,000 |

As with RICE, the figures are estimates to argue about, and dependencies still rule the order. The value of the exercise is that it brings time into the discussion, which a feature list omits.

## Dependencies, risk and capacity

Order is shaped by more than value. **Dependencies** force some work first. Risk argues for doing uncertain work early, when changing course is cheap. Capacity matters too: a team of three engineers cannot progress three large items at once without slowing all of them. Leave room for the unplanned. A team that fills every week with planned features will meet each defect, question and urgent request by breaking its plan.

## Fitting the work to the team

Scores say what is worth doing, and capacity says how much can be done. Three engineers offer about nine person-months in a quarter, and noticeably less after support, holidays and the unplanned. The register needs four person-months, the reservation service six and reminders half a month: ten and a half in all. They cannot all be finished in one quarter, however they are ordered.

Brenda does not squeeze the estimates to make them fit. She splits the work. The first slice gives the 17:00 Friday departure from Douala a simple shared list and a way to reserve it, which is enough to learn whether the flow holds up in real use. The rest of the register and reservation work follows for other departures, and reminders come after that. The plan says what will not be ready at the end of the quarter, so that nobody is surprised.

## A request in the middle of the quarter

Three weeks in, Paul asks for a daily report that matches payments received with seats marked paid. It is not on the list. Its effort is small, about half a person-month, and its reach is modest, but the cost of its absence is that money could go missing unnoticed. It is also a condition for trusting the reservations at all, so it belongs with the first slice. To make room, Brenda moves the reminder messages back by two weeks and tells the director what moved and why. A method cannot make this call for her. It can show what the choice displaces.

## Scoring without fooling yourself

Scores look objective and are easy to bend. The person who wants an idea built tends to estimate high reach and impact and low effort. A few habits help. Estimate separately before discussing, so that the first number spoken does not anchor the others. Ask engineers for effort and the people closest to users for reach. Write the source of each figure, and give confidence honestly: an estimate resting on one person's impression deserves 50 percent, not 80.

Beware the highest-paid person's opinion, which often arrives already decided. A score does not defeat it, but a table that shows the assumptions lets someone ask what evidence supports them. Equally, a team should notice when it is using a score to avoid a conversation that needs to happen, such as whether a goal is still right.

Weighted scoring, where ideas are rated against several criteria with different weights, has the same weaknesses with more arithmetic. Three or four criteria that the team understands are better than twelve that nobody can remember.

## Urgent work and the backlog

Not all work competes in the same queue. A defect that lets two passengers hold one seat goes to the front regardless of its RICE score, because the cost of leaving it is immediate and growing. It helps to name classes of work in advance: urgent failures, work with a fixed date, ordinary improvements and tidying that reduces future cost. Each class gets a share of the team's time, so that one does not quietly crowd out the others.

A long list of requests that will never be built costs attention every time it is read. Review it regularly, delete ideas that no longer serve the goal and tell those who proposed them why. A shorter list is easier to order and more honest about what the team will do.

## Looking again

An order is a decision made with what was known on the day, so it needs a date for another look. Monthly is often enough for a small team, with a review sooner when something material happens: a measure moves unexpectedly, a dependency slips, a rule changes or a test disproves an assumption. At each review, compare the estimates with what was learned. If work estimated at two weeks took five, the next estimates should carry that lesson. If a feature everyone predicted would be popular is barely used, the reach figures in the table were wrong, and so may be others. Changing the order because of evidence is the method working, not failing.

## Roadmaps

A **roadmap** tells people where the product is heading. A list of features with dates tends to be read as a set of promises and becomes wrong within weeks. A roadmap organised by horizon, with outcomes rather than features, is more honest.

```diagram
type: columns
title: The Sanaga booking roadmap
caption: Detail and certainty fall as the horizon moves out; the later column is not a promise.
columns:
  - title: Now
    items:
      - Frequent travellers know before leaving home whether the 17:00 Friday coach has a seat
      - Clerks at Douala see one shared list of seats
      - Measure how many reservers travel
  - title: Next
    items:
      - Payment requests sent to the passenger's own phone
      - Reduce the share of reservers who do not travel
      - All Friday departures from Douala
  - title: Later
    items:
      - Certainty for travellers starting in Yaoundé
      - A page for smartphone users, if demand is shown
      - Rewards, only if repeat travel is already strong
```

The "now" column is detailed and firm enough to build. "Next" names problems with candidate solutions. "Later" records directions that will change. Each entry states the outcome sought so that a team can choose the best solution when it gets there.

## Commitments, forecasts and dates

Some things do have dates. A new rule takes effect on a given day, or a festival arrives whether the product is ready or not. These are **commitments** and should be named as such, with the scope that can be reduced to meet them. Most dates on a roadmap are **forecasts**: the best current estimate, given what is known. Saying which is which spares a great deal of anger.

When the plan changes, say what changed, why and what it displaces. People accept a changed plan more readily when they can see the evidence that moved it. A silent change teaches them to distrust the roadmap, and to chase the team for private promises.

> [!CASE] The prize Netflix did not fully use
> In 2006 Netflix offered one million dollars to anyone who could improve the accuracy of its film rating predictions by 10 percent. The contest drew teams from around the world and was won in 2009. In a 2012 account, two of the company's engineers, Xavier Amatriain and Justin Basilico, explained that methods from an earlier stage of the contest had been put into service, but that the winning combination of methods had been evaluated and was not worth the engineering effort needed to run it in production. By then the business had also shifted from posting discs toward streaming, where what people are offered to watch now matters more than a predicted star rating. An impressive improvement on one measure did not justify its cost, and the measure itself was becoming less important. Prioritisation must ask what a gain is worth today.

## Saying no

Every priority is also a refusal. The loyalty scheme that the director mentions each month goes into the later column, with a note: reconsider when a third of Friday reservers travel again within a month. That is a more useful answer than a shrug, since it tells the director what evidence would change the order. Chapter 12 takes up these conversations.

## Exercises

1. Score five ideas from your own project with RICE. State your unit of reach and where your numbers came from.
2. Change one estimate by half and see whether the ranking changes. Explain what that tells you.
3. Classify five features of a mobile money service by the Kano model and justify each with a reason a customer might give.
4. For two pieces of work, estimate the cost of delay per week and the duration, and decide which goes first, noting any dependency.
5. Turn a list of dated features you have seen into a now, next and later roadmap of outcomes.

## Summary

Prioritisation decides what comes first and what waits. RICE makes reach, impact, confidence and effort explicit, but its scores are only as good as their guesses and ignore dependencies. The Kano model distinguishes what people expect, what they value in proportion and what delights them, and the cost of delay brings time into the comparison. A roadmap of outcomes by horizon avoids false precision, commitments should be named apart from forecasts and changes explained. Netflix's unused contest result is a reminder that a measurable improvement can still be the wrong use of effort.
