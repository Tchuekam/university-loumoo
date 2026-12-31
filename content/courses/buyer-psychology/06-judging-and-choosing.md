---
title: How Buyers Judge and Choose
summary: How the options considered are narrowed, the rules people use to compare them and the shortcuts that shape judgments of likelihood.
practice: 220
objectives:
  - Trace the narrowing from the options a buyer knows to the one chosen.
  - Apply compensatory and non-compensatory decision rules and show that they can give different answers.
  - Recognise availability, representativeness and anchoring in buying judgments.
terms:
  - term: Consideration set
    definition: The options a buyer seriously weighs for a particular purchase.
  - term: Compensatory rule
    definition: A rule in which strength on one attribute can make up for weakness on another.
  - term: Non-compensatory rule
    definition: A rule in which weakness on an attribute cannot be offset by strength elsewhere.
  - term: Lexicographic rule
    definition: Choosing the option that is best on the most important attribute, using the next only to break ties.
  - term: Availability heuristic
    definition: Judging how common or likely something is by how easily examples come to mind.
  - term: Representativeness heuristic
    definition: Judging by how closely something resembles a typical example.
sources:
  - tversky-1972
  - tversky-kahneman-1974
  - simon-1955
  - kahneman-2011
quiz:
  - q: A buyer will not consider any phone that lacks two SIM card slots, whatever its other merits. Which kind of rule is this?
    options:
      - Compensatory.
      - Non-compensatory.
      - Weighted additive.
      - Random.
    answer: 1
    why: No strength elsewhere can make up for the missing feature.
  - q: In a weighted additive comparison, what do the weights represent?
    options:
      - The price of each option.
      - The order in which options were seen.
      - How important each attribute is to the buyer.
      - The number of sellers.
    answer: 2
    why: Each attribute's score counts in proportion to its importance.
  - q: After hearing of one cracked filter, a buyer thinks filters crack often. Which shortcut is at work?
    options:
      - Representativeness.
      - Satisficing.
      - The lexicographic rule.
      - Availability.
    answer: 3
    why: A vivid case that comes easily to mind is taken as a sign of frequency.
  - q: Why does being in the consideration set matter so much?
    options:
      - An option that is not considered cannot be chosen.
      - Options in the set are always bought.
      - It lowers the price.
      - It removes the need for quality.
    answer: 0
    why: The later comparison happens only among those options.
  - q: When is a buyer more likely to use a simple rule than a careful weighing?
    options:
      - When the purchase is large and there is plenty of time.
      - When there are many options, little time or little at stake.
      - When the buyer is an expert with a single option.
      - Only when prices are identical.
    answer: 1
    why: Effort is saved when it is scarce or when the decision matters little.
---

Two ceramic filters stand on a market table. One costs 16,000 francs and has a smaller container; the other costs 18,000, has a tap that closes well and a lid that fits. A shopper looks for a minute and picks the second. Asked what decided it, she says the tap.

She did not list every attribute, assign each a number and add them up. Few buyers do. This chapter describes how the field of options is narrowed, the rules by which what remains is compared and the shortcuts used when facts are uncertain.

## From everything available to one choice

A market may hold many ways of treating water. A buyer knows some of them: the **awareness set**. Of those she would seriously weigh a few: the **consideration set**. From that she chooses one, or none.

```diagram
type: funnel
caption: How the field narrows before any detailed comparison takes place.
stages:
  - label: All that exists
    detail: Boiling, chlorine, filters of many makes, boreholes, sachets, bottles
  - label: Known to the buyer
    detail: Boiling, chlorine drops, sachets, two filters
  - label: Seriously considered
    detail: Boiling and one filter
  - label: Chosen
    detail: Often the current method
```

Most of the field is eliminated at the top, before any seller's detailed argument is heard. The sets also differ between households: a family with a nurse in it knows of chlorine solutions that a neighbouring family has never encountered, and a shopkeeper who sells sachets all day may consider a filter for the shop while not considering one for home. A seller does well to ask, early in a conversation, what the household has already tried or thought of, because the answer shows which comparison is really being made. Getting known and getting considered are separate tasks. A buyer may know of bottled water perfectly well and never consider it at home because of the cost.

## Rules that allow trade-offs

A **compensatory** rule lets a good feature make up for a bad one. The clearest form is the **weighted additive** rule. The buyer gives each attribute a weight according to its importance, scores each option on each attribute, multiplies and adds.

Suppose a household rates three methods from 1 to 10, where a higher score is always better (so a high score on cost means it is cheap). Safety matters most to them, then cost, then effort, then taste, with weights of 4, 3, 2 and 1. The figures are invented and stand for one family's perceptions, not for measured facts about these methods.

