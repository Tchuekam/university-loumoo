---
title: Managing Security Risk
summary: Listing what matters, judging what could go wrong, deciding what to do about it and using recognised frameworks without drowning in them.
practice: 120
objectives:
  - Build an inventory of assets and classify information by sensitivity.
  - Estimate risk qualitatively and, where data allows, as an annual expected loss.
  - Choose between reducing, transferring, avoiding and accepting a risk.
  - Use the NIST Cybersecurity Framework and the CIS Controls to check coverage.
terms:
  - term: Asset inventory
    definition: A maintained list of the devices, software, accounts, data and services an organisation relies on, each with an owner.
  - term: Data classification
    definition: Grouping information by how harmful its disclosure, change or loss would be, so it can be handled accordingly.
  - term: Threat modelling
    definition: Examining a system systematically to find what could go wrong and what to do about it.
  - term: Annualised loss expectancy
    definition: The expected yearly cost of a risk, the loss from one event multiplied by the expected number of events a year.
  - term: Residual risk
    definition: The risk that remains after controls are applied.
  - term: Risk register
    definition: A record of identified risks with their assessment, owner, treatment and status.
  - term: Third-party risk
    definition: Risk that arrives through suppliers, contractors and services that connect to your systems or hold your data.
  - term: Cyber hygiene
    definition: The basic, routine practices, such as updating and backing up, that prevent most common harm.
sources:
  - nist-csf
  - cis-controls
  - senate-target
quiz:
  - q: An event would cost 5,000 each time and is expected once every four years. What is the annualised loss expectancy?
    options:
      - "20,000"
      - "1,250"
      - "5,000"
      - "4,000"
    answer: 1
    why: An expected frequency of 0.25 a year multiplied by 5,000 gives 1,250.
  - q: Buying cyber insurance is mainly an example of which treatment?
    options:
      - Avoiding the risk
      - Accepting the risk
      - Transferring part of the financial impact
      - Eliminating the threat
    answer: 2
    why: The insurer bears part of the cost, but the event can still happen.
  - q: A centre stops collecting students' national identity numbers because it never needs them. Which treatment is this?
    options:
      - Avoidance
      - Transfer
      - Acceptance
      - Detection
    answer: 0
    why: Removing the activity removes the risk of losing data that is no longer held.
  - q: Which function of NIST CSF 2.0 covers roles, policy and risk appetite?
    options:
      - Protect
      - Recover
      - Respond
      - Govern
    answer: 3
    why: Govern, added in version 2.0, concerns strategy, expectations and oversight.
  - q: Why does a contractor's account deserve particular attention?
    options:
      - Contractors are usually dishonest
      - It can be a route from a less protected organisation into yours
      - Contractors cannot use multi-factor sign-in
      - It does not appear in any system
    answer: 1
    why: Your security is affected by how others protect the access you give them.
  - q: Two risks have the same annualised loss, but one could close the business in a single event. What is sensible?
    options:
      - Treat them identically because the numbers match
      - Ignore both
      - Give extra weight to the one that could be catastrophic
      - Always treat the more frequent one first
    answer: 2
    why: Averages hide the difference between a survivable loss and an unsurvivable one.
---

"We should improve our security" is an intention, not a plan. A plan says which harms matter most, what will be done about each, who will do it and how anyone will know it worked. Risk management is the discipline that turns worry into such a plan. It is not reserved for large companies with departments for it; a tutoring centre can do useful risk management on a single sheet of paper, provided it is honest and revisited.

## Start with what you have

It is impossible to protect what you do not know you have. The first step is an **asset inventory**: the devices, the software on them, the online accounts, the data held and the services relied on, each with a named owner. For Meridian the list is short enough to fit on a page, yet writing it usually turns up surprises: an old tablet still signed in to the booking system, a free file-sharing account that a former tutor set up, a website contact form that emails every message to a personal address.

Data deserves its own classification. A small organisation needs only a few levels.

| Class | Meaning | Meridian examples | Handling |
|---|---|---|---|
| Public | Meant to be read by anyone | Course list, opening hours | Protect against unwanted changes |
| Internal | For staff; disclosure would be awkward | Timetables, meeting notes | Staff accounts only |
| Confidential | Disclosure would harm people or the centre | Contacts, marks, payments | Need-to-know access, encryption, careful sharing |
| Restricted | Disclosure or loss would be severe or unlawful | Health notes about students, password data | Very few people, extra protection, logged access |

Classification makes later decisions easy. If parents' phone numbers are confidential, then a spreadsheet of them does not belong on a shared desktop, in an open group chat or on a memory stick in a pocket.

## Find what could go wrong

**Threat modelling** is the habit of looking at a system and asking, systematically, what could go wrong. Four questions, popularised by the threat modelling community, structure the work: What are we working on? What can go wrong? What are we going to do about it? Did we do a good job?

