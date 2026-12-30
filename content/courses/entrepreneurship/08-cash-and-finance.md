---
title: Cash, Finance and Funding
summary: Forecasting cash, reducing the money a venture needs, comparing loans and savings groups and understanding what selling shares gives away.
practice: 180
objectives:
  - Explain why a profitable venture can run out of cash and build a simple cash forecast.
  - Reduce the need for outside money through payment terms, deposits and careful stock.
  - Compare personal savings, savings groups, loans, grants and equity, including their real costs.
  - Calculate ownership dilution and explain how a simple agreement for future equity converts.
terms:
  - term: Cash flow
    definition: The money moving into and out of a venture over a period.
  - term: Working capital
    definition: The money tied up in stock and unpaid sales, less the money owed to suppliers.
  - term: Runway
    definition: The number of months a venture can continue before its cash runs out at the current rate of spending.
  - term: Bootstrapping
    definition: Building a venture mainly from its own sales and the founders' resources.
  - term: Rotating savings group
    definition: A group whose members pay in regularly and take turns receiving the whole sum, known in Cameroon as a tontine or njangi.
  - term: Dilution
    definition: The fall in a founder's share of ownership when new shares are issued.
  - term: Pre-money valuation
    definition: The agreed value of a company before new investment is added.
  - term: Effective interest rate
    definition: The true yearly cost of borrowing, allowing for how and when the money is repaid.
sources:
  - openstax-ent
  - cgap-rates
  - forje-tontines
  - tello-tontines
  - yc-safe
  - mailchimp-axios
quiz:
  - q: A firm sells goods worth 2 million FCFA in a month but will be paid in 60 days, while suppliers must be paid now. What is the risk?
    options:
      - It is certainly making a loss
      - It cannot record the sale
      - It may run out of cash despite being profitable on paper
      - Its suppliers will give it free stock
    answer: 2
    why: Profit counts the sale when made; cash arrives only when paid.
  - q: A venture holds 600,000 FCFA and spends 150,000 FCFA more each month than it receives. What is its runway?
    options:
      - 4 months
      - 6 months
      - 3 months
      - 40 months
    answer: 0
    why: 600,000 divided by 150,000 is 4.
  - q: Two loans of equal size both say 2 per cent a month, one flat and one on the declining balance. Which statement is true?
    options:
      - They cost the same
      - The declining balance loan costs more
      - The flat loan charges no interest
      - The flat loan costs more
    answer: 3
    why: A flat rate charges interest on the original sum even as it is repaid.
  - q: An investor puts 5 million FCFA into a company valued at 20 million before the investment. What share does the investor get?
    options:
      - 25 per cent
      - 20 per cent
      - 5 per cent
      - 80 per cent
    answer: 1
    why: The post-money value is 25 million and 5 of 25 is 20 per cent.
  - q: What is a main advantage of taking payment in advance from customers?
    options:
      - It removes all obligations
      - It reduces the amount of outside money needed
      - It raises the price automatically
      - It avoids keeping records
    answer: 1
    why: Customers' money funds the purchase of stock before delivery, although it must be delivered or refunded.
---

Many ventures that fail were not losing money on their sales. They ran out of cash before the money from those sales arrived, or before growth paid back what it cost. This chapter explains how to forecast cash, how to need less of it and where it can come from, with the true cost of each source.

## Profit is not cash

Accountants record a sale when the goods or services are delivered, and a cost when it is incurred, whether or not money has moved. Cash is counted only when it arrives or leaves. A month can show profit while the bank balance falls, for instance when a canteen orders 500,000 FCFA of boxes but will pay after sixty days, while the farms must be paid on delivery.

The difference grows with success. A larger order needs more produce, more packaging and more trips before it brings any money back. A founder who accepts a big contract without enough cash to fund it may fail because of the contract. Know when each payment arrives and leaves before saying yes.

## A cash forecast

A cash forecast lists, week by week or month by month, the opening balance, expected receipts, expected payments and the closing balance. Keep receipts conservative and payments complete. The lowest closing balance in the forecast shows how much cash you must have or find, and when.

```python
opening = 150_000
months = [
    ("Jan", 720_000, 600_000),
    ("Feb", 780_000, 700_000),
    ("Mar", 900_000, 1_050_000),
    ("Apr", 1_100_000, 880_000),
]

balance = opening
for name, received, paid in months:
    balance += received - paid
    print(f"{name}: received {received:>9,}  paid {paid:>9,}  closing {balance:>8,}")
```

```text
Jan: received   720,000  paid   600,000  closing  270,000
Feb: received   780,000  paid   700,000  closing  350,000
Mar: received   900,000  paid 1,050,000  closing  200,000
Apr: received 1,100,000  paid   880,000  closing  420,000
```

