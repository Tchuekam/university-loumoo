---
title: Understanding Users
summary: Learning what people actually do and why, through interviews, observation, existing records and the idea of the job a product is hired to do.
practice: 150
objectives:
  - Choose between interviews, observation and existing data for a given question.
  - Write interview questions that ask about past behaviour and avoid leading the answer.
  - Describe the job a customer is trying to get done, including its circumstances.
  - Turn notes into findings that are separated from interpretation and tied to evidence.
terms:
  - term: Qualitative research
    definition: Study of how and why people behave, usually with a small number of people in depth.
  - term: Quantitative research
    definition: Study that measures how much, how often or how many across a larger number of cases.
  - term: Leading question
    definition: A question whose wording suggests the answer the asker expects.
  - term: Jobs to be done
    definition: A way of describing demand as the progress a person is trying to make in a particular circumstance.
  - term: Persona
    definition: A short, composite description of a type of user, built from research and used to keep decisions grounded.
  - term: Workaround
    definition: An improvised way of getting something done that the current product or service does not support.
  - term: Sampling bias
    definition: A distortion that arises when the people studied differ in important ways from the people the conclusions are about.
  - term: Affinity sorting
    definition: Grouping individual observations by similarity so that patterns become visible.
sources:
  - hbr-jtbd
  - hbs-milkshake
  - gov-discovery
quiz:
  - q: Which question is most likely to give reliable information?
    options:
      - Would you use a booking service if we built one?
      - Do you agree that the queue on Fridays is terrible?
      - How much would you pay for a feature that saved you time?
      - Tell me about the last time you travelled to Yaoundé on a Friday.
    answer: 3
    why: It asks about a real past event, so the answer describes behaviour rather than a guess or politeness.
  - q: What did the milkshake research attributed to Christensen and colleagues suggest?
    options:
      - Demographic segments predicted purchases almost perfectly
      - Customers wanted more flavours above all else
      - Morning buyers wanted something to fill a dull commute, a purpose that age or income did not reveal
      - Milkshake sales depended only on price
    answer: 2
    why: The circumstance and purpose of the purchase explained it better than the buyer's characteristics.
  - q: A researcher interviews only passengers who are waiting calmly at midday on a Wednesday about Friday queues. What is the main weakness?
    options:
      - Interviews cannot be used for transport
      - The sample leaves out the people who suffered most or gave up
      - Wednesday answers are always dishonest
      - The sample is too large to analyse
    answer: 1
    why: Those who travel at quiet times may differ sharply from those affected by the problem, a form of sampling bias.
  - q: Why is a workaround worth noticing?
    options:
      - It shows the customer is breaking rules and should be stopped
      - It shows that someone cares enough about a need to spend effort on it
      - It proves no new product is needed
      - It is always the best solution to copy
    answer: 1
    why: Effort already spent is strong evidence that the need is real.
  - q: Which note is an observation rather than an interpretation?
    options:
      - A woman asked twice whether the 17:00 coach was full, then left at 16:40
      - The queue is badly managed
      - People want an app
      - Passengers dislike the clerks
    answer: 0
    why: It records what was seen and said, without a judgement about what it means.
---

Before Brenda draws a screen, she wants to know what happens to a passenger on a Friday. The director believes people leave because the queue is long. The clerks say people leave because the coaches fill up. A passenger might say something else again: that she cannot carry 5,000 francs in cash safely, or that her meeting on Monday is too important to leave to chance. Each explanation points to a different product. Only contact with users can tell them apart.

## Why research before building

A team can learn what users need in two ways. It can ask and watch before building, or it can build and see whether anyone uses the result. The second way is more expensive by a wide margin, since it pays for design, engineering and release before it pays for the lesson. Research is a cheaper way to be wrong.

Research does not tell a team what to build. Passengers cannot be expected to design a booking service, and asking them to will produce a list of features copied from things they have seen. What they can do, better than anyone, is describe their own lives: what they were trying to do, what got in the way, what they did instead and what it cost them. The team turns that into solutions.

Two families of method are used. **Qualitative** methods, such as interviews and observation, explain how and why something happens, with a small number of people in depth. **Quantitative** methods, such as counting records or running surveys, measure how often and how much. They answer different questions, and a finding is strongest when both agree.

