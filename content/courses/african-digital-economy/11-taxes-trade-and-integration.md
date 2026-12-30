---
title: Taxes, Trade and Integration
summary: How digital transactions and foreign platforms are taxed, what regional and global trade rules say about digital commerce and what a small exporter must check.
practice: 240
objectives:
  - Judge a tax on digital transactions by its revenue, fairness and effect on behaviour.
  - Explain how countries try to tax sales made by firms that have no office in their territory.
  - Map the national, regional, continental and global rules that apply to a cross-border digital sale.
terms:
  - term: Value added tax (VAT)
    definition: A tax on consumption collected at each stage of production and sale, with businesses deducting the tax paid on their inputs.
  - term: Destination principle
    definition: The rule that cross-border sales are taxed where the customer is, not where the seller is.
  - term: Significant economic presence
    definition: A test that lets a country tax a foreign firm that earns substantial income from its residents without any physical office there.
  - term: Tax incidence
    definition: The question of who actually bears a tax once prices, wages and behaviour have adjusted.
  - term: Customs duty
    definition: A tax charged on goods, or potentially on digital transmissions, when they cross a border.
  - term: Rules of origin
    definition: The criteria that decide which country a product comes from, and so whether it receives preferential treatment.
sources:
  - gsma-elevy
  - elevy-repeal
  - cameroon-momo-tax
  - ids-momo-tax
  - vat-toolkit
  - cameroon-sep-2026
  - un-tax-2026
  - afcfta-digital
  - afcfta-ratification
  - mc14-ecommerce
  - papss-launch
quiz:
  - q: A government taxes every mobile money transfer. Which response is most likely among some users?
    options:
      - They send more transfers than before.
      - Some return to cash or find untaxed ways to pay.
      - They stop earning money.
      - Nothing changes, because taxes never affect behaviour.
    answer: 1
    why: A tax on a transaction raises the price of using that channel, so some people switch.
  - q: What did Ghana do with its levy on electronic transfers in 2025?
    options:
      - It abolished it.
      - It doubled it.
      - It extended it to cash.
      - It replaced it with a tax on radios.
    answer: 0
    why: The levy, introduced in 2022 and reduced in 2023, was abolished in April 2025.
  - q: Under the destination principle, where is a streaming subscription bought by a resident of Cameroon taxed?
    options:
      - Where the company has its head office.
      - In the country of the customer.
      - Nowhere.
      - Only where the servers are.
    answer: 1
    why: Consumption taxes follow the customer.
  - q: What happened at the WTO ministerial conference in Yaoundé in March 2026 to the moratorium on duties on electronic transmissions?
    options:
      - It was made permanent.
      - It was not renewed and lapsed.
      - It was extended for ten years.
      - It was never discussed.
    answer: 1
    why: Members did not reach consensus, and the moratorium expired at the end of the month.
  - q: What does the AfCFTA Protocol on Digital Trade need before it can take effect?
    options:
      - Nothing, because adoption is enough.
      - A minimum number of ratifications by member states.
      - Approval by every company in Africa.
      - A vote by the World Trade Organization.
    answer: 1
    why: It enters into force once twenty-two states have ratified it.
  - q: A tax is charged to a company, which then raises its prices. Who may bear it?
    options:
      - Only the company's owners, always.
      - Partly customers, depending on how they respond to the price.
      - Only the tax office.
      - Nobody.
    answer: 1
    why: The legal payer and the person who bears the cost can differ.
  - q: Which record is most useful when a cross-border buyer disputes a sale?
    options:
      - A memory of a phone call.
      - A dated order with price, delivery terms and proof of delivery.
      - A logo.
      - The number of social media followers.
    answer: 1
    why: Evidence of what was agreed and delivered decides disputes.
---

One morning Ngwe's accountant explains why last month's mobile money statement shows small deductions that were not operator fees. The same week a buyer in Gabon asks whether Kolo Fresh could ship dried spices, and a software firm abroad that she pays each month adds a tax line to its invoice. Each of these is a question of how states tax and regulate transactions that are fast, traceable and increasingly international. The answers shape the price of using digital services, the revenue that pays for roads and schools and the reach of a small firm's market.

## Why digital activity is hard to tax

Tax systems were built around things that are easy to locate: a shop, a factory, a port, a salary paid by an employer. A digital service can be sold to millions of people in a country by a firm with no office, staff or property there. Its most valuable assets, software, brands and data, can be held almost anywhere. Profits are taxed where rules say the value was created, and countries disagree about where that is. At the other end of the scale, much local digital commerce is informal: a seller taking orders on a messaging application and payments by mobile money may never have registered a business.

Digital payments also create records, and records make some things easier to tax. A government that struggles to tax informal traders may see a mobile money transfer as a convenient place to collect. The attraction is obvious, since the money passes through a few large operators that can deduct the tax automatically. The cost is that such a tax falls on the act of paying digitally rather than on income or profit, and can push people back to the cash that digital payments were meant to replace.

