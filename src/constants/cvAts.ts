export interface CvAtsSectionTitles {
  readonly profile: string;
  readonly skills: string;
  readonly experience: string;
  readonly projects: string;
  readonly educationLanguages: string;
}

export interface CvAtsProject {
  readonly projectId: string;
  readonly summary: string;
  readonly showStack: boolean;
}

export interface CvAtsWordPressBuild {
  readonly projectId: string;
  readonly name?: string;
  readonly roleOverride?: string;
}

export interface CvAtsContent {
  readonly documentTitle: string;
  readonly headline: string;
  readonly location: string;
  readonly profile: string;
  readonly sectionTitles: CvAtsSectionTitles;
  readonly projects: readonly CvAtsProject[];
  readonly wordPressLabel: string;
  readonly wordPressBuilds: readonly CvAtsWordPressBuild[];
  readonly freelanceLabel: string;
  readonly trainingSummary: string;
  readonly languagesLabel: string;
}

export const cvAtsHighlightIndexes: Readonly<Record<string, readonly number[]>> = {
  orryana: [0, 1, 2],
  "meliore-foundation": [0, 1, 4],
  "european-climate-foundation": [0, 4],
  skyscanner: [0],
  bigpoint: [2],
};

const atsHeadline = "Design Engineer | Frontend Developer (React, Next.js, TypeScript)";

export const cvAtsContent = {
  documentTitle: "CV (ATS) | Greg Telakis",
  headline: atsHeadline,
  location: "Berlin, Germany (remote, EU)",
  profile:
    "Design Engineer with 13 years in digital design, UI/UX and the web, including leading the design and development of 25+ climate and energy websites. I design and build interfaces in React, Next.js and TypeScript, with motion (GSAP, Motion) and 3D (Blender, Three.js / React Three Fiber) as my strengths.",
  sectionTitles: {
    profile: "Profile",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    educationLanguages: "Education & Languages",
  },
  projects: [
    {
      projectId: "orryana",
      summary: "headless React platform with interactive finance calculators (see Experience)",
      showStack: false,
    },
    {
      projectId: "interactive-calculator",
      summary: "personal project, a compound interest app with live charts and saved scenarios",
      showStack: true,
    },
    {
      projectId: "gsap-cocktail-website",
      summary: "story-driven cocktail menu with animated transitions",
      showStack: true,
    },
  ],
  wordPressLabel: "Custom WordPress builds (PHP, ACF, JavaScript)",
  wordPressBuilds: [
    { projectId: "zero-carbon-analytics-original", name: "Zero Carbon Analytics" },
    { projectId: "steelwatch" },
    { projectId: "hydrogen-science-coalition" },
    { projectId: "core", name: "CORE", roleOverride: "first version designed & built" },
    { projectId: "gasoutlook" },
  ],
  freelanceLabel: "Freelance",
  trainingSummary:
    "720 hours of JavaScript, React, Next.js, Node.js, REST APIs and unit testing",
  languagesLabel: "Languages",
} as const satisfies CvAtsContent;

export const cvAtsContentDe = {
  documentTitle: "Lebenslauf (ATS) | Greg Telakis",
  headline: atsHeadline,
  location: "Berlin (remote, EU)",
  profile:
    "Design Engineer mit 13 Jahren Erfahrung in Digital Design, UI/UX und Web, darunter die Leitung von Design und Entwicklung für über 25 Klima- und Energie-Websites. Ich gestalte und baue Interfaces mit React, Next.js und TypeScript; Motion (GSAP, Motion) und 3D (Blender, Three.js / React Three Fiber) sind meine Stärken.",
  sectionTitles: {
    profile: "Profil",
    skills: "Kenntnisse",
    experience: "Berufserfahrung",
    projects: "Projekte",
    educationLanguages: "Ausbildung & Sprachen",
  },
  projects: [
    {
      projectId: "orryana",
      summary: "Headless-React-Plattform mit interaktiven Finanzrechnern (siehe Berufserfahrung)",
      showStack: false,
    },
    {
      projectId: "interactive-calculator",
      summary: "eigenes Projekt, eine Zinseszins-App mit Live-Diagrammen und gespeicherten Szenarien",
      showStack: true,
    },
    {
      projectId: "gsap-cocktail-website",
      summary: "Cocktailkarte als Geschichte erzählt, mit animierten Übergängen",
      showStack: true,
    },
  ],
  wordPressLabel: "Individuelle WordPress-Projekte (PHP, ACF, JavaScript)",
  wordPressBuilds: [
    { projectId: "zero-carbon-analytics-original", name: "Zero Carbon Analytics" },
    { projectId: "steelwatch" },
    { projectId: "hydrogen-science-coalition" },
    { projectId: "core", name: "CORE", roleOverride: "erste Version gestaltet & gebaut" },
    { projectId: "gasoutlook" },
  ],
  freelanceLabel: "Freiberuflich",
  trainingSummary:
    "720 Stunden JavaScript, React, Next.js, Node.js, REST-APIs und Unit-Tests",
  languagesLabel: "Sprachen",
} as const satisfies CvAtsContent;