| Method | Safety (4) | Cost (3) | Effort (2) | Taste (1) | Weighted score |
| --- | --- | --- | --- | --- | --- |
| Boil | 9 | 5 | 3 | 5 | 6.2 |
| Filter | 7 | 8 | 7 | 8 | 7.4 |
| Sachets | 6 | 2 | 8 | 9 | 5.5 |

The filter scores highest although the family rates boiling as safer. Its advantages on cost, effort and taste compensate.

## Rules that do not

A **non-compensatory** rule refuses some trade-offs. Three forms are useful to know.

Under a **lexicographic** rule the buyer takes the most important attribute and picks whichever option is best on it, looking at the next attribute only if there is a tie. A parent who says "safety comes first" and means it chooses boiling.

Under a **conjunctive** rule the buyer sets a minimum for each attribute that matters and rejects anything that falls short on any of them. Several options may pass, or none.

In **elimination by aspects**, a model proposed by Amos Tversky in 1972, the buyer considers one attribute at a time and discards the options that lack what is required, continuing until one is left. In Tversky's model the order of attributes varies by chance, with more important ones more likely to come first; a simplified version applies them in order of importance.

The same household, using different rules, reaches different answers. The short program below, in Python, applies three of them; readers who do not program can follow the printed results.

```python
options = {
    "Boil":    {"safety": 9, "cost": 5, "effort": 3, "taste": 5},
    "Filter":  {"safety": 7, "cost": 8, "effort": 7, "taste": 8},
    "Sachets": {"safety": 6, "cost": 2, "effort": 8, "taste": 9},
}
weights = {"safety": 4, "cost": 3, "effort": 2, "taste": 1}

def weighted(scores):
    return sum(weights[a] * scores[a] for a in weights) / sum(weights.values())

def lexicographic(order):
    remaining = list(options)
    for attribute in order:
        best = max(options[name][attribute] for name in remaining)
        remaining = [n for n in remaining if options[n][attribute] == best]
        if len(remaining) == 1:
            break
    return remaining

def conjunctive(minimums):
    return [name for name, scores in options.items()
            if all(scores[a] >= least for a, least in minimums.items())]

for name, scores in options.items():
    print(f"{name}: weighted score {weighted(scores):.1f}")
print("Safety first:", lexicographic(["safety", "cost", "effort", "taste"]))
print("Safety at least 7, cost at least 6:", conjunctive({"safety": 7, "cost": 6}))

options["Filter"]["safety"] = 6   # a doubt is raised
print(f"Filter after a doubt: {weighted(options['Filter']):.1f}")
print("Still acceptable:", conjunctive({"safety": 7, "cost": 6}))
```

```text
Boil: weighted score 6.2
Filter: weighted score 7.4
Sachets: weighted score 5.5
Safety first: ['Boil']
Safety at least 7, cost at least 6: ['Filter']
Filter after a doubt: 7.0
Still acceptable: []
```

The last two lines carry a practical lesson. A single doubt about safety barely moves the weighted score, from 7.4 to 7.0, and the filter still leads. Under the conjunctive rule the same doubt removes it altogether. A seller who does not know which rule a buyer is using may believe that a price advantage will outweigh a worry that in fact ends the discussion.

## Which rule, when

Buyers move between rules. With few options and much at stake, they are more likely to weigh several attributes. With many options, little time or little at stake, they cut the field with a minimum or two and then compare what is left, or simply take what they bought last time. Tiredness, noise and a queue push towards the simpler rules. Experience does too: an expert knows which two facts matter.

These observations connect with Simon's idea of satisficing from the first chapter. A conjunctive rule applied to options one at a time, stopping at the first that passes, is a form of it.

## Finding out which rule a buyer uses

The rule cannot be seen, but a few questions reveal much of it. "Is there anything that would make you refuse it, whatever the price?" uncovers minimums. "If two of these cost the same, what would you look at first?" uncovers the leading attribute. "Would you accept a slower one if it cost less?" tests whether a trade-off is allowed at all. A quick "no, never" points to a non-compensatory rule on that attribute; a "it depends how much less" points to a compensatory one.

Watching helps too. A shopper who picks up each item, checks one feature and puts most of them down is eliminating. One who moves back and forth between two, looking at several features of each, is trading off. One who takes a packet without breaking stride is repeating an earlier choice.

The answers will differ between buyers, and between occasions for the same buyer. That is a reason to group them. If most young families set a minimum on safety and most shopkeepers trade cost against capacity, the two groups need different conversations, and perhaps different products.

| What the buyer says or does | Likely rule | What to address first |
| --- | --- | --- |
| "I would never drink unboiled water" | Non-compensatory on safety | Whether the minimum can honestly be met, and for whom |
| "For that price, I can accept that it is slow" | Compensatory | The full balance of gains and losses |
| Checks only the lid and the tap | A minimum on build quality | A sturdy sample that can be handled |
| "Give me the one my neighbour has" | A shortcut through another's experience | The neighbour's experience and its relevance |

