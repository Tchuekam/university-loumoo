---
title: Testing Assumptions
summary: Turning beliefs into hypotheses, choosing the cheapest experiment that can change a decision and deciding in advance what would make you change course.
practice: 160
objectives:
  - List the assumptions behind a venture and rank them by importance and evidence.
  - Write a testable hypothesis with a measure, a threshold and a time limit.
  - Choose among minimum viable product designs, including concierge, simulated-automation and pre-sale tests.
  - Interpret results honestly and decide whether to persevere, change or stop.
terms:
  - term: Hypothesis
    definition: A statement that can be shown false by observation.
  - term: Minimum viable product
    definition: The smallest version of an offer that lets a team learn the most about customers, with evidence, for the least effort.
  - term: Concierge test
    definition: Delivering the service by hand to a few customers before building anything to automate it.
  - term: Simulated-automation test
    definition: A trial where customers see a working service that people operate manually behind the scenes, sometimes called a Wizard of Oz test.
  - term: Pre-sale
    definition: Taking payment or a deposit before the product exists or is made in quantity.
  - term: Pivot
    definition: A deliberate change in a major part of the business model based on what has been learned.
  - term: Validated learning
    definition: Knowledge about customers or the business supported by evidence from real behaviour.
sources:
  - lean-startup-hbr
  - ries-mvp
  - camuffo-rct
  - camuffo-replication
  - zappos-fortune
  - dropbox-mvp
quiz:
  - q: Which is the best hypothesis?
    options:
      - People will love our boxes
      - At least 8 of 30 interviewed households will pay for a trial box this month
      - The market is big
      - Fresh is better
    answer: 1
    why: It names a measure, a threshold, a group and a time, so results can show it false.
  - q: A founder takes orders by message and assembles each box by hand before building any software. What kind of test is this?
    options:
      - Concierge test
      - Audit
      - Financial forecast
      - Trademark search
    answer: 0
    why: The service is delivered manually to a few real customers to learn how it works.
  - q: Why set a success threshold before running a test?
    options:
      - It guarantees success
      - It is required by law
      - It prevents reading any result as encouraging after the fact
      - It reduces the cost of produce
    answer: 2
    why: Deciding in advance limits confirmation bias.
  - q: What did a randomised study of 116 Italian startups find about training founders to treat ideas as hypotheses?
    options:
      - It made no difference
      - Founders who worked this way performed better and were more likely to pivot
      - Founders all dropped out
      - It only helped large firms
    answer: 1
    why: The scientific approach improved the precision of their judgements and their performance.
  - q: Which of these is the clearest reason to pivot?
    options:
      - One customer was rude
      - The first week was busy
      - A friend suggested a new logo
      - Repeated tests show that the chosen group will not reorder, while another group asks for the service
    answer: 3
    why: A pivot changes a major part of the model because evidence shows the current bet is wrong.
---

Every plan rests on claims that have not yet been checked. Households will reorder. Farms will deliver on time. The price will cover the costs. The aim of early work is to find out, as cheaply and honestly as possible, which of those claims are false. This chapter shows how to turn beliefs into hypotheses, design small experiments and decide what to do with the answers.

## Finding the riskiest assumption

Write down everything that must be true for the venture to work. Sort each claim by two questions: how much damage would it do if false, and how much evidence do we already have? Test first the claims that are important and weakly supported.

```diagram
type: matrix
title: Which assumption to test first
caption: Effort goes to claims that could sink the venture and have little evidence behind them.
x: Evidence we have
y: Importance if false
columns: ["Little", "Plenty"]
rows: ["High", "Low"]
cells:
  - label: Test now
    detail: Would end the venture and we are guessing
  - label: Watch
    detail: Important, and evidence supports it
  - label: Note
    detail: Minor and uncertain
  - label: Ignore
    detail: Minor and known
```

For Nadia and Tobi the leading candidates are: households will reorder at least three weeks in four; a box can be assembled and delivered for less than its price; produce arrives in good condition after a journey in heat or rain. A beautiful logo does not appear on the list.

## Writing a hypothesis

A testable hypothesis names the group, the behaviour, the measure, the threshold and the time. A useful template is: *We believe that [group] will [action]. We will test this by [method]. We will consider it supported if [measure] reaches [threshold] by [date].*

> [!EXAMPLE] A vegetable box hypothesis
> "We believe that working households in our three neighbourhoods will reorder a box. We will sell and deliver 25 trial boxes over four weeks by hand. We will consider it supported if at least 12 households order again in the third week."

Choose the threshold from what the business needs, not from what you hope to see. If the model only works when half of triers return, a result of one in five is a failure even though it is more than zero.

