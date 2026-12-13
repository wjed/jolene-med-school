# Jolene's med school plan

A planner for Jolene's medical school applications, with four tabs:

- **Overview**: where she stands, how her odds look across all schools, and the next three things to do.
- **Schools**: every U.S. MD and DO school with her estimated odds. She can try different MCAT scores, star schools, and open a school to see its cost, drive time from home, and reputation.
- **Checklist**: what to get done before applying, in order.
- **Profile**: her grades, MCAT, and experience. The odds and the checklist update from these.

It's a plain static site with no backend, no login, and no API keys.

**Live site:** https://wjed.github.io/jolene-med-school/

## Where the data lives

What Jolene enters is saved in her browser (localStorage) and never sent anywhere.

- To back up or move to another device, use **Export** on the Profile tab to download a JSON file, then **Import** it on the other device.
- Clearing browser data or switching browsers starts over from the default profile, so export now and then.

School data is in `src/data/medSchools.js` (admissions numbers) and `src/data/schoolDetails.js` (cost, drive time, and reputation), and each school names its source. The odds come from a simple model in `src/utils/scoring.js`. They're estimates, so check each school in MSAR or Choose DO before applying.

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