## When quality cannot be seen

Economists distinguish qualities that a buyer can check before purchase, such as size and colour; qualities learned only by using the thing, such as how long it lasts; and qualities that may never be checked even after use, such as whether water is free of particular microbes. The harder a quality is to check, the more buyers rely on substitutes: the price, the brand, a guarantee, the look of the seller, a certificate or the word of someone trusted.

These substitutes are reasonable when they really are connected with the quality. A long guarantee from a firm that will still exist says something about durability. A test report from a competent laboratory says something about what the filter removes. A handsome box says little about either. A seller of a product whose main benefit cannot be seen has every reason to find substitutes that are informative, and a duty not to manufacture ones that only look so.

## Judging what is likely

Choosing often depends on estimates: will it crack, is the water dangerous, will the seller come back? Amos Tversky and Daniel Kahneman described three shortcuts in 1974 that people use for such judgments. They are economical, often serviceable and prone to predictable errors.

**Availability.** Events that come easily to mind seem more frequent. One vivid account of a broken filter can outweigh a hundred that work unremarked. Recent and emotional cases are especially available.

**Representativeness.** People judge by resemblance to a typical case. Clear water resembles safe water, so it is judged safe, although clearness says little about microbes. A seller in a white coat resembles a health worker and may be credited with a health worker's knowledge.

**Anchoring.** An estimate starts from a figure already in mind and adjusts too little. A shopper who first sees an imported unit at 45,000 francs judges 18,000 as cheap. One who first sees a bucket at 3,000 judges it dear. The next chapter treats prices in detail.

| Shortcut | What the buyer may conclude | An honest response |
| --- | --- | --- |
| Availability | "These break all the time" | Give the number sold and the number returned |
| Representativeness | "Clear water is clean water" | Explain what cannot be seen, without alarm |
| Anchoring | "That is very expensive" | Set the price beside a comparison that matters, such as a year of charcoal |

The honest response supplies the missing information. It does not exploit the shortcut by planting a misleading story, a misleading likeness or a false anchor.

## When comparison goes wrong

Several things can spoil a comparison, and most are within a seller's influence. Attributes may be **hard to evaluate** on their own: "0.2 micrometre pores" means nothing to a household, while "about two full buckets a day" does. Figures given in different units, such as cost per unit for one product and cost per litre for another, force the buyer to convert or to give up. Too many attributes encourage the buyer to seize on whichever is easiest, which may not be the one that matters. And a comparison that omits an attribute the buyer cares about will be completed from imagination.

The remedy is to translate into the buyer's terms. Capacity becomes the number of people served in a day. Durability becomes the months before the element must be changed. Running cost becomes the amount set aside each week. Each translation should be checked against experience, since a promise of two buckets a day that becomes one in practice will be remembered, and repeated to others.

## Helping a buyer compare

Because comparison is work, a seller can help by doing some of it openly. A useful comparison card has few attributes, chosen from what buyers say matters; states them in units the buyer uses; includes the alternative they actually have, which is often the current habit; and admits where that alternative does better. A table in which one column wins on every line invites disbelief.

> [!CASE] A card with a column for boiling
> Abega drafted a card comparing Sanaga with two other filters. Mbarga pointed out that almost none of the households he visited were choosing between filters. The new card compared the filter with boiling on five lines: what it costs to start, what it costs each month, time spent each day, taste, and what each does about germs. Boiling was marked as better on cost to start and, for some germs, on safety, with a note that families with an infant might keep boiling the baby's water. Abega expected the admission to lose sales. What he noticed first was that conversations grew longer and that the question "but is it really safe?" now came with "so for the older children it would be enough?"

## Exercises

1. Recall your last choice of a mobile phone or a school. Write the awareness set and the consideration set. At what point did each rejected option leave?
2. Build a weighted additive table for a choice you face, then apply a lexicographic rule and a conjunctive rule. Do they agree? Which is closest to how you will decide?
3. Change the weights in the program or the table until boiling wins. What would have to be true of a household for these weights to be theirs?
4. Collect three judgments of likelihood that you hear this week and say which shortcut, if any, each appears to rest on.

## Summary

Buyers know only some of what is available and consider fewer still, so most options are lost before detailed comparison. Compensatory rules allow strengths to offset weaknesses; lexicographic, conjunctive and elimination rules do not, and the same buyer and the same facts can then yield a different choice. People shift to simpler rules when options are many or effort is scarce. Judgments of likelihood lean on availability, resemblance and starting figures. A seller helps by presenting a short, honest comparison that includes what the buyer does now.
