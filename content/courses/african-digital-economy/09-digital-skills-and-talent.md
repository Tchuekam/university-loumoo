---
title: Digital Skills and Talent
summary: What digital competence means, how people acquire it, why training and jobs do not always meet and how to compare programmes honestly.
practice: 210
objectives:
  - Describe levels of digital skill and match them to different kinds of work.
  - Compare training programmes by completion, placement and cost.
  - Design a learning plan that combines practice, feedback and evidence of ability.
terms:
  - term: Digital literacy
    definition: The ability to use digital tools safely and effectively for everyday tasks, including finding and judging information.
  - term: Deliberate practice
    definition: Focused practice on specific weaknesses, with feedback, rather than repeating what one can already do.
  - term: Apprenticeship
    definition: Learning a trade by working under experienced practitioners, usually with pay.
  - term: Portfolio
    definition: A collection of real work that shows what a person can do.
  - term: Completion rate
    definition: The share of those who start a course who finish it.
  - term: Placement rate
    definition: The share of learners who obtain relevant work within a stated time.
sources:
  - ifc-skills
  - digcomp
  - jordan-mooc
  - andela-2019
  - andela-cio
  - wb-digital-africa
quiz:
  - q: Which belongs to basic digital literacy?
    options:
      - Designing a distributed database.
      - Spotting a suspicious message and keeping a PIN private.
      - Training a machine learning model.
      - Writing a kernel driver.
    answer: 1
    why: Safety and judgement with everyday tools are foundational.
  - q: A course has a 10 per cent completion rate and 30 per cent of completers find relevant work. What share of those who started found work?
    options:
      - 3 per cent.
      - 30 per cent.
      - 40 per cent.
      - 10 per cent.
    answer: 0
    why: 30 per cent of the 10 per cent who finished is 3 per cent of starters.
  - q: Why can a programme with a high placement rate still mislead?
    options:
      - It may admit only people who would likely have succeeded anyway.
      - Placement is never measured.
      - High rates are impossible.
      - Employers never hire from programmes.
    answer: 0
    why: Selection at entry affects results independently of what was taught.
  - q: What did Andela announce in September 2019?
    options:
      - It would stop all work in Africa.
      - It would cut many junior developers and focus on more experienced ones.
      - It would train only university professors.
      - It would become a bank.
    answer: 1
    why: Demand from clients was for more experienced engineers.
  - q: Which is the strongest evidence of skill for a first job?
    options:
      - A list of videos watched.
      - A working project with code and an explanation of decisions.
      - A long list of technology names.
      - A certificate with no assessment.
    answer: 1
    why: Real work shows what a person can actually do.
  - q: What did Katy Jordan's 2015 analysis find about large online courses?
    options:
      - Almost everyone finished.
      - The median completion rate was low, around an eighth.
      - Nobody ever finished.
      - Longer courses were completed more often.
    answer: 1
    why: The median was about 12.6 per cent, with longer courses completed less.
  - q: Which practice most improves a weak skill?
    options:
      - Repeating tasks one already does well.
      - Working on the specific weakness with feedback.
      - Reading the same chapter again without testing.
      - Waiting for more motivation.
    answer: 1
    why: Targeted practice with feedback changes performance.
---

A shopkeeper who keeps her accounts in a spreadsheet, a technician who fixes a mobile mast, a woman who moderates a neighbourhood sales group and an engineer who writes banking software all use digital skills, but not the same ones. Calls for "digital skills" often blur these differences. A young person choosing a course, an employer hiring or a government spending on training needs to know which skills, for which work and how anyone will know whether they were learned.

## Levels of skill

It helps to separate three levels. **Digital literacy** covers what almost everyone increasingly needs: using a phone and computer, finding and judging information, communicating, protecting accounts and handling simple files. The European Commission's DigComp framework, for example, groups competence into five areas: working with information and data, communicating and collaborating, creating content, staying safe and solving problems. Intermediate skills are those of work that applies digital tools in a particular field, such as keeping accounts with software, running online advertising, managing a network or analysing data. Advanced skills create the technology itself: software engineering, data engineering, cybersecurity, machine learning.

| Level | Example tasks | How long to acquire |
|---|---|---|
| Literacy | Send money safely, recognise a scam, search and check a claim | Weeks of guided use |
| Applied | Run a shop's inventory, manage social channels, support office computers | Months of practice on real tasks |
| Advanced | Build and secure systems others depend on | Years, with mentorship and real projects |

The times are rough, and prior schooling, language and access to a computer change them greatly.

