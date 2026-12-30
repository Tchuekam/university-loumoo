---
title: Writing Requirements People Can Build From
summary: Turning a decision into a short brief, user stories and acceptance criteria that cover states, failures and qualities such as speed and accessibility.
practice: 160
objectives:
  - Write a one-page brief that states the problem, the outcome, the scope and the open questions.
  - Write user stories with testable acceptance criteria.
  - Identify states, edge cases and failure paths and say what should happen in each.
  - Specify non-functional requirements such as speed, reliability and accessibility.
terms:
  - term: Requirement
    definition: A statement of something a product must do or a quality it must have, written so that it can be checked.
  - term: User story
    definition: A short description of something a user wants to do and why, used as a prompt for conversation.
  - term: Acceptance criteria
    definition: The conditions that must be met for a piece of work to be accepted as complete.
  - term: Edge case
    definition: A situation at the boundary of normal use, such as a payment arriving after time has expired.
  - term: State
    definition: A condition an item can be in, from which only certain changes are allowed.
  - term: Non-functional requirement
    definition: A requirement about how well a product works, such as speed, security or reliability, rather than what it does.
  - term: Scope
    definition: What is included in a piece of work, and by implication what is not.
  - term: Interface specification
    definition: An agreement about what one system or team sends to another, including the format and units.
sources:
  - invest-agile
  - nasa-mco
  - wcag22
quiz:
  - q: Which acceptance criterion can be tested?
    options:
      - When payment is confirmed, the passenger receives a message with their seat code within 60 seconds in at least 95 of 100 attempts
      - The booking process should be fast and friendly
      - Passengers should love the experience
      - The system should work well on Fridays
    answer: 0
    why: It names a trigger, a result and a measurable threshold.
  - q: What does the letter N in INVEST stand for?
    options:
      - Numbered
      - Necessary
      - Negotiable
      - New
    answer: 2
    why: A story is an invitation to discuss, not a fixed contract.
  - q: A passenger pays after the ten-minute hold has expired and the seat was sold to someone else. What should the requirements say?
    options:
      - Nothing, since it will rarely happen
      - The passenger is responsible
      - The engineers will decide at the time
      - What happens to the money and the passenger, such as an automatic refund and an offer of another departure
    answer: 3
    why: Money is involved, so the outcome must be decided and tested in advance rather than improvised.
  - q: What did the investigation of the Mars Climate Orbiter identify as the root cause of its loss?
    options:
      - The antenna failed on launch
      - The spacecraft ran out of fuel
      - A ground software file supplied thruster data in English units where metric units were required
      - The mission had no interface document
    answer: 2
    why: The specification called for metric units, and the data did not follow it.
  - q: Which is a non-functional requirement?
    options:
      - A passenger can release a reservation
      - No seat is ever sold twice, even when two requests arrive at the same moment
      - A clerk can search by reservation code
      - The message names the departure time
    answer: 1
    why: It concerns how reliably the system behaves under conditions rather than a single action.
---

The team has decided to build reservations. Now somebody has to say exactly what that means, and the gaps in what people say tend to appear at the worst moment. What happens if the payment arrives late? Can a clerk override a hold? What if a passenger sends the same request twice? A requirement is the place where those decisions are made while they are cheap.

## What requirements are for

Requirements exist so that the people who build a thing, the people who test it and the people who use it share an understanding of it. They are not a substitute for conversation. A document thrown to engineers and followed to the letter will reproduce the author's blind spots. The better pattern is a short written account that the team discusses, challenges and improves.

A useful **product brief** fits on a page or two and answers a few questions.

| Part | Question it answers | Sanaga example |
|---|---|---|
| Problem | What is wrong and for whom? | Frequent travellers cannot know whether they will travel on Friday |
| Outcome | What should change? | More of them leave home knowing they have a seat |
| Users | Who is affected? | Passengers, clerks, agency manager, finance |
| Scope | What is included now? | Douala, Friday 17:00, message and telephone |
| Out of scope | What is deliberately left out? | Smartphone application, choosing a seat, Yaoundé |
| Measures | How will we know? | Reservers who travel; no seat sold twice |
| Constraints | What limits us? | Basic phones; payment provider rules; record-keeping duties |
| Open questions | What do we not yet know? | Refunds for late payments |

The out-of-scope line is one of the most valuable, because it prevents assumptions that each reader would fill differently.

## User stories

A **user story** is a short statement of something a user wants to do: as a *kind of user*, I want *something*, so that *a benefit*. For example, as a traveller with a basic telephone, I want to reserve a seat and pay by mobile money, so that I can arrive twenty minutes before departure and still travel.

