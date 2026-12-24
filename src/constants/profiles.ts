import { electricityContent, type ElectricityContent } from "./electricityMix";
import { energyMethod, energyProjects } from "./energyDeck";
import { productDesignMethod, productDesignProjects, type DeckMethod, type DeckProject } from "./productDesignDeck";
import { portfolioPdfContent, type PortfolioMoreWorkItem, type PortfolioProofPoint } from "./portfolioPdf";
import type { AccentColor, ProjectDiscipline } from "./projects";

export type RoleProfileId = "product-design" | "energy";

export interface RoleProfileDeck {
  readonly path: string;
  readonly pdfHref: string;
  readonly coverLabel?: string;
  readonly coverRole: string;
  readonly showRoles?: boolean;
  readonly includeMotion: boolean;
  readonly websitePath: string;
  readonly projects: readonly DeckProject[];
  readonly method: DeckMethod;
  readonly proofPoints?: readonly PortfolioProofPoint[];
  readonly moreWork?: readonly PortfolioMoreWorkItem[];
}

export interface PortraitTintContent {
  readonly label: string;
  readonly disciplines: readonly ProjectDiscipline[];
  readonly tintLabels: Readonly<Record<AccentColor, string>>;
}

export interface RoleProfile {
  readonly id: RoleProfileId;
  readonly path: string;
  readonly title: string;
  readonly alternateTitle?: string;
  readonly documentTitle: string;
  readonly description: string;
  readonly intro: string;
  readonly accent: AccentColor;
  readonly footerDiscipline: ProjectDiscipline;
  readonly footerCounterpartHref?: string;
  readonly iconHref: string;
  readonly portraitTint?: PortraitTintContent;
  readonly electricity?: ElectricityContent;
  readonly metrics: readonly PortfolioProofPoint[];
  readonly featuredOrder: readonly string[];
  readonly disciplineOrder?: readonly ProjectDiscipline[];
  readonly summaryOverrides: Readonly<Record<string, string>>;
  readonly leadHighlights?: Readonly<Record<string, string>>;
  readonly cvHref: string;
  readonly deck: RoleProfileDeck;
}

export const designEngineerIconHref = "/icon.svg";
export const motionIconHref = "/icons/icon-pink.svg";
export const motionCvHref = "/Greg-Telakis-CV_Motion-Design.pdf";

const metric = {
  years: { value: "13 years", label: "in digital design, UI/UX and the web" },
  sites: { value: "25+", label: "climate and energy sites led, for audiences in 8+ countries" },
  activation: { value: "81%", label: "higher product activation across 45 Skyscanner articles" },
  backlinks: { value: "No. 1", label: "for backlinks and shares among ECF-backed digital programmes" },
  tracker: { value: "192", label: "projects in the hydrogen tracker whose UI I designed" },
  mentions: { value: "60+", label: "global media mentions of the hydrogen tracker" },
  handoffs: { value: "20+", label: "design-to-development handoff specs written" },
  publications: { value: "200+", label: "publications released on Zero Carbon Analytics without code" },
} as const satisfies Record<string, PortfolioProofPoint>;

export const designEngineerMetrics: readonly PortfolioProofPoint[] = [
  metric.tracker,
  metric.publications,
  metric.activation,
  metric.backlinks,
];

export const roleProfiles = {
  "product-design": {
    id: "product-design",
    path: "/product-design",
    title: "Senior Product Designer",
    alternateTitle: "Senior UX/UI Designer",
    documentTitle: "Greg Telakis | Senior Product Designer",
    description:
      "Senior Product Designer with 13 years across design and the web: UX/UI, design systems and product thinking, with code to ship designs as intended.",
    intro:
      "I turn complicated data and money topics into interfaces people use, then check whether they worked. UX/UI, design systems and research, plus enough React to ship designs the way they were meant.",
    accent: "teal",
    footerDiscipline: "design",
    iconHref: "/icons/icon-teal.svg",
    portraitTint: {
      label: "Portrait colour",
      disciplines: ["design", "frontend", "motion"],
      tintLabels: { teal: "Teal", yellow: "Yellow", pink: "Pink" },
    },
    metrics: [metric.years, metric.sites, metric.activation, metric.backlinks, metric.tracker, metric.mentions],
    featuredOrder: [
      "hydrogen-science-coalition",
      "skyscanner-best-time-to-book",
      "orryana",
      "steelwatch",
      "zero-carbon-analytics-original",
      "interactive-calculator",
    ],
    disciplineOrder: ["design", "frontend", "motion"],
    summaryOverrides: {},
    cvHref: "/Greg-Telakis-CV_Product-Design_WEB.pdf",
    deck: {
      path: "/product-design/portfolio",
      pdfHref: "/greg-telakis-portfolio-product-design.pdf",
      coverLabel: "Product Design Portfolio",
      coverRole: "Senior Product Designer",
      projects: productDesignProjects,
      method: productDesignMethod,
      proofPoints: [metric.years, metric.sites, metric.activation, metric.handoffs, metric.tracker, metric.mentions],
      includeMotion: false,
      websitePath: "/product-design",
      moreWork: [
        { projectId: "interactive-calculator", showLinks: true },
        { projectId: "can-big-tech-stop-flying" },
        { projectId: "zero-carbon-analytics-rebrand" },
        { projectId: "action-fc" },
        { projectId: "zukunft-sichern", context: "ECF · Die Zeit" },
      ],
    },
  },
  energy: {
    id: "energy",
    path: "/energy",
    title: "Design Engineer for Energy",
    documentTitle: "Greg Telakis | Design Engineer for Energy",
    description:
      "Design Engineer for energy organisations: interfaces, brands and motion, from data trackers to research platforms, designed and built.",
    intro:
      "I design and build interfaces that make energy data usable,\nfrom a hydrogen tracker to research platforms.",
    accent: "yellow",
    footerDiscipline: "frontend",
    footerCounterpartHref: "/",
    iconHref: designEngineerIconHref,
    electricity: electricityContent,
    metrics: [metric.tracker, metric.publications, metric.mentions, metric.sites],
    featuredOrder: [
      "hydrogen-science-coalition",
      "core",
      "zero-carbon-analytics-original",
      "gasoutlook",
      "steelwatch",
      "orryana",
    ],
    summaryOverrides: {
      "can-big-tech-stop-flying":
        "An animated explainer on business-flight emissions in big tech. I created it from concept to final cut: script, direction, design, edit, motion graphics, voice casting and sound.",
    },
    leadHighlights: {
      skyscanner:
        "Raised product activation 81% across 45 articles on near-flat traffic by designing and coding reusable UI components, such as call-to-action buttons, tables and highlight boxes.",
    },
    cvHref: "/Greg-Telakis-CV_Energy_WEB.pdf",
    deck: {
      path: "/energy/portfolio",
      pdfHref: "/greg-telakis-portfolio-energy.pdf",
      coverRole: "Design Engineer for Energy",
      projects: energyProjects,
      method: energyMethod,
      showRoles: true,
      includeMotion: false,
      websitePath: "/energy",
      moreWork: [{ projectId: "can-big-tech-stop-flying" }, ...portfolioPdfContent.moreWork],
    },
  },
} as const satisfies Record<RoleProfileId, RoleProfile>;
