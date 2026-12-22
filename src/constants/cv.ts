import type { CaseStudyId } from "./caseStudies";
import type { AccentColor, ProjectDiscipline } from "./projects";

type CalendarMonth =
  | "01"
  | "02"
  | "03"
  | "04"
  | "05"
  | "06"
  | "07"
  | "08"
  | "09"
  | "10"
  | "11"
  | "12";

export type YearMonth = `${number}-${CalendarMonth}`;
export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type CefrRange = CefrLevel | `${CefrLevel}/${CefrLevel}`;
export type LanguageProficiency = "native" | "near-native" | "intermediate";
export type TimelineEntryKind = "work" | "training";
export type TimelineMilestoneKind = "certification" | "project";
export type ProfileLinkKind = "linkedin" | "github";
export type PublicationKind = "master-thesis";

export interface ProfileLink {
  readonly kind: ProfileLinkKind;
  readonly handle: string;
  readonly href: string;
}

export interface ProfileWebsite {
  readonly label: string;
  readonly href: string;
}

export interface Profile {
  readonly name: string;
  readonly title: string;
  readonly about: string;
  readonly location: string;
  readonly website: ProfileWebsite;
  readonly links: readonly ProfileLink[];
}

export interface TimelineCaseStudy {
  readonly label: string;
  readonly id: CaseStudyId;
}

export interface TimelineEntry {
  readonly id: string;
  readonly kind: TimelineEntryKind;
  readonly title: string;
  readonly organisation: string;
  readonly location: string;
  readonly start: YearMonth;
  readonly end: YearMonth | "present";
  readonly highlights: readonly string[];
  readonly keyResults?: readonly string[];
  readonly caseStudies?: readonly TimelineCaseStudy[];
}

export interface TimelineMilestoneLink {
  readonly href: string;
  readonly external: boolean;
}

export interface TimelineMilestone {
  readonly id: string;
  readonly kind: TimelineMilestoneKind;
  readonly title: string;
  readonly subtitle: string;
  readonly start: YearMonth;
  readonly end?: YearMonth | "present";
  readonly link?: TimelineMilestoneLink;
}

export type TimelineItem = TimelineEntry | TimelineMilestone;

export interface EducationAward {
  readonly name: string;
  readonly year: number;
}

export interface EducationEntry {
  readonly id: string;
  readonly degree: string;
  readonly institution: string;
  readonly startYear: number;
  readonly endYear: number;
  readonly award?: EducationAward;
}

export interface FreelanceEntry {
  readonly id: string;
  readonly client: string;
  readonly role: string;
  readonly start: YearMonth;
  readonly end: YearMonth;
  readonly summary: string;
}

export interface EarlyWorkEntry {
  readonly id: string;
  readonly client: string;
  readonly role: string;
  readonly year: number;
  readonly summary: string;
}

export interface Publication {
  readonly id: string;
  readonly title: string;
  readonly kind: PublicationKind;
  readonly year: number;
  readonly href: string;
}

export interface Language {
  readonly name: string;
  readonly proficiency: LanguageProficiency;
  readonly cefr: CefrRange;
}

export interface SkillSubgroup {
  readonly title: string;
  readonly skills: readonly string[];
}

export interface SkillGroup {
  readonly id: string;
  readonly title: string;
  readonly discipline: ProjectDiscipline | null;
  readonly skills: readonly string[];
  readonly subgroup?: SkillSubgroup;
}

export const profileLinkLabels = {
  linkedin: "LinkedIn",
  github: "GitHub",
} as const satisfies Record<ProfileLinkKind, string>;

export const profile = {
  name: "Greg Telakis",
  title: "Design Engineer | Creative UI Engineer",
  about:
    "Design Engineer with 13 years in digital design, UI/UX and the web, including leading the design and development of 25+ climate and energy websites. I design and build interfaces in React, Next.js and TypeScript, with motion (GSAP, Motion) and 3D (Blender, Three.js / React Three Fiber) as my strengths. I’ve also taught HTML and CSS to designers and written handoff specs for external developers.",
  location: "Berlin",
  website: {
    label: "gtelakis.com",
    href: "https://gtelakis.com",
  },
  links: [
    {
      kind: "linkedin",
      handle: "gregtel",
      href: "https://www.linkedin.com/in/gregtel",
    },
    {
      kind: "github",
      handle: "greg-motion-dev",
      href: "https://github.com/greg-motion-dev",
    },
  ],
} as const satisfies Profile;

