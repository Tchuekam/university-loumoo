---
title: Adversaries and How Attacks Unfold
summary: Who attacks and why, the stages an intrusion passes through, and how defenders use that knowledge to find chances to stop it.
practice: 100
objectives:
  - Distinguish the main kinds of adversary by their motives, resources and methods.
  - Describe an intrusion as a sequence of stages with the Cyber Kill Chain.
  - Use MITRE ATT&CK tactics to name what an intruder is doing.
  - Identify where a defender can prevent or detect each stage.
terms:
  - term: Threat actor
    definition: A person or group that could cause harm deliberately.
  - term: Insider threat
    definition: Harm caused, on purpose or by carelessness, by someone with legitimate access.
  - term: Reconnaissance
    definition: Gathering information about a target before acting against it.
  - term: Initial access
    definition: The attacker's first foothold inside a system or network.
  - term: Persistence
    definition: Techniques that keep access after restarts, password changes or partial clean-up.
  - term: Lateral movement
    definition: Moving from one compromised system to others inside a network.
  - term: Command and control
    definition: The channel through which an intruder sends instructions to compromised systems and receives results.
  - term: Exfiltration
    definition: Taking data out of a system without authorisation.
sources:
  - lockheed-killchain
  - attack-v19
  - pyramid-of-pain
  - doj-park
  - ic3-2025
quiz:
  - q: Which adversary is most likely to send the same fraudulent invoice to thousands of businesses?
    options:
      - A state intelligence service seeking weapons designs
      - A financially motivated criminal group
      - A researcher reporting a flaw
      - A monitoring system
    answer: 1
    why: Mass, low-cost fraud aimed at whoever pays is typical of criminals after money.
  - q: In the Cyber Kill Chain, which stage comes when a malicious email reaches a member of staff?
    options:
      - Reconnaissance
      - Actions on objectives
      - Delivery
      - Command and control
    answer: 2
    why: Delivery is the transmission of the weapon to the target.
  - q: An intruder who has one tutor's laptop signs in to the office server from it. What is this called?
    options:
      - Lateral movement
      - Exfiltration
      - Reconnaissance
      - Weaponisation
    answer: 0
    why: The intruder is moving from one compromised system to another.
  - q: Which is hardest for an attacker to change after being detected?
    options:
      - The file's hash value
      - The sending IP address
      - The domain name used
      - The way they behave, their tactics and techniques
    answer: 3
    why: Addresses and files are cheap to replace; habits of working are costly to change.
  - q: A former employee's account still works and is used to copy files. What kind of threat is this?
    options:
      - A natural disaster
      - An insider-style threat arising from access that was not removed
      - A denial-of-service attack
      - A hardware fault
    answer: 1
    why: The harm comes through legitimate access that should have ended.
  - q: What is the main defensive value of thinking in stages?
    options:
      - An attack can be stopped or noticed at any of several points, not only at the start
      - It guarantees that no attack can succeed
      - It replaces the need for updates
      - It shows which country is responsible
    answer: 0
    why: Each stage offers a chance to prevent or detect, and the chain breaks if any stage fails.
---

Defenders who imagine a single hooded figure typing furiously will prepare for the wrong thing. Real intrusions are carried out by groups and individuals with different aims, budgets and patience, and most of them follow recognisable sequences of steps. Knowing who might act and how they usually proceed does not require learning to attack anything. It tells a defender where to look, what to protect first and which warning signs deserve attention.

## Who attacks, and why

**Financially motivated criminals** cause most of the incidents that ordinary organisations meet. Their business is fraud, theft of card and account details, and extortion, particularly **ransomware**, which encrypts an organisation's files or steals them and demands payment. Much of this work is divided among specialists: some sell access to already compromised networks, some rent out ransomware to affiliates for a share of the proceeds, and others run the money laundering. This division lowers the skill needed to commit a serious crime.

**State actors** work for governments. They spy, steal technology, disrupt opponents and, in some cases, steal money. They can spend months preparing and are often careful to stay hidden.

**Insiders** are people with legitimate access: employees, contractors and partners. Some act deliberately, out of greed or grievance. Far more cause harm by mistake, sending a file to the wrong person or approving a payment they should have questioned.

**Hacktivists** pursue political or social causes, typically by defacing websites, leaking documents or flooding services with traffic.

**Opportunists and automated attacks** are everywhere. Programs scan the whole internet continually for unpatched services, default passwords and exposed databases. A small centre does not need to be chosen by anyone to be found by them.

| Adversary | Usual motive | Typical approach | What tends to stop them |
|---|---|---|---|
| Criminals | Money | Phishing, stolen passwords, ransomware, invoice fraud | Multi-factor sign-in, updates, payment checks, backups |
| State actors | Intelligence or disruption | Targeted phishing, supply chain compromise, patient persistence | Layered defences, monitoring, limiting what can be reached |
| Insiders | Grievance, gain or error | Misuse of their own access | Least privilege, separation of duties, prompt removal of accounts |
| Hacktivists | A cause | Defacement, leaks, denial of service | Hardened websites, traffic protection, communication plans |
| Automated scanners | Whatever they find | Default passwords, known flaws | Changing defaults, patching, closing unused services |

