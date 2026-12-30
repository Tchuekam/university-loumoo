---
title: Email and Messaging
summary: Earning permission to write to people, sending what they value, reaching the inbox and measuring honestly what follows.
practice: 180
objectives:
  - Collect and record consent properly and make leaving easy.
  - Plan welcome, reminder and newsletter messages that serve the reader.
  - Explain SPF, DKIM and DMARC and the main sender requirements of large mail providers.
  - Follow the rules of business messaging applications for starting conversations.
  - Read delivery, open, click and unsubscribe figures with their limits in mind.
terms:
  - term: Opt-in
    definition: A clear act by which a person agrees to receive messages from a business.
  - term: Double opt-in
    definition: A sign-up in which the person confirms their address by responding to a first message before being added.
  - term: Transactional message
    definition: A message needed to carry out a purchase or account action, such as a receipt or a delivery notice.
  - term: Deliverability
    definition: The likelihood that a message reaches the inbox rather than being rejected or filed as spam.
  - term: Sender authentication
    definition: Technical records and signatures that let a receiving service check that mail really comes from the domain it claims.
  - term: Segmentation
    definition: Sending different messages to groups of recipients according to what is known about them.
  - term: Bounce
    definition: A message that could not be delivered, for example because the address does not exist.
sources:
  - gmail-sender
  - gmail-sender-faq
  - whatsapp-policy
  - apple-mpp
  - obama-email
  - planet49
quiz:
  - q: Which is a valid way to obtain permission to send marketing email?
    options:
      - Adding every address collected at a trade fair without saying so
      - Buying a list of addresses
      - Asking people to tick an empty box that says what they will receive
      - Ticking the box for them and letting them untick it
    answer: 2
    why: Consent should be a deliberate act with a clear description of what will be sent.
  - q: What is the purpose of SPF, DKIM and DMARC?
    options:
      - To make messages more colourful
      - To let receiving services check that mail really comes from the sender's domain
      - To compress attachments
      - To translate messages
    answer: 1
    why: These records authenticate the sending domain and tell receivers what to do with mail that fails.
  - q: Under Google's rules for Gmail, what must bulk senders of marketing messages offer?
    options:
      - A telephone helpline open all night
      - A one-click way to unsubscribe
      - A printed letter on request
      - A discount in each message
    answer: 1
    why: Senders of more than 5,000 messages a day must support one-click unsubscribing and act on it promptly.
  - q: Why have open rates become unreliable as a measure?
    options:
      - Email is no longer opened on telephones
      - Open rates are illegal to measure
      - Some mail apps load images in the background, so opens are recorded without anyone reading
      - Only spam is counted
    answer: 2
    why: Features such as Apple's Mail Privacy Protection load remote content privately, which hides whether a person opened the message.
  - q: When may a business usually send a free-form message on the WhatsApp Business Platform?
    options:
      - Only on weekdays
      - At any time to any number it has found
      - Within 24 hours after the person last wrote to the business
      - Never
    answer: 2
    why: Outside that window the business must use an approved message template, and it needs the person's consent.
---

Email and messaging are the channels a business controls most directly. No feed decides which subscribers see a message, and the cost of sending one more is small. Those strengths are exactly why they are abused. A message the reader did not ask for, or one that wastes their attention, is deleted, reported or blocked, and each report makes the next message less likely to arrive. The work is to earn permission and then to deserve keeping it.

## Email or messaging?

Both reach people directly, and each suits different moments. Choose by what the customer prefers and by what the message needs.

| Consideration | Email | Messaging apps |
|---|---|---|
| Best for | Longer explanations, receipts, newsletters | Short updates, questions, confirmations |
| Feels | Expected in business; easy to ignore | Personal; unwanted messages feel intrusive |
| Replies | Less frequent | Frequent, and expected quickly |
| Lasting record | Easy to search and keep | Often lost in long chats |
| Setup | Domain records and a sending service | A telephone number or business account |

Many businesses use both: messaging for orders and delivery, email for guides and monthly news. Ask each customer which they would like, and honour the answer.

## Permission comes first

Send marketing messages only to people who have agreed to receive them. This is the law in many places and, everywhere, the basis of a list that works. A clear **opt-in** states who will write, what kind of messages will come, how often and how to stop. The person takes a deliberate action, such as ticking an empty box or sending a message that says "yes". Silence, a box ticked in advance or the fact that someone once bought something is not enough where consent is required. In 2019 the Court of Justice of the European Union held in the Planet49 case that a pre-ticked box did not give valid consent to storing cookies, and the same reasoning about active agreement applies under the European data protection regulation to marketing consent.