## Minimum viable products

Eric Ries, who popularised the term, describes the **minimum viable product** as the version that lets a team learn the most about customers, with evidence, for the least effort. It is a learning tool, not a cheap or careless final product. Different questions need different forms.

| Test | How it works | Best for |
|---|---|---|
| Landing page or message | Describe the offer and count who signs up | Whether the description attracts interest |
| Video or prototype | Show how it would work | Explaining something hard to picture |
| Pre-sale | Take a deposit before making | Willingness to pay |
| Concierge | Serve a few people by hand | Learning how the service really goes |
| Simulated automation | Present a working service run manually | Testing demand for automation before building it |
| Pilot | Full service in one small area | Operations and repeat use |

A concierge test for the box costs little: a message group, an order form on paper or a phone, produce bought on the day and delivery by motorbike. It shows what people order, how long each delivery takes, what spoils and who reorders, which no survey can show.

Keep the test honest. Do not let customers believe something exists when it does not and that matters to them; say it is a trial, deliver what you promise and refund when you cannot.

## Running the test

Before starting, write the hypothesis, the method, the budget in money and hours, the data to record and the date of review. During the test, record orders, payments, problems and time spent in a simple table. Afterwards, compare the result with the threshold, look for reasons behind it and record the next decision.

A short script can keep the tally honest. Each row records a household and the weeks in which they ordered.

```python
orders = {
    "H01": {1, 2, 3},
    "H02": {1},
    "H03": {1, 3},
    "H04": {1, 2, 3, 4},
    "H05": {2},
    "H06": {1, 2},
    "H07": {1, 3, 4},
    "H08": {1},
}

triers = [h for h, weeks in orders.items() if 1 in weeks]
returned = [h for h in triers if 3 in orders[h]]

rate = len(returned) / len(triers)
print(f"tried in week 1: {len(triers)}")
print(f"ordered again in week 3: {len(returned)}")
print(f"repeat rate: {rate:.0%}")
```

```text
tried in week 1: 7
ordered again in week 3: 4
repeat rate: 57%
```

Four out of seven is encouraging but the sample is tiny: one household more or less moves the figure by about fourteen points. Treat it as a signal to run a larger test, not as a forecast.

## Choosing what to measure

Measure behaviour that bears on the decision. Followers, page views and compliments are sometimes called **vanity measures**: they rise easily and rarely change what you do. A useful measure can go down, can be compared with a threshold and points to an action. For a box service these include the share of people who buy after being offered one, the share who reorder, the share of produce thrown away, the minutes per delivery and the complaints per hundred boxes.

Prefer ratios to totals, and follow each group of customers over time. Forty orders this week sounds like progress, but if they come from forty different people who never return, the business is filling a leaking bucket. Grouping customers by the week of their first order, a **cohort**, shows whether later groups stay longer than earlier ones, which is the clearest sign that changes are working.

## How much can a small test tell you?

Small tests are useful for detecting large differences and poor for measuring precise rates. Suppose the threshold is 12 reorders out of 25. The chance of passing depends on the true rate, which the founders do not know. A short calculation shows the chance of at least 12 successes for two possible true rates.

```python
from math import comb


def chance_at_least(k, n, p):
    return sum(comb(n, i) * p**i * (1 - p) ** (n - i) for i in range(k, n + 1))


for rate in (0.3, 0.5):
    print(f"true rate {rate:.0%}: passes {chance_at_least(12, 25, rate):.0%} of the time")
```

```text
true rate 30%: passes 4% of the time
true rate 50%: passes 65% of the time
```

A weak service with a true rate of 30 per cent would rarely pass by luck, so a pass is informative. But a service with a true rate of 50 per cent would still fail about one time in three, so a narrow failure deserves a second look rather than an abrupt stop. The calculation assumes households decide independently, which neighbours who talk to each other may not.

The practical lesson is to set thresholds far enough apart from the result you would regard as failure, and to treat a single small test as evidence to weigh, not a verdict.

## Testing the price

A price can be tested honestly by asking people to pay it. Offer the box at one price to one neighbourhood and at another to a second, or raise it for new customers after an announced period, and compare both orders and reorders. Avoid secretly charging neighbours different amounts, which damages trust when they compare. Record why people declined. If they say the box is too expensive but buy a smaller one at a lower price, the constraint is the sum paid at one time, not the value per kilogram, and the offer should change accordingly.

## A test card

A single card per experiment keeps the team honest. Nadia and Tobi fill one in before their trial:

