---
title: Preparing to Negotiate
summary: What to work out before the meeting, how to score packages with several terms, and what authority you have to agree.
practice: 220
objectives:
  - Build a preparation sheet covering issues, priorities, limits and estimates of the other side.
  - Score packages with several terms in a common measure and compare them.
  - Establish who has authority to agree and plan the conversation around it.
terms:
  - term: Issue
    definition: A separate matter on which the parties must agree, such as price, delivery date or warranty.
  - term: Priority
    definition: The relative importance a party gives to each issue.
  - term: Package
    definition: A complete set of terms covering all the issues at once.
  - term: Scoring sheet
    definition: A way of giving each possible term a value in a common measure, so that whole packages can be compared.
  - term: Mandate
    definition: The authority and instructions a negotiator has been given, including what may be agreed without going back.
  - term: Agenda
    definition: The list and order of matters to be discussed.
sources:
  - pon-checklist
  - mit-ocw
  - nara-prologue
  - monticello
  - galinsky-2008
quiz:
  - q: Why should a negotiator list the issues before the meeting?
    options:
      - So that the other side cannot add any.
      - So that price can be discussed alone.
      - So that the meeting can be kept very short.
      - So that terms can be traded against one another and none is given away unnoticed.
    answer: 3
    why: Knowing all the terms in play lets a negotiator exchange them and notice when a change in one affects the value of the whole.
  - q: A package is worth 3,600,000 francs to a seller at a price of 450,000 for 40 sets. Delivering sooner would cost the seller 1,200,000 francs. By how much must the price per set rise to keep the package equally good?
    options:
      - 30,000 francs.
      - 1,200,000 francs.
      - 12,000 francs.
      - 3,000 francs.
    answer: 0
    why: The extra cost of 1,200,000 divided over 40 sets is 30,000 francs a set.
  - q: What did the American envoys in Paris in 1803 do that exceeded their instructions?
    options:
      - They agreed to buy the whole of Louisiana for about 15 million dollars.
      - They declared war on France.
      - They offered less than they had been told to offer for New Orleans.
      - They refused to meet the French minister.
    answer: 0
    why: Their instructions concerned New Orleans and the Floridas, up to about 10 million dollars, but France offered the whole territory.
  - q: Which is the most useful way to study the other side before a meeting?
    options:
      - Assume they want the opposite of everything you want.
      - Ignore them and concentrate on your own speech.
      - Guess their personality from their name.
      - Work out what they need, what their alternatives are and what constraints bind them.
    answer: 3
    why: Understanding their needs, alternatives and constraints helps you predict what they can accept and what you might trade.
  - q: Why should you find out early whether the person across the table can sign?
    options:
      - Because only the signatory is allowed to speak.
      - Because an agent is always dishonest.
      - Because without authority to agree, concessions you make may be reopened by someone else later.
      - Because authority decides the price.
    answer: 2
    why: If the real decision sits elsewhere, you may concede to reach a deal that then has to be approved, and concede again.
---

Many negotiations are decided before anyone sits down. The side that has worked out what it wants, what it can give up, what it will do if talks fail and what the other side probably needs will see openings and traps that the unprepared side misses. Preparation costs a few hours. Its absence can cost the whole value of the deal.

This chapter turns the previous chapter's three figures into a working document, extends it to several issues at once and asks a question often forgotten: who is actually entitled to say yes.

## What a preparation sheet contains

A useful preparation sheet fits on two pages and answers, in writing, a short list of questions. What are we negotiating about, and what are all the issues? What do we care about most? What is our best alternative, and what reservation point follows from it? What is our target and our opening? What do we think the other side cares about, and what are their alternative and limits? What information do we need, and what are we willing to reveal? Who must approve the result?

```diagram
type: flow
caption: The order in which to prepare. Later steps often send you back to earlier ones.
steps:
  - label: Issues
    detail: List every matter that could be part of the deal
  - label: Interests and priorities
    detail: Why each matters, and how much
  - label: Alternative and limit
    detail: What you will do if there is no deal
  - label: The other side
    detail: Their needs, alternatives and constraints, as estimates
  - label: Plan
    detail: Opening, questions, possible trades and who decides
```

The steps are not strictly sequential. Thinking about the other side often reveals an issue you had not listed, and working out your alternative may change your priorities. Write in pencil.

## Issues, interests and priorities

Start by listing every term that could go into an agreement, including those nobody has mentioned yet. For the hotel order the obvious issue is price. Behind it are delivery date, deposit, schedule of payments, type of wood, warranty, installation, what happens if delivery is late, and whether there might be a second order. A negotiator who prepares only the price will give away the rest without noticing.