Some laws allow limited messages to existing customers about similar products without fresh consent, provided they can refuse easily. The rules differ, so check what applies where your customers are.

Keep a record of when and how each person consented and what they were told. Do not buy lists. The people on them did not choose you, many addresses are stale, and complaints from them can stop your messages reaching everyone else. With **double opt-in**, a new subscriber confirms by responding to a first message, which keeps out mistyped and malicious sign-ups at the cost of some who never confirm.

## Building a list worth having

Ask at the moments when interest is real: on the order confirmation, on a page about brewing, at a tasting, on a card in the parcel. Offer something useful in exchange, such as the guide to storing coffee, and say plainly that signing up brings messages as well. A list of 300 people who want the messages is worth more than 3,000 who were gathered by a competition and have forgotten why. Ask only for what you will use. A first name and an address or number are usually enough; every extra field reduces sign-ups and adds data to protect.

## What to send

Messages serve different purposes, and the law often treats them differently.

| Kind | Example | Timing |
|---|---|---|
| Transactional | Order received, payment, delivery day | As events happen |
| Welcome | Who we are and how to get the most from a first bag | Soon after sign-up |
| Reminder | Your delivery is on Friday; reply to change it | Before the event |
| Newsletter | One brewing tip and one story from a farm | Regularly, at a stated rhythm |
| Offer | A seasonal gift box with an end date | Occasionally |
| Win-back | We have not heard from you; is something wrong? | After a long silence |

**Transactional messages** are needed to carry out a purchase and are generally expected. Do not turn a delivery notice into a sales pitch, since it erodes the trust that makes people read it.

## A welcome that helps

The first weeks after a sale decide whether there will be a second. A short sequence, sent automatically or by hand, can guide a new customer.

```diagram
type: timeline
title: Nkam's first month with a new customer
caption: Each message answers the question the customer is likely to have at that moment.
events:
  - time: Day 0
    label: Confirmation
    detail: What was ordered, delivery day, how to change it
  - time: Day 3
    label: Getting the best cup
    detail: Ratio, grind and water, with a short video
  - time: Day 10
    label: Ask how it is
    detail: A real question, with someone ready to reply
  - time: Day 24
    label: Before you run out
    detail: Reorder or start a monthly delivery
```

The day-24 message comes from the data in Chapter 2: the middle gap between orders was 28 days, so a reminder a few days earlier arrives while there is still coffee in the tin. Watch what people do after each message and adjust the timing.

**Segmentation** sends different messages to different groups. A new buyer, a subscriber, an office manager and someone who stopped ordering three months ago need different things. Start with two or three segments that change what you would say, not twenty that change nothing.

## Writing messages people read

In a crowded inbox, the sender's name and subject line decide whether a message is opened. Use a name people recognise and a subject that says what is inside, such as "Your Friday delivery: change the day?" rather than "Exciting news!". Put the point in the first two lines, which many apps show as a preview. Keep to one main idea and one action. Make text readable on a small screen, with a plain-text version and images that carry alternative text. Say why the person is receiving the message and how to stop.

> Subject: How to get a sweeter cup
>
> Hello Awa, if your coffee tastes sharp or bitter, try 10 g per cup and water just off the boil. Reply with a photo of how you brew and we will suggest one change. You are receiving this because you asked for our brewing tips. Reply STOP to end them.

## Getting into the inbox

Large mail providers reject or filter mail that they cannot trust, so **deliverability** depends on technical setup as well as on behaviour. **Sender authentication** uses records in your domain's settings. SPF lists the servers allowed to send for the domain. DKIM adds a signature that receivers can verify. DMARC tells receivers what to do when checks fail and can request reports.

```text
; illustrative DNS records for example.com
example.com.        TXT "v=spf1 include:_spf.mailprovider.example ~all"
_dmarc.example.com. TXT "v=DMARC1; p=none; rua=mailto:dmarc-reports@example.com"
; DKIM: a public key published at selector._domainkey.example.com
```

The exact values come from the email service you use. A common path is to start DMARC at `p=none`, which only reports, confirm that all your legitimate mail passes and then tighten the policy.

Since February 2024, Google has required anyone sending to Gmail addresses to authenticate with SPF or DKIM, among other rules. Those sending more than 5,000 messages a day must use SPF, DKIM and DMARC with a From address that matches the authenticated domain, offer one-click unsubscribe for marketing messages and honour it within 48 hours, and keep the rate of messages reported as spam low: Google advises staying below 0.1 per cent and never reaching 0.3 per cent. Other providers have similar expectations, and a small sender benefits from following the stricter rules too.

A rate of 0.3 per cent is just 3 complaints in 1,000 messages. Send to people who want the mail, stop sending to those who never respond and make leaving easier than complaining.