| Question | Method that suits it | What it cannot tell you |
|---|---|---|
| Why do people leave the queue? | Interviews and observation | How many people do so in a month |
| How many are turned away on Fridays? | Counting at the counter for several weeks | Why they chose to leave |
| Which steps do people fail to complete? | Watching them try, and event records | Whether they wanted the result |
| Do passengers prefer paying in advance? | Offering it and seeing who pays | What they would do at another price |

## Interviews

An interview is a conversation with a purpose. Its chief danger is politeness. People want to be agreeable, so a question such as "Would you use an app to book your seat?" gets a yes that costs the speaker nothing. Questions about the future ask for guesses, and questions about opinions invite the respondent to please.

Questions about the past do better. "Tell me about the last time you travelled to Yaoundé on a Friday" produces a story with a time, a place, a sequence of actions and, usually, a complaint. Follow-up questions dig into it: "What happened next?", "What did you do then?", "Had that happened before?". The interviewer mostly listens. Silence after an answer is useful, because people often add the important detail while filling it.

> [!EXAMPLE] The same topic, asked two ways
> **Leading:** "The queues here are terrible, aren't they? Would you pay a bit extra to skip them?"
> **Open:** "Walk me through your last trip from the moment you left home." Then: "At what point did you know you would get on that coach?"
> The first pair of questions supplies the complaint and the solution. The second lets the passenger reveal whether certainty matters to her at all, and when.

A few habits improve any interview. Ask about one thing at a time. Do not explain the product idea until the end, if at all, because once the person knows what you hope to hear, the answers bend. Record with permission and say what the recording is for. Where possible, take a colleague, so that one person can listen while the other writes. Note exact words when they are striking, since a passenger's own phrase ("I sleep badly on Thursdays") carries more than a summary.

Interviews also have limits. People misremember, simplify and give reasons after the fact. They cannot reliably say what they will pay. Treat a single interview as a source of ideas about what might be true, not as proof.

## Observation

People often cannot describe what they do without thinking. A passenger will not mention that she sends her nephew to hold a place in the queue, because to her it is just what one does. An observer sees it.

Brenda and Yannick spend two Fridays and a Tuesday at the Douala agency. They stand where they can see the counter without blocking it, explain to the clerks why they are there, and write down what happens with times attached. They watch a man count coins twice, a clerk tick seats on a sheet of paper and then telephone a colleague to ask whether the 17:00 coach is full, and two passengers discover that they hold tickets for the same seat. None of these would have come out of a question.

Look especially for **workarounds**: the notebook kept beside the official system, the friend inside who holds a seat, the call to the driver. A workaround shows that someone already cares enough about a need to spend effort on it, and it hints at what a solution must do at least as well.

Observing people carries duties. Tell them who you are and why you are there when it is practical, keep names out of notes unless they are needed, and do not photograph faces without consent. Chapter 13 returns to the handling of personal data.

## Records the organisation already has

Before collecting new information, look at what exists. Sales records show which departures sell out and how early. Complaints show what annoys people enough to report. Messages to a support line show where the service confuses them. If there is a digital product already, records of actions taken inside it show where people stop.

At Sanaga the records are thin: carbon copies of tickets and a clerk's sheet for each departure. Brenda photographs a month of sheets and types them into a spreadsheet. It shows that the Friday departures between 14:00 and 19:00 are almost always full and that Tuesday and Wednesday mid-morning coaches often leave with half their seats empty. It cannot show how many people were turned away, because nobody wrote that down. A gap in records is itself a finding: the company has been deciding how many coaches to run without knowing how many customers it loses.

## The job the customer is trying to get done

A useful way to organise what research reveals is to ask what job the customer is hiring a product to do. The phrase is associated with Clayton Christensen and colleagues, who argue that describing customers by age, income or other attributes tells a company little about why they buy, and that the circumstance and the progress sought tell much more.

> [!CASE] The milkshake and the morning drive
> A fast-food chain wanted to sell more milkshakes. It had studied the customers who bought them, grouped them by type and improved the drinks according to what those groups said they wanted, without much effect. A researcher working with Christensen then watched the restaurant for a day and asked buyers what they had wanted the milkshake to do for them. Many sales came early in the morning, to people alone who took the drink away. Their purpose was to get through a long, dull drive and stay full until mid-morning. A milkshake did this well: it took time to drink through a thin straw and fitted a cup holder. Its rivals for that job were bananas, pastries and boredom, more than other restaurants' milkshakes. Parents buying a treat for a child in the afternoon had a different job, so one "improved" milkshake could not serve both. The lesson drawn was to design around the job, for example by making the morning drink quicker to buy, and not around an average customer.

