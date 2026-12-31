---
title: Getting Connected
summary: Why so many people within reach of a signal stay offline, what it costs to get online and how competition and infrastructure change the picture.
practice: 180
objectives:
  - Distinguish the coverage gap from the usage gap and explain why each needs different remedies.
  - Calculate whether a data bundle is affordable against a common benchmark.
  - Analyse how market structure and infrastructure choices affect access and price.
terms:
  - term: Coverage gap
    definition: The people who live beyond the reach of a mobile broadband network.
  - term: Usage gap
    definition: The people who live within reach of a mobile broadband network but do not use the internet on a mobile phone.
  - term: Affordability target
    definition: The goal that an entry-level broadband plan should cost no more than 2 per cent of average monthly income per person.
  - term: Gross national income per capita
    definition: The total income of a country's residents divided by its population, often used to compare prices with incomes.
  - term: Spectrum
    definition: The radio frequencies that governments license to mobile operators and other users.
  - term: Incumbent
    definition: The established operator, often once a state monopoly, in a market that new firms are entering.
sources:
  - gsma-mea-2025
  - itu-africa-2025
  - wb-digital-africa
  - iea-access
  - aljazeera-ethiopia
  - techcabal-safaricom
  - safaricom-ethiopia
  - gsma-gender-2025
  - isoc-cables
  - ethio-telebirr
quiz:
  - q: A village has 4G coverage but most adults do not use mobile internet. This is an example of
    options:
      - The coverage gap.
      - The usage gap.
      - A spectrum shortage.
      - Network neutrality.
    answer: 1
    why: The signal is there, but people are not using it.
  - q: Which remedy mainly addresses the coverage gap?
    options:
      - Digital literacy classes.
      - Cheaper smartphones.
      - Building and powering towers and links in places without signal.
      - Translating apps into local languages.
    answer: 2
    why: People without any signal cannot be helped by cheaper devices alone.
  - q: If average monthly income per person is 120,000 francs, what is the most a plan can cost and still meet the 2 per cent target?
    options:
      - 240 francs.
      - 1,200 francs.
      - 2,400 francs.
      - 24,000 francs.
    answer: 2
    why: Two per cent of 120,000 is 2,400.
  - q: Why can an average price that meets the affordability target still leave many people unable to afford data?
    options:
      - The target only applies to businesses.
      - Prices are always rounded.
      - Data cannot be sold to poorer people.
      - Averages hide people whose incomes are far below the mean.
    answer: 3
    why: Where incomes are very unequal, most people earn less than the average.
  - q: What happened to Ethiopia's telecom market after 2021?
    options:
      - A second operator, led by Safaricom, was licensed and began service in 2022.
      - The state monopoly was strengthened.
      - All mobile services were stopped.
      - Foreign firms were banned from the sector.
    answer: 0
    why: The award ended a long monopoly and later allowed a second mobile money service.
  - q: Which factor beyond price and coverage can keep a person offline?
    options:
      - The colour of the handset.
      - The speed of submarine cables alone.
      - The number of countries in Africa.
      - Difficulty reading, a lack of content in their language or lack of electricity to charge.
    answer: 3
    why: Skills, relevance and power are as necessary as a signal.
  - q: What does a mobile operator need from government to offer service on radio frequencies?
    options:
      - A submarine cable.
      - A patent on radio waves.
      - Permission from each user.
      - A licence for spectrum.
    answer: 3
    why: Spectrum is a shared resource allocated by licence.
---

A market woman in Maroua may live in sight of a mobile mast, own a basic phone, make calls every day and send money by entering codes, yet never have opened a web page. She is covered and not connected in the sense that most digital services assume. Across Africa, people like her far outnumber those who live where there is no signal at all. Understanding why is the key to judging which digital businesses and public services can reach whom.

## Two gaps

