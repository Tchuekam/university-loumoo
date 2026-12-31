---
title: Testing Ideas Before Building Them
summary: Finding the assumptions an idea depends on and checking the riskiest ones cheaply with prototypes, manual trials and usability tests.
practice: 180
objectives:
  - List the assumptions behind a solution and choose which to test first.
  - Match a testing method to the risk it can reduce.
  - Run a small usability test and record the problems by severity.
  - Set the result that would count as success before a test begins.
terms:
  - term: Prototype
    definition: A rough version of something, made to learn from before the real thing is built.
  - term: Fidelity
    definition: How closely a prototype resembles the finished product in appearance and behaviour.
  - term: Concierge test
    definition: Delivering a service by hand to a few customers, openly, to learn whether they want it and what it involves.
  - term: Wizard of Oz test
    definition: A trial in which the service appears automated to the user but is carried out by people behind the scenes.
  - term: Usability test
    definition: Watching representative users attempt tasks with a product or prototype to find where they struggle.
  - term: Riskiest assumption
    definition: The assumption that would matter most if false and that has the least evidence behind it.
  - term: Success criterion
    definition: A result, stated before a test, that would count as support for an assumption.
sources:
  - nng-five
  - wand-butterfly
  - svpg-risks
  - gov-alpha
quiz:
  - q: Which assumption should be tested first?
    options:
      - The one that is easiest to test
      - The one about colour and layout
      - The one the director mentions most often
      - The one that is most important to the idea and has the least evidence
    answer: 3
    why: Effort should go where being wrong would cost most and where the team knows least.
  - q: In a concierge test, what do customers know?
    options:
      - That a computer runs everything
      - Nothing, since deception is required
      - The exact code of the future system
      - That the service is being delivered by hand
    answer: 3
    why: The concierge method is open about the manual work, which also lets the team learn from conversation.
  - q: According to Jakob Nielsen's argument, why test with about five users at a time?
    options:
      - Five users always find every problem
      - Statistics require exactly five
      - Each added user reveals less that is new, so several small rounds with fixes between them work better than one large study
      - Larger groups are forbidden
    answer: 2
    why: The model shows sharply diminishing returns, and fixing and retesting finds more than testing many at once.
  - q: During a usability test a participant struggles. What should the observer do?
    options:
      - Explain the correct way at once
      - End the session
      - Ask them to think aloud and let them try, noting where they stall
      - Praise them for good answers
    answer: 2
    why: Help hides the problem that the test exists to find.
  - q: A team decides after a trial that the result was good enough. What is the weakness?
    options:
      - Trials cannot give results
      - The bar was set after seeing the result, so almost any result can be made to look like success
      - Results should never be interpreted
      - A trial must have at least a thousand users
    answer: 1
    why: Stating the threshold beforehand protects against rationalising.
---

The reservation idea now rests on a stack of beliefs. Passengers must want to pay before the day. They must be able to do it on a basic telephone. Mobile money confirmations must arrive quickly enough to hold a seat. Clerks must honour a reservation when a walk-in passenger is standing at the window. Some of these are probably true. The team does not know which, and building the whole system to find out would be the most expensive way of learning.

## From solution to assumptions

An **assumption** is something that must be true for a solution to work. Breaking a solution into its assumptions turns a vague worry into a list that can be checked. The four risks from Chapter 1 are a useful prompt.

| Assumption | Risk | What would show it |
|---|---|---|
| Frequent travellers will pay before the day to be sure of a seat | Value | People pay real money in advance |
| Passengers can reserve on a basic telephone | Usability | Participants complete the steps unaided |
| Payment confirmation arrives within a minute or two | Feasibility | Timings from real payments |
| Clerks will refuse a walk-in rather than give away a held seat | Viability | Behaviour at the counter on a busy Friday |
| Payment fees leave the fare worth selling | Viability | Calculation using the provider's charges |
| The company may hold passenger records for this purpose | Viability | Advice on the rules that apply |

The team places each on a grid: how badly would the idea fail if it were false, and how much evidence is there already? The assumptions that are both important and unsupported go first.