For the second question, a checklist helps the mind avoid its favourite worries. A widely used one, developed at Microsoft, is **STRIDE**:

| Letter | Threat | Property attacked | Booking system example |
|---|---|---|---|
| S | Spoofing identity | Authenticity | Someone signs in with a stolen password |
| T | Tampering | Integrity | A booking or fee is altered in transit or storage |
| R | Repudiation | Accountability | A refund is issued and nobody can tell who did it |
| I | Information disclosure | Confidentiality | One family can view another's records |
| D | Denial of service | Availability | The site is flooded or crashes during registration |
| E | Elevation of privilege | Authorisation | A parent account gains staff abilities |

Walking each part of a system through the six letters produces a list of concrete problems to assess, not a vague sense of danger.

## Judge likelihood and impact

With a list in hand, decide which risks deserve attention first. The simplest method rates **likelihood** and **impact** on a few levels and looks at both together.

```diagram
type: matrix
title: Where to act first
caption: A two-by-two view of likelihood and impact. Larger organisations often use five levels for each.
x: Impact
y: Likelihood
columns: ["Low impact", "High impact"]
rows: ["Likely", "Unlikely"]
cells:
  - label: Manage routinely
    detail: Spam, lost chargers, minor mistakes
  - label: Act now
    detail: Phishing leading to stolen payments, ransomware
  - label: Accept and watch
    detail: A defaced news page
  - label: Plan for it
    detail: Fire or flood in the office
```

The ratings are judgements, so record the reasons. "High impact, because a redirected term's fees would be more than a month's salaries" can be challenged and improved; a bare "high" cannot.

Where there is evidence, a rough quantity can sharpen the comparison. The **annualised loss expectancy** multiplies the loss from a single event by the expected number of events each year:

$$\begin{gathered}\text{ALE} = \text{loss per event} \\ {} \times \text{events per year}\end{gathered}$$

Suppose a fraudster who tricks the bursar could divert about $8,000 of fees, and Meridian judges that without further measures this might succeed once in five years, a rate of 0.2. The expected loss is $1,600 a year. A rule that any change to payment details must be confirmed by phoning a number already on file costs almost nothing but a few minutes, and might reduce the rate to 0.02, an expected $160. The control is clearly worth it.

Such figures are estimates and should not be trusted to the last dollar. They also average away the difference between frequent small losses and rare disasters. A risk that could end the organisation deserves more weight than its average suggests, because there is no second year in which the average works out.

## Decide what to do

For each significant risk there are four honest answers. **Reduce** it with controls that lower its likelihood or impact. **Transfer** part of its cost, typically with insurance, while remembering that reputations cannot be insured back. **Avoid** it by not doing the risky thing: data you never collect cannot leak. **Accept** it, knowingly and in writing, when reducing it would cost more than it is worth. What is not acceptable is the fifth, unspoken answer: ignoring it while nobody has decided anything.

The risk that remains after treatment is the **residual risk**, and someone with authority should own it. A **risk register** keeps the decisions visible.

| Risk | Rating | Treatment | Owner | Review |
|---|---|---|---|---|
| Stolen password opens the fee system | High | Multi-factor sign-in, individual accounts | Director | Quarterly |
| Fraudulent payment-change request | High | Call-back rule, two approvers | Bursar | Quarterly |
| Ransomware on the front-desk PC | High | Updates, backups kept offline, no admin use | Office lead | Monthly |
| Laptop lost on public transport | Medium | Disk encryption, screen lock, remote wipe | Each tutor | Yearly |

## A worked assessment: the front-desk computer

Working through one asset shows how the steps fit together. The front-desk computer holds a spreadsheet of contacts and fees, is used by three people under one login, runs an operating system that has not been updated in months and is connected to the same Wi-Fi as the students' phones.

The **asset** is partly the machine but mostly the data on it, classed as confidential. Plausible **threats** are a student or visitor browsing the screen, a criminal reaching it over the shared network, a malicious email attachment opened on it and simple theft. The **vulnerabilities** are the shared login, which means nobody can tell who did what; the missing updates; the shared network; and a screen that stays unlocked when the desk is empty.

| Threat | Vulnerability | Likelihood | Impact | Response |
|---|---|---|---|---|
| Malicious attachment | Old software, administrator login | Likely | High | Update, separate accounts, no daily administrator use |
| Attack over Wi-Fi | Office and students share a network | Possible | High | Separate guest network |
| Onlooker | Unlocked screen facing the queue | Likely | Medium | Screen lock after a few minutes, turn the screen |
| Theft of the machine | Disk not encrypted | Possible | High | Enable disk encryption, lock the office |

None of the responses requires new purchases. After they are made, the residual risk is lower but not zero: a convincing enough message might still persuade someone to type a password into a fake page. That risk belongs to Chapter 6 and Chapter 10, and writing it down ensures it is not forgotten.

## Measure whether controls work

