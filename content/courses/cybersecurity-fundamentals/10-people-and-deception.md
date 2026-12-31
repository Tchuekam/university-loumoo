---
title: People, Deception and Culture
summary: How social engineering works, why careful people fall for it and how verification habits and a culture of reporting defeat it.
practice: 100
objectives:
  - Recognise the techniques used in social engineering and explain why they work.
  - Design verification steps that a convincing story cannot bypass.
  - Respond usefully to a suspicious message or call and report it.
  - Describe how to build a culture in which mistakes are reported quickly and without fear.
terms:
  - term: Social engineering
    definition: Manipulating people into revealing information or taking actions that help an attacker.
  - term: Phishing
    definition: Deceptive messages that try to obtain information, money or access.
  - term: Spear phishing
    definition: Phishing aimed at a particular person, using details about them.
  - term: Business email compromise
    definition: Fraud in which a criminal poses as a manager or supplier to redirect payments.
  - term: Pretexting
    definition: Inventing a believable story to justify a request.
  - term: Deepfake
    definition: Synthetic audio, image or video that imitates a real person.
  - term: Out-of-band verification
    definition: Confirming a request through a separate, trusted channel.
  - term: Tailgating
    definition: Following an authorised person into a restricted area.
sources:
  - ncsc-phishing
  - ic3-2025
  - arup-fortune
  - arup-scmp
quiz:
  - q: A message from "the director" asks the bursar to pay a new account today and to keep it quiet. What is the best response?
    options:
      - Pay it, since the director is in charge
      - Reply to the message asking whether it is genuine
      - Phone the director on a number already on file
      - Forward it to all staff and then pay
    answer: 2
    why: A separate channel that the sender does not control is the reliable check.
  - q: Why should the number used to verify a payment change come from your own records?
    options:
      - The contact details in the message may be controlled by the attacker
      - Old numbers are always cheaper to call
      - Phone companies require it
      - Numbers in messages are never complete
    answer: 0
    why: An attacker who writes the message can also supply a number that reaches themselves.
  - q: Why is a familiar voice on a call no longer enough to confirm identity?
    options:
      - Calls are always recorded
      - Voices change with age
      - Networks distort all speech
      - Voices and faces can now be convincingly synthesised
    answer: 3
    why: Verification has to rest on a procedure, not on recognising someone.
  - q: A member of staff clicked a link and typed a password, then feels embarrassed. What should the organisation most want?
    options:
      - That the person waits to see whether anything happens
      - That the person reports it at once and is not punished for doing so
      - That the person deletes the message and says nothing
      - That the person is publicly reminded of the rules
    answer: 1
    why: Fast reporting lets the organisation change passwords and stop harm early.
  - q: Which practice addresses tailgating?
    options:
      - Longer passwords
      - Encrypting email
      - Signing in visitors and escorting them
      - Updating the router
    answer: 2
    why: Tailgating is a physical entry problem.
  - q: Which combination most strongly suggests an attempted fraud?
    options:
      - A spelling mistake in a newsletter
      - An unexpected request for money or credentials, with pressure to act at once
      - A long email signature
      - A message that arrives early in the morning
    answer: 1
    why: Pressure around a sensitive request is designed to stop the recipient checking.
---

The strongest lock does little if someone politely asks you to open it and you do. **Social engineering** is the art of persuading people to do an attacker's work for them: to type a password into a false page, approve a payment, read out a code, install a program or hold a door. It succeeds against intelligent, careful people because it is designed around how people normally behave. This chapter is not about blaming them. It is about designing work so that one moment of trust cannot cause disaster.

## Why deception works

Criminals build messages to trigger action before reflection. Each lever is an ordinary and usually helpful human tendency.

| Lever | What the message does | Meridian example |
|---|---|---|
| Urgency | Demands action now | "Pay before 4 pm or the exam papers are cancelled" |
| Authority | Claims to come from someone senior or official | A message "from the director" or "from the tax office" |
| Fear | Threatens a loss or penalty | "Your account will be closed today" |
| Helpfulness | Asks for a favour | A caller who "just needs" a tutor's timetable |
| Curiosity | Offers something intriguing | A USB stick labelled "salaries" |
| Familiarity | Imitates a known person or routine | A supplier's usual invoice with a new bank account |

Pressure works best on people who are tired, busy or new. Enrolment weeks and the end of term, when invoices and messages pile up, are when Meridian should expect attempts and slow down on purpose.

