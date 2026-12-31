# LOUMOO University

A digital university with three places to be:

| Tab               | What is there                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------- |
| **Discover**      | Degrees, courses, events, campus stories, funding and schools, browsed as an editorial feed |
| **My University** | Next class, deadlines, courses and lessons, timetable, record, materials, advising          |
| **Profile**       | Student card, applications, certificates, saved items, appearance and alerts                |

It is a front-end preview. **There is no server yet**: see [What is not real](#what-is-not-real).

## Run it

Needs Node 22.22 or newer.

```bash
npm install
npm run dev        # development server
npm run build      # type check and production build into dist/
npm run preview    # serve the production build
```

## Check it

```bash
npm test           # unit tests for data, search, timetable, storage, calendar and barcode
npm run test:e2e   # builds, then runs journeys, navigation and accessibility (axe) on phone and desktop
```

The end-to-end tests use Playwright's Chromium (`npx playwright install chromium` on a new machine).

## How it is organised

```
src/
  app/         routes, app shell, tab bar, sheets reachable from anywhere
  features/    one folder per screen area: discover, search, detail, my, profile
  components/  shared pieces: photo, card, masonry, sheet, buttons, rows
  design/      tokens (colour, type, space, motion), base styles, transitions
  data/        types, sample catalogue and student, selectors, saved state
assets/photos/ image masters; `npm run images` writes sized WebP files into src/assets/img/
```

Colours, spacing, radii and timings live in `src/design/tokens.css`. Light and dark follow the device unless the
person chooses otherwise, and motion is reduced when the device or the in-app setting asks.

## What is not real

- **Accounts.** "Sign in" loads a sample student. No password is collected.
- **Data.** Programs, courses, people, dates, grades, scholarships and announcements are invented
  (`src/data/catalog.ts`, `src/data/student.ts`). Addresses use the reserved `.example` domain.
- **Actions.** Applications, enrollments, submissions, bookings and saved items are stored in the browser
  (`localStorage`). Nothing is sent anywhere, and submitted files never leave the device.
- **Pictures.** They are AI-generated scenes with no people in them. Replace them with real photography of the
  university: put the new masters in `assets/photos/`, update `scripts/images.mjs` (names, crops, descriptions)
  and run `npm run images`.

## Connecting a real backend

Screens read the shapes in `src/data/types.ts` and change things only through `actions` in `src/data/store.ts`.
Point those at an API, add real authentication, and keep server data out of `localStorage`.

## Deploying

The build is a static single-page app. The host must answer unknown paths with `index.html`. On a host that cannot,
build with `VITE_ROUTER=hash npm run build`, which puts the route after `#`.

For a preview in a sandboxed frame, also set `VITE_SANDBOXED=true`: download and print buttons then say they are off,
and the first screen is marked as sample content.
