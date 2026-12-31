---
title: Measuring a Digital Economy
summary: What the term covers, what national accounts can and cannot see, how to read the large numbers quoted about Africa and why one continent is many markets.
practice: 180
objectives:
  - Distinguish the digital sector, the digital economy and the wider use of digital tools.
  - Explain what gross domestic product measures and why much digital activity escapes it.
  - Read a headline statistic critically, checking its definition, source, date and unit.
terms:
  - term: Digital economy
    definition: The part of economic activity that depends on digital technologies, from telecom networks and software to trade arranged through online platforms.
  - term: Gross domestic product
    definition: The value added by production within a country in a period, after subtracting the inputs used up in making it.
  - term: Value added
    definition: The price of what a business sells minus the cost of the goods and services it bought from others to make it.
  - term: Rebasing
    definition: Updating the reference year and the data used to calculate national accounts so that they reflect the economy as it now is.
  - term: Informal economy
    definition: Work and businesses that are not registered or not covered by labour law and social protection.
  - term: Transaction value
    definition: The total amount of money moved through a service, which is not the same as the income it creates.
sources:
  - google-ifc-2020
  - usitc-nigeria
  - ilo-informal
  - gsma-mea-2026
  - gsma-momo-2026
  - wb-digital-africa
quiz:
  - q: Which of these belongs to the core digital sector rather than the wider digitalised economy?
    options:
      - A farmer who checks prices by text message.
      - A shop that accepts mobile money.
      - A company that builds and runs mobile networks.
      - A teacher who sends homework by messaging app.
    answer: 2
    why: Telecoms and software produce digital services themselves, while the others use them in other activities.
  - q: An agent moves 100,000 francs for customers and earns 500 francs in commission. What is closest to the value the agent adds?
    options:
      - 100,000 francs.
      - 99,500 francs.
      - About 500 francs, less any costs of providing the service.
      - Nothing, because no goods are made.
    answer: 2
    why: The money moved belongs to the customers; only the service the agent performs is production.
  - q: Why did Nigeria's estimated GDP rise sharply in April 2014?
    options:
      - The statistics were updated to count and weigh activities that had grown since 1990.
      - The economy doubled in a single month.
      - The currency was replaced.
      - Oil prices tripled overnight.
    answer: 0
    why: Rebasing changed the measurement, not the incomes people actually earned.
  - q: A report says a country's internet economy will reach a certain share of GDP by 2030. What should you ask first?
    options:
      - Whether the report has many pages.
      - Whether the figure is round.
      - Which colour the chart uses.
      - What is counted, who produced the estimate and on what assumptions.
    answer: 3
    why: Definitions and assumptions can change such an estimate by a large amount.
  - q: Why is a free messaging service hard to see in GDP?
    options:
      - No price is paid for it, so its value to users is not recorded.
      - It is illegal to count it.
      - It uses no electricity.
      - Only foreign companies can offer it.
    answer: 0
    why: National accounts mostly record transactions with prices.
  - q: What does the high share of informal employment in Africa imply for measuring digital activity?
    options:
      - Much activity, including digitally arranged work, may be missed or poorly recorded.
      - Digital work does not exist.
      - All digital businesses are informal.
      - GDP is always too high.
    answer: 0
    why: Unregistered work leaves few records for statisticians to use.
  - q: Two countries have the same number of mobile money accounts per person. What can you conclude about their use of mobile money?
    options:
      - Little without knowing how many accounts are active and what they are used for.
      - They use it equally.
      - The larger country uses it more.
      - Neither uses cash.
    answer: 0
    why: Registered accounts include many that are dormant or duplicated.
---

A vegetable seller in Douala takes orders on a messaging application, is paid by mobile money, books a motorcycle rider on a ride-hailing platform and buys stock from a farmer whose phone she calls each morning. Is she part of the digital economy? Her product is tomatoes. Nothing she sells is digital. Yet almost every step of her business now runs through a network. The answer depends on where the line is drawn, and much confusion about the African digital economy comes from comparing numbers that draw it in different places. This course begins with definitions and measurement, then works through connectivity, payments, identity, commerce, work, capital, skills, rules, taxes and strategy.

## Three circles

It helps to picture three circles, one inside the next. The innermost is the **core digital sector**: the companies that make and run the technology itself, such as mobile operators, internet providers, equipment makers, software firms and data centres. The middle circle adds activities that exist because of those technologies: online marketplaces, ride-hailing and delivery platforms, digital payments, streaming and remote services sold across borders. The outer circle adds every other business that uses digital tools to do what it already did, such as the tomato seller, a clinic that sends appointment reminders or a cooperative that records its members' harvests on a tablet. Statisticians and consultants use different words for these circles, but the idea is the same, and the size of the number depends heavily on which circle is measured.