The routine case is the most dangerous. A message that looks like the fortieth invoice of the month receives the same quick glance as the other thirty-nine.

## The main forms

| Form | Channel | Typical aim |
|---|---|---|
| Phishing | Email sent widely | Passwords, malware |
| Spear phishing | Email tailored to one person | Access or money |
| Smishing and vishing | Text messages and phone calls | Codes, payments |
| Business email compromise | Email posing as a boss or supplier | Redirected payments |
| Pretexting | A story told in person, by phone or in writing | Information or access |
| Baiting | Infected media or free downloads | Malware |
| QR code phishing | A code on a poster, invoice or email | A fake sign-in or payment page |
| Deepfake impersonation | Cloned voice or video | Urgent transfers |

Business email compromise is especially costly. The FBI's Internet Crime Complaint Center recorded 24,768 complaints of it in 2025, with reported losses of about 3.05 billion US dollars, and many losses are never reported.

## Reading a suspicious message

Consider this message, which arrives in the bursar's inbox.

> [!EXAMPLE] A request for payment
> From the "Director", sent from `director@meridian-tutoring.example`. Subject: Urgent supplier payment. "I am in a meeting and cannot talk. Please send 1,850 to the account below before 4 pm, it is for the exam materials. Keep this between us until I am back. Sent from my phone."

| Clue | Why it matters |
|---|---|
| The address ends in meridian-tutoring.example, not the centre's real domain | A look-alike domain can pass email checks for itself |
| "I cannot talk" | Removes the natural way to verify |
| New account and a deadline | The goal is to move money before anyone checks |
| "Keep this between us" | Isolates the target from colleagues who might question it |

These clues help, but a careful attacker can remove most of them, writing flawlessly from a genuine account they have taken over. The one thing they cannot easily remove is the request itself: an unexpected change to where money goes, with a reason not to check. That is why the defence lies in procedure rather than in spotting mistakes.

## On the telephone

Calls put pressure on people in a way messages do not, because silence feels rude. Suppose a caller says they are a pupil's father, their phone has died and they need to know what time their child finishes today. Every detail is plausible and the request sounds harmless, yet it tells a stranger where a child will be and when. A good answer is warm and firm: "I am happy to help. I will call you back on the number we hold for your family." If that number no longer works, the centre follows its own rule for changing contact details, which requires proof in person.

The same pattern covers a caller from "technical support" who needs a code that has just arrived on your phone. No genuine service asks for it. The person receiving the call does not need to decide whether the caller is lying; they only need to know which requests are never granted over the phone, and be backed when they refuse.

## Publishing less

Attackers prepare by reading what organisations publish. Staff names and roles, direct email addresses, photographs of badges, holiday announcements and automatic replies that say the director is abroad all make a false story easier to tell. None of this calls for secrecy about the centre's work. It calls for asking, before publishing, whether a detail helps families more than it helps someone who wants to impersonate a member of staff. A general contact address can replace a list of individual ones, and an automatic reply can say when to expect an answer without saying where the person is.

## Procedures that cannot be talked around

A good rule does not depend on anyone judging whether a story sounds true.

```diagram
type: flow
title: Changing a payment destination
caption: The same steps apply however urgent the request and however senior the sender appears.
steps:
  - label: Request arrives
    detail: New or changed account details
  - label: Call back
    detail: A number already on file
  - label: Second approval
    detail: A different person checks
  - label: Pay and record
    detail: Note who verified and how
```

Meridian might adopt five rules. New or changed payment details are confirmed by calling a number already held on file, never one in the request. Two people approve payments above an agreed amount. No one, including the director, ever asks for another person's password or sign-in code, so any such request is fraud. A request to skip a rule or keep it secret is itself a warning. And it is always acceptable to take time to check, with the director's explicit backing, so that the bursar never has to choose between caution and appearing obstructive.

## Synthetic voices and faces

Software can now imitate a voice from a short recording and animate a face in video, using material that organisations and individuals publish about themselves. Looking for glitches is unreliable and will become more so. The answer is the same as for email: confirm unusual requests through a channel you choose, such as a call back to a known number or a face-to-face check, and agree beforehand that a video call alone is never enough to move money or share sensitive data. Some families and teams also agree a private phrase for urgent requests. Agreeing the procedure before it is needed matters most, because nobody wants to question a senior colleague for the first time in the middle of a tense call.

