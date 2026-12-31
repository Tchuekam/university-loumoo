---
title: Stakeholders, Decisions and Communication
summary: Understanding who has a stake in a product, writing to reach decisions, running meetings that decide and declining requests without breaking trust.
practice: 120
objectives:
  - Map stakeholders by interest and influence and plan how to involve each.
  - Write a short decision document that sets out options, evidence and a recommendation.
  - Use a written announcement and questions to test whether an idea is worth building.
  - Decline or defer a request with reasons and a condition for revisiting it.
terms:
  - term: Stakeholder
    definition: Anyone who is affected by the product or can affect it, inside or outside the organisation.
  - term: Decision document
    definition: A short written account of a choice, its options, evidence, recommendation and owner.
  - term: Working backwards
    definition: Writing the announcement and frequently asked questions for a product before building it, to test whether it is worth building.
  - term: Escalation
    definition: Taking a disagreement to someone with authority to settle it, openly and with both views stated.
  - term: Status update
    definition: A brief, regular account of progress, risks and decisions needed.
  - term: Alignment
    definition: A shared understanding of the goal and the plan, strong enough that people act consistently without constant supervision.
sources:
  - vogels-backwards
quiz:
  - q: An agency manager has great influence over how a system is used and strong concerns about it. How should the product team treat her?
    options:
      - Inform her after release
      - Ask someone else to speak for her
      - Avoid her until the product is proven
      - Involve her closely, hear the concerns early and design with her
    answer: 3
    why: High interest and high influence call for close involvement, since her concerns can block or improve the work.
  - q: What is the benefit of writing a mock announcement before building?
    options:
      - It forces a plain statement of what the customer gets and why it matters, before effort is spent
      - It replaces testing with users
      - It guarantees the product will succeed
      - It is only for marketing
    answer: 0
    why: If the announcement cannot be written clearly, the idea is not yet clear.
  - q: Which is the best way to say no to a request?
    options:
      - Do not reply
      - Explain the goal, what the request would displace and what evidence would change the answer
      - Agree and then leave it at the bottom of the list
      - Say that engineering will not allow it
    answer: 1
    why: A reasoned answer with a condition respects the person and keeps the door open.
  - q: What belongs in a decision document?
    options:
      - Only the final choice
      - A list of every meeting held
      - The options considered, the evidence, the recommendation and who decides
      - The team's personal opinions of colleagues
    answer: 2
    why: Readers need to see the alternatives and the reasons in order to judge or challenge the choice.
  - q: Two departments disagree and the team cannot settle it. What is a good step?
    options:
      - Put both views and their evidence to the person who owns the decision
      - Let the louder side win
      - Build both options without telling anyone
      - Delay until someone leaves
    answer: 0
    why: Open escalation with both views lets the right person decide and keeps trust.
---

The reservation service is now visible, and so are the people who have something at stake. Mme Etundi fears that held seats will leave walk-in passengers stranded at the counter and that her clerks will take the blame. Paul Ekane in finance wants to know what each payment costs. The managing director wants a points scheme. The clerks want to know whether a machine will replace them. Each concern is reasonable. A product manager who treats them as obstacles will meet them again at the worst time.

## Who has a stake

A **stakeholder** is anyone who is affected by the product or can affect it. It is useful to place them by two questions: how much do they care, and how much can they influence what happens?

```diagram
type: matrix
title: Where stakeholders stand
caption: The higher a person's interest and influence, the closer the involvement should be.
x: Interest in the product
y: Influence over it
columns: ['Lower', 'Higher']
rows: ['Higher', 'Lower']
cells:
  - label: Keep informed of major points
    detail: The director between decisions.
  - label: Work together closely
    detail: Agency manager, engineers, finance.
  - label: Light updates
    detail: Departments not affected this year.
  - label: Consult and support
    detail: Clerks and frequent passengers.
```

The map is a starting point. A person may care more next month, and the people who are affected most, passengers and clerks, often have the least formal power and need a deliberate channel to be heard.

## A communication plan

The map says who matters; a plan says what each of them will receive, so that nobody learns of a change from someone else.

