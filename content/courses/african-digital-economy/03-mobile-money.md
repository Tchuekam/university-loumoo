---
title: Mobile Money
summary: How money held on a phone moves, why agents are its foundation, what protects customers and what the evidence says about its effects.
practice: 240
objectives:
  - Trace the flow of cash and electronic money through a mobile money transaction.
  - Manage an agent's float and cash and explain why liquidity limits service.
  - Weigh the evidence on the benefits and risks of mobile money for households and firms.
terms:
  - term: Mobile money
    definition: A service that stores value on an account linked to a phone number and lets users send, receive and pay with it, usually without a bank account.
  - term: Electronic money
    definition: Value stored electronically that is issued on receipt of funds and accepted as a means of payment by others than the issuer.
  - term: Agent
    definition: A shop or person authorised to turn cash into electronic money and electronic money into cash for customers.
  - term: Float
    definition: The electronic money an agent holds in their account to serve customers who deposit cash.
  - term: Safeguarding account
    definition: A bank account or trust holding customers' funds separately from the provider's own money.
  - term: Digital credit
    definition: A small, short loan offered and repaid through a phone, often scored automatically from account history.
sources:
  - gsma-momo-2026
  - suri-jack
  - bateman-2019
  - cgap-credit
  - cemac-2018
quiz:
  - q: A customer deposits 20,000 francs with an agent. What happens to the agent's balances?
    options:
      - Cash falls and float rises by 20,000.
      - Both rise by 20,000.
      - Cash rises and float falls by 20,000.
      - Neither changes until the end of the month.
    answer: 2
    why: The agent takes notes and sends electronic money from their own account to the customer's.
  - q: Why can an agent be unable to serve a withdrawal even though they hold plenty of float?
    options:
      - Float cannot be used on weekends.
      - The network only allows deposits.
      - Customers must withdraw from banks.
      - A withdrawal requires cash from the drawer, and they may have too little.
    answer: 3
    why: Withdrawals turn electronic money into cash, so the limit is the cash on hand.
  - q: What is the purpose of a safeguarding or trust account?
    options:
      - To earn the agent a commission.
      - To stop customers from using their balance.
      - To keep customers' money apart from the provider's own, so it is not lost if the provider fails.
      - To pay taxes on behalf of users.
    answer: 2
    why: Separation protects customers from the provider's creditors and misuse.
  - q: Suri and Jack's study of M-Pesa measured access to the service mainly by
    options:
      - Each person's own reports of being happy with the service.
      - The price of handsets.
      - The number of bank branches.
      - The number of agents near each household.
    answer: 3
    why: Changes in agent density near households were used to estimate the effect.
  - q: What is the critics' main doubt about that method?
    options:
      - Kenya has no agents.
      - Households cannot be surveyed.
      - Agents may open where households are already becoming better off.
      - The study ignored all households with phones.
    answer: 2
    why: If prosperity attracts agents, the link could run the other way.
  - q: A buyer shows a shopkeeper a text message saying they have paid. What should the shopkeeper do?
    options:
      - Hand over the goods, since the message is proof.
      - Check that the payment appears in the shop's own account or statement.
      - Ask for the buyer's PIN to confirm.
      - Wait a week before checking.
    answer: 1
    why: Confirmation messages can be faked; only the recipient's own record is reliable.
  - q: What did surveys reported by CGAP in 2018 find about digital borrowers in Kenya and Tanzania?
    options:
      - Almost none had ever paid late.
      - About half had repaid a loan late at least once.
      - Loans were offered only to large firms.
      - Borrowers paid no charges.
    answer: 1
    why: Late repayment was common, and many reported not understanding costs or terms.
---

In March 2007 the Kenyan operator Safaricom launched a service that let a person send money to another by entering a few codes on a basic phone. It was called M-Pesa, from *pesa*, the Swahili word for money. A worker in Nairobi could now give cash to a nearby shopkeeper and, within a minute, a relative in a rural village could collect the same amount from another shopkeeper, without either of them holding a bank account. Services of this kind have since spread across much of the continent. The industry body GSMA counted about 2.3 billion registered mobile money accounts worldwide in 2025, more than half of them in Sub-Saharan Africa, and more than two trillion dollars moved through them that year. No other digital service in Africa has changed daily economic life so widely.

