import type { AccentColor } from "./projects";

export interface CvPageContent {
  readonly documentTitle: string;
  readonly profileSummary: string;
  readonly trainingDetail: string;
  readonly experienceTitle: string;
  readonly skillsTitle: string;
  readonly backEndTitle: string;
  readonly toolingTitle: string;
  readonly languagesTitle: string;
  readonly educationTitle: string;
  readonly freelanceTitle: string;
  readonly earlyWorkTitle: string;
  readonly publicationTitle: string;
  readonly alsoTitle: string;
  readonly workedWithTitle: string;
  readonly presentLabel: string;
  readonly certificationTitle: string;
  readonly teachingTitle: string;
  readonly teachingLines: readonly string[];
}

export const cvPageContent = {
  documentTitle: "CV | Greg Telakis",
  profileSummary:
    "I design, code and care whether it worked. Raised product activation 81% across 45 Skyscanner articles and solo-built a site ranked No. 1 for backlinks among ECF-backed digital programmes. Now in React, Next.js and TypeScript, with motion and 3D.",
  trainingDetail: "Jun – Sep 2026, 720 hours",
  experienceTitle: "Experience",
  skillsTitle: "Skills",
  backEndTitle: "Back-end (working knowledge)",
  toolingTitle: "CMS & Tooling",
  languagesTitle: "Languages",
  educationTitle: "Education",
  freelanceTitle: "Freelance",
  earlyWorkTitle: "Projection mapping",
  publicationTitle: "Master thesis",
  alsoTitle: "Also",
  workedWithTitle: "Worked with",
  presentLabel: "Present",
  certificationTitle: "Certification",
  teachingTitle: "Teaching & documentation",
  teachingLines: ["Taught HTML, CSS and JS basics to designers (2 yrs) · 20+ developer handoff specs"],
} as const satisfies CvPageContent;

export const cvHighlightIndexes: Readonly<Record<string, readonly number[]>> = {
  "meliore-foundation": [0, 1, 2],
  "european-climate-foundation": [0, 1, 2],
  skyscanner: [0, 1, 2],
  bigpoint: [0, 1],
};

export const cvAbbreviations = [
  ["International", "Int'l"],
] as const satisfies readonly (readonly [string, string])[];

export const cvFreelanceIds: readonly string[] = [];

export const cvWorkedWith = [
  "Adobe Express",
  "Skyscanner",
  "Canva",
  "Bigpoint",
  "Edinburgh International Film Festival",
  "Lancet Countdown",
  "European Climate Foundation",
  "Government of Alberta",
  "Zero Carbon Analytics",
  "SteelWatch",
  "Gas Outlook",
] as const satisfies readonly string[];

export const cvBackEndSkills = [
  "Node.js",
  "REST APIs",
  "PHP (WordPress)",
  "MongoDB",
  "SQL",
] as const satisfies readonly string[];

export const cvToolingSkills = [
  "Sanity",
  "Contentful",
  "WordPress",
  "Git/GitHub",
  "Vercel",
  "Netlify",
  "Cloudflare",
  "Jira",
] as const satisfies readonly string[];

export const cvSectionAccents = {
  experience: "yellow",
  skills: "teal",
  languages: "pink",
  education: "yellow",
  also: "teal",
} as const satisfies Record<string, AccentColor>;