| Stakeholder | What they need | How often | Form |
|---|---|---|---|
| Director | Progress, measures, decisions required | Fortnightly | One page and a short meeting |
| Agency manager | What changes at the counter and when | Weekly, and before any rollout step | Visit to the agency |
| Clerks | Training, new procedures, a way to report problems | Before each step, then as needed | Practice session and printed sheet |
| Finance | Payment records and reconciliation | Weekly | Report agreed in advance |
| Passengers | What the service does and how to get help | At launch and when rules change | Poster, message and counter |

Arranging it takes a few minutes and saves many later. The plan should include listening as well as telling: clerks need a route to report that a step does not work, and someone who answers them.

## Understanding concerns

Behind a position there is usually an interest. Mme Etundi says, "You cannot keep seats empty for people who are not here." Her interest is that nobody be turned away for a seat that goes unused, and that her staff are not shouted at. Ask what would go wrong from her point of view and what a good week would look like. The answers often point to designs that satisfy both sides, such as releasing unclaimed seats shortly before departure.

Tell people what you know and do not know. Share the concierge results, the timings and the questions still open. People who see the evidence are more likely to argue about the right things.

## Influence without authority

A product manager rarely manages the people whose work matters most. Engineers report to an engineering lead, clerks to an agency manager, the finance officer to the director. Influence comes from other things: knowing the problem better than anyone at the table, making reasons visible, doing what was promised when it was promised and giving others credit for what they contributed. A person who has seen the Friday queue, and can show the tallies, is harder to ignore than one who argues from a title.

It also helps to understand what each person is measured by. An agency manager judged on complaints at the counter will weigh a change differently from a director judged on revenue. When a proposal can be explained in terms of what someone is already responsible for, it is easier to support. When it genuinely costs them something, say so openly and ask what would make the cost acceptable.

Listening does much of the work. Ask an open question, wait for the whole answer and repeat it back in your own words until the other person agrees that you have it right. People who feel understood are far more willing to move than people who have only been answered.

## Writing to decide

Meetings reach better decisions when the main points are written beforehand. A **decision document** of a page or two can set out:

| Heading | Content |
|---|---|
| Question | The decision needed and by when |
| Context | What has happened and why it matters now |
| Options | At least two, including doing nothing |
| Evidence | What is known, with its strength |
| Recommendation | The proposed choice and why |
| Risks | What could go wrong and how it would be noticed |
| Owner and date | Who decides, and when it will be reviewed |

Writing exposes weak reasoning that conversation hides. It also leaves a record, so that a decision can be revisited when its reasons change instead of reargued from memory.

## A decision document for the Friday cap

Here is the kind of short document that would go to the director before a meeting about how many seats may be reserved.

> [!EXAMPLE] Decision: how many Friday seats may be reserved
> **Question.** How many of the 70 seats on each Friday afternoon departure may be held by reservation from the first week of the wider rollout? A decision is needed by Wednesday.
>
> **Context.** The 17:00 pilot shows demand from frequent travellers. Over four Fridays, clerks counted 340 people turned away or leaving, and most walk-in travellers arrive in the last hour.
>
> **Options.** (1) All 70 reservable. (2) 40 reservable, with unclaimed seats released to the queue shortly before departure. (3) No change.
>
> **Evidence.** 64 paid in the two concierge Fridays and 59 travelled. No data yet on walk-ins turned away after a wider launch.
>
> **Recommendation.** Option 2, because it gives certainty to frequent travellers while leaving room for those who decide on the day.
>
> **Risks.** Walk-ins turned away rise, or reservers lose seats through a mistake in the release time. Both are counted daily.
>
> **Owner and review.** The director decides. Review after four weeks with the two measures above.

The document fits on a page, names what it does not know and tells the reader what would change the answer. A meeting about it can then spend its time on the real disagreement.

## Working backwards from the announcement

Amazon describes a practice called **working backwards**. Werner Vogels, its chief technology officer, explained in 2006 that teams start by writing the press release announcing the finished product, in plain language that says what it does and why it exists, and then a set of frequently asked questions, before moving on to documents closer to implementation.

