---
title: Forecasting, Incentives and Ethics
summary: Predicting sales honestly, measuring and rewarding sellers without pushing them into harm, and keeping every sale within the law.
practice: 180
objectives:
  - Produce a sales forecast using more than one method and explain its uncertainty.
  - Choose measures and design a commission plan that reward sales customers keep.
  - Recognise bribery, conflicts of interest and misleading claims in selling.
  - Write practical rules of conduct for a sales team.
terms:
  - term: Forecast
    definition: An estimate of what will be sold in a period, with its basis and uncertainty.
  - term: Commit
    definition: The part of a forecast the seller is confident will close in the period.
  - term: Best case
    definition: What would be sold if the likely and possible opportunities all closed.
  - term: Quota
    definition: The sales a person or team is expected to achieve in a period.
  - term: Commission
    definition: Pay linked to sales or profit achieved.
  - term: Clawback
    definition: Recovery of commission when a sale is cancelled or not paid.
  - term: Bribery
    definition: Offering, giving, asking for or accepting something of value to influence a decision improperly.
  - term: Conflict of interest
    definition: A situation in which a person's private interest could affect their judgement for the organisation they serve.
sources:
  - wells-fargo-doj
  - bribery-act
  - siemens-doj
  - skok-saas
quiz:
  - q: A forecast lists a deal as commit. What should support this?
    options:
      - The seller's hope
      - The buyer's agreed steps, approval in progress and a date they confirmed
      - How long it has been in the pipeline
      - The size of the deal
    answer: 1
    why: Commit rests on evidence from the buyer, not on the seller's optimism.
  - q: Why might commission on revenue alone cause harm?
    options:
      - Buyers cannot see it
      - It is illegal
      - It removes all incentive
      - It rewards heavy discounting and sales that are later cancelled
    answer: 3
    why: Revenue ignores profit, payment and whether the customer stays.
  - q: An official asks for a small payment to move a delivery permit faster. What should a seller do?
    options:
      - Pay it, since it is small
      - Pay it and record it as a gift
      - Ask a partner to pay it instead
      - Refuse, record the request and report it under the firm's rules
    answer: 3
    why: Small improper payments are still bribes, and using an intermediary does not remove responsibility.
  - q: What did the US Department of Justice report about Wells Fargo's sales practices?
    options:
      - Sales targets had no effect
      - The bank had no sales targets
      - Pressure to meet targets led to millions of accounts opened without customers' consent or under false pretences
      - Only one branch was involved
    answer: 2
    why: The case shows how unrealistic targets and rewards can produce widespread misconduct.
  - q: A buyer's procurement manager is the seller's cousin. What should the seller do?
    options:
      - Disclose the relationship to both organisations and follow their rules
      - Ask the cousin for confidential bids
      - Stop working forever
      - Keep it quiet and use the connection
    answer: 0
    why: Disclosure lets both sides manage the conflict openly.
---

A sales manager is asked two questions every month: what will we sell, and are we selling it well? The first is answered by a forecast, the second by measures and rewards. Both shape behaviour, sometimes in ways nobody intended. A team told to sell at any cost will find costs that nobody wanted to pay. This final chapter covers forecasting, performance and pay, and then the law and ethics that every sale must respect.

## What a forecast is for

A **forecast** guides decisions: how much equipment to order, whether to hire an installer, how much cash the business will have. An optimistic forecast leads to stock that sits and wages that cannot be paid; a timid one leads to missed installations. The forecast should state what is expected, how confident the team is and why.

## Three ways to forecast

| Method | How it works | Strength | Weakness |
|---|---|---|---|
| Stage weighting | Multiply each deal by the chance for its stage | Simple and consistent | Ignores what is special about each deal |
| Categories | Sellers place deals in commit, best case or later | Uses knowledge of the deal | Depends on honesty and judgement |
| History | Project from past rates and volumes | Grounded in results | Slow to notice change |

Using two methods and comparing them is revealing. Where they differ greatly, look at the deals responsible.

```python
deals = [
    ("Sainte Claire Clinic", 15_000_000, "proposal"),
    ("Hotel Wouri Gardens", 22_000_000, "discovery"),
    ("College Saint Paul", 9_000_000, "qualified"),
    ("Bonaberi Cold Store", 31_000_000, "agreement"),
]
chance = {"discovery": 0.10, "qualified": 0.25, "proposal": 0.45, "agreement": 0.80}

weighted = sum(value * chance[stage] for _, value, stage in deals)
commit = sum(value for _, value, stage in deals if stage == "agreement")
best = sum(value for _, value, stage in deals if stage in ("proposal", "agreement"))

print(f"Weighted:  {weighted:>12,.0f}")
print(f"Commit:    {commit:>12,.0f}")
print(f"Best case: {best:>12,.0f}")
```

```text
Weighted:    36,000,000
Commit:      31,000,000
Best case:   46,000,000
```

The accounts are invented. Much of the forecast rests on the cold store. If its approval slips into next quarter, the commit figure falls to nothing. A sound report would say exactly that: "31 million committed, all one deal awaiting board approval on the 20th."

