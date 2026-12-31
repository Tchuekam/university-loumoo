---
title: Framing Problems and Choosing Opportunities
summary: Turning research into clear problem statements, mapping opportunities to an outcome, estimating their size and choosing which to pursue.
practice: 130
objectives:
  - Write a problem statement that names who is affected, when, what gets in the way and what it costs.
  - Separate an opportunity from a solution and arrange both under an outcome.
  - Estimate the size of an opportunity and state how strong the evidence is.
  - Consider solutions that need no new software before choosing to build.
terms:
  - term: Problem statement
    definition: A short description of who has a problem, when it occurs, what stands in the way, what it costs and how this is known.
  - term: Opportunity
    definition: A need, pain or desire of customers that, if addressed, would help produce the outcome the team wants.
  - term: Solution
    definition: A particular way of addressing an opportunity.
  - term: Opportunity solution tree
    definition: A diagram with a desired outcome at the top, opportunities beneath it, solutions beneath those and tests of their assumptions at the bottom.
  - term: Assumption
    definition: Something that must be true for a solution to work but has not yet been checked.
  - term: Evidence strength
    definition: How much a piece of information should change a decision, depending on how it was obtained and how many cases support it.
  - term: Problem-solution fit
    definition: The point at which there is good evidence that a chosen solution addresses a problem people actually have.
sources:
  - torres-ost
  - hughes-lonie
  - gov-discovery
quiz:
  - q: Which is a problem statement rather than a solution in disguise?
    options:
      - Passengers need a booking application
      - The company should install a second counter
      - Weekly travellers cannot know before reaching the agency on Friday whether they will travel, and some lose the trip or half a day
      - We must add mobile money
    answer: 2
    why: It names who, when, the obstacle and the cost without prescribing how to fix it.
  - q: Why should several solutions be considered for one opportunity?
    options:
      - So that the team can build all of them
      - So that the director has more to approve
      - Engineers prefer to have a long list
      - Comparing alternatives guards against committing to the first idea, which is rarely the best one available
    answer: 3
    why: A single idea invites the team to look only for reasons it will work.
  - q: Which piece of evidence is strongest?
    options:
      - A manager's belief that passengers want to reserve
      - A survey in which most respondents say they would use reservations
      - A clerk's memory that many people complain
      - Sixty passengers paying a deposit to reserve a seat for Friday
    answer: 3
    why: Paying costs something, so it shows intention in a way that stated opinions do not.
  - q: What does the M-Pesa pilot illustrate?
    options:
      - Users may show, by what they actually do, a larger opportunity than the one a product was designed for
      - Products should never change once designed
      - Surveys are the best way to find new uses
      - Loan repayment can never be done by phone
    answer: 0
    why: People used the pilot service to send money to one another, which redirected the product.
  - q: Reservations will not create a single extra seat on a full Friday coach. What follows?
    options:
      - Reservations are useless and should be dropped
      - Reservations can address uncertainty and reveal demand, but the shortage of seats needs a separate answer
      - The company should stop selling on Fridays
      - The research must be wrong
    answer: 1
    why: Naming which opportunity a solution addresses prevents it from being credited with solving another.
---

After the second week Brenda has pages of notes, a month of counter sheets and a director who wants to know what the app will do. The temptation is to answer with a list of features. A better answer begins with the problem, stated precisely enough that someone could disagree with it.

## Writing a problem statement

A problem statement is a few sentences that say who has the problem, when it happens, what gets in the way, what it costs and how the team knows. A useful pattern is: *when* a particular person tries to do something in a particular circumstance, *something* prevents them, with a *consequence* that matters; we know this *because* of certain evidence.

Compare two drafts. The first reads: "Our passengers need a modern booking system." It contains a solution, "booking system", and a judgement, "modern", and nothing that could be checked. The second reads: "Frequent travellers heading to Yaoundé on Friday afternoons cannot know before reaching the Douala agency whether they will get a seat. Some leave for a shared car or a competitor, and others wait up to an hour. In interviews, 19 of 30 passengers had at some time arrived to find their intended coach full, and the counter sheets show Friday departures between 14:00 and 19:00 almost always selling out." The second is longer and far more useful. A reader can question whether these people are frequent travellers, whether the queue is the cause or whether one Friday is typical, and each question suggests something to find out.

| Weak statement | What is wrong with it | Stronger version |
|---|---|---|
| Users want an app | Names a solution; no person or moment | Commuters cannot confirm a seat before travelling to the agency |
| Booking is bad | Vague; nothing to observe | Passengers discover that a coach is full only after queuing |
| Sales are low on weekdays | Describes the company, not anyone's problem | Flexible travellers have no reason to choose a quiet Tuesday coach |