## Did the reminder work?

A business can learn from its own messages if it keeps a comparison. Suppose Nkam picks 200 customers who last ordered about three weeks ago and, at random, sends the reminder to 100 of them and nothing to the other 100. Two weeks later, 46 of the reminded customers and 38 of the others have ordered again.

The difference is 8 points, which looks encouraging. With groups of this size, though, chance alone can easily produce gaps of this kind: a rough 95 per cent range for the true difference runs from about 6 points worse to 22 points better. The sensible conclusion is that the reminder may help and that more customers or more weeks are needed. Chapter 11 shows how to calculate such ranges and how many people a test needs. The comparison group matters even so. Without it, all 46 orders would have been credited to the message, although many of those customers were about to reorder anyway.

Choose the two groups by chance, not by convenience. Sending the reminder to the customers who reply most often would make it look far better than it is.

## Reminders and second chances

Reminders work best when they help. State what is coming or what is running low, make the action a single reply or tap and offer a way to change or skip. "Your coffee is due Friday. Reply 1 to confirm, 2 to move to Tuesday, 3 to skip" respects the customer's time.

A win-back message after a long silence should sound like a person asking, not a shop pleading: "We have not sent you coffee since August. Was something wrong with the last bag, or have your habits changed?" The answers, even the unwelcome ones, are valuable research. Offering a discount first teaches customers to disappear in order to be tempted back. If no reply comes, let them go and stop writing.

## Testing at scale

> [!CASE] Subject lines that raised money
> During the 2012 United States presidential election, Barack Obama's campaign sent fundraising email to a very large list and tested many versions of each message on small samples before sending the best to everyone else. In one reported test, the subject line "I will be outspent" beat 17 other versions and went on to raise about 2.6 million dollars; other reports give a slightly lower figure for that message. The campaign found that its own staff often could not predict which subject lines would do best.
>
> The lesson is not to copy the subject line. It is that opinions about wording are weak evidence and that testing works when a list is large enough to show real differences. A list of 300 people cannot run such a test; it can still try clear alternatives and learn from replies.

## Messaging applications

In many places, customers would rather send a message than an email. Personal messaging apps and their business versions suit one-to-one conversation, order confirmations and reminders. Larger senders use business platforms with stricter rules. On the WhatsApp Business Platform, a business may reply freely within 24 hours after a customer's last message; outside that window it must use a template approved in advance, and it needs the person's opt-in, which must name the business. Every request to stop must be honoured. Read the current policy before building a process around it, since terms change.

Even where no platform enforces it, behave as if these rules applied. A promotional message to a personal number feels more intrusive than an email. Send rarely, at reasonable hours, only to those who asked and with an easy way to stop. Do not add people to group chats without their agreement, where strangers can see their numbers.

## Measuring messages

| Measure | What it shows | Caveat |
|---|---|---|
| Delivery rate | Share that reached the recipient's service | Says nothing about the inbox or spam folder |
| Open rate | Share apparently opened | Inflated or hidden by privacy features |
| Click rate | Share who clicked a link | Some security tools click links automatically |
| Reply rate | Share who answered | Strong for messaging, but takes staff time |
| Unsubscribe and complaint rates | How many wanted less | The most honest signals of fatigue |
| Orders per recipient | What the message contributed | Some would have ordered anyway |

Apple's Mail Privacy Protection, introduced in 2021, loads images and other remote content privately and prevents senders from learning whether a message was opened. Open rates are therefore a rough guide at best. Judge by clicks, replies and orders, and compare with a group that did not receive the message where the list is large enough.

## Keeping the list healthy

Remove addresses that bounce, respect unsubscribes at once and, after a long period of silence, send one message asking whether the person still wants to hear from you, then stop if there is no reply. A smaller list that responds is better for deliverability than a large one that ignores you. Protect the list as personal data: limit who can export it, keep it in one system and delete what you no longer need.

## Exercises

1. Write the sign-up wording and checkbox text for a business, stating who will write, what, how often and how to stop.
2. Draft a four-message welcome sequence with the day and purpose of each.
3. Rewrite three vague subject lines so that each says what is inside.
4. Look up the SPF record of a domain you control, or explain what each part of the example record means.
5. A message to 800 people brought 2 spam complaints. What is the complaint rate, and what does Google's guidance suggest?

## Summary

Write only to people who agreed, record that agreement and make leaving easy. Send messages that serve a purpose at the moment they are needed, segment only where it changes what you say and keep each message clear. Authenticate your domain and follow large providers' sender rules, and follow messaging platforms' rules on consent and timing. Treat open rates with caution, judge by action and keep the list small enough to be wanted.
