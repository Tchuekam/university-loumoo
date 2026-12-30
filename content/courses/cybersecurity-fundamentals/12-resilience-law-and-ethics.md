---
title: Resilience, Law and Professional Conduct
summary: Keeping going through disruption, backups that survive an attacker, the law on computers and personal data and how a security professional should behave.
practice: 120
objectives:
  - Set recovery objectives and design backups that can meet them.
  - Prepare for ransomware and prove that recovery works.
  - Explain why authorisation is the line between security work and crime.
  - Apply ethical principles and responsible disclosure to realistic situations.
terms:
  - term: Business continuity
    definition: The ability to keep essential activities going during and after a disruption.
  - term: Recovery time objective
    definition: The longest an activity or system can acceptably be unavailable.
  - term: Recovery point objective
    definition: The longest period of data, measured backwards from a failure, that can acceptably be lost.
  - term: Immutable backup
    definition: A copy that cannot be changed or deleted for a set period, even by an administrator.
  - term: Personal data
    definition: Information relating to an identified or identifiable person.
  - term: Authorisation to test
    definition: Explicit permission from a system's owner, with agreed scope and limits, to examine its security.
  - term: Coordinated vulnerability disclosure
    definition: Reporting a flaw privately to those who can fix it, and publishing only after a fair chance to do so.
  - term: Penetration test
    definition: An authorised, controlled attempt to find and demonstrate weaknesses in a system.
sources:
  - maersk-sipa
  - maersk-cost
  - cma-1990
  - cameroon-2010
  - cameroon-2024
  - ndpa-2023
  - kenya-dpa
  - gdpr
  - rfc9116
  - isc2-ethics
quiz:
  - q: Meridian can afford to lose no more than one day of fee records. Which objective does this state?
    options:
      - Recovery time objective
      - Annualised loss expectancy
      - Recovery point objective
      - Service level agreement
    answer: 2
    why: It limits how much recent data may be lost, measured back from the failure.
  - q: Which backup is most likely to survive ransomware running on the office computer?
    options:
      - A second folder on the same disk
      - A copy that the computer cannot change or delete
      - A drive that stays plugged in and shared
      - A shortcut to the original files
    answer: 1
    why: Ransomware encrypts or deletes whatever the compromised machine can write to.
  - q: What makes testing another organisation's website for weaknesses lawful?
    options:
      - Good intentions
      - Using only free tools
      - Doing it at night
      - Explicit written authorisation from the owner, within an agreed scope
    answer: 3
    why: Without permission, access or probing can be an offence, whatever the motive.
  - q: By chance you notice that a school portal shows other families' records when you change a number in the address. What should you do?
    options:
      - Stop, take no more data and report it privately to the school
      - Download all the records to prove the point
      - Publish the flaw on social media
      - Sell the information to a competitor
    answer: 0
    why: Responsible disclosure limits harm and gives the owner a chance to fix the flaw.
  - q: Why should backups be tested by restoring from them?
    options:
      - To use up spare storage
      - Because the law forbids untested files
      - A backup that has never been restored may fail when it is needed
      - To make the backup smaller
    answer: 2
    why: Silent failures, missing files and lost keys are usually discovered only by trying.
  - q: Which principle appears in data protection laws such as the GDPR?
    options:
      - Collect as much data as possible in case it is useful later
      - Collect only the data needed for a stated purpose
      - Keep all data for ever
      - Share data with anyone who asks politely
    answer: 1
    why: Data minimisation reduces both intrusion into privacy and the harm of a breach.
---

Some losses cannot be prevented. A fire, a flood, a failed disk, a criminal who got through or a mistake made at the wrong moment will one day take something away. **Resilience** is the ability to keep doing what matters and to recover the rest. This final chapter covers planning for that, and then two things every person working with security must understand: the law that separates protection from intrusion, and the conduct expected of people trusted with other people's information.

## Planning to keep going

**Business continuity** starts by asking which activities matter most and how long each could stop. It is not a question for technology staff alone. For Meridian, teaching can continue on paper for a while, but collecting fees during enrolment week cannot.

| Activity | Longest acceptable stop | Way to continue meanwhile |
|---|---|---|
| Lessons | None; they happen in person | Printed materials and registers |
| Fee collection in enrolment week | Half a day | A paper receipt book and a second phone account |
| Booking website | Two days | Phone and message bookings |
| Accounting records | One week | Keep paper receipts and enter them later |

A short plan records these choices, the people responsible and the contact details needed if normal systems are unavailable.

## Recovery objectives

