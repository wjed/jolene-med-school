// Activity categories with impact weights for admissions scoring
// Impact is scored 0-10 per category; these are multipliers per 100 hours (or per unit)

export const ACTIVITY_CATEGORIES = [
  {
    id: "clinical_hours",
    label: "Clinical Hours",
    unit: "hours",
    icon: "🏥",
    description: "Direct patient care — EMT shifts, scribe, clinical volunteering, etc.",
    impactPer100: 8,
    minGood: 200,
    minGreat: 500,
    color: "#ef4444",
    explanation: "Clinical experience is the #1 signal med schools look for. 200+ hours is competitive; 500+ is excellent.",
  },
  {
    id: "research_hours",
    label: "Research Experience",
    unit: "hours",
    icon: "🔬",
    description: "Lab work, data collection, literature reviews, publications.",
    impactPer100: 7,
    minGood: 200,
    minGreat: 500,
    color: "#8b5cf6",
    explanation: "Research distinguishes applicants, especially for research-focused schools. Publications add bonus points.",
  },
  {
    id: "volunteering_hours",
    label: "Community Volunteering",
    unit: "hours",
    icon: "🤝",
    description: "Non-clinical volunteering showing commitment to service.",
    impactPer100: 5,
    minGood: 150,
    minGreat: 300,
    color: "#f59e0b",
    explanation: "Demonstrates altruism and community focus — key in mission-driven MD programs.",
  },
  {
    id: "shadowing_hours",
    label: "Physician Shadowing",
    unit: "hours",
    icon: "👨‍⚕️",
    description: "Observing physicians in clinical settings.",
    impactPer100: 6,
    minGood: 40,
    minGreat: 100,
    color: "#06b6d4",
    explanation: "Shows you understand what being a doctor actually looks like. 40-100 hours is standard.",
  },
  {
    id: "leadership",
    label: "Leadership Roles",
    unit: "positions",
    icon: "⭐",
    description: "Officer positions, club president, team captain, etc.",
    impactPer100: 9,
    minGood: 1,
    minGreat: 3,
    color: "#ec4899",
    explanation: "Leadership quality > quantity. Each meaningful role shows initiative and impact.",
  },
  {
    id: "teaching",
    label: "Teaching / Tutoring",
    unit: "hours",
    icon: "📚",
    description: "TA roles, tutoring, learning assistant positions.",
    impactPer100: 6,
    minGood: 50,
    minGreat: 150,
    color: "#10b981",
    explanation: "Especially valued for pediatrics. Demonstrates communication and passion for education.",
  },
  {
    id: "publications",
    label: "Publications / Abstracts",
    unit: "count",
    icon: "📄",
    description: "First-author papers, co-author papers, conference abstracts.",
    impactPer100: 10,
    minGood: 1,
    minGreat: 3,
    color: "#3b82f6",
    explanation: "Each publication is a significant differentiator. Even posters and abstracts count.",
  },
  {
    id: "awards",
    label: "Honors & Awards",
    unit: "count",
    icon: "🏆",
    description: "Scholarships, Dean's List, departmental honors.",
    impactPer100: 5,
    minGood: 1,
    minGreat: 3,
    color: "#f97316",
    explanation: "Academic recognition signals excellence beyond GPA numbers.",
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
