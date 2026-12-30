---
title: Digital Identity and Public Infrastructure
summary: How people prove who they are online, what shared digital systems can offer, who gets excluded and how rights are protected.
practice: 210
objectives:
  - Distinguish identification, authentication and authorisation in digital services.
  - Estimate how error rates affect an identity system used by millions of people.
  - Evaluate an identity or data project against principles of inclusion, privacy and oversight.
terms:
  - term: Foundational identity
    definition: A general-purpose identity, such as a national ID, that many services can rely on.
  - term: Authentication
    definition: Checking that a person is who they claim to be, for example by a PIN, a card or a fingerprint.
  - term: Deduplication
    definition: Checking that a person does not already appear in a register before adding them.
  - term: Biometrics
    definition: Physical characteristics, such as fingerprints or face images, used to recognise a person.
  - term: Digital public infrastructure
    definition: Shared digital systems, often for identity, payments and data exchange, on which many public and private services can be built.
  - term: Data protection impact assessment
    definition: A structured review, before a project starts, of its risks to people's personal data and how they will be reduced.
sources:
  - id4d-2025
  - g20-dpi
  - nin-sim
  - mosip
  - kenya-2020
  - kenya-2021
  - cameroon-2024
quiz:
  - q: A service checks a fingerprint to confirm that the person at the counter is the account holder. What is this?
    options:
      - Identification.
      - Authentication.
      - Deduplication.
      - Netting.
    answer: 1
    why: It confirms a claimed identity.
  - q: Why does deduplication become harder as a register grows?
    options:
      - Each new person must be compared with more records, so chance false matches add up.
      - Fingerprints change every week.
      - Computers cannot store millions of records.
      - Large registers contain no errors.
    answer: 0
    why: The expected number of false matches grows with the size of the register.
  - q: Why can biometric checks exclude some people disproportionately?
    options:
      - Fingerprints of manual workers or older people may be worn and fail repeatedly.
      - Only city dwellers have fingers.
      - Biometrics are never used in rural areas.
      - They require a bank account.
    answer: 0
    why: Failure is concentrated on particular people rather than spread evenly.
  - q: What did Kenya's High Court decide in October 2021 about Huduma cards?
    options:
      - They must be rolled out immediately.
      - Rolling them out without a data protection impact assessment was unlawful.
      - Identity cards are banned.
      - DNA must be collected from all applicants.
    answer: 1
    why: The court applied the Data Protection Act and required an assessment first.
  - q: Which practice follows the principle of data minimisation?
    options:
      - Collecting every document a customer owns, in case it is useful.
      - Collecting only what a service needs for its purpose and deleting it when no longer needed.
      - Sharing data with any business that asks.
      - Keeping records forever.
    answer: 1
    why: Less data held means less harm if it is lost or misused.
  - q: A country's registration of SIM cards requires a national ID number. What risk follows for people without one?
    options:
      - They pay less for calls.
      - They may lose their phone line and services linked to it.
      - Nothing changes for them.
      - Their phones gain extra features.
    answer: 1
    why: Linking services to identity can cut off people who cannot obtain it.
  - q: Which is a benefit of building shared systems for identity and payments?
    options:
      - Firms can reuse them instead of each building its own, lowering costs.
      - They remove any need for laws.
      - They guarantee no fraud.
      - They make personal data public.
    answer: 0
    why: Shared infrastructure can reduce cost and widen access, if well governed.
---

Before a bank opens an account, a clinic retrieves a patient's history or a government pays a pension, someone has to answer one question: who is this? Where people hold documents, the answer is routine. Where many do not, it decides who can use services at all. The World Bank's ID4D programme estimated in 2025 that around 800 million people worldwide lacked official proof of identity, more than 400 million of them in Sub-Saharan Africa, and many of them children. Digital identity systems promise to close this gap and to let people prove who they are from a phone. They also concentrate information and power, so their design deserves close attention.

## Identification, authentication, authorisation

Three steps are easy to confuse. **Identification** establishes which person a record refers to, usually once, when they are enrolled. **Authentication** checks, each time they return, that the person presenting is the same one, with something they know (a PIN), something they have (a card or phone) or something they are (a fingerprint or face). **Authorisation** decides what that person may do, such as withdraw money or view a file. A system can authenticate someone correctly and still authorise the wrong thing, or refuse service to a person it has identified perfectly well.

A **foundational identity** is a general one, such as a national ID number, that many services rely on. A functional identity serves one purpose, such as a voter card or a health insurance number. A foundational system is convenient and powerful; its failure affects everything that depends on it.

## People without documents

