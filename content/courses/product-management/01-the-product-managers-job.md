---
title: The Job of a Product Manager
summary: What a product manager is accountable for, why outcomes matter more than features and how the role leads without formal authority.
practice: 90
objectives:
  - Describe what a product manager is accountable for and what belongs to designers, engineers and others.
  - Distinguish an output from an outcome and rewrite a feature request as an outcome.
  - Name the four risks of a product idea and give an example of each.
  - Explain how a product manager influences people who do not report to them.
terms:
  - term: Product manager
    definition: The person accountable for deciding what a team should build and why, so that the product is valuable to customers and workable for the organisation.
  - term: Product
    definition: Something people use to get a job done, together with the service, rules and support that make it work.
  - term: Output
    definition: A thing the team produces, such as a feature, a screen or a report.
  - term: Outcome
    definition: A change in what people do or experience that the team is trying to bring about.
  - term: Value risk
    definition: The chance that people will not choose to use or pay for what is built.
  - term: Usability risk
    definition: The chance that people cannot work out how to use it.
  - term: Feasibility risk
    definition: The chance that the team cannot build it with the time, skills and systems available.
  - term: Business viability risk
    definition: The chance that the solution does not work for the organisation, for reasons such as cost, law, sales, support or partners.
  - term: Discovery
    definition: The work of finding out which problems matter and which solutions are likely to work, before committing to build them.
sources:
  - svpg-risks
  - gov-discovery
  - torres-cd
quiz:
  - q: A director asks a product manager to add a chat window to a booking site. What should the manager do first?
    options:
      - Find out what problem the chat window is expected to solve and for whom
      - Ask the engineers how long a chat window takes to build
      - Refuse, since directors should not suggest features
      - Copy the chat window used by a larger competitor
    answer: 0
    why: A requested feature is a proposed solution; the manager's first task is to learn what outcome it is meant to produce.
  - q: Which of these is an outcome rather than an output?
    options:
      - Fewer passengers turned away on Friday afternoons
      - Three releases in the quarter
      - A new seat map screen
      - A mobile application for Android
    answer: 0
    why: An outcome describes a change in people's experience or behaviour; the others describe things produced.
  - q: Passengers like the idea of booking by phone, but on a basic handset they cannot complete the steps. Which risk has materialised?
    options:
      - Value risk
      - Feasibility risk
      - Usability risk
      - Viability risk
    answer: 2
    why: People want the result but cannot operate the solution, which is a usability problem.
  - q: Mobile money fees turn a small fare into a loss on every booking. Which risk is this?
    options:
      - Feasibility risk
      - Usability risk
      - Value risk
      - Business viability risk
    answer: 3
    why: The solution may work and be wanted yet still fail the organisation on cost.
  - q: Why is "the product manager is the chief executive of the product" a misleading description?
    options:
      - Product managers never make decisions
      - Chief executives do not care about products
      - The role usually carries responsibility without authority over the people who do the work
      - Engineers decide everything in every company
    answer: 2
    why: The manager must persuade with evidence and clear reasoning rather than give orders.
---

The managing director of a coach company on the road between Douala and Yaoundé has noticed two things. On Friday afternoons the queue at the Douala agency runs out of the door, and some passengers give up and leave. On Tuesday mornings the same coaches pull out half empty. He has seen ride-hailing apps and wants something similar, so he hires the company's first product manager and asks her to "build us an app".

Her name is Brenda Fon, and she spent four years as a station supervisor before moving into the new role. The company, Sanaga Coaches, is invented for this course, as are its people and figures, and the example runs through every chapter. Brenda's first problem is that the request is not yet a problem she can solve. It names a solution before anyone has agreed what is wrong. Learning what to do with such a request is most of the job.

## What a product manager does

A product manager is accountable for what a team builds and why. That covers a short list of duties that are simple to state and hard to do well. The manager finds out what customers and the business need. They decide which needs the team will take on and in what order. They make sure that what gets built solves those needs, and they check afterwards whether it did.

The role is defined less by tasks than by answers. At any time a product manager should be able to say who the product is for, what problem it solves, how the team will know that it is working and why the current work matters more than the other things that could be done. If those answers are missing, a team can be busy for months and change nothing.

The job does not include doing everyone else's work. Designers are responsible for how a product is experienced and understood. Engineers are responsible for how it is built and whether it keeps working. Sales, operations, finance, legal and support people each know things about the product that the manager does not. A good product manager draws on all of them and holds the whole picture, which includes the uncomfortable parts such as the cost of support or a rule that forbids an attractive idea.