```diagram
type: matrix
title: Which assumptions to test first
caption: Spend effort on beliefs that matter a great deal and rest on little evidence.
x: Evidence so far
y: Importance if false
columns: ['Little', 'Strong']
rows: ['High', 'Low']
cells:
  - label: Test now
    detail: Passengers will pay ahead. Clerks will honour holds.
  - label: Keep watching
    detail: Passengers want certainty on Fridays.
  - label: Test when cheap
    detail: Preferred message wording.
  - label: Leave alone
    detail: Passengers can read a short text message.
```

## Choosing a test

Each method buys a different kind of knowledge at a different price. Cheap methods should come first, since they can kill an idea before expensive ones are started.

| Method | What it can show | Typical cost |
|---|---|---|
| Desk research and calculation | Whether fees, rules or costs rule the idea out | Hours |
| Paper prototype | Whether the steps make sense | A day |
| Clickable prototype | Where people stumble in a screen flow | A few days |
| Concierge test | Whether people will pay and what the service involves | A few weeks of manual work |
| Fake door | How many would ask for something that does not yet exist | Small, but ethically delicate |
| Technical spike | Whether an uncertain part can be built | Days of engineering |
| Pilot release | How the real thing behaves with real users | Weeks or months |

The alpha phase in British public-sector practice is devoted to this kind of work: trying different solutions to the problems found earlier and deciding which are worth taking further.

## Prototypes and fidelity

A **prototype** exists to be learned from and discarded. The less it resembles a finished product, the more willing users are to criticise it and the more willing the team is to change it. Sketches on paper, or messages typed by hand into a phone, are enough to test whether a sequence of steps makes sense. High **fidelity** is worth its cost when appearance or speed is itself what is being tested.

A trap is to fall in love with the prototype. A polished demonstration can persuade a director that a product is nearly finished when nothing behind it works, and can make the team defend what they spent time on. Say clearly what a prototype is for and what it cannot show.

## Testing value by hand

The fastest way to learn whether people will pay is to let them pay. For two Fridays Brenda runs a **concierge test** on the 17:00 departure. A poster at the agency and a few words from the clerks invite passengers to reserve by telephoning or sending a message to a company number. Brenda writes each name in a single list, asks the passenger to pay the full 5,000-franc fare by mobile money to the company's merchant account, and sends a confirmation with a short code. At the coach door a clerk checks codes against the list.

The first Friday brings 23 reservations, the second 41: 64 in total, of which 59 travel and 5 do not. The numbers are small, but each is a payment, which is stronger evidence than any survey. The manual work also teaches things no plan contained. Each reservation takes about six minutes of Brenda's time. Several passengers reply to the confirmation with questions about luggage. One pays for a neighbour. Two want to move to a later coach and Brenda has no rule for it.

A concierge test is open: people know a person is handling their request. A **Wizard of Oz** test hides the person behind what looks like a machine, which is useful for testing how people behave with automation, but it needs care, since passengers should never be led to rely on a service that cannot keep its promise.

A **fake door** offers something that does not yet exist, such as a button for a feature, to count how many try it. It can measure interest cheaply, and it can also mislead and annoy. If used, the person who steps through should be told at once that it is not available, and money should never be taken for something that will not be delivered.

## Testing usability

While the concierge test runs, Yannick tests the message steps on paper. A **usability test** asks representative users to attempt realistic tasks while an observer watches. For each session he reads a task: "You need to be on the 17:00 coach to Yaoundé on Friday. Show me what you would do." He hands the participant a sheet that stands for the phone screen, turns over the next sheet in response to what they write, asks them to say what they are thinking and does not help.

With five passengers, including two who use only basic telephones, three do not understand the words "departure code" and two type the payment number wrongly. Yannick replaces the code with a numbered list of departures and, where the mobile money service allows it, a payment request sent to the passenger's own telephone, so that nobody types a merchant number.

Jakob Nielsen argued that about five users are enough for a round of this kind of qualitative testing, provided the team fixes problems and tests again. His model assumes that each user finds some share of the problems, which averaged about 31 percent across the studies he and Thomas Landauer examined. The share found by *n* users is then

$$
P(n) = 1 - (1 - 0.31)^n
$$

so five users find about 84 percent, and each further user mostly repeats what has been seen. The result is a guide, not a law. It applies to finding problems, not to measuring rates, and groups who behave differently, such as clerks and passengers, need their own participants.