The scale of the criminal side is visible in the figures. The FBI's Internet Crime Complaint Center recorded more than twenty billion US dollars of reported losses in 2025, and fraud in which criminals pose as a manager or supplier to redirect payments, known as business email compromise, accounted for about three billion of them. Reported figures understate the total, because many victims never report.

> [!NOTE]
> Meridian is unlikely to be the deliberate target of a state. It is very likely to receive phishing messages, to be scanned by automated tools and, one day, to be sent a convincing request to change the account that receives a payment.

## Targeted and opportunistic attacks

An **opportunistic** attack goes after anyone who has a particular weakness; a **targeted** attack goes after a particular victim and looks for any weakness. The difference matters for defence. Removing common weaknesses, such as reused passwords and missing updates, defeats most opportunistic attacks outright, because the attacker moves on to an easier victim. A targeted attacker will try something else, so defence must also include noticing the attempt and limiting what success would give them.

Attackers, like anyone in business, weigh cost against reward. Every control that makes an attack slower, noisier or less profitable changes that sum. Defence rarely needs to be unbreakable; it needs to make harming you more trouble than it is worth, and to make failure visible to you.

## The stages of an intrusion

In 2011 researchers at Lockheed Martin described targeted intrusions as a **kill chain** of seven stages, a model that remains widely used.

```diagram
type: flow
title: The Cyber Kill Chain
caption: The attacker must succeed at every stage in turn; the defender needs to break the chain only once.
steps:
  - label: Reconnaissance
    detail: Learn about the target
  - label: Weaponisation
    detail: Prepare a payload
  - label: Delivery
    detail: Send it to the target
  - label: Exploitation
    detail: Trigger the weakness
  - label: Installation
    detail: Set up lasting access
  - label: Command and control
    detail: Receive instructions
  - label: Actions on objectives
    detail: Steal, encrypt, destroy
```

Imagine a criminal who wants Meridian's payment money. Reconnaissance might consist of reading the centre's website and social media to learn the director's name and the bursar's. Weaponisation is preparing a document that runs harmful code, or a web page that imitates the email provider's sign-in screen. Delivery is the email that carries it. Exploitation happens when the bursar opens the document or types a password into the fake page. Installation might be a small program that survives a restart, or simply a rule in the mailbox that quietly forwards messages. Command and control lets the criminal direct the next steps, and the actions on objectives are the invoice with the altered account number.

The model is useful because it turns "stop attacks" into a set of specific questions. Could we make reconnaissance less informative? Would a delivered message be filtered or reported? If the password were stolen, would a second factor stop its use? Would anybody notice a new forwarding rule?

## Naming behaviour with MITRE ATT&CK

The kill chain describes the overall shape of an intrusion. **MITRE ATT&CK** is a much more detailed, publicly maintained knowledge base of what intruders have actually been observed to do. It groups behaviour into **tactics**, the attacker's immediate goals, and **techniques**, the ways of achieving them. Since its April 2026 release, the Enterprise matrix has fifteen tactics; the former tactic of defence evasion was split into Stealth, which concerns hiding, and Defense Impairment, which concerns disabling protections.

```diagram
type: columns
title: The Enterprise ATT&CK tactics
caption: Grouped here by phase for reading; in real intrusions they overlap and repeat.
columns:
  - title: Getting in
    items:
      - Reconnaissance
      - Resource development
      - Initial access
      - Execution
  - title: Staying in
    items:
      - Persistence
      - Privilege escalation
      - Stealth
      - Defense impairment
  - title: Spreading
    items:
      - Credential access
      - Discovery
      - Lateral movement
  - title: Acting
    items:
      - Collection
      - Command and control
      - Exfiltration
      - Impact
```

A shared vocabulary helps in two ways. Teams can describe an incident precisely, saying that an intruder used a phishing link for initial access and then dumped stored passwords for credential access. And they can check coverage: for each technique that matters to them, do they have a control that prevents it or a way to see it?

## Where defenders can act

| Stage | Prevent | Detect |
|---|---|---|
| Reconnaissance | Publish no more than necessary about staff and systems | Watch for scanning and fake profiles |
| Delivery | Filter email, block dangerous attachment types | Make it easy to report suspicious messages |
| Exploitation | Install updates, remove unused software | Alert on programs behaving unusually |
| Installation | Limit who can install software | Review new start-up items and mailbox rules |
| Command and control | Restrict outbound connections from servers | Monitor for connections to unknown places |
| Actions on objectives | Least privilege, separated backups, payment checks | Alert on bulk downloads or mass file changes |

No organisation can watch everything. A practical defender chooses the few behaviours that would matter most and are most likely, and makes sure those can be seen. The security researcher David Bianco's **Pyramid of Pain** explains which signs are worth most. A specific malicious file can be identified by its hash, a fingerprint that changes if a single byte changes, so attackers replace it trivially. Addresses and domain names are also cheap to change. The attacker's habits, such as always adding a forwarding rule after stealing a mailbox, are far harder to change. Detecting behaviour therefore causes the adversary more pain than detecting a particular file.

