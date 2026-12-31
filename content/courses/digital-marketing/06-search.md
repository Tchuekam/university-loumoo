---
title: Search
summary: How search engines find and order pages, how to meet the intent behind a query, how local results work and why shortcuts are penalised.
practice: 180
objectives:
  - Explain crawling, indexing and ranking, and control what a search engine may index.
  - Classify queries by intent and choose what kind of page answers each.
  - Find the words customers use and organise pages around them.
  - Set up a business profile for local search and read basic search reports.
  - Recognise tactics that break search engines' rules and their consequences.
terms:
  - term: Crawling
    definition: The process by which a search engine's programs visit pages and follow links to discover content.
  - term: Indexing
    definition: Analysing a page and storing it in the search engine's database so that it can appear in results.
  - term: Organic result
    definition: An unpaid listing, chosen by the search engine as relevant to the query.
  - term: Search intent
    definition: What the person searching is trying to do, such as learn something, reach a site or buy.
  - term: Keyword
    definition: A word or phrase that people type or say into a search engine and that a page is written to answer.
  - term: Structured data
    definition: Machine-readable description added to a page, such as a business's name, address and opening hours.
  - term: Backlink
    definition: A link from another website to yours.
sources:
  - google-how-search
  - google-seo-starter
  - google-spam
  - google-local
  - pew-ai-summaries
  - sel-penney-expose
  - sel-penney-return
quiz:
  - q: A page should stay out of search results although people may follow links to it. Which instruction is meant for this?
    options:
      - A noindex rule on the page, with crawling allowed so that it can be read
      - Removing the page title
      - A robots.txt rule that blocks crawling of the page
      - Adding more keywords
    answer: 0
    why: A noindex rule tells the engine not to include the page, and it must be able to crawl the page to see the rule.
  - q: Which kind of intent is behind the query "coffee roaster near Bonapriso"?
    options:
      - Learning how coffee is grown
      - Local, looking for a place or supplier nearby
      - Reaching a particular website by name
      - Finding a recipe
    answer: 1
    why: The query names a place and a kind of supplier, so a business profile and local information answer it.
  - q: According to Google, which local ranking factor can a business not change by improving its profile?
    options:
      - Relevance
      - The completeness of its information
      - The number of reviews it has earned
      - Distance from the person searching
    answer: 3
    why: Distance depends on where the searcher is, while information and reputation can be improved.
  - q: What happened after J. C. Penney was found in 2011 to have many paid links pointing to its site?
    options:
      - Its rankings rose permanently
      - Google stopped indexing all retailers
      - Google took manual action and many of its rankings fell
      - Nothing changed
    answer: 2
    why: Google lowered the site's rankings for about three months, although the company said it had not authorised the links.
  - q: What did a Pew Research Center study of March 2025 searches find about AI summaries in Google results?
    options:
      - People clicked a result link about half as often when a summary appeared
      - Summaries appeared on every search
      - People clicked many more links when a summary appeared
      - Summaries removed all advertisements
    answer: 0
    why: Users clicked a result link in 8 per cent of visits with a summary and 15 per cent without.
---

When a person types a question into a search engine, they are declaring what they want at that moment. Few other channels offer anything so direct. Appearing when the right question is asked, with a page that answers it, can bring customers for months without paying for each one. Doing it well is patient work, and the shortcuts that promise to do it quickly have a record of ending badly.

## How a search engine works

Google's documentation describes three stages. In **crawling**, programs visit pages they already know and follow links to find new ones. In **indexing**, the engine analyses a page's text, images and other content and may store it. In serving, when someone searches, it looks through the index and ranks results by many signals of relevance and quality, taking into account the searcher's language, place and device. Google states that it does not accept payment to crawl a site more often or to rank it higher in unpaid results, and that it guarantees neither crawling nor indexing.

A site owner can guide the process. A file called robots.txt at the root of a site asks crawlers not to visit certain paths. A noindex rule on a page asks the engine not to show that page. The two are easily confused: a page blocked from crawling may still be listed by its address if others link to it, because the engine never reads it and so never sees a noindex rule. To keep a page out of results, let it be crawled and mark it noindex, and to keep something private, require a password.

```text
# robots.txt for a small shop
User-agent: *
Disallow: /checkout/
Sitemap: https://example.com/sitemap.xml
```

A sitemap is a list of the pages you consider important, which helps engines discover them, especially on a new site with few links.

## Intent comes before keywords

The same words can hide different aims, and results that do not match the aim are passed over.