export const timeline = [
  {
    id: "orryana",
    kind: "work",
    title: "Design Engineer (Freelance)",
    organisation: "Orryana (orryana.com)",
    location: "Berlin (DE) · Remote",
    start: "2026-03",
    end: "present",
    highlights: [
      "Moving a finance brand with 30k+ followers off WordPress by designing and building its headless platform in Next.js and TypeScript.",
      "Turned financial formulas into interactive Recharts calculators, with calculation logic kept separate from the UI.",
      "Hold AI-written code to 5 checks before it counts as done: tsc, lint, build, responsive layout and reduced motion.",
    ],
    caseStudies: [{ label: "Orryana", id: "orryana" }],
  },
  {
    id: "sanity-certified-content-operator",
    kind: "certification",
    title: "Sanity Certified Content Operator",
    subtitle: "Sanity",
    start: "2026-05",
    link: {
      href: "https://www.sanity.io/learn/certification/sanity-certified-content-operator/share/g2bqtK6YZ",
      external: true,
    },
  },
  {
    id: "meliore-foundation",
    kind: "work",
    title: "Team Lead Media Design & Web Development",
    organisation: "Meliore Foundation",
    location: "Berlin (DE) · Remote",
    start: "2023-06",
    end: "2025-12",
    highlights: [
      "Designed the search, filters and data tables for the Hydrogen Science Coalition’s tracker, now covering 192 projects.",
      "Led the Zero Carbon Analytics rebrand to launch after an agency dropped out, cutting 19 planned modules to 16.",
      "Led 25+ climate and energy sites for audiences in 8+ countries (2020–2025, across both foundations), designing and building about 10 end to end myself.",
      "Led a graphic designer and a developer on Gas Outlook’s redesign, then designed and prototyped its language switcher, with right-to-left support, and its infographics.",
      "Wrote 20+ technical handoff specs for external developers and agencies, covering typography in rem, multilingual and RTL/Cyrillic/CJK font fallbacks, component states and gaps between prototype and live site.",
    ],
    keyResults: ["192 projects", "25+ climate and energy sites"],
    caseStudies: [
      { label: "Zero Carbon Analytics", id: "zero-carbon-analytics-rebrand" },
      { label: "Gas Outlook", id: "gasoutlook" },
    ],
  },
  {
    id: "european-climate-foundation",
    kind: "work",
    title: "Team Lead Media Design & Web Development",
    organisation: "European Climate Foundation",
    location: "Berlin (DE) · Remote",
    start: "2020-01",
    end: "2023-06",
    highlights: [
      "Designed and built the original Zero Carbon Analytics site alone. It ranked No. 1 for backlinks and shares among ECF-backed digital programmes.",
      "Enabled researchers to release 200+ publications without writing code, through topic-based templates and structured editing (2021–2025).",
      "Launched SteelWatch in 3 languages by designing the brand and UI, writing the technical spec and leading its external developer.",
      "Designed and led the first two versions of Gas Outlook, a journalism outlet on global gas markets.",
      "Taught HTML, CSS and basic JavaScript for 2 years to graphic designers at the European Climate Foundation, the Meliore Foundation and partner organisations, so they could work more effectively with in-house and external developers.",
    ],
    keyResults: ["No. 1 for backlinks and shares"],
    caseStudies: [
      { label: "Zero Carbon Analytics", id: "zero-carbon-analytics" },
      { label: "SteelWatch", id: "steelwatch" },
      { label: "Gas Outlook", id: "gasoutlook" },
    ],
  },
  {
    id: "skyscanner",
    kind: "work",
    title: "Web & Content Lead, WordPress Blogs",
    organisation: "Skyscanner / Capital GES",
    location: "Berlin (DE) · Remote",
    start: "2016-07",
    end: "2020-01",
    highlights: [
      "Raised product activation 81% across 45 articles on near-flat traffic by redesigning them with interactive buttons, tables and highlight boxes.",
      "Ranked the German-language blog 2nd of 30+ markets for user activations.",
      "Managed the development of travel blog pages for 5 countries and led 10+ freelancers.",
      "Applied SQL-driven data analysis to uncover traveler trends, translating insights into targeted visual communication and UI component tests.",
    ],
    keyResults: ["81%"],
  },
  {
    id: "bigpoint",
    kind: "work",
    title: "Digital Media Creative",
    organisation: "Bigpoint GmbH",
    location: "Berlin (DE)",
    start: "2013-04",
    end: "2016-07",
    highlights: [
      "Prototyped in-game interfaces and produced the most-viewed teasers of the company’s 2015 campaigns.",
      "Coordinated 150 volunteers across 22 language teams.",
      "Produced 3D-based social ads for Facebook, Twitch and other channels, new for the company at the time: rendered the game's existing monster and item models, adjusted them to each scene and animated the results in After Effects.",
    ],
    keyResults: ["most-viewed teasers"],
  },
  {
    id: "spiced-academy",
    kind: "training",
    title: "Modern Frontend Development Bootcamp",
    organisation: "SPICED Academy",
    location: "Berlin (DE) · Remote",
    start: "2026-06",
    end: "2026-09",
    highlights: [
      "16-week full-time remote program: 720 hours (960 lessons) of programming practice covering JavaScript, React, Next.js, Node.js, REST APIs and unit testing.",
      "Built projects in pair programming and agile teams, including AI-assisted development with Claude Code.",
      "Deepened GSAP and Motion alongside the program through dedicated courses and projects.",
    ],
  },
] as const satisfies readonly TimelineItem[];

