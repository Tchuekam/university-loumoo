---
title: Platforms and Digital Work
summary: How applications organise riders, freelancers and content workers, what they really earn and where responsibility lies.
practice: 240
objectives:
  - Distinguish location-based from online platform work and explain how platforms manage workers.
  - Calculate a platform worker's earnings after costs and test how sensitive they are to changes.
  - Assess questions of employment status, fairness and responsibility using evidence.
terms:
  - term: Digital labour platform
    definition: An online service that matches workers with tasks or customers and usually sets rules for how the work is done and paid.
  - term: Location-based work
    definition: Platform work performed in a particular place, such as ride-hailing, delivery or home repairs.
  - term: Online work
    definition: Platform work performed and delivered over the internet, such as freelancing, data labelling or content moderation.
  - term: Algorithmic management
    definition: The use of software to assign, price, monitor, rate and sometimes remove workers.
  - term: Commission
    definition: The share of each payment that a platform keeps.
  - term: Independent contractor
    definition: A person who provides services on their own account, without the legal protections of an employee.
sources:
  - ilo-weso-2021
  - fairwork-nigeria
  - fairwork-africa
  - kenya-ntsa
  - time-kenya
  - meta-kenya-appeal
  - meta-kenya-news
quiz:
  - q: Which is an example of location-based platform work?
    options:
      - Translating documents for clients abroad.
      - Labelling images from home.
      - Delivering meals ordered through an application.
      - Designing a logo online.
    answer: 2
    why: The work must be done in a specific place.
  - q: A rider earns 10,000 francs in fares, pays 20 per cent commission and spends 4,000 on fuel and rental. What remains?
    options:
      - 6,000 francs.
      - 4,000 francs.
      - 8,000 francs.
      - 10,000 francs.
    answer: 1
    why: 10,000 less 2,000 commission less 4,000 costs leaves 4,000.
  - q: Which feature is an example of algorithmic management?
    options:
      - A manager meeting each worker weekly.
      - Software that assigns jobs and deactivates accounts below a rating.
      - A printed staff handbook.
      - A union meeting.
    answer: 1
    why: Software is carrying out tasks a supervisor would do.
  - q: Why might a platform worker be legally treated as an employee despite a contract that says otherwise?
    options:
      - Courts may look at the reality of control and dependence, not only the label.
      - Contracts are never valid.
      - All workers are employees by definition.
      - Platforms cannot make contracts.
    answer: 0
    why: Legal tests in many places consider how the relationship actually works.
  - q: What did Kenya's 2022 rules on ride-hailing apps include?
    options:
      - A ban on all ride-hailing.
      - A limit of 18 per cent on the commission platforms could take from drivers.
      - A requirement that all rides be free.
      - A rule that only foreign firms could operate.
    answer: 1
    why: The rules capped commission, though its enforcement has since been disputed.
  - q: In the case brought by former content moderators, what did Kenya's Court of Appeal decide in 2024?
    options:
      - That Meta could be sued in Kenya.
      - That the moderators had already won damages.
      - That content moderation was illegal.
      - That the case must be heard abroad.
    answer: 0
    why: The court let the cases proceed in Kenya without deciding the merits.
  - q: Why can a high number of trips still leave a rider with little?
    options:
      - Commission, fuel, rental and waiting time can take most of the money.
      - Fares are never paid.
      - Trips do not count as work.
      - Platforms charge customers nothing.
    answer: 0
    why: What matters is what remains after costs, per hour worked.
---

A young man in Lagos opens an application at six in the morning and waits for the first request. A graphic designer in Kigali sends a logo to a client she has never met in another country. A team in Nairobi reads posts that users have reported and decides which break a company's rules. All three work through **digital labour platforms**, services that connect workers with tasks and set the terms. Platforms have created real opportunities to earn, and real disputes about who is responsible for the people doing the work.

## Two kinds of platform work

The International Labour Organization distinguishes two broad types. In **location-based** work, the task happens in a particular place: a ride, a delivery, a cleaning visit, a repair. In **online** web-based work, the task is done and delivered through the internet, by freelancers on open marketplaces, by people doing many tiny tasks or by teams hired through outsourcing firms. The ILO's 2021 report on the subject found that the number of platforms had grown about five times over a decade, and that the investment behind them was overwhelmingly concentrated in Asia, North America and Europe.

| | Location-based | Online |
|---|---|---|
| Typical tasks | Rides, delivery, domestic services | Design, writing, coding, data labelling, moderation |
| Customers | Local | Often abroad |
| Competition | Other workers in the same area | Workers anywhere |
| Main costs to the worker | Vehicle, fuel, phone, safety risk | Device, power, data, unpaid search time |
| Typical concern | Commission, safety, sudden deactivation | Low pay, unstable demand, hidden or distressing work |

## Why platforms behave as they do