Mobile operators and development agencies distinguish two gaps. The **coverage gap** counts people who live beyond the reach of a mobile broadband network. The **usage gap** counts people who live within reach of one but do not use mobile internet. The distinction matters because the remedies differ: a missing mast calls for investment in infrastructure, while an unused signal calls for attention to cost, devices, skills and usefulness.

The GSMA's 2025 figures for Africa as a whole put about 960 million people, 64 per cent of the population, in the usage gap, against about 9 per cent without coverage. The International Telecommunication Union, using a broader measure of internet use by any means, estimated that fewer than four in ten people in Africa were online in 2025, compared with about three quarters of people worldwide. The two organisations count different things, but they agree on the shape of the problem: building coverage has run far ahead of use. The World Bank's *Digital Africa* report reached the same conclusion, finding that Sub-Saharan Africa had the widest difference of any region between the availability of mobile internet and its use.

```diagram
type: funnel
caption: Each step narrows the group that can benefit from an online service.
stages:
  - { label: "Within coverage", detail: "A mast reaches where they live" }
  - { label: "Has a suitable phone", detail: "Able to run apps or a browser" }
  - { label: "Can pay for data", detail: "A bundle they can afford often" }
  - { label: "Can use it", detail: "Literacy, language, confidence, power" }
  - { label: "Finds it worth using", detail: "A service that solves a real need" }
```

## What it costs

Price is usually the first barrier named. International bodies use an **affordability target** set by the Broadband Commission: an entry-level broadband plan should cost no more than 2 per cent of average monthly **gross national income per capita**. The arithmetic is simple and worth doing for any market:

```python
monthly_gni_per_head = 110_000          # francs, an illustrative figure
plans = {"1 GB": 1_000, "3 GB": 2_500, "10 GB": 6_000}

limit = monthly_gni_per_head * 0.02
print(f"target ceiling: {limit:,.0f} F a month")
for name, price in plans.items():
    share = price / monthly_gni_per_head
    verdict = "meets" if price <= limit else "misses"
    print(f"{name:>5}: {price:,} F is {share:.1%} of income, {verdict} the target")
```

```text
target ceiling: 2,200 F a month
 1 GB: 1,000 F is 0.9% of income, meets the target
 3 GB: 2,500 F is 2.3% of income, misses the target
10 GB: 6,000 F is 5.5% of income, misses the target
```

The example shows why the benchmark depends on what is bought. A small bundle may pass while the amount needed for regular video lessons or calls does not. It also shows a second problem: the average hides inequality. Where many people earn well below the average, a plan that costs 2 per cent of average income may cost 5 or 10 per cent of a typical rural household's. People respond by buying tiny bundles for a day, using networks only when they must and switching SIM cards to chase offers. A service that assumes a constant connection will lose them.

## Devices and power

A smartphone costs far more than a month of data, and for a low-income household it may be the largest single purchase of the year. Second-hand phones, cheap models with short battery life and phones shared within a family are common. Operators and financing firms increasingly sell phones on instalments paid daily by mobile money, a model taken up in a later chapter.

Electricity is part of the price. The International Energy Agency estimated that around 600 million people in Sub-Saharan Africa had no access to electricity in 2024. Many who do have it face frequent cuts. A phone that must be charged at a kiosk for a fee, far from home, will be switched off to save power, and a cooling fridge or a server in a clinic needs far more than a phone.

## Skills and usefulness

A phone that can do many things helps only someone who knows how and sees why. Reading difficulty, interfaces only in English or French, worry about losing money by pressing the wrong button and, for some women, restrictions on owning or using a phone all reduce use. Content matters too. A farmer who finds nothing about her crops, her market or in her language has little reason to pay for data. Services that have spread widely in Africa, mobile money above all, often work on basic phones through short menu codes known as USSD, and use few words.

## Who is left out

The usage gap is not spread evenly. Rural households, older people, people with disabilities, those with less schooling and women are all less likely to be online. The GSMA's Mobile Gender Gap Report 2025 estimated that in 2024 women in Sub-Saharan Africa were 29 per cent less likely than men to use mobile internet, a narrower gap than two years earlier but still among the widest in the world. The cost of a handset was the barrier people named most often.