A control that is installed but not working gives false comfort. A few simple measures, checked on a schedule, show whether decisions are still true.

| Question | Measure | How often |
|---|---|---|
| Are accounts protected? | Share of staff accounts with a second sign-in factor | Monthly |
| Are machines current? | Devices missing updates more than two weeks old | Monthly |
| Could we recover? | A file restored from backup and opened successfully | Quarterly |
| Do people speak up? | Suspicious messages reported, not just clicked | Quarterly |
| Has access been removed? | Accounts of people who have left that still work | Each departure |

Choose measures that lead to action. A figure that nobody would respond to, however it moved, is not worth collecting. The goal is to catch the quiet failures, such as a backup job that stopped months ago, before an incident does.

## Frameworks: checklists with a purpose

Nobody needs to invent a security programme from nothing. The US National Institute of Standards and Technology publishes the **Cybersecurity Framework**, whose version 2.0 of 2024 is aimed at organisations of every size. It arranges outcomes under six functions.

```diagram
type: cycle
title: The six functions of CSF 2.0
caption: Govern sets direction for the other five, and all six continue all the time.
steps:
  - label: Govern
    detail: Set expectations and oversight
  - label: Identify
    detail: Know assets and risks
  - label: Protect
    detail: Put safeguards in place
  - label: Detect
    detail: Notice trouble
  - label: Respond
    detail: Contain and handle it
  - label: Recover
    detail: Restore what was lost
```

The framework describes outcomes rather than products, so it is useful for finding gaps. Many small organisations discover that they have something under Protect and nothing under Detect or Recover.

For a concrete starting list, the **CIS Critical Security Controls**, maintained by the non-profit Center for Internet Security, set out eighteen areas of practice. Their first implementation group is described as essential cyber hygiene: a baseline every organisation should meet, beginning with inventories of devices and software, secure configuration, account management, updates, data recovery and staff awareness. A small organisation that does these things well is ahead of many much larger ones.

## Risk that arrives through others

Your security depends partly on people you do not employ. The website host, the accountant with a login to the fee system, the company that repairs the router and the free app a tutor uses to share worksheets can all become routes in. Managing this **third-party risk** does not require auditing everyone. It requires knowing who has access, giving them their own accounts with only what they need, requiring multi-factor sign-in, removing access when the work ends and asking, before trusting a service with confidential data, how it protects it and what it will tell you if something goes wrong.

> [!CASE] Target, 2013
> In the weeks before Christmas 2013, intruders took about 40 million payment card records from the US retailer Target, along with personal information about some 70 million customers. A staff report of the US Senate Commerce Committee, applying the kill-chain model to published accounts of the breach, described how the attackers first obtained credentials belonging to a heating and ventilation contractor that had access to Target's network, then moved from that entry point to the systems that processed card payments. The report identified apparent missed chances: the retailer rarely required two-factor sign-in from small contractors, the networks were not effectively separated and warnings from security software about malware and data leaving the network appear not to have been acted on. Target said that some activity had been logged and evaluated. The lesson for risk management is that a supplier with modest access can carry a large risk when nothing stands between its account and the most valuable systems.

The case brings together several tools from this chapter. An inventory would list the contractor's access; a threat model would ask what that account could reach; a risk register would give the risk an owner; and the framework's Detect function would ask whether warnings reach someone who must act.

## Policies people can follow

Decisions become practice through a few short, specific rules: how accounts are created and removed, how payments are verified, how devices must be set up, what to do when something looks wrong and whom to tell. A policy of thirty pages that nobody reads protects less than one page that everyone knows. Write rules in the language of the people who must follow them, explain why, make the secure way the easy way and review the rules when something changes or goes wrong.

> [!PRACTICE]
> Before buying any security product, write down the risk it reduces, how you will tell that it is working and who will look after it. If you cannot, the money is probably better spent elsewhere.

## Exercises

1. Build an asset inventory for Meridian, or for an organisation you know, with at least twelve entries, each with an owner and a data class where it holds data.
2. Apply STRIDE to the booking website and record one plausible threat for each letter that is not already in the table above.
3. Estimate the annualised loss expectancy of losing the front-desk computer, including replacement, lost work and staff time. State every assumption, then show how the figure changes if one assumption is doubled.
4. Turn your three highest risks into a risk register with treatment, owner and review date. For one risk, argue for accepting it and say what would change your mind.
5. Sort these controls into the six CSF functions: a backup test, a staff roles document, an alert for new administrator accounts, disk encryption, an incident phone list, a device inventory.

## Summary

Risk management begins with knowing what you have and how sensitive it is. Threat modelling, helped by checklists such as STRIDE, finds what could go wrong; likelihood and impact, sometimes expressed as annualised loss, set priorities; and each significant risk is reduced, transferred, avoided or knowingly accepted, with an owner. The NIST framework and CIS Controls help find gaps, third parties need the same attention as your own staff and a few clear policies turn decisions into habits.
