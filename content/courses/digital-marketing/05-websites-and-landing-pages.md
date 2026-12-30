---
title: Websites and Landing Pages
summary: Designing pages that are quick to understand, fast to load and easy to act on, and finding the places where visitors give up.
practice: 180
objectives:
  - Decide what a business website and a campaign landing page each have to do.
  - Structure a page so that a hurried reader finds the offer, the proof and the action.
  - Remove the common causes of abandoned orders from a form or checkout.
  - Apply the Core Web Vitals and basic accessibility requirements to a page.
  - Read a simple HTML page and check it against a list of faults.
terms:
  - term: Landing page
    definition: A page built for visitors arriving from a particular message or campaign, usually with one main action.
  - term: Message match
    definition: Agreement between what an advertisement or link promised and what the page it leads to says.
  - term: Conversion rate
    definition: The share of visitors who take a chosen action, such as ordering or signing up.
  - term: Abandonment
    definition: Leaving an order or form after starting it but before finishing.
  - term: Core Web Vitals
    definition: Three measures of loading speed, responsiveness and visual stability that Google uses to describe page experience.
  - term: Accessibility
    definition: The quality of being usable by people with disabilities, including those who use screen readers, keyboards or magnification.
  - term: Responsive design
    definition: A layout that adapts to the width of the screen, so that one page works on a telephone and a computer.
sources:
  - nngroup-reading
  - baymard-checkout
  - google-cwv
  - vodafone-lcp
  - wcag22
quiz:
  - q: An advertisement promises a free first delivery, but the page it leads to does not mention it. What has failed?
    options:
      - The message match between advertisement and page
      - The payment system
      - The colour contrast
      - The domain name
    answer: 0
    why: Visitors look for the promise that brought them, and leave when they cannot find it.
  - q: According to research on reading on the web, how do most people read a new page?
    options:
      - They read every word from the top
      - They scan for words and headings that answer their question
      - They read only the last paragraph
      - They never read text, only images
    answer: 1
    why: Studies since the 1990s have found that most visitors scan, so headings and short blocks matter.
  - q: Which change most directly addresses the most common reason for abandoning a checkout, apart from just browsing?
    options:
      - Making visitors create an account first
      - Adding more pictures to the home page
      - Showing delivery and other charges early, before the final step
      - Asking for a date of birth
    answer: 2
    why: Unexpected extra costs are the most frequently reported reason, so the total should be visible early.
  - q: Which Core Web Vital measures how quickly a page responds to taps and clicks?
    options:
      - Largest Contentful Paint
      - Cumulative Layout Shift
      - Time on page
      - Interaction to Next Paint
    answer: 3
    why: Interaction to Next Paint reflects the delay between an interaction and the visual response.
  - q: Why should a form field have a visible label rather than only placeholder text?
    options:
      - Placeholder text makes pages load slowly
      - Search engines refuse pages with placeholders
      - Labels are required for payment by mobile money
      - Placeholder text disappears when typing starts, and screen readers may not announce it reliably
    answer: 3
    why: A persistent label keeps the question visible and lets assistive technology identify the field.
---

A campaign can bring the right person to the right page at the right moment and still lose them in ten seconds. The page does not load, the offer is unclear, the price is hidden, the form asks for too much or the payment step fails on a telephone. Every franc spent earlier in the journey depends on this stage. This chapter sets out what a page must do, how to arrange it, how to keep orders from being abandoned and how to check speed and accessibility.

## What a website is for

For most small businesses a website, or a page on a marketplace or business platform, has a few jobs: to confirm that the business exists and is trustworthy, to explain what it sells and for how much, to let people act and to be found by those searching. It does not need many pages to do this. A home page, a page for each main offer, clear contact details, delivery and returns information and a privacy notice cover a great deal.

Own what you can. A page on a domain you control, with customer records you can export, cannot be taken away by a change in a platform's rules. A social profile is useful for discovery but is a poor only home.

## Choosing how to build it

There are three broad ways to have a page, and the right one depends on skills, money and how much control the business needs.

| Route | Good for | Limits |
|---|---|---|
| A profile or shop inside a platform | Starting at once with no technical work | Little control of design, data or rules |
| A website builder | A small catalogue with forms and payments, run by the owner | Monthly fees and the limits of the templates |
| A custom site | Unusual needs, such as subscriptions joined to delivery planning | Cost to build and someone to maintain it |

Start with the simplest route that does the job and move when a real limit is met. Whichever you choose, register the domain name in the business's own name, keep the passwords where the owner can reach them and make sure that customer and order records can be exported. A firm whose website and domain belong to a former freelancer can lose both in one disagreement.

## One page, one main action

A **landing page** serves visitors arriving from a particular source, such as an advertisement for a first delivery or a message sent to office managers. Because you know what they were told, you can continue that conversation. This is **message match**: the headline should echo the promise that brought them, using the same words and, where possible, the same image. A visitor who clicked "first delivery free" and lands on a general home page must search for the offer, and many will not.

