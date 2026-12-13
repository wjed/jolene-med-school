# Jolene MedPredictor Product Plan

## Product Goal

Make the app a private, source-backed pre-med command center for Jolene. It should help her answer four practical questions every week:

1. Where does my application stand right now?
2. What should I do next to improve it?
3. Which schools belong on my list, and why?
4. What evidence do I have for essays, interviews, and competencies?

## Implemented In This Pass

### 1. Evidence-Backed Data Layer

- Added a centralized source registry in `src/data/sources.js`.
- Added reusable citation UI in `src/components/Evidence.jsx`.
- Added source links under application scores, MCAT context, activity charts, school probabilities, simulator outputs, report charts, and advisor guidance.
- Clearly marks school stats as either curated project stats or planning estimates.
- Added direct verification links for MD/DO sources, including AAMC FACTS, MSAR, AMCAS deadlines, Choose DO, LCME, COCA, and AAMC competency resources.

### 2. Application Plan Workspace

- Added a new `Plan` tab.
- Added source-backed tasks grouped by Now, Next, and Later.
- Added persistent checklist state in the profile so checked tasks are saved with the rest of the profile.
- Added readiness metrics: application score, reachable schools, shortlist count, and checklist completion.
- Added AAMC competency coverage mapping from Jolene's activities.

### 3. Better Pre-Med Workflow

- The app now pushes toward practical applicant work, not just passive score viewing.
- Shortlist progress is treated as a core metric.
- Research output, pediatric shadowing, service, letters, activity stories, personal statement, secondaries, and official school verification are represented as trackable tasks.
- Advisor guidance is deterministic and cites source families instead of pretending to be live AI.

### 4. Data Trust Improvements

- School Matcher now gives source context below model probabilities.
- Strength Report now cites score context for GPA, MCAT, activity scoring, competency mapping, and school verification.
- Simulator now explicitly warns that projected changes are model estimates.
- Sidebar score links to AAMC FACTS context so even the persistent score badge is sourced.

## Next High-Value Upgrades

### Phase 1: Official School Data Deepening

- Replace remaining estimated school GPA/MCAT/acceptance inputs with school-specific verified values.
- Add per-school source fields for:
  - official admissions page
  - MSAR verification note
  - Choose DO profile
  - prerequisites page
  - deadline page
  - letter requirements page
- Add "last verified" dates to every school record.
- Add a warning state for schools not verified within 6 months.

### Phase 2: Application Materials Studio

- Add an essay/story bank connected to the competency map.
- Track activity descriptions, most meaningful experiences, personal statement drafts, and secondary prompts.
- Add school-specific "Why this school?" notes tied to the shortlist.
- Add exportable application packet summaries.

### Phase 3: Timeline And Calendar

- Add application-cycle target year.
- Generate a month-by-month timeline from MCAT date and target submission date.
- Add reminders for:
  - MCAT registration
  - transcript request
  - letters
  - personal statement draft
  - primary submission
  - secondary turnaround
  - interview preparation
- Optionally export tasks to calendar.

### Phase 4: Better School List Strategy

- Add shortlist balance scoring:
  - reach/target/safety mix
  - MD/DO mix
  - PA/regional/national mix
  - public/private mix
  - mission fit
  - pediatrics fit
  - OOS friendliness
- Add school comparison view for shortlisted schools.
- Add "why this school is on the list" notes.

### Phase 5: Privacy And Reliability

- Add a settings page with export/import backup.
- Add automated browser smoke tests for all tabs.
- Add CI deployment checks.

## Data Philosophy

The app should never imply certainty where the source data does not support it. Use three categories:

- Profile data: entered by Jolene or Will.
- Verified source data: tied to a URL and last-checked date.
- Planning estimate: useful for modeling, but must be verified before application decisions.

The UI should always show which category a number belongs to.
