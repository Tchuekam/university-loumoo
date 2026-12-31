---
title: Paid Advertising
summary: Buying attention with a clear limit, understanding how ad auctions and prices work, writing advertisements that fit the page behind them and finding out what spending really causes.
practice: 190
objectives:
  - Decide whether a business is ready to advertise and what a campaign is for.
  - Explain how an advertising auction weighs bids and quality.
  - Calculate cost per thousand views, per click and per acquisition, and find what a business can afford.
  - Plan a first campaign with targeting, creative, a budget cap and a stopping rule.
  - Distinguish conversions that an advertisement caused from those it merely claims.
terms:
  - term: Impression
    definition: One showing of an advertisement to one viewer.
  - term: Cost per thousand impressions (CPM)
    definition: The price of showing an advertisement one thousand times.
  - term: Click-through rate
    definition: Clicks divided by impressions.
  - term: Cost per click (CPC)
    definition: The amount spent divided by the number of clicks it produced.
  - term: Cost per acquisition (CPA)
    definition: The amount spent divided by the number of customers or other target actions it produced.
  - term: Ad auction
    definition: The automated contest that decides which advertisements appear, in what order and at what price.
  - term: Retargeting
    definition: Showing advertisements to people who have already visited a site or used an app.
  - term: Incrementality
    definition: The part of the results that would not have happened without the advertising.
sources:
  - google-auction
  - google-ad-rank
  - ebay-study
  - edmunds-study
  - uber-fraud
quiz:
  - q: An advertiser shows an advertisement 20,000 times and spends 10,000 francs. What is the CPM?
    options:
      - 50 francs
      - 500 francs
      - 2,000 francs
      - 5,000 francs
    answer: 1
    why: 10,000 francs divided by 20 thousands of impressions is 500 francs per thousand.
  - q: Clicks cost 100 francs each and 2 per cent of visitors who click become customers. What is the cost per acquisition?
    options:
      - 200 francs
      - 1,000 francs
      - 5,000 francs
      - 50,000 francs
    answer: 2
    why: Fifty clicks are needed for one customer, and 50 times 100 francs is 5,000 francs.
  - q: According to Google, how can a smaller bid sometimes win a higher position?
    options:
      - By paying with a different card
      - By bidding at night
      - By having a more relevant advertisement and a better landing page
      - By using more capital letters
    answer: 2
    why: Ad Rank combines the bid with auction-time quality, so relevance and page experience count.
  - q: What did eBay's experiments find about advertisements on searches for its own name?
    options:
      - They were the most profitable spending it had
      - Turning them off lost almost no visitors, because people clicked unpaid results instead
      - They only worked on mobile telephones
      - They doubled sales
    answer: 1
    why: Nearly all of the paid traffic arrived through unpaid links when the adverts stopped.
  - q: Which is the soundest way to learn whether an advertisement causes extra sales?
    options:
      - Trust the platform's count of conversions
      - Ask the designer
      - Count the likes on the advertisement
      - Compare similar groups or areas, one shown the advertisement and one not
    answer: 3
    why: A comparison group shows what would have happened without the advertising.
---

Paid advertising can put an offer in front of thousands of chosen people by this afternoon. That speed is its strength. Its weakness is that money can be spent just as fast on people who will never buy, or on people who were going to buy anyway, while the platform reports success. This chapter explains how advertising is sold, what the numbers mean, how to run a small campaign without losing control and how to find out whether it worked.

## Ready to advertise?

Advertising magnifies what is already there. Before spending, check four things. The offer sells without advertising to at least some people, so that there is evidence that someone wants it. The page or message that receives visitors is clear and fast and takes orders reliably, as Chapter 5 described. The business knows its margin and what a customer is worth, as Chapter 4 showed, so that it can tell whether a result is affordable. And there is a way to record which orders came from where. Without these, a campaign produces activity and no knowledge.

State the purpose too. "Gain 20 first orders for the monthly delivery" is a purpose that can be measured; "raise our profile" is not.

## The main kinds of advertising

| Kind | Where it appears | Suits |
|---|---|---|
| Search | Alongside results for chosen queries | People already looking |
| Social | Inside feeds, stories and videos | Reaching chosen audiences who are not searching |
| Video | Before and during videos | Demonstrations and brand memory |
| Display | On websites and apps | Reminders and wide reach at low price |
| Marketplace | Inside an online marketplace | Products compared at the point of purchase |

Search advertising catches demand that exists; social and video advertising mostly build it, or catch people before they would have searched. Judge each on its own terms.

## How the auction works

