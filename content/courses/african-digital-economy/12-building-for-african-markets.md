---
title: Building for African Markets
summary: Designing digital products that fit real constraints, with evidence from agriculture, health and energy, and a test of whether the numbers work.
practice: 300
objectives:
  - Turn the constraints of a market into design requirements.
  - Weigh the evidence behind claims that a digital service improves lives.
  - Calculate the unit economics of a pay-as-you-go service and test it before building.
terms:
  - term: Unit economics
    definition: The revenue and costs attached to one customer or one sale, used to see whether growth would make money or lose it.
  - term: Pay-as-you-go
    definition: A way of selling equipment or services through small repeated payments, often with remote control of access.
  - term: Assisted channel
    definition: A person, such as an agent or shopkeeper, who helps customers use a digital service.
  - term: Concierge test
    definition: Delivering a service by hand to a few customers before building software for it.
  - term: Extension service
    definition: Advice given to farmers about practices, inputs, weather and markets.
  - term: Churn
    definition: The share of customers who stop using or paying for a service in a period.
sources:
  - aker-2010
  - fabregas-2019
  - zipline-lancet
  - zipline-ubc
  - mkopa-impact
  - mkopa-customers
  - mission-300
  - wb-digital-africa
  - shapshak-ted
quiz:
  - q: A service needs a new smartphone and a steady connection, but its target users have basic phones. What is the most sensible response?
    options:
      - Launch and wait for users to upgrade.
      - Design for the phones and connections they have, or add a person who assists.
      - Raise the price.
      - Remove the service's main function.
    answer: 1
    why: A product that does not fit its users' devices and networks will not reach them.
  - q: What did Jenny Aker's study of grain markets in Niger find after mobile phone coverage arrived?
    options:
      - Price differences between markets fell.
      - Harvests doubled.
      - Grain stopped being sold.
      - All farmers bought smartphones.
    answer: 0
    why: Better information reduced the spread of prices between markets by roughly a tenth or more.
  - q: A meta-analysis of digital farm advice found modest average gains in yields. What follows?
    options:
      - The advice is useless.
      - Small gains at very low cost per farmer can still be worthwhile, though they are no transformation.
      - Yields always double.
      - Advice should be given only by drone.
    answer: 1
    why: The size of an effect must be compared with its cost and reach.
  - q: In a pay-as-you-go business, what happens to profit when more customers stop paying?
    options:
      - It rises.
      - It falls, because revenue is lost while the cost of the equipment has been paid.
      - It stays the same.
      - It becomes impossible to calculate.
    answer: 1
    why: The company pays for the equipment up front and earns only as customers pay.
  - q: Why is a concierge test useful?
    options:
      - It reveals whether people will pay and what goes wrong before money is spent on software.
      - It removes the need for customers.
      - It guarantees success.
      - It replaces all accounting.
    answer: 0
    why: Manual delivery is slow but cheap to change.
  - q: A device maker can lock a phone remotely when a payment is missed. Which question matters most?
    options:
      - Whether the lock is in a nice colour.
      - Whether customers understood the terms, how hardship is handled and what access remains for emergencies.
      - Whether the company has a large office.
      - Whether competitors use the same font.
    answer: 1
    why: Remote control of a device creates real power over people who may depend on it.
  - q: Which is the best first measure of whether a small new service is wanted?
    options:
      - The number of compliments received.
      - How many people pay, and pay again.
      - The number of features built.
      - The size of the team.
    answer: 1
    why: Repeated payment is stronger evidence of value than opinion.
---

After a year of running Kolo Fresh, Ngwe has spreadsheets that other vegetable distributors would envy, and two of them have asked whether she could build the same thing for them. It is tempting to sketch an app with maps, dashboards and automatic forecasts. A better first question is what problem those distributors actually have, on what phones, with what connection and how much they would pay. This chapter brings the course together: the infrastructure, payments, identity, work, money and rules of earlier chapters are the conditions any new product must live within.

## Constraints as design requirements

Earlier chapters described people who have coverage but do not use mobile internet, pay more of their income for data than the international target, work informally, use cash or mobile money and live at addresses described by landmarks. These are not obstacles to work around at the end. They are the specification.

| Constraint | A design response |
|---|---|
| Basic or shared phones | Offer text messages or USSD menus; allow one phone to serve several accounts safely |
| Expensive or unreliable data | Keep pages small, work offline and send later, avoid heavy images |
| Unreliable power | Do not require an always-on device; show what has been saved |
| Several languages and varied literacy | Use short sentences, icons with words, voice where useful |
| Low trust in strangers | Let people pay on delivery, show a real contact, keep promises visibly |
| Cash and mobile money together | Accept both and reconcile them without double entry |
| No formal address | Store landmarks and a phone number; confirm by call |