A problem statement can describe something the company feels, such as empty seats, but the product team should translate it into the experience of the people whose behaviour would have to change.

## Opportunities and solutions

Teresa Torres suggests arranging discovery work as an **opportunity solution tree**. At the top sits the outcome the team wants. Under it are **opportunities**: the needs, pains and desires that, if met, would move that outcome. Under each opportunity are candidate **solutions**, and under each solution the tests that would show whether it can work. The picture's purpose is to make hidden assumptions visible and to stop a team from leaping from an outcome to the first solution that occurs to someone.

An opportunity is written from the customer's side, often as something a person might say: "I cannot tell whether I will get a seat." A solution is something the company could do about it. "Send a confirmation by text message" is a solution. If a sentence could only be spoken by someone inside the company, it is probably not an opportunity.

```diagram
type: tree
title: An opportunity solution tree for Friday travel
caption: The outcome sits at the top, opportunities in the middle and candidate solutions below; nothing is chosen until the assumptions under the solutions have been tested.
root:
  label: More frequent travellers leave on the coach they planned
  children:
    - label: I cannot tell whether I will get a seat
      children:
        - Reserve by text message and pay by mobile money
        - Telephone reservations on a shared seat list
    - label: I lose half a day waiting
      children:
        - Sell Friday tickets from Monday at the counter
    - label: The coaches are simply full
      children:
        - Add a coach on Friday afternoons
        - Lower midweek fares to spread demand
```

The tree exposes something the director's request hid. Reservations do not create a single seat. If every Friday coach is already full, a booking service changes who travels and when they find out, not how many travel. It may still be worth a great deal, because a passenger who learns on Wednesday that the 17:00 is full can take the 15:00 instead of losing the afternoon, and the record of requests tells the company how many more coaches it could fill. But the shortage of seats is a separate opportunity, with its own solutions, some of them operational.

## Solutions that are not software

A product manager in a software team is tempted to answer every opportunity with a screen. Many are better answered by a change of rule, price or process. A company might sell Friday tickets from the start of the week at the counter, hire a second clerk for Friday afternoons, or negotiate to run an extra coach. Each of these may cost less than building and keeping a system, and several can be tried in a week.

The question to ask is what the smallest change is that would move the outcome, not what the team can build. When a software solution is right, a simpler version often deserves to be tried first by hand, as Chapter 6 explains. The British government's discovery guidance likewise lets a team conclude that it should not go on to build.

## How big is it?

Choosing among opportunities requires some idea of their size. Precision is impossible and unnecessary; an estimate within a factor of two is usually enough to rank them. Three quantities help: how many people are affected, how often, and how much it matters when they are. A fourth, the value to the organisation, keeps the estimate connected to the business.

For the Friday problem, Brenda asks the clerks to tally, for four Fridays, everyone who leaves the queue or is told that the coach is full. They count 340 people, an average of 85 a day. If each would have paid a fare of 5,000 francs, that is 425,000 francs a day, or about 1.8 million francs over a month of four or five Fridays. The figure overstates what a product can recover, since some of those people would not have travelled anyway and no extra seats exist, but it shows that the problem is not small. The half-empty midweek coaches are a second quantity: about thirty spare seats on each of several departures, unsold week after week.

> [!EXAMPLE] A rough size in four lines
> People turned away on an average Friday: 85. Fridays in a month: about 4.3. Value of a fare: 5,000 francs. Upper bound of monthly revenue at stake: 85 × 4.3 × 5,000, roughly 1.8 million francs. State the assumptions beside the number, so that anyone can change one and see what happens.

## How strong is the evidence?

Not all evidence deserves the same weight. An opinion inside the company is the weakest. What customers say they would do is stronger but still cheap. What they have already done, as recorded or told as a specific story, is stronger again. What they commit now, by paying, signing up with effort or returning repeatedly, is the strongest a team can usually obtain before building.

```diagram
type: funnel
title: Kinds of evidence, from weakest to strongest
caption: Lower stages cost the customer more, so they say more about what the customer will really do.
stages:
  - label: Internal opinion
    detail: "Someone in the company believes passengers want this."
  - label: Stated intention
    detail: "A passenger says she would use it."
  - label: Past behaviour
    detail: "She describes leaving the queue last Friday."
  - label: Present commitment
    detail: "She pays a deposit to hold a seat."
```

Recording the strength of evidence beside each opportunity prevents a confident voice from carrying a decision. It also shows where research should go next: toward the assumption that is both important and weakly supported.

## Watching what people actually do

