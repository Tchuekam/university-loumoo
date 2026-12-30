---
title: Value, Price and the Business Case
summary: Showing what a purchase is worth to a particular buyer with their own figures, testing the assumptions and setting a price that the value can support.
practice: 180
objectives:
  - Translate features into benefits and measurable value for a specific buyer.
  - Build a business case with stated assumptions, payback period and net present value.
  - Test how sensitive a case is to its most uncertain inputs.
  - Choose a pricing approach and calculate what a discount costs.
terms:
  - term: Feature
    definition: A characteristic of a product or service.
  - term: Benefit
    definition: What a feature does for the buyer.
  - term: Value
    definition: The worth of a benefit to a particular buyer, measured where possible in money, time or risk.
  - term: Business case
    definition: A reasoned account of why spending is worthwhile, with costs, benefits, assumptions and risks.
  - term: Payback period
    definition: The time needed for savings or earnings to repay the initial spending.
  - term: Net present value
    definition: The value today of future cash flows, discounted at a chosen rate, minus the initial spending.
  - term: Total cost of ownership
    definition: All costs of acquiring, running, maintaining and ending use of something over its life.
  - term: Sensitivity analysis
    definition: Changing one assumption at a time to see how much the result depends on it.
sources:
  - slack-saddles
  - openstax-marketing
  - skok-saas
quiz:
  - q: Which statement describes value rather than a feature?
    options:
      - The laboratory freezer stays powered through the afternoon cuts
      - The panels are monocrystalline
      - The controller has a colour screen
      - The system has a ten-kilowatt-hour battery
    answer: 0
    why: It states what the feature does for this buyer, in terms they care about.
  - q: A system costs 15,000,000 FCFA and saves 500,000 FCFA a month. What is the payback period?
    options:
      - 30 months
      - 3 months
      - 33 months
      - 75 months
    answer: 0
    why: 15,000,000 divided by 500,000 is 30 months.
  - q: A system costing 10,500,000 FCFA to supply is priced at 15,000,000 FCFA. After a 10 per cent discount, how many more sales give the same gross profit?
    options:
      - 10 per cent more
      - 25 per cent more
      - 50 per cent more
      - Twice as many
    answer: 2
    why: Margin falls from 4.5 to 3.0 million, so 1.5 times as many sales are needed.
  - q: In the clinic example, why does the case depend so heavily on the hours of power cuts?
    options:
      - Fuel savings, the largest benefit, rise with the hours the generator would have run
      - The price of panels changes with each hour
      - The service fee is charged per hour of cuts
      - The discount rate is measured in hours
    answer: 0
    why: Most of the saving is avoided fuel, so fewer cuts mean much smaller savings.
  - q: Why should a business case list its assumptions openly?
    options:
      - So that it looks longer
      - So the buyer can check and change them, and see what the conclusion depends on
      - Because assumptions never matter
      - So that the seller cannot be questioned
    answer: 1
    why: A case the buyer can test is more credible and less likely to disappoint.
---

Buyers do not buy batteries, panels or software for their own sake. They buy the difference these make to their work. A proposal that lists specifications leaves the buyer to work out that difference alone, and many will not. This chapter shows how to express an offer in terms of value, how to build a **business case** that a finance manager can check and how to set a price that the value supports.

## From features to value

A **feature** is something a product has. A **benefit** is what the feature does. **Value** is what that benefit is worth to a particular buyer, measured where possible in money, time, risk or quality.

| Feature | Benefit | Value to Sainte Claire |
|---|---|---|
| Battery storage | Power continues during cuts | Procedures are not interrupted; reagents are kept |
| Solar panels | Less fuel and grid electricity | Lower monthly spending |
| Remote monitoring | Faults seen early | Fewer surprise failures; less of Issa's time |
| Service contract | Repairs within a day | Reliability the director can count on |

The same feature has different value to different people. The director values uninterrupted procedures; the finance manager values lower spending and predictable costs; the maintenance supervisor values fewer night calls. Speak to each in their own terms, and be honest about which value is certain and which is only likely.