Two measures turn the choices into requirements. The **recovery time objective** is how quickly something must be working again. The **recovery point objective** is how much recent data may be lost. A recovery point of one day means a backup at least daily; a recovery time of four hours means that restoring must be rehearsed and possible within four hours, including the time to obtain equipment and keys. Tighter objectives cost more, so set them from the harm, not from habit.

## Backups that survive an attacker

A common rule of thumb is **3-2-1**: at least three copies of important data, on at least two kinds of storage, with one copy somewhere else. Ransomware has made a further step necessary. Attackers look for backups and destroy them first, so at least one copy must be offline or **immutable**, unable to be changed or deleted from the systems it protects.

```diagram
type: flow
title: A small organisation's backup chain
caption: Each copy protects against a different disaster, and the offline copy protects against the attacker.
steps:
  - label: Working data
    detail: Office computer and cloud files
  - label: Daily copy
    detail: Automatic, with version history
  - label: Off-site copy
    detail: Another location or provider
  - label: Offline copy
    detail: Unplugged or immutable
```

Synchronised folders are not backups: delete or encrypt a file and the change is copied faithfully everywhere. Version history helps, if it keeps versions long enough. Back up the configuration and the account details needed to rebuild, keep the encryption keys where they can be reached after a disaster and, above all, **restore something regularly**. A restore test on a schedule, comparing the restored file with the original by hash, is the only evidence that the plan works.

## Rehearsing the plan

A plan that has never been tried is a guess. A **tabletop exercise** gathers the people named in it and talks through a scenario: the office computer shows a ransom note on the first day of enrolment. What happens in the first ten minutes? Who decides whether to open the office? Where is the backup, who can restore it and how long will it take? What do families hear, and from whom? An hour of this usually uncovers a telephone number that is out of date, a password known only to someone on leave or a step that everyone assumed somebody else would do.

Pair it with a restore drill on real equipment, timed against the recovery objective. Afterwards, update the plan and fix what failed, then repeat after any significant change, such as a new system or a new person in a key role. Exercises should be calm and unthreatening; the point is to find gaps while finding them costs nothing.

## Recovering in the right order

After a serious incident, everything seems urgent at once. A recovery order decided in advance prevents rebuilding the website while nobody can sign in to anything.

```diagram
type: flow
title: A sensible order of recovery
caption: Each stage depends on the ones before it, and each is checked before the next begins.
steps:
  - label: Clean devices
    detail: Trusted machines to work from
  - label: Accounts
    detail: Administrator and email sign-in, new passwords
  - label: Network
    detail: Router and rules rebuilt or checked
  - label: Data
    detail: Restored from a copy made before the harm
  - label: Services
    detail: Fees, bookings, then the rest
```

Restoring data before the entry point is closed invites a second attack, and restoring from a copy made after the intrusion began may bring the attacker's changes back. Investigate enough to choose a safe point in time, check restored files and watch the rebuilt systems closely for several weeks. Keep families and staff informed of what is working again and what is not.

Part of resilience lies with others. Ask your main providers how they back up your data, how you would restore it, how quickly they answer in an emergency and how you would leave with your records if you had to. Cyber insurance can help with costs and expert assistance, but policies set conditions, such as multi-factor authentication or tested backups, and failing to meet them can void cover. Read them before an incident, not during one.

## Preparing for ransomware

Ransomware preparation is mostly the earlier chapters applied together: multi-factor sign-in on anything reachable from outside, prompt patching of exposed systems, least privilege so that one account cannot reach everything, segmentation, filtering of malicious messages, backups the attacker cannot reach and a plan that names who decides what. Decide in advance the order in which services will be restored. Treat payment as a last resort whose legality and consequences must be checked: it funds further crime, may breach sanctions and does not guarantee that data will be recovered or kept private.

## The law: authorisation is the line

Almost everywhere, accessing a computer system without permission is a crime, whether or not anything is damaged or taken. The United Kingdom's Computer Misuse Act 1990 makes unauthorised access an offence. Cameroon's Law No. 2010/012 on cybersecurity and cybercriminality defines illegal access to networks and information systems and sets out offences and penalties. Good intentions, curiosity and the ease of a flaw do not create permission.

Security testing is lawful only with **authorisation** from someone entitled to give it. Put it in writing: the systems that may be tested, those that may not, the dates, the methods, who to call if something breaks and what happens to any data seen. A professional **penetration test** follows such rules of engagement. To practise, use your own machines, or systems built to be attacked, such as OWASP's deliberately vulnerable applications or the exercises in PortSwigger's Web Security Academy.

