---
title: Payments That Connect
summary: How money crosses between providers and borders, what switches and settlement do, and what happens when cash runs short.
practice: 210
objectives:
  - Explain interoperability and compare the arrangements that achieve it.
  - Calculate net settlement positions and the full cost of sending money abroad.
  - Assess the resilience of a payment system and plan for failures.
terms:
  - term: Interoperability
    definition: The ability of customers of one provider to pay or receive money from customers of another directly.
  - term: Payment switch
    definition: A shared system that routes payment messages between providers and keeps track of what they owe each other.
  - term: Clearing
    definition: The exchange and checking of payment instructions and the calculation of who owes whom.
  - term: Settlement
    definition: The final transfer of money between providers that discharges those obligations, often in central bank money.
  - term: Netting
    definition: Offsetting what providers owe each other so that only the differences are paid.
  - term: Instant payment system
    definition: A system that makes funds available to the recipient within seconds, at any hour.
  - term: Remittance
    definition: Money sent by a person working elsewhere, often abroad, to family or others at home.
sources:
  - afi-ghana
  - gsma-interop
  - nibss-nip
  - iss-cemac
  - beac-papss
  - bceao-pispi
  - siips-2026
  - papss-launch
  - wb-rpw
  - carnegie-naira
  - techcabal-cash
  - court-naira
quiz:
  - q: What does interoperability between two mobile money services allow?
    options:
      - A customer of one to send money directly to a customer of the other.
      - Both services to use the same advertising.
      - Customers to pay no fees anywhere.
      - Either service to stop using agents.
    answer: 0
    why: Interoperability connects the customers of different providers.
  - q: In a day, provider A owes provider B 40 million and B owes A 35 million. After netting, what is paid?
    options:
      - 75 million each way.
      - A pays B 5 million.
      - B pays A 5 million.
      - Nothing, because the amounts cancel completely.
    answer: 1
    why: Only the difference of 5 million, owed by A, has to move.
  - q: What is the difference between clearing and settlement?
    options:
      - Clearing checks and calculates obligations; settlement actually transfers the money that discharges them.
      - They are two names for the same step.
      - Clearing is done by customers and settlement by agents.
      - Settlement comes before the payment is instructed.
    answer: 0
    why: A payment can be confirmed to the customer before the providers have settled between themselves.
  - q: Sending 200 dollars costs a fee of 2 dollars and uses an exchange rate that keeps 1.5 per cent. What is the total cost?
    options:
      - 2 dollars.
      - 3 dollars.
      - 5 dollars.
      - 15 dollars.
    answer: 2
    why: 1.5 per cent of 200 is 3 dollars, added to the fee of 2.
  - q: Why might a large provider resist interoperability?
    options:
      - It reduces the advantage of having the biggest network of users.
      - It makes payments illegal.
      - It requires customers to open bank accounts.
      - It removes the need for any agents.
    answer: 0
    why: When everyone can reach everyone, the biggest network is a weaker reason to choose a provider.
  - q: During Nigeria's cash shortage in early 2023, what happened to the price of getting cash from agents?
    options:
      - It fell sharply.
      - It rose steeply, with reports of charges of a fifth or more of the amount.
      - Agents stopped charging entirely.
      - It was unchanged.
    answer: 1
    why: Scarce cash was rationed by price, despite the central bank's warnings.
  - q: A transfer fails but the sender's account is debited. What should a good system provide?
    options:
      - No record, to avoid confusion.
      - A transaction reference and a timely reversal or trace.
      - A new charge for a second attempt.
      - A request that the sender share their PIN.
    answer: 1
    why: Customers need to identify the payment and get their money back quickly.
---

A restaurant in Douala wants to pay Kolo Fresh. Its mobile money account is with one operator; Ngwe's is with another. If the two services do not connect, the restaurant must withdraw cash and hand it over, or keep a second account just for suppliers on the other network. Each workaround costs time and money. The ability to pay across providers, **interoperability**, often decides whether digital payments remain a set of separate islands or become a general way of settling debts.

## What interoperability covers

Interoperability has several levels, and a market may have one without another. Wallet-to-wallet interoperability lets a user of one mobile money service send to a user of another. Wallet-to-bank links let money move between phones and accounts. Merchant interoperability lets a shop accept a payment from any provider through one code or terminal. Agent interoperability lets any provider's customers use any agent. A claim that a market "is interoperable" should always be followed by the question: between what and what?

The arrangements also differ in how they are built.

| Arrangement | How it works | Strength | Weakness |
|---|---|---|---|
| Bilateral links | Two providers connect directly | Quick to start between willing partners | Links multiply as providers join |
| Aggregator | A private company connects several providers | One integration reaches many | Fees and dependence on an intermediary |
| National switch | A shared system, often backed by the central bank | All participants reach each other under common rules | Needs agreement on governance and price |
| Regional system | A switch across several countries | Cross-border reach | Different currencies and laws |

With three providers, bilateral links need three connections; with ten, forty-five. This is why markets with many participants tend towards a shared switch.

## How a switch works

