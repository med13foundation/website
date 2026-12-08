// Keep global navigation short; study details stay on the Science page.
export const scienceMenu = [
  { id: "research-projects", labelKey: "sciencePage.projectsTitle" },
  { id: "what-is-med13-syndrome", labelKey: "sciencePage.learnLink" },
] as const;

export const scienceLearningLinks = [
  { id: "med13-facts", labelKey: "sciencePage.factsLink" },
  { id: "med13-explainer-video", labelKey: "sciencePage.videoLink" },
  { id: "symposium-recordings", labelKey: "sciencePage.recordingsLink" },
] as const;
