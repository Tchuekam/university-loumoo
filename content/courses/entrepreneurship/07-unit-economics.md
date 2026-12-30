---
title: Unit Economics
summary: Working out whether each sale makes money, how many sales cover fixed costs and whether the cost of winning a customer is ever recovered.
practice: 170
objectives:
  - Calculate contribution per unit, contribution margin and break-even volume.
  - Estimate customer acquisition cost, retention and lifetime value and state the assumptions.
  - Use payback period and sensitivity analysis to find the weakest link in a model.
  - Recognise when growth would make losses larger rather than smaller.
terms:
  - term: Variable cost
    definition: A cost that rises with each unit sold, such as produce or a delivery fee.
  - term: Fixed cost
    definition: A cost that does not change with sales over a period, such as a salary or rent.
  - term: Contribution margin
    definition: Contribution divided by price, showing the share of each sale left after variable costs.
  - term: Break-even volume
    definition: The number of units at which total contribution equals fixed costs.
  - term: Customer acquisition cost
    definition: The money and time spent to win a new paying customer.
  - term: Retention
    definition: The share of customers who continue to buy after a period.
  - term: Customer lifetime value
    definition: The contribution expected from a customer over the time they remain.
  - term: Payback period
    definition: The time it takes for a customer's contribution to repay the cost of acquiring them.
sources:
  - openstax-ent
  - skok-saas
  - moviepass-sec
  - moviepass-fortune
  - moviepass-variety
quiz:
  - q: Fixed costs are 240,000 FCFA a month and each box contributes 2,400 FCFA. What is the monthly break-even volume?
    options:
      - 24 boxes
      - 100 boxes
      - 240 boxes
      - 576 boxes
    answer: 1
    why: 240,000 divided by 2,400 is 100.
  - q: A customer buys 3 boxes a month, each contributing 2,400 FCFA, and stays 8 months on average. What is their lifetime value on this simple basis?
    options:
      - 19,200 FCFA
      - 57,600 FCFA
      - 144,000 FCFA
      - 7,200 FCFA
    answer: 1
    why: 2,400 times 3 times 8 equals 57,600.
  - q: Acquiring a customer costs 12,000 FCFA and they contribute 7,200 FCFA a month. What is the payback period?
    options:
      - About 1.7 months
      - 6 months
      - 12 months
      - 0.6 months
    answer: 0
    why: 12,000 divided by 7,200 is about 1.7 months.
  - q: If each sale loses money before fixed costs, what happens as sales grow?
    options:
      - Profit appears automatically
      - Cash increases
      - Fixed costs disappear
      - Losses grow with each additional sale
    answer: 3
    why: A negative contribution means every unit adds to the loss.
  - q: Why should lifetime value be treated with caution?
    options:
      - It is always wrong
      - It depends on guesses about retention that early ventures have little data for
      - It cannot be calculated
      - It ignores price
    answer: 1
    why: A small change in retention changes the figure greatly.
---

A venture can have eager customers and still lose money on every one of them. Unit economics asks whether the sale of one unit, or the relationship with one customer, is worth more than it costs. The answers determine whether growth helps or hurts.

## Variable and fixed costs

A **variable cost** rises with each unit sold. For a box it includes produce, packaging, delivery by rider or fuel, mobile money fees and an allowance for spoiled or refused items. A **fixed cost** stays much the same over a period whether you sell ten boxes or two hundred: a phone plan, a storage space, a salary, insurance, a licence. Some costs are mixed, rising in steps: one rider can carry perhaps a certain number of boxes, and the next box needs a second rider.

Be careful to include the founders' own time. Unpaid labour can hide a loss. Even if Nadia and Tobi take no salary yet, writing down what an employee would cost to do their work shows what the business must eventually pay.

## Costs that move in steps

Few real costs are perfectly variable or perfectly fixed. A rider can carry only so many boxes in an evening; beyond that, you need a second rider, and the cost jumps. A cold-storage space holds a certain number of crates. A spreadsheet works for fifty orders and fails for five hundred. When you plan growth, list the capacity of each resource and the volume at which it must be bought again.

Step costs matter because the most profitable volume is often just below a step, and the first weeks after a step can lose money. A founder who plans for 130 boxes should know whether the second rider arrives at 120 or at 200.

## Contribution and margin

**Contribution per unit** is price minus variable cost per unit. **Contribution margin** expresses it as a share of price.

$$\begin{gathered}
\text{contribution} = \text{price} - \text{variable cost} \\
\text{margin} = \frac{\text{contribution}}{\text{price}}
\end{gathered}$$

Nadia and Tobi estimate one box as follows.

| Item | FCFA |
|---|---|
| Price | 6,000 |
| Produce from farms | 2,800 |
| Packaging | 200 |
| Delivery | 350 |
| Mobile money fee | 100 |
| Allowance for losses | 150 |
| **Variable cost** | **3,600** |
| **Contribution** | **2,400** |

