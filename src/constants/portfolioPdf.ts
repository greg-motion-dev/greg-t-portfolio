import type { CaseStudyImageKey } from "./caseStudies";
import type { PortfolioStage, PortfolioVisualKey } from "./portfolioVisuals";
import type { ProjectFrame } from "./projects";

export type PortfolioImageRef =
  | { readonly from: "project"; readonly src: string }
  | { readonly from: "caseStudy"; readonly key: CaseStudyImageKey };

export interface PortfolioScreen {
  readonly image: PortfolioImageRef;
  readonly caption: string;
  readonly frame?: ProjectFrame;
}

export interface PortfolioTopicPage {
  readonly topic: string;
  readonly visual: PortfolioVisualKey;
}

export type PortfolioBoard =
  | {
      readonly kind: "stage";
      readonly title: string;
      readonly stage: PortfolioStage;
    }
  | {
      readonly kind: "topics";
      readonly title: string;
      readonly pages: readonly PortfolioTopicPage[];
    };

interface PortfolioCaseStudyBase {
  readonly projectId: string;
  readonly problem: string;
  readonly role: string;
  readonly decisions: readonly string[];
  readonly result?: string;
  readonly caseStudyId?: string;
  readonly board?: PortfolioBoard;
}

export type PortfolioCaseStudy =
  | (PortfolioCaseStudyBase & {
      readonly layout: "spread";
      readonly intro: PortfolioStage;
      readonly detail: PortfolioStage;
    })
  | (PortfolioCaseStudyBase & { readonly layout: "compact"; readonly intro: PortfolioStage });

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

export interface PortfolioTextPart {
  readonly text: string;
  readonly highlight?: boolean;
}

export interface PortfolioMotion {
  readonly title: string;
  readonly intro: readonly PortfolioTextPart[];
  readonly projects: readonly PortfolioMotionProject[];
  readonly extra: PortfolioMotionExtra;
}

export interface PortfolioMoreWorkItem {
  readonly projectId: string;
  readonly visual?: PortfolioVisualKey;
  readonly context?: string;
  readonly showLinks?: boolean;
}

export interface PortfolioProofPoint {
  readonly value: string;
  readonly label: string;
}

export interface PortfolioPdfContent {
  readonly documentTitle: string;
  readonly coverLabel: string;
  readonly coverRole: string;
  readonly proofPoints: readonly PortfolioProofPoint[];
  readonly contentsTitle: string;
  readonly projectNumberLabel: string;
  readonly pageNumberLabel: string;
  readonly contactNavLabel: string;
  readonly problemLabel: string;
  readonly roleLabel: string;
  readonly decisionsLabel: string;
  readonly resultLabel: string;
  readonly caseStudyLinkLabel: string;
  readonly caseStudies: readonly PortfolioCaseStudy[];
  readonly film: PortfolioFilm;
  readonly motion: PortfolioMotion;
  readonly moreWorkTitle: string;
  readonly moreWork: readonly PortfolioMoreWorkItem[];
}

const project = (src: string): PortfolioImageRef => ({ from: "project", src });

