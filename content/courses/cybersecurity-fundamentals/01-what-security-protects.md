---
title: What Security Protects
summary: Confidentiality, integrity and availability, the vocabulary of risk, and why security is a property of whole systems rather than a product you can buy.
practice: 90
objectives:
  - Explain confidentiality, integrity and availability and recognise the loss of each.
  - Use the words asset, threat, vulnerability, control and risk precisely.
  - Map the attack surface of a small organisation.
  - Apply least privilege and defence in depth to a simple design.
terms:
  - term: Asset
    definition: Anything of value that needs protection, such as data, money, a service or a reputation.
  - term: Threat
    definition: A potential cause of harm, whether a person, a program, an accident or a natural event.
  - term: Vulnerability
    definition: A weakness that a threat could use to cause harm.
  - term: Control
    definition: A measure that reduces the likelihood or the impact of harm.
  - term: Risk
    definition: The possibility of harm, judged by how likely it is and how severe its effects would be.
  - term: Confidentiality
    definition: Information is disclosed only to those who are allowed to see it.
  - term: Integrity
    definition: Information and systems are changed only in authorised ways, and changes can be trusted.
  - term: Availability
    definition: Information and services can be used when they are needed.
  - term: Attack surface
    definition: All the points at which someone could try to get into a system or take data out of it.
  - term: Defence in depth
    definition: Using several independent layers of protection so that one failure does not expose everything.
sources:
  - nist-csf
  - saltzer-schroeder
  - equifax-report
  - doj-equifax
quiz:
  - q: Someone changes a student's marks in a school database without permission. Which property is primarily lost?
    options:
      - Availability
      - Integrity
      - Confidentiality
      - Non-repudiation
    answer: 1
    why: The information was altered in an unauthorised way, which is a loss of integrity.
  - q: A flood cuts power to a server room for two days. Which statement is accurate?
    options:
      - It is not a security matter because no attacker is involved
      - It is a loss of confidentiality
      - It is a loss of availability, and accidents and disasters are threats too
      - It only matters if data was stolen
    answer: 2
    why: Security protects against harm from any cause, and the service could not be used.
  - q: An outdated plug-in on a website could let an intruder run commands on the server. What is the outdated plug-in?
    options:
      - A vulnerability
      - A threat
      - A control
      - An asset
    answer: 0
    why: It is a weakness that a threat could exploit.
  - q: A receptionist's account can read timetables but cannot change fee records. Which principle is being applied?
    options:
      - Open design
      - Availability
      - Economy of mechanism
      - Least privilege
    answer: 3
    why: The account has only the access the job needs.
  - q: Why is a single strong firewall not enough on its own?
    options:
      - Firewalls only work at night
      - If it fails or is bypassed, nothing else stands in the way
      - A firewall protects only availability
      - Firewalls are illegal in some networks
    answer: 1
    why: Defence in depth assumes that any one control can fail.
  - q: Which of these is the clearest statement of a risk?
    options:
      - We have a server
      - Hackers exist
      - A criminal could use a stolen password to open the fee system and redirect payments, losing money and trust
      - Passwords should be long
    answer: 2
    why: It names a threat, a weakness, an asset and an impact, so it can be judged and acted on.
---

A tutoring centre keeps a spreadsheet of its students' names, their parents' phone numbers, their marks and what they have paid. It also has a website where families book sessions, a shared computer at the front desk, a Wi-Fi network that students are allowed to use and an account with a mobile money provider through which fees arrive. None of this looks like a target for a film villain. Yet every part of it can be harmed: a phone number can leak, a mark can be altered, the booking page can go down the week before exams and a payment can be sent to the wrong account. Cybersecurity is the work of preventing such harm, noticing it when it happens and recovering from it.

This course follows that tutoring centre, an invented one which we will call Meridian, as it learns to protect itself. You will meet the ideas that professionals use, the techniques behind them and a series of real incidents that show what happens when they are missing. No attack described here requires you to try anything against a system you do not own. Where the course asks you to experiment, it does so with your own files, your own accounts or programs that run entirely on your computer.

## What we mean by security

In everyday speech, a secure thing is one that cannot be broken into. Professionals use a more demanding and more useful idea: a system is secure to the extent that it behaves as its owners intend, even when someone is trying to make it behave otherwise, and even when something goes wrong by accident. That definition has three consequences.

First, security is relative to intentions. A library catalogue that anyone can read is not insecure because it is public; being read by anyone is what it is for. It would be insecure if a stranger could delete records. Deciding what a system is supposed to do, and for whom, comes before deciding how to protect it.

Second, security concerns adversaries. Engineering for reliability deals with faults that occur at random. Security must also deal with people who look for the weakest point, wait for a convenient moment and combine small flaws into a large one. A flaw that would almost never be triggered by chance will be triggered deliberately if somebody can profit from it.