> [!WARNING]
> Never try the techniques in this course on a system you do not own or have written permission to test, including a friend's account or your own school's website.

## Personal data

Organisations that hold information about people have legal duties. The European Union's General Data Protection Regulation has influenced laws elsewhere, including Cameroon's Law No. 2024/017 on the protection of personal data, Nigeria's Data Protection Act 2023 and Kenya's Data Protection Act 2019. Details differ, but the common principles are recognisable: have a lawful reason to collect data, use it only for that purpose, collect only what is needed, keep it accurate, keep it no longer than necessary, protect it, and respect people's rights to see and correct it. Children's information deserves particular care. Much of good security is simply these principles: data never collected cannot be stolen, and data deleted on schedule cannot leak years later.

## Reporting vulnerabilities

Sooner or later you may notice a flaw in someone else's system. Do not explore further than needed to recognise the problem, never copy or change data and report it privately to the owner with enough detail to reproduce it. **Coordinated vulnerability disclosure** gives the owner a reasonable time to fix it before anything is published. Many organisations say how to report in a file called `security.txt` on their website, a standard described in RFC 9116. Organisations, for their part, should make reporting easy, acknowledge it, fix it and thank the person rather than threaten them.

## Professional conduct and paths

People who work in security are trusted with access that others do not have. ISC2, a professional body, asks its members to follow four canons, in this order: protect society, the common good, necessary public trust and confidence and the infrastructure; act honourably, honestly, justly, responsibly and legally; provide diligent and competent service to principals; and advance and protect the profession. In practice this means refusing to look where you have no need to, keeping what you see confidential, saying honestly what you do not know and putting people's safety first when interests conflict.

### Situations worth thinking through

Ethical choices rarely arrive labelled. Consider three, each of which a junior member of a team might meet.

While fixing a tutor's laptop, you see a folder of photographs and a personal message. You were asked to fix a fault, so you fix it, leave the files alone and mention nothing you saw, unless it shows a serious risk to someone's safety, in which case you take it to the person responsible for safeguarding rather than acting alone.

A manager asks you to skip testing a restore because the inspection is tomorrow and the backup job reports success. A report of success is not proof. Say plainly what is and is not known, propose the smallest test that could be done today and record the decision, including who accepted the remaining risk.

You discover that a colleague has been reading students' records out of curiosity. Loyalty pulls one way and duty another. The records belong to the students, so report it to the person responsible for data protection, factually and without gossip, and let a proper process decide what follows.

In each case the questions are the same: whose interests are affected, what have I been asked and permitted to do, what would I be content to explain openly and who should decide.

The field offers many paths: monitoring and incident response, building and configuring secure systems, testing, investigating, and governance and risk, which translates technical matters into decisions. All reward careful habits, curiosity and clear writing as much as technical skill. Practice labs, open documentation, entry-level certifications and helping a local organisation with the basics in this course are good places to begin.

> [!CASE] Maersk and NotPetya, 2017
> In June 2017 a destructive piece of malware called NotPetya spread from Ukraine around the world. The shipping and logistics group Maersk was badly hit: its booking systems, terminals and offices were disrupted across many countries. Among the casualties were the company's domain controllers, the servers that manage accounts and sign-in. There were about 150 of them, set to copy one another, so that any one could restore the others, and the malware wiped them all but one. That one, in Ghana, had been offline because of a power cut. Staff carried a copy of its data by hand, by way of Nigeria, to Britain so that the network could be rebuilt. Maersk estimated the cost of the attack at up to 300 million US dollars.

The survival of one server owed to luck what should have been design. Copies that all update one another can all be destroyed together. An offline copy, a tested way of rebuilding and a plan for working without the usual systems are what turn a catastrophe into a difficult week.

## Exercises

1. Complete a continuity table for Meridian or an organisation you know with at least five activities, including recovery time and recovery point objectives.
2. Design a backup scheme that meets those objectives, then restore a file of your own from a backup and record how long it took and whether it matched.
3. Draft a written authorisation for a friendly security review of a small organisation, covering scope, dates, exclusions, contacts and handling of data.
4. A friend asks you to get into their partner's phone because they suspect something. Write your reply and explain which principles guide it.
5. Write a short vulnerability disclosure statement that a small organisation could publish.

## Summary

Resilience means deciding what matters, setting recovery objectives and keeping backups that an attacker cannot destroy and that are proven by restoring. Authorisation is what makes security testing lawful; data protection laws require organisations to collect less and protect what they keep; and flaws should be reported privately and fixed promptly. Security work carries trust, and honesty, restraint and care for people are part of doing it well.
