---
title: Negotiating Pay and Job Offers
summary: Preparing to discuss salary and terms, responding to an offer, asking for a raise and understanding who negotiates and why.
practice: 220
objectives:
  - Research and set a target, a limit and an alternative for a job offer or a raise.
  - Compare offers by their total value and negotiate terms beyond salary.
  - Explain how ambiguity and gender affect who negotiates pay and what makes it easier.
terms:
  - term: Total compensation
    definition: The whole value of a job, including salary, bonuses, allowances, leave, training and other benefits.
  - term: Pay range
    definition: The band between the lowest and highest pay an employer expects to offer for a role.
  - term: Counter-offer
    definition: A reply proposing different terms in response to an offer.
  - term: Review date
    definition: An agreed date on which pay or terms will be reconsidered.
  - term: Structural ambiguity
    definition: Uncertainty about whether negotiating is allowed and what standards apply.
  - term: Backlash
    definition: A social or professional penalty for behaving in a way others think inappropriate.
sources:
  - leibbrandt-list
  - bowles-2007
  - kugler-pon
  - pon-batna
quiz:
  - q: In Leibbrandt and List's study of job applications, what happened when the advertisement said that wages were negotiable?
    options:
      - Nobody negotiated at all.
      - The difference between women and men in negotiating disappeared.
      - Men stopped negotiating entirely.
      - Employers refused every request.
    answer: 1
    why: When the rules were stated, the gap in initiating negotiation closed.
  - q: A meta-analysis by Kugler and colleagues found that men were more likely than women to start negotiations on average. When was the difference smaller?
    options:
      - When the stakes were very small.
      - When negotiations happened in writing only.
      - When it was clearer that negotiating was appropriate.
      - When the other person was a stranger.
    answer: 2
    why: Reducing ambiguity about whether negotiation is welcome narrowed the gap.
  - q: Why does a modest increase in starting salary matter more than it first appears?
    options:
      - Because it changes the job title.
      - Because later raises are often calculated as percentages of the current salary.
      - Because it removes the need for reviews.
      - Because employers never change salaries afterwards.
    answer: 1
    why: A higher base compounds through percentage raises over the years.
  - q: When is it usually best to discuss salary in a hiring process?
    options:
      - In the first line of the application.
      - Only after starting work.
      - Never, since it is impolite.
      - Once the employer has shown they want to hire you, ideally when an offer is made.
    answer: 3
    why: By then the employer has invested in choosing you and your value is clearest to them.
  - q: An employer says the salary for a grade is fixed. What is a sensible next step?
    options:
      - Explore other terms, such as a review date, training, start date or allowances.
      - Withdraw at once without discussion.
      - Invent another offer to force their hand.
      - Accept and never raise the matter again.
    answer: 0
    why: Where one term is fixed, others may move, and a review date keeps salary open later.
---

A salary is often the largest negotiation a person conducts and the one they prepare for least. Many people accept the first figure with relief and gratitude. The habit is understandable, since nobody wants to seem greedy before starting a job, but it can be costly for years. This chapter applies the methods of the earlier ones to that conversation.

## Why the starting figure lasts

Raises are commonly calculated as a percentage of current pay, so a higher start carries forward. The following calculation compares two starting salaries over ten years with the same annual raise.

```python
def earnings(first_year, yearly_raise, years):
    return sum(first_year * (1 + yearly_raise) ** n for n in range(years))


accepted = earnings(4_200_000, 0.03, 10)
negotiated = earnings(4_410_000, 0.03, 10)  # starting pay 5 per cent higher
print(f"accepted   {accepted:,.0f}")
print(f"negotiated {negotiated:,.0f}")
print(f"difference {negotiated - accepted:,.0f}")
```

```text
accepted   48,148,293
negotiated 50,555,708
difference 2,407,415
```

A difference of 210,000 francs in the first year becomes about 2.4 million francs over ten, without counting bonuses or pensions based on salary. One conversation is rarely worth so much per minute.

## Preparing

The method of Chapters 2 and 3 applies directly. Find out what the role usually pays, from several sources: colleagues and former students, professional associations, published vacancies and people who hire for similar work. Note that figures vary with sector, city and experience. Decide your target, the figure you would be pleased with; your limit, below which you would decline; and your alternative, which may be your current job, another offer or a further period of searching. A strong alternative, even a second interview, makes the conversation easier.

Prepare evidence of your value in terms the employer cares about: results you achieved, problems you can solve, skills that are hard to find. "I need more because my rent is high" explains your problem. "I reduced our month-end close from ten days to six, and your advertisement asks for that" explains theirs.

## When and how to raise it

