---
title: Measurement and Experiments
summary: Choosing measures that reflect the goal, collecting trustworthy data, avoiding misleading comparisons and running experiments whose results can be believed.
practice: 200
objectives:
  - Build a small tree of measures that links daily activity to the business goal.
  - Define rates precisely and recognise how averages and correlations can mislead.
  - Query order records to compare sources.
  - Plan an A/B test, including the number of visitors it needs, and read its result with uncertainty.
  - Choose sensible alternatives when traffic is too small to test.
terms:
  - term: Goal metric
    definition: The single measure that best reflects whether the business goal is being reached.
  - term: Vanity metric
    definition: A figure that looks impressive but does not help decide what to do.
  - term: Cohort
    definition: A group of customers who started in the same period, followed over time.
  - term: Attribution
    definition: Assigning credit for a result to the channels or messages that came before it.
  - term: A/B test
    definition: An experiment that shows two versions to randomly divided groups and compares a chosen outcome.
  - term: Statistical significance
    definition: A judgement that a difference would be unlikely if there were no real effect.
  - term: Confidence interval
    definition: A range of values for a quantity that is consistent with the data at a stated level of confidence.
  - term: Power
    definition: The chance that a test will detect a real effect of a given size.
  - term: Simpson's paradox
    definition: A pattern that appears in combined data and reverses when the data are split into groups.
sources:
  - obama-2008
  - evan-miller
  - ebay-study
quiz:
  - q: Which is most likely to be a vanity metric for a coffee subscription business?
    options:
      - The number of new subscribers each month
      - The share of started orders that are completed
      - The total number of page views since the site began
      - The share of subscribers who cancel each month
    answer: 2
    why: A running total only ever rises and suggests no action, whereas the others change what the business does.
  - q: Page A converts better than page B overall, yet B converts better on telephones and on computers separately. What is the likely cause?
    options:
      - The arithmetic must be wrong
      - The two pages received different mixes of telephone and computer visitors
      - Telephones cannot be measured
      - Page A is always better
    answer: 1
    why: This is Simpson's paradox, which arises when the groups being compared have different compositions.
  - q: Why should visitors in an A/B test be assigned to versions at random?
    options:
      - So that the groups differ only by chance apart from the version they see
      - So that the test finishes sooner
      - So that the second version always wins
      - So that no analysis is needed
    answer: 0
    why: Random assignment spreads other differences between the groups, so the version is the likely cause of any large gap.
  - q: A tester checks results every hour and stops as soon as the difference looks significant. What is the problem?
    options:
      - It greatly raises the chance of declaring a difference that is only chance
      - The test becomes too slow
      - It uses too much electricity
      - Nothing, since early results are the most reliable
    answer: 0
    why: Repeated looks give chance many opportunities to cross the threshold, so the sample size should be fixed in advance.
  - q: A page converts 2 per cent of visitors. What happens to the number of visitors a test needs if the smallest change worth detecting becomes larger?
    options:
      - It falls
      - It stays the same
      - It rises
      - It becomes impossible to calculate
    answer: 0
    why: Large effects are easier to distinguish from chance, so fewer visitors are needed.
---

Digital marketing produces numbers in abundance: visits, views, clicks, likes, opens, orders. Most of them can be collected without deciding what they are for, and a dashboard full of them can feel like control. Measurement is useful only when it changes a decision. This chapter builds a small set of measures from the business goal, shows the ways in which figures mislead and explains experiments, which are the most reliable way to learn what a change actually causes.

## Measures that follow the goal

Start with one **goal metric** that stands for success, such as the number of active subscribers or monthly margin from new customers. Break it into the parts that drive it, and those into things the team can act on this week.

```diagram
type: tree
title: Nkam's measures, from goal to weekly action
caption: Each branch can be influenced, and together they explain movement in the goal.
root:
  label: Active subscribers
  detail: The goal measure
  children:
    - label: New subscribers
      detail: Added each month
      children:
        - label: Visitors to the page
        - label: Completion rate
        - label: Share who subscribe
    - label: Cancellations
      detail: Lost each month
      children:
        - label: Late deliveries
        - label: Skipped months
```

A **vanity metric** goes up and looks good but suggests nothing to do: a running total of page views, or followers bought or gathered by a giveaway. Ask of any figure, "What would we do differently if it halved?" If nothing, stop reporting it.

## Define before you count

The same word can describe very different numbers. "Conversion rate" may mean orders divided by visits, by visitors or by people who saw a page; "active customer" may mean anyone who has ever bought or someone who bought in the last 60 days. Write each definition once, with its numerator, denominator and time window, and keep it.

| Measure | Definition | Window |
|---|---|---|
| Completion rate | Paid orders ÷ started orders | Calendar week |
| Cost per new subscriber | All marketing spend ÷ new subscribers | Calendar month |
| Monthly churn | Cancellations ÷ subscribers at month start | Calendar month |
| Repeat rate | Customers with a second order ÷ first-time customers | Within 60 days |