When a customer sends money across providers, the message travels through a **payment switch**, which checks it, passes it to the recipient's provider and records the obligation.

```diagram
type: sequence
caption: A payment between two providers through a shared switch.
messages:
  - { from: "Payer", to: "Provider A", label: "Pay 20,000 to this number" }
  - { from: "Provider A", to: "Switch", label: "Check the recipient and send the instruction" }
  - { from: "Switch", to: "Provider B", label: "Credit this account" }
  - { from: "Provider B", to: "Payee", label: "You have received 20,000" }
  - { from: "Provider B", to: "Switch", label: "Done" }
  - { from: "Switch", to: "Provider A", label: "Confirmed; record what A owes B" }
```

The customers see money move in seconds. The providers usually settle their debts later, at set times during the day. **Clearing** is the checking and tallying of instructions; **settlement** is the final transfer between providers, often across accounts at the central bank. To reduce the money that must actually move, the debts are **netted**. A day's flows between three providers might look like this:

```python
# What each provider's customers sent to the other providers' customers today.
flows = {
    ("A", "B"): 40_000_000, ("B", "A"): 35_000_000,
    ("A", "C"): 12_000_000, ("C", "A"): 20_000_000,
    ("B", "C"):  9_000_000, ("C", "B"):  6_000_000,
}

net = {"A": 0, "B": 0, "C": 0}
for (payer, payee), amount in flows.items():
    net[payer] -= amount
    net[payee] += amount

for name, position in net.items():
    word = "receives" if position > 0 else "pays"
    print(f"{name} {word} {abs(position):,} F")
print(f"instructed {sum(flows.values()):,} F, "
      f"settled {sum(v for v in net.values() if v > 0):,} F")
```

```text
A receives 3,000,000 F
B receives 2,000,000 F
C pays 5,000,000 F
instructed 122,000,000 F, settled 5,000,000 F
```

Netting greatly reduces the liquidity providers need. It also creates a risk: if C cannot pay at settlement time, A and B have already credited their customers with money they will not receive on schedule. Rules on collateral, limits and the order of settlement exist to contain that risk.

## Where Africa stands

Interoperability has arrived in steps. In Tanzania, mobile operators connected their services to one another from 2014. Ghana's central bank launched mobile money interoperability through the national interbank company GhIPSS in May 2018, so that customers no longer depended on private go-betweens. Nigeria's Instant Payment system, run by the interbank company NIBSS since 2011, moves money between bank accounts in real time and has become one of the busiest in Africa.

The two CFA franc zones have their own arrangements. In Central Africa, the regional operator GIMAC connects cards, accounts and mobile wallets, and mobile interoperability was declared operational in 2020. In West Africa, the central bank BCEAO launched an interoperable instant payment platform, PI-SPI, in September 2025 for the eight countries of its union. The AfricaNenda Foundation's 2026 report counted 39 instant payment systems in operation as of July 2026, serving 43 countries, though connection on paper does not guarantee that every provider offers the service well, or that fees are low.

## Who pays, and why some resist

Connecting providers costs money to build and run, and providers must agree how a fee is shared between the sender's and the receiver's side. If the fee for sending across networks is far higher than within one, users will avoid it, and interoperability will exist without being used. A provider with most of the users has a particular reason for caution: while payments work only inside its network, everyone who wants to reach its customers must join it. Regulators therefore weigh competition and convenience against the incentive of leading firms to invest, and often set standards, deadlines or price rules rather than leaving each provider to decide.

## Who governs a shared system

A switch is infrastructure that competitors must trust. Someone decides who may join, what each participant pays, which technical standard messages follow, how disputes are settled and what happens when a participant cannot settle. Where the central bank owns or runs the system, neutrality is easier to secure but innovation may be slow. Where an industry company runs it, it may move faster but favour its largest shareholders unless the rules prevent it. Non-bank providers, such as mobile money issuers and financial technology firms, are sometimes admitted only through a sponsoring bank, which raises their costs; direct access widens competition but asks more of supervisors.

Price rules matter as much as technology. If the receiving provider is paid a fee by the sending one, that fee, often called an interchange fee, sets a floor under what customers pay. If it is set too high, people keep using cash; too low, and receiving providers have little reason to promote the service. Some systems make transfers between individuals free and earn from businesses and other services instead. No choice is neutral, and each should be judged by who uses the service afterwards.

## Crossing borders

Sending money between African countries, or home from abroad, remains expensive. The World Bank's price database found that sending 200 US dollars to Sub-Saharan Africa cost 8.78 per cent on average in the first quarter of 2025, against a global average of 6.49 per cent and a United Nations target of less than 3 per cent. Part of the cost is visible as a fee; part is hidden in the exchange rate.

```python
amount = 200.0   # US dollars sent; the offers are invented

offers = {
    "bank transfer": (11.00, 0.040),      # fee, share kept in the exchange rate
    "money transfer shop": (6.00, 0.035),
    "mobile app": (2.00, 0.015),
}

for name, (fee, margin) in offers.items():
    hidden = amount * margin
    total = fee + hidden
    print(f"{name:<20} fee {fee:5.2f}  in the rate {hidden:4.2f}  total {total / amount:.1%}")
```