A system that asks for a birth certificate to issue an identity card cannot serve those who never had one. Births go unregistered where offices are far away, fees are charged or parents do not see the benefit, and the gap then passes from one generation to the next. Enrolment programmes therefore allow other evidence: an introducer who is already registered, a village head's attestation, school or health records. Each route makes inclusion easier and fraud somewhat easier too, so the rules need to say who may vouch, how often and with what penalty for false statements.

Refugees, people displaced by conflict, nomadic communities and minorities whose nationality is questioned face particular risks. A register built to prove citizenship can become a tool for excluding people from it. Separating identity (who a person is) from legal status (what rights they hold) is one safeguard: a system can record that someone exists, and can be served and held to account, without deciding every question of nationality at the same moment.

## Building a register

To enrol, a person usually presents documents or witnesses and gives biographic details, often with fingerprints, iris or face images. Before adding them, the system performs **deduplication**: it checks that they are not already recorded. Each new applicant is compared with everyone enrolled, so even a tiny chance of a false match per comparison adds up:

```python
false_match_rate = 1e-9      # chance one comparison wrongly matches (illustrative)
enrolled = 30_000_000
new_applicants = 1_000_000

per_applicant = false_match_rate * enrolled
print(f"expected false matches for each new applicant: {per_applicant:.2f}")
print(f"cases to review among {new_applicants:,} applicants: {per_applicant * new_applicants:,.0f}")
```

```text
expected false matches for each new applicant: 0.03
cases to review among 1,000,000 applicants: 30,000
```

Thirty thousand people would be held up until a person examines their records. The office doing that work must exist, be reachable and act quickly, or applicants wait without documents for months.

## When the check fails

Authentication fails too. Fingerprints wear with manual work and age, cameras struggle with poor light, and devices lose connection. A small failure rate becomes a large number of people when checks are frequent:

```python
failure_rate = 0.03          # a check fails (illustrative)
checks_per_year = 12
people = 200_000

at_least_once = 1 - (1 - failure_rate) ** checks_per_year
print(f"share turned away at least once in a year: {at_least_once:.0%}")
print(f"people affected: {people * at_least_once:,.0f}")
```

```text
share turned away at least once in a year: 31%
people affected: 61,232
```

The calculation assumes failures strike at random. In reality they cluster on the same people, who are refused again and again, often the older, poorer and more rural. Every system that makes a check a condition of service needs a fallback that does not punish them: another method, a trusted witness, a manual override with records, and a way to appeal.

## Shared digital infrastructure

Many governments now treat identity, payments and the exchange of data between agencies as **digital public infrastructure**: shared systems, ideally built on open standards, that others can build on, much as roads serve both buses and delivery vans. The G20 adopted a description of this kind in 2023, stressing that such systems should be secure, interoperable and governed by law.

```diagram
type: layers
caption: Shared layers that services can reuse, each with its own rules and safeguards.
layers:
  - { label: "Services", detail: "What people use", items: ["Social payments", "Health records", "Bank accounts", "Business registration"] }
  - { label: "Data exchange", detail: "Agencies and firms share information with consent and logging" }
  - { label: "Payments", detail: "Instant, interoperable transfers" }
  - { label: "Identity", detail: "Proof of who a person is" }
  - { label: "Law and oversight", detail: "Rights, data protection, redress" }
```

Reuse can lower costs sharply. A lender that can verify a customer's identity in seconds spends less opening accounts and can serve smaller customers. A government that pays benefits into accounts linked to verified identities can reduce duplicate or invented recipients. But the gain depends on the lower layers being accurate and on the law layer being real.

## Proportionate identity checks

Banks and payment providers must identify customers to deter money laundering and fraud, a duty often called **know your customer**. A single strict rule shuts out people with little paperwork, so many regulators allow a risk-based approach with tiers: less evidence for small accounts with tight limits, more for larger ones. An illustrative scheme looks like this:

| Tier | Evidence asked | Limits |
|---|---|---|
| Basic | Name and phone number, checked against the SIM registration | Small balance and transfers |
| Standard | A national ID or equivalent | Higher limits |
| Enhanced | ID, proof of address and source of income | Large balances and business use |

The numbers differ by country and change with policy, but the principle is that the demand should match the risk. A farmer receiving a few thousand francs for vegetables does not present the same danger as a company moving millions across borders.

## Data exchange between agencies

Much of the promise of shared infrastructure lies in exchange rather than in the register itself. A new business might give its identity number once, and the tax office, the social security fund and the commercial register could receive what they need without asking for copies of the same documents. Done well, the person can see who asked for what, consent is recorded where the law requires it and every access is logged. Done badly, separate files are merged into a single profile that follows a person everywhere. The difference lies in rules about purpose, access and logging far more than in the technology.

## Linking identity to other services