## Building the case with the buyer

The strongest business case is built jointly. Figures that the buyer supplied, checked and helped calculate will be defended inside their organisation. Figures a seller invented will be doubted.

Start from the measured problem of Chapter 5, then add the offer and its costs. For Sainte Claire, with every figure stated as an assumption to be confirmed:

| Assumption | Value used |
|---|---|
| Power cuts | 4 hours a day on average |
| Generator fuel use | 4 litres an hour, diesel at 850 FCFA a litre |
| Generator maintenance | 60,000 FCFA a month |
| Share of cut hours covered by the new system | 85 per cent |
| Grid electricity saved by solar panels | 150,000 FCFA a month |
| Installed price | 15,000,000 FCFA |
| Service contract | 90,000 FCFA a month |

The monthly saving follows. The generator costs 408,000 FCFA in fuel and 60,000 in maintenance, 468,000 in total. The system covers 85 per cent of the hours, saving 397,800. Adding 150,000 of grid electricity and subtracting the 90,000 service fee gives a net saving of 457,800 FCFA a month.

## Payback and net present value

The **payback period** is how long savings take to repay the spending.

$$\begin{gathered}
\text{payback} = \frac{15{,}000{,}000}{457{,}800} \\
\approx 32.8 \text{ months}
\end{gathered}$$

Payback is easy to understand but ignores what happens afterwards and treats a franc saved in year four as equal to a franc today. **Net present value** discounts future savings at a rate that reflects the cost of money and subtracts the initial spending. A positive result means the purchase is worth more than it costs at that rate.

```python
saving = 457_800          # net FCFA saved each month
price = 15_000_000        # installed system
months = 60
monthly_rate = 0.015      # cost of money, about 19.6 per cent a year

payback = price / saving
npv = -price + sum(saving / (1 + monthly_rate) ** m for m in range(1, months + 1))

print(f"Payback: {payback:.1f} months")
print(f"Net present value over five years: {npv:,.0f} FCFA")
```

```text
Payback: 32.8 months
Net present value over five years: 3,028,287 FCFA
```

At this rate the system is worthwhile over five years, though not dramatically so. A finance manager who borrows at a higher rate will reach a smaller figure, and one who expects the equipment to last eight years a larger one. Ask which rate and period the organisation uses.

## Discounting, step by step

The net present value above adds sixty discounted savings. Each month's saving is divided by one plus the monthly rate, raised to the number of months waited.

| Month received | Saving (FCFA) | Value today at 1.5% a month (FCFA) |
|---|---|---|
| 1 | 457,800 | 451,034 |
| 12 | 457,800 | 382,898 |
| 60 | 457,800 | 187,376 |

Money received in five years is worth less than half as much today at this rate. For a level saving *S* over *n* months at a rate *r*, the sum has a short form, known as the annuity formula.

$$\begin{gathered}
\text{present value} \\
= S \times \frac{1 - (1 + r)^{-n}}{r}
\end{gathered}$$

With a rate of 0.015 over 60 months the fraction is about 39.38: sixty monthly savings are worth today about 39 times one saving. Multiplying by 457,800 gives about 18,028,000 FCFA, and subtracting the price of 15,000,000 leaves the net present value of about 3,028,000 found by the program. The formula also shows why the rate matters. A higher rate shrinks later savings, so a buyer who borrows expensively will see a weaker case in the same facts.

## Testing the assumptions

The hours of power cuts came from an estimate, and most of the saving depends on them. **Sensitivity analysis** changes one input and watches the result.

```python
def monthly_saving(hours_a_day):
    generator = hours_a_day * 30 * 4 * 850 + 60_000   # fuel and maintenance
    return 0.85 * generator + 150_000 - 90_000        # plus grid saving, less service

for hours in (2, 4, 6):
    s = monthly_saving(hours)
    npv = -15_000_000 + sum(s / 1.015 ** m for m in range(1, 61))
    print(f"{hours} hours: saving {s:,.0f}, payback {15_000_000 / s:.0f} months, NPV {npv:,.0f}")
```

