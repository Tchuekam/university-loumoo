---
title: Launching and Winning Customers
summary: Choosing a first market, winning early customers by hand, building a sales process and growing through referrals and channels that can be measured.
practice: 160
objectives:
  - Choose a narrow first market and explain why it can be won.
  - Plan the manual work needed to win the first customers and to keep them.
  - Map a simple sales funnel, measure conversion at each stage and find the weakest step.
  - Design referral and partnership approaches that respect customers.
terms:
  - term: Launch
    definition: The first period in which an offer is sold to customers outside the founders' circle.
  - term: Beachhead market
    definition: A small, well-defined group chosen as the first market, from which a venture can expand.
  - term: Sales funnel
    definition: The stages from first hearing of an offer to becoming a repeat customer, with numbers at each stage.
  - term: Conversion rate
    definition: The share of people who move from one stage of the funnel to the next.
  - term: Referral
    definition: A new customer who arrives because an existing customer recommended the offer.
  - term: Onboarding
    definition: The first experiences that help a new customer use the offer successfully.
  - term: Channel partner
    definition: An organisation or person who helps reach customers in return for some benefit.
sources:
  - graham-ds
  - dropbox-mvp
  - dropbox-referral
  - yc-talk-to-users
quiz:
  - q: Why start with a narrow first market?
    options:
      - It guarantees success
      - It removes the need to sell
      - Larger markets are illegal
      - It lets a small team serve people well, learn quickly and build references before expanding
    answer: 3
    why: A small group with shared needs is easier to reach, serve and learn from.
  - q: Of 200 people who see a flyer, 40 ask for details, 16 order once and 8 order again. What is the conversion from asking to first order?
    options:
      - 8 per cent
      - 20 per cent
      - 40 per cent
      - 50 per cent
    answer: 2
    why: 16 of the 40 who asked placed an order.
  - q: In the same funnel, which stage loses the largest share of people?
    options:
      - From asking to ordering
      - From seeing to asking
      - From ordering to ordering again
      - None
    answer: 1
    why: Only 20 per cent of those who see the flyer ask, a loss of 80 per cent.
  - q: What is Paul Graham's point about early customer recruitment?
    options:
      - Founders often need to do unscalable, manual work to get the first users
      - It should be automated from the start
      - Advertising is always enough
      - Users arrive by themselves
    answer: 0
    why: His essay argues that startups are made to take off by founders' direct effort.
  - q: What should be fixed before paying to attract many new customers?
    options:
      - The logo
      - Whether existing customers are satisfied enough to come back
      - The colour of the boxes
      - The founder's title
    answer: 1
    why: Acquiring customers who leave quickly wastes money.
---

Having an offer is not the same as having customers. Launching is the period in which strangers, not friends, decide whether to buy, and it requires patient, direct work. This chapter shows how to choose where to begin, how to win the first customers, how to measure the path from first contact to repeat purchase and how to grow without losing the quality that attracted them.

## Choosing a first market

Trying to serve everyone usually means serving nobody well. Choose a **beachhead**: a small group with a pressing need, who can be reached in the same places, who talk to each other and whom you can serve with your current means. Winning a large share of a small group gives references, repeat orders and dense delivery routes, which a thin scattering across a large city does not.

For the box service, a first market might be working households without a family food supply in one neighbourhood, plus two offices where someone already knows the manager. The choice can be tested: if after six weeks the group does not reorder, choose another before spending more.

Write what a successful beachhead looks like, for example fifty households ordering at least twice a month with fewer than one complaint in twenty boxes, and by when.

## Rehearsing before the launch

Run one full week of the service with a handful of friendly households before inviting strangers. Order from the farms on the real day, collect the produce, pack it, travel the real routes and take payment the way customers will pay. Time each step. The rehearsal exposes problems that no plan anticipates: a phone that runs out of charge, an address that cannot be found, a box that does not fit on the motorbike, a payment that fails because of a wrong number or a farm that brings less than it promised.

For each problem, decide beforehand what happens: who is called, what the customer is told and what is offered instead. Write the steps on one page. Some events will happen anyway, such as heavy rain or a sick rider, and a short prepared message ("Your delivery will be tomorrow; reply if you prefer a refund") protects trust far better than silence.

