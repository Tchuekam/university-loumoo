---
title: "Trust: Privacy, Accessibility and Honest Design"
summary: Protecting personal data, making a product usable by people with different abilities and devices and refusing designs that push people into choices they did not mean to make.
practice: 130
objectives:
  - Identify the personal data a product holds and justify, limit and delete each item.
  - Apply accessibility requirements and provide alternatives for people with basic devices.
  - Recognise manipulative design patterns and replace them with honest ones.
  - Run a harm review before launch and name who is accountable for the answers.
terms:
  - term: Personal data
    definition: Information about an identified or identifiable person, such as a name, a telephone number or a record of journeys.
  - term: Data minimisation
    definition: Collecting and keeping only the personal data that a stated purpose needs.
  - term: Consent
    definition: A clear and freely given agreement to a stated use, which can later be withdrawn.
  - term: Accessibility
    definition: The degree to which a product can be used by people with different abilities, devices and circumstances.
  - term: Dark pattern
    definition: An interface design that steers or tricks people into choices they would not otherwise make.
  - term: Harm review
    definition: A structured look, before release, at who could be hurt by a product and how to prevent it.
sources:
  - cm-law
  - lex-cm
  - wcag22
  - ftc-amazon
quiz:
  - q: A booking service wants a passenger's national identity number "in case it is useful later". What does data minimisation suggest?
    options:
      - Collect it and store it securely
      - Collect it only from new passengers
      - Do not collect it unless a stated purpose or rule requires it
      - Ask for it but make the field optional without explanation
    answer: 2
    why: Data kept without a purpose creates risk for passengers and the company.
  - q: Under Cameroon's 2024 data protection law as summarised in this chapter, what must generally happen before personal data are processed?
    options:
      - Nothing, if the company is small
      - A public advertisement is placed
      - The passenger must pay a fee
      - Authorisation from the data protection authority, among other requirements such as consent
    answer: 3
    why: The law provides for authorisation from the authority, and consent unless another legal ground applies.
  - q: Which design is a dark pattern?
    options:
      - A clear button to cancel a reservation from the same place it was made
      - A countdown saying only two seats remain when thirty remain
      - An unticked box for optional marketing messages
      - A message that states the price including fees
    answer: 1
    why: It invents urgency to push a decision.
  - q: Why should a sign-in step not depend on memorising or retyping a code where an alternative is possible?
    options:
      - Codes are illegal
      - It creates a barrier for some people with memory or motor difficulties
      - It makes the product more secure
      - It uses too much data
    answer: 1
    why: Accessible authentication avoids demands that some users cannot meet.
  - q: What did Amazon agree to in the 2025 settlement described in this chapter?
    options:
      - To pay 2.5 billion dollars and change how sign-up and cancellation work
      - To close its Prime service
      - To stop selling products online
      - To give every customer a free year
    answer: 0
    why: The settlement included a civil penalty, refunds and design requirements.
---

The system now holds telephone numbers, names, the days people travel and what they paid. A reservation list is a record of who will be on a coach on Friday afternoon, and in the wrong hands it could be used to harass, to sell or to find someone who does not wish to be found. A product manager does not need to be a lawyer or an accessibility specialist, but is responsible for asking the questions early enough that the answers can change the design.

## Trust is part of the product

A booking service asks people to pay before they see the coach. It works only if they believe the seat will be there, the money is safe and the company will not misuse their details. Trust is built slowly and lost quickly, and it shows up in the measures from Chapter 5: people who feel tricked do not come back and tell others not to.

## Personal data and the law

Cameroon adopted Law No. 2024/017 on the protection of personal data on 23 December 2024, with a transition period of eighteen months that ended in June 2026. As summarised by legal firms, it rests on principles that include consent and legitimacy, purpose limitation, proportionality, limits on how long data are kept and security. It provides for authorisation from a Personal Data Protection Authority before data are processed, requires controllers to tell the authority and affected people about breaches and restricts transfers abroad without authorisation.

