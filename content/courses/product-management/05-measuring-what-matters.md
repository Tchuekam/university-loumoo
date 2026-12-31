---
title: Measuring What Matters
summary: Choosing metrics that reflect value to customers, setting goals with guardrails and recognising how measures can be gamed.
practice: 150
objectives:
  - Separate leading from lagging measures and recognise vanity metrics.
  - Choose a central metric that reflects value to customers and the inputs that drive it.
  - Use goals, signals and metrics to measure the experience of a feature.
  - Add guardrails that stop a target from being met in harmful ways.
terms:
  - term: Metric
    definition: A quantity that is measured the same way each time, so that change can be seen.
  - term: Leading measure
    definition: A measure that moves early and suggests what a later result is likely to be.
  - term: Lagging measure
    definition: A measure of a result that has already happened, such as revenue for last month.
  - term: Vanity metric
    definition: A number that rises easily and looks good but does not tell the team what to do or whether value was created.
  - term: North Star metric
    definition: One central measure of the value customers get, which the team expects to lead long-term results.
  - term: Guardrail metric
    definition: A measure that must not worsen while the team tries to improve its main measure.
  - term: OKR
    definition: Objectives and key results, a way of stating a goal with a few measurable results that show whether it has been reached.
  - term: Instrumentation
    definition: The recording of events in a product so that behaviour can be measured.
sources:
  - amplitude-nsm
  - heart
  - rework-okr
  - cfpb-wells
quiz:
  - q: Which is the best example of a vanity metric for a booking service?
    options:
      - Share of started reservations that are paid
      - Number of people who have ever registered, however long ago
      - Share of bookers who travel on their reserved coach
      - Number of double-sold seats
    answer: 1
    why: A running total only rises, and says nothing about whether anyone gets value now.
  - q: What is the role of a guardrail metric?
    options:
      - To detect harm done while pursuing the main measure
      - To measure how fast the team works
      - To record only financial results
      - To replace the main goal
    answer: 0
    why: It marks a limit that progress must not cross, such as double-sold seats or rising complaints.
  - q: In the goals, signals and metrics process, what is a signal?
    options:
      - A behaviour or attitude that would indicate the goal is being met
      - The name of a department
      - A marketing message
      - The date of a release
    answer: 0
    why: Signals connect an abstract goal to something observable, which a metric then counts.
  - q: What went wrong in the Wells Fargo sales scandal described in this chapter?
    options:
      - Aggressive sales goals and incentives were met partly by opening accounts customers had not agreed to
      - The bank measured nothing
      - Employees were given no targets
      - Customers asked for too many accounts
    answer: 0
    why: The measured count of products rose while customers were harmed, because the measure became the target.
  - q: A team doubles the number of reservations by letting anyone reserve without paying. Half do not come, and coaches leave with empty seats. Which lesson applies?
    options:
      - Metrics should never be used
      - The reservation count alone was a poor measure of value and needs a guardrail or a better outcome measure
      - The team should stop offering reservations
      - Payment always reduces demand
    answer: 1
    why: A count of bookings can rise while the outcome the team wants, people travelling as planned, falls.
---

Two weeks after the first trial of reservations, Mme Etundi reports that "it is going very well". The director wants a number. The clerk at the second window says the queue is just as long. Each of them is measuring something, and none of them has agreed what. A product team needs to decide in advance what would count as good, or it will find a flattering number afterwards.

## Why measure

Measurement does three jobs. It shows whether a change had the effect intended. It shows where people struggle. And it lets people disagree about facts instead of about impressions. It does none of these if the numbers are chosen after the event, if nobody can say how they are calculated or if the team looks only at those that please it.

A good metric is defined so that two people would compute it the same way. "Booking success" is not enough. "The share of reservations that are started and are paid within ten minutes, excluding reservations for departures that are already full" can be computed, argued about and improved.

## Kinds of measure

A **lagging** measure reports a result after it has happened: revenue last month, passengers last quarter. It is true and slow. A **leading** measure moves earlier and suggests what will happen: the number of travellers who reserve again within two weeks. A team needs both, since it can act on leading measures and judge itself by lagging ones.

A **vanity metric** is one that looks good and guides nothing. Total registered users, total messages sent and total downloads only ever rise. They can be high while the product is failing. Ask of any number: if it doubled, what would we do differently? If the answer is nothing, it is decoration.