export const portfolioPdfContent = {
  documentTitle: "Portfolio | Greg Telakis",
  coverLabel: "Portfolio",
  coverRole: "Design & Creative UI Engineer",
  proofPoints: [
    { value: "13 years", label: "in digital design, UI/UX and the web" },
    { value: "25+", label: "climate and energy sites, design and development led" },
    { value: "81%", label: "higher product activation across 45 Skyscanner articles" },
    { value: "No. 1", label: "for backlinks and shares among ECF-backed digital programmes" },
    { value: "192", label: "projects in the hydrogen tracker whose UI I designed" },
  ],
  contentsTitle: "Contents",
  projectNumberLabel: "Project",
  pageNumberLabel: "Page",
  contactNavLabel: "Contact",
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
      result:
        "A live preview is online, with a working compound interest calculator. Soft launch planned for January 2027, full launch for Q1 2027.",
      intro: {
        width: 690,
        height: 590,
        items: [
          { visual: "orryana-hero", device: "browser", x: 0, y: 136, width: 500, showDomain: true },
          { visual: "orryana-compound-mobile", device: "phone", x: 485, y: 90, width: 205 },
        ],
      },
      detail: {
        width: 690,
        height: 680,
        items: [
          { visual: "orryana-broker", device: "browser", x: 130, y: 0, width: 560, caption: "Broker comparison, Figma", captionSide: "below-end" },
          { visual: "orryana-compound", device: "browser", x: 0, y: 320, width: 410, caption: "Compound interest calculator, live" },
        ],
      },
      caseStudyId: "orryana",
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
        "No. 1 for backlinks and shares among ECF-backed digital programmes, with 200+ publications between launch in 2021 and the end of 2025. I later led the 2025 refresh, coordinating the design and development agencies.",
      intro: {
        width: 690,
        height: 590,
        items: [
          { visual: "zca-article-data", device: "browser", x: 0, y: 100, width: 345 },
          { visual: "zca-home", device: "browser", x: 333, y: 20, width: 357, showDomain: true },
        ],
      },
      detail: {
        width: 690,
        height: 680,
        items: [
          { visual: "zca-tablet", device: "tablet", x: 160, y: 70, width: 370, caption: "Topic page on tablet" },
          { visual: "zca-article-mobile", device: "phone", x: 0, y: 150, width: 172, caption: "Mobile briefing" },
          { visual: "zca-glossary-mobile", device: "phone", x: 518, y: 150, width: 172, caption: "Mobile glossary", captionSide: "below-end" },
        ],
      },
      board: {
        kind: "topics",
        title: "ZCA: colour by topic",
        pages: [
          { topic: "Net Zero", visual: "zca-topic-netzero" },
          { topic: "Energy & Transport", visual: "zca-topic-energy" },
          { topic: "Climate Science & Impact", visual: "zca-topic-science" },
          { topic: "Food, Nature & Land", visual: "zca-topic-food" },
          { topic: "Climate Justice", visual: "zca-topic-justice" },
          { topic: "Economics & Finance", visual: "zca-topic-economics" },
        ],
      },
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
        "Layout concepts for an emissions calculator and a company tracker. Both were built after I left, so the final tools differ from my handover.",
      ],
      result: "170+ reports in a searchable archive.",
      intro: {
        width: 690,
        height: 590,
        items: [
          { visual: "steelwatch-home", device: "browser", x: 110, y: 0, width: 580, showDomain: true },
          { visual: "steelwatch-company", device: "browser", x: 0, y: 250, width: 400 },
        ],
      },
      detail: {
        width: 690,
        height: 680,
        items: [
          { visual: "steelwatch-reports-en", device: "plain", x: 200, y: 0, width: 490, caption: "English", captionSide: "left" },
          { visual: "steelwatch-reports-ja", device: "plain", x: 200, y: 231, width: 490, caption: "Japanese", captionSide: "left" },
          { visual: "steelwatch-reports-ko", device: "plain", x: 200, y: 462, width: 490, caption: "Korean", captionSide: "left" },
        ],
      },
      board: {
        kind: "stage",
        title: "SteelWatch brand & data tools",
        stage: {
        width: 1017,
        height: 620,
        items: [
          { visual: "steelwatch-logos", device: "plain", x: 0, y: 0, width: 480, caption: "Logo development" },
          { visual: "steelwatch-charts", device: "plain", x: 501, y: 0, width: 516, caption: "Concept: transformation tracker, built after I left" },
          { visual: "steelwatch-calculator", device: "plain", x: 0, y: 274, width: 480, caption: "Concept: emissions calculator, built after I left" },
          { visual: "steelwatch-press", device: "plain", x: 501, y: 440, width: 516, caption: "Press release" },
        ],
      },
      },
      caseStudyId: "steelwatch",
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
      intro: {
        width: 690,
        height: 590,
        items: [
          { visual: "core-income-explorer", device: "browser", x: 0, y: 80, width: 690, showDomain: true },
        ],
      },
      detail: {
        width: 690,
        height: 680,
        items: [
          { visual: "core-article", device: "tablet", x: 160, y: 70, width: 370, caption: "Publication on tablet" },
          { visual: "core-explorer-mobile", device: "phone", x: 0, y: 150, width: 172, caption: "Mobile explorer" },
          { visual: "core-research-mobile", device: "phone", x: 518, y: 150, width: 172, caption: "Mobile research", captionSide: "below-end" },
        ],
      },
    },
    {
      projectId: "gasoutlook",
      layout: "compact",
      caseStudyId: "gasoutlook",
      problem:
        "Some articles appear in several languages, and readers needed a way to switch that fits the existing design.",
      role: "I designed the language switcher and the infographics and built the prototypes myself, as working beta versions. An external developer built the final versions under my close supervision.",
      decisions: [
        "Shown only when a translation exists, opposite the article tags.",
        "Up to five languages as round buttons; beyond that, or under 1280px, a dropdown with native names.",
        "Right-to-left layout and font fallbacks for every script.",
      ],
      result: "One component for any number of languages, live on gasoutlook.com.",
      intro: {
        width: 690,
        height: 590,
        items: [
          { visual: "gasoutlook-dropdown", device: "browser", x: 0, y: 0, width: 500 },
          { visual: "gasoutlook-circles", device: "plain", x: 0, y: 350, width: 500 },
          { visual: "gasoutlook-switcher-mobile", device: "phone", x: 475, y: 110, width: 215 },
        ],
      },
      board: {
        kind: "stage",
        title: "Gas Outlook maps & charts",
        stage: {
        width: 1017,
        height: 626,
        items: [
          { visual: "gasoutlook-terminals", device: "plain", x: 0, y: 0, width: 498, caption: "LNG terminals and routes" },
          { visual: "gasoutlook-shipping", device: "plain", x: 519, y: 0, width: 498, caption: "Shipping in the Gulf of California" },
          { visual: "gasoutlook-supply", device: "plain", x: 0, y: 316, width: 498, caption: "Mexico gas supply" },
          { visual: "gasoutlook-whales", device: "plain", x: 519, y: 316, width: 498, caption: "Marine species at risk" },
        ],
      },
      },
    },
    {
      projectId: "interactive-calculator",
      layout: "spread",
      problem:
        "Compound interest is abstract; savings goals feel far away when they are just numbers.",
      role: "Designed and built, end to end.",
      decisions: ["Real-time feedback, so savings goals feel tangible."],
      result: "Sliders, real-time charts and saved scenarios to compare.",
      intro: {
        width: 690,
        height: 590,
        items: [
          { visual: "interesting-calculator", device: "browser", x: 0, y: 30, width: 690, showDomain: true },
        ],
      },
      detail: {
        width: 690,
        height: 680,
        items: [
          { visual: "interesting-scenarios", device: "browser", x: 196, y: 60, width: 494, caption: "Saved scenario compared with the current one" },
          { visual: "interesting-mobile", device: "phone", x: 0, y: 90, width: 184, caption: "Savings goal on mobile" },
        ],
      },
    },
    {
      projectId: "hydrogen-science-coalition",
      layout: "compact",
      problem:
        "Hydrogen's real role in the energy transition is hard to see without the full picture, cancelled projects included.",
      role: "I designed the UI for the whole tracker system, from search and filters to data tables.",
      decisions: ["A database of hydrogen projects worldwide, with cancelled ones kept visible."],
      result: "A tracker now covering 192 projects, with 60+ global media mentions.",
      intro: {
        width: 690,
        height: 590,
        items: [
          { visual: "hydrogen-trackers", device: "browser", x: 0, y: 125, width: 510, showDomain: true },
          { visual: "hydrogen-mobile", device: "phone", x: 490, y: 80, width: 200 },
        ],
      },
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
    intro: [
      {
        text: "3D is where I come from: projection mapping, festival work and game marketing. Now I’m bringing 3D and motion to the web with ",
      },
      { text: "Three.js", highlight: true },
      { text: ", " },
      { text: "React Three Fiber", highlight: true },
      { text: ", " },
      { text: "GSAP", highlight: true },
      { text: " and " },
      { text: "Motion", highlight: true },
      { text: "." },
    ],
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
      text: "3D-based social ads for Facebook, Twitch and other channels: I rendered the game’s existing monster and item models, adjusted them to each scene and animated them in After Effects.",
      image: {
        src: "/images/projects/drakensang-online/still-01.jpg",
        width: 640,
        height: 306,
        alt: "Bone Wings teaser for Drakensang Online: a winged skeleton mount in a torch-lit dungeon",
      },
    },
  },
  moreWorkTitle: "More work",
  moreWork: [
    { projectId: "zero-carbon-analytics-rebrand" },
    { projectId: "skyscanner-app", visual: "skyscanner-card" },
    { projectId: "action-fc" },
    { projectId: "zukunft-sichern", context: "ECF · Die Zeit" },
  ],
} as const satisfies PortfolioPdfContent;
