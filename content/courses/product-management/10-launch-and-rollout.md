---
title: Launching and Rolling Out
summary: Preparing people and systems for release, widening access in stages, watching for trouble and being ready to stop or reverse.
practice: 120
objectives:
  - Distinguish releasing software from launching a product and choose a level of launch.
  - Prepare support, training, messages and monitoring before release.
  - Plan a staged rollout with limits that pause or reverse it.
  - Run a blameless review after an incident and record what changes.
terms:
  - term: Release
    definition: Making new software available in the running system, whether or not users can yet see it.
  - term: Launch
    definition: The announced and supported introduction of a change to the people meant to use it.
  - term: Staged rollout
    definition: Giving a change to a small group first and widening access as evidence accumulates.
  - term: Feature flag
    definition: A switch in software that turns a behaviour on or off without releasing new code.
  - term: Rollback
    definition: Returning a system or service to its earlier working state.
  - term: Monitoring
    definition: Watching measurements of a live system so that problems are noticed quickly.
  - term: Incident review
    definition: A study of what happened during a failure, why and what will be changed, carried out without blaming individuals.
sources:
  - hodgson-toggles
  - crowdstrike-rca
  - msft-outage
  - gov-beta
quiz:
  - q: What is the difference between a release and a launch?
    options:
      - There is none
      - A release makes software available, while a launch introduces the change to users with support and messages
      - A release is always larger than a launch
      - A launch is done only by engineers
    answer: 1
    why: Code can be released switched off; the launch is the public introduction.
  - q: Why roll out to one departure first?
    options:
      - To make the launch look exclusive
      - To limit the harm of a fault and learn before many people depend on the change
      - Because software cannot serve two departures
      - To avoid ever measuring anything
    answer: 1
    why: A small first group keeps mistakes small and gives real evidence before widening.
  - q: What should be decided before a rollout begins?
    options:
      - Only the colour of the announcement
      - The date of the next product
      - Nothing, since problems cannot be predicted
      - The measurements and limits that would pause or reverse it, and who decides
    answer: 3
    why: Thresholds agreed in advance allow quick action without argument in the middle of a fault.
  - q: What did CrowdStrike commit to after its faulty update of July 2024?
    options:
      - Staged deployment of such content updates, with customer control over them
      - Stopping all updates permanently
      - Releasing all updates to every customer at once
      - Moving to a different operating system
    answer: 0
    why: The company said it would test in rings and give customers more control.
  - q: What is a good rule for temporary feature flags?
    options:
      - Keep them forever in case
      - Remove them once the feature is fully released
      - Use one flag for every feature
      - Never test with them off
    answer: 1
    why: Accumulating flags add complexity and risk, so temporary ones should be deleted.
---

Five weeks after the concierge trial, a first version of the software takes reservations on the team's own telephones. Nothing has been told to passengers or clerks, the agency has one printed sheet on the wall and nobody has decided what happens if payments stop arriving at 16:00 on a Friday. Most of what makes a release succeed happens before and after the code is finished.

## Release and launch

**Releasing** puts new software into the running system. **Launching** introduces the change to the people meant to use it, with support and explanation. Separating the two is useful. Engineers can release code that stays hidden until the company is ready, and the company can launch to some people before others.

Launches also come in sizes. A change to a message's wording needs none. A new way of paying needs training, notices and a way to complain.

| Level | Example | Preparation |
|---|---|---|
| Silent | A clearer error message | Test and release |
| Notice | A new column on the clerk's list | A short note to those affected |
| Guided | Reservations on one departure | Training, poster, support number, monitoring |
| Public | Reservations across both cities | Campaign, staffing, legal checks, contingency plans |

## Getting ready

Readiness is mostly about people. Clerks must know what a reservation code looks like, what to do when a passenger has paid but has no code and whom to telephone when the list will not load. A passenger needs one clear way to ask for help and a truthful statement of what the service does. Finance needs to know how payments will be checked against the list each evening.

| Area | Ready means |
|---|---|
| Support | One number, a named person on duty at Friday peaks and answers to the likely questions |
| Training | Each clerk has practised a reservation, a late payment and a release |
| Messages | Posters and texts state the departures covered, the price and how to release a seat |
| Money | A daily reconciliation between payments received and seats marked paid |
| Monitoring | Alerts for failed payments, delayed messages and any seat held twice |
| Fallback | A paper procedure that lets the agency keep selling if the system stops |

