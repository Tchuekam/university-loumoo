---
title: Teams and Partners
summary: Choosing co-founders, dividing roles and ownership, writing agreements that survive disagreement and working with employees, suppliers and advisers.
practice: 150
objectives:
  - Assess what skills and commitments a venture needs from its founding team.
  - Propose an equity split with vesting and justify it.
  - Draft the main points of a founders' agreement, including how decisions are made and what happens if someone leaves.
  - Manage relationships with employees, suppliers and advisers fairly and clearly.
terms:
  - term: Co-founder
    definition: A person who shares responsibility for starting a venture and usually owns part of it.
  - term: Equity split
    definition: How ownership of a company is divided among founders and others.
  - term: Vesting
    definition: Earning ownership gradually over time or on conditions, so that leaving early forfeits the unearned part.
  - term: Cliff
    definition: A minimum period before any ownership is earned under a vesting arrangement.
  - term: Founders' agreement
    definition: A written agreement between founders on roles, ownership, decisions and departures.
  - term: Intellectual property assignment
    definition: A written transfer of rights in work created for the venture to the company.
  - term: Adviser
    definition: An experienced person who gives guidance, sometimes in return for a small share or a fee.
sources:
  - wasserman-dilemma
  - snap-brown
  - openstax-ent
quiz:
  - q: What is the main purpose of vesting?
    options:
      - To make founders richer immediately
      - To avoid paying taxes
      - To ensure ownership is earned by continued contribution
      - To prevent hiring
    answer: 2
    why: A founder who leaves early keeps only what has been earned.
  - q: A founder has shares that vest over four years with a one-year cliff and leaves after eight months. How much is vested?
    options:
      - All
      - One sixth
      - None
      - One half
    answer: 2
    why: Nothing vests before the one-year cliff.
  - q: Under the same terms, how much is vested after two years?
    options:
      - 25 per cent
      - 50 per cent
      - 75 per cent
      - 100 per cent
    answer: 1
    why: Two of four years, after the cliff, earns half.
  - q: Which belongs in a founders' agreement?
    options:
      - How disagreements are resolved
      - The colour of the logo
      - The founders' personal diets
      - Nothing, friends need no agreement
    answer: 0
    why: Agreements matter most when relationships are under strain.
  - q: What tension does Noam Wasserman's research on founders describe?
    options:
      - Between logo and name
      - Between farming and trade
      - Between building the most valuable company and keeping control of it
      - Between tax rates
    answer: 2
    why: Gaining resources usually means giving up some control.
---

Few ventures are built by one person alone. Partners bring skills, time, money and judgement, and also disagreement. The choices made early about who does what, who owns what and how decisions are made are hard to reverse. This chapter helps you choose a team, share ownership fairly and write agreements that still work when things become difficult.

## What the venture needs

List the work the venture requires in the next year: making or sourcing, selling, delivery, finance, legal tasks and technology. Then list what each potential founder can do and will do, how many hours they can give and how long they can afford to earn little. Complementary skills matter more than similar personalities, but shared values about honesty, money and how to treat people matter most.

A simple table exposes gaps.

| Area | Nadia | Tobi | Gap |
|---|---|---|---|
| Farm relationships | Strong | Weak | |
| Delivery and routes | Weak | Strong | |
| Selling to households | Medium | Medium | |
| Bookkeeping | Weak | Medium | Needs training or help |
| Food safety | Weak | Weak | Needs advice |

Gaps can be filled by learning, by hiring or by an adviser. They need not be filled by a new co-founder, who takes a lasting share. Revisit the table every few months: the work changes as a venture grows, and a skill that mattered little at the start, such as managing other people or negotiating with larger buyers, may become the one that limits progress. A founder who learns it early has an advantage.

## Choosing a co-founder

Work together on something small first, such as a two-week trial of orders, before agreeing to anything lasting. Watch how each person keeps promises, handles money, takes criticism and behaves when something goes wrong. Ask direct questions: What would make you leave? What if we need more money from you? What if a job offers you a salary? Do you want a small local business or a large one?

The researcher Noam Wasserman argues that founders often face a tension between making the venture as valuable as possible and keeping control of it: bringing in investors and experienced managers can increase value while reducing the founder's authority. Founders who want control may choose slower growth and fewer partners; those who want value may accept that others will lead. Say which you prefer before it matters.