Next, for each issue, note the interest behind it and how much it matters. A simple way to rank is to ask: if I could improve only one of these terms, which would it be? Then, of the rest, which next? Ranking forces choices that a list of equally "important" items conceals. Nkem's ranking, once she thinks about it, is price first, deposit second, because she borrows to buy timber, delivery third and warranty last, because her joints rarely fail.

## Scoring whole packages

When several terms move at once, intuition fails. Is 440,000 francs with delivery in eight weeks better or worse than 450,000 with delivery in twelve? The way to answer is to express each term in a common measure and add. Money is usually the most convenient.

Nkem's limit of 360,000 francs was calculated for delivery in twelve weeks, a one-year warranty and a 30 per cent deposit. Changes from that baseline have a cost or a benefit that she can estimate. Delivery in eight weeks would require overtime costing about 1.2 million francs. A three-year warranty would add perhaps 320,000 francs of expected repairs. A 50 per cent deposit would save her about 200,000 francs of interest.

```python
SETS = 40
LIMIT = 360_000  # price at which the baseline package matches her alternative


def value_to_nkem(price, weeks, years, deposit):
    gain = (price - LIMIT) * SETS
    if weeks == 8:
        gain -= 1_200_000   # overtime
    if years == 3:
        gain -= 320_000     # expected extra repairs
    if deposit == 50:
        gain += 200_000     # interest no longer paid
    return gain


packages = {
    "A": (450_000, 12, 1, 30),
    "B": (440_000, 8, 1, 30),
    "C": (445_000, 12, 3, 50),
}
for name, terms in packages.items():
    print(name, f"{value_to_nkem(*terms):>10,}")
```

```text
A  3,600,000
B  2,000,000
C  3,280,000
```

The score is zero for a package exactly as good as her alternative, so any positive figure is better than no deal. Package B, though its price is only 10,000 francs lower than A's, is worth 1.6 million francs less to her because of the overtime.

The sheet also answers the reverse question: what price would make a different package as attractive as A? The same function, turned around, gives the figure.

```python
def price_to_match(target_value, weeks, years, deposit):
    extra = value_to_nkem(LIMIT, weeks, years, deposit)  # effect of the terms alone
    return LIMIT + (target_value - extra) / SETS


for name, (_, weeks, years, deposit) in packages.items():
    print(name, f"{price_to_match(3_600_000, weeks, years, deposit):,.0f}")
```

```text
A 450,000
B 480,000
C 453,000
```

She now knows that she is indifferent between 450,000 francs with the baseline terms, 480,000 with early delivery and 453,000 with the long warranty and large deposit. Chapter 6 shows why offering these three together can be powerful.

Two cautions apply. The numbers are estimates, and an estimate of 1.2 million francs of overtime could easily be wrong by a few hundred thousand. Test whether your choice would change if it were. And some terms have values that money captures badly, such as the effect on a reputation. Note them beside the score rather than forcing them into it.

## Studying the other side

Now do the same for the other party, knowing that you are guessing. What problem are they solving? What would happen to them if talks failed? Who judges their performance, and on what? What constraints bind them, such as a budget, a policy or a deadline? What do they know about you?

For Eyong, Nkem can reasonably guess that he has a budget approved by someone above him, that the December season matters, that he has compared prices and that a breakdown during the season would be embarrassing. She cannot know his limit. She can prepare questions that will help her estimate it: "What made you look beyond the importers?" "What happens if the rooms are not ready by December?"

Experiments by Adam Galinsky and colleagues found that negotiators who took the other side's perspective, working to understand their interests, thoughts and likely behaviour, did better at finding agreements and creating value than those who were asked to feel what the other side felt. Perspective-taking is a thinking task, not a concession. It can be practised by writing the other side's preparation sheet as they might write it.

## Gathering information before you meet

Much of what a negotiator needs can be learned without asking the other side. Prices are often public or can be found by asking two or three suppliers. People who have dealt with the other party can say how they pay, how they behave when something goes wrong and how long their approvals take. An organisation's calendar reveals pressures: a school buys desks before the year begins, a hotel renovates before its busy season, a company spends its budget before the financial year closes. Published contracts, tender notices and trade associations show what terms are usual.

Gather information that could change a decision, and stop when more would not. Nkem does not need the hotel group's accounts. She does need to know whether it pays its suppliers on time, because a late payer is worth less than the price on paper, and whether it has bought locally before, because that shows how much experience it has with the delays of a small workshop.

