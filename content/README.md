# Writing courses

Students read what is in this folder. The app compiles it at build time, so a course needs no code.

| Path | What it holds |
|---|---|
| `curriculum.yaml` | The plan: every course with its school, level and status (`planned`, `draft`, `published`) |
| `courses/<id>/course.yaml` | The course page, project, final assessment, resources and sources |
| `courses/<id>/NN-name.md` | One chapter each, numbered from `01`. Every `.md` file in the folder is a chapter |
| `STATUS.md` | Progress, written by `npm run content:report` |

Only `published` courses reach students. `CONTENT_DRAFTS=1 npm run dev` also shows drafts. A course id must be unique across the whole catalogue, so it cannot equal a school id.

## Chapters

```yaml
---
title: Trust and Psychological Safety
summary: One sentence that says what the chapter teaches.
practice: 45              # minutes of exercises
objectives:               # at least 3
  - Explain ...
terms:                    # at least 6
  - { term: Psychological safety, definition: "..." }
sources: [edmondson-1999] # ids from course.yaml
quiz:                     # at least 5
  - q: A question that needs the chapter to answer
    options: [One, Two, Three, Four]   # written one per line
    answer: 0             # position, counting from 0
    why: Why that is right. Do not refer to an option by its position.
---
```

Quote any value that contains `: ` or ` #`, or YAML will cut it short.

In the body:

- `##` headings are numbered lessons, except `## Exercises` and `## Summary`. Never use `#`.
- Callouts: `> [!CASE] Title`, and likewise `EXAMPLE`, `PRACTICE`, `KEY`, `NOTE`, `WARNING`.
- Code fences: `bash`, `css`, `javascript`, `json`, `python`, `sql`, `typescript`, `xml`, `yaml` or `text`.
- Formulas: `$$ ... $$` on their own lines, or `\( ... \)` in a sentence.
- Links must be `https`. Image files are not allowed; draw a diagram.
- Diagrams are `diagram` fences holding YAML. Each needs a `caption`, and a `type`: `flow`, `cycle`, `layers`, `matrix`, `tree`, `sequence`, `columns`, `timeline`, `funnel`, `network`, `trace`, `arc` or `storyboard`. Their fields are in `tools/content/diagrams.ts`. Use `timeline` for long series of stages, because it stays compact on a phone.
- Tables with three or more columns stack on a narrow screen.

## course.yaml

`code`, `title`, `school`, `discipline`, `level` (`Introductory`, `Intermediate`, `Advanced`), `motif` (cover artwork from `src/components/Art.tsx`), `summary`, `description`, `prerequisites`, `outcomes`, then:

- `project`: `title`, `hours`, `brief` (Markdown), `deliverables`, and a `rubric` of `{ criterion, weight, excellent }` whose weights add to 100
- `exam`: questions in the same shape as a chapter quiz
- `resources`: `{ title, url, by, kind, note }`, where `kind` is `Book`, `Course`, `Practice`, `Reading`, `Reference` or `Video`
- `sources`: `{ id, title, by, url, licence, use, accessed }`, where `use` is `consulted` or `adapted`

## The bar for publishing

`tests/content.test.ts` enforces it:

- at least 10 chapters, each with 2,000 words or more (code, formulas and diagrams not counted), 4 or more lessons, 2 or more diagrams or tables, a case study, exercises and a summary
- at least 5 outcomes, 15 exam questions, 4 resources including a video, and 3 sources, each cited by a chapter
- no repeated question, and no answer position holding more than 40% of the correct answers

The test measures size and shape. Whether a chapter teaches well is for a reader to judge.

## Research and honesty

- Write every chapter in your own words. Do not copy course text, textbooks or images.
- Adapt material only under a licence that allows it for this use, and mark it `use: adapted` with the licence. A non-commercial licence does not allow commercial use.
- Check that each reference exists, with the right author, title and address. Cite it in the chapter that relies on it.
- Real case studies name real organisations and rest on a listed source. Say plainly when a person, firm or figure is invented.
- No invented quotations, instructors, accreditation or partnerships.
- No filler: if a paragraph teaches nothing, remove it.

## Adding a course

1. Set it to `draft` in `curriculum.yaml`, and plan at least ten chapters from the sources.
2. Write the chapters and `course.yaml`.
3. Run the checks, and fix what they report:
   ```bash
   npm run content:check -- <id>
   python3 -I tools/content/run-examples.py <id>   # courses with Python examples
   node tools/content/run-examples.mjs <id>        # courses with JavaScript or TypeScript examples
   node tools/content/balance-answers.ts <id>      # before publishing only
   ```
   Run the last one after the final edit to the questions, because editing a question changes the outcome.
4. Set it to `published`, then:
   ```bash
   npm run content:report
   npm test && npm run build && npm run test:e2e
   npm run preview                                 # in a second terminal
   node tools/content/overflow.mjs <id>            # nothing wider than a phone
   ```
5. Read it in the app.
