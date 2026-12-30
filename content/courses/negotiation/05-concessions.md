---
title: Concessions and Claiming Value
summary: How to move from an opening towards agreement, what patterns of concession say, and what theory tells us about patience and fairness.
practice: 230
objectives:
  - Plan a pattern of concessions that keeps you above your limit and signals where you stand.
  - Use reciprocity, deadlines and patience without being exploited by them.
  - Explain what bargaining theory and experiments predict about how a surplus is divided.
terms:
  - term: Concession
    definition: A change to an offer in the other side's favour.
  - term: Reciprocity
    definition: The expectation that a concession or favour will be answered with one in return.
  - term: Impasse
    definition: A state in which neither side will move and no agreement is reached.
  - term: Discount factor
    definition: A number between 0 and 1 expressing how much a gain is worth if it arrives one round later.
  - term: Ultimatum game
    definition: An experiment in which one player proposes a split of a sum and the other accepts it or leaves both with nothing.
  - term: Nash bargaining solution
    definition: The division that maximises the product of the two sides' gains over what they get without agreement.
sources:
  - cialdini-replication
  - rubinstein-1982
  - henrich-2001
  - nash-1950
  - pon-hardball
quiz:
  - q: A seller concedes 25,000, then 14,000, then 8,000, then 4,000. What does this pattern usually suggest to the buyer?
    options:
      - The seller has no limit.
      - The seller is approaching a limit and has little left to give.
      - The seller will soon make a much larger concession.
      - The seller did not understand the first offer.
    answer: 1
    why: Steadily shrinking concessions read as the approach to a floor.
  - q: Why is it risky to agree at once to "split the difference"?
    options:
      - It is never fair.
      - It is forbidden in formal negotiations.
      - The midpoint may reflect extreme anchors and lie beyond your limit or far from any standard.
      - It always favours the person who did not propose it.
    answer: 2
    why: A midpoint is only as fair as the two numbers it sits between.
  - q: In the alternating offers model of Rubinstein, what tends to happen to the more patient side?
    options:
      - It receives a larger share of the surplus.
      - It receives a smaller share because it waits.
      - It cannot make offers.
      - Its share is unaffected.
    answer: 0
    why: A side that loses less by waiting can hold out, and the other side anticipates this.
  - q: What did experiments with the ultimatum game in fifteen small-scale societies show?
    options:
      - Every society divided the money equally.
      - Every society offered the smallest possible amount.
      - No offers were ever rejected anywhere.
      - Behaviour varied widely between societies and did not fit the model of pure self-interest.
    answer: 3
    why: Offers and rejections differed considerably, and no society behaved as the self-interest model predicts.
  - q: In the door-in-the-face procedure studied by Cialdini and colleagues, why were people more willing to agree to the second request?
    options:
      - The second request was larger than the first.
      - The retreat from a large request to a smaller one looked like a concession that invited one in return.
      - They were paid for agreeing.
      - They had not heard the first request.
    answer: 1
    why: The researchers explained the effect by reciprocal concessions, a form of the norm of reciprocity.
---

The openings are on the table: 495,000 francs a set from Nkem, 380,000 from Mr Eyong. Somewhere between them, if anywhere, is a deal. Getting there involves a sequence of moves, each of which gives up something and says something. This chapter deals with that distributive part of the negotiation, where a gain for one is a loss for the other.

## Concessions carry information

A concession changes the offer, and it also tells the other side about the limit behind it. Three features are read: how large it is, how quickly it comes and how each compares with the last. A large, quick concession suggests that there is much more to give. A series of small and shrinking ones suggests that the speaker is near a floor.

Suppose Nkem moves in this way.

```python
offers = [495_000, 470_000, 456_000, 448_000, 444_000]

for earlier, later in zip(offers, offers[1:]):
    print(f"{earlier:,} -> {later:,}  gave up {earlier - later:,}")
```

```text
495,000 -> 470,000  gave up 25,000
470,000 -> 456,000  gave up 14,000
456,000 -> 448,000  gave up 8,000
448,000 -> 444,000  gave up 4,000
```

Each step is smaller than the one before. Eyong can reasonably infer that she will not go much below 440,000, although her limit is in fact 360,000. The pattern communicates a floor that is higher than the real one, which is the legitimate purpose of a planned series.

| Pattern | What it tends to say | Risk |
| --- | --- | --- |
| Large first step, then small ones | The opening was padded, the floor is near | The other side discounts your next opening |
| Equal steps | There is a regular amount left to give each time | They keep pushing for one more step |
| Shrinking steps | Approaching a limit | Needs discipline near the end |
| No movement at all | Take it or leave it | Impasse, or damage to the relationship |