A figure like "29 per cent less likely" is a ratio, and it is easy to misread as a difference of 29 points. The calculation makes the difference plain:

```python
men, women = 40.0, 28.4      # per cent using mobile internet, illustrative

points = men - women
relative = (men - women) / men
print(f"difference: {points:.1f} percentage points")
print(f"gap: women are {relative:.0%} less likely than men")
```

```text
difference: 11.6 percentage points
gap: women are 29% less likely than men
```

The same relative gap can hide very different situations. Where 80 per cent of men are online, a 29 per cent gap leaves 57 per cent of women connected; where 20 per cent of men are, it leaves 14 per cent. A programme that trains women in using phones needs to know which case it is in, and why women there are offline: a missing handset, a household decision about who may own one, safety worries or a lack of time each call for a different response.

## Infrastructure behind the signal

Behind each mast lies a chain: the radio link to the phone, the connection from the mast to the network, national fibre, internet exchange points and the submarine cables that reach other continents. A weakness anywhere raises price or lowers quality. In March 2024 four submarine cables serving West Africa (WACS, ACE, SAT-3 and MainOne) were damaged near Côte d'Ivoire at about the same time. Countries from Côte d'Ivoire to Nigeria and Cameroon suffered slow or broken service, banks and payment services were disrupted and repairs took weeks. The episode showed how much can depend on a few routes through the same stretch of seabed. In rural areas, the cost of powering and linking a mast may exceed what its users can pay, which is why governments use universal service funds, shared towers and obligations in licences to extend coverage, and why satellite services are increasingly considered where fibre and towers do not reach.

Radio **spectrum** is allocated by governments. How much each operator holds, at which frequencies and at what price affects how far a mast reaches and how many people it can serve. Low frequencies travel far and suit rural areas; higher ones carry more data over shorter distances. Policy choices about spectrum are choices about who gets covered and at what cost.

## The economics of a rural mast

Why does coverage thin out away from towns? A mast costs money every month to power, maintain and connect, whether ten people use it or ten thousand, and in places without grid electricity it may burn diesel or need solar panels and batteries. Revenue depends on how many people live within range, how many use it and how much each spends. A rough calculation with invented figures shows the pressure:

```python
monthly_site_cost = 1_800_000       # francs: power, link, maintenance, repayment of the build
spend_per_user = 1_500              # francs a month
margin = 0.40                       # share of spending left after other costs

users_needed = monthly_site_cost / (spend_per_user * margin)
print(f"users needed to cover the site: {users_needed:,.0f}")
for population in (5_000, 1_500):
    users = population * 0.45       # share who actually subscribe
    result = users * spend_per_user * margin - monthly_site_cost
    print(f"{population:>5,} people in range: {users:,.0f} users, monthly result {result:+,.0f} F")
```

```text
users needed to cover the site: 3,000
5,000 people in range: 2,250 users, monthly result -450,000 F
1,500 people in range: 675 users, monthly result -1,395,000 F
```

Under these assumptions neither village pays for its own mast. An operator may still build where it expects spending to rise, where calls from the village earn money elsewhere in the network or where its licence requires it. Otherwise the gap stays until costs fall or someone else shares them. Lower-power equipment on solar energy, a tower shared by two or three operators, simpler radio links and public money are all ways of changing the numbers, and a better forecast of demand can change them as much as cheaper hardware.

## Competition

The structure of a market shapes prices and investment. In many countries a former state monopoly, the **incumbent**, still holds a large share. Competition can lower prices and speed investment, but it needs rules: sharing of towers and ducts, fair charges for connecting calls between networks and regulators able to enforce them.