The margin is 2,400 divided by 6,000, or 40 per cent. Each figure is an estimate to verify in a trial. Losses deserve particular attention: if one box in ten is refused or spoiled, the allowance must cover its whole cost.

## Break-even

**Break-even** is the volume at which contribution covers fixed costs.

$$\begin{gathered}
\text{break-even units} \\
= \frac{\text{fixed costs}}{\text{contribution per unit}}
\end{gathered}$$

With fixed costs of 240,000 FCFA a month (mainly a modest stipend and storage), the break-even is 100 boxes a month, about 25 a week. At 150 boxes the monthly profit is 50 boxes times 2,400, or 120,000 FCFA.

```python
def break_even(fixed, price, variable):
    contribution = price - variable
    if contribution <= 0:
        return None
    return fixed / contribution


for price in (5000, 6000, 7000):
    units = break_even(240000, price, 3600)
    print(f"price {price:,}: break-even {units:,.0f} boxes a month")
```

```text
price 5,000: break-even 171 boxes a month
price 6,000: break-even 100 boxes a month
price 7,000: break-even 71 boxes a month
```

A higher price lowers the break-even, but only if customers stay. If the price is below variable cost, there is no break-even at all, and selling more makes things worse.

## A month at three volumes

A single contribution figure is useful, but a small statement of a month shows how volume changes the result. Keep fixed costs at 240,000 FCFA and add a second rider, costing 60,000 FCFA a month, once volume passes 150 boxes.

| Boxes in a month | Contribution | Fixed costs | Result |
|---|---|---|---|
| 60 | 144,000 | 240,000 | 96,000 loss |
| 100 | 240,000 | 240,000 | break-even |
| 160 | 384,000 | 300,000 | 84,000 profit |

The result changes sign between 60 and 160 boxes, and the second rider raises the bar just as volume grows. A table like this, updated with actual figures each month, is a management tool: it shows whether the month was short of volume, above its variable cost or affected by an unexpected fixed cost.

## The cost of winning a customer

**Customer acquisition cost** (CAC) is what it takes to gain a new paying customer: flyers, a promotion, free samples, a referral reward and the time spent persuading, divided by the number of customers won.

$$\text{CAC} = \frac{\text{sales and marketing spend}}{\text{new customers won}}$$

If 60,000 FCFA of samples and flyers and two days of effort brought five new households, the money alone is 12,000 FCFA per customer. Measure it by channel: referrals may cost much less than flyers.

## Measuring acquisition cost honestly

A single average hides large differences between channels, and it is easy to flatter it. Count every attempt, including those that produced no customer, and include the time spent. Separate the customers who came through a referral or found you on their own from those you paid to reach, otherwise paid channels look cheaper than they are.

| Channel | Spend (FCFA) | Hours | New customers | Money per customer |
|---|---|---|---|---|
| Referral reward | 9,000 | 4 | 6 | 1,500 |
| Office tasting | 24,000 | 12 | 6 | 4,000 |
| Printed flyers | 30,000 | 8 | 2 | 15,000 |

Referrals are the cheapest here, and flyers the most expensive by a wide margin. But the figures come from small numbers, and referrals cannot grow faster than the customers who give them. Review the table monthly, stop what does not work and put a modest amount into testing one new channel at a time.

## Retention and lifetime value

**Retention** is the share of customers who keep buying. A simple estimate of **customer lifetime value** multiplies contribution per order by orders per month and by the average months a customer stays. With 2,400 FCFA, three orders a month and eight months:

$$\begin{gathered}
\text{lifetime value} \\
= 2{,}400 \times 3 \times 8 = 57{,}600 \text{ FCFA}
\end{gathered}$$

The number is only as good as the retention figure. If customers stay three months instead of eight, value falls to 21,600 FCFA. Do not use a lifetime figure from a few weeks of data to justify heavy spending; use what you have observed and widen the range.

## Retention from real data

Retention is measured by following a group of customers who started in the same period and counting how many are still buying later.

```python
starting = 40
still_buying = {"month 1": 40, "month 2": 30, "month 3": 24, "month 4": 20}

previous = starting
for month, active in still_buying.items():
    print(f"{month}: {active} active, {active / starting:.0%} of the group, "
          f"{1 - active / previous:.0%} lost since the month before")
    previous = active
```

```text
month 1: 40 active, 100% of the group, 0% lost since the month before
month 2: 30 active, 75% of the group, 25% lost since the month before
month 3: 24 active, 60% of the group, 20% lost since the month before
month 4: 20 active, 50% of the group, 17% lost since the month before
```

The monthly loss rate, often called **churn**, falls from 25 to 17 per cent as the less satisfied leave early. If churn settled at a constant rate, the average time a customer stays would be about one divided by that rate, so 20 per cent monthly churn suggests about five months. Real churn is rarely constant, and four months of data cannot show what happens after a year. Treat the result as a range, and ask those who left why they stopped.

## Payback and the ratio