Give the page one main action and make it visible without scrolling on a telephone. Secondary links are fine when they help the decision, such as delivery areas or a short account of the farms, but each extra choice competes with the main one.

## A structure that works

A landing page answers the reader's questions roughly in the order they arise.

```diagram
type: layers
title: The parts of a landing page
caption: Order by the questions a visitor asks, and repeat the action where a reader may be ready.
layers:
  - label: Headline and supporting line
    detail: What is offered and why it matters to this reader
  - label: Picture and price
    detail: What they will receive and what it costs
  - label: Reasons and proof
    detail: Specific benefits, evidence and other customers' words
  - label: How it works
    detail: Delivery, payment, changes and cancellation
  - label: Action and contact
    detail: The button or message link, and a number that is answered
```

Use one good photograph of the real product over generic pictures of smiling strangers. A reader learns something from seeing the bag, the roast date and the size of the parcel. A stock photograph of an unrelated coffee cup says nothing and may suggest that there is nothing real to show.

## Writing for people who scan

Most visitors do not read a page from start to finish. In a study published in 1997, Jakob Nielsen and John Morkes found that 79 per cent of test users scanned any new page and only 16 per cent read word by word, and later eye-tracking work by the same research group has continued to find scanning to be normal. The numbers are old and depend on the task, but the advice that follows has lasted.

- Put the conclusion first, then the detail.
- Write headings that state something, such as "Pause or cancel by message", rather than "Flexibility".
- Keep paragraphs short, with one idea each.
- Make the important words easy to find, without making half the page bold.
- Use the customer's words, not internal names for products.

Read the page aloud and cut what adds nothing. "We are pleased to inform our valued customers that" can almost always go.

## Home pages and product pages

A home page serves people who arrive with different aims, many of them already knowing the name. Its job is to say in one line what the business does, show the main offers and lead quickly to each, and give contact details. It is not the place for a long history or a moving banner that rotates through five messages before anyone can read one.

A product page serves someone close to deciding. It should show the product from useful angles, the size or quantity, the full price, whether it is in stock, how and when it will arrive, how to return it and what other buyers have said. Answer the questions that people send by message. If three customers have asked whether the coffee is sold as whole beans, the page should say so beside the price.

## Forms and checkouts

The step where someone commits is the most fragile. Studies compiled by the Baymard Institute, which researches online shopping, put the average share of online shopping carts that are abandoned at about 70 per cent. Much of that is ordinary browsing. Among other reasons, the most frequently reported is that extra costs such as delivery and fees were too high; being made to create an account, slow delivery, doubts about entering card details and long or confusing checkouts also feature. These findings come mainly from online shoppers in the United States, so treat them as a checklist to test rather than as figures for your market.

```diagram
type: columns
title: Common faults and their remedies
caption: Check your own checkout against each fault on a telephone.
columns:
  - title: What stops people
    items:
      - Fees revealed at the last step
      - Account required to buy
      - Many fields
      - One way to pay
      - Errors that erase the form
  - title: What to do instead
    items:
      - Show the total early
      - Allow a guest order
      - Ask only what is needed
      - Offer mobile money and cash on delivery
      - Keep entries and mark the field at fault
```

Every field costs something. Ask for what is needed to deliver and to be paid, and nothing that would merely be interesting to know. If a telephone call settles the address, a landmark field may be better than five address fields. Use the right keyboard for each entry, with a number pad for telephone numbers, and let the browser fill in names and addresses.

For many customers the simplest checkout is a message. A button that opens a chat with a prepared sentence such as "I would like the monthly delivery on Fridays" can work well, provided someone replies quickly. Track these conversations so that the figures include them.

## Speed on real telephones

A page that is instant on an office computer may take ten seconds on a modest telephone with a weak signal. Google describes three **Core Web Vitals** and recommends targets for a good experience.

| Measure | What it captures | Good |
|---|---|---|
| Largest Contentful Paint | How soon the main content appears | Within 2.5 seconds |
| Interaction to Next Paint | How quickly the page responds to a tap | 200 milliseconds or less |
| Cumulative Layout Shift | How much things jump about while loading | 0.1 or less |

Heavy images are the most common cause of slow pages. Resize pictures to the size at which they are shown, use modern formats, give each image its width and height so that the layout does not jump and remove scripts and widgets that are not used. Test on a real telephone and a real network, not only on a developer's machine.

> [!CASE] Speed and sales at Vodafone
> Vodafone, a large telecommunications company, ran an experiment on one of its landing pages and published the results in 2021. Visitors were split between two versions that looked and worked the same. One had been rebuilt to load its main content sooner, improving Largest Contentful Paint by 31 per cent in real use. That version produced 8 per cent more sales, along with more visits that led to enquiries and to carts.
>
> The result comes from one company, one page and its own report, and not every measure improved. It is nonetheless a clean kind of evidence, since only speed differed between the two versions. The size of the effect on a small coffee page cannot be assumed; the direction is worth testing.

