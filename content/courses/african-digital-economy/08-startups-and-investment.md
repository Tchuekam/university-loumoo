---
title: Start-ups and Investment
summary: How young technology firms are financed, why the money is concentrated and volatile, and what founders give up to get it.
practice: 240
objectives:
  - Explain how venture capital works and why its returns depend on a few companies.
  - Calculate dilution, a liquidation preference and the cost of debt.
  - Choose among sources of finance for a business according to its nature.
terms:
  - term: Venture capital
    definition: Investment in young companies with high growth potential, in exchange for ownership, by funds that expect most of their returns from a few successes.
  - term: Dilution
    definition: The fall in an owner's share of a company when new shares are issued to others.
  - term: Pre-money valuation
    definition: The agreed value of a company before a new investment is added.
  - term: Liquidation preference
    definition: A right for investors to receive their money back before others when a company is sold or closed.
  - term: Venture debt
    definition: A loan to a young company that has raised equity, repaid with interest and often with other rights.
  - term: Exit
    definition: The event, such as a sale or public listing, that lets investors turn ownership into money.
sources:
  - partech-2025
  - partech-2023
  - stripe-paystack
  - paystack-founding
  - ifc-econ-africa
  - startup-acts
quiz:
  - q: A company is valued at 2 million before an investor adds 500,000. What share does the investor own?
    options:
      - 25 per cent.
      - 20 per cent.
      - 50 per cent.
      - 4 per cent.
    answer: 1
    why: The value after investment is 2.5 million, and 500,000 is a fifth of it.
  - q: Why do venture investors need some companies to grow enormously?
    options:
      - Most of their investments return little or nothing, so a few must repay the whole fund.
      - Small gains are illegal.
      - Their money has no cost.
      - They only invest in one company.
    answer: 0
    why: Returns in venture portfolios are highly uneven.
  - q: What is an important difference between debt and equity?
    options:
      - Debt must be repaid with interest on agreed terms; equity investors share the gains and losses.
      - Equity must be repaid monthly.
      - Debt gives ownership of the company.
      - There is no difference.
    answer: 0
    why: Debt creates a fixed obligation, which is risky without steady revenue.
  - q: What did Partech report about African tech funding in 2023?
    options:
      - It doubled.
      - It fell sharply from 2022.
      - It was zero.
      - It came only from debt.
    answer: 1
    why: Total funding fell by close to half.
  - q: A liquidation preference mainly matters when
    options:
      - The company is sold for little compared with what investors put in.
      - The company has no investors.
      - The company pays a dividend.
      - A customer complains.
    answer: 0
    why: In a modest sale the preference decides who is paid first.
  - q: A small bakery wants to buy an oven. Which source is usually most suitable?
    options:
      - Venture capital seeking a hundredfold return.
      - Savings, a loan or credit matched to its steady income.
      - A public listing on a foreign exchange.
      - An unpaid competition prize only.
    answer: 1
    why: Its growth is steady and modest, which venture capital does not suit.
  - q: What is an exit?
    options:
      - A founder leaving the office early.
      - An event such as a sale that lets investors realise their ownership as money.
      - The closing of a bank account.
      - A customer unsubscribing.
    answer: 1
    why: Investors are repaid only when their shares can be sold.
---

News about African technology often arrives as funding rounds: a payments company raises tens of millions, a logistics start-up becomes worth a billion on paper. These stories are real but unrepresentative. Most businesses on the continent are financed by their owners' savings, family, informal credit and their own customers. This chapter explains how investment in young technology firms works, what the headline numbers measure and when it is, and is not, the right money to seek.

## What venture capital is

A **venture capital** fund gathers money from investors such as development finance institutions, pension funds, companies and wealthy individuals, and invests it in young firms in exchange for shares. The fund usually lasts around ten years: it invests in the early years and hopes to sell its holdings, its **exits**, later. Because young companies often fail, it expects a few very large successes to pay for everything else. A portfolio of ten companies might end like this:

```python
# Each number is the multiple returned on 100,000 invested in one company.
outcomes = [0, 0, 0, 0, 0, 0.5, 1, 1.5, 3, 30]
each = 100_000

invested = each * len(outcomes)
returned = sum(each * m for m in outcomes)
print(f"the fund gets back {returned / invested:.1f} times its money")
print(f"without the best company, {(returned - each * max(outcomes)) / invested:.2f} times")
```

```text
the fund gets back 3.6 times its money
without the best company, 0.60 times
```

Without one company the fund loses money. This explains investors' behaviour: they look for businesses that could grow very large, push them to grow fast and may show little interest in a sound firm that will grow steadily to a modest size.

```diagram
type: cycle
caption: How money moves through a venture fund over its life of about ten years.
steps:
  - { label: "Raise a fund", detail: "Institutions and individuals commit money" }
  - { label: "Invest", detail: "Buy shares in young companies, in rounds" }
  - { label: "Support", detail: "Advice, board seats, introductions" }
  - { label: "Exit", detail: "A sale or listing turns shares into money" }
  - { label: "Return", detail: "Investors are repaid and decide whether to back the next fund" }
```

## Stages and dilution

