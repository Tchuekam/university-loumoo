---
title: Detecting and Responding to Incidents
summary: What to record, how to notice trouble and how to contain, recover and learn without destroying evidence or making things worse.
practice: 120
objectives:
  - Distinguish events, alerts and incidents and decide which need action.
  - Choose what to record and protect those records from tampering.
  - Follow an incident response process from detection to lessons learned.
  - Contain an incident while preserving evidence and meeting notification duties.
terms:
  - term: Log
    definition: A time-stamped record of events produced by a system or application.
  - term: Alert
    definition: A notification that something may need attention.
  - term: Security incident
    definition: An event or series of events that actually or potentially harms confidentiality, integrity or availability and needs a response.
  - term: Indicator of compromise
    definition: An observable sign, such as a known address or file fingerprint, that a system may have been attacked.
  - term: SIEM
    definition: Security information and event management, a system that gathers logs from many sources and raises alerts.
  - term: Containment
    definition: Actions that stop an incident spreading or causing further harm.
  - term: Eradication
    definition: Removing the cause of an incident and every foothold the attacker created.
  - term: Chain of custody
    definition: A record of who held a piece of evidence and what was done to it, from collection onwards.
sources:
  - nist-800-61r3
  - gdpr
  - ndpa-2023
  - solarwinds-krebs
quiz:
  - q: Which of these should be treated as a security incident?
    options:
      - A member of staff signs in correctly on Monday morning
      - Someone signs in to the director's mailbox from a place nobody works and a new forwarding rule appears
      - The nightly backup finishes as scheduled
      - The office printer runs out of paper
    answer: 1
    why: An unexplained sign-in followed by a change that sends mail elsewhere suggests compromise and needs a response.
  - q: Why should important logs be copied to a separate, protected place?
    options:
      - So that an intruder who controls one system cannot erase the record
      - So that they are easier to delete
      - So that they can be shared publicly
      - So that the system runs without electricity
    answer: 0
    why: Logs held only on the compromised machine can be altered or destroyed by the attacker.
  - q: Which pattern suggests password spraying?
    options:
      - Many failed attempts on one account from many places
      - One very large download late at night
      - A certificate warning in a browser
      - A few attempts on each of many accounts from the same source
    answer: 3
    why: Spraying tries common passwords across many accounts to stay under per-account limits.
  - q: A laptop appears to be infected. What is usually the best first action?
    options:
      - Wipe and reinstall it at once
      - Post about it on social media
      - Disconnect it from the network and keep it for examination
      - Leave it connected until the end of the week
    answer: 2
    why: Isolation stops further harm while keeping the evidence needed to understand what happened.
  - q: Under the GDPR, when must a controller tell the supervisory authority of a notifiable personal data breach?
    options:
      - Within one year
      - Without undue delay and, where feasible, within 72 hours of becoming aware
      - Only if the media report it
      - Only after every affected person has replied
    answer: 1
    why: Article 33 sets that timescale for breaches likely to pose a risk to people.
  - q: What is the main purpose of a blameless review after an incident?
    options:
      - To find the person to punish
      - To show that nothing could have been done
      - To find what in the system allowed the incident and improve it
      - To avoid recording what happened
    answer: 2
    why: People speak openly when the aim is learning, and the fixes then address real causes.
---

No defence is complete. A determined or lucky attacker will sometimes get through, an employee will sometimes make a mistake and a machine will sometimes fail. What separates a bad day from a disaster is how quickly the trouble is noticed and how calmly it is handled. Organisations that have decided in advance who does what, and that keep records worth reading, contain in hours what others discover months later.

## Events, alerts and incidents

Systems produce a constant stream of **events**: a sign-in, a file opened, a firewall refusing a connection. Some events trigger an **alert** because they match a rule or look unusual. Only some alerts turn out to be **incidents** that need a response. Treating every event as an emergency exhausts people; treating alerts as noise means the one that mattered is ignored. A small organisation needs a short, written idea of what counts as an incident: any suspected theft of money or data, any account used by someone other than its owner, any malware on a work device, any loss of a device holding confidential data and any failure of an important service without an obvious cause.

## What to record

Logs are the memory of a system. Decide what you need before you need it.

| Source | Record at least | Question it answers |
|---|---|---|
| Email and account services | Sign-ins, failures, location, new devices | Was someone else using an account? |
| Mailboxes | Creation of forwarding and filter rules | Is mail being diverted? |
| Payment system | Changes to payees, amounts, approvals | Who changed where the money goes? |
| File sharing | Public links, bulk downloads, deletions | Was data exposed or destroyed? |
| Devices | Antivirus alerts, new administrator accounts | Is a machine compromised? |
| Network | Blocked and unusual outbound connections | Is something calling out? |

Keep clocks synchronised, or events from different systems cannot be put in order. Keep records long enough to investigate, since intrusions are often discovered weeks or months after they begin. Protect them: send copies to a separate place that ordinary accounts cannot edit, and limit who can read them, because logs often contain personal information.

## Finding the signal

