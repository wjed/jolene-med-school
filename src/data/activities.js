// What counts toward each activity, and the hour (or count) marks the score uses.
// minGood is where a category starts to look competitive; minGreat is where it looks strong.
// impactPer100 is how much each 100 hours (or each unit) moves the score, on a 0-10 scale.

export const ACTIVITY_CATEGORIES = [
  {
    id: "clinical_hours",
    label: "Clinical Hours",
    unit: "hours",
    description: "Hands-on patient care, like EMT shifts, scribing, or clinical volunteering.",
    impactPer100: 8,
    minGood: 200,
    minGreat: 500,
    explanation: "Schools weigh this heavily. 200 hours is competitive and 500 or more is strong.",
  },
  {
    id: "research_hours",
    label: "Research",
    unit: "hours",
    description: "Lab work, data collection, and literature reviews.",
    impactPer100: 7,
    minGood: 200,
    minGreat: 500,
    explanation: "Research sets applicants apart, especially at research-heavy schools. Posters and papers add more on top.",
  },
  {
    id: "volunteering_hours",
    label: "Non-Clinical Volunteering",
    unit: "hours",
    description: "Service that isn't patient care.",
    impactPer100: 5,
    minGood: 150,
    minGreat: 300,
    explanation: "Shows a habit of helping people outside of medicine. Schools with a service mission pay close attention to it.",
  },
  {
    id: "shadowing_hours",
    label: "Shadowing",
    unit: "hours",
    description: "Watching physicians at work.",
    impactPer100: 6,
    minGood: 40,
    minGreat: 100,
    explanation: "Shows you know what a doctor's day looks like. 40 to 100 hours is typical.",
  },
  {
    id: "leadership",
    label: "Leadership Roles",
    unit: "roles",
    description: "Officer positions, club president, team captain, and similar roles.",
    impactPer100: 9,
    minGood: 1,
    minGreat: 3,
    explanation: "One role with real responsibility counts for more than several titles.",
  },
  {
    id: "teaching",
    label: "Teaching and Tutoring",
    unit: "hours",
    description: "TA work, tutoring, and learning assistant jobs.",
    impactPer100: 6,
    minGood: 50,
    minGreat: 150,
    explanation: "Shows you can explain things clearly, which matters a lot in pediatrics.",
  },
  {
    id: "publications",
    label: "Posters and Papers",
    unit: "count",
    description: "Papers you wrote or helped write, plus conference abstracts and posters.",
    impactPer100: 10,
    minGood: 1,
    minGreat: 3,
    explanation: "Each one helps you stand out, and posters and abstracts count too.",
  },
  {
    id: "awards",
    label: "Honors and Awards",
    unit: "count",
    description: "Scholarships, Dean's List, and department honors.",
    impactPer100: 5,
    minGood: 1,
    minGreat: 3,
    explanation: "Recognition that backs up your grades.",
  },
];

// Jolene's starting activity numbers, from her resume (Dec 2026) plus her earlier LinkedIn.
// Hours marked "est." aren't on the resume; correct them in the Profile tab.
export const JOLENE_DEFAULT_ACTIVITIES = {
  clinical_hours: 1300,  // Centre LifeLink volunteer EMT ~540 (12 hrs/wk over ~45 school weeks, Aug 2025-now)
                         // + St. James sports-medicine EMT ~360 est. (May 2025-Feb 2026)
                         // + Star Family Medicine medical assistant ~400 est. (May-Aug 2026)
  research_hours: 300,   // Depression Lab research assistant (est., unchanged)
  volunteering_hours: 50, // Non-clinical service (est., unchanged)
  shadowing_hours: 40,   // Pediatrics shadowing with Dr. Hutchinson, 5+ years (est., unchanged)
  leadership: 2,         // Founded Psych TA review sessions + Alpha Epsilon Delta sub-chair (LinkedIn)
  teaching: 200,         // Biology Learning Assistant (80 students) + Psych TA (300 students) (est., unchanged)
  publications: 0,
  awards: 2,             // Dean's List every semester + Diversity in Healthcare certificate (LinkedIn)
};
