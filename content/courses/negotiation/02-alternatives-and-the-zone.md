---
title: Alternatives, Limits and the Zone of Agreement
summary: Your best alternative to a deal, the reservation point that follows from it, and the range in which an agreement can exist.
practice: 210
objectives:
  - Identify your best alternative to a negotiated agreement and turn it into a reservation point.
  - Work out whether a zone of possible agreement exists and how a price divides it.
  - Improve your alternatives and estimate the other side's with appropriate caution.
terms:
  - term: BATNA
    definition: Best alternative to a negotiated agreement, the most attractive thing a party will do if this negotiation fails.
  - term: Reservation point
    definition: The least favourable terms a party will accept, at which it is indifferent between agreeing and using its alternative.
  - term: Target
    definition: The terms a party aims for, ambitious but defensible, set above its reservation point.
  - term: Zone of possible agreement
    definition: The range of terms that both parties prefer to their alternatives, often shortened to ZOPA.
  - term: Surplus
    definition: The amount by which an agreement is better than a party's reservation point.
  - term: Expected value
    definition: The average of the possible outcomes of an uncertain choice, each weighted by its probability.
sources:
  - pon-batna
  - pon-zopa
  - pon-checklist
  - brett-1996
quiz:
  - q: A seller's best alternative is a firm order that would earn a profit of 1,000,000 francs. The current order would cost 4,000,000 francs to fill. What is the lowest price at which the seller should accept the current order, other things being equal?
    options:
      - 1,000,000 francs.
      - 4,000,000 francs.
      - 5,000,000 francs.
      - 3,000,000 francs.
    answer: 2
    why: The price must cover the cost and at least match the profit given up, so 4 million plus 1 million.
  - q: A buyer will pay at most 90,000 francs and a seller will accept no less than 100,000. What follows?
    options:
      - The buyer must pay at least 100,000 francs.
      - The fair price is 95,000 francs.
      - The seller should concede to 90,000 francs.
      - There is no zone of agreement on price alone, so they should part or change what is being traded.
    answer: 3
    why: No price satisfies both limits. Agreement needs either a change in the terms of the deal or a change in an alternative.
  - q: What is the main difference between a target and a reservation point?
    options:
      - A target is secret and a reservation point is announced.
      - A target applies to buyers and a reservation point to sellers.
      - A target is what you aim for; a reservation point is the worst you will accept.
      - They are two names for one number.
    answer: 2
    why: Aiming only for your limit invites a poor result, so the two must be kept separate.
  - q: In the chapter's example, the seller's reservation price is 360,000 francs and the buyer's is 480,000 francs. At a price of 420,000, how is the surplus on each set divided?
    options:
      - All of it goes to the seller.
      - 40,000 to the seller and 80,000 to the buyer.
      - 60,000 to each.
      - 80,000 to the seller and 40,000 to the buyer.
    answer: 2
    why: The seller gains 420,000 minus 360,000 and the buyer 480,000 minus 420,000, which is 60,000 each.
  - q: Which action most directly strengthens a negotiator's position?
    options:
      - Stating a firm bottom line early.
      - Speaking more than the other side.
      - Securing a second real offer before the meeting.
      - Raising the target after each concession.
    answer: 2
    why: A better alternative raises the reservation point and makes walking away credible.
---

Before she answers Mr Eyong's first request, Nkem needs to know one thing that he does not: what she will do if they fail to agree. Without that knowledge she cannot judge any offer. A price of 400,000 francs a set is excellent if her other choices are poor and unacceptable if they are good. Her feelings about the number will not tell her which.

This chapter builds the small set of tools that answers the question: the alternative, the limit that follows from it, and the range in which agreement is possible.

## Alternatives: what you do if you fail

Fisher and Ury gave the idea its usual name, the **BATNA**, or best alternative to a negotiated agreement. It is the most attractive course open to you if this negotiation ends without a deal. It is not a wish, and it is not a second demand. It is an action you could actually take: sell to another customer, buy from another supplier, keep your present job, go to court, do nothing.

The word "best" matters. Nkem may have several alternatives: take a set of smaller orders, lend two carpenters to a relative's workshop, or close for a fortnight. Only the most attractive counts, because it is the one she would choose. The word "alternative" matters too. A BATNA lies outside the negotiation. "I could ask for less" is not an alternative to negotiating with Eyong; it is a concession within it.

Finding the best alternative is work. It means listing possibilities, finding out what each would really yield and how likely it is, and choosing among them. Many negotiators skip this and rely instead on a **bottom line** chosen by feel, often a round number or the price they last received. Such a line has two faults. It does not change when circumstances change, and it cannot be checked. A limit derived from a real alternative can.

## From an alternative to a reservation point