Companies use the title in different ways. In some, a product manager mostly writes down requests and passes them to engineers. In others, the manager and the team are given a problem, such as reducing the number of passengers turned away, and are trusted to find the solution. This course teaches the second way of working. The skills of the first, chiefly writing clear requirements, are a part of it and are covered in Chapter 8.

## Outputs and outcomes

An output is a thing a team makes. An outcome is a change in what people do or experience. An app is an output. Passengers who know on Thursday that they have a seat on Friday, and arrive twenty minutes before departure instead of two hours, is an outcome.

The difference matters because outputs are easy to count and can be delivered without producing any outcome at all. A team can ship an app that twelve people install. It can ship a loyalty scheme that rewards the passengers who were already coming. Both would appear on a list of achievements, and neither would shorten the Friday queue.

| Requested output | The outcome behind it | How the team could tell it happened |
|---|---|---|
| Build us an app | Fewer passengers turned away on Friday afternoons | The count of people who leave the queue falls |
| Add a loyalty card | Frequent travellers choose Sanaga again | The share of regular passengers who return within a month rises |
| Put a screen in the waiting area | Passengers know when their coach will leave | Questions at the counter about departure times fall |

Stating the outcome does two useful things. It opens up other solutions, since the Friday queue might be eased by reservations, by an extra coach or by a second counter. It also provides a test, because a team that knows what should change can check whether it changed. Public digital services in the United Kingdom are asked to do this from the start: when a solution has already been chosen for them, teams are told to reframe it as a problem to be solved, and to decide how success will be measured before they build.

Outcomes can be written badly too. "Improve the customer experience" cannot be observed. "Increase revenue" is real but too distant for one team to steer. A useful product outcome is a behaviour or experience that the team can influence and can observe within weeks, and that the organisation has a reason to care about.

> [!PRACTICE] Rewrite three requests
> A clinic asks for "a patient portal". A school asks for "an app for parents". A wholesaler asks for "a dashboard". For each, write one outcome it might be meant to produce and one way to observe it. Then write a second, different outcome for the same request. The gap between your two answers shows how much the request left unsaid.

## Four risks

Most product ideas can fail in a small number of ways. Marty Cagan, a long-standing writer on product management, groups them into four risks, and the grouping is a practical checklist.

The first is **value risk**: will people choose to use it or buy it? Brenda can imagine a flawless booking service that passengers ignore because they prefer to see the coach before paying. The second is **usability risk**: can people work out how to use it? Many of Sanaga's passengers carry basic telephones without applications. The third is **feasibility risk**: can the team build it? Seat counts at the agencies are kept on paper, so nothing in the company yet knows which seats are free. The fourth is **business viability risk**: will it work for the organisation? Payment fees, agency staff who fear losing tips, and rules about passenger records all sit here.

```diagram
type: matrix
title: Four questions to ask of any idea
caption: Each risk has a different question and usually a different person who can best help to answer it.
x: Who the question is about
y: What could go wrong
columns: ['The customer', 'The organisation']
rows: ['Wanting it', 'Making it work']
cells:
  - label: Value
    detail: Will passengers choose to book ahead?
  - label: Viability
    detail: Can the company afford, support and legally run it?
  - label: Usability
    detail: Can a passenger with a basic phone complete it?
  - label: Feasibility
    detail: Can three engineers build and keep it running?
```

The list is useful mainly as a guard against one-sided thinking. Engineers naturally ask whether something can be built, sales staff whether it will sell, and designers whether it can be used. The product manager asks all four and finds the cheapest way to answer the most dangerous one first. In the early weeks of a product that is usually value, because a thing nobody wants cannot be rescued by good engineering. Cagan's own point is that the exact taxonomy matters less than using one: a team that names its risks will test them, and a team that does not will discover them after release.

## The team around the product

Product work is done by a small group, not by one person. The core is often called the **product trio**: a product manager, a designer and an engineer who take decisions together. Teresa Torres, who writes about discovery, argues that these three should meet customers and weigh options jointly, because each sees what the others miss. The engineer hears a passenger describe a workaround and knows it can be automated. The designer notices that the passenger never reads the screen.

At Sanaga the trio is Brenda, the designer Yannick Tabi and the lead engineer Ibrahim Moussa, with two more developers working with Ibrahim. Around them are people who are not on the team but whose agreement the product needs: the managing director, Mme Etundi who runs the Douala agency, Paul Ekane in finance, and the counter clerks who will use whatever is built.