Early in the process, avoid naming a figure if you can, since the employer does not yet know your worth and you do not yet know the role. If asked for expectations, you may ask what range is budgeted, or give a researched range whose lower end you would accept. When an offer comes, thank them, show interest and ask for a short time to consider it.

```diagram
type: timeline
caption: The stages of a job negotiation and what to do at each.
events:
  - time: Before
    label: Research
    detail: Ranges, alternative, evidence of value
  - time: Interviews
    label: Learn
    detail: What they need and how they decide pay
  - time: Offer
    label: Pause
    detail: Thank them and ask for time
  - time: Response
    label: Counter
    detail: One clear request with reasons
  - time: Agreement
    label: Record
    detail: All terms in writing, with a review date
```

A good counter-offer is specific and warm: "I am very pleased to be offered the post and would like to join. Based on what comparable roles pay and on my experience with your accounting system, I was expecting 385,000 a month. Can we get there?" Then wait. If the answer is no, ask what is possible.

## A counter-offer conversation

The exchange below follows an offer of 350,000 francs a month to an accountant who had researched a range of 360,000 to 400,000.

```diagram
type: trace
caption: Enthusiasm, a specific figure with a reason, patience and then a trade when the figure meets a limit.
turns:
  - who: Manager
    say: We'd like to offer you the position at 350,000 a month.
  - who: Amina
    say: Thank you, I'd like to join. From the ranges I've seen for this level, and the month-end work I described, I was expecting 385,000. Is that possible?
  - who: Manager
    say: The grade tops out at 360,000.
  - who: Amina
    say: I understand. If it's 360,000, could we set a review after six months against agreed targets, and include the examination fees?
  - who: Manager
    say: A review, yes. I'll have to confirm the fees.
  - who: Amina
    say: Thank you. Could you send both in writing with the offer?
```

Amina does not argue with the limit of the grade. She accepts it and moves to terms that can still change, then asks for them in writing. Had she rehearsed only the first request, the words "tops out" might have ended the conversation.

## Beyond salary

Pay is one issue among several, which creates room to trade.

| Term | What to ask | Why it may be easier to give |
| --- | --- | --- |
| Start date | Later, or earlier with a signing payment | Costs little if timing is flexible |
| Allowances | Transport, housing, telephone | May come from a different budget |
| Training | Paid courses or examination fees | Benefits the employer too |
| Leave and hours | Extra days, remote days, fixed finish | No direct cash |
| Review | A dated review with agreed targets | Delays the cost until results appear |
| Title | A title reflecting the responsibility | Free, and helps your next step |

Compare offers on their total value, not on the monthly figure alone.

```python
def yearly_value(monthly_base, bonus_months=0, monthly_allowance=0, training=0):
    return monthly_base * (12 + bonus_months) + monthly_allowance * 12 + training


offers = {
    "Hotel group": yearly_value(350_000),
    "Exporter": yearly_value(320_000, bonus_months=1, monthly_allowance=25_000, training=150_000),
}
for name, value in offers.items():
    print(f"{name:<12}{value:>11,}")
```

```text
Hotel group   4,200,000
Exporter      4,610,000
```

The offer with the lower salary is worth 410,000 francs more a year, if the bonus is actually paid. Ask how often it has been paid and whether it is written into the contract.

## Weighing what money does not show

Some differences between offers do not convert easily into francs: how much you will learn, who will supervise you, how long the commute takes, how secure the employer is and how the work fits your life. Weigh them deliberately rather than by impression. List the factors that matter, give each a weight that adds to one hundred, score each offer from one to five and multiply.

| Factor | Weight | Hotel group | Exporter |
| --- | --- | --- | --- |
| Total pay | 35 | 3 | 4 |
| Learning and training | 25 | 3 | 5 |
| Commute | 15 | 4 | 2 |
| Stability | 25 | 5 | 3 |
| Weighted score | 100 | 365 | 370 |

The two offers come out nearly equal, which is itself useful: it shows that the choice turns on the weights, so ask which of them you are least sure about. A commute of two hours each day may deserve more than fifteen once you have lived it for a month.

## Reading the offer

Before negotiating further, read the written offer or contract slowly. Note the job title and duties, the place of work, the hours and how overtime is treated, the length of any probation and what changes when it ends, the notice each side must give, the conditions attached to bonuses and whether the employer registers you with the social insurance fund. Look for clauses that restrict you after leaving, such as an agreement not to work for a competitor, and ask how long and how far they reach. Anything promised aloud that matters to you should appear in writing. A sentence such as "we'll review it after six months" is worth little until the date and the criteria are recorded.

If something is unclear, ask. A request to explain a clause is not a sign of distrust, and it is far easier before signing than after. For terms you do not understand, or that could cost you much, take advice from a lawyer, a trade union or an experienced colleague.