Many services already include useful alerts, such as a sign-in from a new country, a new forwarding rule or a mass deletion; switching them on is often the cheapest detection there is. Larger organisations collect logs into a **SIEM** that correlates them. In either case, an alert should have an owner and an expected action, and rules that always fire and are always ignored should be fixed or removed. Known bad addresses and file fingerprints, called **indicators of compromise**, are useful, but behaviour is harder for attackers to change, as Chapter 2 explained.

## A small detection rule

Attackers who cannot guess one person's password often try a few common passwords against many accounts, a technique called **password spraying**, so that no single account sees enough failures to lock. A rule that looks across accounts can catch it.

```python
from collections import defaultdict

log = """09:00:01 fail awa 203.0.113.7
09:00:03 fail ben 203.0.113.7
09:00:05 fail chi 203.0.113.7
09:00:08 fail dan 203.0.113.7
09:00:09 fail eve 198.51.100.4
09:00:12 ok eve 198.51.100.4
09:00:15 ok ben 203.0.113.7"""

failed_accounts = defaultdict(set)
for line in log.splitlines():
    time, result, user, source = line.split()
    if result == "fail":
        failed_accounts[source].add(user)
    elif len(failed_accounts[source]) >= 3:
        print(f"{time} ALERT: {user} signed in from {source} "
              f"after failures on {len(failed_accounts[source])} accounts")
```

```text
09:00:15 ALERT: ben signed in from 203.0.113.7 after failures on 4 accounts
```

Eve's single mistyped password followed by success is normal and raises nothing. Ben's success, after the same source failed on four different accounts, is worth investigating immediately. The addresses used here are reserved for documentation.

## Triage: how serious is it?

When an alert looks real, the first decision is how urgently to act. A few levels, agreed in advance, stop both panic and delay.

| Level | Meaning | Example | First response |
|---|---|---|---|
| Critical | Money or many people's data at risk now | Payments redirected, ransomware spreading | Immediately, at any hour |
| High | An account or device is compromised | A staff mailbox used by a stranger | Within an hour |
| Medium | A weakness or attempt that could become harm | Repeated failed sign-ins on one account | Same day |
| Low | Noise or minor policy slips | A blocked spam message | Recorded and reviewed weekly |

Ask four questions to place an event: what could be affected, is it still happening, how many people or accounts are involved and what is the worst plausible outcome. Raise the level when in doubt; it is easier to stand down than to catch up. Write down the level and the reason, and review both as facts arrive.

## Preparing before anything happens

Most of the work of responding is done beforehand. Keep an up-to-date contact list, printed, with the director, the person responsible for systems, the bank, the mobile money provider, the website host and the police or national response team. Make sure that at least two people can reach administrator accounts and logs, using their own credentials. Keep a clean device that is not used for everyday browsing, from which passwords can be changed if the usual machines are suspect. Know how to disconnect each system, and where backups and recovery keys are. Agree who may take a service offline without waiting for permission, because the person on the spot should not hesitate while money is leaving. Finally, rehearse: an hour spent once or twice a year talking through a scenario reveals missing numbers, unclear decisions and access that no longer works.

## Playbooks for likely incidents

A **playbook** is a short list of steps for one kind of incident. Three cover much of what a small organisation will meet.

| Situation | First steps |
|---|---|
| Lost or stolen laptop or phone | Locate or erase it, end its sessions, change passwords used on it, record what data it held |
| Ransomware on a computer | Disconnect it and others sharing its files, keep it for examination, protect backups, do not pay or reply hastily |
| Password entered on a fake page | Change it from a clean device, end sessions, check forwarding rules and recovery details, warn contacts |

Each playbook also names who is told and what is recorded. Keep them to a page each, in plain language, so that someone who has never dealt with an incident can follow them under stress.

## The response process

The US National Institute of Standards and Technology's guidance on incident response, revised in 2025, places it within ongoing risk management. Preparation draws on governing, identifying and protecting; the response itself covers detecting, responding and recovering; and lessons feed back into improvement.

```diagram
type: cycle
title: The incident response cycle
caption: Each incident should leave the organisation better prepared for the next one.
steps:
  - label: Prepare
    detail: Roles, contacts, backups and a plan
  - label: Detect and analyse
    detail: Confirm what is happening
  - label: Contain
    detail: Stop it spreading
  - label: Eradicate and recover
    detail: Remove the cause, restore service
  - label: Learn
    detail: Fix what allowed it
```

A one-page **incident response plan** for Meridian would name who leads, who decides about money and communication, how to reach each other if email is compromised, which providers to call, where backups are and what to do in the first hour for the likeliest scenarios. Keep a printed copy. A plan stored only on the system that has been encrypted is no help.

## Containing without destroying evidence

Containment aims to stop further harm. Disconnect affected devices from the network, disable or reset compromised accounts and end their sessions, block the addresses or rules being abused and pause risky processes such as outgoing payments. Resist the urge to wipe machines at once, and be cautious about switching them off, because information held in memory is lost. Preserve copies of logs and messages, and write down each action with the time and the person who took it. If evidence may be used by police or a court, keep a **chain of custody**: who had it, when, and what they did.