## Scenarios and cash

A single figure hides what could happen. Set out a few scenarios and, for each, what the business would have to do.

| Scenario | What happens | Sales (million FCFA) | Response |
|---|---|---|---|
| Good | Cold store and clinic both sign | 46 | Order equipment as each deposit arrives |
| Delayed | Cold store slips; clinic signs | 15 | Delay hiring and arrange short-term credit |
| Poor | Neither signs this quarter | 0 | Cut spending and concentrate on service income |

The scenarios matter because cash moves before revenue. If batteries must be ordered six weeks before installation and paid for on order, a sale that slips after the order leaves stock that no customer is paying for. A rule such as ordering equipment only against a signed contract and a received deposit protects the firm, at the price of a longer lead time. Decide the rule before the pressure arrives, and tell buyers how it affects their installation date.

Name the assumption on which each scenario turns, who will check it and by when. "The cold store's board meets on the 20th and Clarisse will speak to its manager on the 21st" is a plan. A statement that the team is confident is not.

## Learning from accuracy

Compare each forecast with what happened.

| Quarter | Forecast (million FCFA) | Actual | Difference |
|---|---|---|---|
| First | 40 | 31 | 29 per cent high |
| Second | 35 | 33 | 6 per cent high |
| Third | 30 | 36 | 17 per cent low |

The difference column is measured against the actual result. A forecast that is always high suggests deals are advanced on hope; one that swings suggests large single deals or weak stages. Do not punish an honest forecast that turns out wrong, or sellers will learn to forecast what is comfortable.

## Forecasting income that renews

Where revenue recurs, as with service contracts, a forecast has two parts that behave differently. Income from existing customers is estimated from renewal dates and each account's health; income from new sales comes from the pipeline. Suppose Baobab holds service contracts worth 1,200,000 FCFA a month, of which 200,000 falls due for renewal this quarter and one contract of 90,000 is marked at risk. A forecast that assumes every renewal will happen overstates the secure income. Show the amount at risk separately, say who is working on it and by when, and revise the figure when the customer answers, not when the contract lapses. Keeping the two parts apart also shows whether new sales are adding to the business or only replacing what was lost.

## Testing optimism

Optimism helps a seller make the next call and harms a forecast. Two checks are useful. The first looks at the buyer: for each committed deal, state what the buyer has done in the past two weeks. If there is nothing, move it out of commit. The second looks at history: if deals at a given stage have been won one time in four, a seller claiming near certainty for one of them should be able to say what is different about it. Managers set the tone. A seller praised for large forecasts will produce them; one thanked for an early warning that a deal has slipped will give more warnings, while something can still be done.

## Measuring a sales team

No single number describes performance. A small set, read together, does.

| Measure | Question it answers |
|---|---|
| Activity: meetings and contacts | Is enough work happening? |
| Conversion by stage | Where are opportunities lost? |
| Win rate and cycle length | Are we winning, and how quickly? |
| Average sale and discount | Are we protecting value? |
| Retention and complaints | Do customers stay and remain satisfied? |

Activity measures are easy to count and easy to inflate. Fifty meaningless calls look better in a report than ten good ones. Use activity to diagnose, not to reward.

## Quotas and commission

A **quota** states what is expected. It should be reachable by a competent person in the territory given, based on evidence about the market rather than on what the business wishes it could earn. A **commission** plan pays for results, and whatever it pays for will be produced, including things nobody wanted.

| Design choice | Risk | A safer version |
|---|---|---|
| Pay on revenue | Discounts and unprofitable sales | Pay on gross profit |
| Pay at signature | Sales that are never paid | Pay when the customer pays |
| No conditions | Sales that cancel quickly | **Clawback** if cancelled within a period |
| All commission | Desperation and pressure on buyers | A reasonable base salary plus commission |
| Individual targets only | Nobody helps colleagues or existing customers | Some team and retention element |

At Baobab Power, Clarisse might receive a base salary and 4 per cent of the gross profit on payments received, with commission recovered if a customer cancels within six months. On a sale of 15 million FCFA with 4.5 million gross profit, that is 180,000 FCFA, paid as the customer pays.

> [!CASE] Targets that produced false accounts
> In February 2020 the United States Department of Justice announced that Wells Fargo, a large bank, had agreed to pay 3 billion US dollars to resolve criminal and civil investigations into its sales practices between 2002 and 2016. According to the department, pressure to meet unrealistic sales goals led thousands of employees to provide millions of accounts or products to customers under false pretences or without their consent, often by creating false records or misusing customers' identities. The bank also said it had already agreed to pay more than 500 million dollars to customers and investors.
>
> The bank sold mainly to individuals, but the mechanism is general. When the only way to keep a job is to meet a number, some people will meet it by any means, and managers who do not want to know how will not ask. Check how targets are being reached, not only whether they are.

## A commission plan under test

Before adopting a plan, run awkward cases through it. Compare two ways of paying for the clinic sale, whose equipment and installation cost 10,500,000 FCFA: 1.2 per cent of revenue, or 4 per cent of gross profit.

