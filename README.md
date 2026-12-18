# Jolene's Med School Plan

[Open the planner](https://wjed.github.io/jolene-med-school/)

Compare U.S. MD and DO programs, save a list and track application deadlines. The site runs on GitHub Pages. Changes stay in the current browser.

## Using the Planner

- **Overview** shows the profile, requirements for saved or in-state programs and national application outcomes. Try an MCAT scenario here, in Schools or in My List. Reset the scenario to use the profile again.
- **Schools** filters by state, degree, requirements, source, first-year price and driving time. Open a program for its admissions policies, reported class figures, historical counts and sources.
- **My List** compares saved programs on a map and charts. A four-year estimate multiplies first-year tuition and fees by four. It excludes living costs, inflation, changes in fees and aid. Application fees count shared campus designations once.
- **Timeline** separates projected application-service dates from school deadlines. Dates you enter apply only to that school and entry year. An invitation may set a shorter deadline. The MCAT calendar pairs each listed 2027 U.S. test date with its scheduled score release.
- **Profile** stores grades, activities and the type of MCAT score. The AMCAS science GPA requires confirmation. AACOMAS has a separate science field because it classifies math differently.

## Reading the Numbers

Class averages and medians describe earlier groups. The planner checks only the documented minimums, residency rules and pathways it lists. A missing rule means the planner cannot verify it. Meeting a cutoff does not guarantee an interview or offer.

The planner does not calculate personal acceptance probabilities. Individual application outcomes would be needed to validate such predictions. [AAMC FACTS Table A-23](https://www.aamc.org/data-reports/students-residents/data/facts-applicants-and-matriculants) describes applicants accepted by **at least one U.S. MD program** across the 2023 through 2025 entering classes. It excludes DO admissions. Schoolwide offer rates appear only with a school-reported rate or offer count and matching application count. Enrollment and interview counts stay separate.

The December 2026 catalog has 223 entries. Of these, 84 have both GPA and MCAT from a school or AACOM, 122 use a third party for at least one figure, and 17 lack a comparable pair. Three mixed-source entries identify the source for each metric. The MCAT chart defaults to 86 school or AACOM values. The additional two schools report their own MCAT but rely on third-party GPA data.

## Maintaining the Data

- [Class figures](src/data/medSchools.js) and [admissions policies](src/data/admissionRules.js) link to original sources, including [AAMC public reports](https://students-residents.aamc.org/medical-school-admission-requirements/medical-school-admission-requirements-reports-applicants-and-advisors) and [AACOM](https://www.aacom.org/become-a-doctor/prepare-for-medical-school/us-colleges-of-osteopathic-medicine). Keep program IDs stable so saved lists survive updates.
- [Tuition, location and training](src/data/schoolDetails.js) include the source and year when available. Drive times start in Northern Virginia. The map uses local [US Atlas](https://github.com/topojson/us-atlas) state outlines under the [ISC license](public/us-atlas-LICENSE.txt).
- [School deadlines](src/data/deadlines.js), [service dates and fees](src/data/cycle.js), [MCAT dates](src/data/mcatDates.js) and [percentiles](src/data/mcatPercentiles.js) are dated snapshots. Check school pages and service directories each cycle. Preserve conflicting dates and mark the earlier planning date. Do not copy a deadline into another year without an exact-year source.
- [National outcomes](src/data/aamcGrid.js) preserve the AAMC numerator, denominator and published percentage. Suppressed cells stay empty.
- The [tests](src/utils/admissions.test.js) cover documented policy boundaries and missing inputs. The [calendar tests](src/utils/applications.test.js) cover entry years, conflicting dates and fee calculations.

## Saving and Moving Data

The starting profile and school data are public. Edits, lists and tasks are saved locally under `jolene-predictor-v2`. Use **Profile > Export** to create a private JSON backup before clearing browser data or moving devices. Import it on the destination browser. A comparison scenario stays on the original device. Keep personal exports out of this public repository.

## Development

```sh
npm ci
npm run dev
```

Run the checks before publishing.

```sh
npm run lint
npm test
npm run build
npm run preview
```

The development server uses the root path. The production preview uses `/jolene-med-school/`. Pushes to `main` run the [Pages workflow](.github/workflows/deploy.yml), which tests, builds and publishes the site.
