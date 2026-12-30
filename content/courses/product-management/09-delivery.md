---
title: Delivering with Designers and Engineers
summary: Working in small increments with Scrum or Kanban, managing flow and quality and keeping technical debt and schedules honest.
practice: 150
objectives:
  - Explain the accountabilities, events and artifacts of Scrum and the practices of Kanban.
  - Use work in progress, throughput and cycle time to forecast and improve flow.
  - Write a definition of done and explain how it protects quality.
  - Recognise technical debt and trade scope against time without trading away quality.
terms:
  - term: Increment
    definition: A usable addition to the product produced by the team.
  - term: Product Backlog
    definition: An ordered list of what is needed to improve the product.
  - term: Definition of done
    definition: A shared statement of the quality an increment must meet before it counts as complete.
  - term: Work in progress
    definition: The number of items that have been started and not yet finished.
  - term: Throughput
    definition: The number of items finished in a unit of time.
  - term: Cycle time
    definition: The time from starting an item to finishing it.
  - term: Service level expectation
    definition: A forecast of how long an item will usually take to finish, with a probability, based on past cycle times.
  - term: Technical debt
    definition: The extra cost of changing software that results from shortcuts and accumulated disorder in the code.
sources:
  - scrum-guide
  - kanban-guide
  - fowler-debt
  - gao-694
  - gao-238
quiz:
  - q: In Scrum, who is accountable for maximising the value of the product and ordering the Product Backlog?
    options:
      - The Scrum Master
      - The Product Owner
      - The development manager
      - All stakeholders together
    answer: 1
    why: The Product Owner is one person accountable for value and for the ordering of the backlog.
  - q: A team has 12 items in progress and finishes 3 a week. About how long does an item take on average, if this is stable?
    options:
      - 1 week
      - 3 weeks
      - 4 weeks
      - 36 weeks
    answer: 2
    why: By Little's law, 12 items divided by 3 per week gives 4 weeks.
  - q: What is the main effect of limiting work in progress?
    options:
      - Items tend to finish sooner and problems surface earlier
      - More work starts each week
      - The team needs no priorities
      - Quality checks can be skipped
    answer: 0
    why: Fewer items in flight reduces waiting and forces blocked work to be dealt with.
  - q: A date is fixed and the work will not fit. Which response protects users best?
    options:
      - Skip testing to meet the date
      - Add features to impress on launch day
      - Hide the problem until the last week
      - Reduce the scope to what can be done well and say what moves later
    answer: 3
    why: Cutting scope keeps the quality of what ships; cutting quality moves cost to users.
  - q: What did the US Government Accountability Office report about end-to-end testing before HealthCare.gov was launched?
    options:
      - It was completed with no problems
      - It was unnecessary
      - It did not take place as required
      - It was done by the public
    answer: 2
    why: The follow-up report found that end-to-end testing did not occur before launch as required.
---

Ibrahim's engineers can now start. The next weeks will show whether the plan was realistic, and they will test a different set of skills: keeping work small, making progress visible, deciding what to cut when something takes longer than expected and resisting the pressure to call unfinished things finished.

## Why work in small pieces

Software estimates are uncertain, and uncertainty grows with size. A team that builds for six months before showing anything learns about its mistakes at the end, when they are most expensive. A team that delivers a small working slice every week or two learns continuously: whether the idea is right, whether the estimate is right and whether the parts fit together. Each slice should be usable end to end, even if thin. Reserving one seat on one departure, from message to clerk's list, is worth more than a finished database with no way to use it.

## Slicing the work

A slice should be thin and still run from one end to the other. Cutting the work by layer (first the database, then the messages, then the clerk screen) means nothing can be used or tested until the last layer is done. Cut instead along the person's path and add detail later.

| Slice | What works | What waits |
|---|---|---|
| 1 | One departure: a clerk enters a reservation and it appears on a shared list | Passengers cannot yet reserve themselves |
| 2 | A passenger reserves by message and the clerk confirms the payment by hand | Automatic payment confirmation |
| 3 | The payment provider confirms automatically and the code is sent | Release, expiry rules and reminders |
| 4 | Holds expire and seats can be released with a refund | Reminders and reporting |

Each slice teaches something: the first whether clerks can work with a shared list, the second whether passengers can follow the messages. Other useful cuts are by the happy path first and failures next, by one group of users before others and by the simplest version of a rule before its exceptions. Failure paths must not be left for "later" indefinitely. A slice that handles money but not late payments is a prototype and should not be called finished.