Most platforms are **two-sided**: they serve two groups who want each other, such as riders and passengers. Each side joins for the other. This creates a starting problem, since passengers will not install an application with no drivers and drivers will not wait for passengers who never come. Platforms often solve it by spending heavily at first: discounts for customers, bonuses for drivers, low commission. Once one platform has many of both, each new user makes it more useful, a **network effect**, and it may then raise commission or cut bonuses, because leaving it means losing access to the other side.

The power of that position depends on how easily people can use several platforms at once, sometimes called multi-homing. A driver who runs two applications on one phone and accepts whichever offers the better trip limits what either can demand. A platform that penalises drivers for refusing requests, or ties bonuses to exclusivity, weakens that check. Customers can do the same. Competition authorities increasingly ask not just how many platforms exist, but whether people can move between them and take their history, ratings and records with them.

## How software manages work

A ride platform does not send a foreman. It decides which driver sees which request, sets or suggests the price, records speed and route, collects ratings and can suspend an account. This **algorithmic management** allows a small company to coordinate thousands of people, and it can feel arbitrary to them: the rules are often unclear, a bad rating may come from a dispute over change and an appeal may reach no human.

```diagram
type: cycle
caption: The loop by which a ride platform coordinates and controls work.
steps:
  - { label: "Request", detail: "A customer asks for a trip" }
  - { label: "Match and price", detail: "Software offers it to a driver at a fare" }
  - { label: "Perform and track", detail: "Route and timing are recorded" }
  - { label: "Pay and rate", detail: "Commission is taken; customer rates" }
  - { label: "Rank", detail: "Ratings and acceptance affect future offers" }
```

Fairness in such a system depends on choices the platform makes: whether it explains how work is offered and priced, warns before suspending, lets a worker see and contest a complaint and shares the risk of a cancelled trip.

## What a worker actually earns

Advertisements speak of fares. A worker lives on what remains. The model below, with invented but plausible figures for a rider renting a motorcycle, shows how small changes move the result:

```python
def daily_net(trips, fare, commission, fuel, rental, phone=300):
    return trips * fare * (1 - commission) - fuel - rental - phone

base = dict(trips=18, fare=700, commission=0.20, fuel=3_500, rental=3_000)
cases = {
    "today": {},
    "commission 25%": {"commission": 0.25},
    "fuel up 30%": {"fuel": 4_550},
    "two fewer trips": {"trips": 16},
}
hours = 11

for name, change in cases.items():
    net = daily_net(**{**base, **change})
    print(f"{name:<16} {net:>6,.0f} F a day, {net / hours:>4,.0f} F an hour")
```

```text
today             3,280 F a day,  298 F an hour
commission 25%    2,650 F a day,  241 F an hour
fuel up 30%       2,230 F a day,  203 F an hour
two fewer trips   2,160 F a day,  196 F an hour
```

The day's fares total 12,600 francs, yet the rider keeps about a quarter. A rise in fuel prices or two fewer trips, each a modest change, cuts earnings by a third. None of the figures includes repairs, fines, injury or days when the rider cannot work, which is why averages reported by platforms and by workers can differ so much.

## Freelancing across borders

Online marketplaces let a writer, developer or designer in Africa sell to clients anywhere, often at rates above local ones. The opportunity is real and so are the obstacles: heavy competition that pushes prices down, hours of unpaid bidding, difficulty being paid because some payment services restrict certain countries, platform fees, time zones and the risk that a client refuses to pay. The honest measure is the rate per hour spent, not per hour billed:

```python
job_fee = 120.0          # US dollars for a project
platform_share = 0.10
transfer_cost = 6.0
billed_hours = 8
unpaid_hours = 5         # bidding, messages, revisions not charged

received = job_fee * (1 - platform_share) - transfer_cost
print(f"received {received:.2f} US$")
print(f"per billed hour {received / billed_hours:.2f}, per hour worked {received / (billed_hours + unpaid_hours):.2f}")
```

```text
received 102.00 US$
per billed hour 12.75, per hour worked 7.85
```

A freelancer improves the second figure by choosing a narrow skill that clients will pay for, keeping a portfolio, asking for staged payments, writing clear briefs that limit revisions and building direct relationships with good clients where the platform's rules allow it.

## Employee or contractor?

Most platforms describe workers as **independent contractors**, who have flexibility but no minimum wage, paid leave or social insurance from the platform. Courts and legislatures in several countries have asked whether the reality matches the label. Common questions are who controls how the work is done, whether the worker can set prices and refuse jobs without penalty, whether they could serve other customers, who owns the main tools and how dependent they are on one source of income. Answers vary between countries, and the same facts can lead to different results. A sound analysis states which law applies and looks at what happens in practice, not only at the contract.

## Safety and social protection