The **payback period** is CAC divided by monthly contribution per customer. With 12,000 FCFA and 7,200 a month, payback is under two months. Short payback matters for a young venture with little cash, because money spent on acquisition returns quickly and can be spent again.

Investors in software businesses often quote rules of thumb; David Skok, for example, has written that the strongest subscription software firms have a lifetime value more than three times their acquisition cost and recover that cost within about a year. These are guides from one industry, not laws for a vegetable service. The sound principle is that a customer must contribute comfortably more than they cost to win and serve.

## Sensitivity and the weakest link

Change one assumption at a time and watch the result.

| Change | Contribution per box | Break-even boxes a month |
|---|---|---|
| Base case | 2,400 | 100 |
| Produce costs 20 per cent more | 1,840 | 131 |
| Delivery costs double | 2,050 | 118 |
| Price falls 10 per cent | 1,800 | 134 |

Produce cost and price are the dangerous ones, so these are what to protect: contracts with farms, seasonal menus and careful pricing. Delivery matters less per box, though routes that bundle households close together still help.

## Improving the figures

Unit economics can be changed, not only measured. The main levers for the box are:

- **Price and mix.** A larger family box usually spreads delivery and packaging over more produce, raising contribution per trip.
- **Produce cost.** Agreed prices with farms, seasonal menus and buying what keeps well reduce cost and risk.
- **Losses.** Sorting at the farm, shade and ventilation in transit and confirming orders the day before cut waste and refusals.
- **Delivery density.** Ten boxes in one street cost far less per box than ten scattered across the city; offer collection points and fixed delivery days.
- **Retention.** A customer who stays twice as long roughly doubles lifetime value without any new acquisition spend.
- **Referrals.** Customers who bring a neighbour cost little to win and often stay longer.

Change one lever at a time where possible, so that you can tell what worked, and check that a saving in one place does not cause a loss elsewhere, such as cheaper packaging that raises spoilage.

## A decision worked through: door or office

Nadia and Tobi consider offering collection at two offices. A rider delivering to scattered homes might take 14 minutes a box; a drop at an office with ten orders might take 40 minutes for the whole group. Suppose a rider costs 1,500 FCFA an hour. About 14 minutes a box gives the 350 FCFA used above, while 40 minutes shared among ten office orders is 100 FCFA a box. The saving of 250 FCFA a box would raise contribution from 2,400 to 2,650, or allow a lower price for those who collect.

The decision is not automatic. Some households will not collect, produce left waiting in an office may wilt and someone must receive the boxes. The sensible step is to try one office for two weeks, record the time, the complaints and the reorders, and compare them with home delivery. The arithmetic says where to look; the trial says what happens. Record the outcome with the reasons, so that the next decision about a new office or neighbourhood starts from evidence rather than from memory.

## The same questions for other models

The method applies to any venture. A **marketplace** earns a commission on each transaction, so its contribution is the commission minus payment fees, support and fraud losses, and its acquisition cost must cover both buyers and sellers. A **software subscription** has small variable costs but large up-front development, so contribution margins can be high while break-even still requires many subscribers. A **service business** such as tutoring or design sells hours: its limit is the time of skilled people, and contribution depends on the share of hours that can be billed. A **product business** that manufactures must include defects, returns, storage and the cash tied up in stock.

In each case, define the unit (a box, a transaction, a subscriber, an hour), list what each unit brings and costs and then ask how many units the fixed costs require.

## When growth makes losses bigger

```diagram
type: flow
title: Why losses can scale
caption: A negative contribution cannot be repaired by volume.
steps:
  - label: Price below full cost
    detail: Customers arrive quickly
  - label: More orders
    detail: Each one loses money
  - label: More cash spent
    detail: Funding fills the gap
  - label: Funding ends
    detail: The service stops
```

> [!CASE] MoviePass and unlimited cinema
> MoviePass offered members up to one film a day in cinemas for 9.95 US dollars a month while paying theatres full price for the tickets they used. A member who went often cost far more than they paid. Its parent company, Helios and Matheson, reported a net loss of 329.3 million dollars on 232.3 million dollars of revenue for 2018, and filed for liquidation in January 2020. In 2022 the US Securities and Exchange Commission alleged that executives had made false or misleading statements about the business model's prospects.

The failure was visible in unit terms from the start: the price per customer was below the cost of serving a frequent user. Growth attracted exactly the customers who cost most.

## Exercises

1. List the variable and fixed costs of your venture and calculate contribution and margin.
2. Find the break-even volume and compare it with your bottom-up market estimate.
3. Estimate CAC for two channels using a week of real effort, including your time.
4. Compute lifetime value with retention of three, six and twelve months and explain the spread.
5. Build a sensitivity table and name the single assumption you would most like to test.

## Summary

Contribution per unit shows whether a sale helps cover fixed costs; break-even shows how many are needed. Acquisition cost, retention, lifetime value and payback show whether winning customers is worthwhile. Early figures are guesses, so test them and vary them. If contribution is negative, growth multiplies the loss.