The fallback matters. A service that leaves passengers stranded when a telephone network fails is worse than no service.

## The words of a launch

People learn what a service does from a few sentences, so write them early and test them. A poster for the agency might read: "Friday traveller? Hold your seat on the 17:00 to Yaoundé from any telephone. Send your name and departure to the reservations number, pay by mobile money and receive your code. Release your seat up to three hours before and your fare is returned." It says who it is for, what it does, how to do it and the one rule that affects money.

Clerks and telephone staff need the same facts in a form they can use under pressure.

| Passenger asks | Staff answer |
|---|---|
| "I paid but I have no code." | Look up the telephone number on the list; if the payment is there, read the code aloud. If not, take the transaction reference and call the named person. |
| "I am running late." | The seat is held until the time on the message. After that it may go to someone waiting; check the next departure with seats. |
| "Can my brother travel instead?" | Yes, give his name before departure; the code stays the same. |
| "Is my seat guaranteed?" | A paid reservation is held if you arrive by the check-in time on your message. |

Every answer should be true in the software. An answer invented at the window becomes a promise the company may not keep, so staff should also know when to say "I will find out."

## Staged rollout

A **staged rollout** gives a change to a small group first and widens it as evidence accumulates. British public-sector practice builds this in: a service usually starts as a private beta with a limited group of users before it is opened to everyone. The first group should be large enough to show problems and small enough that a fault hurts few people.

```diagram
type: timeline
title: Sanaga's rollout plan
caption: Each step begins only if the previous one met its limits.
events:
  - time: Week 1
    label: Friday 17:00 from Douala
    detail: About 70 seats; a team member stands at the counter.
  - time: Week 3
    label: All Friday afternoon departures
    detail: Five departures, clerks running the process.
  - time: Week 6
    label: Every departure from Douala
    detail: Includes quiet midweek coaches.
  - time: Week 10
    label: Yaoundé agency
    detail: After staff training there.
```

## The first Friday

On the first day of a guided launch, decide who does what before it starts.

| Time | Who | What they do |
|---|---|---|
| Two days before | Brenda | Confirm the support number, print the clerks' sheet and test a payment end to end |
| Morning | Ibrahim | Check alerts fire and the fallback list prints |
| From 13:00 | A team member at the counter | Watch how clerks and passengers use the service and note problems without taking over |
| From 14:00 | Ibrahim | Watch payments and messages, ready to switch the flag off |
| 16:30 | Mme Etundi | Decide with Brenda whether unclaimed seats go to the queue |
| Evening | Paul | Match payments received with seats marked paid |
| Next morning | All | Twenty minutes: what happened, what to change before next Friday |

Watching is part of the work. A passenger who turns the telephone away from the screen, or a clerk who keeps a second list on paper "just in case", tells you something that no chart will.

## Feature flags

A **feature flag** is a switch in the software that turns a behaviour on or off without releasing new code. Pete Hodgson describes several kinds: release flags that hide unfinished work, experiment flags that split users for testing, operational flags that let staff switch off a costly part under load and permission flags that limit a feature to certain users. Their lifetimes differ, and temporary flags should be removed once the decision is made, because every extra switch is another combination that might not have been tested.

For Sanaga, one flag per departure lets the manager switch reservations off for the 17:00 alone if something goes wrong, without touching the rest.

## Reading the first funnel

After the first Friday, follow reservations from request to journey. The counts below are invented to show the method.

```diagram
type: funnel
title: The first Friday, one departure
caption: Each step loses some people; the team looks at why, not only at how many.
stages:
  - label: Requests received
    detail: 46
  - label: Seats held
    detail: 43
  - label: Paid
    detail: 37
  - label: Travelled
    detail: 34
```

Three requests never became holds: check whether the messages were garbled or the departure was already full. Six holds expired unpaid: ask whether ten minutes was too short or the payment request did not arrive. Three paid reservers did not travel: call them, respectfully, and learn whether they forgot, were delayed or changed plans. Each question points to a different fix, and a single figure of "34 journeys" would have hidden all of them. Compare these counts each week, and watch the step that loses the most people.