Third, security belongs to whole systems: machines, software, people and procedures together. An excellent encryption method does not help if the password that unlocks it is written on a note stuck to the monitor, and a careful receptionist cannot make up for a booking system that shows every family's records to anyone who changes a number in the web address.

## Confidentiality, integrity and availability

The classic way to describe what can be harmed uses three properties. They are often called the CIA triad, which has nothing to do with any intelligence agency.

| Property | What it means | Meridian example of its loss | Typical protections |
|---|---|---|---|
| Confidentiality | Only authorised people can see the information | A list of parents' phone numbers is forwarded to a stranger | Access control, encryption, careful disposal |
| Integrity | Information changes only in authorised ways | A mark or a fee balance is altered | Permissions, checksums, signatures, audit logs |
| Availability | Services and data can be used when needed | The booking page is down during registration week | Backups, spare capacity, recovery plans |

The properties can pull against one another. Keeping one copy of the fee records on a single encrypted laptop locked in a drawer is very good for confidentiality and very poor for availability: if the laptop fails or the key is lost, the records are gone. Making the same records available to every tutor on every phone improves availability and weakens confidentiality. Good security chooses the balance that fits the purpose.

Two further ideas are often added. **Authenticity** is the assurance that a message or a person is who it claims to be, which matters when a message says it comes from the director and asks for money. **Accountability**, sometimes called non-repudiation in the narrower case of signatures, is the ability to establish who did what, so that actions can be checked and disputes settled. **Privacy** overlaps with confidentiality but is not the same: it concerns people's rights over information about themselves, including whether it should have been collected at all.

## Assets, threats, vulnerabilities and controls

Clear words make clear decisions. An **asset** is anything of value: the student records, the money in the mobile money account, the booking service, the centre's good name. A **threat** is a potential cause of harm: a fraudster, a disgruntled former employee, ransomware, a power surge. A **vulnerability** is a weakness that a threat can use: a reused password, an unpatched program, a door that does not lock, a member of staff who has never been told what a fake invoice looks like. A **control** is anything that reduces the chance or the effect of harm: a second sign-in factor, an update, a lock, a training session, a backup.

```diagram
type: flow
title: From threat to harm
caption: A control can act at any point, by removing the weakness, blocking the threat or limiting the damage.
steps:
  - label: Threat
    detail: A fraudster wants money
  - label: Vulnerability
    detail: Staff reuse one password everywhere
  - label: Asset
    detail: The fee payment account
  - label: Impact
    detail: Fees redirected, families lose trust
```

A vulnerability with no threat able to use it does little harm, and a threat with no vulnerability to use does none. Most of security practice consists of removing vulnerabilities we can find, placing controls in the path of threats we expect and preparing to limit the damage from those we fail to stop.

## Risk

Not every possible harm deserves the same attention. **Risk** combines two judgements: how likely an event is, and how much it would hurt. A burglar stealing the front-desk computer is plausible and moderately harmful. An aircraft hitting the building would be catastrophic and is so unlikely that no sensible plan is built around it. A stolen password being used to read the student records is both likely and serious, and so sits near the top of the list.

A risk is best written as a sentence that names a threat, a vulnerability, an asset and an impact: *a criminal could use a password reused from another website to sign in to the booking system and copy families' contact details, leading to targeted scams and a loss of trust*. Such a sentence can be checked, argued about and acted on. "We might get hacked" cannot.

Risk is never reduced to nothing. An organisation decides how much it is willing to accept and spends its limited money and attention where they reduce risk most. Chapter 3 turns this into a method.

## The attack surface

The **attack surface** is the set of places where an adversary could try to get in or get data out: every account, device, network connection, web page, supplier with access and person who can be persuaded. Mapping it is usually the first useful thing a small organisation can do, because it is almost always larger than anyone expected.

```diagram
type: tree
title: Meridian's attack surface
caption: Each branch is a way in that needs an owner and at least one protection.
root:
  label: Meridian
  detail: 12 staff, about 400 students
  children:
    - label: Accounts
      detail: Email, booking system, mobile money, social media
    - label: Devices
      detail: Front-desk PC, tutors' phones and laptops
    - label: Networks
      detail: Office Wi-Fi, which students also use
    - label: Services from others
      detail: Website host, payment provider, accountant
    - label: People
      detail: Staff, contractors, anyone who phones or visits
```

Two habits keep the surface small. Remove what is not needed: an old test website, a former employee's account or a forgotten online form protects nothing and can only be attacked. And keep an up-to-date list of what remains. You cannot protect, update or watch a system you do not know you have.

## Principles that last

Technologies change quickly; several design principles have not. In 1975 Jerome Saltzer and Michael Schroeder published a paper on protecting information in computer systems that set out principles still taught today. Four of them, together with a widely used idea that grew from the same thinking, will appear throughout this course.