| Intent | Example query | What answers it |
|---|---|---|
| To learn | how to store coffee beans | A clear guide |
| To compare | whole beans or ground coffee | An honest comparison |
| To reach a site | Nkam coffee | The home page |
| To buy | coffee subscription Douala | A product or subscription page with prices |
| To find nearby | coffee roaster near Bonapriso | A business profile with address and hours |

Before writing a page for a phrase, search for it and read what appears. If the results are all guides, a shop page is unlikely to rank; if they are shops, a long essay is the wrong form.

## Finding the words people use

Start with customers. The interviews of Chapter 2 and the messages people send contain their own phrases, which often differ from the business's. Then widen the list: the suggestions that appear as you type, the related questions shown with results, the queries that already bring visitors to your site and the words used in reviews. Group phrases that mean the same thing, so that one good page answers the group instead of many thin pages each chasing one variation.

For a small local business, specific phrases are usually more valuable than broad ones. "Coffee" is searched by millions for every reason imaginable; "coffee delivery Douala" is searched by few people, most of whom could buy. Note for each group the intent, the page that should answer it and whether that page exists.

```diagram
type: tree
title: A small site organised around what people search for
caption: One page per question, linked so that readers and crawlers can move between them.
root:
  label: Home
  detail: Who we are and what we sell
  children:
    - label: Subscriptions
      detail: coffee subscription Douala
      children:
        - label: How delivery works
          detail: days, areas, payment
    - label: Shop
      detail: buy roasted coffee
    - label: Guides
      detail: how to store and brew
    - label: Visit
      detail: addresses and hours
```

## Making pages worth ranking

Google's starter guide advises writing content that is useful and reliable for people, and suggests that this is likely to matter more than its other suggestions. The rest makes good content easier to understand. Give each page a descriptive title and heading. Use words that readers use. Write addresses (URLs) that describe the page, such as `/subscriptions`, rather than strings of numbers. Link related pages with link text that says where the link goes. Describe images in their alternative text. Keep information current and say who is responsible for it.

Depth matters when the question deserves it. A guide to storing coffee that explains what air, light, heat and moisture do, and what to do about each, serves a reader better than 2,000 words of repeated phrases. There is no required length. Writing many shallow pages to catch every variation of a query, whether by hand or with software, can breach Google's policy on scaled content abuse when its purpose is to manipulate rankings.

## A worked page: how to store coffee

Suppose customers often ask how long coffee keeps, and searches show that the question is common. Nkam decides to answer it properly. The title states the question and the answer's scope, such as "How to store coffee beans so they stay fresh". The first paragraph gives the short answer: keep them sealed, dry, cool and out of the light, and grind only what you are about to use. Headings then take the reader through containers, temperature, how flavour changes after roasting and the common question about freezing, each in a few clear paragraphs.

The page draws on what a roaster actually knows. It can say how the beans are packed, what customers in a humid coastal city have found and what to do with a bag already open. It links to the roast-date explanation and to the subscription page, since someone who cares about freshness may want delivery. It does not repeat the phrase "coffee storage" in every other sentence, pad the text with a history of coffee or promise results it cannot support.

After publication, check what happens. Within a few weeks the search report may show which queries led to the page. If people arrive asking about ground coffee and the page barely mentions it, add that answer. If nobody arrives at all, the question may be rarer than it seemed, or other sites may answer it better, and either is worth knowing.

## Structured data

**Structured data** describes a page in a form software can read. For a local business it can state the name, type, address and opening hours, which helps search engines display them correctly. It is usually added as JSON inside the page.

```json
{
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "name": "Nkam Coffee Roasters",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Bonapriso",
    "addressLocality": "Douala",
    "addressCountry": "CM"
  },
  "openingHours": "Mo-Sa 08:00-18:00",
  "url": "https://example.com/"
}
```

Describe only what is visible and true on the page. Markup does not guarantee any special display, and misleading markup can lead to penalties.

## Technical health

Good writing is wasted if the engine cannot read it. A short list of technical checks covers most small sites.

| Check | What can go wrong | What to do |
|---|---|---|
| Crawl access | A setting left from development blocks every page | Read robots.txt and look for noindex rules |
| Mobile layout | Text too small, buttons too close | Test on a real telephone |
| Secure connection | Pages served without https trigger warnings | Install a certificate and redirect |
| Duplicates | One page at several addresses splits its signals | Choose one address and name it canonical |
| Broken links | Visitors and crawlers hit dead ends | Fix or redirect |
| Redesign | Old addresses vanish with their history | Redirect each old page to its successor |

