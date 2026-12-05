import type { CaseStudyImageKey } from "./caseStudies";
import type { ProjectFrame } from "./projects";

export type PortfolioImageRef =
  | { readonly from: "project"; readonly src: string }
  | { readonly from: "caseStudy"; readonly key: CaseStudyImageKey };

export interface PortfolioScreen {
  readonly image: PortfolioImageRef;
  readonly caption: string;
  readonly frame?: ProjectFrame;
}

export type PortfolioCaseLayout = "spread" | "compact";

export interface PortfolioCaseStudy {
  readonly projectId: string;
  readonly layout: PortfolioCaseLayout;
  readonly problem: string;
  readonly role: string;
  readonly decisions: readonly string[];
  readonly result: string;
  readonly hero: PortfolioImageRef;
  readonly screens: readonly PortfolioScreen[];
  readonly confirm?: string;
  readonly caseStudyId?: string;
}

export interface PortfolioFilm {
  readonly projectId: string;
  readonly stills: readonly PortfolioScreen[];
}

export interface PortfolioMotionProject {
  readonly projectId: string;
  readonly image: PortfolioImageRef;
}

export interface PortfolioStill {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export interface PortfolioMotionExtra {
  readonly title: string;
  readonly meta: string;
  readonly text: string;
  readonly image: PortfolioStill;
}

export interface PortfolioMotion {
  readonly title: string;
  readonly intro: string;
  readonly projects: readonly PortfolioMotionProject[];
  readonly extra: PortfolioMotionExtra;
}

export interface PortfolioPdfContent {
  readonly documentTitle: string;
  readonly coverLabel: string;
  readonly problemLabel: string;
  readonly roleLabel: string;
  readonly decisionsLabel: string;
  readonly resultLabel: string;
  readonly caseStudyLinkLabel: string;
  readonly caseStudies: readonly PortfolioCaseStudy[];
  readonly film: PortfolioFilm;
  readonly motion: PortfolioMotion;
  readonly moreWorkTitle: string;
  readonly moreWorkIds: readonly string[];
}

const project = (src: string): PortfolioImageRef => ({ from: "project", src });
const caseStudy = (key: CaseStudyImageKey): PortfolioImageRef => ({ from: "caseStudy", key });

export const portfolioPdfContent = {
  documentTitle: "Greg Telakis | Portfolio",
  coverLabel: "Portfolio 2026",
  problemLabel: "Problem",
  roleLabel: "My role",
  decisionsLabel: "Key decisions",
  resultLabel: "Result",
  caseStudyLinkLabel: "Full case study",
  caseStudies: [
    {
      projectId: "orryana",
      layout: "spread",
      problem:
        "Orryana, a finance creator with 30k+ followers, had outgrown WordPress. She needed a faster platform for finance guides and interactive calculators.",
      role: "Design and front-end, end to end, as a freelancer.",
      decisions: [
        "Headless React with Next.js, TypeScript and Tailwind instead of another WordPress theme.",
        "Calculators as reusable components, with the calculation logic kept separate from the UI.",
        "Motion that supports reading, not decoration.",
        "AI-assisted workflow: I build with Claude Code under a written rulebook covering plan-before-code, strict TypeScript, a definition of done and git writes reserved for me.",
      ],
      result: "A live preview is online; the launch on orryana.com is in progress.",
      hero: project("/images/projects/orryana/cover.jpg"),
      screens: [
        {
          image: project("/images/projects/orryana/preview-page-01.jpg"),
          caption: "Article page with tips and a chart",
        },
        {
          image: project("/images/projects/orryana/preview-page-02.jpg"),
          caption: "Finance guides with topic filters",
        },
      ],
    },
    {
      projectId: "zero-carbon-analytics-original",
      layout: "spread",
      caseStudyId: "zero-carbon-analytics",
      problem:
        "An independent group of climate researchers had no website of its own. They needed a credible home for briefings and explainers that they could publish to themselves.",
      role: "Sole designer and developer: brand, UI and the custom WordPress theme.",
      decisions: [
        "A colour per research topic, carried through logo variants and banners, so readers tell the fields apart at a glance.",
        "A custom WordPress theme with ACF and Gutenberg, so the researchers could publish on their own, quickly.",
        "Later, when a move to a headless stack was discussed, I recommended staying on WordPress: the researchers were fast and confident with it, and a migration would have cost them months for little reader benefit.",
      ],
      result:
        "200+ publications between launch in 2021 and the end of 2025, with more backlinks and shares than any other ECF-backed digital programme. I later led the 2025 refresh, coordinating the design and development agencies.",
      hero: project("/images/projects/zero-carbon-analytics-original/cover.jpg"),
      screens: [
        { image: caseStudy("zca-wireframe-mobile"), caption: "Adobe XD wireframe, 2021" },
        { image: caseStudy("zca-final-mobile"), caption: "The live topic page" },
      ],
    },
    {
      projectId: "steelwatch",
      layout: "spread",
      problem:
        "An independent organisation analysing the steel industry's path to decarbonisation needed a brand and a site that works in English, Japanese and Korean.",
      role: "I designed the brand and UI and led the external developer who built the site.",
      decisions: [
        "Three-language layouts for English, Japanese and Korean.",
        "A searchable archive of 170+ reports, filtered by category, tag and date.",
        "Interactive data tools added later: an emissions calculator and a corporate transformation tracker.",
      ],
      result: "170+ successful publications.",
      hero: project("/images/projects/steelwatch/cover-en.jpg"),
      screens: [
        {
          image: project("/images/projects/steelwatch/preview-page-02.jpg"),
          caption: "Japanese reports archive",
        },
        {
          image: project("/images/projects/steelwatch/preview-page-01.jpg"),
          caption: "Company profile with report",
        },
      ],
    },
    {
      projectId: "core",
      layout: "spread",
      problem:
        "Public-opinion research on climate and energy needed a platform that presents its data and insights on public attitudes and policies.",
      role: "I designed and coded a fast first prototype, then built the current WordPress theme from a UX/UI designer's design.",
      decisions: [
        "A first version designed and coded from scratch, done quickly to serve as a prototype.",
        "A custom WordPress theme built from the UX/UI designer's design.",
      ],
      result: "[CONFIRM: a result for CORE]",
      hero: project("/images/projects/core/cover.jpg"),
      screens: [
        {
          image: project("/images/projects/core/preview-page-02.jpg"),
          caption: "Data Explorer with country filters and a chart",
        },
        {
          image: project("/images/projects/core/preview-page-04.jpg"),
          caption: "Our Research overview with publication cards",
        },
      ],
    },
    {
      projectId: "interactive-calculator",
      layout: "spread",
      problem:
        "Compound interest is abstract; savings goals feel far away when they are just numbers.",
      role: "Designed and built, end to end.",
      decisions: ["Real-time feedback, so savings goals feel tangible."],
      result: "Sliders, real-time charts and saved scenarios to compare.",
      hero: project("/images/projects/interactive-calculator/cover.jpg"),
      screens: [
        {
          image: project("/images/projects/interactive-calculator/page-01.jpg"),
          caption: "Saved scenario compared with the current one",
        },
        {
          image: project("/images/projects/interactive-calculator/mobile-02.jpg"),
          caption: "Savings goal calculator on mobile",
        },
      ],
    },
    {
      projectId: "hydrogen-science-coalition",
      layout: "compact",
      problem:
        "Hydrogen's real role in the energy transition is hard to see without the full picture, cancelled projects included.",
      role: "I designed the UI for the whole tracker system, from search and filters to data tables.",
      decisions: ["A database of hydrogen projects worldwide, with cancelled ones kept visible."],
      result: "Over 60 global media mentions.",
      hero: project("/images/projects/hydrogen-science-coalition/cover.jpg"),
      screens: [],
    },
  ],
  film: {
    projectId: "can-big-tech-stop-flying",
    stills: [
      {
        image: project("/images/projects/can-big-tech-stop-flying/still-01.jpg"),
        caption: "Tech's top seven added $3.4 trillion in 2020",
      },
      {
        image: project("/images/projects/can-big-tech-stop-flying/still-02.jpg"),
        caption: "Global flights dropping in 2020",
      },
      {
        image: project("/images/projects/can-big-tech-stop-flying/still-04.jpg"),
        caption: "Captain Obvious",
      },
      {
        image: project("/images/projects/can-big-tech-stop-flying/still-06.jpg"),
        caption: "Biggest corporate travel spenders 2019",
      },
    ],
  },
  motion: {
    title: "3D & motion",
    intro:
      "3D is where I come from: projection mapping, festival work and game marketing. Now I'm bringing it to the web.",
    projects: [
      {
        projectId: "atmosphere-hellboy",
        image: project("/images/projects/atmosphere-hellboy/still-02.jpg"),
      },
      {
        projectId: "project-lifehouse",
        image: project("/images/projects/project-lifehouse/still-03.jpg"),
      },
      {
        projectId: "inspiration-burns",
        image: project("/images/projects/inspiration-burns/still-02.jpg"),
      },
    ],
    extra: {
      title: "Bigpoint · Drakensang Online",
      meta: "2013–2016",
      text: "[CONFIRM: what I did on the 3D models and which tools I used]",
      image: {
        src: "/images/projects/drakensang-online/still-01.jpg",
        width: 640,
        height: 306,
        alt: "Bone Wings teaser for Drakensang Online: a winged skeleton mount in a torch-lit dungeon",
      },
    },
  },
  moreWorkTitle: "More work",
  moreWorkIds: [
    "zero-carbon-analytics-rebrand",
    "gasoutlook",
    "skyscanner-app",
    "lancet-countdown",
    "action-fc",
    "plant-pal",
  ],
} as const satisfies PortfolioPdfContent;