```diagram
type: layers
caption: Three ways to draw the boundary of the digital economy, from narrow to broad.
layers:
  - { label: "Core digital sector", detail: "Makes and runs the technology", items: ["Mobile networks", "Internet providers", "Software", "Data centres"] }
  - { label: "Digital services", detail: "Exists because of the technology", items: ["Marketplaces", "Ride-hailing", "Mobile money", "Remote services"] }
  - { label: "Digitalised economy", detail: "Ordinary activity using digital tools", items: ["Farming", "Retail", "Health", "Public services"] }
```

A narrow definition gives a small, fairly reliable figure. A broad one gives a large figure that rests on estimates of how much of farming or retail has changed because of a phone. Neither is wrong, but they cannot be compared with each other, and a claim that the digital economy of one country is bigger than another's means little unless both used the same circle.

## What GDP measures

Governments measure output as **gross domestic product**: the **value added** by production within a country. A business adds value equal to what it sells minus what it bought from others. The subtraction matters. If a mill buys maize for 100,000 francs and sells flour for 140,000, its value added is 40,000 francs, not 140,000, because the maize was already counted when the farmer grew it.

The same rule explains why some impressive digital numbers are not output at all. Money moved through a payment service is **transaction value**. It belongs to the people who sent it. The service's contribution to GDP is what it charges, less its costs, together with the activity it makes possible. A short calculation shows the difference for one mobile money agent on an ordinary morning:

```python
transactions = [25_000, 10_000, 5_000, 60_000]   # francs deposited or withdrawn
commission_rate = 0.005

moved = sum(transactions)
earned = moved * commission_rate
print(f"moved {moved:,} F, agent earns {earned:,.0f} F")
print(f"the commission is {earned / moved:.1%} of the value moved")
```

```text
moved 100,000 F, agent earns 500 F
the commission is 0.5% of the value moved
```

When the industry reported that mobile money processed more than two trillion US dollars worldwide in 2025, that was the value of money moved, not income created. It is a striking measure of how much people rely on the service. It is not comparable with a country's GDP, and quoting it as if it were is a common error.

## What GDP misses

National accounts record mainly transactions that have prices. Three kinds of digital activity slip past them.

The first is free services. A family that replaces paid international calls with free voice calls over the internet gets the same or better service, while recorded spending falls. The benefit to them is real; the accounts barely see it. The second is informal work. The International Labour Organization estimated in 2018 that about 86 per cent of employment in Africa was informal, the highest share of any world region. A seller who finds customers through social media, is paid in cash or mobile money and keeps no accounts leaves little trace for statisticians, who must estimate such activity from surveys taken every few years. The third is new activity that the statistical system has not yet learned to count, because the surveys, lists of businesses and weights it uses describe the economy of an earlier time.

> [!CASE] Nigeria rebases its economy, 2014
> Until April 2014 Nigeria's national accounts used 1990 as their base year, describing an economy in which mobile phones were almost unknown. When the National Bureau of Statistics moved the base year to 2010 and improved its data, estimated GDP for 2013 rose from 42.4 trillion naira to 80.2 trillion naira, about 510 billion US dollars, an increase of roughly 89 per cent. Nigeria overtook South Africa as the continent's largest economy on paper.
>
> Telecommunications, which barely registered in the old accounts, now carried real weight, and industries such as information technology, online retail, music and the Nigerian film industry were better counted. No one's income doubled that week. The measurement caught up with changes that had happened over two decades. The episode is a reminder that comparisons across years or countries are only sound when the accounts behind them are similar, and that fast-changing sectors are the ones old methods are most likely to miss.

## Reading the large numbers

Estimates of Africa's digital economy are often large, round and widely repeated. A report by Google and the International Finance Corporation in 2020 projected that the continent's internet economy could reach about 180 billion US dollars, around 5.2 per cent of GDP, by 2025. The mobile industry association GSMA reported that mobile technologies and services contributed about 240 billion US dollars, or 7.8 per cent of Africa's GDP, in 2025, and forecast 290 billion by 2030. The two figures count different things, use different methods and were produced for different purposes. Neither is a measurement in the way a census count is.

| Figure | What it describes | What it does not show |
|---|---|---|
| Projected internet economy of 180 billion dollars | A scenario for 2025, including effects on other sectors | What actually happened by 2025 |
| Mobile contribution of 240 billion dollars | The industry's estimate of mobile's share of GDP, including indirect effects | The share earned by African firms or workers |
| Two trillion dollars in mobile money | Money moved through the service worldwide | Income or output created |
| Registered accounts | Accounts ever opened and still on the books | How many people use them, or how often |