Sometimes users reveal an opportunity the team did not imagine, and the response should be to follow the evidence.

> [!CASE] M-Pesa's pilot
> In 2005 Vodafone and Safaricom began a pilot in Kenya, part funded by the British government, with a microfinance organisation, Faulu Kenya. The idea was that borrowers would receive loans and repay them by mobile telephone. According to the account later published by Nick Hughes and Susie Lonie, who led the work, people did not confine themselves to repayments. They used the service for other things, including sending money to relatives and buying airtime for others. The team took what users were doing seriously and redesigned the service around transferring money between people. M-Pesa was launched in Kenya in March 2007 and registered more than 20,000 customers in its first month. The product that succeeded answered a need that users had demonstrated, which was larger than the one the pilot had been designed for.

The lesson is not to abandon a goal whenever a new use appears. It is to notice behaviour that the design did not predict and ask what job it serves.

## Comparing opportunities side by side

Once several opportunities are on the table, a small comparison helps the trio argue about the same things. The point is not to produce a score but to make each judgement visible so that someone can dispute a particular cell. Brenda writes down what she knows about four candidates.

| Opportunity | Who is affected | Evidence | What a product could change |
|---|---|---|---|
| Travellers cannot know whether they will travel on Friday | Frequent and occasional travellers at peak | 19 of 30 interviews; counter tallies; full coaches | Whether people know before leaving home |
| Midweek coaches leave half empty | The company; flexible travellers | A month of seat sheets | Little, unless price or timetable changes |
| Carrying cash feels unsafe | Some travellers | Mentioned by a few, not asked about directly | Payment method |
| Parcels are lost or delayed | Senders, not travellers | Two complaints | A different product altogether |

Reading across the rows shows where the judgement is soft. "Cash feels unsafe" may be a real and large concern, or a passing remark: nobody has asked about it directly, so its size is unknown and the honest entry says so. "Midweek coaches leave half empty" is certainly true and large for the company, but it is not obviously a problem any passenger has, which limits what a product team can do without a change of price or timetable. Filling in the table takes half an hour and often changes which conversation the team has next.

It also helps to ask what happens to each opportunity if nobody acts. Some problems grow: travellers who leave once may not come back. Others stay the same size for years, and can wait. An opportunity that is small today but growing quickly may deserve attention ahead of a larger stable one.

## Reframing when the first statement is too narrow

The first way a problem is described often carries a solution inside it. "The queue is too long" suggests another counter. Asking why, several times, and listening for the answer that changes what one would do, often leads elsewhere. Why is the queue long? Because people arrive early. Why do they arrive early? Because they do not know whether there will be a seat. Why do they not know? Because seats are counted on paper at each counter and nobody can be told in advance. The last answer points to information, not counters.

Stop when the answer is something the team could act on and has evidence for. Going further leads to causes no product can touch, such as the number of people who need to travel on a Friday. Several branches are usually true at once, so write them all down and let evidence, not the order in which they were thought of, choose among them.

## Choosing

A team cannot pursue every opportunity, so it chooses one, ideally one that is large, well supported by evidence, within reach and connected to what the organisation is trying to do. Brenda and the trio choose the uncertainty faced by frequent travellers on Fridays. They record why: it is large, it recurs weekly, the evidence includes past behaviour from two sources, and several solutions are available, including some that need almost no software. They record what they are not choosing for now, including midweek fares and parcel services, so that those ideas are not forgotten or quietly reintroduced.

The written choice also states what would change their mind. If few frequent travellers will pay to reserve, or if the Friday shortage turns out to be so severe that reservations only move the disappointment from the counter to the telephone, they will return to the tree and try another branch.

## Exercises

1. Write a problem statement for a queue or delay you know, using who, when, obstacle, cost and evidence.
2. Draw a tree with one outcome, three opportunities and two solutions under each. Include at least one solution that needs no software.
3. Estimate the size of one of your opportunities with four numbers. State each assumption and show how the result changes if one is halved.
4. List the evidence you have for your chosen opportunity and place each item on the ladder from opinion to commitment.
5. Write the three sentences that would make you abandon the opportunity you chose.

## Summary

A problem statement says who is affected, when, what gets in the way, what it costs and how the team knows. An opportunity solution tree connects an outcome to customers' needs and to alternative solutions, with tests beneath them, and makes it harder to jump to the first idea. Many opportunities have solutions that are not software, and some solutions address a different problem from the one they are sold as solving. Rough estimates of size and an honest note of evidence strength allow choices to be compared. M-Pesa shows that what people do with a product can point to a larger need than the one it was built for. Choose one opportunity, write down why and what would change the choice.