The form keeps attention on the person and the reason. Bill Wake's **INVEST** checklist, widely quoted by agile teams, describes a good story as independent, negotiable, valuable, estimable, small and testable. A story that fails "valuable" may be an engineering task dressed up as a user need. A story that fails "small" should be split, ideally into slices that each deliver something a user can notice, rather than into layers such as "database" and "screen", which deliver nothing alone.

## Acceptance criteria

A story is a promise of a conversation. **Acceptance criteria** record what that conversation settled. A common form is *given* a starting situation, *when* something happens, *then* a result follows.

| Given | When | Then |
|---|---|---|
| A seat is available on the 17:00 | A traveller asks to reserve | The seat is held for ten minutes and a payment request is sent |
| A hold is active | Payment is confirmed | The seat is marked paid and a code is sent |
| A hold is active | Ten minutes pass with no confirmation | The hold ends and the seat becomes available |
| The coach is full | A traveller asks to reserve | The message says it is full and offers the next departure with seats |
| A paid reservation exists | The traveller releases it at least three hours before departure | The seat becomes available and the refund rule applies |

Each row can be turned into a test. A criterion that cannot be tested ("the flow should be intuitive") is a wish and needs a measurable version, such as "four of five test participants complete a reservation without help".

## States and edge cases

Many defects arise because nobody decided what should happen between states. Drawing the states a reservation can pass through makes the decisions visible.

```diagram
type: flow
title: The life of a reservation
caption: Each arrow is a decision; the paths that leave the main line, such as expiry and release, need rules of their own.
steps:
  - label: Requested
    detail: A traveller names a departure.
  - label: Held
    detail: The seat is kept for ten minutes. If payment fails or time runs out, the hold expires.
  - label: Paid
    detail: Money is confirmed. The traveller may still release the seat.
  - label: Checked in
    detail: The clerk matches the code at the door.
  - label: Travelled
    detail: The journey is complete.
```

A simple program can make the rule precise, and shows what a question looks like when the rule is missing.

```python
ALLOWED = {
    "requested": {"held", "rejected"},
    "held": {"paid", "expired"},
    "paid": {"checked_in", "released", "no_show"},
    "checked_in": {"travelled"},
}

def move(reservation, new_state):
    current = reservation["state"]
    if new_state not in ALLOWED.get(current, set()):
        raise ValueError(f"cannot go from {current} to {new_state}")
    reservation["state"] = new_state

booking = {"code": "SC-4821", "state": "requested"}
move(booking, "held")
move(booking, "expired")
print(booking["state"])
move(booking, "paid")
```

```text
expired
ValueError: cannot go from expired to paid
```

The last line is a real situation: the passenger's money arrives after the hold has ended. The program refuses the change, correctly, but the product still has to decide what to do with the money and the person. Options include refunding it automatically, offering the next departure with a free seat or asking a clerk to resolve it. Any of these is acceptable if chosen deliberately. None of them is acceptable if discovered at the counter on a Friday.

Other **edge cases** worth a decision: the same request sent twice, a message that arrives hours late, two passengers asking for the last seat at once, a departure cancelled after seats are paid and a passenger who changes their telephone number.

> [!KEY] Design the unhappy paths
> Success is one path; failure has many. For each step, decide what the person sees when something goes wrong, in plain words, with what has happened to their money and what they should do next. "Payment not received. No money has been taken. Reply 1 to try again" is a requirement. "Show an error" is not.

## Values at the edges

Rules with a time or a number in them go wrong at the boundary. It pays to write the exact cases before anyone builds.

| Case | Expected behaviour |
|---|---|
| Payment made at 9 minutes 59 seconds, confirmation arrives at 10 minutes 5 seconds | Count the time the provider records for the payment, so the seat is paid |
| Payment made at 10 minutes exactly | The hold has ended: refund and offer the next departure with seats |
| Release at 14:00 for the 17:00 departure | Allowed, since the rule is at least three hours |
| Release at 14:01 for the 17:00 departure | Refused, with the reason and the options |
| Two requests for the last seat in the same second | One receives the seat, the other is told the coach is full |
| Payment of 4,000 francs for a 5,000 franc fare | No seat; the money is returned and the reason given |

Each row is a test. The first is the kind of question that only appears in real use, because a delayed confirmation is rare in a demonstration and common on a busy Friday. Time zones deserve a line too: state the zone in which departures and limits are expressed, so that a server set to another one does not move the cut-off.

## Non-functional requirements