Rules like these change, and implementing decrees and guidance matter as much as the law itself. A product team should check the current requirements with someone qualified before launch, and should not assume that because data are stored on a clerk's computer or a supplier's server the duty belongs to someone else.

## Collect less

The safest data are the data you never collect. **Data minimisation** asks, for each item, what purpose needs it and how long it must be kept.

| Item | Why it is needed | How long |
|---|---|---|
| Telephone number | Send the code and reminders; refund | Until the journey and any refund are complete, then a short period for disputes |
| Name | Match the passenger at the door | Same as above |
| Departure and seat | Run the service and plan coaches | Kept without names for planning |
| Identity number | None for reservations | Do not collect unless a rule requires it |
| Marketing permission | Send offers | Until withdrawn |

Keep consent for marketing separate from consent for the booking, so that someone can reserve without agreeing to advertisements. Give a way to ask for data to be corrected or deleted, and decide who handles it. Limit who can see the list; a clerk needs the passengers for today, not the whole history.

## Security questions a product manager should ask

Security is engineering work, but the decisions that shape it are often product decisions. A clerk's telephone holds the day's list: what happens if it is lost or left on the counter? Who may see all reservations, and who only today's? Can a clerk change a paid seat without anyone knowing? How long does a message with a code remain useful to someone who reads it over a passenger's shoulder? What does the payment provider hold, and what does Sanaga hold?

Useful answers follow a few ideas. Give each person the least access their task needs, so a clerk sees passengers for today and not the history of the whole company. Give staff individual sign-ins and not a shared password, so that changes can be traced and access removed when someone leaves. Lock and encrypt devices where possible, back up the data and test that the backup can be restored. Ask suppliers who else can see the data and where it is kept. The Cybersecurity Fundamentals course treats these ideas in depth.

## When someone asks, or something leaks

A passenger may ask what you hold about them, or ask you to delete it. Decide in advance how to confirm that the person is who they say they are, who searches, how long you have and what you must keep for other reasons, such as payment records. Without a procedure, the answer depends on which clerk receives the request.

A breach also needs a plan written before it happens. Contain it first, for instance by removing access or changing a password. Establish what data were involved and whose. Tell the authority and affected people as the law requires, plainly and without minimising. Then fix the cause and record what was learned. Silence in the hope that nobody notices usually ends in worse harm to the people concerned and to trust.

## Accessibility

**Accessibility** means people can use the product whatever their eyesight, hearing, movement, memory, literacy or device. The Web Content Accessibility Guidelines group requirements under four ideas: content should be perceivable, operable, understandable and robust. Version 2.2 added, among other things, a minimum target size of 24 by 24 CSS pixels for most controls and requirements about accessible authentication, which avoids making people pass a memory or puzzle test to sign in where an alternative is possible.

For Sanaga many passengers will never see a web page. The same thinking applies to messages: short and in plain French and English, important information first, no dependence on pictures, a way to speak to a person, and time limits long enough for someone who types slowly. A ten-minute hold may be too short for a person who must borrow a telephone to pay; the team should learn this from users and adjust.

Anything shown on a screen or printed should stand out from its background. At level AA the guidelines ask for a contrast ratio of at least 4.5 to 1 for ordinary text, and a poster should also be checked in bright sunlight, where it will actually be read. Colour alone should not carry meaning: a seat shown as red or green also needs a word or symbol.

## Designing with the people most likely to be left out

A test with confident, literate users on new telephones says little about everyone else. Invite people who use basic handsets, who read slowly, who see poorly or who speak a different first language, and watch them use the actual messages. Pay them for their time. Their difficulties often improve the product for all, since a message that works for someone reading slowly on a small screen also works for someone in a hurry.

Keep a human route. A traveller who cannot manage the message flow should be able to reserve at the counter or by calling, without paying more and without being treated as a problem. A service that saves the company time by moving work onto passengers who cannot do it has not been designed for them.