| Field | Entry |
|---|---|
| Assumption | Households will reorder |
| Method | 25 trial boxes, delivered by hand over four weeks |
| Measure | Households ordering again in week three |
| Threshold | At least 12 of 25 |
| Budget | 90,000 FCFA and three evenings a week |
| Review date | End of the fifth week |
| Decision if met | Run again with 50 households and a second neighbourhood |
| Decision if missed | Interview those who stopped before changing the offer |

Writing the two decisions in advance matters as much as the threshold. It prevents the common pattern in which a disappointing result leads to a new explanation instead of a new choice.

## Persevere, change or stop

At each review, choose among three paths. **Persevere** if the evidence meets the threshold and no new risk has appeared; scale the test cautiously. **Pivot** if the evidence shows that a major part of the model is wrong but another is promising: a different customer, problem, offer, channel or revenue model. **Stop** if nothing suggests a path to a viable business within your affordable loss. Stopping is a result of good work, not a failure of effort.

A founder who changes course after evidence is behaving like a scientist. A randomised study by Arnaldo Camuffo and colleagues, published in 2020, trained some founders among 116 Italian startups to frame their ideas as theories with testable hypotheses. Those founders judged their ideas more precisely, performed better and were more likely to pivot, without being more likely to drop out. A later replication across 759 firms and four trials found that the approach made founders more likely to abandon weak ideas and to make a few focused pivots rather than none or many.

## Conditions that distort results

A result is only as good as the conditions that produced it. **Novelty** flatters early orders, because people try something new once. **Timing** matters: orders after salaries are paid can look very different from orders in the last week of a month, and school holidays change who is at home. **Season** matters for anything grown, transported or cooled; a test run entirely in the dry season says little about roads and spoilage during heavy rain. **Proximity** matters too: the first customers are often the ones closest to the founders, the easiest to reach and the most forgiving.

To guard against these, run a test long enough to include more than one buying cycle, note the dates and conditions, include some households you did not know beforehand and repeat an important result in a different month before building on it. Where a repeat is impossible, say so when you report the finding.

## Common errors in experiments

**Testing the easy thing.** A logo or a page of likes is easy to test and proves little. **Changing several things at once**, such as price, day and audience, which hides what caused the result. **Moving the threshold** after seeing the numbers. **Stopping too early** on good news or bad. **Ignoring why.** A number shows what happened; a short conversation with those who did not reorder shows why. **Confusing friends' purchases with demand.** Exclude or separately count relatives and close friends.

```diagram
type: cycle
title: One learning cycle
caption: Each turn should reduce the biggest remaining doubt at the least cost.
steps:
  - label: Doubt
    detail: The riskiest claim
  - label: Hypothesis
    detail: Measure and threshold
  - label: Experiment
    detail: Smallest fair test
  - label: Evidence
    detail: What people did
  - label: Decision
    detail: Persevere, pivot or stop
```

> [!CASE] Testing before building
> Nick Swinmurn's early test for the online shoe shop that became Zappos was simple: he photographed shoes in shops in San Francisco, listed them on a basic website and, when an order came in, bought the pair at retail price and posted it. The site behaved like a working store while he did by hand what a large company would later do with warehouses. He made no profit on those sales, but learned that people would buy shoes online. Dropbox took another route in 2008: a short video showed how the file-syncing product would work before it was finished, and its founder reported that the waiting list grew from 5,000 to 75,000 people almost overnight.

Both tests asked one question and answered it with behaviour. Neither would have told the founders whether the business would be profitable, which is why tests continue.

## Ethics of experiments

Customers in a trial are real people who pay real money and rely on your word. Tell them it is a trial. Keep promises about delivery, quality and refunds. Do not invent scarcity, fake customer numbers or testimonials to make a test succeed; a result bought with a lie tells you nothing and damages trust. Protect the personal data you collect and ask permission before using anyone's name or photograph.

When a trial ends, tell participants what happens next: whether the service will continue, how to stop receiving it and what happens to any deposit. People who took part in an early test and felt well treated often become the first regular customers and recommend it to others; people left wondering where their money went will talk about that too.

## Exercises

1. List ten assumptions behind your venture and place them in the matrix. Choose the two in the "test now" box.
2. Write a hypothesis for each, with a measure, a threshold, a date and a budget.
3. Design the cheapest honest experiment for one. What would a result below the threshold make you do?
4. Run a small version, even with five people, and record results in a table. Explain one surprise.
5. Describe a pivot you would consider and the evidence that would justify it.

## Summary

List assumptions and test the important, weakly supported ones first. Write each as a hypothesis with a measure, threshold and time limit set in advance. Choose the smallest honest test that can change a decision, from a pre-sale to a concierge or pilot. Compare results with the threshold, look for reasons and persevere, pivot or stop. Research with startups suggests that founders who work this way judge ideas more precisely.