## Dividing ownership

Equal splits are simple and often chosen, but they are not automatically fair. Consider what each contributed before the start (ideas, assets, contacts, money), what each will contribute after (time, skills, risk), and what would be hard to replace. Write the reasons down.

Ownership should be earned. With **vesting**, a founder receives shares gradually, often over four years, with a **cliff** of one year before any are earned. If someone leaves after eight months, they earn none; after two years, half. This protects the venture from a partner who departs early with a large share and no further contribution, and protects the remaining founders from resentment.

$$\begin{gathered}
\text{vested share} = \text{total share} \\
\times \min\left(1, \frac{\text{months served}}{48}\right)
\end{gathered}$$

The formula applies once the cliff is passed; before month 12 the vested share is zero.

```python
def vested(total_percent, months, cliff=12, period=48):
    if months < cliff:
        return 0.0
    return total_percent * min(1, months / period)


for months in (8, 12, 24, 48, 60):
    print(f"after {months:>2} months: {vested(40, months):.1f}% of the company")
```

```text
after  8 months: 0.0% of the company
after 12 months: 10.0% of the company
after 24 months: 20.0% of the company
after 48 months: 40.0% of the company
after 60 months: 40.0% of the company
```

The legal form of vesting depends on the company type and the law where you register; ask a lawyer how it can be written there.

## A worked split

Suppose Nadia brings the farm relationships and Tobi the delivery experience, and both will work equally. Nadia also puts in 300,000 FCFA of savings and Tobi a motorbike worth about the same. They might treat both contributions as equal and record them as loans or capital separately from the ownership decision. If instead Tobi can give only evenings while Nadia works full time, they might agree a larger share for Nadia, say 60 and 40, with both vesting over four years.

No formula settles this. What helps is to list each contribution, say which are already made and which are promised, discuss what would happen if a promise is broken and write the reasons beside the numbers. A split that both can explain to a stranger is more likely to hold than one reached quickly to avoid an awkward conversation.

## Money between founders

Be explicit about money. State what each person has put in, whether it is a loan to be repaid, capital that adds to ownership, or a gift. Decide how expenses are approved and reimbursed, when salaries start and how much they are, and what happens if the business cannot pay them. Keep the records where both can see them. Disagreements about money are easier to resolve when the numbers are written down than when each remembers them differently.

## The founders' agreement

Write an agreement while you still like each other. It should cover:

- the purpose of the venture and what is excluded from it;
- each founder's role, responsibilities and expected time;
- ownership, vesting and what happens to unvested shares;
- money put in, whether as loan or capital, and how salaries will be set;
- how ordinary and major decisions are made, and how a deadlock is broken;
- what happens if a founder leaves, is unable to work or dies;
- who owns work created for the venture, and confidentiality;
- how disputes are resolved, for example through a mediator before court.

A written **intellectual property assignment** ensures that recipes, software, designs and brand names created for the venture belong to the company, not to whoever happened to make them.

## Deciding together

Agree which decisions each founder makes alone and which need both. A simple rule: the person responsible for an area decides within a set budget; anything that spends above it, changes ownership, adds a partner or changes the offer needs both. When founders disagree, state the evidence each would need to change their mind, agree a test if possible and set a date to decide. A venture that debates forever loses the season.

```diagram
type: flow
title: Settling a disagreement
caption: A shared method keeps a dispute about a decision from becoming a dispute between people.
steps:
  - label: State the question
    detail: One sentence both accept
  - label: State the evidence
    detail: What would change your mind
  - label: Test if possible
    detail: A small trial or a fact to check
  - label: Decide by rule
    detail: Area owner, both or mediator
  - label: Review
    detail: A date to look again
```

> [!CASE] Snapchat's third student
> Snapchat began as a student project, and one of the participants, Reggie Brown, was later left out. He sued in 2013, claiming that the company used ideas he co-owned and that he had been unfairly removed. The company's 2017 filing to sell shares to the public disclosed that in 2014 it had agreed to pay him 157.5 million US dollars in total, and that no further payments were due. Brown described himself as a co-founder, which the other two disputed, and the filing does not call him one.

