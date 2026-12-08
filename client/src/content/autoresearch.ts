type ResearchQuestion = {
  id: string;
  status: "observed" | "lab" | "open" | "notFound";
  question: string;
  answer: string;
  sources: readonly { label: string; href: string }[];
};

// Edit these notes by hand after checking the public primary studies.
// Keep each answer scoped to what the study or search can actually support.
export const autoresearchReviewedOn = "2026-12-07";

export const autoresearchQuestions: readonly ResearchQuestion[] = [
  {
    id: "vision",
    status: "observed",
    question: "Are all vision findings the same?",
    answer:
      "No. MED13 reports describe changes in the retina (the light-sensing layer of the eye) and in the optic nerve (which carries signals to the brain). These are separate findings.",
    sources: [
      {
        label: "Snijders Blok et al., 2018 · MED13 case series",
        href: "https://link.springer.com/article/10.1007/s00439-018-1887-y",
      },
      {
        label: "Harada et al., 2025 · MED13 case report",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12549833/",
      },
    ],
  },
  {
    id: "brain-cells",
    status: "lab",
    question: "What do lab-grown brain cells tell us?",
    answer:
      "The CHOOSE study found changes in some early brain cells after disrupting MED13 in a lab model. That gives researchers a lead, but it doesn’t tell us what a person’s specific gene change does.",
    sources: [
      {
        label: "Li et al., 2023 · CHOOSE study",
        href: "https://www.nature.com/articles/s41586-023-06473-y",
      },
    ],
  },
  {
    id: "medicine",
    status: "notFound",
    question: "Can we identify a medicine for MED13?",
    answer:
      "Not from this search. We’re not using a separate AI model called CellGemma to rank medicines because we didn’t find published evidence that its predictions work for MED13. Studies of MED13L, a different gene, don’t fill that gap.",
    sources: [
      {
        label: "Wang et al., 2026 · CellGemma technical report",
        href: "https://storage.googleapis.com/deepmind-media/gemma/cellgemma-report.pdf",
      },
      {
        label: "Asadollahi et al., 2013 · study of MED13L, a separate gene",
        href: "https://www.nature.com/articles/ejhg201317",
      },
    ],
  },
  {
    id: "feeding-and-sleep",
    status: "open",
    question: "How common are feeding or sleep difficulties?",
    answer:
      "Both appear in published MED13 reports, but those reports don’t tell us how common either difficulty is or whether they tend to occur together.",
    sources: [
      {
        label: "Yang et al., 2025 · feeding difficulties",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12583948/",
      },
      {
        label: "Snijders Blok et al., 2018 · sleep difficulties",
        href: "https://link.springer.com/article/10.1007/s00439-018-1887-y",
      },
    ],
  },
];

export const med13DisMechUrl = "https://dismech.monarchinitiative.org/pages/disorders/MED13_Syndrome.html";