Some requirements concern how well a thing works. They are easy to forget until the day they matter.

| Quality | Example requirement |
|---|---|
| Performance | A confirmation is sent within 60 seconds of payment in 95 of 100 cases |
| Reliability | No seat is ever sold twice, even when two requests arrive together |
| Availability | The service works from 05:00 to 20:00 with at most a few minutes' interruption a week |
| Privacy | Records keep only the details needed and are deleted after a stated period |
| Accessibility | The service works on any telephone, without pictures or a data connection |
| Operability | A clerk can see and correct any reservation, and every correction is recorded |

Accessibility belongs in the requirements and not in a later round of polish. The Web Content Accessibility Guidelines, published by the World Wide Web Consortium, set testable criteria for web pages, including that text has sufficient contrast, that targets are not too small to touch and that signing in does not depend on remembering or retyping a code where an accessible alternative is possible. A message-based service is not a web page, but the underlying questions apply: can someone with poor eyesight, low literacy or an old handset complete it?

## Specifying what crosses a boundary

Where two systems or teams exchange data, the agreement must say exactly what is sent: the fields, their formats, their units and what happens when something is missing. The loss of a spacecraft is the standard illustration.

> [!CASE] The Mars Climate Orbiter
> In September 1999 NASA lost the Mars Climate Orbiter as the spacecraft arrived at Mars. The mishap investigation board's first report found that the root cause was a failure to use metric units in a piece of ground software used to model the spacecraft's path: one team's file supplied thruster data in English units, while the interface specification required metric units, and the navigators assumed metric. The software was not verified against the specification, and the board found no complete end-to-end testing. The requirement existed and had been written down. Nobody checked that what arrived matched what was agreed.

A product team is not navigating spacecraft, but the same gap appears between a payment provider and a booking system, or between a booking system and a clerk's list: an amount in a different currency unit, a time in another time zone, a telephone number with or without a country code. Write the agreement down, and test it with real data.

## Words people see

Much of a message-based product is its words, so they belong in the requirements. Write each message with the person's situation in mind: standing in a queue, holding a small screen, perhaps with limited French or English. Say what happened, what it means for them and what to do next, in that order.

| Situation | Weak message | Better message |
|---|---|---|
| Hold created | "Transaction pending." | "Seat held on Friday 17:00 until 15:42. Pay 5,000 F to keep it." |
| Payment failed | "Error 402." | "Payment not received. No money taken. Reply 1 to try again." |
| Coach full | "Unavailable." | "The 17:00 is full. The 15:00 has 12 seats. Reply 1 to hold one." |

Designers and clerks should both check the wording. Clerks know the questions passengers ask at the window, and a message that answers them in advance saves a queue.

## Records and reconciliation

Where money moves, requirements should say how it is checked. Every payment received should match a paid reservation, and every paid reservation should match a payment. Differences will occur: a confirmation arrives late, a number is mistyped, a refund fails. Decide who looks at the differences, how often and what they may do. A log of who changed what, and when, protects passengers and staff alike when something is disputed.

## When requirements change

New information should change requirements. A concierge week reveals that passengers often reserve for someone else, so the name on the ticket may differ from the number that pays. Update the stories and criteria, note the date and the reason and tell the people affected. The risk is not change but silent change, where engineers, testers and clerks each hold a different version of the rule.

## Reviewing together

Before building, the trio reads the stories and criteria together, with a tester if there is one, and tries to break them. The designer asks what the person sees, the engineer what happens if a step fails and the product manager whether the rule serves the outcome. Questions that cannot be answered go back into the brief as open questions with an owner and a date.

Requirements then keep changing, and that is expected. When a test or a user shows that a rule is wrong, change the rule and record why. A brief that no longer describes the product is worse than none.

## Exercises

1. Write a one-page brief for a way to renew a library book by message, including what is out of scope.
2. Write three user stories for it and check each against INVEST.
3. Write acceptance criteria in given, when and then form for renewal, including one refusal.
4. Draw the states of a food order and list two transitions that should be impossible.
5. List five non-functional requirements for a school fee payment service and say how you would check each.

## Summary

Requirements are written so that builders, testers and users share an understanding, and they work best as a short brief that the team discusses. User stories keep attention on a person and a reason, and acceptance criteria turn the agreement into tests. States and edge cases, especially where money is involved, need decisions in advance, and every failure path needs a plain message. Qualities such as speed, reliability, privacy and accessibility are requirements too, and whatever crosses between systems needs an exact agreement that is actually verified, as the loss of the Mars Climate Orbiter showed.