Good practice follows from the table. Make your first concessions moderate. Make later ones smaller. Never concede twice in a row without a reply, which is bidding against yourself. And attach each concession to a reason or a condition: "I can come to 470,000 if the deposit is half." A concession given for nothing teaches the other side that waiting pays.

## Presenting a concession

A concession that goes unnoticed earns nothing. Say what you are giving and what it costs you: "To meet your date I will have to pay my carpenters for Saturdays, and I am prepared to do that." Name what you expect in return, and pause before adding anything. Concessions presented as trivial ("Fine, call it 470,000") are received as trivial and invite a request for more.

Timing matters as well. A concession offered in the first minute, before the other side has asked, suggests that the opening was not serious. One offered after their reasons have been heard and answered seems a response to them. And when you accept an offer of theirs, do not accept too eagerly. A buyer whose first low figure is accepted instantly may conclude that they should have offered less and may leave unhappy with a good price. A short pause, a question about one detail and then agreement serve both sides.

```diagram
type: cycle
caption: A disciplined exchange of concessions. Each turn includes a reason and a request.
steps:
  - label: Listen
    detail: Let them state and explain their move
  - label: Test
    detail: Compare it with your limit, target and standards
  - label: Respond
    detail: Give a little, say why, and ask for something in return
  - label: Wait
    detail: Do not concede again until they have answered
```

## Trading rather than giving

The cheapest concession is one that matters much to the other side and little to you, and the best is one exchanged for something that matters much to you. Before conceding on price, ask whether another term would serve. If Eyong's finance department limits the unit price, Nkem might hold the price and include delivery to each room, which costs her little on site and saves him hiring porters. If her problem is cash for timber, she might accept a slightly lower price for a larger deposit.

Make concessions conditional in their wording: "If you can pay half on signing, then I can include installation." The "if" attaches the gift to a return. Without it, the offer is simply a new starting point from which the next request will be made.

Keep a written list of what has been conceded and what has been received. In a long negotiation it is easy to forget that the warranty was extended two meetings ago and to offer it again as though it were new. It also helps when someone else must approve the result and asks what was obtained for each thing given.

## Reciprocity

People feel that a concession should be answered. The norm is strong enough to be used deliberately.

> [!CASE] A request refused, then a smaller one
> In a study published in 1975, Robert Cialdini and colleagues asked some people to volunteer as counsellors to young offenders for two hours a week for two years. Almost none would agree. The researchers then asked the same people to do something much smaller: chaperone a group of the young people on a single trip to the zoo. A second group was asked only the smaller favour. People who had first refused the large request agreed to the small one more often than those who were asked only the small one. The authors argued that the retreat looked like a concession, which called for a concession in return. A direct replication published in 2021 found compliance rates similarly high.

The same mechanism operates at the table. An extreme opening followed by a retreat can make the retreat feel generous even though it ends where the speaker intended. The defence is to judge each offer against your limit and the standards that apply, not against the other side's earlier figure. A move from 380,000 to 400,000 is not generous merely because it is movement.

Reciprocity is also useful and fair when it is honest. Trading concessions step for step, with each side giving something it can afford, builds confidence that the other side is negotiating seriously.

## Splitting the difference

Near the end, one party often proposes meeting halfway. It sounds fair, and sometimes it is. When both openings were reasonable and the gap is small, splitting it saves time and costs little. It is risky when the openings were not equally reasonable, since the midpoint then rewards whoever was more extreme. It is also risky when it becomes a habit: if the other side knows you will split, they will move their opening to shift the midpoint.

Before accepting, check the proposed figure against your limit, your target and an objective standard. If it passes, accept it for those reasons. If not, offer a different figure with a reason, or trade something other than price.

## Time and patience

Time has a cost, and the costs are rarely equal. Eyong's approaching season makes delay expensive for him. Nkem's carpenters will sit idle if no order comes, which makes delay expensive for her. The economist Ariel Rubinstein showed in 1982 what follows when two fully rational sides alternate offers over a shrinking prize. Let each side value a gain one round later at a fraction of its present value, its **discount factor**. Then there is a unique equilibrium: agreement at once, with the first mover's share equal to (1 − δ₂) / (1 − δ₁δ₂), where δ₁ is the first mover's factor and δ₂ the other's.

```python
def first_mover_share(first, second):
    """Share of the surplus won by whoever offers first, with alternating offers."""
    return (1 - second) / (1 - first * second)


surplus = 4_800_000
cases = [("both patient", 0.99, 0.99), ("both impatient", 0.80, 0.80),
         ("seller patient", 0.99, 0.80), ("buyer patient", 0.80, 0.99)]

for label, seller, buyer in cases:
    share = first_mover_share(seller, buyer)
    print(f"{label:<15} seller {share * surplus:>10,.0f}  buyer {(1 - share) * surplus:>10,.0f}")
```