## Pages that everyone can use

**Accessibility** matters both as a matter of fairness and because it helps every visitor in bright sunlight, with one hand or in a hurry. The Web Content Accessibility Guidelines (WCAG) from the World Wide Web Consortium set testable requirements. Among the most useful for a marketing page: text should contrast with its background by at least 4.5 to 1 for ordinary sizes; buttons and links should be large enough to tap, with a minimum target of 24 by 24 CSS pixels and generously more in practice; images that carry information need text alternatives; forms need labels; and everything must be usable with a keyboard. Do not convey meaning by colour alone, such as marking errors only in red.

## A small page in code

Even if someone else builds the site, being able to read its HTML helps you check it. This is the core of Nkam's page.

```xml
<main>
  <h1>Coffee that arrives before the tin is empty</h1>
  <p>Roasted in Douala each week and delivered on the day you choose.</p>
  <img src="two-bags.jpg" width="800" height="600"
       alt="Two bags of Nkam coffee with the roast date on each label">
  <ul>
    <li>A roast date on every bag</li>
    <li>Two bags a month for 6,500 francs, delivery included</li>
    <li>Pause or cancel by message</li>
  </ul>
  <form action="/subscribe" method="post">
    <label for="name">First name</label>
    <input id="name" name="name" autocomplete="given-name" required>
    <label for="phone">Telephone number</label>
    <input id="phone" name="phone" type="tel" autocomplete="tel" required>
    <label for="day">Delivery day</label>
    <select id="day" name="day">
      <option>Tuesday</option>
      <option>Friday</option>
    </select>
    <button type="submit">Choose your delivery day</button>
  </form>
</main>
```

The heading states the promise, the price is on the page before anyone types, the image has dimensions and a description, each field has a label and suitable type, and the button names what will happen. A real page would also carry a privacy notice saying what the telephone number will be used for.

## After the button: confirmations and errors

The moment after someone orders is when doubt is greatest, and it is often neglected. Show a page that says plainly what was ordered, what it cost, what happens next and how to change it, and send the same in a message. "Order received" alone leaves the customer to wonder whether the payment went through and when anyone will come. A good confirmation reads: "Thank you, Awa. Your first delivery of two bags is on Friday. Pay 6,500 francs on delivery. Reply to this message to change the day."

Errors deserve the same care. Say what is wrong in words beside the field, suggest how to correct it and keep everything already typed. "Invalid input" helps no one. When the payment service or the network fails, say so, keep the order and offer another way to complete it, such as a telephone number. A customer who has to start again often does not.

A confirmation is also a fair moment to ask one small thing, such as how the person heard of the business. Keep it optional and after the order, never as a condition of it.

## Looking after the site

A website decays. Prices change and the page does not, links break, forms stop sending, a domain lapses because the reminder went to an old address and software with known faults is left unpatched. Give one person the job of a monthly check: place a test order on a telephone, send a test message through each form, read the main pages for anything out of date and confirm that backups exist and can be restored. Note the renewal dates of the domain and hosting in a calendar that more than one person sees. The check takes less than an hour and prevents the worst kind of failure, the one that customers discover first.

Give every page a clear title and a short description, since these are what people see in search results and when a link is shared. When a page moves, redirect the old address to the new one, so that saved links and search results do not lead nowhere.

## Building trust

Strangers hesitate to pay a business they do not know. Reassure them with things that can be checked: a real address or delivery area, a telephone number that is answered, names and faces of the people if they are willing, clear prices including delivery, a plain returns rule, reviews from real customers and a secure connection, shown by an address beginning with https. Avoid invented urgency, such as a countdown that resets when the page is reloaded. Visitors notice, and in many places the law treats it as misleading, as Chapter 12 explains.

## Improving a page over time

Count visitors, the actions they take and where they leave. A simple record for each step of the order, from viewing the page to payment, shows where to look. Then watch people use it, as Chapter 2 described, change one thing at a time where possible and record what happened. Small pages often have too few visitors for reliable experiments, which Chapter 11 explains; in that case rely on observation and on fixing clear faults.

## Exercises

1. Open three business pages on a telephone. For each, say in one sentence what is offered and what to do next, and note how long it took to find out.
2. List every field in a checkout you have used and remove those that delivery and payment do not require.
3. Rewrite three headings so that each states something specific.
4. Add a delivery area and a returns line to the HTML example, and give each a heading.
5. Check a page's text contrast and tap targets, and note two faults and how to fix them.

## Summary

A page should confirm the promise that brought the visitor, show the offer and price, give reasons and proof and make one action easy. Most people scan, so lead with conclusions and use informative headings. Protect the checkout from surprise fees, forced accounts and long forms, and let people pay as they prefer. Keep pages fast on real telephones, accessible to everyone and honest, and improve them by watching where people stop.