## What makes a tax good or bad

Economists usually judge a tax by four questions.

| Question | What to look for |
|---|---|
| How much does it raise? | Revenue after the cost of collection and any lost activity |
| Who bears it? | Whether the burden falls more heavily, relative to income, on poorer people |
| What does it change? | Whether people or firms alter behaviour to avoid it |
| How simple and predictable is it? | Whether people can understand it, comply and plan |

The legal payer and the person who bears the cost can differ. This is **tax incidence**. A levy deducted from a sender may be passed on as a higher price for goods; a tax on a foreign platform may appear as a higher subscription. To judge a tax, ask who ends up with less, not only whose name is on the form.

## Taxing the transfer: two experiences

From 1 January 2022, Cameroon applied a tax of 0.2 per cent to mobile money transfers and withdrawals. The rate sounds small, but it applies to the whole amount moved, not to any profit, and can apply more than once to the same money as it is sent and then cashed out. The measure prompted public protest under the slogan "End Mobile Money Tax", and the International Monetary Fund urged caution about its effects. Research published by the Institute of Development Studies reported that agents' revenues fell.

The cumulative effect depends on how often money is moved. The sketch below is illustrative: it assumes a tax of 0.2 per cent on both transfers and withdrawals, and ignores operator fees:

```python
RATE = 0.002

def levy(amounts):
    return sum(amounts) * RATE

customer_payments = [3_000_000]     # francs received from customers in a month
farmer_transfers = [2_000_000]      # sent to farmers
farmer_cashouts = [2_000_000]       # farmers withdraw what they receive

total = levy(customer_payments) + levy(farmer_transfers) + levy(farmer_cashouts)
margin = 3_000_000 * 0.08           # an 8 per cent profit margin

print(f"tax along the chain: {total:,.0f} F")
print(f"share of the firm's monthly margin: {total / margin:.1%}")
```

```text
tax along the chain: 14,000 F
share of the firm's monthly margin: 5.8%
```

A tax of two francs in every thousand can amount to a few per cent of a small firm's profit, because margins are thin and money passes through several hands. Some of it will be borne by farmers, some by customers and some by the firm, depending on who can change behaviour or price.

> [!CASE] Ghana's electronic transfer levy
> In May 2022, Ghana introduced a 1.5 per cent levy on electronic transfers, including mobile money, above 100 cedis a day, at a time of serious pressure on public finances. According to a study by the GSMA, the industry body for mobile operators, average mobile money usage fell by a quarter just after the levy took effect, transaction values and operator revenues fell by up to 35 per cent year on year, and cash withdrawals, which were exempt, rose sharply. The government cut the rate to 1 per cent in 2023 and abolished the levy in April 2025.
>
> The GSMA has an interest in the outcome, and an independent evaluation might measure the effects differently. The broad pattern is nevertheless one that other countries should weigh: a tax on a channel changes how people use the channel, and revenue forecasts that assume unchanged behaviour are likely to disappoint.

## Taxing sellers who are far away

A local shop charges value added tax; a foreign seller that ships or streams to the same customer may charge none. This costs revenue and puts local firms at a disadvantage. The usual answer for **VAT** is the **destination principle**: tax the sale where the customer is. Collecting it from a foreign firm requires a way to register, calculate and pay without a local office. A toolkit published in 2023 by the OECD and the World Bank Group, with the African Tax Administration Forum, advises African administrations on doing this, including a simplified online registration for foreign suppliers and making digital platforms responsible for collecting tax on the sales they arrange.

```diagram
type: flow
caption: One way to collect value added tax on a sale from abroad.
steps:
  - { label: "Sale", detail: "A resident buys a subscription from a foreign firm" }
  - { label: "Registration", detail: "The firm, above a threshold, registers online with the tax office" }
  - { label: "Charge", detail: "It adds the local tax to the price" }
  - { label: "Remit", detail: "It declares and pays on a regular return" }
  - { label: "Check", detail: "The office compares returns with payment data" }
```

Taxing the foreign firm's profit is harder, since profit taxes have traditionally required a physical presence. Some countries now use a test of **significant economic presence**: a firm that earns enough from residents, or has enough local users, is treated as taxable. Cameroon is one of several African countries to have done this. Its 2026 finance law applies a tax of 3 per cent to the Cameroon-sourced gross receipts of non-resident digital businesses that pass the test, with monthly returns, and reported thresholds based on receipts or the number of users. Such measures raise revenue quickly, but a tax on gross receipts ignores whether the firm made a profit, and may be passed on to local customers and advertisers.

International rules are also being renegotiated. In 2021 a large group of countries meeting under the OECD agreed a reform that includes a global minimum tax on large multinational companies; the part that would share more of the largest firms' profits with the countries where their customers are has not taken effect. Many African states have pressed for negotiations within the United Nations instead, and talks on a framework convention on tax cooperation are scheduled to run from 2025 to 2027. The argument is about whose rules decide where profits are taxed.

