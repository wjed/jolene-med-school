# Jolene's med school plan

A planner for Jolene's medical school applications, with five tabs. On a phone they sit in a bar at the bottom of the screen.

- **Overview**: where she stands, a chart of how often applicants with her GPA got into MD school at each MCAT score (AAMC data), how her odds look across all schools, and what's coming up next.
- **Schools**: every U.S. MD and DO school with her estimated odds. She can try different MCAT scores, star schools, and open a school to see its cost, drive time from home, and reputation.
- **My list**: the starred schools side by side, with the balance of reaches and safer schools, a cost-and-distance chart, and what the applications will cost in fees.
- **Timeline**: every task and official date from now until the first day of medical school, for whichever start year she picks.
- **Profile**: her grades, MCAT, and experience. The odds and the timeline update from these.

It's a plain static site with no backend, no login, and no API keys.

**Live site:** https://wjed.github.io/jolene-med-school/

## Where the data lives

What Jolene enters is saved in her browser (localStorage) and never sent anywhere.

- To back up or move to another device, use **Export** on the Profile tab to download a JSON file, then **Import** it on the other device.
- Clearing browser data or switching browsers starts over from the default profile, so export now and then.

School data is in `src/data/medSchools.js` (admissions numbers) and `src/data/schoolDetails.js` (cost, drive time, and reputation), and each school names its source. The national MCAT and GPA grid is in `src/data/aamcGrid.js`, and application dates and fees are in `src/data/cycle.js`. The odds come from a simple model in `src/utils/scoring.js`. They're estimates, so check each school in MSAR or Choose DO before applying.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Publishing changes

Push to `main`. The GitHub Action in `.github/workflows/deploy.yml` runs the tests, builds the site, and publishes it to GitHub Pages, usually in about a minute. You can watch it in the repo's **Actions** tab.

## Checks

```bash
npm run lint
npm test
npm run build
```