Information has to be obtained lawfully and fairly. Asking a supplier for its published price is ordinary diligence. Persuading a former employee of the other side to disclose its confidential limit is something else, and may breach a contract or the law. The test is whether you would be willing for the other side to know how you found out.

Rehearsal completes the research. Ask a colleague to play the other side, using the sheet you wrote for them, and to push where you are weakest. Practise the hard moments: stating your figure without apologising for it, hearing a low counter-offer without reacting, saying that you need to check before agreeing. Ten minutes of rehearsal usually reveals an argument you cannot support or a question you have no answer to, while there is still time to fix it.

## Authority and mandate

Before discussing terms, establish who can agree to them. A purchasing manager may negotiate but need a director's signature above a certain sum. A union representative must take an offer back to the members. A government delegation may be bound by written instructions. Your **mandate** is what you may agree to without returning for approval; theirs is what they may.

The question matters for two reasons. First, if the other side cannot commit, any concession you make may be treated as a new starting point by whoever can. Second, a negotiator who exceeds a mandate may bind no one, or may bind someone who did not want to be bound.

> [!CASE] Paris, April 1803
> Robert Livingston, the American minister in France, and James Monroe, sent to join him, had instructions drafted by James Madison and approved by President Jefferson. They could offer up to about 10 million dollars for New Orleans and some or all of the Floridas, so that American farmers could ship their produce down the Mississippi. On 11 April 1803, the day before Monroe arrived, the French minister Talleyrand told Livingston that France would sell the whole of Louisiana. On 30 April the envoys agreed to buy it for about 15 million dollars, well beyond what they had been told to do. Waiting for new instructions across the Atlantic would have taken months, and the offer might not have survived them. Jefferson accepted the result despite doubts about his constitutional power, and the Senate approved the treaty that October.
>
> The episode shows both sides of the problem. Instructions written before talks cannot foresee every opportunity, and negotiators sometimes have to judge whether their principal would want them to take one. They also take a risk: had their government refused, the envoys and the French would have had an agreement that did not bind.

In ordinary business the remedy is simple. Ask early and politely, "Who else needs to agree to this?" Agree what happens if approval is refused. And find out your own mandate before you need it, including what you may trade and what you must not.

## Planning the conversation

The sheet ends with a plan. Decide whether you will make the first offer and, if so, what it will be; Chapter 4 helps with this. List the questions you want answered and the information you will volunteer. Think about which issues to raise together: discussing one at a time invites a contest on each, while discussing several together allows trades. Choose where and how to talk, in person, by telephone or in writing, with the advantages of each in mind.

Plan also what you will do if something unexpected happens: a surprise demand, a new person in the room, a statement that the offer expires today. A sentence prepared in advance, such as "I will need to check that and come back to you tomorrow," prevents a hasty answer.

Keep a short version of the sheet in front of you during the meeting and note what you learn beside each estimate. Afterwards, compare what happened with what you predicted. Were their priorities what you guessed? Did your limit hold, and should it have? Over several negotiations these notes become a record of your own habits, which is more useful than any general advice.

| Issue | Nkem's rank | Her opening | Her limit | Guess about Eyong |
| --- | --- | --- | --- | --- |
| Price per set | 1 | 495,000 | 360,000 | Budget matters; limit unknown |
| Deposit | 2 | 50 per cent | 30 per cent | Finance may resist |
| Delivery | 3 | 12 weeks | 8 weeks at a price | Very important to him |
| Warranty | 4 | 1 year | 3 years at a price | Probably matters to him |

The table also suggests an order of concessions. If Nkem has to move, she should give first where a change costs her little and may matter to him, such as the warranty, and ask for something in return where the change matters to her, such as the deposit. Deciding this at home is far easier than deciding it while someone waits for an answer. Write beside each possible concession what you will ask for in exchange, so that no term is surrendered without at least a request.

## Exercises

1. Prepare a one-page sheet for a real or realistic negotiation with at least four issues.
2. Rank your issues by asking which single improvement you would choose first, then second, and so on. Note where the ranking surprised you.
3. In the scoring example, suppose overtime cost only 600,000 francs. What price would make package B as good as A?
4. Write the other side's sheet for your negotiation as they might write it. Mark each entry as known, likely or guessed.
5. Identify who must approve an agreement on each side of your negotiation, and what each may decide alone.

## Summary

Preparation lists every issue, ranks them, fixes the alternative and limit, sets a target and estimates the other side. Scoring packages in a common measure shows which combinations are better and what price each change is worth. Taking the other side's perspective helps to predict what they can accept. Knowing each side's mandate prevents concessions to someone who cannot agree. A written plan, checked against what actually happens, improves with each use.