| Case | Gross profit (FCFA) | 1.2% of revenue (FCFA) | 4% of gross profit (FCFA) |
|---|---|---|---|
| Full price of 15,000,000 | 4,500,000 | 180,000 | 180,000 |
| 10 per cent discount | 3,000,000 | 162,000 | 120,000 |

At full price both pay the same. With the discount the firm loses a third of its profit. The seller paid on revenue loses only a tenth of the commission, so discounting is cheap for the seller and dear for the firm. The seller paid on gross profit shares the loss in proportion.

Test other cases in the same way: a customer who cancels after three months, one who pays a year late, an order pulled into this period to reach a quota, two sellers who both claim an account. Write the rule for each before it happens, explain it with an example and keep it stable long enough for people to learn it. A plan rewritten whenever it pays out more than expected teaches sellers not to believe it.

## Honest selling

Every claim a seller makes is one the buyer may rely on. Say what is true, say what is uncertain and correct mistakes, including your own. Do not overstate savings, hide limits, invent urgency or disparage competitors with claims you cannot prove. Consumer and commercial laws in many countries prohibit misleading statements, and contracts may hold the seller to what was promised.

## Bribery, gifts and hospitality

**Bribery** corrupts the decision a buyer's staff owe their organisation or the public. It is an offence in Cameroon, as in almost every country, and laws with long reach can apply far from home. The United Kingdom's Bribery Act 2010 makes it an offence for a commercial organisation to fail to prevent bribery by people acting for it, unless it had adequate procedures in place. Payments to speed routine official actions, sometimes called facilitation payments, are treated as bribes under that law.

Gifts and hospitality are not always bribes, but they can become them. Keep them modest, open and recorded; never offer them during a tender or to someone deciding your bid; and follow the recipient's rules as well as your own. A test that helps: would you be comfortable if the gift, its value and its timing appeared in a newspaper?

> [!CASE] Siemens and the cost of buying business
> In December 2008 Siemens, the German engineering company, and three of its subsidiaries pleaded guilty in a United States court to charges under the Foreign Corrupt Practices Act. The companies agreed to pay criminal fines of 450 million dollars, Siemens agreed to pay a further 350 million dollars to the Securities and Exchange Commission, and it also settled with German authorities, bringing the total to more than 1.6 billion dollars. According to the Department of Justice, payments of more than 800 million dollars intended as bribes were made between 2001 and 2007 to win business in many countries, often through consultants and hidden accounts.
>
> Using an agent or consultant did not protect the company; it was part of how the payments were made. A firm that hires a go-between who promises to "arrange things" should know what will be arranged, and refuse if the answer is unclear.

## Conflicts of interest

A **conflict of interest** arises when a private interest could affect someone's judgement, such as a relative in the buyer's procurement office, a share in a supplier or a gift from a partner. The conflict is not always wrong, but hiding it is. Disclose it, and let the organisations concerned decide how to manage it.

## A code for a small sales team

Rules work when they are short, known and followed by managers too.

1. Never offer or accept anything of value to influence a decision.
2. Record every gift and hospitality with its value and reason.
3. Make no claim you cannot show to be true.
4. Disclose conflicts of interest before they matter.
5. Protect buyers' information and use it only for its purpose.
6. Raise concerns without fear, with a named person to receive them.

A code is tested when following it costs a sale. A manager who praises a seller for refusing a corrupt deal teaches the team more than any document.

## Raising a concern

A code matters only if people can use it. A seller who is asked for a bribe, or told by a manager to record a sale that has not happened, needs somewhere safe to take it.

```diagram
type: flow
title: What happens to a concern
caption: A named route and a promised reply make it more likely that problems surface early.
steps:
  - label: Record
    detail: What was said or asked, with date and witnesses
  - label: Report
    detail: To a named person, or a second one if the first is involved
  - label: Protect
    detail: No penalty for a report made honestly
  - label: Examine
    detail: Someone with no part in it looks at the facts
  - label: Act and reply
    detail: Decide, correct and tell the reporter what was done
```

In a firm of six people the named person may be the founder, with an outside adviser as the second route. The first response teaches everyone what to expect. Thanking the person, asking for the facts and acting within days invites the next report; asking why they did not simply deal with it invites silence. Many countries have laws that protect people who report wrongdoing, with differences in who is covered and how. Check the position where you work, and take advice before disclosing confidential information outside the organisation.

## Exercises

1. Forecast next quarter from a list of at least eight invented deals using two methods, and explain the difference.
2. Design a commission plan for your business and describe the behaviour each element might produce.
3. Write a gifts and hospitality rule with a value limit and an approval step.
4. A distributor offers to "handle" a tender for a success fee. List the questions you would ask and the answers that would make you refuse.
5. Describe how a seller could raise a concern at an organisation you know, and improve the route.

## Summary

Forecasts guide spending, so build them on evidence from buyers, compare methods and measure accuracy without punishing honesty. Judge performance with a few measures read together. Commission produces what it rewards, so pay for profitable sales that are paid and kept. Sell honestly, refuse bribes in every form including through intermediaries, control gifts, disclose conflicts and make a short code real by living it.