Most online advertising space is sold by automated **ad auction**, held each time there is a chance to show an advertisement. On Google's search results, the position of an advertisement depends on its Ad Rank, which Google says combines the bid with the quality of the advertisement and landing page at the time of the auction (including how likely people are to click, how relevant the advertisement is to the query and what visitors experience on the page), the context of the search, minimum thresholds and the competition. A relevant advertisement leading to a good page can therefore win a higher position than a higher bid, and may pay less for it.

Social platforms also run auctions and then choose whom to show advertisements to, aiming for the objective the advertiser selects. If you ask for video views, the system will look for people who watch videos, who may not be people who buy. Choose an objective as close to the business result as the volume of data allows.

## What you pay and what you get

Advertising may be charged per thousand showings (**CPM**), per click (**CPC**) or per action. Whatever the billing, the chain from money to customers is the same, and each link can be measured.

$$\text{CPC} = \frac{\text{spend}}{\text{clicks}} \qquad \text{CPA} = \frac{\text{spend}}{\text{customers}}$$

The **click-through rate** is clicks divided by **impressions**. The conversion rate is customers divided by clicks. So if an advertisement costs 1,000 francs per thousand impressions and 1 per cent of viewers click, each thousand impressions buys 10 clicks at 100 francs each. If 2 per cent of clickers become customers, it takes 50 clicks, or 5,000 francs, to win one. Improving either rate halves or doubles the cost of a customer without any change in the price of the space.

The program below compares three situations for Nkam, using a monthly margin of 2,200 francs and a churn of 5 per cent.

```python
def campaign(spend, cpm, ctr, conversion, margin=2200, churn=0.05):
    clicks = spend / cpm * 1000 * ctr
    customers = clicks * conversion
    cpa = spend / customers
    lifetime = margin / churn
    return clicks, customers, cpa, lifetime / cpa

for name, ctr, conversion in [("weak", 0.006, 0.01),
                              ("typical", 0.010, 0.02),
                              ("strong", 0.015, 0.04)]:
    clicks, customers, cpa, ratio = campaign(150_000, 1_000, ctr, conversion)
    print(f"{name:8} {clicks:5.0f} clicks {customers:4.0f} customers "
          f"CPA {cpa:6.0f} value/cost {ratio:4.1f}")
```

With the same 150,000 francs, the weak case wins 9 customers at about 16,700 francs each, the typical case 30 at 5,000 and the strong case 90 at about 1,700. Against a lifetime margin of 44,000 francs even the weak case could pay back, but only after more than seven months, and only if the churn estimate holds. The figures are invented to show the method. Real click and conversion rates must be measured, and they vary widely between businesses, audiences and weeks.

## Deciding what you can afford

Work backwards from the customer. Suppose Mireille wants payback within four months. With 2,200 francs of margin a month, the most she can pay to win a subscriber is about 8,800 francs. If 2 per cent of clicks become subscribers, each click may cost at most 8,800 × 0.02 = 176 francs. A click that costs 300 francs cannot work at that conversion rate, however good the advertisement looks. Setting this limit before the campaign stops later enthusiasm from raising it.

The chain can be drawn as a funnel, and the drawing shows where a campaign loses money.

```diagram
type: funnel
title: One campaign from showing to customer
caption: The typical case above, with 150,000 francs spent. Each step has its own rate to improve.
stages:
  - label: 150,000 impressions
    detail: The advertisement is shown
  - label: 1,500 clicks
    detail: 1 per cent of impressions
  - label: 30 new customers
    detail: 2 per cent of clicks
```

A low click-through rate points to the advertisement or its audience. A good click-through rate followed by a poor conversion rate points to the page, the offer or a promise the advertisement made and the page did not keep. Change the part that is failing rather than the part that is easiest to change.

## Targeting

Platforms allow advertisers to choose places, ages, languages, interests and behaviour, to reach people similar to existing customers and to show messages again to past visitors, which is called **retargeting**. Start with the places you can serve and the language of the advertisement, then let results guide narrowing. Very narrow audiences raise prices and limit learning. Exclude people who have already bought when the offer is for new customers. Targeting draws on personal data, and Chapter 12 explains the limits; never target in ways that exploit vulnerability or exclude people unfairly from opportunities such as housing or jobs.

## Frequency and fatigue

Frequency is the average number of times each person saw the advertisement, found by dividing impressions by the number of different people reached. A campaign with 60,000 impressions reaching 12,000 people has a frequency of five. Some repetition helps people remember, but the same picture shown again and again is ignored, then resented. When frequency climbs and click-through falls, change the creative, widen the audience or cap how often one person sees it.

Retargeting needs particular restraint. A person who looked at a page once and now sees the same coffee on every site may feel watched rather than invited. Stop showing advertisements to people once they have bought, and limit how long a visit keeps someone in the audience.