> [!CASE] Ethiopia opens its telecom market
> For decades Ethiopia, with well over 100 million people, had a single operator, the state-owned Ethio Telecom. In May 2021 the government awarded a second nationwide licence to a consortium led by Kenya's Safaricom, which had bid 850 million US dollars. The award ended the monopoly. Safaricom Ethiopia began commercial service in October 2022 after a phased launch that started in Dire Dawa in August. Ethio Telecom, meanwhile, launched its own mobile money service, telebirr, in May 2021, and reported 34 million subscribers to it by June 2023.
>
> In May 2023 the National Bank of Ethiopia licensed Safaricom to offer mobile money, after a change in the law allowed foreign-owned firms to do so, and M-Pesa went live in August 2023. The case shows that competition involves more than a licence: a new entrant must build towers, win customers from a much larger rival and obtain permissions beyond telecoms, while the incumbent has strong reasons and the means to respond.

## What can close the gaps

No single measure closes both gaps, and each has a cost that someone bears.

| Measure | Gap it addresses | Difficulty |
|---|---|---|
| Universal service fund, paid from a levy on operators | Coverage | Money must be spent well and on time; the record is mixed |
| Sharing towers, ducts and rural networks | Coverage and price | Rivals need enforceable rules and fair charges |
| Spectrum licences with coverage obligations | Coverage | Higher obligations lower what operators will pay or raise prices |
| Lower duties and taxes on entry-level handsets | Usage | Lost revenue, and the saving may not reach buyers |
| Instalment sales of phones | Usage | Credit risk and terms that some buyers find harsh |
| Digital skills and content in local languages | Usage | Slow to show results and hard to scale |
| Public Wi-Fi and community networks | Price and coverage | Needs someone to maintain and pay for it |

Satellite internet from low orbit has become available in several African countries since 2023. It reaches places that fibre and masts do not, but the equipment and subscription cost far more than a prepaid data bundle, so it suits a school, a clinic or a business more readily than a household. A sound plan starts by asking which gap a place suffers from, using the figures of the previous chapter's sources rather than a national average, and then chooses the measure that addresses it.

## Designing for imperfect access

For a business such as Kolo Fresh, the lesson is practical. The farmers around Mbouda may have basic phones, patchy coverage and little data. A service that requires an application on a recent smartphone would exclude many of them. Sensible designs offer a channel that works on the simplest phone, such as a voice call or a short code, let messages be sent when a connection appears, keep pages small and never assume that a person is online when a price changes.

| Barrier | Sign in Kolo Fresh's case | Response |
|---|---|---|
| No coverage on some farms | Orders cannot reach a farmer in the valley | Agreed times to call from a hill or a village centre |
| Basic phone | No app can be installed | Voice calls and short messages; a local coordinator with a smartphone |
| Data cost | Photos of produce are rarely sent | Small images, sent only when asked |
| Charging | Phone off in the evening | Confirm orders in the morning |

## Exercises

1. For your town, find the price of the cheapest monthly plan with at least 2 GB of data and compare it with a published estimate of income per person. Does it meet the 2 per cent target?
2. List five people you know who use the internet little. Which barriers in the funnel apply to each?
3. Design a way for a farmer with a basic phone to confirm an order, including what happens if the call fails.
4. A regulator can require a new operator to cover rural districts within five years. Give one argument for and one against.
5. Explain why a fall in the price of data may do little for people who have no electricity, and suggest what else is needed.
6. In a district, 50 per cent of men and 30 per cent of women use mobile internet. State the difference in points and the relative gap, and suggest what you would ask women before designing a programme.
7. Change the figures in the mast calculation so that the larger village breaks even, and judge which change is most plausible.

## Summary

Most Africans who are offline live within reach of a signal, so closing the usage gap depends on affordable data and devices, electricity, skills, language and services worth using. The 2 per cent affordability target is a useful check, though averages hide unequal incomes. Infrastructure, spectrum and competition shape what reaches whom, as Ethiopia's opening to a second operator showed. Services should be designed for the connections people actually have.
