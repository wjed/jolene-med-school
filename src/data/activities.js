export const ACTIVITY_CATEGORIES = [
  {
    id: "clinical_hours",
    label: "Clinical Hours",
    unit: "hours",
    description: "Hands-on patient care, like EMT shifts, scribing, or clinical volunteering.",
  },
  {
    id: "research_hours",
    label: "Research",
    unit: "hours",
    description: "Lab work, data collection, and literature reviews.",
  },
  {
    id: "volunteering_hours",
    label: "Non-Clinical Volunteering",
    unit: "hours",
    description: "Service that isn't patient care.",
  },
  {
    id: "shadowing_hours",
    label: "Shadowing",
    unit: "hours",
    description: "Watching physicians at work.",
  },
  {
    id: "leadership",
    label: "Leadership Roles",
    unit: "roles",
    description: "Officer positions, club president, team captain, and similar roles.",
  },
  {
    id: "teaching",
    label: "Teaching and Tutoring",
    unit: "hours",
    description: "TA work, tutoring, and learning assistant jobs.",
  },
  {
    id: "publications",
    label: "Posters and Papers",
    unit: "count",
    description: "Papers you wrote or helped write, plus conference abstracts and posters.",
  },
  {
    id: "awards",
    label: "Honors and Awards",
    unit: "count",
    description: "Scholarships, Dean's List, and department honors.",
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