## Two offers, deadlines and saying no

Holding two offers is the strongest position, and it should be used honestly. Tell each employer, without drama, that you have another offer and by when you must answer, and say which you prefer only if it is true. Do not invent a rival offer: employers sometimes know each other, and a discovered invention can end both. If one employer presses for an immediate answer, ask why and request a reasonable time. If the deadline cannot move, compare the offer with your alternative, as in Chapter 10, and decide.

When you decline, thank the person and be brief. You may work with them later, and the manner of refusing is remembered longer than the figures.

## When you have little experience

A first job seeker may feel there is nothing to bargain with. There is usually something: skills from study or projects, languages, availability, willingness to take on a difficult shift or location. Pay ranges for junior roles are often narrower, so attention can turn to training, supervision, examination fees and a dated review, which shape earnings for years. Asking politely whether an offer can be improved, after stating enthusiasm, rarely costs an offer in a professional setting. If the answer is no, accept or decline on the merits and keep the relationship warm.

## Asking for a raise

For a raise, timing and evidence matter. Ask after a clear success or when budgets are being set, not in the middle of a crisis. Present what you have contributed, how your responsibilities have changed and what comparable roles pay. Ask for a figure. If the answer is no, find out what would change it: "What would I need to achieve for this to be possible in six months?" Agree the measures and the date in writing, and keep your side.

A threat to leave is risky. If you say you have another offer, have one, and be prepared to take it. A manager who is told "match it or I go" may simply wish you well, and even a successful ultimatum can leave a doubt about your loyalty that affects the next decision about you. It is usually better to present an outside offer as information: you would prefer to stay, this is what you have been offered and you would like to know whether there is a way to close the gap.

## After you agree

Accept in writing, restating the main terms: title, pay, start date, review date and anything promised beyond the standard contract. Then turn attention to the work. The strongest preparation for the next negotiation is a record of results kept from the first week: problems solved, savings made, clients kept, skills learned. Note them when they happen, because they are hard to remember a year later. Before the review date, send your manager a short summary and ask what would show that you are ready for the next step.

Keep your own commitments. If you agreed to take on a task or sit an examination in exchange for better terms, do it, and say when you have. A negotiator who delivers on a bargain is in a far stronger position at the next one than one who has only asked.

## Who negotiates, and at what cost

Whether people negotiate pay depends partly on whether they think it is allowed. Andreas Leibbrandt and John List sent nearly 2,500 job applicants one of two advertisements for the same kind of job. When the advertisement did not say whether pay was negotiable, men were more likely than women to negotiate. When it said that wages were negotiable, the difference disappeared, and women negotiated as much as or more than men.

There is a reason for caution that goes beyond confidence. Hannah Riley Bowles, Linda Babcock and Lei Lai found in experiments that evaluators were less willing to work with women who had initiated a negotiation about pay than with women who had accepted, and penalised women more than men for doing so, especially when the evaluator was male. A meta-analysis by Kristina Kugler and colleagues of 55 effects from 17,504 people found that men initiated negotiations more often than women on average, by a small margin that shrank when it was clearer that negotiating was appropriate.

> [!CASE] Saying the rules aloud
> Imagine a manufacturer in Douala that wants to reduce unexplained pay differences between new hires. Instead of asking applicants to bargain harder, it changes its process. Every advertisement states the pay range and says that the offer within it can be discussed. Each offer is accompanied by the criteria that place a candidate higher or lower, and every request is judged against them by two people. The firm's aim is that nobody has to guess whether asking is allowed, and nobody is penalised for asking. The research suggests this kind of clarity narrows gaps; the firm still needs to check its own results, since clear rules applied unevenly can leave gaps in place.

The practical lessons are two. Individuals can prepare and ask, knowing the standards they rely on and framing requests in terms of the organisation's interests. Organisations can do more than individuals by publishing pay ranges and criteria and applying them consistently.

## Exercises

1. Research the pay range for a role you want from at least three sources. Write down the date of each figure, since ranges move. Note how they differ and why.
2. Write your target, limit and alternative for a current or future job, and the three strongest pieces of evidence for your value.
3. Change the raise in the first program to 6 per cent and find the new difference over ten years.
4. Practise a counter-offer with a partner who says the grade is fixed. Trade at least two other terms.
5. If you hire, draft a sentence for advertisements that states the range and whether it can be discussed.

## Summary

A starting salary compounds through later raises, so it is worth preparing for. Research the market, fix target, limit and alternative, show your value in the employer's terms and raise pay once they want you. Trade across total compensation and agree review dates. Ambiguity about whether negotiating is allowed affects who asks, and women can face more backlash for initiating; clear ranges and criteria help.