Funding usually arrives in rounds as a company shows progress: a pre-seed or seed round to test an idea, then series A, B and later rounds to expand. Each round sells new shares, so existing owners hold a smaller percentage, **dilution**, of what they hope is a larger company. The price is set by a **pre-money valuation**:

```python
founders = 1.0
rounds = (("seed", 500_000, 2_000_000), ("series A", 3_000_000, 12_000_000))

for name, raised, pre_money in rounds:
    sold = raised / (pre_money + raised)
    founders *= 1 - sold
    print(f"{name}: investors buy {sold:.0%}, founders now hold {founders:.0%}")
```

```text
seed: investors buy 20%, founders now hold 80%
series A: investors buy 20%, founders now hold 64%
```

A valuation is a price agreed between the parties for a share of an uncertain future, not a measure of cash in the bank. A higher valuation means less dilution now, but the company must then grow enough to justify it at the next round, or raise money at a lower one.

## Terms that matter

The percentage is not the whole deal. Investors often take a **liquidation preference**: on a sale or closure, they are repaid before others. With a single preference of the amount invested, which the investor may swap for their ownership share, the split depends on the price:

```python
invested = 3_000_000
share = 0.25

for sale in (2_000_000, 8_000_000, 20_000_000):
    investor = max(min(invested, sale), sale * share)
    print(f"sale {sale:>10,}: investor {investor:>10,.0f}, everyone else {sale - investor:>10,.0f}")
```

```text
sale  2,000,000: investor  2,000,000, everyone else          0
sale  8,000,000: investor  3,000,000, everyone else  5,000,000
sale 20,000,000: investor  5,000,000, everyone else 15,000,000
```

In the smallest sale the founders and employees receive nothing, although they still own most of the shares. Boards, veto rights, protections against future dilution and founders' vesting, earning their shares over time, also shape who controls the company. Founders should have documents read by a lawyer who knows the relevant law, and be wary of terms that look generous on price and strict elsewhere.

## Debt

A company with revenue may borrow instead of selling shares. **Venture debt** and other loans leave ownership intact, but must be repaid on schedule whether or not sales grow:

```python
principal = 10_000_000       # francs
monthly_rate = 0.02
months = 12

payment = principal * monthly_rate / (1 - (1 + monthly_rate) ** -months)
print(f"monthly payment {payment:,.0f} F, interest over the year {payment * months - principal:,.0f} F")
```

```text
monthly payment 945,596 F, interest over the year 1,347,152 F
```

A company must earn enough after its other costs to make nearly 950,000 francs of payments every month. Debt suits firms with predictable income, such as lenders financing goods that customers repay, more than firms still searching for a product.

## Runway: why young firms run out

Most young technology firms spend more than they earn while they build. The cash in the bank divided by the monthly shortfall is the **runway**, the time left to reach profit or raise again. Growth changes it dramatically:

```python
def runway(cash, costs, revenue, growth):
    """Months until revenue covers costs, or until the cash runs out."""
    month = 0
    while True:
        month += 1
        cash += revenue - costs
        if cash < 0:
            return f"runs out of cash in month {month}"
        if revenue >= costs:
            return f"covers its costs in month {month}, with {cash:,.0f} F left"
        revenue *= 1 + growth

for growth in (0.10, 0.05):
    print(f"growth {growth:.0%} a month: {runway(18_000_000, 2_500_000, 700_000, growth)}")
```

```text
growth 10% a month: covers its costs in month 15, with 2,740,737 F left
growth 5% a month: runs out of cash in month 12
```

The same firm with the same money survives or fails on a difference of five points in monthly growth. A founder who tracks runway every month can act early: cut costs, raise prices, seek money while there is still time to negotiate or change course. Waiting until the last two months leaves little room, and investors can tell.

## What investors examine

Before investing, a fund studies the team, the problem and market size, evidence that customers want the product (**traction**), the cost of winning a customer against what a customer brings in, competition, legal structure and ownership, and how money is recorded. This review is called due diligence. Founders who keep clean accounts, written agreements with co-founders and employees and clear ownership of their software pass it faster. Many investors also require the company to be registered in a particular way or place, which has tax and legal consequences that deserve advice before agreeing.

## The African picture

Investment in African technology companies rose quickly and then fell. The research firm Partech reported that total funding, equity and debt, fell from 6.5 billion US dollars in 2022 to 3.5 billion in 2023, a drop of about 46 per cent. Its report for 2025 recorded 4.1 billion, up a quarter on the year before, of which debt made up about two fifths, against about one sixth in 2019. Four countries, Kenya, South Africa, Egypt and Nigeria, received 72 per cent of the money, and financial technology received more than any other sector.

The concentration has causes: large or established markets, investors' networks and offices, clearer rules and examples of earlier success. It means founders elsewhere, including in Central Africa, often face fewer local investors, higher costs of due diligence for foreign ones and the need to show that their market can reach beyond one country. The volatility matters too. Companies that raised money on the expectation of another round in 2022 found it much harder to raise it in 2023, and some cut staff or closed.