Change a definition only deliberately, and say so in the report, so that a jump caused by counting differently is not mistaken for progress.

## Collecting trustworthy data

Analytics tools record visits and actions on a site; tracking links, described in Chapter 10, label where visitors come from; order records show what was bought and paid for. The order records are the truth against which other figures are checked. Watch for common faults: duplicate orders, test orders placed by staff, automated visits, and events that fire twice or not at all after a site change. Collect only what you will use and respect consent, as Chapter 12 describes.

A short database query can answer many questions from order records. Suppose each order stores its source.

```sql
SELECT source,
       COUNT(*)                    AS orders,
       COUNT(DISTINCT customer_id) AS customers,
       ROUND(AVG(amount))          AS average_order
FROM orders
WHERE created_at >= '2026-11-01'
  AND created_at <  '2026-12-01'
  AND is_test = FALSE
GROUP BY source
ORDER BY orders DESC;
```

The query lists, for November, each source with its number of orders, distinct customers and average order value, leaving out test orders. A spreadsheet pivot table does the same job for small volumes. Use the start of the next month as the upper limit, so that orders placed late on the last day are not missed.

## Following groups of customers over time

A monthly total of subscribers mixes people who joined last week with people who joined a year ago. A **cohort** table separates them by the month they started and follows each group, which shows whether newer customers are staying longer than older ones.

| Joined in | Started | Still subscribed after 1 month | After 3 months |
|---|---|---|---|
| August | 10 | 9 (90%) | 8 (80%) |
| September | 9 | 9 (100%) | 8 (89%) |
| October | 12 | 11 (92%) | Not yet known |

September's group kept more of its members than August's after three months. Something may have changed, such as the welcome messages or the season, or it may be chance, since a single person moves a group of this size by about ten points. The table gives a question to investigate and a baseline to compare the next groups against. A rising total can hide falling retention when many new customers arrive, which is why the cohort view matters for any subscription.

## When averages mislead

Combined figures can hide, or even reverse, what happens within groups. Suppose two versions of a page were shown, but by accident version B was shown mostly to telephone visitors.

| Version | Telephone | Computer | All visitors |
|---|---|---|---|
| A | 20 of 1,000 (2.0%) | 90 of 1,500 (6.0%) | 110 of 2,500 (4.4%) |
| B | 50 of 2,000 (2.5%) | 35 of 500 (7.0%) | 85 of 2,500 (3.4%) |

Overall, A appears to convert better. Yet B is better among telephone visitors and better among computer visitors. A looks stronger only because it was shown more to computer users, who buy more often. This reversal is called **Simpson's paradox**. Split results by the groups that matter, such as device, new or returning visitors and source, before drawing conclusions, and make sure versions reach similar mixes.

## Correlation and cause

Sales often rise during an advertising campaign that runs in December, when gift buying rises anyway. People who receive a reminder are often people who buy often. Retargeted visitors were already interested. In each case, the figures move together without showing that one caused the other. **Attribution** reports, which assign credit to the last click or share it among several, describe the path of those who bought; they cannot say what would have happened without a channel. The eBay study in Chapter 10 is a reminder of how large that gap can be.

## How much do figures move by themselves?

Before explaining a change, ask whether there is anything to explain. Counts vary from week to week even when nothing changes. For events that happen independently, such as orders from many separate customers, a rough guide is that a count often falls within about two square roots of its usual value. If a shop averages 30 orders a week, two square roots of 30 is about 11, so a week with 40 orders, or 20, is unremarkable. A team that explains every rise as the success of a post and every fall as the failure of an advertisement is reading noise.

Plot the weekly figures over several months before reacting. A change that lasts for several weeks, or a value far outside the usual range, deserves investigation. Keep a diary of events beside the chart, such as holidays, power cuts, stock shortages and campaigns, because it explains many movements that data alone cannot.

## Running an experiment

An **A/B test** shows version A to one group and version B to another, chosen at random, and compares one outcome. Random assignment means the groups differ only by chance in everything except the version, so a large difference can be credited to it. A sound test states, before it starts, what is being changed and why it might help, the single primary measure, the smallest improvement worth having, how many visitors are needed and when the test will end. It runs both versions at the same time and over whole weeks, so that weekend and weekday behaviour is mixed evenly.

> [!CASE] A button and a picture
> In December 2007, Barack Obama's presidential campaign tested the page that invited visitors to leave their email address. It compared four versions of the button with six pictures or videos, 24 combinations in all, shown to about 310,000 visitors. The best combination, a family photograph with a button reading "Learn More", was signed up to by 11.6 per cent of visitors, against 8.3 per cent for the original, an improvement of about 40 per cent. Videos that the team expected to do well performed worse than pictures.
>
> Dan Siroker, who worked on the test, estimated that the change added millions of email addresses and tens of millions of dollars in donations. Those later figures are his extrapolation, not a measured result. The measured result is the sign-up rate, which shows both the value of testing and how often confident opinions are wrong.