## Writing advertisements

An advertisement has a second or two to be noticed. Show the thing and the benefit at once. Use a real photograph or short video of the product in use. State one idea and one action, and make the headline match the page it leads to, so that a click does not end in confusion. Say the price or offer if it helps the right people decide and discourages the wrong ones, which also saves money. In video, make sense without sound and put the product early.

Run a few clearly different versions, such as one about running out, one about freshness and one about a gift, rather than five shades of one sentence. The differences teach something about customers that also improves the website and packaging.

## When paid clicks replace free ones

> [!CASE] eBay switches off its search advertising
> eBay, a large online marketplace, ran experiments, published by the economists Thomas Blake, Chris Nosko and Steven Tadelis in 2015, to measure what its paid search advertising caused. When it stopped bidding on searches for its own name, almost all of the visitors simply clicked the unpaid link to eBay instead. For other keywords, it switched off advertising in a randomly chosen set of regions for two months and compared them with the rest. The advertisements helped bring in new and occasional users but made little difference to frequent ones, and on average the spending lost money.
>
> The result belongs to a famous company that people search for by name. A later experiment at Edmunds, a car-information site, found that only about half of the visitors from its branded search advertisements arrived through unpaid results when the advertisements stopped, partly because competitors could appear above its unpaid link. The answer depends on the business, and the only way to know is to test.

## Running a first campaign

Write the campaign down before creating it, so that the results can be judged against what was intended.

| Setting | Nkam's first campaign |
|---|---|
| Purpose | First orders for the monthly delivery |
| Audience | Adults in Douala, French and English |
| Creative | Three versions, one idea each |
| Budget | The quarter's 150,000 francs for advertising tests, over 30 days, capped |
| Limit | No more than 8,800 francs per new subscriber |
| Stop rule | Pause a version after 30,000 francs without an order |
| Records | A separate link for each version and a code at checkout |

Set a hard daily and total cap, check in the first days that the advertisement and links work and then leave it alone long enough to gather data. Changing everything every day teaches nothing and resets what the platform has learned. A stop rule protects the budget without requiring anyone to watch constantly.

## Following an order back to its advertisement

To judge versions, each order needs to be traced to its source. A tracking link adds labels to the page address that analytics tools read.

```text
https://example.com/subscribe?utm_source=social&utm_medium=paid
  &utm_campaign=first-delivery&utm_content=running-out
```

The labels say where the visitor came from, what kind of traffic it was, which campaign and which version. Keep a consistent naming list, or the reports will split one campaign into five spellings. For orders placed by message, give each advertisement its own prepared first sentence or a short code, and ask new customers how they heard of the business. None of these captures everything: people see an advertisement on one device and buy on another, or type the name days later. Treat the traced orders as a floor and the platform's claimed total as a ceiling.

## Waste and fraud

Not every reported click comes from a person who might buy. Automated programs and click farms produce fake clicks, and some networks have claimed credit for actions that would have happened anyway.

Kevin Frisch, a former head of performance marketing at Uber, has described how the company cut a large part of its advertising budget for new app installations and saw little change in the number of new users, because some partners had been claiming credit for installs that happened on their own; Uber later took several ad networks to court. A small business is unlikely to lose sums on that scale, but the protection is the same: watch for traffic that never engages, prefer publishers whose results you can check and compare with what happens when a channel is paused.

## Reading results

Platforms report the conversions they can connect to their own advertisements, using their own rules, often counting purchases made days after a view. Add the reports from two platforms and the total may exceed all the sales made. Compare them with the business's own records, and remember that **incrementality**, what would not have happened otherwise, is the real question. Where possible, hold back a random group or a comparable area, or pause a channel for a while, and compare. Chapter 11 explains how to do this with appropriate caution.

## Exercises

1. A campaign spends 90,000 francs for 45,000 impressions, 540 clicks and 12 orders. Calculate CPM, click-through rate, CPC, conversion rate and CPA.
2. A business makes 3,000 francs of margin per order and customers order twice on average. What is the most it should pay to win one, and why lower in practice?
3. Change the program so that it prints the highest affordable cost per click for a given payback period.
4. Write three advertisements for one product, each built on a different customer concern.
5. Design a simple comparison that would show whether advertising in one neighbourhood raised orders.

## Summary

Advertise when the offer, page, margin and records are ready. Auctions reward relevance as well as bids. Follow the chain from impressions to customers, decide the most a customer can cost and write it down with a budget cap and stop rule. Test different ideas, watch for waste and judge advertising by what it adds, which only a comparison can show.