Only then announce the service, and only to as many people as you can serve well in the first week.

## Writing the invitation

The first message does much of the selling. Lead with the problem in the words customers used, name a concrete benefit, state the price and ask for one action. Compare these two.

Weak: "We are a new innovative food company. Follow us for amazing products!" Better: "Tired of poor vegetables on the way home? We deliver a box of fresh farm vegetables on Thursday evenings for 6,000 FCFA, paid on delivery. Reply with your street to try one this week."

The second names the frustration, the offer, the price and the next step, and can be answered in a line. Test two versions with similar groups and count the replies. Keep claims accurate: if you write "harvested yesterday", be sure that it was. A customer who finds one false statement will doubt the others, and word of it travels quickly in a neighbourhood.

## Getting the first customers

In the first months customers rarely arrive by themselves. In an essay titled *Do Things that Don't Scale*, the investor Paul Graham argues that founders usually have to recruit early users by hand. Manual work does not scale and does not need to yet.

Practical steps include visiting people where they gather, offering a tasting at an office, asking each customer to introduce one neighbour, delivering the first boxes yourself and following up the next day. Early contact teaches what words people use, what worries them and why they hesitate. It also shows which tasks should later be automated and which should stay personal.

Keep a simple customer list: name, how they heard of you, date of first order, each order since, complaints and notes. Ask permission to keep it and to contact them.

## Choosing channels

Channels differ in reach, trust, cost and how easy they are to measure.

| Channel | Trust | Cost | Easy to measure |
|---|---|---|---|
| Personal introduction | High | Time | Yes |
| Community or religious group | High | Time, small gifts | Partly |
| Messaging group | Medium | Low | Yes |
| Social media posts | Low to medium | Low | Partly |
| Paid advertising | Low | Money | Yes, if links are tracked |
| Printed flyer | Low | Money | Poorly |

A new venture usually does best with a few high-trust channels before spending on broad ones. Ask each new customer how they heard of you and write it down, even when the answer is vague. After a month, compare the channels by orders and reorders, not by views or likes.

## The path to a sale

A **sales funnel** describes the stages a person passes through and how many remain at each.

```diagram
type: funnel
title: A four-week funnel for the box service
caption: Each stage has a number; the largest drop shows where to work first.
stages:
  - label: Hear of the box
    detail: 200 people
  - label: Ask for details
    detail: 40 people
  - label: Order once
    detail: 16 people
  - label: Order again
    detail: 8 people
```

The **conversion rate** of each step is the number at that stage divided by the number before. Here 20 per cent of those who heard of the box asked for details, 40 per cent of those who asked ordered and 50 per cent of those who ordered came back.

```python
stages = [("heard", 200), ("asked", 40), ("ordered", 16), ("reordered", 8)]

for (name_a, a), (name_b, b) in zip(stages, stages[1:]):
    print(f"{name_a} -> {name_b}: {b / a:.0%}")
```

```text
heard -> asked: 20%
asked -> ordered: 40%
ordered -> reordered: 50%
```

Find the weakest step that you can affect. If few people ask, the message or place may be wrong. If many ask but few order, price, timing, trust or the ordering process may be the obstacle. If few reorder, the problem is the product or service, and attracting more people would only fill a leaking bucket. Improve the weakest step, then measure again.

## Making the first experience work

**Onboarding** is what happens between the decision to buy and the first satisfying use. For a box it includes confirming the order, saying when delivery will arrive, explaining what is inside and how to store it, and asking the next day whether it was good. Make ordering take as little effort as possible: a short message with a choice, a clear price and payment at a convenient moment.

Deliver the promise consistently before adding features. When something goes wrong, apologise, replace or refund, and record the cause. A fair response to a problem can leave a customer more loyal than an uneventful week.

## Keeping customers

A second order matters more than a first. Contact customers before each delivery with what is in season and a simple way to change or skip the order. Note preferences, such as no chili or extra onions, and honour them. When someone stops ordering, ask why without pressing; the answer may be fixable, or it may show that the offer does not fit them.