An alternative is a course of action. To use it at the table you turn it into a number or a set of terms: the **reservation point**, also called the reservation price or walk-away point. It is the deal at which you would be indifferent between agreeing and taking your alternative. Anything better, you accept; anything worse, you refuse.

For Nkem the conversion is direct. The order would cost her 300,000 francs a set, or 12 million francs for forty sets. Turning it down would leave the workshop free for other work, mostly smaller orders, but she cannot be sure how many will come. Her best judgement is that there is a 70 per cent chance they will earn her 3 million francs and a 30 per cent chance they will earn only 1 million. The **expected value** of that alternative weights each result by its chance.

```python
cost_per_set = 300_000
sets = 40

# Profit from the smaller orders, with the chance of each result
alternative = [(0.7, 3_000_000), (0.3, 1_000_000)]
expected_profit = sum(p * profit for p, profit in alternative)

reservation = cost_per_set + expected_profit / sets
print(f"Expected profit from the alternative: {expected_profit:,.0f}")
print(f"Reservation price per set: {reservation:,.0f}")
```

```text
Expected profit from the alternative: 2,400,000
Reservation price per set: 360,000
```

At 360,000 francs a set, Eyong's order earns exactly what she expects to earn without it. Below that, she would be working for less than she could get elsewhere.

The calculation is a starting point, not the whole answer. Expected value treats a certain 2.4 million and an uncertain average of 2.4 million as equal. If a bad month would leave Nkem unable to pay her carpenters, she may reasonably prefer the certainty of Eyong's order and accept slightly less than 360,000. Money is also not the only consideration. A large order ties up the whole workshop; regular customers may go elsewhere. A hotel group that pays late is worth less than the figure suggests. Each of these can be estimated and added, and the discipline of estimating them is itself valuable, even when the estimates are rough.

Eyong's conversion runs the other way. His alternative is the importer at 470,000 francs a set. But the importer offers a fourteen-week wait and no local repairs. If he judges that Nkem's faster delivery and repair service are worth about 10,000 francs a set to him, his reservation price for her furniture is 480,000. A buyer's limit is a maximum, a seller's a minimum.

## The zone of possible agreement

Put the two limits side by side. Nkem will accept no less than 360,000; Eyong will pay no more than 480,000. Every price from 360,000 to 480,000 is better for both than no deal. That range is the **zone of possible agreement**.

```diagram
type: layers
caption: Where each price falls. Agreement is possible only in the middle band.
layers:
  - label: Above 480,000 francs
    detail: Eyong does better with the importer and walks away
  - label: From 360,000 to 480,000 francs
    detail: Both do better with a deal than without one
  - label: Below 360,000 francs
    detail: Nkem does better with smaller orders and walks away
```

If Eyong's limit had been 340,000, there would be no zone: no price could satisfy both. Negotiators sometimes call this a negative bargaining zone. Persisting with price alone in that case wastes time, and pressure may produce a deal that one side later regrets.

A price inside the zone divides the gain from agreeing. The difference between the price and the seller's reservation point is the seller's **surplus**; the difference between the buyer's reservation point and the price is the buyer's. Together they always equal the width of the zone.

```python
low, high, sets = 360_000, 480_000, 40

for price in (380_000, 420_000, 460_000):
    seller = (price - low) * sets
    buyer = (high - price) * sets
    print(f"{price:,}  seller gains {seller:>9,}  buyer gains {buyer:>9,}  total {seller + buyer:,}")
```

```text
380,000  seller gains   800,000  buyer gains 4,000,000  total 4,800,000
420,000  seller gains 2,400,000  buyer gains 2,400,000  total 4,800,000
460,000  seller gains 4,000,000  buyer gains   800,000  total 4,800,000
```

The total stays at 4.8 million francs whatever the price. The price decides only how it is shared. That is the distributive core of the negotiation, and it explains why price talk can feel like a contest: within the zone, it is one. Later chapters show how the total itself can be made larger.

In real negotiations neither side knows the other's limit, so neither knows the width of the zone. Each offer is partly a probe. A negotiator who reveals a reservation point too early invites the other side to offer exactly that, taking the whole surplus. Keeping the limit private is normal and honest. Lying about it is a different matter, which Chapter 11 examines.

## Improving your alternative

The reservation point follows from the alternative, so the most reliable way to improve your position is to improve what you will do if you fail. Before meeting Eyong again, Nkem might ask a school that enquired last year whether it still needs desks, or confirm that a regular customer will place its usual order. Each real possibility raises what she can expect without him, and with it her reservation price.

Experiments support the effect. In studies by Jeanne Brett, Robin Pinkley and Ellen Jackofsky, negotiators who had an alternative obtained better individual results and a larger share of the joint outcome than those without one. Having an alternative combined with a specific goal helped further, although the same combination also made impasse more frequent: a stronger hand makes refusing easier, sometimes too easy.