## Trade rules for digital commerce

A cross-border digital sale can involve goods ordered online, which still pass through customs; services delivered online, such as design or programming; and flows of data. Several layers of rules may apply at once.

```diagram
type: layers
caption: The rules that can apply to a single cross-border digital sale, from the widest to the nearest.
layers:
  - { label: "Global", detail: "World Trade Organization commitments and agreements among some members" }
  - { label: "Continental", detail: "The African Continental Free Trade Area and its protocols" }
  - { label: "Regional", detail: "Communities such as CEMAC or ECOWAS: customs, currency, payments" }
  - { label: "National", detail: "Licences, tax, consumer and data protection laws on each side" }
```

At the global level, members of the World Trade Organization agreed in 1998 not to charge customs duties on electronic transmissions, and renewed that moratorium at successive meetings. At the ministerial conference held in Yaoundé in March 2026, they did not agree to renew it again, and it lapsed at the end of that month. Governments are now free in principle to consider such duties, though collecting a duty on a download or a data stream would be technically difficult and could raise costs for local businesses that rely on foreign software.

Across Africa, trading under the **African Continental Free Trade Area** began in 2021. Its Protocol on Digital Trade was adopted in February 2024, and eight annexes followed in February 2025, on subjects including rules of origin for digital products, digital identities, cross-border payments and data transfers, source code, cybersecurity and financial technology. The protocol takes effect only once twenty-two states have ratified it, and as of late 2026 it had not done so. An agreement on paper is not yet a market: it must be ratified, written into national law and applied by customs officers, regulators and banks.

Payments are part of the same project. The Pan-African Payment and Settlement System, launched in 2022, lets participating banks settle payments between African currencies without first converting through a foreign currency. Its usefulness to a small trader depends on whether the trader's own bank or wallet provider is connected.

## A small firm crossing a border

Suppose Ngwe wants to sell packets of dried spices to a shop in Libreville. Gabon is, like Cameroon, a member of CEMAC and uses the same currency, which removes exchange risk but not paperwork. She should check which food safety and labelling rules apply; whether the product qualifies as originating in the region, under its **rules of origin**, and so for reduced duty; what documents customs and transporters require; how the buyer will pay and what that costs; who is responsible if goods are lost or spoiled; and what records each tax office will expect. A first small shipment is a cheap way to learn where the real obstacles lie, which are often at checkpoints and in documents rather than in the rules themselves.

The software service she buys is a trade in the other direction. If the supplier charges local value added tax, Kolo Fresh should keep the invoice; if the business is registered for tax, it may be able to deduct some of it, depending on the law. If the supplier charges nothing, the firm may still have duties of its own, which a local adviser can explain.

## Selling services rather than goods

A designer in Douala who builds a website for a client in France exports a service, and no parcel passes a customs post. The obstacles are different. The client may deduct a withholding tax from the payment, which a tax treaty or local credit may or may not reduce. Receiving money from abroad depends on what payment services and currency rules allow, and conversion and transfer fees can take a noticeable share of a small invoice. A contract should state the work, the price and currency, who owns the result, how disputes are settled and when payment is due. Payment in stages, such as a part in advance and the rest on delivery, protects both sides where neither can easily take the other to court.

## Keeping records and staying formal

Registration has costs: fees, time and tax. It also brings the ability to open a business account, sign contracts with larger buyers, apply for finance and defend rights in court. Many countries offer simplified regimes for very small firms. Whatever the regime, three habits make compliance far easier: keep business and personal money in separate accounts or wallets; record every sale and purchase on the day it happens; and keep invoices, transfer confirmations and delivery notes together. A short monthly check against the wallet statement catches mistakes while they are still easy to fix.

Public money also has two sides. Citizens and firms that pay taxes have reason to ask what the revenue builds, and a government that wants willing compliance does well to show it. A levy that is explained, predictable and visibly spent will meet less resistance than one announced suddenly and collected silently.

## Exercises

1. Take a month of a small business's payments and calculate a 0.2 per cent levy on every transfer and withdrawal. Compare it with the month's profit.
2. For one tax in your country, answer the four questions in the table above.
3. A foreign streaming service charges no tax to local users. Who gains, who loses and what would you change?
4. List the documents needed to send a small shipment of food to a neighbouring country, and check one item with an official source.
5. Explain to a colleague why the adoption of a trade protocol does not by itself change what a trader can do.

## Summary

Digital transactions are easy to record and foreign digital firms are hard to reach, so governments have taxed both in new ways. Taxes on transfers can push people back to cash, as Ghana's experience suggests; consumption taxes can follow the customer; taxes on foreign firms' receipts are spreading while global rules are renegotiated. Trade rules sit in layers, from the World Trade Organization to national law, and a small firm learns most by checking each step of a real sale and keeping good records.