## A ransomware incident, stage by stage

Ransomware shows how these pieces combine, because it is the incident many organisations fear most. The following account is hypothetical but typical of the pattern that public advisories describe.

```diagram
type: timeline
title: A hypothetical ransomware incident at Meridian
caption: Days often pass between the first foothold and the demand, and each of them is a chance to notice.
events:
  - time: Day 1
    label: Initial access
    detail: A tutor's reused password, taken from another site's breach, opens a remote access service
  - time: Day 2
    label: Discovery
    detail: The intruder looks for shared folders, backups and administrator accounts
  - time: Day 4
    label: Escalation
    detail: A password saved in a text file gives administrator rights
  - time: Day 9
    label: Collection and exfiltration
    detail: Student records are copied out
  - time: Day 11
    label: Impact
    detail: Backup drive wiped, files encrypted, a ransom note appears
```

Modern ransomware groups frequently steal data before encrypting it, so that a victim with good backups can still be threatened with publication. This **double extortion** changes what defences are worth. Backups remain essential for recovering, but they do nothing to stop a leak, which is why multi-factor sign-in on remote access, limits on what one account can reach and alerts on large outbound transfers matter as much as backups.

Paying a ransom is a decision with legal, ethical and practical sides. Payment funds further crime, may be restricted by sanctions law when the recipients are listed, and brings no guarantee that data will be returned or deleted. Public authorities generally advise against it, and an organisation that has prepared its backups and its plan is far less likely to feel forced to consider it.

## Attacks through suppliers

Sometimes the easiest way to reach many victims is through something they all trust. In a **supply chain attack** the intruder compromises a software maker, a service provider or a widely used code library, and the harm arrives through a channel that looks legitimate: an ordinary software update, a familiar login page or a contractor's account. Chapters 3 and 11 examine two well-known examples.

A small organisation cannot audit the code of every product it uses. It can, however, prefer suppliers who publish how they handle security and disclose incidents, keep the number of tools small, install updates from official sources, give each connected service only the access it needs and keep an eye on unusual behaviour even from trusted software.

## Keeping informed without being overwhelmed

Information about new threats arrives faster than anyone can read. A small organisation can follow a few reliable sources: advisories from its national computer emergency response team, security notices from the makers of the software and devices it actually uses, and catalogues of vulnerabilities that are being exploited now, such as the one maintained by the US Cybersecurity and Infrastructure Security Agency. The useful question for each item is narrow: does this affect something we have? If the asset inventory in Chapter 3 is kept up to date, that question takes minutes to answer.

## Models are maps, not territory

Real intrusions do not march neatly through stages. An insider skips most of them. An attacker who buys stolen credentials starts at initial access. Stages repeat as the intruder moves from one machine to another. Automated ransomware may pass through everything in minutes, while a patient spy may wait months between steps. Use the models to ask better questions and to share a language, not to believe that attacks must follow a script.

> [!CASE] The Bangladesh Bank theft, 2016
> In February 2016 thieves stole 81 million US dollars from Bangladesh's central bank. According to a complaint later filed by the US Department of Justice, the group used targeted phishing emails, sent long before the theft, to get malicious software into the bank. From that foothold they reached the computers connected to SWIFT, the messaging system banks use to instruct transfers, and sent instructions to the Federal Reserve Bank of New York to move money from Bangladesh's account to accounts in the Philippines. The timing fell over a weekend, when the bank's offices were closed. Some requests were stopped, reportedly after a misspelt word, "fandation" for "foundation", prompted a question. The US government attributed the operation to a group working for North Korea. Seen through this chapter, it was a chain of ordinary links: a deceptive message, software that ran when opened, patient movement towards the system that controlled money and fraudulent instructions that looked like the bank's own.

The case also shows where the chain could have broken. A message could have been blocked or reported; the software could have failed to run; the computers that moved money could have been separated from those that read email; unusual instructions at odd times to unfamiliar recipients could have required a second, independent confirmation. Each of these is a control this course will return to.

## Exercises

1. List the adversaries that could plausibly target Meridian, rank them by likelihood and give one realistic goal for each.
2. Write a short account, in the seven kill-chain stages, of how a criminal might obtain a parent's payment by impersonating the centre. For each stage, give one preventive and one detective control.
3. Choose five ATT&CK tactics and write one sentence showing what each might look like at Meridian, without describing how to carry it out in technical detail.
4. A friend says, "We are too small to be attacked." Write a reply of about 150 words that distinguishes targeted from opportunistic attacks.
5. Rank these detection signs by how hard each is for an attacker to change: a file's hash, an IP address, a habit of creating new administrator accounts at night. Explain your ranking.

## Summary

Attackers differ in motive, resources and patience: criminals seeking money, states seeking intelligence or disruption, insiders, activists and a constant background of automated scanning. Intrusions can be read as a sequence of stages from reconnaissance to action, and MITRE ATT&CK names the behaviour inside those stages in detail. Every stage offers a chance to prevent or detect, and detecting behaviour is more durable than detecting particular files or addresses. The models guide attention; they do not dictate how every attack unfolds.