```text
2 hours: saving 284,400, payback 53 months, NPV -3,800,252
4 hours: saving 457,800, payback 33 months, NPV 3,028,287
6 hours: saving 631,200, payback 24 months, NPV 9,856,826
```

With two hours of cuts a day, the purchase would not repay its cost at this rate within five years. Before proposing, Clarisse should therefore measure the cuts, perhaps with a simple logger for a few weeks or from the generator's running-hours meter. A seller who finds that the case is weak should say so, and perhaps propose a smaller system for the laboratory and theatre alone.

## Total cost of ownership

Buyers often compare the purchase price of one option with the purchase price of another. **Total cost of ownership** compares everything each will cost over its life.

| Five years, FCFA | Generator alone | With solar and battery |
|---|---|---|
| Initial spending | 0 | 15,000,000 |
| Generator fuel and maintenance | 28,080,000 | 4,212,000 |
| Grid electricity | 24,000,000 | 15,000,000 |
| Service contract | 0 | 5,400,000 |
| Total | 52,080,000 | 39,612,000 |

The difference, about 12.5 million FCFA, assumes a grid bill of 400,000 FCFA a month now and unchanged prices. It omits battery replacement, which falls later in the system's life, and any fuel price change. State such omissions plainly. A buyer who later discovers one will doubt everything else.

## Value that is hard to count

Some value resists measurement: patients' confidence, staff morale, a director's peace of mind. Do not invent a number for it. Describe it in words beside the figures, and let the buyer weigh it. A case that says, "The figures repay the system in under three years, before counting the procedures that would no longer be interrupted," is stronger than one that claims a precise sum for dignity.

## Setting a price

There are three broad ways to arrive at a price. **Cost-plus** pricing adds a margin to what the offer costs to supply. It is simple and protects against losses, but ignores what the buyer would gain. **Competitor-based** pricing follows the market, which keeps the offer comparable and can lead to a race downwards. **Value-based** pricing starts from the worth to the buyer and takes a share of it, leaving the buyer a clear gain. In practice good prices consider all three: cost sets a floor, value sets a ceiling and competitors influence where between them the price can stand.

Price can also be structured: a single payment, instalments, or a monthly fee for equipment and service. A structure that matches when the buyer receives value may make the decision easier, as Chapter 1 described, but it moves cost and risk to the seller, who must finance the equipment.

## What a discount costs

Discounts feel small and are not, because they come entirely out of profit. Suppose the system costs Baobab 10.5 million FCFA to supply and install.

| Discount | Price (FCFA) | Gross profit (FCFA) | Sales needed for the same profit |
|---|---|---|---|
| None | 15,000,000 | 4,500,000 | 1.0 times |
| 5 per cent | 14,250,000 | 3,750,000 | 1.2 times |
| 10 per cent | 13,500,000 | 3,000,000 | 1.5 times |
| 20 per cent | 12,000,000 | 1,500,000 | 3.0 times |

A 10 per cent discount requires half as many sales again to earn the same gross profit. If a discount is needed, exchange it for something of value: payment in advance, a longer service contract, permission to use the site as a reference or a purchase of several sites.

## Paying over time

Some buyers can afford a system's monthly cost but not its price. Suppose Baobab, or a leasing company, offers to spread the 15,000,000 FCFA at 1.5 per cent a month.

```python
price, rate, saving = 15_000_000, 0.015, 457_800

for months in (12, 36, 48):
    payment = price * rate / (1 - (1 + rate) ** -months)
    print(f"{months} months: pay {payment:,.0f}, total {payment * months:,.0f}, "
          f"saving less payment {saving - payment:,.0f}")
```

```text
12 months: pay 1,375,200, total 16,502,399, saving less payment -917,400
36 months: pay 542,286, total 19,522,294, saving less payment -84,486
48 months: pay 440,625, total 21,150,000, saving less payment 17,175
```