March is a loss of cash although sales rose, perhaps because a new storage space and a larger order had to be paid before customers paid. The forecast makes that visible in advance, when something can be done: ask for a deposit, delay a purchase or arrange a loan. Update it with actual figures and compare. A forecast that is never compared with reality teaches nothing.

The **runway** is the number of months that cash lasts if spending continues to exceed receipts at the same rate: cash divided by monthly net outflow. Start looking for money, or cut costs, long before the runway ends, because every funder takes time.

## Keeping business money apart

Open a separate mobile money wallet or bank account for the venture as early as you can, and write down every payment in and out, with the date, the amount, what it was for and who received it. When business and household money mix, a founder can spend next week's produce money on school fees without noticing, and cannot tell whether the business makes money. A simple notebook or spreadsheet is enough at first; what matters is that it is complete.

Pay yourself in a recorded way, even a small amount. It separates what the business earns from what the family needs, and gives a true picture to anyone who later reviews the accounts. Keep receipts where you can, and ask suppliers to confirm payments by message.

## Working capital

**Working capital** is money tied up in the running of the business: stock not yet sold and sales not yet paid, minus what you owe suppliers. Each day between paying for stock and receiving payment must be funded.

```diagram
type: flow
title: The cash cycle of a box service
caption: The shorter the gap between paying farms and being paid, the less money the venture needs.
steps:
  - label: Order
    detail: Households confirm and pay a deposit
  - label: Buy
    detail: Farms paid on collection
  - label: Deliver
    detail: Produce sorted, packed and delivered
  - label: Collect
    detail: Balance received by mobile money
```

Ways to shorten the gap include asking for a deposit or payment when ordering, buying to confirmed orders, agreeing a few days of credit with farms once trust exists and invoicing business customers promptly with clear due dates. Spoilable stock should turn over quickly; money sitting in produce that rots is money lost twice.

## How much money do you need?

Founders often ask for a round sum. A better answer comes from the forecast. Add the start-up costs that must be paid before the first sale, such as equipment, deposits and licences, to the largest cumulative shortfall the forecast shows before the venture pays its way, then add a reserve for delays and surprises. State the amount, what it buys and what result it should produce.

For example, if start-up purchases are 350,000 FCFA, the lowest point of the forecast is a further 250,000 FCFA short and you keep a reserve of 150,000, the need is 750,000 FCFA. An investor or lender can question each part, and you can reduce each part before asking. Asking for too little leaves the venture stranded halfway; asking for too much adds interest or gives away shares for money that was not needed.

## Bootstrapping

**Bootstrapping** means building mainly from sales and the founders' own means. It keeps ownership and decisions with the founders and forces early attention to what customers will pay for. Its limits are slow growth and dependence on the founders' savings.

Customers can be the best funders. A deposit, a pre-order or a monthly subscription paid in advance provides cash before costs. It is also a promise: record it, deliver it and refund it if you cannot. Borrowing a motorbike, sharing storage with a shop, buying second-hand equipment and doing work by hand before automating it all reduce the money needed.

## Savings, family and savings groups

Many founders begin with their own savings and help from relatives. Write down whether each sum is a gift, a loan with a repayment date or a share in the business. An unclear arrangement causes disputes that damage both money and family.

A **rotating savings group**, called a tontine or njangi in Cameroon, collects contributions from members and gives the whole sum to each in turn. It provides a lump sum without a bank and depends on trust and discipline. A 2006 study by J. W. Forje in the *South African Journal of Economic and Management Sciences* found that groups lending only to members can help create small businesses. A 2012 study by Sonia Tello Rozas and Bernard Gauthier associated tontine participation with firm growth and employment in Cameroon, and found the funds tended to cover running cash rather than investment.

The risks are real. A member may default, the organiser may disappear, turns may not match the timing of your need and online services that collect contributions carry fraud risks. Join groups with people you know, keep records and never borrow from a group for a venture you cannot describe to them.

## Loans and their true cost

Banks, microfinance institutions and cooperatives lend money that must be repaid with interest, usually with security, a guarantor or a record of income. A loan suits a venture with steady, predictable income, not one still testing whether customers exist.

Always ask how interest is calculated. With a **flat rate**, interest is charged on the original sum for the whole term, even as you repay it. With a **declining balance** rate, interest is charged only on what you still owe. CGAP, a research group focused on financial inclusion, warns that the flat method can greatly understate what borrowing costs.

```python
principal, months, rate = 600_000, 6, 0.02

flat_payment = (principal + principal * rate * months) / months
declining_payment = principal * rate / (1 - (1 + rate) ** -months)

print(f"flat:      {flat_payment:,.0f} a month, interest {flat_payment * months - principal:,.0f}")
print(f"declining: {declining_payment:,.0f} a month, interest {declining_payment * months - principal:,.0f}")
```