## Foundations come first

Digital skills rest on reading, writing, numbers and reasoning. A learner who struggles to read an error message, estimate whether a total is plausible or follow a written instruction will find every tool harder, and no short course repairs years of weak schooling. Programmes that test these foundations at entry, and teach them alongside the tools, lose fewer learners. Schools matter here too: access to computers and a connection helps, but teachers who can use them to teach reading, mathematics and problem solving matter more than the devices alone. Much of what makes someone good with computers, breaking a problem into steps, checking results, persisting through errors, can begin without a computer at all.

## Demand and supply

The International Finance Corporation's 2019 study of digital skills in Sub-Saharan Africa estimated that some 230 million jobs in the region would require digital skills by 2030, and described a training market worth about 130 billion US dollars. Such projections describe potential need, not vacancies waiting today. Many of those jobs will use digital tools as part of other work, a nurse entering records or a mechanic reading a diagnostic screen, rather than being technology jobs.

Supply is mixed. Universities teach theory that is valuable but may include little practice; short bootcamps teach current tools quickly but vary widely in quality; online courses are cheap and abundant but easy to abandon; employers train on the job but seldom take complete beginners. The gap employers describe is often not knowledge of a tool but the ability to work on a real problem: read a requirement, ask questions, debug, explain and finish.

## How skill is built

Skill grows through doing, with feedback. Watching a tutorial produces a sense of understanding that often disappears at a blank screen. **Deliberate practice** targets the specific thing that goes wrong, and feedback from a mentor, a test suite or a user shows what that is.

```diagram
type: cycle
caption: A practical loop for building a skill that others can see.
steps:
  - { label: "Learn an idea", detail: "A short lesson or reading" }
  - { label: "Use it", detail: "On a small problem of your own, without copying" }
  - { label: "Get feedback", detail: "From tests, a peer, a mentor or a user" }
  - { label: "Fix and explain", detail: "Say what was wrong and why the fix works" }
  - { label: "Show", detail: "Add the result to a portfolio" }
```

A **portfolio** of small finished projects shows more than a list of courses. For a developer it might hold a simple inventory tool with its code and a note on what was hard; for a marketer, a campaign for a local business with what was measured and learned. Peer study groups help people persist, and an **apprenticeship**, paid work under experienced colleagues, remains one of the best ways to turn a beginner into a professional.

## Comparing programmes

A claim that a course "gets people jobs" should be tested with numbers: how many who started finished, how many who finished found relevant work, after how long, at what pay and at what cost. The figures below are invented to show the calculation:

```python
programmes = {
    # cost per entrant (francs), share who finish, share of finishers hired in 6 months
    "free online course": (5_000, 0.10, 0.30),
    "intensive bootcamp": (600_000, 0.80, 0.45),
    "evening module": (250_000, 0.70, 0.35),
}

for name, (cost, done, hired) in programmes.items():
    placed = done * hired
    print(f"{name:<20} {placed:>4.0%} of starters hired, {cost / placed:>9,.0f} F per hire")
```

```text
free online course     3% of starters hired,   166,667 F per hire
intensive bootcamp    36% of starters hired, 1,666,667 F per hire
evening module        24% of starters hired, 1,020,408 F per hire
```

The free course is cheapest per hire but leaves almost everyone without the outcome; the bootcamp costs far more per hire but reaches many more of those who enrol. Neither row shows who was admitted. A programme that selects only strong candidates will look effective even if it teaches little. The fairest evidence compares similar people who did and did not take part, which is rarely available, so ask at least how participants were chosen.

Low completion of large online courses is well documented. Katy Jordan's 2015 study of published figures found a median completion rate of about 12.6 per cent, and lower rates for longer courses. That does not make online study useless: many people take only the part they need. It does mean that enrolment numbers say little about learning.

## Showing and judging ability

Certificates say what someone attended or passed; employers want to know what they can do. A short work sample, such as fixing a broken page, building a small report from messy data or drafting a week of posts for a real product, reveals more than a list of tools. An interview that asks a candidate to explain a choice and what they would do differently shows whether they understand their own work. Peer review and code review teach both sides: the reviewer learns to judge and the author learns to explain. For the learner, the lesson is to keep evidence: versions of work, feedback received and what changed because of it.

Recognised certifications still help in some fields, especially networking, cloud computing and security, where employers or clients ask for them and exams are independently set. Before paying for one, check which employers actually request it and whether the exam can be taken where you live.

## Choosing what to learn