A team like this alternates between two kinds of work. **Discovery** is finding out what to build: interviewing, observing, sketching, testing ideas cheaply. **Delivery** is building, releasing and maintaining it. They run side by side, since a team that only discovers ships nothing and a team that only delivers ships guesses. The British government's service manual separates an early discovery phase, in which teams are told not to start building the service, from later phases that test and then build. A company need not copy the phases to copy the discipline of learning before committing.

## Leading without authority

Product managers are sometimes called the chief executives of their products. The phrase flatters and misleads. A chief executive can tell people what to do. A product manager usually cannot: the engineers report to an engineering manager, the clerks to the agency manager, and the budget belongs to someone else. The manager is responsible for the result without commanding the people who produce it.

Influence comes from other things. The first is knowledge of customers that others lack. When Brenda can say that nineteen of the thirty passengers she interviewed have at some point arrived to find their coach full, the discussion changes from opinions to what to do about a fact. The second is clear reasoning, written down, so that people can disagree with a particular step instead of with a mood. The third is reliability: keeping small promises, giving credit, and saying early when something is going badly. The fourth is an honest account of what others stand to lose. An agency manager who fears that reservations will leave walk-in passengers stranded has a real concern, and a plan that ignores it will be resisted at the counter.

A product manager also has to say no, or more often "not now". Every team receives more requests than it can meet. A refusal is easier to accept when the person asking can see the goal, the evidence and what would be displaced by their request. Chapter 7 gives methods for this, and Chapter 12 returns to the conversations involved.

## Product, project and marketing roles

Three roles with similar names are often confused. They overlap in small organisations, where one person may hold all three.

| Role | Central question | Typical concerns |
|---|---|---|
| Product manager | What should we build, and why? | Customers' problems, priorities, outcomes |
| Project manager | How will this work be completed on time? | Schedule, dependencies, resources, reporting |
| Product marketing manager | How will the right people learn that it exists and choose it? | Positioning, messages, launches, sales support |

A project has a defined end. A product continues for as long as people use it, and much of its cost arrives after launch, in support, maintenance and change. A product manager who treats release as the finishing line will be surprised by everything that follows, which is the subject of Chapters 10 and 11.

## Where this course goes

The chapters follow the order in which questions usually arise, although real work loops back constantly. Chapters 2 and 3 cover understanding users and framing problems. Chapters 4 and 5 cover strategy and measurement. Chapter 6 covers testing ideas cheaply. Chapters 7 to 9 cover choosing, specifying and delivering work. Chapters 10 and 11 cover release and learning from it. Chapter 12 returns to stakeholders and decisions, and Chapter 13 to privacy, accessibility and honest design.

> [!CASE] The request for an app
> When the managing director asks for an app, Brenda does not argue about apps. She asks what he hopes will be different in six months. He answers that the company should stop losing Friday passengers to shared cars and competitors, and should fill more seats on quiet mornings. She writes both sentences down and reads them back. She then asks for three weeks to watch the agency and talk to passengers before anyone designs anything. He agrees to two, on condition that she brings numbers. Nothing has been built, yet two outcomes now exist where there was one demand for an output, and the first can be observed by counting who leaves the queue. The second may turn out to need a different solution, such as pricing, and Brenda records that it is a separate question.

The case shows a habit that recurs through the course. A request is treated as information about what someone wants to change. It is neither obeyed nor dismissed until the change itself is clear.

## Exercises

1. Choose a product you use every week. Write one sentence each on who it is for, what problem it solves and how its makers might know that it works.
2. Take a feature request you have heard or made. Rewrite it as an outcome, then list two solutions other than the one requested.
3. For a phone-based booking service for a barber, write one specific value, usability, feasibility and viability risk. Say which you would test first and why.
4. Draw the people around a product in your school, workplace or community. Mark who decides, who builds, who uses and who can block.
5. Ask someone whose job involves product decisions what they did last week. Sort their activities into discovery and delivery.

## Summary

A product manager is accountable for what a team builds and why, and for whether it produced the intended change. Outputs are things made; outcomes are changes in what people do or experience, and they are the better target because they can fail visibly. Ideas can fail on value, usability, feasibility or business viability, and naming the risk suggests the test. The work is shared by a team, often led jointly by a product manager, a designer and an engineer, which moves between discovering what to build and delivering it. Since the manager rarely commands the people involved, influence rests on evidence, written reasoning, reliability and attention to what others stand to lose.