Keep a log of complaints with the date, the problem, what you did and the likely cause. Three complaints about bruised tomatoes point to packing or transport, not to fussy customers. Fixing a cause reduces complaints for everyone, while apologising for each one does not.

## Referrals and partners

Satisfied customers bring others. Make referring easy and reward it in a way that benefits both sides, such as a small discount or an extra item for the customer and the friend. Dropbox offered extra storage to both, and its founder Drew Houston reported that the programme permanently raised sign-ups by about 60 per cent. That figure comes from the company's own account; its lesson is to offer something both people want and that costs you little.

Do not pester, buy lists or message people who have not agreed to hear from you. Check the rules on commercial messages and use of personal data.

**Channel partners** can reach customers you cannot: an employer who lets you take orders at work, a church group, a neighbourhood shop that serves as a pickup point. Agree what the partner gains, who handles complaints and what happens if it ends. Test each channel with a small spend, record orders from each and keep only what brings customers who stay.

## Selling without pressure

Selling is helping a person decide whether the offer fits their need. Listen first, explain plainly, state the price and what happens if they are not satisfied, and ask for the order. A refusal is an answer and often an explanation. Follow up once, politely; then leave the door open.

Prepare answers to common worries: "Will it arrive on time?" "What if it is poor?" "Can I skip a week?" Each answer should be a commitment you can keep. Write it down and train anyone who helps you to say the same.

## When to spend on advertising

Paid advertising can reach many people quickly, but it amplifies whatever it points to. Spend on it only after some customers have reordered without being persuaded again, the offer and price have been tested and you know what a new customer is worth. Start with a small budget and one message, direct responses to a single action such as a reply with a keyword, and record which responses became orders.

Compare the cost per new customer with the contribution a customer brings, as Chapter 7 describes. If the advertisement costs more than a customer is likely to contribute before leaving, stop and improve the offer or the channel. Keep records of every campaign, including the ones that failed, so that the same mistake is not bought twice.

## Growing without breaking

Each new customer uses capacity: produce, packing time, delivery slots and cash to buy stock. Before accepting more orders, check that farms can supply them, that there is time to deliver on the promised evening and that the money to buy is available. If not, keep a waiting list and say when you expect to have room. Turning someone away honestly is far better than delivering late or poorly to everyone.

Review a few numbers each week: new customers, total orders, share who reordered, complaints per hundred boxes, losses of produce and cash in hand. A short table makes trends visible before they become emergencies. Two weeks of falling reorders deserve attention even if total orders are still rising.

## A launch plan

A plan for the first eight weeks can fit on one page.

| Week | Goal | Action | Measure |
|---|---|---|---|
| 1 and 2 | First 20 orders | Visit two offices, ask neighbours | Orders and reasons for refusal |
| 3 and 4 | Reorders | Message before delivery, replace poor items | Share ordering again |
| 5 and 6 | Referrals | Offer a shared reward | Customers from referrals |
| 7 and 8 | Decide | Review numbers against targets | Persevere, change or stop |

Set a budget for samples and rewards, agree who does what and review weekly. A short daily note of orders, problems and ideas is more useful than a long report written at the end.

> [!CASE] Dropbox: waiting list and referrals
> Before its product was finished, Dropbox showed it in a video, and its founder reported a waiting list that rose from 5,000 to 75,000 people. Later, a referral programme offering free storage to both the person inviting and the person invited became a main source of new users, according to the company's founder.

The case combines a message that made the value obvious with a reward that helped both sides. A vegetable box is not software, and its referrals will be slower, but the principle of making value visible and sharing the reward holds.

## Exercises

1. Describe your beachhead in one paragraph and list five places you can reach it.
2. Write the message you would use to invite a first customer, and try it on three people who do not know you well.
3. Draw your funnel with numbers you expect, then replace each with what you observe after two weeks.
4. Design a referral offer and estimate its cost per new customer.
5. Write answers to the five worries you heard most often and check you can keep each promise.

## Summary

Begin with a narrow market you can serve well. Win early customers by hand and learn from them. Measure the funnel, fix the weakest step and protect the first experience, because reorders matter more than first sales. Referrals and partners extend your reach when they reward both sides and respect people's consent.