People also help people. An **assisted channel**, an agent, shop or cooperative officer who registers customers and solves problems, has driven much of the adoption of mobile money and solar home systems. Designing for that person, with a simple screen and a fair commission, is often more important than designing for the end user alone.

## Agriculture: information and advice

Farmers and traders have long faced poor information: what price is paid two towns away, when the rains will come, which seed to use. Phones can carry it cheaply, and the evidence shows gains that are real but moderate. The economist Jenny Aker studied grain markets in Niger as mobile coverage spread between 2001 and 2006 and found that it reduced the dispersion of prices between markets by 10 to 16 per cent, with larger effects where transport was costly. Better information lets traders move goods where they are scarce.

Advice sent by phone, a digital **extension service**, has been tested in several countries. A 2019 review by Raissa Fabregas, Michael Kremer and Frank Schilbach, published in the journal Science, estimated that such information raised yields by about 4 per cent and the odds of using recommended inputs by about 22 per cent. A few per cent is not a transformation, but if the advice costs very little per farmer and reaches many, its total value can far exceed its cost. The same evidence warns against promising more: advice cannot replace a road, a loan for fertiliser or a buyer.

## Health: moving what is needed

In health care, digital tools can schedule, remind, record and connect, and can also steer physical deliveries. From 2016, the company Zipline worked with Rwanda's government to fly blood to hospitals by drone, with orders placed by phone and packages dropped by parachute. A study published in The Lancet Global Health in 2022, covering deliveries to twenty facilities, found that drones delivered on average 79 minutes faster than road transport and that the number of blood units expiring unused fell by two thirds after a year of service. The study did not analyse cost-effectiveness, which a ministry would need before extending such a system.

The example shows that the digital layer is one part of a working service: it needs a central store of blood, trained staff, reliable ordering, safe airspace rules and a public buyer willing to pay. A tool that solves one part while ignoring the others tends to remain a pilot.

## Energy: paying a little at a time

Large numbers of people in Africa still lack electricity. The World Bank and the African Development Bank launched an effort called Mission 300 to connect 300 million people in Sub-Saharan Africa by 2030, through grids and off-grid systems together. Off-grid solar companies made one kind of purchase possible with **pay-as-you-go**: a household pays a small deposit for a panel, battery and lamps, then pays in small amounts, often by mobile money, until the equipment is its own. Software switches the device off if payments stop.

> [!CASE] M-KOPA
> M-KOPA, founded in Kenya, began by financing solar home systems through daily mobile money payments and later used the same method for smartphones, appliances and loans. The company reported about 10 million customers in 2025, revenue of about 600 million US dollars and about 1.3 million smartphones sold that year.
>
> Its growth shows what a payment record can do: a customer with no bank history can get a useful asset on credit, and a record of payments can open further credit. Critics question the total price of paying in instalments compared with cash, and the power of remotely locking a device that a person may need for work or emergencies. Both points are true, and a responsible design answers them with clear total prices, fair treatment of hardship and data used only for stated purposes.

## Reaching customers

A good product that nobody hears of fails as surely as a bad one. In many markets the channels that work are physical and personal: a trader association that lets a company present at its meeting, a cooperative officer whom farmers already trust, a mobile operator or bank that can bundle a service, a shop that registers users for a commission, a neighbour who shows how it is done. Each channel takes a share of the price and imposes its own conditions. A partnership with a large firm can bring many users quickly, and can also leave a small one dependent on a partner who may copy the service or change the fee.

Pricing should fit how money arrives. A monthly subscription suits a salaried user and fails a trader whose income changes daily, who may prefer a small fee per order or a weekly payment. Free trials help people try something unfamiliar, but users who have never paid tell you little about whether they will. Ask early for a small payment, even a symbolic one, and watch who pays again.

## Will the numbers work?

A product that people like can still lose money on every customer. **Unit economics** compare what one customer brings with what serving that customer costs. Consider an invented solar kit that costs the company 60,000 francs, sold for a deposit of 10,000 francs and 250 francs a day for a year, with 8,000 francs of service and collection costs per customer. Suppose some share of customers stop paying halfway and the equipment is not recovered:

```python
def profit_per_customer(stop_share):
    full = 10_000 + 250 * 365
    half = 10_000 + 250 * 365 / 2
    revenue = (1 - stop_share) * full + stop_share * half
    return revenue - 60_000 - 8_000

for stop_share in (0.0, 0.15, 0.35, 0.60):
    print(f"{stop_share:>4.0%} stop halfway: {profit_per_customer(stop_share):>8,.0f} F per customer")

print(f"a paying customer pays {10_000 + 250 * 365:,.0f} F in total")
```