## What the service is

A **mobile money** account holds value against a phone number. The value is **electronic money**: it is issued when someone hands cash to the provider or its agent, it can be passed to other account holders, and it can be turned back into cash. The customer does not need a smartphone, a data bundle or a bank account. Most services work through short codes, known as USSD, or through a menu built into the SIM card, and each transaction is authorised with a secret PIN.

This design explains its reach. A bank branch is expensive to build and staff, and many people have incomes too small or irregular to meet the fees and documents a bank asks for. A mobile money account can be opened at a shop with an identity document, and its agents are already where people buy their soap and phone credit.

## How money moves

Two things move in a transaction, and confusing them causes most misunderstanding. Cash moves over the counter between a customer and an agent. Electronic money moves between accounts on the provider's system. The provider's records are the ledger of who owns what.

```diagram
type: sequence
caption: A transfer from a trader in town to a relative in a village.
messages:
  - { from: "Sender", to: "Agent A", label: "Cash" }
  - { from: "Agent A", to: "Sender", label: "Electronic money to the sender's account" }
  - { from: "Sender", to: "Provider", label: "Send to the relative's number, with PIN" }
  - { from: "Provider", to: "Relative", label: "Confirmation message; balance rises" }
  - { from: "Relative", to: "Agent B", label: "Withdraw, sending electronic money to the agent" }
  - { from: "Agent B", to: "Relative", label: "Cash" }
```

No cash travels from town to village. Agent A ends the day with more notes and less electronic money, and Agent B with the reverse. Someone must rebalance them, which is one of the least visible and most important jobs in the system.

## The agent network

Agents are usually existing shops: a kiosk, a pharmacy, a petrol station. Each keeps two stocks, cash in the drawer and **float** on the phone. A deposit uses float and adds cash; a withdrawal uses cash and adds float. When either runs out, the agent has to turn customers away. The program below follows one agent through five requests:

```python
float_balance = 200_000   # electronic money the agent holds
cash = 100_000            # notes in the drawer

requests = [
    ("deposit", 50_000),
    ("withdraw", 120_000),
    ("withdraw", 60_000),
    ("deposit", 180_000),
    ("withdraw", 60_000),
]

for kind, amount in requests:
    if kind == "deposit":
        possible = amount <= float_balance
        if possible:
            float_balance -= amount
            cash += amount
    else:
        possible = amount <= cash
        if possible:
            cash -= amount
            float_balance += amount
    status = "done" if possible else "refused"
    print(f"{kind:<8} {amount:>7,}: {status:<7} float {float_balance:>7,} cash {cash:>7,}")
```

```text
deposit   50,000: done    float 150,000 cash 150,000
withdraw 120,000: done    float 270,000 cash  30,000
withdraw  60,000: refused float 270,000 cash  30,000
deposit  180,000: done    float  90,000 cash 210,000
withdraw  60,000: done    float 150,000 cash 150,000
```

The third customer is turned away although the agent holds 270,000 francs of float, because the drawer is nearly empty. In a village where money mostly arrives from town, agents need cash far more often than float; in a town where workers send money home, the reverse. Providers rely on larger intermediaries, often called super-agents or aggregators, and on banks to move cash and float to where they are needed. Where rebalancing is slow or costly, service fails at exactly the moment a family needs its money. An agent also faces theft, errors and fraud, and earns a small commission on each transaction, which must cover the risk and the working capital tied up in cash and float.

## What it costs and who earns

Providers usually charge the sender a fee that rises in bands with the amount, and often charge for withdrawing. Deposits are commonly free. The tariff below is invented, but its shape is typical:

```python
def fee(amount):
    """An illustrative tariff: one flat fee for each band."""
    bands = [(2_000, 50), (10_000, 150), (50_000, 500), (500_000, 1_500)]
    for upper, charge in bands:
        if amount <= upper:
            return charge
    raise ValueError("above the largest transfer allowed")

for amount in (1_000, 9_000, 45_000, 200_000):
    print(f"{amount:>7,} F costs {fee(amount):>5,} F ({fee(amount) / amount:.1%})")
```