The case is an extreme example of a common problem: contributions made before anything is written. A short agreement at the beginning, stating who owns what and why, costs little compared with a later dispute.

## Working together day to day

Agreements settle the large questions; routines settle the small ones. A short weekly meeting with the same order of items works well: what happened against last week's targets, problems and who will fix them, cash in hand, decisions needed and tasks for the week. Write the decisions down in a shared note. It takes a quarter of an hour and prevents two people from remembering different things.

Agree how you will communicate urgent matters, when you are not available and how you will say that a task will be late. Raise irritations early and specifically ("the order list was sent after midnight twice") rather than letting them become judgements about character. Each partner should also be able to say that they are tired or worried without it being read as a lack of commitment.

## Warning signs

Watch for signs that a partnership is straining: decisions made by one person without telling the other, repeated lateness or missed tasks, money moved without record, conversations about each other with outsiders or a growing list of grievances that never get raised. Address them early in a planned conversation: describe what happened, how it affected the work and what you ask to change, then listen. If direct talk fails, agree a neutral mediator whom both respect, before positions harden.

## When someone leaves

Partners leave for ordinary reasons: a job offer, a family move, ill health or a loss of interest. Plan for it while everyone is staying. The agreement should say how much notice is given, what happens to unvested and vested shares, whether the company or the other founder may buy them and at what price or by what method, and what the departing person may not take, such as the customer list.

In practice, a departure also means a handover. List the accounts, passwords, supplier contacts, keys and mobile money access that the person controls, and transfer them before the last day. Tell customers and suppliers who their new contact is. A departure handled with dignity protects the venture's reputation and leaves open the possibility of working together again.

## Hiring the first person

The first hire usually comes when a repeated task takes so much of a founder's time that sales or quality suffer. Before hiring, describe the task in detail, check that it can be taught and confirm that the business can pay for at least several months. A short paid trial on real work tells you more than a long interview.

Explain the standard you expect with examples, show how the work fits the customer's experience and give the person authority to fix small problems without asking. Ask for their ideas: the person doing the packing often sees losses that the founders do not. Keep a written record of pay, hours and responsibilities, and review it after the first month.

## Employees and helpers

The first employees shape the venture's habits. Define the job, pay legally and on time, explain what good work looks like and give honest feedback. Check the labour law that applies, including contracts, minimum pay, social security contributions and safety. Friends and family helping informally should also know what they are owed.

## Suppliers and partners

Treat suppliers as partners whose survival affects yours. Agree quantities, quality, price, payment date and what happens when a harvest fails. Pay promptly; a farm that trusts you will tell you of problems early and may give credit when you need it. Keep at least one alternative supplier where the cost of doing so is modest.

## Partnerships with organisations

A workplace, school, cooperative or neighbourhood shop can widen a venture's reach, and can also become something it depends on. Before agreeing, write down what each side provides, how long the arrangement lasts, how money flows, who is responsible when something goes wrong and how either side can end it. A short written note signed by both is better than a warm conversation remembered differently six months later.

Look for partners whose interest points the same way as yours. A shop that earns a small fee per box collected gains from your growth; a manager who agrees to host a pickup point as a favour may withdraw it when a new manager arrives. Check the arrangement every few months, share the numbers you promised to share and thank the people who make it work.

## Advisers

An adviser with experience of your trade can save months. Ask for specific help, prepare questions, report back on what you did with their advice and agree any payment or share in writing. A share given to an adviser should usually vest and be small. Seek several views; an adviser's experience may not fit your market.

## Exercises

1. Make a skills and commitment table for your team and name one gap you will not fill with a co-founder.
2. Propose an equity split with vesting for a two-person venture, and write your reasons.
3. Draft one page covering the points of a founders' agreement, and discuss a scenario where one founder stops working.
4. Role-play a deadlock about a large purchase using the five steps in the diagram.
5. Write a one-page supply agreement for a farm or other supplier.

## Summary

Choose partners for complementary skills and shared values, after working together. Divide ownership with reasons and let it vest. Write down roles, decisions, departures and ownership of work while relations are good. Treat employees, suppliers and advisers clearly and fairly, since the venture depends on all of them.