Five questions protect a reader. What exactly is counted? Who produced the figure, and do they have an interest in its size? Is it a measurement, an estimate or a forecast? Which year and which currency? And what would change it, such as an exchange rate that halves the dollar value of an unchanged local economy? A report may still be useful after these questions, but it will be used for what it can show.

## Where better evidence comes from

When the headline figures will not answer a question, narrower sources often can. Telecommunications regulators publish counts of subscriptions, coverage and traffic. Central banks and monetary unions publish the number and value of electronic payments. Household surveys ask whether people own a phone, use the internet, hold a financial account and for what. Enterprise surveys ask firms whether they sell or buy online. International bodies such as the International Telecommunication Union and the World Bank compile many of these into comparable series, usually with a delay of a year or more and with gaps where a country has not collected the data.

Each source has a habit of its own that a reader should know. Subscriptions count SIM cards, not people, and many people hold two or three. Accounts count registrations, not users. Surveys depend on who was asked and how the question was worded: "Have you used the internet?" and "Have you used a messaging application?" can give different answers from the same person. A platform's own figures describe its customers, not the whole market. Comparing two sources that disagree is often more informative than choosing the one that fits a story.

A business can also make its own measurements. Ngwe cannot wait for national statistics to tell her whether digital ordering helps the farmers who supply her. She can record, for each delivery, the price the farmer received, the share of produce that spoiled and the days until payment, before and after she changes how orders are taken. A few months of such records will say more about her corner of the digital economy than any continental estimate, and they can be checked by anyone who doubts them.

## One continent, many markets

Africa has more than fifty countries, well over a billion people and hundreds of major languages. Currencies, legal systems, colonial histories, infrastructure and incomes differ greatly. A service that works in Nairobi may need a different payment method in Douala, a different language in Kano and a different licence in Addis Ababa. Averages for "Africa" hide differences as large as those between continents.

| Difference | Example of its effect on a digital business |
|---|---|
| Currency | Prices and payments must be converted, and exchange rates move |
| Payment habits | Mobile money dominates in some markets, bank transfers or cash in others |
| Language | A French interface does not serve customers who read English, Arabic or Hausa |
| Regulation | A licence or data rule in one country does not carry across the border |
| Infrastructure | Reliable power and coverage in a capital may not reach a market town |

The regional economic communities and the African Continental Free Trade Area aim to reduce some of these differences, and later chapters return to them. For now, the useful habit is to name the market: not "African consumers" but, for instance, shopkeepers in Yaoundé who already use mobile money.

## Following one business

To keep the ideas concrete, this course follows an invented firm, Kolo Fresh. Its founder, Ngwe, takes orders for vegetables from restaurants and small shops in Douala, buys from farmers around Mbouda in the West Region and arranges transport. It starts with a phone, a messaging application and mobile money. Over the chapters it will meet the questions that a real firm meets: how farmers with basic phones can take part, what payments cost, how to verify who people are, whether to build an online shop, how to treat riders, where money for growth might come from, which rules and taxes apply and how to tell whether any of it is working.

At this stage Kolo Fresh sits mostly in the outer circle. Its product is food. It creates some work for riders and agents, pays fees to telecom operators and, if it grows, may build software of its own that belongs nearer the centre. When Ngwe reads that the digital economy is worth billions, the useful question is not whether the number is true in general but which part of it, if any, her business could earn.

## A habit of careful claims

Much writing about technology in Africa swings between two stories: a continent leaping ahead of richer regions, and a continent left behind. Both can be supported with selected facts. A more reliable approach is to ask about one service, one place and one group of people at a time, to prefer evidence from surveys and administrative records to promotional figures and to say when something is not known. The World Bank's 2023 report *Digital Africa* is a good model: it sets out both how far coverage had spread and how little of it was being used, and argues that the gap is what policy needs to close. The next chapter examines that gap.

## Exercises

1. Draw the three circles for your own town and place ten businesses or services in them. Explain one difficult case.
2. A company buys software for 2 million francs, adds its own work and sells a service built on it for 9 million, after paying 1 million for internet and electricity. What is its value added?
3. Find a recent headline about the digital economy of an African country. Answer the five questions of this chapter about it.
4. Explain to a friend why two trillion dollars of mobile money transactions is not the same as two trillion dollars of production.
5. Suggest one measure that would show whether digital tools are helping farmers around a market town, and say how you would collect it.

## Summary

The digital economy can be drawn narrowly around the technology sector or broadly around every activity that uses digital tools, and figures built on different boundaries cannot be compared. GDP counts value added, not money moved, and misses free services, much informal work and activities it has not yet learned to see, as Nigeria's 2014 rebasing showed. Read headline numbers by asking what they count, who produced them and whether they measure, estimate or forecast. Name the market, because Africa is many economies.