Record each problem with how often it happened and how bad it was. A problem that stops someone completing the task is serious even if only one person met it; one that causes a moment's hesitation can wait.

## Running a session well

A usability session is simple to run badly. Recruit people who resemble the users and have not seen the product; a colleague who knows the plan will find no problems. Explain that the product is being tested and not the person, say that they may stop at any time and ask permission before recording. Give tasks as goals in the participant's own terms, not as instructions that reveal the path: "reserve a seat for Friday evening" rather than "press 1 to reserve".

Ask participants to say what they are thinking as they go. When they stall, wait, then ask what they expected to happen. Answer questions with a question, such as "what would you try?" Take notes of what they do and say, separately from what you believe it means. Two observers will disagree usefully, especially if one watches the hands and one listens to the words.

Afterwards, list each problem and give it a severity, so that the team fixes what matters first.

| Severity | Meaning | Example |
|---|---|---|
| Critical | The person cannot finish the task | A traveller cannot work out how to pay |
| Serious | They finish only with difficulty or a wrong turn | A code is typed twice before it is accepted |
| Minor | They hesitate but recover alone | The word "hold" needs a moment's thought |

Fix the critical and serious problems, then test again with new people. A change meant to help can introduce a new problem, and only a second round will show it.

## Decide what success means first

Before each test, write the result that would count as support. For the concierge test Brenda and the trio agree: at least thirty paid reservations across two Fridays, at least eight in ten reservers travelling and no seat promised twice. For the paper test: four of five participants complete a reservation without help after one round of changes. Stating the bar in advance stops the team from deciding, after the fact, that whatever happened was encouraging.

> [!CASE] The ballot that nobody could read
> In the 2000 United States presidential election, Palm Beach County in Florida used a "butterfly" ballot: candidates' names were printed on two facing pages, with a single column of punch holes down the middle. The county's elections supervisor later explained that she had wanted the print large enough for the county's many elderly voters. On the day, many voters said they were confused. Researchers led by Jonathan Wand later concluded that the layout caused more than 2,000 Democratic voters to vote by mistake for Pat Buchanan, a number larger than George W. Bush's certified margin of 537 votes in the state. A small test in which a handful of older voters tried the real layout might well have revealed the confusion before it mattered. The designer's intention was good. The evidence about how people would use the design was missing.

## Recording what you learn

A test that lives only in memory is soon remembered as proving whatever people now believe. A one-row record for each keeps it honest.

| Assumption | Method | Success set in advance | Result | Decision |
|---|---|---|---|---|
| Travellers will pay to hold a seat | Concierge trial on the Friday 17:00 | At least 30 paid across two Fridays and 8 in 10 travel | 64 paid, 59 travelled | Build the first version |
| People can follow the message flow | Paper prototype with five passengers | 4 of 5 finish unaided after one round of changes | First round: departure codes confused three | Use a numbered list, send the payment request and test again |

The record also shows what was not tested. Nothing above says whether the seat count will stay right when two clerks sell at once, or whether people will reserve in the wet season. Writing the gap down is better than assuming the answer.

## When tests say no

Some assumptions fail. A test that shows that few passengers will pay ahead is a success of the method, because it was found for the price of two Fridays of work. Decide in advance what the team will do then: change the solution, choose another opportunity or stop. Passing tests do not remove all risk either. Behaviour in a small, attentive trial may differ from behaviour once the novelty wears off and the person handling requests is no longer Brenda.

## Exercises

1. Break an idea you know into six assumptions, one or two for each of the four risks, and place them on the importance and evidence grid.
2. Design a concierge test for a meal-ordering service: who you would invite, what you would do by hand and what would count as success.
3. Draw the screens or messages of a simple task on paper and test them with three people without helping. Record problems by severity.
4. Calculate the share of problems found by one, three and seven users with the formula above, and comment on the gain from each.
5. Describe a fake door test for a feature, including exactly what you would tell a person who tried it.

## Summary

Every solution rests on assumptions, and the ones that matter most and are least supported deserve testing first. Cheap methods come before expensive ones: calculations, paper, manual service, then software. A concierge test shows whether people will pay; a usability test shows where they stumble; five users per round find most usability problems if the team fixes and retests. Fake doors and simulated automation demand honesty toward the people involved. Set the success criterion before looking at the results, and treat a failed assumption as information bought cheaply.