A rider faces traffic, theft and abuse, often without accident insurance or sick pay. Delivery targets that reward speed raise the risk. Responses include helmets and vehicle checks, insurance bought per trip or per month through the application, emergency contacts, limits on hours and, in some places, contributions to public social insurance for self-employed workers. Some argue for benefits that follow the worker from platform to platform rather than belonging to one employer. Each costs money that someone must pay, and whether the platform, the customer or the worker pays is a matter of bargaining and law. A useful test of any scheme is to ask what happens to a rider who is hurt on a Tuesday: who is told, who pays the clinic, how soon, and what the rider lives on while unable to work.

## Fairness and rules

The Fairwork research project rates platforms against five principles: fair pay, fair conditions, fair contracts, fair management and fair representation. Its reports have found many platforms unable to show they meet even basic standards; its first Nigeria study, of ride-hailing platforms in Lagos in 2022, awarded no points to any of the three it assessed. Across six African countries it reported that no ride-hailing platform could show that drivers earned at least a fair rate after costs.

Governments have tried direct rules. Kenya's 2022 regulations for ride-hailing apps capped the commission at 18 per cent, down from around 25 per cent. Platforms responded in part with separate booking fees, and the enforcement of the cap has since been contested in court. The episode shows that a single number can be worked around, and that a rule must say what counts as commission and who checks.

## Hidden work behind digital services

Much online work is invisible to users. Automated services learn from data that people have labelled, and social networks rely on people to remove harmful material. In January 2023, TIME reported that workers in Kenya employed by the outsourcing firm Sama to label disturbing text used to make a chatbot safer had been paid between roughly 1.32 and 2 US dollars an hour after tax; the company disputed the figures. The ILO has found that many online platform workers earn very little once unpaid time spent searching for and waiting for tasks is counted. Those who do the most distressing work need proper pay, limits on exposure and qualified support, not only a contract.

> [!CASE] Content moderators and Meta in Kenya
> Former content moderators who reviewed material for Meta's platforms through Sama in Nairobi brought claims in Kenya from 2022, including a petition by Daniel Motaung about working conditions and another by a large group over their dismissal when Sama stopped the work. Meta argued that Kenyan courts had no jurisdiction over it, since the moderators were employed by the contractor. In September 2024 the Court of Appeal dismissed Meta's appeals, allowing the cases to proceed in Kenya. The ruling did not decide whether the company was liable, and at the time of writing no final judgment on the merits had been given.
>
> The case matters beyond one firm. It tests whether a company that directs work through a contractor can be held responsible where the work is done, and it will influence how outsourcing to African countries is organised.

## Before joining a platform

A worker rarely negotiates a platform's terms, but can read them and compare. These questions reveal most of what matters.

| Question | Why it matters |
|---|---|
| What share of each fare or fee is kept, including booking and service charges? | The advertised commission may not be the whole deduction |
| Who pays when a customer cancels or does not appear? | Time and fuel are spent either way |
| What can lead to suspension, and can a person review it? | A sudden block can end an income overnight |
| Is accident or health cover included, and on what conditions? | A single injury can cost months of earnings |
| Can I work for other platforms? | Exclusivity removes the main source of bargaining power |
| Can I take my ratings and records with me? | A reputation that cannot travel ties a worker down |

Keeping a simple log of jobs, gross fares, deductions, costs and hours for two weeks before relying on the income tells a worker more than any advertisement, and gives evidence if a payment is disputed. Workers who compare notes, through associations or informal groups, learn faster about changes in pay and rules than any one of them would alone, and can raise problems together.

## Platforms can also help

Platforms can give workers a way to find customers without connections, record earnings that help them obtain credit, offer insurance and training and make safety easier, for example by sharing trip details. A young freelancer with a portfolio and reviews can build a reputation that travels with her. These benefits are strongest where workers understand the rules, can leave without losing everything and have some voice, through associations or formal representation, when terms change.

## Riders at Kolo Fresh

Ngwe needs deliveries in the morning. She could hire riders through a ride platform trip by trip, or engage two riders regularly. Trip by trip is flexible but gives no control over timing or care of produce; regular riders cost more on quiet days and may bring her closer to being their employer in law. Either way she decides fair terms: a clear rate per route that covers fuel and waiting, payment the same day by mobile money, no deductions without explanation, a way to report a problem and attention to safety, such as helmets and reasonable loads. These cost something and buy reliability.

## Exercises

1. Change the earnings model so that the rider owns the motorcycle and pays maintenance. Which assumption matters most?
2. Choose a platform you know. How does it decide who gets work, and how can a worker appeal a suspension?
3. Using the questions above, argue for and against treating a full-time delivery rider as an employee.
4. Draft a short statement of terms for Kolo Fresh's riders.
5. A firm wants to outsource content review to your country. List five conditions you would put in the contract.
6. A new delivery application offers drivers zero commission for three months. Explain why, and what you would ask before relying on it.

## Summary

Platform work is local or online, and software often does the managing. Earnings are what remains after commission and costs, and are sensitive to small changes. Employment status turns on control and dependence as much as on contracts. Fairwork ratings, Kenya's commission cap and the moderators' case show the search for responsibility in a new form of work.