## A notice people can read

Tell people in plain words what you collect and why, at the moment you collect it. A notice sent with the first message might read: "Sanaga keeps your name and number to hold your seat and send your code. We delete them after your journey is complete and any refund is done. Ask at any counter to see or delete them." It is short enough to be read, and every sentence in it must be true of the system.

## Honest design

A **dark pattern** steers people into choices they did not intend: hidden charges revealed at the last step, a box already ticked for an extra, a cancel button that is hard to find or a false claim of scarcity. They can raise a number for a while and cost trust for years.

| Manipulative pattern | Honest alternative |
|---|---|
| "Only 2 seats left!" when 30 remain | Show the real number, or nothing |
| Insurance added by default | Offer it, unticked, with its price |
| Cancel only by calling a number that rarely answers | Release by the same channel used to reserve |
| A large "Yes, protect me" and a tiny "No, I accept the risk" | Two equally clear choices with neutral words |
| Marketing permission bundled with booking | A separate, optional question |

> [!CASE] Amazon Prime and the Federal Trade Commission
> In September 2025 Amazon agreed to pay 2.5 billion dollars, a civil penalty of 1 billion and 1.5 billion in refunds, to settle allegations by the United States Federal Trade Commission. The commission alleged that the company used deceptive interface designs to enrol people in its Prime subscription without their informed consent and made cancelling difficult. Among the required changes were a clear way to decline, clear disclosure of the terms at sign-up and cancellation by the same method used to join. The case shows that the design of a button is not a matter of taste alone when it decides whether people understand what they are agreeing to.

## A harm review before launch

Before a significant launch, the team spends an hour asking who could be hurt and how.

- Who is left out, and what will they do instead?
- What happens to people who lose money, miss a coach or are refused at the door?
- What could someone with access to the data do with it, and what stops them?
- Which incentive could push staff to mislead a passenger, as sales targets did in the bank described in Chapter 5?
- What would we be embarrassed to explain to a passenger or a journalist?

Each answer gets an action and an owner, or a written decision that the risk is accepted and by whom. A review does not remove all risk. It prevents the most predictable harms from being discovered by the people harmed.

## When to push back

Sometimes a request would mislead people or break the law: add a countdown, keep data "in case", hide the refund rule. The product manager's duty is to say what the consequence would be, offer an honest way to reach the underlying goal and, if the request is still insisted on, raise it with someone who can decide. Some things should be declined even when a target is missed as a result. Write down the request, the concern, the alternative offered and the decision, so that responsibility is clear and the question can be reopened with new facts. A product that depends on people not noticing what it does is not a good product.

## Where this leaves the course

Sanaga's service now does something modest and useful: it lets a traveller on a basic telephone know, before leaving home, that there is a seat. Getting there took research, a clear choice, cheap tests, honest measurement, a small release and attention to the people around it. The same sequence will serve a clinic, a school or a shop. The methods matter less than the habit behind them, which is to find out what is true about people before deciding what to build for them. Start the next product the same way: watch someone, write down what you saw and ask what they were trying to do.

## Exercises

1. List the personal data held by a service you use. For each item, write its purpose and how long you think it needs to be kept.
2. Rewrite a registration form, removing every field that has no stated purpose and separating marketing permission.
3. Check a page or message you use against three accessibility points: contrast, target size and alternatives for those who cannot read it.
4. Find a manipulative pattern in a product and design an honest replacement.
5. Run a harm review on an idea with a partner, recording one action and owner for each answer.

## Summary

Trust is a property of the product and depends on design choices. Personal data should be justified, limited, protected and deleted, and Cameroon's 2024 law adds duties that teams must check in their current form. Accessibility is a requirement that covers abilities, languages and devices. Manipulative patterns may move a number and cost far more, as the Amazon settlement showed. A short harm review before launch, with owners for each risk, and the willingness to push back protect the people the product serves.