```text
bank transfer        fee 11.00  in the rate 8.00  total 9.5%
money transfer shop  fee  6.00  in the rate 7.00  total 6.5%
mobile app           fee  2.00  in the rate 3.00  total 2.5%
```

An offer that advertises no fee can still be expensive if its rate is poor. Comparing the amount the recipient receives in local currency is the reliable test.

People also use channels that never appear in official statistics: cash carried by travellers and drivers, and trusted traders who pay in one country against money received in another. These can be fast and cheap for those who know them, and they require no documents, but they offer little protection if money disappears and no record for a business that needs one. A formal service competes with them only if it is cheaper or clearly safer, and accessible to people without complete identity papers, within the limits set by rules against money laundering.

Payments between African countries often pass through banks and currencies outside the continent, adding cost and days. The Pan-African Payment and Settlement System, known as PAPSS, launched in Accra in January 2022 by Afreximbank with the AfCFTA Secretariat, lets a payer pay in one African currency and the recipient receive another, settling between participating central banks. Its value depends on how many banks and payment providers actually join and use it; the Central African central bank, BEAC, is among those that have since joined.

## Paying shops and suppliers

A payment to a business differs from a transfer between relatives. The buyer wants to pay quickly and exactly; the seller needs to know at once that the money has arrived, to find it later against a sale, to refund it if goods are returned and to move it to where expenses are paid. A merchant account usually provides a merchant number or code, immediate confirmation to the seller's phone or till, statements and sometimes settlement to a bank account. The seller is often charged a percentage, which may be acceptable for a large sale and a serious share of the margin on a small one.

The first merchants to accept digital payments bear a cost with little benefit if few customers use them, while customers see little reason to pay digitally if few shops accept it. Providers break this circle by waiving fees for a period, recruiting shops where their users already buy and making the code simple to display. Governments can help by accepting digital payments for fees and taxes, and by paying salaries and social support into accounts, which puts money where it can be spent digitally. Each such step also needs a way for people who prefer or need cash to keep paying in cash, or those least able to use the new method are shut out.

## When cash runs short

A payment system is tested when people suddenly depend on it.

> [!CASE] Nigeria's cash shortage, 2023
> In October 2022 the Central Bank of Nigeria announced new 200, 500 and 1,000 naira notes and set a short period to hand in the old ones. New notes did not arrive in sufficient numbers. By early February, banks and cash machines in many places had little to give, queues were long and agents selling cash charged steep premiums, with reports of a fifth of the amount or more. Courts intervened: on 3 March 2023 the Supreme Court ruled that the old notes should remain legal tender until the end of the year, and the central bank complied later that month.
>
> Many people turned to electronic payments. The value of instant transfers in January 2023 was about 46 per cent higher than a year earlier. The systems did not absorb the shift smoothly: transfers failed or stayed pending, refunds were delayed and some customers moved to newer financial technology firms they found more reliable. The episode showed that pushing people from cash without adequate systems harms those with the fewest alternatives, and that trust in digital payments depends on what happens when a payment goes wrong.

## Designing for failure

Networks drop, switches fail and providers have outages. A payment system that customers can rely on needs a unique reference for every transaction, a clear status (completed, failed or pending), automatic reversal of failed debits within a stated time, a way to complain and protection against a second charge if the customer retries. Technically, a system avoids duplicates by treating two instructions with the same reference as one, a property engineers call idempotence.

A business must plan too. Kolo Fresh asks restaurants to include the order number, treats a pending payment as unpaid until its own statement shows it, keeps a record of every reference and has an agreed fallback, such as paying on the next delivery, for days when a network is down. It does not ask a driver to accept a screenshot as proof.

## Choosing how to be paid

A small firm choosing payment methods can weigh the cost per transaction, the share of its customers who already use each method, how quickly the money is available, how easy records are to reconcile and what happens in disputes. Accepting several methods costs more work but loses fewer sales. A merchant code that works across providers, such as the common QR codes that central banks and switches are developing, can reduce that work, provided customers actually use it. Ngwe might begin with the two mobile money services her restaurants already use and a bank account for larger orders, and review the list after three months by looking at which method each paying customer chose and how often a payment had to be chased.

## Exercises

1. Describe the levels of interoperability that exist in your country and one that is missing.
2. Change the flows in the netting example so that one provider settles nothing. What flows would produce this?
3. Compare two real services for sending money abroad by the amount the recipient receives for the same sum sent.
4. Write the steps your business would take if a customer's transfer showed as pending for two hours.
5. A regulator proposes that transfers between providers must cost the same as transfers within one. Who gains and who loses?

## Summary

Interoperability lets customers of different providers pay one another, built through bilateral links, aggregators or shared switches that clear instructions and settle net positions. Africa has many instant payment systems, including PI-SPI in the west and GIMAC in the centre, and PAPSS aims to connect currencies across borders, while sending money home remains costly. Nigeria's 2023 cash shortage showed that resilience, reversals and trust matter as much as speed.