export const education = [
  {
    id: "university-of-edinburgh",
    degree: "MSc Design & Digital Media",
    institution: "University of Edinburgh (UK)",
    startYear: 2011,
    endYear: 2012,
    award: {
      name: "Andrew Grant Bequest Award for Excellence",
      year: 2012,
    },
  },
  {
    id: "edinburgh-napier-university",
    degree: "BA (Honours) Design & Digital Media",
    institution: "Edinburgh Napier University (UK)",
    startYear: 2009,
    endYear: 2011,
  },
  {
    id: "hanze-university-groningen",
    degree: "BA International Communication & Digital Media",
    institution: "Hanze University Groningen (NL)",
    startYear: 2007,
    endYear: 2009,
  },
] as const satisfies readonly EducationEntry[];

export const freelance = [
  {
    id: "adobe",
    client: "Adobe",
    role: "German Language UI Tester",
    start: "2022-02",
    end: "2025-02",
    summary:
      "Tested new UI and its functionality for German-speaking users, mostly in Adobe Express and its features.",
  },
  {
    id: "canva",
    client: "Canva",
    role: "Content Writer (Design)",
    start: "2019-12",
    end: "2022-07",
    summary:
      "Crafted educational content (in German) on design principles, color theory, and typography for Canva's digital media platform.",
  },
] as const satisfies readonly FreelanceEntry[];

export const earlyWork = [
  {
    id: "edinburgh-international-film-festival",
    client: "Edinburgh International Film Festival",
    role: "Project Coordinator / Visual Artist / Projection Mapping",
    year: 2012,
    summary:
      "Designed visual special effects in projection mapping format for the re-screening of Hellboy (2004), with 3D and 2D environments enhancing the audience's movie experience.",
  },
  {
    id: "city-of-edinburgh-council",
    client: "City of Edinburgh Council",
    role: "Project Coordinator / Designer - Projection Mapping",
    year: 2012,
    summary:
      "Planned and designed an audiovisual projection mapping event at the Robert Burns Monument ahead of the Edinburgh Fringe Festival, with 3D animated landscapes.",
  },
  {
    id: "edinburgh-anatomical-museum",
    client: "Edinburgh Anatomical Museum",
    role: "Project Coordinator / Visual Artist - Projection Mapping",
    year: 2012,
    summary:
      "Planned and organized an audiovisual installation event with projection mapping elements.",
  },
] as const satisfies readonly EarlyWorkEntry[];

