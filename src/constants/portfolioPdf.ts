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
  readonly caseStudyLinkLabel: string;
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
  caseStudyLinkLabel: "Full case study",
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