The case has been retold many times and simplified along the way, and it should be read as an illustration of a method more than as a controlled study. The method is sound: describe the situation, the progress wanted and what the person uses now.

A job statement can follow a simple pattern: when something happens, I want to make some progress, so that some result follows. For Sanaga's frequent traveller it might read: "When I must be in Yaoundé for work on Monday, I want to know by Friday morning that I will travel that day, so that I can plan my time instead of waiting at the agency." Note what it does not mention: apps, seats or payment. Those belong to solutions.

## Who to talk to, and how many

Research conclusions apply to the people who resemble those studied. If Brenda interviews only the passengers who are waiting calmly at midday, she will miss those who gave up and left, who are the ones that matter most for the Friday problem. This is **sampling bias**, and it creeps in whenever the easiest people to reach are not the right ones.

She therefore interviews thirty passengers across the three days, deliberately including some at the Friday peak, and asks the taxi-park drivers outside what people say when they give up on the coach. Of the thirty, nineteen have at some time arrived to find their intended coach full. Twenty-two use mobile money for something at least weekly. Nine carry a basic telephone that cannot run applications. Twelve travel the route at least twice a month. These are counts from a small, non-random group, so they suggest more than they prove. They are still far better than the company's previous knowledge, which was none.

For interviews, a sensible approach is to continue until new conversations stop producing new kinds of experience, while making sure that each important group is included: weekly commuters, students at the start of term, families at holidays, and the clerks, who are users of any system too.

```diagram
type: flow
title: A small round of user research
caption: Each step feeds the next, and the last step often raises questions that start another round.
steps:
  - label: State the questions
    detail: What decision will the answers inform?
  - label: Choose people and methods
    detail: Include those most affected and least heard.
  - label: Collect
    detail: Watch, ask about the past, gather records.
  - label: Sort observations
    detail: Group similar notes, keeping sources attached.
  - label: State findings
    detail: What is true, how sure we are, what it suggests.
```

## From notes to findings

Raw notes are not findings. A common method is **affinity sorting**: write each observation on its own card, with who said or did it, and move cards into groups that belong together. Name each group with a sentence, not a single word. "Passengers cannot know before arriving whether they will travel" says more than "uncertainty".

Keep three things apart. An **observation** is what was seen or heard. A **finding** is a pattern across observations. An **implication** is what the team might do about it. "Three times in a month two passengers were given the same seat" is a finding. "We need a shared seat register" is an implication that others can challenge. Mixing them lets a preferred solution slip in disguised as a fact.

Teams often write **personas** to summarise types of user. A persona built from research can remind a team that not everyone has a smartphone. A persona invented in a meeting, with a name, a stock photograph and a list of hobbies, can do harm by making guesses look like knowledge. If a persona is used, every claim in it should be traceable to something observed.

Finally, share what was learned in a form that people will read: a page of findings with quotations and counts, including the things that surprised the team. Public-sector guidance in the United Kingdom asks discovery teams to record who the users are and what they are trying to do before anyone starts building, and the habit is as useful for a coach company as for a ministry.

## Exercises

1. Write five questions you might ask a passenger about booking. Then rewrite each so that it asks about something that has already happened.
2. Spend thirty minutes observing a queue or counter, with permission where needed. Record ten observations with times, and mark any workarounds.
3. Write a job statement for someone buying phone credit at a roadside kiosk. List what competes with the kiosk for that job.
4. Interview two people about their last bus or taxi journey without mentioning any product idea. Note where their account differed from what you expected.
5. Take your notes from exercise 2 or 4 and separate them into observations, findings and implications.

## Summary

Research is a cheaper way to be wrong than building. Qualitative methods explain how and why; quantitative methods measure how often and how much. Interviews are most reliable when they ask about specific past events and avoid suggesting answers, observation reveals habits and workarounds that people do not report, and existing records show what has been counted and what has not. The idea of the job to be done describes demand by circumstance and intended progress. Conclusions reach only as far as the sample, so include the people most affected. Keep observations, findings and implications separate, and treat personas as summaries of evidence rather than characters.