export const publications = [
  {
    id: "the-rise-of-projection-mapping",
    title: "The Rise of Projection Mapping",
    kind: "master-thesis",
    year: 2012,
    href: "https://drive.google.com/file/d/0B-xQlVkklvCwZ2JQS1QzT3lzcTA/view?usp=sharing&resourcekey=0-TU_98FWqdkHiVyyNlUoxlw",
  },
] as const satisfies readonly Publication[];

export const languageProficiencyAccent = {
  native: "yellow",
  "near-native": "teal",
  intermediate: "pink",
} as const satisfies Record<LanguageProficiency, AccentColor>;

export const languages = [
  { name: "German", proficiency: "native", cefr: "C2" },
  { name: "Greek", proficiency: "native", cefr: "C2" },
  { name: "English", proficiency: "near-native", cefr: "C2" },
  { name: "Dutch", proficiency: "near-native", cefr: "C2" },
  { name: "Spanish", proficiency: "intermediate", cefr: "B1" },
  { name: "Portuguese", proficiency: "intermediate", cefr: "B1" },
] as const satisfies readonly Language[];

export const skillGroups = [
  {
    id: "frontend",
    title: "Front-end",
    discipline: "frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "Tailwind CSS v4",
      "Vite",
    ],
    subgroup: {
      title: "Back-end",
      skills: ["Node.js", "PHP", "MongoDB", "REST APIs"],
    },
  },
  {
    id: "ux-ui-brand",
    title: "UX/UI & Brand",
    discipline: "design",
    skills: [
      "Figma",
      "Design Systems",
      "UI/UX Strategy",
      "Prototyping",
      "Photoshop",
      "Illustrator",
    ],
  },
  {
    id: "motion-3d",
    title: "Motion & 3D",
    discipline: "motion",
    skills: [
      "Three.js",
      "React Three Fiber (R3F)",
      "WebGL",
      "GSAP (ScrollTrigger)",
      "Motion (formerly Framer Motion)",
      "After Effects",
      "Lottie",
      "Blender",
    ],
  },
  {
    id: "cms-tooling",
    title: "CMS & Tooling",
    discipline: null,
    skills: [
      "Sanity",
      "WordPress",
      "Gutenberg",
      "ACF",
      "Contentful",
      "Git",
      "GitHub",
      "Vercel",
      "Netlify",
      "VS Code",
      "Cursor",
      "Claude Code",
      "Chrome DevTools",
      "SQL",
      "Cloudflare",
      "Cloudways",
      "GoDaddy",
      "Jira",
      "Monday.com",
      "Miro",
      "Slack",
      "MadMapper",
      "Premiere Pro",
      "Ableton",
      "Audacity",
    ],
  },
] as const satisfies readonly SkillGroup[];

export type SkillName = (typeof skillGroups)[number]["skills"][number];

export interface TechStackContent {
  readonly title: string;
  readonly workingKnowledgeTitle: string;
}

export const techStackContent = {
  title: "Tech Stack",
  workingKnowledgeTitle: "Working knowledge",
} as const satisfies TechStackContent;

export const workingKnowledgeSkills = [
  "Node.js",
  "REST APIs",
  "PHP",
  "MongoDB",
  "SQL",
] as const satisfies readonly string[];

export interface ExperienceContent {
  readonly title: string;
  readonly presentLabel: string;
  readonly educationTitle: string;
  readonly languagesTitle: string;
  readonly alsoTitle: string;
  readonly freelanceLabel: string;
  readonly earlyWorkLabel: string;
}

export const experienceContent = {
  title: "Experience",
  presentLabel: "Present",
  educationTitle: "Education & Certification",
  languagesTitle: "Languages",
  alsoTitle: "Also",
  freelanceLabel: "Freelance",
  earlyWorkLabel: "Projection mapping",
} as const satisfies ExperienceContent;

export const publicationKindLabels = {
  "master-thesis": "Master thesis",
} as const satisfies Record<PublicationKind, string>;
