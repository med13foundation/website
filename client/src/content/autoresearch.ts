// Keep language-neutral IDs, statuses and references together. The family-facing
// questions, answers and source labels live in autoresearchPage.questions.
export const autoresearchReviewedOn = "2026-12-07";

const snijdersBlok = "https://link.springer.com/article/10.1007/s00439-018-1887-y";
const harada = "https://pmc.ncbi.nlm.nih.gov/articles/PMC12549833/";
const choose = "https://www.nature.com/articles/s41586-023-06473-y";

export const autoresearchQuestions = [
  {
    id: "vision",
    status: "observed",
    sources: [
      { id: "cases", href: snijdersBlok },
      { id: "case", href: harada },
    ],
  },
  {
    id: "brain-cells",
    status: "lab",
    sources: [{ id: "study", href: choose }],
  },
  {
    id: "medicine",
    status: "notFound",
    sources: [
      { id: "cellGemma", href: "https://storage.googleapis.com/deepmind-media/gemma/cellgemma-report.pdf" },
      { id: "med13l", href: "https://www.nature.com/articles/ejhg201317" },
    ],
  },
  {
    id: "feeding-and-sleep",
    status: "open",
    sources: [
      { id: "feeding", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12583948/" },
      { id: "sleep", href: snijdersBlok },
    ],
  },
] as const;

export const med13DisMechUrl = "https://dismech.monarchinitiative.org/pages/disorders/MED13_Syndrome.html";

// A dated snapshot of merged changes, not a count of findings or individuals.
export const decemberReport = {
  asOf: "2026-12-15",
  highlights: [
    { id: "vision", studies: [snijdersBlok, harada] },
    { id: "hearing", studies: ["https://pmc.ncbi.nlm.nih.gov/articles/PMC12813948/"] },
    { id: "speech", studies: [snijdersBlok] },
    { id: "models", studies: [choose] },
  ],
  groups: {
    med13: [
      20909, 20903, 20871, 20862, 20858, 20855, 20822, 20816, 20814, 20809,
      20808, 20800, 20776, 20772, 20754, 20647, 20630, 20628, 20608, 20404,
      20392, 20390, 20377, 20282, 19411,
    ],
    related: [20749, 20567, 20316, 20314],
    technical: [20573, 19454],
  },
} as const;