| Question | Better measure than a total |
|---|---|
| Is the service being used? | Travellers who reserved in the past 30 days |
| Do people come back? | Share of bookers who book again within 30 days |
| Does it work? | Share of started reservations paid within ten minutes |
| Does it create value? | Passengers travelling on the departure they reserved |

## A central metric and its inputs

Teams often choose a **North Star metric**: one measure of the value customers receive, which they expect to lead later revenue and loyalty. Writers on this method, including those at the analytics company Amplitude, stress that it is an outcome the team cannot push directly. It moves because smaller **input metrics** move, and those are what the team can work on.

For Sanaga the central measure might be the number of passengers each week who travel on the departure they chose in advance. It captures what the passenger values, certainty, and what the company values, a fare actually collected. Reservations started, the share paid, the share of reservers who turn up and the number who return all feed it.

```diagram
type: tree
title: A central measure and the inputs that move it
caption: The team works on the inputs; the measure at the top moves as a result.
root:
  label: Passengers travelling on the departure they chose in advance, per week
  children:
    - label: How many reserve
      detail: New and returning travellers who start a reservation.
    - label: How many complete
      detail: Share of started reservations paid in time.
    - label: How many show up
      detail: Share of paid reservations that travel.
    - label: How often they return
      detail: Share who reserve again within 30 days.
```

A single number cannot describe everything, and a team that mistakes it for the whole will neglect the rest. Its use is to keep attention on value, not to replace judgement.

## Measuring experience

Some qualities, such as ease and satisfaction, seem to resist counting. Researchers at Google, Kerry Rodden, Hilary Hutchinson and Xin Fu, proposed a framework called **HEART**, for Happiness, Engagement, Adoption, Retention and Task success, together with a process of moving from **goals** to **signals** to **metrics**. A goal states what the team wants; a signal is a behaviour or attitude that would show it is happening; a metric turns the signal into a number.

| Category | Goal for reservations | Signal | Metric |
|---|---|---|---|
| Happiness | Travellers feel confident | Answer to a short message after the trip | Share who rate certainty "good" or "very good" |
| Engagement | Reserving becomes normal | Repeat use | Reservations per active traveller per month |
| Adoption | New travellers try it | First reservation | First-time reservers per week |
| Retention | Those who try stay | Booking again | Share who reserve again within 30 days |
| Task success | People can finish | Payment completed | Share of started reservations paid within ten minutes |

No team needs to measure all five for every feature. The framework is a prompt to ask which kind of experience matters now, and to avoid measuring only what is easiest.

## Events and instrumentation

Behaviour can only be measured if it is recorded. **Instrumentation** means logging events such as "reservation started", "payment confirmed" and "passenger checked in", each with a time and a few properties. The list should be planned before release, since an event not recorded cannot be recovered later.

```json
{
  "event": "payment_confirmed",
  "time": "2027-02-05T11:42:07Z",
  "reservation": "SC-4821",
  "departure": "DLA-YDE-1700",
  "channel": "sms",
  "seconds_since_hold": 94
}
```

Record what is needed and no more. The example holds a reservation code, not a passenger's name or telephone number, because the measurement does not require them. Chapter 13 explains why this matters in law and in practice.

## Counting carefully

Most arguments about numbers are arguments about definitions. Before comparing two figures, check what was counted, out of what and over which period. "Eighty percent of reservations are paid" might mean of all requests, of holds that were created or of holds on departures that had seats. Each gives a different number. Write the numerator, the denominator and the time window next to every measure.

Averages can mislead. Suppose five passengers wait 5, 6, 7, 8 and 60 minutes at the counter. The average is 17 minutes, which describes nobody, while the median, the middle value, is 7. Report both, or show the spread, when a few extreme cases matter as much as the typical one.

Retention is clearer when people are grouped by when they started, called a **cohort**. A single figure for "travellers who reserve again" mixes people who joined yesterday with people who joined months ago.

| Week first reserved | Reserved that week | Reserved again within 30 days | Share |
|---|---|---|---|
| Week 1 | 40 | 22 | 55% |
| Week 3 | 120 | 54 | 45% |
| Week 5 | 210 | 84 | 40% |

The figures are invented, but the pattern is one to watch: as more people try the service, a smaller share come back. That could mean later users had a weaker need, or that the service became less reliable as volume grew. The table does not say which; it says where to look.

Finally, remember that numbers move with the calendar. Holidays, pay days, the start of term and heavy rain all change how many people travel. Compare like with like, such as this Friday with the last few Fridays, and be wary of credit claimed from a comparison between a quiet month and a busy one. Chapter 11 explains how experiments separate the effect of a change from the calendar.