```text
both patient    seller  2,412,060  buyer  2,387,940
both impatient  seller  2,666,667  buyer  2,133,333
seller patient  seller  4,615,385  buyer    184,615
buyer patient   seller    230,769  buyer  4,569,231
```

When both are patient the split is nearly even. When one side can wait far longer than the other, it takes most of the surplus. The model makes strong assumptions, including complete knowledge of each other's patience, and real talks are messier. Its lesson survives: whatever lowers your cost of waiting raises your share, and a deadline that binds only you weakens you.

Deadlines concentrate concessions near the end. Keep two questions in mind when one is announced. Is it real, and what happens to each side if it passes? An offer that "expires tonight" may be a genuine constraint or a device to stop you comparing alternatives. Asking why, and offering to respond by a stated time, often reveals which.

## Fairness is not optional

A purely self-interested bargainer would accept any offer better than nothing. People do not. In the ultimatum game, a proposer divides a sum and a responder either accepts the split or rejects it, leaving both with nothing. Joseph Henrich and colleagues ran it in fifteen small-scale societies around the world. Average offers ranged from 26 to 58 per cent of the sum, rejection rates differed widely between societies, and no society behaved as the model of pure self-interest predicts. Among the Machiguenga of Peru, offers averaged about 26 per cent and were rarely rejected; elsewhere low offers were often turned down.

For a negotiator this means two things. An offer that is profitable for the other side can still be refused if they regard it as insulting. And what counts as fair depends partly on local norms, so it pays to learn them rather than assume your own.

## A benchmark for the split

John Nash proposed in 1950 a rule for how two rational parties should divide a surplus, derived from a few reasonable conditions. His solution is the division that maximises the product of the two sides' gains over what each gets without a deal. When both value money equally and straightforwardly, it splits the surplus down the middle. When one side is more cautious, preferring a smaller sure gain to a risky larger one, it receives less.

```python
def nash_price(seller_value, low=360_000, high=480_000, step=1_000):
    prices = range(low, high + 1, step)
    return max(prices, key=lambda p: seller_value(p - low) * (high - p))


print(f"{nash_price(lambda gain: gain):,}")
print(f"{nash_price(lambda gain: gain ** 0.5):,}")
```

```text
420,000
400,000
```

The first line treats each franc alike and gives the midpoint of the zone. The second lets each extra franc matter less to the seller than the one before, which is how cautious people tend to behave, and the price falls to 400,000. Caution is expensive in bargaining, which is one more reason to improve your alternative so that a failed talk would hurt less.

The benchmark is not a prediction about any one meeting. It shows what an even-handed division looks like and how attitudes to risk move it.

## Reading their concessions

The same logic applies in reverse. Watch how the other side moves, and write the figures down. If Eyong goes from 380,000 to 400,000, then to 415,000, then to 422,000, his steps are shrinking and he is probably near the limit he has in mind, or wants you to think so. If he jumps by 40,000 after a long refusal, something has changed: perhaps his deadline has moved closer, perhaps another supplier has let him down, or perhaps he had room all along. A sudden large move is a reason to ask a question before answering with one of your own.

Do not infer too much from a single step. Some people concede in large amounts because they dislike bargaining; others come from trades where many small steps are expected. Compare each concession with what you know of their alternative and constraints, and revise your estimate of their limit as a range.

## Knowing when to stop

Concessions end in agreement or at your limit. When you reach a final figure, say so plainly, explain why, and mean it. A "final offer" followed by another concession destroys the meaning of every later statement. If the other side will not meet it, leave the door open: "I cannot do it at this price. If your dates change or you can take fewer pieces, call me." Many agreements are reached days after a talk that seemed to have failed, once each side has looked again at its alternative.

## Exercises

1. Write a concession plan from your opening to your target in four steps, with a condition attached to each.
2. Change the offers in the first example so that every step is equal. How would you expect the other side to respond?
3. In the alternating offers example, set both discount factors to 0.90. What share does the first mover take?
4. Someone proposes splitting the difference between your reasonable opening and their extreme one. Write your reply.
5. Describe a deadline you have faced. Was it real, and what would have happened if it had passed?

## Summary

Concessions reveal information through their size, timing and pattern, so plan them, shrink them and attach conditions. Reciprocity encourages movement but can be manufactured, and halfway is fair only between fair numbers. Bargaining theory shows that patience and strong alternatives raise a side's share, experiments show that offers seen as unfair are often refused, and Nash's solution gives a benchmark for an even-handed split that shifts against the more cautious side.