## Scrum in outline

**Scrum** is a widely used framework for this kind of work, described in the Scrum Guide by Ken Schwaber and Jeff Sutherland. A team works in **sprints** of one month or less. It has three accountabilities: a **Product Owner**, who is accountable for maximising the value of the product and for ordering the backlog; a **Scrum Master**, who helps the team use the framework well; and **Developers**, who create each increment.

| Element | Purpose | Commitment it serves |
|---|---|---|
| Product Backlog | Ordered list of what may improve the product | Product Goal |
| Sprint Backlog | The work chosen for this sprint and the plan for it | Sprint Goal |
| Increment | A usable addition to the product | Definition of Done |

The events are sprint planning, a short daily meeting of the developers, a review of the increment with stakeholders and a retrospective on how the team works. In many companies the product manager is also the product owner. The roles are not identical: product management covers understanding customers, strategy and results as well as the ordering of a backlog, and a team can follow every Scrum event while building the wrong thing.

## Kanban and flow

**Kanban** takes a different route. Instead of fixed periods, it manages a continuous flow of items across a board that shows their stages. The Kanban Guide asks teams to define their workflow, limit **work in progress** and improve the flow. A limit on work in progress means that a new item is started only when there is room, so the team finishes before it begins.

The effect follows from a relationship known as Little's law, which links three averages in a stable system:

$$
\text{cycle time} = \frac{\text{work in progress}}{\text{throughput}}
$$

Cycle time is measured per item, work in progress as a count of items and throughput as items finished per week. If the Sanaga team has nine items in progress and finishes three a week, the average item takes three weeks. Limiting work to four items, with the same throughput, brings the average down to about one and a third weeks. Nobody has worked faster. Fewer items are waiting on one another.

The guide also suggests watching the age of items still in progress, which warns of trouble before an item is finished, and publishing a **service level expectation** such as "85 percent of items finish within eight days", drawn from past cycle times. It lets the product manager forecast with a probability instead of a promise.

```diagram
type: flow
title: One item's journey across the board
caption: Limits on the middle columns stop new work being pulled in while earlier items are stuck.
steps:
  - label: Ready
    detail: Criteria agreed and questions answered.
  - label: Building
    detail: At most two items at a time.
  - label: Checking
    detail: At most two items; review and test.
  - label: Released
    detail: Meets the definition of done and is in use.
```

## Definition of done

Teams argue about whether something is finished because "finished" was never defined. A **definition of done** is a short, shared statement of the quality an item must meet before it counts. For Sanaga it might read: the acceptance criteria pass; the change has been reviewed by another developer; automated checks pass; the failure messages have been checked; events are recorded; and the clerk's instructions are updated. An item that does not meet it returns to the backlog, however close it seems.

The definition protects users and the future team. It also protects the product manager from a comforting illusion, where a plan shows eight items nearly done and none that anyone can use.

Revisit it at retrospectives. When the same kind of defect keeps reaching users, ask which line in the definition would have caught it, and add one. When a line never helps, remove it, so the list stays short enough to be followed.

## Forecasting honestly

Estimates of single items are unreliable, especially for unfamiliar work. Teams use several methods: rough relative sizes, comparison with similar past items and counting how many items are finished in a typical week. A useful answer to "when?" is a range with an assumption, such as "between four and six weeks, if the payment provider's test service behaves and nobody is pulled onto other work." A single date given to please is a promise made on someone else's behalf.

## Forecasting from throughput

If a team records how many items it finishes each week, it can forecast a batch of similar items without estimating each one. A method used for this, known as Monte Carlo simulation, repeatedly draws a past week at random until the remaining work is done, and looks at the spread of results. The program below does this for twenty items, using the last six weeks of the team's record.

```python
import random

random.seed(3)
PAST_WEEKS = [2, 3, 1, 4, 3, 2]   # items finished in each of the last six weeks
REMAINING = 20

def weeks_needed():
    done = weeks = 0
    while done < REMAINING:
        done += random.choice(PAST_WEEKS)
        weeks += 1
    return weeks

runs = sorted(weeks_needed() for _ in range(10_000))
for percent in (50, 85, 95):
    print(f"{percent} percent of runs finish within {runs[percent * 100 - 1]} weeks")
```