**Least privilege** means that every person and program has the access it needs to do its job and no more. A tutor needs their own students' records, not the payroll. A program that reads timetables does not need permission to delete them.

**Fail-safe defaults** means that access is refused unless it has been deliberately granted. A new folder should be private until someone shares it, not public until someone remembers to lock it.

**Economy of mechanism** means keeping protective parts as simple as possible. Complicated rules hide mistakes, and nobody reviews what nobody can understand.

**Open design** means that security should not depend on keeping the design secret. It should depend on keys and passwords that can be changed. Methods that are published and studied are far more trustworthy than secret ones that nobody independent has tested.

**Defence in depth** means arranging several independent layers, so that the failure of one does not expose everything.

```diagram
type: layers
title: Defence in depth for Meridian's student records
caption: An intruder must get past every layer, and each layer also gives a chance to notice the attempt.
layers:
  - label: People
    detail: Staff recognise and report suspicious requests
  - label: Identity
    detail: Unique accounts, strong sign-in with a second factor
  - label: Network
    detail: Student Wi-Fi kept apart from office devices
  - label: Device
    detail: Updates installed, disks encrypted, screens locked
  - label: Data
    detail: Access by role, backups kept separately
```

> [!KEY]
> Assume that any single control will fail one day. The question to ask of a design is not whether a layer can be broken, but what happens when it is.

## Why perfect security is not the goal

Every protection has a cost in money, time or convenience. A password that must be changed weekly will be written down. A system that locks after one minute of inactivity will be kept awake with a paperclip on the space bar. Controls that make people's work impossible are worked around, and a worked-around control protects nothing while giving the impression that something does.

The aim is a level of risk that the organisation understands and accepts, reached with controls people will actually use. That means security is never finished. New staff arrive, software gains features, criminals find new tricks and the centre opens a second site. What was enough last year may not be enough now, so the work is a cycle of looking, deciding, acting and checking, not a single purchase.

> [!CASE] Equifax, 2017
> Equifax, one of the largest credit reference agencies, held detailed records on hundreds of millions of people. On 7 March 2017 a serious flaw in Apache Struts, a widely used web software component, was publicly disclosed, and the US Department of Homeland Security alerted the company the next day. Equifax did not fix the copy of Struts inside one of its older online systems, which handled consumer disputes, and its scans failed to find it. Attackers got in through that flaw in mid-May and stayed until the end of July. A device meant to inspect network traffic had not been doing so because its certificate had expired 19 months earlier; when the certificate was renewed, suspicious traffic was noticed almost at once. About 148 million people's personal data were exposed. A congressional committee's staff report concluded that the breach was entirely preventable, and in 2020 the US Department of Justice charged four members of China's military with carrying it out. Each failure was ordinary: an unknown asset, a missed update and a control nobody had checked was still working.

The case shows the vocabulary of this chapter at work. The assets were personal records. The threat was a capable, patient adversary. The vulnerability was a known and fixable flaw in a system the organisation had lost sight of. A monitoring control existed on paper but had silently stopped working. Confidentiality was lost on an enormous scale, and because no single layer caught the intrusion, the harm continued for weeks.

## How the course continues

The next two chapters look at who attacks and how, and how to decide what to protect first. Chapters 4 and 5 explain the cryptography that protects data in storage and on the web. Chapters 6 to 9 deal with accounts, networks, devices and web applications. Chapter 10 turns to people, Chapter 11 to detecting and handling incidents and Chapter 12 to recovering, the law and professional conduct. The final project asks you to assess a small health clinic and plan its protection.

## Exercises

1. Choose three things you rely on, such as your phone, your email account and your bank or mobile money account. For each, describe one realistic loss of confidentiality, one of integrity and one of availability.
2. Draw the attack surface of your home, a club or a small business you know. Mark each entry point with the person responsible for it, and circle any that nobody is responsible for.
3. Write three risk statements for Meridian, each naming a threat, a vulnerability, an asset and an impact. Rank them and explain the order.
4. Meridian lets every tutor sign in to the fee system with the same shared password. Redesign this arrangement using least privilege and fail-safe defaults, and say what new inconvenience your design creates.
5. Reread the Equifax case. List each control that failed, say whether it was meant to prevent, detect or limit harm, and suggest how the organisation could have checked that it was working.

## Summary

Security is the work of keeping systems behaving as their owners intend, despite adversaries and accidents. Confidentiality, integrity and availability describe what can be lost, and authenticity, accountability and privacy add important shades. Assets, threats, vulnerabilities and controls give a precise language, and risk weighs likelihood against impact so that effort goes where it matters. The attack surface is usually wider than expected, so it should be mapped and pruned. Least privilege, safe defaults, simplicity, open design and defence in depth remain sound guides, and because nothing stays still, security is a continuing practice rather than a finished product.