Discounted at the same rate, all three plans are worth 15,000,000 FCFA today. The longer plan costs more in total because the money is borrowed for longer, not because the system is dearer. What changes is the buyer's cash. Over twelve months the clinic pays far more each month than it saves; over forty-eight it saves slightly more than it pays from the first month, on the assumed hours of cuts. For a finance manager worried about cash, that may matter more than the total.

The risk moves to whoever lends. A small supplier that has bought the equipment would wait four years for its money and bear the loss if the clinic stopped paying, and its own borrowing may cost more than 1.5 per cent a month. A bank or leasing company may be better placed to carry that risk. A credit sale needs a written schedule, terms for late payment and ownership, and advice on the rules that apply to lending and leasing.

## Selling the change, not the object

> [!CASE] Selling what a tool makes possible
> Shortly before Slack's early release in 2013, Stewart Butterfield, its co-founder, wrote a memo to his team titled "We Don't Sell Saddles Here". He argued that a saddle maker could sell the quality of its leather, or could sell horse riding and the life it made possible. For Slack, he wrote, the product being sold was not really the software but a change in how organisations work together. The company therefore had to help customers understand and make that change.
>
> The point applies to most significant business purchases. Baobab does not sell panels; it sells a clinic where work continues when the power goes. That changes what the seller must show, and also what must be delivered: a buyer who was promised continuity will judge the system by whether work continued, not by whether the panels meet their specification.

## Presenting the case honestly

A business case earns trust when the buyer can test it. Show the assumptions first, then the results. Give a cautious case as well as the expected one. Name the risks: fewer cuts than assumed, a change in fuel prices, a delay in installation, a fault. Say what would be done about each. Never include a saving the buyer has not agreed is real, and never present an estimate as a measurement. The customer who bought on an honest case is far more likely to be satisfied, to renew and to recommend.

## A one-page case

Decision makers seldom read a spreadsheet. Summarise the case on one page and keep the working available to anyone who wants it.

```diagram
type: layers
title: One page for the owners
caption: A reader should find the decision asked for and its main risk within a minute.
layers:
  - label: Decision requested
    detail: Approve a system for the laboratory, theatre and maternity loads
  - label: Three figures
    detail: Price, monthly net saving and payback period
  - label: What it depends on
    detail: Hours of cuts, fuel price and grid bill, with who supplied each
  - label: If things go worse
    detail: The cautious case and what would be done
  - label: Next step
    detail: Date, person responsible and what follows approval
```

Give every figure a unit and a period. A saving without a period, or a price without what it includes, invites a wrong reading. If the cautious case does not repay the cost, say so on the page. An owner who discovers this later will not trust the next proposal.

## The cost of waiting

A buyer who postpones is also choosing, and a case can show what that choice costs without inventing urgency. On the assumptions above, each month without the system costs the clinic about 458,000 FCFA in avoidable spending, or about 2.7 million over six months. The figure rests on the assumed hours of cuts and should be presented with that dependence. It differs from saying that an offer expires tonight: it describes the buyer's situation rather than a pressure created by the seller.

There can also be good reasons to wait. A clinic about to move premises, or expecting a more reliable grid connection, might be wise not to install yet. A seller who raises these possibilities and helps the buyer examine them earns more trust than one who treats every delay as an objection to be overcome. If waiting is right, agree what would change the answer and when to look again.

## Exercises

1. Choose a product and list three features, the benefit of each and its value to two different members of a buying group.
2. Build a business case for a purchase at an organisation you know, stating at least five assumptions.
3. Compute the payback and net present value at two discount rates and explain the difference.
4. Find the input to which your result is most sensitive, and describe how you would measure it.
5. Your buyer asks for 15 per cent off. Calculate the extra sales needed and write two things you would ask for in exchange.

## Summary

Express offers as value to particular people, built from the buyer's own figures. A business case states assumptions, costs, benefits and risks, and uses payback and net present value with care. Sensitivity analysis shows what must be measured before promising anything. Compare total cost of ownership, not purchase price alone. Price with cost, value and competitors in view, trade rather than give discounts and sell the change the buyer wants.