> [!CASE] Paystack and Stripe
> Shola Akinlade and Ezra Olubi founded Paystack in Nigeria in 2015 to make it easier for businesses to accept payments online. It joined the American accelerator Y Combinator, raised money from investors and in 2018 closed a series A round led by the payments company Stripe. In October 2020 Stripe announced that it was acquiring Paystack; neither company disclosed the price, which was reported at more than 200 million US dollars.
>
> The sale was a prominent exit for an African technology company and showed investors that returns were possible. It also shows what it took: a clear problem faced by many businesses, a product that worked, patient growth before the sale and a buyer for whom Africa was strategically important. One success changes expectations; it does not mean most companies can follow the same path.

## Other support for young firms

Accelerators offer a short programme, mentoring and often a small investment for a share of the company. **Angel investors** are individuals who invest their own money early, sometimes with advice and contacts. Grants and prizes can pay for experiments that investors will not yet fund. Some lenders offer finance repaid as a share of monthly revenue, which rises and falls with sales. Development finance institutions, owned by governments, are important investors in many funds that operate in Africa, partly to draw in private money.

Several governments have also passed laws meant to support young innovative firms, often called start-up acts, with registers, tax relief or easier rules for firms that qualify. Tunisia adopted one in 2018 and Nigeria in 2022, and others, including Senegal and Côte d'Ivoire, have followed. Their effect depends on implementation: benefits that take months to claim or that a firm outside the capital never hears of change little. Reliable courts, quick business registration, stable rules and public buyers who pay on time may matter as much as any special law.

## Reading funding news

A headline saying that a start-up "raised 10 million dollars" can mean several things. The sum may combine shares sold for cash, loans still to be drawn, grants and money promised only if targets are met. A "billion-dollar valuation" usually comes from the price of the newest shares, which often carry preferences that older shares lack, multiplied by all shares, so it overstates what the whole company would fetch in a sale. Undisclosed amounts are common, and totals published by different research firms differ because they count different deals and dates.

Three questions make the news useful. What kind of money was it? What must happen for the company to be worth that price, in customers and revenue? And what will the money be spent on? A founder can learn more from a company's stated use of funds, hiring and entry into a new market than from the size of the number, and a student of the digital economy learns more from the pattern across many deals than from any single one.

A related habit is to separate the money raised from the problem solved. A firm that raises little and serves thousands of paying customers may matter more to an economy than one that raises a great deal and closes within three years. Both belong to the story, but only the first shows that a market exists, and a government or a university that judges its ecosystem by funding totals alone will reward the wrong things.

## Growing on customers' money

Many durable firms grow without outside equity, a practice often called bootstrapping. They sell before building where they can: a deposit for a first order, a yearly subscription paid in advance, a pilot paid by one larger client. Some offer a related service, such as consulting or delivery, whose income pays for developing a product. They keep fixed costs low by renting rather than buying, using existing platforms and hiring slowly, and they watch the cash cycle as closely as profit. Growth is slower and the founders carry more of the risk, but they keep control and answer first to customers. For a firm like Kolo Fresh, an agreement with a few hotels to pay part of a week's order in advance may be worth more than a pitch to an investor. Bootstrapping has limits too: some markets are won by whoever grows first, and a founder who refuses all outside money may lose to one who accepts it, so the choice should follow from the market rather than from pride.

## Choosing the right money

| Source | Suits | Cost or risk |
|---|---|---|
| Savings and customers | Most small firms; testing an idea | Limited size and speed |
| Family and informal groups | Small amounts with trust | Personal relationships at risk |
| Grants and competitions | Early experiments, social aims | Time spent applying; conditions |
| Bank and microfinance loans | Steady cash flow and assets | Fixed repayments, collateral |
| Angel and venture equity | Very high potential growth | Loss of ownership and control |
| Venture debt | Revenue plus prior equity | Repayment regardless of results |

Kolo Fresh sells vegetables with thin margins and steady demand. It is a good business to finance from customers' deposits, credit agreed with suppliers and perhaps a loan for a vehicle. It becomes a venture case only if Ngwe finds something that could be repeated at large scale, such as software that many distributors would pay for, and she is willing to give up ownership to pursue it. Taking venture money for a business that cannot grow that way tends to end badly for both sides.

## Exercises

1. A founder raises 1 million on a pre-money valuation of 4 million, then 5 million at 20 million. What do the founders hold, ignoring other shares?
2. Change the portfolio outcomes so that the fund returns less than it invested even with one large success. What does this say about risk?
3. In the preference example, at what sale price does the investor do better by taking the 25 per cent share?
4. A logistics firm earns 2 million francs a month after costs and wants a 10 million loan over a year at 2 per cent a month. Should it borrow?
5. Name three sources of finance available to a small business in your town and their main conditions.
6. In the runway model, what monthly growth rate is just enough to reach break-even? Find it by trial and explain the result.

## Summary

Venture capital finances a few exceptional successes and accepts many failures, so it suits only some firms. Each round dilutes owners, and terms such as liquidation preferences decide who is paid in a sale; debt keeps ownership but must be repaid. African tech funding fell sharply in 2023, recovered partly in 2025 with more debt and remains concentrated in four countries. Paystack's sale shows what is possible and how particular its conditions were.
