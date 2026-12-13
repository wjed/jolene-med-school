# Jolene MedPredictor

A medical school application planner built for Jolene: profile editor, application score, school matching, what-if simulator, strength report, application checklist, and a guided advisor. It's a plain static site with no backend, no login, and no API keys.

**Live site:** https://wjed.github.io/jolene-med-school/

## Where the data lives

Everything Jolene enters is saved automatically in her browser (localStorage). Nothing is sent to a server.

- **Back up / move to another device:** Profile tab → **Export** downloads a JSON file. On the other device, Profile tab → **Import** that file.
- Clearing browser data or using a different browser starts from the default profile, so export now and then.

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

See `PRODUCT_PLAN.md` for the roadmap and the data-trust approach.