## Limits, monitoring and rollback

Decide before the rollout what would make the team pause, and who decides. Waiting to argue about it during a fault wastes the minutes that matter.

| Measurement | Limit | Action |
|---|---|---|
| Payments confirmed after being requested | Below 90 percent for 30 minutes | Pause new holds and check with the provider |
| Any seat held by two people | One case | Stop reservations for that departure and contact both |
| Confirmation message delay | More than five minutes | Tell passengers by telephone; investigate |
| Complaints at the counter | More than five in an hour | Manager decides whether to suspend |

A rollback should be practised. For software this often means switching off a flag; for a service it may mean clerks returning to paper with the current list printed. A rollback that nobody has tried is a hope.

Watch the measures that show what users experience and not only whether the server is running. A server can be healthy while messages are not arriving.

## Who does what in an incident

A failure goes better when a few roles are clear in advance, even if one person holds more than one in a small company. One person **coordinates**, deciding what to do and in what order. One **investigates** and fixes. One **communicates**, telling passengers, clerks and managers what is known and when they will hear more. Someone keeps a **timeline** of what was seen and done. Keeping these apart stops the person fixing the fault from being interrupted every two minutes to explain it.

Agree also on what counts as serious. A slow message is an inconvenience. A seat sold twice, or money taken without a reservation, is a failure that needs a person on the telephone at once. A short table of severity with the response expected for each, written when nothing is wrong, saves argument when something is.

## When things fail

Failures will happen. During one, state plainly what is affected, what people should do now and when you will next report. "Reservations are not working at the Douala agency since 15:40. Please buy at the counter. We will update at 16:15." Avoid guesses about causes and avoid promises that cannot be kept.

> [!CASE] The CrowdStrike update
> On 19 July 2024 a content update to CrowdStrike's security software for Windows caused computers around the world to crash. Microsoft estimated that about 8.5 million Windows devices were affected, under one percent of Windows machines, but many belonged to organisations running essential services. CrowdStrike's later analysis traced the fault to a new template that expected an input the sensor software did not supply, combined with a flaw in the tool meant to validate such content, which let it through. Among the company's remedies were more testing, staged deployment of this kind of update to groups of increasing size and more control for customers over when they receive it. A change that was not a new program, only new data for an existing one, was enough to cause the failure, so data and configuration changes need the same staged care as code.

## After the incident and after the launch

Hold a short **incident review** within a few days. Set out the timeline, what people saw, what made the fault possible and what will change, with an owner and a date for each change. Do it without blame. People who expect to be punished hide mistakes, and hidden mistakes happen again. Ask not who caused it but what let a reasonable action cause harm.

A week or two after launch, compare what happened with what was expected. Which assumptions held? What did clerks do that the design did not allow for? Which support questions were repeated? The answers feed the next round of discovery.

## Handing over to everyday running

A launch ends when the service no longer needs the team that built it to stand beside it. Before stepping back, write down who now owns each duty: the support number, the alerts, the evening reconciliation, the posters when fares change and the decision to switch a departure off. Put the answers, the fallback procedure and the known problems in a short guide that a new clerk can follow. Remove the release flags that are no longer needed, and keep the operational switch that lets an agency manager turn reservations off.

Then set a date, a month or two out, to ask whether the change did what it was meant to do. The measures from Chapter 5 are the test: whether more people travel on the departure they chose, whether fewer leave the queue and whether anything got worse.

## Exercises

1. Choose a change in a service you know and decide its launch level. List what each affected group needs before it starts.
2. Plan a three-step rollout for a school's new fee receipt, with the group at each step and the limit that would stop it.
3. Write two alerts for a payment service: what is measured, the limit and who acts.
4. Draft the message you would send passengers during a half-hour failure of the reservation system.
5. Write a blameless review of a small mistake you have seen, focusing on what allowed it.

## Summary

Release and launch are different, and both need preparation: support, training, messages, money checks, monitoring and a fallback. A staged rollout keeps faults small and provides real evidence before widening, and feature flags let a change be switched off without new code if temporary flags are later removed. Limits and decision-makers are agreed in advance, rollbacks practised and failures reported plainly. The CrowdStrike outage showed that a data update can do as much harm as new code. Reviews after incidents and launches, without blame, turn what happened into changes.