> [!CASE] One supplier
> For three years Nkem has bought all her iroko from a single timber merchant. When he announces a 20 per cent rise, she finds that she has no reservation point worth the name: without his wood she cannot fill her orders, so almost any price is better than refusing. In the following months she buys trial loads from a second merchant in Foumban and tests sapele for the parts of a bed that carry less weight. The next time the first merchant proposes a rise, she can say truthfully that she would move part of her purchases elsewhere. Nothing about her manner has changed. Her alternative has, and the conversation is different.

The same logic applies to employees, buyers and governments. Work done before the meeting to create options usually yields more than cleverness during it. It also protects against a common trap, the influence of **sunk costs**. After weeks of talks it is tempting to accept poor terms because so much time has been spent. The time is gone whether you agree or not. The only question is whether the terms now on offer beat your alternative now.

## Estimating the other side

Your own limit you can calculate. The other side's you must estimate. Ask what they will do if this fails, what that would cost them and what constraints bind them. Useful sources include published prices, other suppliers and customers, the trade's usual practice, and the other party's own statements, read with care. Nkem can find out what importers in Douala charge and how long shipments take. She cannot know whether Eyong already holds a quotation, but she can ask what other options he is considering and notice how he answers.

Give estimates as ranges. "His limit is probably between 450,000 and 500,000" is more honest than a single figure and reminds you to keep testing it. Revise the range as you learn: each concession, question and objection carries information.

## Aiming above the limit

A reservation point says when to stop. It does not say what to seek. That is the job of a **target**, a figure that is ambitious but that you can justify. Nkem might set 450,000 francs, noting that the importer charges more and offers less. A negotiator who thinks only of the limit tends to settle just above it, because any offer that clears it feels acceptable. One who has a specific and reasonable target tends to ask for more and concede more slowly.

Keep the three figures distinct and written down.

| Figure | Nkem | Eyong |
| --- | --- | --- |
| Opening offer | To be chosen | To be chosen |
| Target | 450,000 | 390,000 |
| Reservation point | 360,000 | 480,000 |
| Alternative | Smaller orders | The Douala importer |

The preparation advice published by Harvard's Program on Negotiation runs in the same order: identify your own alternative, target and reservation point, then estimate the other side's, then check whether the ranges overlap.

## Limits when there are several issues

A single price makes the limit easy to state. Most agreements have several terms, and then the reservation point is not one number but the boundary of all the packages that are just as good as the alternative. Nkem would accept 360,000 francs for delivery in twelve weeks, but delivery in eight would require overtime and so a higher figure. A longer warranty would raise it too, a larger deposit would lower it slightly. A negotiator who fixes a limit on price alone can be led across the real limit one term at a time: the price holds while the delivery date, the warranty and the payment terms each move a little against them.

The remedy is to express every term that can change in a common measure, usually money, and to judge a proposal by the total. Chapter 3 builds such a scoring sheet. Some limits resist conversion. A firm may refuse to work without a written contract, and a person may refuse to work on a day of worship, whatever the price. Write these down as separate conditions, so that they are not traded away by accident.

Limits also move during a negotiation, and they should move for reasons. If a school confirms a large order halfway through the talks with Eyong, Nkem's alternative has improved and her reservation price should rise. If her timber merchant cuts his price, her costs fall and the limit should fall with them. What should not move the limit is fatigue, irritation, or the wish to have something to show for the meetings.

## When there is no zone

If there is no overlap on price, you have three choices. You can leave, which may well be right. You can improve an alternative, which changes your own limit. Or you can change what is being traded. Suppose Eyong could pay no more than 340,000. A simpler design, sapele instead of iroko, delivery after the busy season or forty sets made over two years might each lower Nkem's cost or raise the value to him enough to open a zone. The limits are not fixed facts of nature. They belong to a particular set of terms, and new terms bring new limits.

## Exercises

1. Choose a negotiation you expect to face. List your alternatives, estimate what each would yield and identify your BATNA.
2. Convert it into a reservation point. Note at least two factors besides price that the number does not capture, and estimate their value.
3. In the expected value example, change the chance of the good result to 40 per cent. What is Nkem's reservation price now?
4. A buyer's limit is 2,000,000 francs and a seller's is 1,700,000. They agree at 1,850,000. State each side's surplus and the width of the zone.
5. Name one thing you could do this week to improve your alternative in a negotiation you face.

## Summary

Your best alternative to agreement determines your reservation point, the worst terms you should accept. Where the two sides' reservation points overlap there is a zone of possible agreement, and a price within it divides a fixed total into each side's surplus. Improving your alternative strengthens your position more surely than anything said at the table. A target above the limit guides what you seek. When no zone exists on the current terms, leave, strengthen your alternative or change what is being traded.