```text
  1,000 F costs    50 F (5.0%)
  9,000 F costs   150 F (1.7%)
 45,000 F costs   500 F (1.1%)
200,000 F costs 1,500 F (0.8%)
```

Flat fees by band weigh most on the smallest transfers, which tend to be made by the poorest users. Revenue is shared between the provider, the agents and sometimes a partner bank. Providers also gain indirectly: users of mobile money are less likely to switch operators, and they buy phone credit from their balance. Competition and regulation both affect the fee a customer finally pays, a subject taken up in the next chapter.

## Protecting customers' money

A provider holds money that belongs to millions of people, so regulators require safeguards. Customers' funds are normally held in bank accounts set aside for them, a **safeguarding account** or trust, matched to the electronic money in circulation, so that they are not the provider's to spend and are protected if it fails. Regulators also set limits on balances and transactions, require identity checks to deter crime and demand records of complaints and outages.

Countries differ in who may issue electronic money. In Kenya a mobile operator led the development, working with banks that held customers' funds. In the six countries of the CEMAC monetary union, including Cameroon, the payment services regulation of December 2018 requires providers to be licensed. Electronic money there has typically been issued by banks working with mobile operators, and the framework also provides for non-bank electronic money institutions.

| Model | Who issues the money | Strength | Risk to watch |
|---|---|---|---|
| Operator-led | A mobile operator or its subsidiary, funds held at banks | Reach and marketing through the phone network | Market dominance and gaps between telecom and banking supervision |
| Bank-led | A bank, with operators carrying the service | Banking supervision applies directly | Slower growth if banks see little profit in small users |
| Independent institution | A licensed e-money firm | Competition and innovation | Must build agents and trust from nothing |

## Beyond sending money

Once people hold balances, other services follow: paying shops and bills, receiving salaries and government or aid payments, saving small sums, insurance and **digital credit**. In Kenya, savings and loan products such as M-Shwari and overdrafts such as Fuliza are offered through the phone, using a person's transaction history to decide how much to lend. A loan can arrive in seconds, which is valuable for an emergency and risky for someone who does not grasp the cost. Surveys reported by the research body CGAP in 2018 found that about half of digital borrowers in Kenya and Tanzania had repaid a loan late at some point, and that 31 per cent in Tanzania and 12 per cent in Kenya had defaulted; many did not understand the terms. Clear prices, limits on repeated borrowing and fair treatment of those who fall behind are as important as the technology.

## Why it spread in some places faster than others

Kenya's service grew within a few years to reach most adults, while similar launches elsewhere stalled for years. No single cause explains this, but several conditions recur.

First, there was a strong need that the service met plainly. Many Kenyans worked in towns and sent money to relatives in the countryside, often by handing cash to bus drivers or travelling themselves. Safaricom's early message, "send money home", named that need. Second, the operator already served a large share of mobile users, so most senders and receivers were on the same network and could reach each other at once. Third, it built a wide agent network early and paid agents enough to stock cash and float. Fourth, the central bank allowed the service to start under close watch before a specific law existed, and wrote formal rules later. A stricter requirement that only banks could offer it might have slowed or stopped the launch.

Elsewhere some of these conditions were missing. Where rules reserved the service to banks, banks often had little reason to invest in serving customers who kept small balances. Where several operators each had part of the market and could not send money to one another, the value of joining any one of them was lower. Where agents were scarce or often short of cash, users learned not to rely on them. Ethiopia, which opened its market only in 2021, shows how quickly a late start can grow once rules and investment change, though growth in accounts is not the same as regular use.

These lessons matter beyond payments. A digital service that depends on both sides of an exchange joining, buyers and sellers or senders and receivers, needs a reason for the first users to join before the network is large, and needs a physical arrangement, here the agents, for the parts of life that are not yet digital.

## Activity, not accounts

Registered accounts make impressive totals, but many are opened and never used, and one person may hold several. The GSMA's 30-day activity rate, the share of registered accounts used in the previous month, was about 26 per cent worldwide in 2025. A provider, a government or a firm planning to rely on mobile money should ask how many people in its target group used it recently and for what: receiving only, sending, paying merchants or saving. A household that receives a transfer once a month and withdraws all of it at once is a different customer from a trader who keeps a balance and pays suppliers from it, and a service designed for the second will not serve the first.