```text
flat:      112,000 a month, interest 72,000
declining: 107,115 a month, interest 42,693
```

Both quotes say "2 per cent a month", yet the flat loan costs about 29,000 FCFA more. Its effective monthly rate is about 3.3 per cent, or nearly 50 per cent a year, against about 27 per cent for the declining loan. Add any fees and compulsory savings before comparing offers, and ask what happens if a payment is late.

## Grants and competitions

Grants, prizes and support programmes do not need repayment and may bring training and contacts. They have conditions, take time to apply for and are often awarded to specific sectors, regions or groups. Check the organiser's official channels, read the reporting requirements and be wary of anyone who asks for a fee to "release" a grant. A grant that pushes the venture away from what customers need can cost more than it gives. Record any grant or prize in your accounts, keep the receipts the organiser asks for and do not spend the money on something other than its stated purpose without written agreement, since misuse can mean repaying it and losing future opportunities.

## Selling part of the company

**Equity** funding means investors receive shares in exchange for money. There is no monthly repayment, but the founders share ownership, decisions and future profit. **Angel investors** are individuals investing their own money; **venture capital** firms invest pooled funds in companies they expect to grow very fast. Venture investors expect many failures and a few very large successes, so they are unsuited to a business that aims to remain a steady local service.

The **pre-money valuation** is the agreed value before investment, and the **post-money valuation** adds the new money.

$$\begin{gathered}
\text{investor share} \\
= \frac{\text{investment}}{\text{post-money value}} \\
\text{post-money} \\
= \text{pre-money} + \text{investment}
\end{gathered}$$

If Nadia and Tobi own the company equally and an investor puts in 5 million FCFA at a pre-money value of 20 million, the post-money value is 25 million, the investor holds 20 per cent and each founder holds 40 per cent. A second round would reduce these shares again. This fall is **dilution**, and it is acceptable only if the money makes the whole company much more valuable.

Some early investments use a **simple agreement for future equity**, or SAFE, published by Y Combinator. The investor pays now and receives shares later, when a priced investment round takes place, on terms such as a valuation cap. With a cap after the money, the share sold is roughly the investment divided by the cap, so several SAFEs add up. These are documents drafted for United States law; have a local lawyer check whether and how such an agreement can be used in your country.

## What funders look for

Lenders ask whether you can repay: regular income, a record of past payments, security and a clear use for the money. Investors ask whether the company can grow large enough to repay the risk: evidence of demand, repeat customers, a capable and committed team, a market that can be reached and a plan for the money. Both value honesty about what is not yet known.

Prepare a short summary before approaching anyone: the problem, who has it, what you have sold, the unit economics, the cash forecast, the amount sought and what it will achieve. Bring evidence, such as sales records and repeat rates, rather than large projections. Read any agreement slowly, ask what happens if things go badly and take independent advice before signing. A refusal is information; ask what would need to be true for a yes.

## Debt, equity or neither

| Question | Loan | Equity | Own sales and savings |
|---|---|---|---|
| Must it be repaid? | Yes, with interest | No | No |
| Who keeps control? | Founders, if payments are kept | Shared with investors | Founders |
| Best for | Predictable income | Fast growth with high risk | Testing and early stage |
| Main danger | Payments due when sales are slow | Loss of control and dilution | Slow progress |

> [!CASE] Mailchimp: growth without venture capital
> Mailchimp, an email marketing company founded in Atlanta in 2001, grew for two decades without raising venture capital, paying for its growth from customers. In September 2021 Intuit agreed to buy it for about 12 billion US dollars in cash and stock. With no outside investors, its founders had not had to give up shares for funding, a very different position from a company that has raised several rounds.

Mailchimp is an unusual success, not a model every founder can copy. It shows that the sale of shares is a choice, and that a business paid for by its customers keeps its options.

## Exercises

1. Build a twelve-week cash forecast for your venture, mark the lowest balance and plan two actions to raise it.
2. List three ways to shorten your cash cycle and estimate the money each frees.
3. Compare two loan offers, real or invented, by total paid and monthly payment.
4. Write a short agreement for money borrowed from a relative, covering amount, repayment and what happens if the venture closes.
5. Calculate each founder's share after two investment rounds of your choosing and explain what the investors expect in return.

## Summary

Cash decides survival: forecast it, shorten the cycle and watch the runway. Sales, deposits and savings keep control with founders. Savings groups and loans provide lump sums at different costs and risks, and a flat interest rate understates what borrowing costs. Equity avoids repayment but dilutes ownership, and it suits only ventures built to grow fast.