Once a national ID exists, governments often require it elsewhere. Nigeria's requirement that every SIM card be linked to a National Identification Number, introduced in December 2020, was intended to help security services trace users. After repeated extensions, operators barred millions of unlinked lines, with a final deadline set for September 2024. Some subscribers reported being cut off despite having registered, because details did not match. For many, a phone number is their wallet and their means of work, so a rule about identity became a rule about livelihoods.

## The phone number as a de facto identity

In many places the number a person has used for years does more identifying than any card. Friends, customers and lenders know them by it, and their transaction history is attached to it. That is convenient, and fragile. Numbers can be lost with a lapsed SIM, reassigned to someone else after long disuse or taken over by a fraudster who persuades an operator to issue a replacement. A service that treats possession of a number as proof of identity inherits all of these weaknesses. Better designs combine the number with something only the person knows or is, re-check identity when a SIM has recently been replaced and give a way to recover an account that does not depend solely on the number that has just been lost.

## Vendors and open platforms

A country can buy an identity system from a vendor, build its own or adapt an open-source platform. MOSIP, an open-source identity platform developed in India, is in use or being introduced in several African countries, including Ethiopia and Togo. Open software can reduce dependence on a single supplier, but it does not remove the need for skilled people to run it, funds to maintain it, and contracts that say who holds the data and how the system can be changed later.

## Rights and safeguards

A register that holds everyone is valuable to criminals and tempting to misuse. Good practice asks several questions before building and continues to ask them afterwards.

| Principle | Question to ask |
|---|---|
| Purpose limitation | For what is data collected, and can it be used for anything else? |
| Data minimisation | Is every field needed? |
| Consent and lawful basis | On what legal ground is it processed, and can people refuse without losing essential services? |
| Security | Who can access it, is access logged and how is a breach reported? |
| Inclusion | What happens to people without documents or whose checks fail? |
| Oversight and redress | Who can inspect the system, and how can a person correct an error or complain? |

Cameroon adopted a law on the protection of personal data in December 2024, establishing a data protection authority and giving organisations a transition period to comply. Its effect, like that of any such law, depends on the authority being set up and able to act.

> [!CASE] Kenya's courts and Huduma Namba
> In 2019 Kenya began mass registration for a National Integrated Identity Management System, known by its number, Huduma Namba. Civil society groups challenged it. In January 2020 the High Court allowed the programme to continue but declared that collecting DNA and GPS coordinates was intrusive and unauthorised, and held that it could not proceed without an adequate legal framework for data protection and safeguards against exclusion.
>
> Kenya had passed a Data Protection Act in 2019. In October 2021 the High Court ruled, in a case brought by the Katiba Institute, that rolling out Huduma cards without first carrying out a **data protection impact assessment** was unlawful, applying the Act to the processing of data already collected. The lesson is not that digital identity is impossible, but that legal safeguards, assessment of risks and public trust are part of the system, and that doing them after collecting data is far harder than before.

## Earning trust

Trust is slow to build and quick to lose. A system earns it when the public knows why it exists, can comment before it is built and can see how it is used; when a mistake can be corrected without a journey to the capital; and when officials who misuse data face consequences. It loses it through leaks, through uses that were never announced (sometimes called function creep) and through failures that leave people without services while no one answers. Public consultation may seem to slow a project, but Kenya's experience shows that skipping it can stop one altogether. Good practice includes publishing the law before collecting data, testing enrolment with the groups most likely to be left out, reporting error rates and complaints, and setting a date on which the whole programme will be reviewed by people who did not build it.

## Identity for a small business

Kolo Fresh needs to know its customers and farmers well enough to pay the right person and settle disputes, not to build a file on everyone. It might record a name, phone number, delivery location and, for farmers it pays regularly, the name registered on their mobile money account, which the service shows before a transfer is confirmed. It should not copy identity cards it does not need. It keeps the list secure, shares it with no one without a reason and a permission, and deletes details of customers who ask and no longer trade. If a regulator requires identity checks for a payment or lending service, those rules apply in addition.

## Exercises

1. For three services you use, say how you are identified once and authenticated each time.
2. With the deduplication figures, find how many cases would need review if the register had 100 million people.
3. Design a fallback for a pensioner whose fingerprints repeatedly fail, and say how fraud would still be limited.
4. Apply the table of principles to a school that wants to use face recognition for attendance.
5. List the data Kolo Fresh would hold about a farmer, and justify each item.
6. A lender treats a phone number as proof of identity. Describe two ways this could harm the owner and one change that would reduce each.

## Summary

Digital identity identifies people once and authenticates them repeatedly; deduplication and biometric checks have error rates that matter at national scale, and failures often fall on the same people. Shared systems for identity, payments and data exchange can widen access and cut costs if law and oversight hold. Kenya's courts showed that safeguards must come before collection, and Nigeria's SIM linkage showed how identity rules reach into livelihoods.