**Eradication** then removes the cause and every foothold: the forwarding rule, the extra account, the scheduled task, the unpatched flaw. **Recovery** rebuilds affected machines from clean sources, restores data from backups made before the compromise, changes credentials that may have been exposed and watches closely for signs of return.

## Collecting evidence

Good evidence answers what happened, when and how far it went, and it may matter later to an insurer, a regulator or a court. Note the time you saw each thing and what you saw, in your own words. Keep original messages, including their full headers, which show the route a message took. Export logs before they are overwritten; many services keep them only for a limited period. Take photographs or screenshots of ransom notes and error messages. Do not edit original files; work on copies. When you collect files, record a hash of each, so that anyone can later confirm they have not changed.

```python
import hashlib
from pathlib import Path

Path("signins.log").write_text("09:00:15 ok ben 203.0.113.7\n")
digest = hashlib.sha256(Path("signins.log").read_bytes()).hexdigest()
print("signins.log", digest[:16])
```

```text
signins.log f6a65d50fac0a230
```

## The first hour: a worked example

```diagram
type: timeline
title: A compromised mailbox
caption: A hypothetical morning, showing containment before investigation is complete and records kept throughout.
events:
  - time: "08:10"
    label: Report
    detail: The bursar receives an odd payment request from the director's real address
  - time: "08:20"
    label: Verify
    detail: A call confirms the director did not send it
  - time: "08:30"
    label: Contain
    detail: All sessions ended, password reset, passkey added
  - time: "08:45"
    label: Investigate
    detail: A forwarding rule to an outside address and a sign-in from an unfamiliar place
  - time: "09:00"
    label: Protect others
    detail: Staff and families warned, bank asked about recent payments
  - time: "10:00"
    label: Assess and notify
    detail: Decide whether personal data was read and who must be told
```

Notice that containment does not wait for the full story. The team stops the obvious harm, then works out how far it went.

## Telling people

Several parties may need to know: leadership, affected individuals, the bank, insurers, providers, the police and data protection authorities. Under the European Union's General Data Protection Regulation, a controller must notify the supervisory authority of a personal data breach likely to pose a risk to people without undue delay and, where feasible, within 72 hours of becoming aware of it, and must tell affected people when the risk to them is high. Nigeria's Data Protection Act 2023 also sets a 72-hour period for notifying its Commission. Laws differ, so find out in advance which apply to you. When you communicate, say what happened as far as you know it, what you are doing and what people should do, avoid speculation and update when you learn more.

## Mistakes that make incidents worse

Several errors recur. Waiting to report, in the hope that nothing will come of it, gives the intruder time. Wiping a machine before anyone has looked at it destroys the answer to how the attacker got in, so the same door may stay open. Discussing the response by email or chat from an account that may itself be compromised lets the intruder read the plan. Changing passwords from an infected device hands over the new ones. Announcing details that have not been confirmed forces corrections that damage trust. And deciding under pressure to pay a demand, without checking the law or the state of the backups, can turn a recoverable loss into a larger one. A written playbook exists precisely so that these choices are made calmly, before the pressure arrives.

## Learning from incidents

After recovery, hold a review while memories are fresh. Build a timeline, ask what made the incident possible and what delayed its discovery, and decide on changes with owners and dates. Assume people acted reasonably with what they knew, and look for the conditions that made the mistake easy. Update the risk register, the plan and the training, and check later that the changes were made.

> [!CASE] SolarWinds, 2020
> SolarWinds made Orion, software that many organisations used to manage their networks. Between March and June 2020, attackers inserted hidden code into genuine Orion updates, which customers installed in the normal way. The company estimated that fewer than 18,000 customers may have installed an affected version. The code waited up to two weeks before acting, and then only selected victims were pursued further. The intrusion came to light in December, when the security firm FireEye, investigating a breach of its own, traced it to the software and disclosed it. The US cybersecurity agency ordered federal bodies to disconnect the affected products. A trusted update had become the way in.

The case shows why detection matters even for well-defended organisations. No filter would have refused a signed update from a genuine supplier. What could reveal it was behaviour: a management server contacting unfamiliar destinations, or accounts doing things they had never done. It also shows the value of sharing what is found, since one firm's disclosure allowed thousands of others to look.

## Exercises

1. Write Meridian's one-page incident plan, including roles, offline contact details and the first five steps for a lost laptop, a compromised mailbox and ransomware.
2. Extend the detection program to raise a second alert when one account receives five failures within a minute, and test it with a short log of your own.
3. Open the security activity page of one of your own accounts and review recent sign-ins. Record anything unfamiliar and what you did about it.
4. Run the mailbox timeline as a tabletop exercise with a friend or colleague and note every decision that was unclear.
5. Write a message of no more than 150 words to families after a mailbox compromise in which contact details may have been read.

## Summary

Events become alerts and some alerts become incidents. Good records, synchronised and protected, and alerts with owners let trouble be noticed early. A prepared, simple plan guides containment, eradication and recovery while evidence is preserved and each action recorded. Legal duties to notify have short deadlines, honest communication builds trust and blameless reviews turn each incident into stronger defences.