The canonical address is named in the page's head, which tells the engine which version to treat as the original.

```xml
<head>
  <title>How to store coffee beans so they stay fresh</title>
  <meta name="description"
        content="Keep beans sealed, dry, cool and dark, and grind only what you need.">
  <link rel="canonical" href="https://example.com/guides/store-coffee">
</head>
```

The description may or may not be shown under the title in results, since engines often choose a sentence from the page instead. Write it anyway, as a short honest summary that would make the right person click.

## Local search

Many searches for shops and services return a map with a few businesses. For these, the free business profile matters more than the website. Google says that local results rest mainly on three things: relevance, or how well the profile matches the search; distance from the searcher; and prominence, or how well known the business is, which draws on links, articles and the number and rating of reviews. A business cannot pay for a better local ranking and cannot change where the searcher stands, but it can complete its profile accurately, choose the right category, keep hours current, add real photographs, ask satisfied customers for honest reviews and reply to them, including the critical ones.

Never write your own reviews or pay for them. It deceives customers and breaks the platforms' rules.

## Links and reputation

A **backlink** from another site is a sign that someone found a page worth citing. Links earned because a business did something useful, such as a guide others cite, a partnership or a news story, help. Links bought to influence rankings, or exchanged in bulk, are listed in Google's spam policies as link spam.

> [!CASE] A retailer's links
> In February 2011 the New York Times reported that J. C. Penney, a large American retailer, had been ranking at or near the top of Google for an unusually wide range of searches, and that thousands of links pointing to its pages had been placed on unrelated sites around the web. The company said it had not authorised them and ended its relationship with its search consultancy. Google applied a manual penalty, and pages that had ranked first fell many places; in one reported example, a luggage search dropped from first to seventy-first. The penalty was lifted after about ninety days.
>
> A company of that size recovered. A small business that depends on a few searches, and whose agency buys links it cannot see, may not survive three months without them. Ask anyone selling search services exactly how they will obtain links, and keep a record of the answer.

## When the answer appears on the results page

Search results increasingly answer questions directly, with summaries written by AI systems above the links. In a study of March 2025 browsing by 900 adults in the United States, the Pew Research Center found that people clicked a result link in 8 per cent of visits to pages with an AI summary, against 15 per cent of visits to pages without one, and clicked a link inside the summary in about 1 per cent. The study covers one country and one month, and the feature keeps changing. The practical lesson is to value what a summary cannot replace: your own experience and data, local detail, the ability to order and a name that people search for directly.

## Measuring search

A free tool from the search engine, such as Google Search Console, shows the queries for which pages appeared, how often they were shown (impressions), how often they were clicked and the average position. Read these together. Many impressions with few clicks may mean a weak title or a mismatch of intent. A page at position eleven, just off the first page, is often the best candidate for improvement. Judge the channel finally by what visitors do: orders, enquiries and calls, not rankings.

## Beyond one search engine

People also search inside video and social applications, on marketplaces, in maps and in messaging groups where they ask friends. The same principles carry over: use the words they use, answer the question fully, keep details current and earn trust. A clear video titled with the question people ask may serve better than a web page for a task best shown. Check which of these your customers actually use before spreading effort across them.

## Common mistakes

The faults that waste most effort are predictable: writing for the business's internal vocabulary; many thin pages on near-identical phrases; titles such as "Home" or "Products" that say nothing; a profile with old hours; ignoring reviews; buying links; and expecting results within days. Unpaid search takes weeks or months to respond, so review it monthly rather than daily. When an agency promises first place for a phrase, remember that no one can guarantee a ranking, since the engine decides and changes its methods without notice.

A monthly hour is enough for a small site: read the search report, improve one page that is close to the first page, update anything out of date, reply to new reviews and check for errors.

## Exercises

1. Search for three phrases a customer of a chosen business might use, classify each intent and note what kinds of pages rank.
2. Make a list of twenty phrases, group them by meaning and assign each group to one page, existing or new.
3. Write a title, address and heading for a subscription page and for a storage guide.
4. Complete the structured data example for a business you know, using only facts shown on its site.
5. Draft a polite request asking a satisfied customer for an honest review, without offering anything in return.

## Summary

Search engines crawl, index and rank; a site can guide them with sitemaps, robots.txt and noindex. Meet the intent behind each query with one useful page, using customers' own words. For local searches, keep an accurate profile and earn honest reviews. Buying links and mass-producing shallow pages break the rules and can be penalised. As more answers appear on results pages, offer what cannot be summarised, and judge search by the actions it brings.