## Mixing groups can reverse a conclusion

A comparison of totals can mislead when the groups behind them differ in size and kind. Suppose Sanaga compares how many reservers travel when they booked by telephone call and when they booked by message.

| Reservers who travelled | Booked by call | Booked by message |
|---|---|---|
| Friday peak departures | 180 of 200 (90%) | 92 of 100 (92%) |
| Midweek departures | 14 of 20 (70%) | 180 of 250 (72%) |
| All departures together | 194 of 220 (88%) | 272 of 350 (78%) |

Message bookings do better on Fridays and better midweek, yet worse overall. Most call bookings were for Friday departures, where people rarely miss the coach, while most message bookings were midweek, where they often do. The total mixes a difference in channel with a difference in day. This reversal is known as Simpson's paradox, and the remedy is to compare like with like: within each day, message bookings perform slightly better.

The habit to form is to break a measure down by the few groups that plausibly behave differently, such as day, departure or new and returning travellers, before acting on the total.

## Goals with key results

A common way to set goals is with **objectives and key results**, known as OKRs. The objective says in words what the team wants to achieve. A few key results say how anyone will know. Google's published guidance describes OKRs as a way to set ambitious goals and track progress, and notes that they are not a tool for judging individual employees. It suggests that for ambitious goals, landing around 60 to 70 percent of a key result can be a healthy sign, since a team that always reaches everything may be aiming too low. Many organisations separate these aspirations from commitments that must be met in full, and a team should say which kind each is.

A first attempt for Sanaga might read:

| | Statement |
|---|---|
| Objective | Frequent travellers can count on their seat on Fridays |
| Key result 1 | A third of seats on Friday afternoon departures are reserved and paid before the day of travel |
| Key result 2 | At least nine in ten paid reservers travel |
| Key result 3 | Median time from arrival to boarding for reservers is under ten minutes |
| Guardrail | No seat is ever sold twice |

The guardrail is not a target to aim at. It is a limit. So are others Brenda adds: the share of walk-in passengers turned away should not rise, and the time clerks spend per passenger should not increase. A change that improves the main measures while breaching a guardrail is not a success.

## When a measure becomes a target

Measures change behaviour, and not always as intended. The observation is often quoted in the anthropologist Marilyn Strathern's phrasing of Charles Goodhart's law: when a measure becomes a target, it ceases to be a good measure.

> [!CASE] Sales targets at Wells Fargo
> In September 2016 the United States Consumer Financial Protection Bureau fined Wells Fargo 100 million dollars, the largest penalty the bureau had imposed at that time, for opening deposit and credit card accounts without customers' consent. Staff had been given sales goals and financial incentives to sell more products to existing customers. The bank's own analysis, cited by the bureau, found that more than two million accounts may not have been authorised. Employees sometimes moved money from a customer's existing account to fund a new one, which could cause fees. The count of accounts was rising, as intended. The thing the count was supposed to stand for, customers who wanted and used those products, was not. Other authorities imposed further penalties at the same time.

A product team is unlikely to commit fraud, but smaller versions of the same effect are common. Support staff measured by the number of calls handled will end calls early. A team measured by reservations will make reserving free and tolerate empty seats. The protections are the same in each case: measure the outcome as well as the activity, set guardrails, watch how the numbers are produced and talk to the people affected.

## Using measures well

Review a small set of numbers at a fixed rhythm, with the same definitions each time. Look at distributions as well as averages, because an average waiting time of ten minutes can hide some people who waited an hour. Split results by group, such as by agency or by basic and smart telephones, since a change can help one group and harm another. And keep asking the passengers, since a number can tell you that something changed but not why.

## Exercises

1. Choose a service you use. Name one leading and one lagging measure of whether it is working.
2. Write a definition of "a returning customer" that two people would compute identically.
3. Build a goal, signal and metric for one quality, such as ease, of a feature you know.
4. For the measure "number of messages answered per hour" at a help desk, describe how it could be met in harmful ways and add two guardrails.
5. Write one objective with three key results for a club or small business, and mark which are commitments.

## Summary

Decide what counts as good before the results arrive, and define each measure so that it can be computed the same way twice. Leading measures guide action and lagging ones judge results; vanity metrics do neither. A central measure of customer value, fed by inputs the team can influence, keeps attention on outcomes, and frameworks such as HEART with goals, signals and metrics help measure experience. Goals with key results work better with guardrails, because any target can be met in ways that defeat its purpose, as the Wells Fargo accounts showed.