```text
  0% stop halfway:   33,250 F per customer
 15% stop halfway:   26,406 F per customer
 35% stop halfway:   17,281 F per customer
 60% stop halfway:    5,875 F per customer
a paying customer pays 101,250 F in total
```

The model ignores the cost of the money tied up, which is significant over a year, and fraud, repairs and currency changes. Even so it shows the levers: the price of the equipment, the cost of serving, how many stop (**churn**) and how long payments last. The customer pays far more than the hardware cost, and whether that is fair depends on the service received and the alternatives available.

## Measuring what matters

Totals such as downloads and registered accounts grow even when a product is failing, since they never fall. More useful measures follow behaviour: how many users were active last week, what share of those who started a month ago still use the service, how often orders are completed without a phone call to fix them, how much it costs to win a customer and how long that customer takes to repay the cost. Comparing groups who started in different months shows whether the product is improving. A short list reviewed every week, with one person responsible for each number, beats a long dashboard that nobody opens.

Averages hide people. A service may work well in the city and badly in a village with weak coverage, or for men who own smartphones and not for women who share them. Breaking a measure down by place, gender and type of phone shows who is being left out, and often which fix would help most.

## Testing before building

Software is expensive to write and more expensive to change once people depend on it. A **concierge test** delivers the service by hand first. Ngwe could run the two distributors' orders herself for a month, using her own spreadsheets and messages, charge a small fee and note every exception: the customer who pays late, the rider who cannot find the shop, the price that changes at noon. If the distributors pay again the second month, there is something worth building.

```diagram
type: flow
caption: A path from a problem to a product without betting everything on the first idea.
steps:
  - { label: "Observe", detail: "Watch the work and count the problem" }
  - { label: "Offer by hand", detail: "Serve a few paying customers manually" }
  - { label: "Automate the pain", detail: "Build only the step that costs most time" }
  - { label: "Measure", detail: "Track use, repeat payment, errors and cost to serve" }
  - { label: "Expand or stop", detail: "Grow only if the numbers hold in a second town" }
```

## From one town to many

Growth exposes assumptions. A second town may speak another language, have weaker coverage or a different habit of paying. A second country adds a currency, a licence, a data protection authority, tax registration and a mobile money system that may not connect with the first. Build for one place well, write down what was specific to it, and treat each new market as a new test rather than a copy. Sometimes the right answer is to stay where the service works and earns, or to license the method to a local partner who knows the ground. Growth that loses money in one town will usually lose more in two, so the unit economics of the first market are the test to pass before the second.

## Bringing the course together

Before building, a short review against the themes of this course catches most early mistakes.

| Theme | Question to answer | Chapter |
|---|---|---|
| Connection | What phones, coverage and data can users afford? | Getting connected |
| Money | How will users pay, and what does it cost them? | Mobile money; payments |
| Identity | How will people be recognised without excluding anyone? | Identity and public infrastructure |
| Trade | How are goods delivered and returns handled? | E-commerce and logistics |
| Work | Who does the work, on what terms? | Platforms and digital work |
| Finance | Where does the money to start and grow come from? | Start-ups and investment |
| Skills | Who can run and maintain it locally? | Digital skills and talent |
| Rules | Which licences, data, consumer and tax rules apply? | Rules, data and access; taxes and trade |

## Responsibility

A digital product can do harm as well as good: debt that a family cannot repay, data used in ways people did not expect, exclusion of those without phones or papers, riders pushed to speed, batteries and electronics thrown away. Asking before launch who could be hurt, how they could complain and what the firm will do when something fails costs little. So does asking what happens to customers if the company closes. The best products for these markets tend to be modest, dependable and honest about their limits, and they improve because their makers stay close to the people who use them.

## Exercises

1. Choose a service you use and list three constraints it handles well and two it ignores.
2. Change the pay-as-you-go model so that a fifth of the equipment is recovered and resold for 25,000 francs. How does profit change?
3. Read one of the studies cited in this chapter, or a summary of it, and state what it did not measure.
4. Plan a two-week concierge test for a problem in your town: customers, price, what you will record and when you would stop.
5. Write the three questions a mayor should ask before buying a digital service from a young firm.

## Summary

Constraints of devices, data, power, language and trust are the specification of a product, and people who assist users are part of the design. Evidence from markets, farm advice and drone delivery shows real but specific gains. Pay-as-you-go opens purchases to people without savings while raising fair questions about price and control. Unit economics and concierge tests show whether an idea holds before money is spent building it.