## Reporting and culture

The UK National Cyber Security Centre advises that defence against phishing should not rest mainly on people spotting bad messages. It recommends layers: technical measures that stop messages reaching people, help to identify and report suspicious ones, protections for the cases that get through and a quick response. It also warns that a culture of blame discourages reporting. A person who fears punishment will wait, hoping nothing happens, and that delay is what turns a mistake into a loss.

Make reporting easy: one address or one phone number, with a fast, grateful reply. Measure how often and how quickly suspicious messages are reported, not only how many people click. Keep training short, frequent and fitted to roles: payment fraud for the bursar, telephone pretexts for the front desk, account takeover for tutors. If simulated phishing is used, use it to learn what needs fixing, never to embarrass anyone.

## Protecting families

Parents are targets too, often through messages that appear to come from the centre. Tell every family, in writing and more than once, how the centre will contact them and what it will never do: it will never ask for passwords or codes, never announce a new payment account by text and never demand same-day payment to avoid penalties. Offer one fixed way to pay, print it on every invoice and give a number to call to check anything unusual. When a fraudulent message is reported, warn all families quickly. A parent who has heard the warning is far harder to deceive than one who has not.

## Knowing whether it works

| Measure | What it shows |
|---|---|
| Suspicious messages reported each month | Whether people notice and feel safe to speak |
| Time from arrival to first report | How quickly others can be warned |
| Payment changes verified by call-back | Whether the rule is actually followed |
| Sensitive requests refused and escalated | Whether staff feel backed when they refuse |

A fall in reports is not always good news; it may mean people have stopped bothering. Discuss the figures openly, thank those who reported and describe what changed because of them.

## Insiders and the physical office

Most staff are trustworthy, and good controls protect them too, by making clear that no single person can be blamed or pressured into an irreversible act. Least privilege, separation of duties, prompt removal of access and alerts for unusual bulk downloads limit both error and abuse. Physical habits matter as well: visitors sign in and are accompanied, screens lock, filing cabinets are closed, unneeded papers are shredded and printed class lists are not left on desks. A memory stick found in the car park is handed to the security lead, not plugged in to see whose it is.

## When someone has been deceived

Speed matters. If money has been sent, contact the bank or mobile money provider immediately to ask for it to be stopped or recalled. If a password was entered on a false page, change it from a trusted device and end all sessions, then check for new forwarding rules or recovery addresses. Keep the message as evidence, tell the security lead and report the fraud to the police or the national authority. Then ask, without blaming anyone, which control would have stopped it, and add it. Keep these steps on a single card, with the telephone numbers of the bank and the payment provider, where staff can find it, because nobody thinks clearly while watching money leave an account.

> [!CASE] Arup, 2024
> In early 2024 a member of staff at the Hong Kong office of Arup, an international engineering firm, received a message about a confidential transaction that appeared to come from the company's finance chief in the United Kingdom. According to Hong Kong police accounts, the employee was initially suspicious but then joined a video call on which the finance chief and several colleagues appeared and spoke. The others on the call were deepfakes. The employee made 15 transfers totalling 200 million Hong Kong dollars, about 25 million US dollars, and the deception came to light only after checking with head office. Arup confirmed the fraud in May 2024.

The call looked like verification, but it was part of the attack, arranged by the person making the request. A rule requiring a call back to a number already on file, and a second approver who had not been part of the conversation, would have given the fraud two further places to fail.

## Exercises

1. List every clue in the example message, mark the ones a careful attacker could remove and write the rule that would still stop the payment.
2. Write Meridian's payment verification rule on one page, including who may approve what and what to do when a number cannot be reached.
3. Plan a ten-minute training session for front-desk staff about telephone callers who claim to be parents, officials or technicians.
4. Walk through your home, club or workplace and list three physical weaknesses and a fix for each.
5. Draft the reply a manager should send within ten minutes of a tutor reporting that they typed their password into a suspicious page.

## Summary

Social engineering exploits normal trust, urgency and routine, through email, texts, calls, visits and now synthetic voices and video. Spotting clues helps but cannot be relied on; verification through a separate channel, a second approver and clear rules that apply to everyone do the real work. A culture that welcomes reports, practical training for each role and attention to the physical office complete the defence, and a fast, calm response limits the damage when deception succeeds.