## How many visitors a test needs

Small differences need large samples. The number depends on the current rate, the smallest change you care about, how willing you are to be fooled by chance (often 5 per cent, the significance level) and the chance of detecting a real effect, called **power** (often 80 per cent). The program below uses a standard approximation.

```python
from math import ceil, sqrt
from statistics import NormalDist

def visitors_per_version(baseline, target, alpha=0.05, power=0.80):
    z_alpha = NormalDist().inv_cdf(1 - alpha / 2)
    z_power = NormalDist().inv_cdf(power)
    average = (baseline + target) / 2
    top = (z_alpha * sqrt(2 * average * (1 - average))
           + z_power * sqrt(baseline * (1 - baseline)
                            + target * (1 - target)))
    return ceil((top / (target - baseline)) ** 2)

for target in (0.026, 0.03, 0.04):
    n = visitors_per_version(0.02, target)
    print(f"2.0% to {target:.1%}: {n:,} visitors in each version")
```

To detect a rise from 2.0 to 2.6 per cent, each version needs about 9,800 visitors; to 3.0 per cent, about 3,800; to 4.0 per cent, about 1,100. A page with 2,000 visitors a month would need almost ten months to detect the first difference, and only a month or so to detect a doubling.

## Reading the result

At the end, look at the size of the difference and its uncertainty, not only whether it is "significant". For two rates measured on separate random groups, an approximate 95 per cent interval for their difference is the observed difference plus or minus 1.96 times its standard error (SE):

$$\begin{gathered}
\text{SE} = \sqrt{\frac{p_A(1-p_A)}{n_A} + \frac{p_B(1-p_B)}{n_B}}
\end{gathered}$$

Here \(p_A\) and \(p_B\) are the two rates and \(n_A\) and \(n_B\) the numbers of visitors. Suppose version A converts 40 of 2,000 visitors (2.0 per cent) and version B converts 52 of 2,000 (2.6 per cent). B looks 30 per cent better. A 95 per cent **confidence interval** for the difference runs from about 0.3 points worse to 1.5 points better, so the data are compatible with no effect at all and with a large one. **Statistical significance** has not been reached, and the honest report says "promising, not yet shown".

Do not stop early because a difference looks good. Evan Miller showed that checking repeatedly and stopping at the first significant result makes false alarms far more common than the stated 5 per cent. Fix the sample size first, or use methods designed for repeated looks. Testing many measures and many variations has the same danger, since some will look good by luck. Confirm surprising results with a second test.

## When there is too little traffic

Many small businesses cannot run reliable A/B tests, and pretending otherwise produces false confidence. There are honest alternatives. Make larger changes, whose effects are bigger and easier to see. Watch people use the page and fix obvious faults. Compare periods carefully, noting holidays and other changes, and treat the result as a clue. Test at the step with the most events, such as a reminder sent to every customer. Collect reasons as well as numbers by asking people.

## Comparing places

When a test with random visitors is impossible, comparing similar places can still help. Suppose Nkam advertises in the Bonapriso neighbourhood for a month and not in Akwa, and records orders from each before and during the campaign.

| Area | Month before | Campaign month | Change |
|---|---|---|---|
| Bonapriso (advertised) | 40 | 58 | +18 |
| Akwa (not advertised) | 36 | 42 | +6 |

Akwa's rise suggests that about 6 of Bonapriso's 18 extra orders would have happened anyway, perhaps because of the season, leaving roughly 12 that might be due to the advertising. This method of comparing changes is called difference-in-differences. It assumes that the two places would otherwise have moved alike, which is a judgement to check by looking at earlier months. A single comparison with a few dozen orders is weak evidence, so repeat it, swapping which area is advertised if possible.

Self-reported answers help too. Asking new customers "How did you hear about us?" catches recommendations and posters that no tracking link records, although memory is imperfect and people often name the last thing they saw. Use it beside the other methods, not instead of them.

## A report that leads to action

Once a month, put a few measures on one page: the goal metric, two or three drivers, spend and cost per result, with last month and the same month last year beside each. Under each, write one sentence on what changed and why you think so, and one decision. A report that ends without a decision can usually be shorter.

## Exercises

1. Draw a tree of measures for a business you know, from the goal down to three actions.
2. Write definitions, with windows, for conversion rate, repeat rate and churn.
3. Change the SQL query to show weekly orders by source for one quarter.
4. Run the program for a baseline of 5 per cent and targets of 6 and 8 per cent, and comment on the difference.
5. Version A converts 30 of 600 and version B 42 of 600. Explain why this is not yet convincing and what you would do.

## Summary

Choose a goal metric and the drivers you can act on, and define each precisely. Check data against orders, split results by meaningful groups and do not take correlation for cause. Experiments with random assignment show what a change causes, but need enough visitors, a sample fixed in advance and honest reporting of uncertainty. With little traffic, make bigger changes, watch people and treat comparisons as clues.