```text
50 percent of runs finish within 8 weeks
85 percent of runs finish within 9 weeks
95 percent of runs finish within 10 weeks
```

The simple average, 2.5 items a week, suggests eight weeks, and in half the runs the work is indeed done by then. A team that promises eight weeks, though, should expect to miss that date often. Saying "nine weeks, with good confidence" gives a better answer to someone planning around it. The method assumes that future weeks resemble past ones, that the items are of broadly similar size and that no one changes the team or the scope. When those assumptions fail, say so and forecast again.

## Technical debt

Martin Fowler describes **technical debt** as a metaphor, coined by Ward Cunningham, for the cruft that builds up in software: the extra effort needed to add features is the interest paid on it, and the team can keep paying that interest or pay off the principal by improving the code. Fowler also points out that some debt is taken on deliberately and sensibly, some carelessly, and that even good teams create some by learning, too late, how they should have built something.

Ibrahim proposes letting the clerk's screen read reservations from a shared spreadsheet for the first month, since it can be built in two days. The product manager's job is to make this a decision with eyes open: what will the interest be (slow lookups, risk of two edits at once), what will trigger repayment (more than one departure) and who has written that down. Debt in a part of the product nobody will touch again may be cheap to leave. Debt in the part that every change passes through becomes expensive fast.

A product manager should give engineers time to repay debt, and should ask them to explain it in terms of risk and speed rather than accept or refuse it as a mystery.

## Scope, time and quality

When work runs late, there are three things to adjust: the date, the scope or the quality. Extra people rarely help a late software project quickly. Cutting quality is the tempting choice, since it is invisible on the day and expensive afterwards. Cutting scope is usually right. Sanaga can launch Friday reservations without releasing by message and add it two weeks later. It cannot launch with a chance of selling the same seat twice.

> [!CASE] HealthCare.gov
> In October 2013 the United States opened HealthCare.gov, the website through which people could buy health insurance under a new law, on a date fixed by that law. Many users could not complete their applications. The Government Accountability Office later reported that the responsible agency had issued work orders when key technical requirements were still unknown and had not used effective planning and oversight, and that the money committed to the main system's contract had risen from 56 million to more than 209 million dollars between September 2011 and February 2014. A follow-up report found that end-to-end testing of the site and its supporting systems had not happened before launch as required, and that many defective components had been put into service. The date held. The quality did not.

The lesson for a small product is the same as for a large one. A fixed date means scope must be flexible, and the connected parts must be tested together well before the day.

## The product manager during delivery

The product manager's work does not pause while engineers build. It changes shape. Answer questions within hours and not days, since a developer waiting for a decision is a queue item going stale. Look at working software as it appears and not only at the end of the sprint. Keep talking to users, and bring what you learn back to the team while there is still room to act on it. Protect the team from a stream of new requests by collecting them and discussing them at a set time. And avoid changing priorities in the middle of an item unless the cost of carrying on is greater than the cost of switching, which is higher than it looks: the half-built item must be remembered, paused and picked up again.

## When the plan breaks

Sooner or later something goes wrong: the payment provider's test service is down for a week, or a developer is ill. Tell the people affected early, with what happened, what it does to the date or scope and what the team is doing. A status report that says "on track" for five weeks and "one week late" in the sixth costs more trust than an early warning. Ask the team, in a calm retrospective, what would have shown the problem sooner, and change one thing.

## Exercises

1. Write a definition of done for a small piece of software or a shared document your group produces.
2. A team has 15 items in progress and finishes five a week. Calculate the average cycle time, then the effect of a limit of six.
3. Sketch a board for a task you manage, with work in progress limits, and explain what happens when a column is full.
4. Describe one example of technical debt, or its equivalent in another kind of work, with its interest and its repayment.
5. A fixed launch date is three weeks away and the work needs five. Write the message you would send stakeholders.

## Summary

Delivery works best in thin, usable slices that show mistakes early. Scrum organises it in sprints with three accountabilities and commitments for each artifact; Kanban manages continuous flow with limits on work in progress, and Little's law explains why limits shorten cycle times. A definition of done settles what finished means. Technical debt is a real cost that can be taken on deliberately if recorded and repaid where it matters. When dates are fixed, flex the scope and not the quality, and test the connected parts together, as the troubled launch of HealthCare.gov showed.