## Does it reduce poverty?

The best-known answer comes from a study that is also much debated.

> [!CASE] M-Pesa and poverty in Kenya
> In December 2016 the economists Tavneet Suri and William Jack published a study in *Science* that followed households in Kenya from 2008 to 2014. Instead of comparing users with non-users, who differ in many ways, they used changes in the number of M-Pesa agents within a kilometre of each household as a measure of access. They estimated that the spread of mobile money had raised consumption enough to lift about 194,000 households, around 2 per cent of the total, out of extreme poverty, that effects were larger for households headed by women and that about 185,000 women had moved from farming into business.
>
> Critics, notably Milford Bateman, Maren Duvendack and Nicholas Loubere in a 2019 article, argued that the conclusions went further than the evidence: that agents may open where households are already becoming better off, so that the link runs partly the other way, and that the study gave little weight to costs such as debt from digital lending or to where the service's profits go. The study remains influential. The disagreement is a useful lesson in reading impact claims: ask how access was measured, what else changed at the same time and what was left out.

Evidence from other studies points to specific benefits that are easier to show: families can receive help quickly after a shock such as illness or drought, travel costs and the risk of carrying cash fall, and small firms can collect payments at a distance. Claims that the service by itself ends poverty deserve caution.

## Risks

Fraud often works through persuasion rather than technology. A caller posing as the operator asks for a PIN to "unblock" an account; a forged message claims money was sent by mistake and asks for it back; a criminal obtains a replacement SIM for a victim's number and takes over the account. A provider can reduce these with checks on SIM replacement, clear warnings and quick reversal procedures; users can protect themselves by never sharing a PIN and by checking balances rather than trusting messages. Outages matter too: when a dominant service fails, trade can stop. And people without a phone, an identity document or confidence with menus are left to rely on others, which creates its own risks of loss.

## Payments in a small business

For Kolo Fresh, mobile money lets restaurants pay without cash changing hands and lets farmers be paid the day their produce leaves. It also creates work: each payment must be matched to an order. A reference in the payment message makes this possible, and a short program can do the matching from the day's records:

```python
orders = {"KF-101": 18_000, "KF-102": 7_500, "KF-103": 12_000, "KF-104": 9_000}
payments = [("KF-101", 18_000), ("KF-103", 10_000), ("KF-102", 7_500), ("KF-999", 5_000)]

received = {}
for ref, amount in payments:
    received[ref] = received.get(ref, 0) + amount

for ref, due in orders.items():
    paid = received.pop(ref, 0)
    if paid == due:
        state = "paid"
    elif paid == 0:
        state = "unpaid"
    else:
        state = f"short by {due - paid:,} F"
    print(ref, state)
print("payments with no matching order:", list(received))
```

```text
KF-101 paid
KF-102 paid
KF-103 short by 2,000 F
KF-104 unpaid
payments with no matching order: ['KF-999']
```

The unmatched payment may be a mistyped reference or a stranger's error; either way it should be investigated, not quietly kept. Ngwe also separates the business's account from her personal one, keeps a daily statement and trusts only what appears in her own account.

## Exercises

1. Draw the flow of cash and electronic money when a farmer sells produce to a trader who pays by mobile money, and the farmer withdraws the cash.
2. An agent starts with 50,000 francs of cash and 300,000 of float and expects mostly withdrawals. What should they change before opening, and why?
3. Find the tariff of a mobile money service in your country. For which amounts is the fee the largest share of the transfer?
4. Write three questions you would ask before believing a claim that a mobile service raised household incomes.
5. A customer says they paid, but the money is not in your account. Describe what you would check and say.

## Summary

Mobile money stores value against a phone number and moves it without cash travelling; agents exchange cash and electronic money and must manage both stocks. Customers' funds are protected through licensing and safeguarding accounts, with different models for who issues the money. Savings and credit built on payments bring benefits and risks, including debt and fraud. The M-Pesa poverty study shows both the promise of the service and the care needed to prove its effects.