> [!EXAMPLE] A draft announcement for Sanaga
> "From Friday, travellers between Douala and Yaoundé can hold a seat from any telephone. Send a message, pay by mobile money and receive a code; arrive twenty minutes before departure and travel. If your plans change, release the seat up to three hours before and your fare is returned."
> Questions follow: What if I pay and there is no seat? Can I reserve for someone else? What if my message does not arrive? The answers are not yet written, which is the point: each gap is a decision still to make.

If a team cannot write a short announcement that a passenger would understand and care about, it does not yet know what it is building. The method does not replace testing with users, but it tests the idea with readers first.

## Meetings that decide

Before a meeting, say which decision is wanted and send the document. At the start, give a few quiet minutes to read it. Hear the concerns, separate questions of fact from questions of preference, and close by stating what was decided, who will do what and when it will be checked. Send a short note within a day. A meeting without a decision or a next step should usually have been a message. If the people who must act on a choice are not in the room, it has not really been made, so hear them beforehand or tell them straight afterwards.

## Speaking to leaders

Senior people usually have little time and many decisions. Begin with the decision wanted and your recommendation, then the two or three reasons that carry most weight, and keep the detail for questions. Say what it will cost and what it displaces. State your confidence and what would change your mind. Prepare for the obvious objection by answering it honestly in advance, rather than hoping it is not raised. If you do not know the answer to a question, say so and say when you will.

Presenting is not the same as persuading at any price. A product manager who oversells a weak idea wins one meeting and loses the trust needed for the next ten.

## Saying no and not now

Every yes uses capacity that something else needed. A useful refusal has four parts: the goal the team is pursuing, what the request would displace, what would change the answer and when it will be reviewed. To the director: "Points are on the later list. They would take about five person-months, which would delay reservations on the other departures. We will look again when a third of Friday reservers travel again within a month, and I will report that figure monthly." The answer is honest, and it gives the director something to watch.

## Disagreement and escalation

Some disagreements cannot be settled by evidence, because people weigh things differently. **Escalate** openly: tell the other party that you intend to, state both views fairly and ask the person who owns the decision to choose. Then follow the choice, and watch the measures that would show if it was wrong.

> [!CASE] The Friday cap
> Mme Etundi asks for no more than 30 of the 70 seats on each Friday departure to be open to reservation. The director, pleased with early demand, wants all 70. Brenda brings figures from the counter tallies and the first weeks of reservations: most walk-in travellers on Fridays arrive in the last hour, while reservers book two or three days ahead. She proposes that 40 seats be reservable, that reservers check in twenty minutes before departure, and that seats unclaimed fifteen minutes before departure be offered to the queue, with the reserver refunded or moved to a later coach. She records the choice, the reasons and a review after four weeks with two measures: walk-ins turned away and reservers who lose a seat. The director agrees, and Etundi accepts it because her clerks have a clear rule to point to.

## Keeping people informed

A regular **status update** prevents surprises. Keep it short and the same shape each week: what was finished, what is next, what has changed, the current measures, the risks and any decision needed. Report bad news as soon as it is known. A manager who hears a problem from the product manager first will trust the next good report more. Send it even in a quiet week, since silence is easily read as trouble, and keep the past ones together, so that a newcomer can see how the decisions were reached and what was promised.

Aim for **alignment**, a shared understanding of the goal and the reasons, rather than agreement on every detail. A team that knows why certainty of travel matters can make a hundred small choices without asking.

## Exercises

1. Map the stakeholders of a product or event you know on the two questions of interest and influence, and write one concern for each.
2. Write a one-page decision document for a choice you face, including the option of doing nothing.
3. Write a press release of no more than 120 words for an idea, followed by five awkward questions.
4. Rewrite a blunt refusal you have received or given using the four parts described above.
5. Draft a weekly update for a project that is running two weeks late, in under 150 words.

## Summary

Stakeholders differ in interest and influence, and the ones most affected may have the least power to be heard. Behind positions lie interests that good design can often serve together. Decision documents and Amazon's working backwards method make reasoning visible before effort is spent. Meetings should end with a choice and an owner, refusals should explain what they protect and what would change them, and disagreements should be escalated openly. Regular, honest updates build the trust that lets a team move without asking permission for every step.