A sensible choice weighs demand, interest, cost, time and the chance to practise. Demand can be sampled by reading job advertisements in your market for a few weeks and noting which skills recur, and by asking people who hire. Interest matters because persistence does. A field that requires a powerful computer or a fast connection may be impractical where either is missing. Foundations such as programming logic, data handling, networking and clear writing transfer between tools, so they age more slowly than the latest product. A person who can learn the next tool is worth more than one who only knows today's.

## The first job

The hardest step is often the first. Employers want experience; newcomers cannot get it without a job. Programmes that connect training to real employers, through internships, apprenticeships, supervised projects for local organisations or staged contracts, address the gap more directly than more courses do. Junior people also need people to learn from, so a market with few senior practitioners struggles to absorb many beginners.

> [!CASE] Andela changes course, 2019
> Andela, founded in 2014, recruited talented people in African countries, trained them as software developers and placed them with companies abroad. It became widely known as a route into the global software industry. In September 2019 it announced that it was cutting about 420 junior developers, in Nigeria, Uganda and Kenya, and ending its entry-level programmes there, to concentrate on more experienced engineers, whom client companies increasingly wanted.
>
> The decision shows that training people and matching them to paid work are different problems, that demand for juniors can shrink when employers tighten budgets and that a single route into an industry is fragile. It also showed the lasting value of what had been taught: many former participants went on to work elsewhere.

## What employers can do

Training is not only a matter for schools and learners. A business that pairs a newcomer with an experienced colleague, gives them real but recoverable tasks, reviews their work kindly and promptly and writes down how things are done builds its own supply of skill and keeps people longer. Small firms that cannot afford this alone can share it: several shops might employ one trainer, or a trade association might run a common apprenticeship. The cost is real, and so is the cost of never training anyone and competing for the few who already know.

## Working for the world from home

Remote work lets skilled people earn from employers abroad while living at home, bringing income and experience. It also competes with local employers for scarce senior people, and depends on reliable power and internet, a good command of the client's language, the ability to be paid across borders and working hours that may not suit family life. Some skilled people leave altogether; others return with experience and start firms. Policies that make it worthwhile to stay, and easy to come back, serve a country better than attempts to hold people.

## Who is left out

Cost, language, time and confidence decide who learns. Courses in English or French exclude those who work in other languages; fees and unpaid study time exclude those who must earn every day; women may face more household duties and less access to devices. Programmes that offer stipends, flexible hours, childcare, shared computers and examples that look like participants' lives widen the pool from which talent comes. Measuring who enrols and who finishes, by gender and location, shows whether this works.

Language shapes every one of these barriers. Much documentation and many error messages are in English, which is a second or third language for many learners. Teaching that explains key English terms, allows discussion in a familiar language and uses captioned video lowers the barrier without hiding the vocabulary that the work itself will require.

## A learning plan that survives real life

Plans fail when they assume free evenings, steady power and endless enthusiasm. A workable plan names one skill and one project, sets small weekly tasks that fit the hours actually available, arranges feedback in advance and says what to do when a week is lost, which it will be. It records what was done and learned, so that progress is visible even when it feels slow. Ten focused hours a week for six months, spent building things and fixing them with someone's comments, will usually teach more than a hundred hours of videos watched without practice. Review the plan each month: if the work has become easy, make it harder; if it has stalled, find out whether the obstacle is the idea, the tool, the equipment or the time, and change that one thing.

## Training at Kolo Fresh

Ngwe needs her coordinator to keep an accurate order sheet and her riders to confirm deliveries by message. She does not send them on a course about digital transformation. She shows the task, watches them do it, writes a one-page guide with pictures, lets them practise on test orders and checks the records for two weeks. When errors repeat, she changes the form as much as she trains the person. If she later needs custom software, she hires someone who can show a similar finished project, pays for a small trial first and keeps the code and documentation.

## Exercises

1. Choose a job you know and list its literacy, applied and advanced digital tasks.
2. Using the programme figures, what placement rate among finishers would make the evening module's cost per hire equal to the bootcamp's?
3. Find a training programme's published claims and write the questions needed to check them.
4. Plan four weeks of practice for one skill, with a task and a source of feedback for each week.
5. Design a first-job bridge between a local college and three small businesses.

## Summary

Digital skill ranges from everyday literacy to building systems, and grows through practice and feedback shown in real work. Programmes should be judged by completion, placement, cost and selection, not enrolment. The first job is a distinct problem that training alone does not solve, as Andela's change of course showed, and access to learning depends on cost, language, time and power.
