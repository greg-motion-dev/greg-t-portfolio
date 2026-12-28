import type { RoleProfileId } from "./profiles";

export interface CaseStudyImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

const zcaPath = "/images/case-studies/zero-carbon-analytics";

const zcaLogoSize = { width: 304, height: 140 } as const;

const orryanaPath = "/images/case-studies/orryana";

const zcaRebrandPath = "/images/case-studies/zca-rebrand";

const steelwatchPath = "/images/case-studies/steelwatch";

const gasoutlookPath = "/images/case-studies/gasoutlook";

const slideSize = { width: 1600, height: 900 } as const;

const siteMapSize = { width: 2000, height: 1281 } as const;

export const caseStudyImages = {
  "zca-cover": {
    src: "/images/projects/zero-carbon-analytics-original/cover.jpg",
    width: 2400,
    height: 1500,
  },
  "zca-wireframe-mobile": { src: `${zcaPath}/wireframe-mobile.jpg`, width: 344, height: 2048 },
  "zca-final-mobile": { src: `${zcaPath}/final-mobile.jpg`, width: 662, height: 1436 },
  "zca-logo-z": { src: `${zcaPath}/logo-z.svg`, width: 304, height: 140 },
  "zca-logo-type-tests": { src: `${zcaPath}/logo-type-tests.jpg`, width: 1400, height: 1101 },
  "zca-logo-c": { src: `${zcaPath}/logo-c-main.svg`, ...zcaLogoSize },
  "zca-logo-c-science": { src: `${zcaPath}/logo-c-climate-science.svg`, ...zcaLogoSize },
  "zca-logo-c-energy": { src: `${zcaPath}/logo-c-energy.svg`, ...zcaLogoSize },
  "zca-logo-c-finance": { src: `${zcaPath}/logo-c-finance.svg`, ...zcaLogoSize },
  "zca-logo-c-food": { src: `${zcaPath}/logo-c-food-nature.svg`, ...zcaLogoSize },
  "zca-logo-c-justice": { src: `${zcaPath}/logo-c-justice.svg`, ...zcaLogoSize },
  "zca-logo-c-netzero": { src: `${zcaPath}/logo-c-netzero.svg`, ...zcaLogoSize },
  "zca-banner-science": { src: `${zcaPath}/banner-science.jpg`, width: 1440, height: 343 },
  "zca-banner-energy": { src: `${zcaPath}/banner-energy.jpg`, width: 1440, height: 343 },
  "zca-banner-finance": { src: `${zcaPath}/banner-economics.jpg`, width: 1440, height: 343 },
  "zca-banner-food": { src: `${zcaPath}/banner-food.jpg`, width: 1440, height: 343 },
  "zca-banner-justice": { src: `${zcaPath}/banner-justice.jpg`, width: 1440, height: 343 },
  "zca-banner-netzero": { src: `${zcaPath}/banner-netzero.jpg`, width: 1440, height: 343 },
  "zca-topic-netzero": { src: `${zcaPath}/topic-netzero.jpg`, width: 1500, height: 1148 },
  "zca-topic-energy": { src: `${zcaPath}/topic-energy.jpg`, width: 1500, height: 1148 },
  "zca-topic-food": { src: `${zcaPath}/topic-food.jpg`, width: 1500, height: 1148 },
  "zca-topic-justice": { src: `${zcaPath}/topic-justice.jpg`, width: 1500, height: 1148 },
  "orryana-cover": { src: "/images/projects/orryana/cover.jpg", width: 1440, height: 900 },
  "orryana-concept-archer": { src: `${orryanaPath}/concept-archer.jpg`, width: 1320, height: 460 },
  "orryana-concept-navigator": {
    src: `${orryanaPath}/concept-navigator.jpg`,
    width: 1320,
    height: 460,
  },
  "orryana-concept-archer-hero": {
    src: `${orryanaPath}/concept-archer-hero.jpg`,
    width: 1600,
    height: 900,
  },
  "orryana-concept-navigator-hero": {
    src: `${orryanaPath}/concept-navigator-hero.jpg`,
    width: 1600,
    height: 900,
  },
  "orryana-logo-final": { src: `${orryanaPath}/logo-final.svg`, width: 1612, height: 260 },
  "orryana-figma-hero": { src: `${orryanaPath}/figma-home-hero.jpg`, width: 1440, height: 900 },
  "orryana-figma-calculator": {
    src: `${orryanaPath}/figma-calculator.jpg`,
    width: 1440,
    height: 990,
  },
  "orryana-figma-broker-table": {
    src: `${orryanaPath}/figma-broker-table.jpg`,
    width: 1440,
    height: 1140,
  },
  "orryana-figma-article-callouts": {
    src: `${orryanaPath}/figma-article-callouts.jpg`,
    width: 800,
    height: 960,
  },
  "orryana-figma-article-challenges": {
    src: `${orryanaPath}/figma-article-challenges.jpg`,
    width: 800,
    height: 640,
  },
  "zcar-cover": {
    src: "/images/projects/zero-carbon-analytics-rebrand/cover.jpg",
    width: 2400,
    height: 1500,
  },
  "zcar-sitemap-basic": { src: `${zcaRebrandPath}/sitemap-basic.jpg`, ...slideSize },
  "zcar-sitemap-live": { src: `${zcaRebrandPath}/sitemap-live.jpg`, ...siteMapSize },
  "zcar-sitemap-simplified": {
    src: `${zcaRebrandPath}/sitemap-simplified.jpg`,
    ...siteMapSize,
  },
  "zcar-modules-list": { src: `${zcaRebrandPath}/modules-list.jpg`, ...slideSize },
  "zcar-modules-merged": { src: `${zcaRebrandPath}/modules-merged.jpg`, ...slideSize },
  "zcar-guide-palette": { src: `${zcaRebrandPath}/guide-palette.jpg`, ...slideSize },
  "zcar-guide-contrast": { src: `${zcaRebrandPath}/guide-contrast.jpg`, ...slideSize },
  "zcar-guide-type-scale": { src: `${zcaRebrandPath}/guide-type-scale.jpg`, ...slideSize },
  "zcar-guide-grid": { src: `${zcaRebrandPath}/guide-grid.jpg`, ...slideSize },
  "zcar-guide-buttons": { src: `${zcaRebrandPath}/guide-buttons.jpg`, ...slideSize },
  "zcar-guide-tags": { src: `${zcaRebrandPath}/guide-tags.jpg`, ...slideSize },
  "zcar-live-article": {
    src: "/images/projects/zero-carbon-analytics-rebrand/preview-page-04.jpg",
    width: 960,
    height: 600,
  },
  "zcar-live-cards": {
    src: "/images/projects/zero-carbon-analytics-rebrand/preview-page-05.jpg",
    width: 960,
    height: 600,
  },
  "steelwatch-cover": {
    src: "/images/projects/steelwatch/cover-en.jpg",
    width: 2400,
    height: 1500,
  },
  "steelwatch-logo-versions": {
    src: `${steelwatchPath}/logo-versions.jpg`,
    width: 2000,
    height: 960,
  },
  "steelwatch-live-company": {
    src: `${steelwatchPath}/live-company.jpg`,
    width: 1200,
    height: 900,
  },
  "steelwatch-live-press": { src: `${steelwatchPath}/live-press.jpg`, width: 1200, height: 900 },
  "steelwatch-live-team-ja": {
    src: "/images/projects/steelwatch/page-04.jpg",
    width: 1600,
    height: 1388,
  },
  "gasoutlook-cover": {
    src: "/images/projects/gasoutlook/cover-map.jpg",
    width: 2400,
    height: 1500,
  },
  "gasoutlook-toggle-circles": {
    src: `${gasoutlookPath}/toggle-circles.jpg`,
    width: 1600,
    height: 876,
  },
  "gasoutlook-toggle-dropdown": {
    src: `${gasoutlookPath}/toggle-dropdown.jpg`,
    width: 1600,
    height: 904,
  },
  "gasoutlook-toggle-scroll": {
    src: `${gasoutlookPath}/toggle-scroll.jpg`,
    width: 1600,
    height: 905,
  },
  "gasoutlook-script-ja": { src: `${gasoutlookPath}/script-ja.jpg`, width: 1200, height: 446 },
  "gasoutlook-script-ru": { src: `${gasoutlookPath}/script-ru.jpg`, width: 1200, height: 446 },
  "gasoutlook-mobile-de": { src: `${gasoutlookPath}/mobile-de.jpg`, width: 680, height: 1434 },
  "skyscanner-weeks": { src: "/images/projects/skyscanner-best-time-to-book/weeks.jpg", width: 1340, height: 1320 },
  "skyscanner-months": { src: "/images/projects/skyscanner-best-time-to-book/months.jpg", width: 1340, height: 1320 },
  "skyscanner-destination-card": { src: "/images/projects/skyscanner-best-time-to-book/destination-card.jpg", width: 1200, height: 524 },
  "hydrogen-cover": { src: "/images/projects/hydrogen-science-coalition/cover.jpg", width: 2400, height: 1500 },
  "hydrogen-default": { src: "/images/portfolio/hydrogen-step-default.jpg", width: 1036, height: 1296 },
  "hydrogen-hidden-column": { src: "/images/portfolio/hydrogen-step-columns.jpg", width: 1104, height: 1380 },
  "hydrogen-search": { src: "/images/portfolio/hydrogen-step-search.jpg", width: 1104, height: 1380 },
  "hydrogen-mobile": { src: "/images/portfolio/hydrogen-table-mobile.jpg", width: 780, height: 1220 },
  "hydrogen-columns": { src: "/images/portfolio/hydrogen-columns.jpg", width: 1408, height: 810 },
  "core-cover": { src: "/images/projects/core/cover-explorer.jpg", width: 2400, height: 1500 },
  "core-explorer": { src: "/images/portfolio/core-explorer.jpg", width: 2400, height: 1006 },
} as const satisfies Record<string, CaseStudyImage>;

export type CaseStudyImageKey = keyof typeof caseStudyImages;

export type CaseStudyFigureSurface = "paper" | "plain";

export interface CaseStudyFigure {
  readonly image: CaseStudyImageKey;
  readonly alt: string;
  readonly caption?: string;
  readonly surface?: CaseStudyFigureSurface;
}

export type CaseStudyFigureLayout = "single" | "phones" | "grid" | "row";

export interface CaseStudyTopic {
  readonly name: string;
  readonly hex: string;
  readonly logo: CaseStudyImageKey;
  readonly banner: CaseStudyImageKey;
}

export interface CaseStudyPoint {
  readonly label: string;
  readonly text: string;
}

export interface CaseStudyStat {
  readonly value: string;
  readonly label: string;
}

export interface CaseStudySwatch {
  readonly name: string;
  readonly token: string;
  readonly hex: string;
}

export interface CaseStudyCodeExcerpt {
  readonly file: string;
  readonly lines: readonly string[];
}

export type CaseStudyBlock =
  | { readonly kind: "paragraphs"; readonly paragraphs: readonly string[] }
  | { readonly kind: "points"; readonly points: readonly CaseStudyPoint[] }
  | { readonly kind: "palette"; readonly swatches: readonly CaseStudySwatch[] }
  | { readonly kind: "code"; readonly excerpt: CaseStudyCodeExcerpt }
  | { readonly kind: "subheading"; readonly text: string }
  | {
      readonly kind: "figures";
      readonly layout: CaseStudyFigureLayout;
      readonly figures: readonly CaseStudyFigure[];
    }
  | { readonly kind: "topics"; readonly topics: readonly CaseStudyTopic[] }
  | { readonly kind: "stats"; readonly stats: readonly CaseStudyStat[] };

export interface CaseStudySection {
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly CaseStudyBlock[];
}

export interface CaseStudyFact {
  readonly label: string;
  readonly value: string;
}

export interface CaseStudyContent {
  readonly title: string;
  readonly lead: string;
  readonly metaDescription: string;
  readonly cover?: CaseStudyFigure;
  readonly facts: readonly CaseStudyFact[];
  readonly sections: readonly CaseStudySection[];
}

export interface CaseStudy {
  readonly id: string;
  readonly projectId: string;
  readonly roleProfileId?: RoleProfileId;
  readonly content: CaseStudyContent;
}

export interface CaseStudyUiContent {
  readonly eyebrow: string;
  readonly backLabel: string;
  readonly readLabel: string;
  readonly factsLabel: string;
}

export const caseStudyUi = {
  eyebrow: "Case study",
  backLabel: "All work",
  readLabel: "Read case study",
  factsLabel: "Project facts",
} as const satisfies CaseStudyUiContent;

export const zcaTopicColours = {
  science: "#f0ad4a",
  energy: "#9cb6d1",
  finance: "#538db9",
  food: "#9ec79b",
  justice: "#d9a4b6",
  netzero: "#598e88",
} as const satisfies Record<string, string>;

const zeroCarbonAnalytics = {
  title: "Zero Carbon Analytics",
  lead: "Brand, UI and a custom WordPress theme for an independent group of climate researchers: from scattered emails to a research hub with 200+ publications.",
  metaDescription:
    "Case study: how I designed and built Zero Carbon Analytics, from wireframes and a redrawn logo to a colour system for every research topic.",
  cover: {
    image: "zca-cover",
    alt: "Zero Carbon Analytics front page with a featured briefing and the latest research",
  },
  facts: [
    { label: "Client", value: "Zero Carbon Analytics, independent climate researchers" },
    { label: "Role", value: "Sole designer and developer" },
    { label: "Team", value: "Project manager, copywriter, researchers as editors" },
    { label: "Live", value: "2021–2025" },
    { label: "Stack", value: "WordPress, PHP, ACF, Gutenberg, JavaScript" },
  ],
  sections: [
    {
      id: "context",
      title: "Context",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Zero Carbon Analytics is an independent group of climate researchers, backed by the European Climate Foundation among others. Before 2021 their work had no home of its own: it went out by email and through scattered outlets.",
            "The site had to change that: give the researchers one organised presence and help their ideas travel further.",
          ],
        },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "I was the only designer and the only developer: brand, UI and the custom WordPress theme. I worked with a project manager, himself one of the researchers, and a copywriter. The researchers publish their own work.",
          ],
        },
      ],
    },
    {
      id: "design",
      title: "Design decisions",
      blocks: [
        { kind: "subheading", text: "Wireframes first" },
        {
          kind: "paragraphs",
          paragraphs: [
            "I started in Adobe XD with 26 wireframes, 13 desktop pages and 13 mobile views, under the internal project name Research Unit. The logo was still a grey placeholder box.",
          ],
        },
        {
          kind: "figures",
          layout: "phones",
          figures: [
            {
              image: "zca-wireframe-mobile",
              alt: "Mobile wireframe of a topic page with a grey logo placeholder and a teal header",
              caption: "Adobe XD wireframe, 2021",
            },
            {
              image: "zca-final-mobile",
              alt: "Live mobile topic page Food, Nature & Land with a green header and the Zero Carbon Analytics logo",
              caption: "The live topic page on mobile",
            },
          ],
        },
        { kind: "subheading", text: "A logo, redrawn" },
        {
          kind: "paragraphs",
          paragraphs: [
            "The first mark was a Z with two circuit nodes inside a hexagon. I tested the wordmark in six type treatments; the final one is Ubuntu in title case.",
            "After Russia's invasion of Ukraine, the team decided to drop the Z because of its new association with the war. I redrew the mark around a C in a double hexagon and kept the wordmark, so the brand changed without starting over.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "zca-logo-z",
              alt: "First logo: a Z with two circuit nodes inside a hexagon, next to the wordmark",
              caption: "The first mark",
              surface: "paper",
            },
            {
              image: "zca-logo-c",
              alt: "Final logo: a C inside a double hexagon, next to the wordmark",
              caption: "The final mark",
              surface: "paper",
            },
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "zca-logo-type-tests",
              alt: "Six versions of the Z logo with the wordmark in Ubuntu and Quicksand, in lowercase, uppercase and title case",
              caption: "Six type treatments for the wordmark",
            },
          ],
        },
        { kind: "subheading", text: "Colour by topic" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Readers had to tell the research fields apart at a glance. I gave each topic its own colour, based on research into which colours people associate with each field: green for healthy, ecologically sourced food, rose for the empathy and softness of climate justice, and blue, the standard business colour, for finance.",
            "Each colour carries through a logo variant and a black-and-white object banner that sits on the topic colour.",
          ],
        },
        {
          kind: "topics",
          topics: [
            {
              name: "Climate Science & Impact",
              hex: zcaTopicColours.science,
              logo: "zca-logo-c-science",
              banner: "zca-banner-science",
            },
            {
              name: "Energy & Transport",
              hex: zcaTopicColours.energy,
              logo: "zca-logo-c-energy",
              banner: "zca-banner-energy",
            },
            {
              name: "Economics & Finance",
              hex: zcaTopicColours.finance,
              logo: "zca-logo-c-finance",
              banner: "zca-banner-finance",
            },
            {
              name: "Food, Nature & Land",
              hex: zcaTopicColours.food,
              logo: "zca-logo-c-food",
              banner: "zca-banner-food",
            },
            {
              name: "Climate Justice",
              hex: zcaTopicColours.justice,
              logo: "zca-logo-c-justice",
              banner: "zca-banner-justice",
            },
            {
              name: "Net Zero",
              hex: zcaTopicColours.netzero,
              logo: "zca-logo-c-netzero",
              banner: "zca-banner-netzero",
            },
          ],
        },
        {
          kind: "figures",
          layout: "grid",
          figures: [
            {
              image: "zca-topic-netzero",
              alt: "Net Zero topic page with a teal header and a grid of briefings",
              caption: "Net Zero",
            },
            {
              image: "zca-topic-energy",
              alt: "Energy & Transport topic page with a lavender header and a grid of briefings",
              caption: "Energy & Transport",
            },
            {
              image: "zca-topic-food",
              alt: "Food, Nature & Land topic page with a green header and a grid of briefings",
              caption: "Food, Nature & Land",
            },
            {
              image: "zca-topic-justice",
              alt: "Climate Justice topic page with a rose header and a grid of briefings",
              caption: "Climate Justice",
            },
          ],
        },
      ],
    },
    {
      id: "build",
      title: "Build",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "A custom WordPress theme with one content type per topic. When the researchers publish a briefing or explainer, they file it under its topic, and the theme applies that topic's colour, logo variant and banner across the topic page, the listings and the article itself.",
            "Custom fields (ACF) and the block editor (Gutenberg) give them structured layouts without touching code.",
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "Outcome",
      blocks: [
        {
          kind: "stats",
          stats: [
            {
              value: "200+",
              label: "publications between launch in 2021 and the rebrand at the end of 2025",
            },
            {
              value: "No. 1",
              label: "for backlinks and shares among all ECF-backed digital programmes",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "At the end of 2025 the site got a full redesign, and I led that project too.",
          ],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

export const orryanaSwatches = [
  { name: "Cyan", token: "--color-brand-cyan", hex: "#0b6b73" },
  { name: "Cyan light", token: "--color-brand-cyan-light", hex: "#15cad9" },
  { name: "Cyan dark", token: "--color-brand-cyan-dark", hex: "#064348" },
  { name: "Coral", token: "--color-brand-coral", hex: "#f05a4a" },
  { name: "Lemon", token: "--color-brand-lemon", hex: "#f3e21b" },
  { name: "Canvas", token: "--color-canvas", hex: "#f4f7f7" },
  { name: "Ink", token: "--color-ink", hex: "#11181c" },
] as const satisfies readonly CaseStudySwatch[];

export const orryanaCode = {
  growthCurve: {
    file: "components/sections/GrowthCurveBackdrop.tsx",
    lines: [
      'const GROWTH_CURVE_PATH = "M0 560C325 705 603 624 839 358C983 179 1186 91 1440 77";',
      "",
      '<svg viewBox="0 0 1440 720" preserveAspectRatio="none" aria-hidden="true" focusable="false">',
      "  <g mask={`url(#${maskId})`}>",
      "    <path d={`${GROWTH_CURVE_PATH}V720H0Z`} fill={`url(#${fillId})`} />",
      "    <path",
      "      d={GROWTH_CURVE_PATH}",
      '      fill="none"',
      '      className="stroke-brand-cyan"',
      '      vectorEffect="non-scaling-stroke"',
      "    />",
      "  </g>",
      "</svg>",
    ],
  },
  calculatorUrl: {
    file: "lib/calculator/values.ts",
    lines: [
      "export function clampFieldValue(field: CalculatorField, value: number): number {",
      "  const { min, max, fractionDigits } = CALCULATOR_FIELDS[field];",
      "  if (!Number.isFinite(value)) {",
      "    return CALCULATOR_DEFAULTS[field];",
      "  }",
      "  const factor = Math.pow(10, fractionDigits);",
      "  const rounded = Math.round(value * factor) / factor;",
      "  return Math.min(max, Math.max(min, rounded));",
      "}",
      "",
      "export function buildCalculatorHref(mode: CalculatorMode, values: CalculatorValues): string {",
      "  return `${CALCULATOR_MODES[mode].path}?${buildQuery(MODE_FIELDS[mode], values)}`;",
      "}",
    ],
  },
  brokerData: {
    file: "lib/brokers/costs.ts",
    lines: [
      'export type DataPoint<T> = { status: "pending" } | { status: "verified"; value: T };',
      "",
      "export function calculateBeginnerAnnualCost(",
      "  depotFee: DataPoint<BrokerFee>,",
      "  savingsPlanFee: DataPoint<BrokerFee>,",
      "  monthlyContribution: number,",
      "): DataPoint<number> {",
      '  if (depotFee.status === "pending" || savingsPlanFee.status === "pending") {',
      '    return { status: "pending" };',
      "  }",
      "  const yearlyExecutions = 12 * applyFee(savingsPlanFee.value, monthlyContribution);",
      "  const yearlyDepotFee = applyFee(depotFee.value, 0);",
      '  return { status: "verified", value: Math.round((yearlyExecutions + yearlyDepotFee) * 100) / 100 };',
      "}",
    ],
  },
} as const satisfies Record<string, CaseStudyCodeExcerpt>;

const orryana = {
  title: "Orryana",
  lead: "Brand, UI and a Next.js front end for a personal-finance creator with 30k+ followers: calculators, a broker comparison and finance guides, replacing an off-the-shelf WordPress site.",
  metaDescription:
    "Case study: how I took Orryana from logo concepts to a typed Next.js front end, with design tokens, shareable calculators and a broker table that can’t show unverified numbers.",
  cover: {
    image: "orryana-cover",
    alt: "Orryana homepage hero built in Next.js, with an AI-generated portrait of Orryana and three calculator shortcuts",
  },
  facts: [
    { label: "Client", value: "Orryana, personal-finance creator with 30k+ followers" },
    { label: "Role", value: "Brand, UI design and front-end development" },
    { label: "Since", value: "March 2026" },
    { label: "Launch", value: "Soft launch January 2027, full launch Q1 2027" },
    {
      label: "Stack",
      value: "Next.js, React, TypeScript, Tailwind CSS v4, Motion, GSAP, Recharts",
    },
  ],
  sections: [
    {
      id: "context",
      title: "Context",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Orryana is a personal-finance creator with more than 30,000 followers, known for her videos about stocks, investing and finance. With orryana.com, she is building a finance consulting brand. Her website ran on an off-the-shelf WordPress setup: old-school, not custom and slow.",
            "The new platform replaces it with a custom Next.js front end built around interactive tools: calculators, a broker comparison and finance guides.",
          ],
        },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "I’m designing and building it end to end: the brand, the UI in Figma and the complete front end, from design tokens to the calculation engine.",
          ],
        },
      ],
    },
    {
      id: "brand",
      title: "Brand to tokens",
      blocks: [
        { kind: "subheading", text: "One letter, chosen" },
        {
          kind: "paragraphs",
          paragraphs: [
            "I showed Orryana several logo concepts. Two of them, The Yield Archer and The Net-Worth Navigator, turned a letter into a rising arrow, each with its own tagline and homepage mockup. Another put a growth curve inside the O. The portraits in every mockup are AI-generated images of Orryana.",
            "She chose the O: she preferred a mark built on her initial over the arrows. That settled the UI as well, because she leaned towards the design direction that carried that logo.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "orryana-concept-archer",
              alt: "Concept 1 wordmark: the Y of ORRYANA becomes an emerald arrow, with the tagline Fokus. Mindset. Premium.",
              caption: "Concept 1 · The Yield Archer",
            },
            {
              image: "orryana-concept-navigator",
              alt: "Concept 2 wordmark: the N of ORRYANA becomes a teal arrow curving upwards, with the tagline Struktur. Präzision. Führung.",
              caption: "Concept 2 · The Net-Worth Navigator",
            },
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "orryana-concept-archer-hero",
              alt: "Concept 1 homepage mockup in mulberry and emerald, with an AI-generated portrait of Orryana and three tool cards",
              caption: "Concept 1 homepage mockup",
            },
            {
              image: "orryana-concept-navigator-hero",
              alt: "Concept 2 homepage mockup in teal and amber, with an AI-generated portrait of Orryana in a circle and three tool cards",
              caption: "Concept 2 homepage mockup",
            },
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "orryana-logo-final",
              alt: "Final logo: ORRYANA in teal, with a coral and teal growth curve inside the O",
              caption: "The chosen mark: a growth curve inside the O",
              surface: "paper",
            },
          ],
        },
        { kind: "subheading", text: "Palette as tokens" },
        {
          kind: "paragraphs",
          paragraphs: [
            "The final palette is a deep cyan with a lighter and a darker step, plus coral and lemon as accents. I translated it from the Figma styles into Tailwind v4 theme tokens, so every component takes its colour from one place.",
          ],
        },
        { kind: "palette", swatches: orryanaSwatches },
      ],
    },
    {
      id: "figma-to-code",
      title: "Figma to code",
      blocks: [
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "orryana-figma-hero",
              alt: "Homepage hero in Figma: headline, two buttons and an AI-generated portrait of Orryana in a circle with three tool cards",
              caption: "Figma",
            },
            {
              image: "orryana-cover",
              alt: "The same hero built in Next.js, with the growth curve as a soft backdrop",
              caption: "Built in Next.js",
            },
          ],
        },
        { kind: "subheading", text: "The curve leaves the logo" },
        {
          kind: "paragraphs",
          paragraphs: [
            "The growth curve from the O comes back as the hero backdrop. It’s a single SVG path with a gradient fill and a hairline stroke that keeps its width at any screen size. The layer is decorative, so screen readers skip it.",
          ],
        },
        { kind: "code", excerpt: orryanaCode.growthCurve },
        { kind: "subheading", text: "Motion that stays light" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Animations run on Motion with its DOM features loaded lazily, which keeps the animation code out of the first load. GSAP handles the sections that react to scrolling.",
          ],
        },
      ],
    },
    {
      id: "calculators",
      title: "Calculator engine",
      blocks: [
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "orryana-figma-calculator",
              alt: "Compound interest calculator in Figma: sliders for capital, monthly rate, duration and interest, three result cards and a growth chart",
              caption: "Compound interest calculator, Figma",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "The calculators are the core of the platform: compound interest and a savings plan, with live charts. The finance maths lives in pure TypeScript functions, so components only handle input and rendering, and the logic can be tested on its own.",
            "The URL holds the state. Every value is read from the query string, rounded and clamped to its allowed range, so a shared link always opens a valid calculation. Articles use the same helper: each savings challenge links straight to a calculator with its numbers filled in.",
          ],
        },
        { kind: "code", excerpt: orryanaCode.calculatorUrl },
        {
          kind: "paragraphs",
          paragraphs: [
            "The chart library sits in its own bundle and loads on the client, with a placeholder until it’s ready. Screen readers get a written summary of the result instead of the chart, and the custom range sliders keep visible focus states and drop their transitions for reduced motion.",
          ],
        },
      ],
    },
    {
      id: "data",
      title: "Honest data",
      blocks: [
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "orryana-figma-broker-table",
              alt: "Broker comparison in Figma: filter pills and a table of six brokers with ratings and fees",
              caption: "Broker comparison, Figma",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "I built the broker comparison while Orryana was still confirming the fee data. Instead of placeholder numbers that look real, every value is typed as either verified or pending.",
          ],
        },
        { kind: "code", excerpt: orryanaCode.brokerData },
        {
          kind: "paragraphs",
          paragraphs: [
            "Derived values follow the same rule: the yearly cost of a beginner’s savings plan is only calculated when both fees behind it are verified. A pending value shows as a label, never as a guessed number.",
          ],
        },
      ],
    },
    {
      id: "content",
      title: "Content model",
      blocks: [
        {
          kind: "figures",
          layout: "grid",
          figures: [
            {
              image: "orryana-figma-article-callouts",
              alt: "Article section in Figma with a stat callout and a savings card showing 5 euros a week adding up to 260 euros a year",
              caption: "Stat callout and savings card",
            },
            {
              image: "orryana-figma-article-challenges",
              alt: "Two savings challenge cards in Figma, each with a button that opens the savings plan",
              caption: "Challenge cards with calculator links",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "Articles are more than text: stat callouts, savings cards, challenge cards and calculator teasers sit inside the copy. I modelled each one as a typed Portable Text block with its own React component. Articles also ship Article and FAQPage structured data.",
            "Portable Text is the format Sanity stores rich text in, and Sanity is the planned CMS. Moving the articles into it will mean swapping the data source, not rewriting the components.",
          ],
        },
      ],
    },
    {
      id: "privacy",
      title: "Privacy",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "External content waits for consent. TikTok videos sit behind a gate that explains what loading them sends to TikTok. Google Analytics only loads after an opt-in to statistics, with advertising features turned off, and withdrawing consent switches it off and removes its cookies.",
            "The cookie banner gives accepting and declining equal weight, and a settings dialog lets visitors change each category later.",
          ],
        },
      ],
    },
    {
      id: "status",
      title: "Status",
      blocks: [
        {
          kind: "stats",
          stats: [
            { value: "Jan 2027", label: "Soft launch" },
            { value: "Q1 2027", label: "Full launch on orryana.com" },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: ["A live preview is already online."],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

const zeroCarbonAnalyticsRebrand = {
  title: "Zero Carbon Analytics (2025 Rebrand)",
  lead: "Four years after launch, I led the redesign of the research platform I had first designed and built: scoping it as a set of modules, finding a new agency when the first one left before the build, and leading the build through to launch.",
  metaDescription:
    "Case study: how I led the Zero Carbon Analytics redesign, from mapping every module on the live site to a smaller module set, a 48-page style guide and the relaunched WordPress theme.",
  cover: {
    image: "zcar-cover",
    alt: "Redesigned Zero Carbon Analytics homepage with a featured article on fossil fuel instability and press logos",
  },
  facts: [
    { label: "Client", value: "Zero Carbon Analytics, independent climate researchers" },
    { label: "Role", value: "Project lead and co-creator, sole creator of the original site" },
    { label: "Team", value: "A first agency for logo, colours and UI, then Le Silk for the build" },
    { label: "Relaunch", value: "End of 2025" },
    { label: "Stack", value: "WordPress, PHP, ACF, Gutenberg, JavaScript" },
  ],
  sections: [
    {
      id: "context",
      title: "Context",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "I designed and built the first Zero Carbon Analytics site in 2021. By 2024 it held 200+ publications across six research topics, and the researchers wanted a new brand and a new site.",
            "A redesign is the cheapest moment to fix structure. Before anyone drew a new screen, we looked at what the site was made of.",
          ],
        },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "I led the project. The first agency designed the new logo, colours and UI and was also meant to build the site, but left in December 2024, before the build started. Through my network I brought in a new agency, Le Silk. They took over the build under my lead, and I helped with the technical implementation. Having built the original theme, I knew where its complexity sat.",
          ],
        },
      ],
    },
    {
      id: "scope",
      title: "Scoping in modules",
      blocks: [
        { kind: "subheading", text: "Map what exists" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Together with the first agency and the ZCA team, we mapped the live site page by page and broke each page into modules. Every module got a tag for how complex it is, counting design detail, QA, back-end work and development. The live site used 14+ different modules, and 6 of them were complex.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "zcar-sitemap-live",
              alt: "Site map of the live site: each page broken into coloured modules, each tagged less complex or more complex, with a legend of 14 module types",
              caption: "The live site, mapped by module and complexity",
            },
          ],
        },
        { kind: "subheading", text: "Simplify the map" },
        {
          kind: "paragraphs",
          paragraphs: [
            "The proposal merged Who we are and Team into one About page, with the team in an expandable grid, and folded the separate search page into the results page. That removed a page type and one complex module.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "zcar-sitemap-simplified",
              alt: "Simplified site map: About is a single page with a team grid and dropdowns, and search goes straight to a results page",
              caption: "Suggested simpler structure",
            },
          ],
        },
        { kind: "subheading", text: "Fewer, larger modules" },
        {
          kind: "paragraphs",
          paragraphs: [
            "In October 2024 the client’s needs came to 19 modules, 6+ of them complex. Merging related modules brought that down to 16: Intro and Text & Image became one module, and CTA, Quick Links and Newsletter became another.",
            "Each module is something to design, build, test and explain to editors. Every merge saves work in all four places.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "zcar-modules-list",
              alt: "Board of 19 modules from Navbar to Search Bar, each tagged less complex or more complex",
              caption: "19 modules from the client’s needs, October 2024",
            },
            {
              image: "zcar-modules-merged",
              alt: "The same modules with Intro and Text & Image merged, and CTA, Quick Links and Newsletter merged",
              caption: "Two merges: 16 modules",
            },
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "zcar-sitemap-basic",
              alt: "Basic site map: homepage with highlighted articles, quote and call-to-action modules, six topic pages with filter tags and article cards, and footer pages",
              caption: "The structure the new design worked from",
            },
          ],
        },
      ],
    },
    {
      id: "system",
      title: "Design system",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "The first agency turned the brand into a 48-page digital style guide. Because the modules were settled first, the guide could describe each part as something to build: colours with contrast rules, a DM Sans type scale for desktop and mobile, layout grids, and UI elements from buttons and tags to cards and accordions.",
          ],
        },
        { kind: "subheading", text: "Colour with contrast rules" },
        {
          kind: "paragraphs",
          paragraphs: [
            "The palette pairs navy and forest green with a lime highlight. Every allowed combination meets WCAG AA: 4.5:1 for normal text and 3:1 for large text, with failing pairs crossed out in the guide.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "zcar-guide-palette",
              alt: "Style guide page with the colour palette: navy, forest green, blue, black, lime and off-white",
              caption: "Primary palette",
            },
            {
              image: "zcar-guide-contrast",
              alt: "Style guide page with colour pairs checked for contrast, failing pairs crossed out in red",
              caption: "Contrast checks",
            },
          ],
        },
        { kind: "subheading", text: "Type, grid and components" },
        {
          kind: "figures",
          layout: "grid",
          figures: [
            {
              image: "zcar-guide-type-scale",
              alt: "Type scale table for desktop and tablet with font sizes and line heights for headings and body text",
              caption: "Type scale, desktop and tablet",
            },
            {
              image: "zcar-guide-grid",
              alt: "Layout grid page with column grids for mobile at 375 pixels and tablet at 768 pixels",
              caption: "Layout grids",
            },
            {
              image: "zcar-guide-buttons",
              alt: "Button styles: primary, secondary and tertiary in three sizes with icon and states",
              caption: "Buttons and states",
            },
            {
              image: "zcar-guide-tags",
              alt: "Tags and labels with spacing measurements and a topic filter on dark and light backgrounds",
              caption: "Tags and the topic filter",
            },
          ],
        },
      ],
    },
    {
      id: "build",
      title: "Build",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Le Silk built a new custom WordPress theme. Editors assemble pages from the agreed modules in the block editor, with custom fields (ACF) for structured content, so the module list became the editing interface.",
            "My part was keeping design and build in step: managing the developers, and helping with the technical implementation where the old theme’s content had to carry over.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "zcar-live-article",
              alt: "Live briefing page on Congo Basin deforestation with a lavender header and a photo of cocoa pods",
              caption: "Briefing page",
            },
            {
              image: "zcar-live-cards",
              alt: "Author box, share icons and a Keep reading row of three article cards with green buttons",
              caption: "Author, sharing and related articles",
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "Outcome",
      blocks: [
        {
          kind: "stats",
          stats: [
            { value: "19 → 16", label: "modules after merging related ones" },
            { value: "48", label: "pages of digital style guide" },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: ["The redesigned site went live at the end of 2025 at zerocarbon-analytics.org."],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

export const steelwatchGreys = [
  { name: "Text", token: "body · headings", hex: "#3b4648" },
  { name: "Navigation", token: "menu · footer links", hex: "#666666" },
  { name: "Metadata", token: "tags · rules", hex: "#6e6f6e" },
  { name: "Fill", token: "icons · team borders", hex: "#cccccc" },
] as const satisfies readonly CaseStudySwatch[];

const steelwatch = {
  title: "SteelWatch",
  lead: "Brand, UI and a build-ready spec for an independent organisation tracking the steel industry’s climate impact, launched in English, Japanese and Korean.",
  metaDescription:
    "Case study: how I took SteelWatch from a steel-beam logo to a three-language WordPress site, with a technical spec for the developer, a tracked launch and a handover handbook.",
  cover: {
    image: "steelwatch-cover",
    alt: "SteelWatch homepage with a featured article on steel decarbonisation in 2025",
  },
  facts: [
    { label: "Client", value: "SteelWatch, independent organisation tracking the steel industry" },
    { label: "Role", value: "Brand and UI design, technical spec, led the external developer" },
    { label: "Languages", value: "English, Japanese, Korean" },
    { label: "Launch", value: "2023" },
    { label: "Stack", value: "WordPress, PHP, custom theme, WPML, JavaScript" },
  ],
  sections: [
    {
      id: "context",
      title: "Context",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "SteelWatch analyses the steel industry’s path to decarbonisation through reports, commentary and company profiles. It needed a brand, and a site that could publish in three languages from day one.",
          ],
        },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "I designed the brand and the UI in Adobe XD, wrote the technical spec and led the external developer who built the custom WordPress theme. After launch, I wrote a handbook so the team could run the site themselves.",
          ],
        },
      ],
    },
    {
      id: "brand",
      title: "Brand",
      blocks: [
        { kind: "subheading", text: "Steel, and the future" },
        {
          kind: "paragraphs",
          paragraphs: [
            "The team wanted a mark that pictures steel and stands for future efficiency. The first drafts drew the W as a single line with a rivet, followed by a dashed arrow pointing up.",
            "From there the W turned into riveted steel beams. I tried them overlapping, as three separate plates, and folded into each other with a teal gradient or an orange accent. The beam W became the mark, and the tagline later moved from A Spotlight on the Future of Steel to Driving climate urgency in steel.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "steelwatch-logo-versions",
              alt: "Seven versions of the SteelWatch logo: two line drawings of a W with a rivet and an upward arrow, then Ws built from riveted steel beams, overlapping, as three plates with one in teal, folded with teal gradients and with an orange accent",
              caption: "From line and arrow to riveted beams",
            },
          ],
        },
      ],
    },
    {
      id: "spec",
      title: "A spec to build from",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "The developer built from the XD file plus my technical write-up. It covered what a mockup can’t show: behaviour, editor fields and edge cases.",
          ],
        },
        { kind: "subheading", text: "Type and colour for three scripts" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Noto Sans covers English, Japanese and Korean in one family, so every language keeps the same voice. XD tends to shift grey tones, so I set each grey by its role instead of leaving them to the export.",
          ],
        },
        { kind: "palette", swatches: steelwatchGreys },
        { kind: "subheading", text: "Hexagons from one SVG" },
        {
          kind: "paragraphs",
          paragraphs: [
            "The hexagons echo the rivets in the logo. They’re one SVG, recoloured or outlined with CSS fill. Where a hexagon frames a photo, editors upload any image and it blends into the frame with mix-blend-mode, on a teal default background.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "steelwatch-live-company",
              alt: "Company profile for Nippon Steel with a report cover in a hexagon frame next to the summary",
              caption: "Hexagon frame on a company profile",
            },
            {
              image: "steelwatch-live-press",
              alt: "Press release page with tag pills, headline, date and a photo of a steelworks",
              caption: "Press release with tags",
            },
          ],
        },
        { kind: "subheading", text: "Rules for content" },
        {
          kind: "paragraphs",
          paragraphs: [
            "The newest post takes the top story spot, unless editors pin an older one with a topstory category, and only one can hold it. Lists show 9 posts, then paginate. Posts carry one category and at most four tags, and a cloud shows the 20 most used tags.",
            "Report covers are A4, so their thumbnails centre the cover rather than crop it. Each article offers its PDF in all three languages, and switching language swaps which version is the main download.",
            "The spec also listed known gaps in the mockups: mobile shows fewer posts on purpose, hover effects are only drawn for desktop, and headings get semantic tags even where the design doesn’t mark them.",
          ],
        },
      ],
    },
    {
      id: "launch",
      title: "Launch in three languages",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "We ran the launch from a shared issues log: each problem with steps to reproduce, a status and the fix. Most issues weren’t code. Translated pages were still drafts, interface strings like Read now and Showing 1–4 needed their own translations in WPML, a Japanese category had the wrong slug, and menu links jumped back to English.",
            "One layout bug came from content: text pasted from a translation tool brought its own HTML into the editor and broke the margins. Re-entering it as plain text fixed it. For a while, caching at the CDN even blocked testing a fix.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "steelwatch-live-team-ja",
              alt: "Japanese team profile page with a portrait, Japanese biography text and a footer in Japanese",
              caption: "A team profile in Japanese",
            },
          ],
        },
      ],
    },
    {
      id: "handover",
      title: "Handover",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "So the team wouldn’t need a developer for routine work, I wrote a handbook: where the brand assets and the site live, how to clear each cache layer, and when to call whom. A new page in an existing layout needs nobody. A new layout needs a designer first and a developer second.",
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "Outcome",
      blocks: [
        {
          kind: "stats",
          stats: [
            { value: "3", label: "languages from launch: English, Japanese, Korean" },
            { value: "170+", label: "reports in a searchable archive" },
          ],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

const gasoutlook = {
  title: "Gas Outlook",
  lead: "A language switcher for long-form journalism on global gas markets: one component for any number of languages, right-to-left scripts and small screens.",
  metaDescription:
    "Case study: how I designed, prototyped and specified the Gas Outlook language switcher, from circle buttons and native-language tooltips to a dropdown, right-to-left support and font fallbacks.",
  cover: {
    image: "gasoutlook-cover",
    alt: "Gas Outlook map of shipping traffic in the Gulf of California’s Blue Corridor",
  },
  facts: [
    { label: "Client", value: "Gas Outlook, editorial platform on global gas markets" },
    { label: "Role", value: "UX/UI design, working prototype, spec and supervision of the final build" },
    { label: "Year", value: "Q3 2025" },
    { label: "Tools", value: "Adobe XD" },
    { label: "Stack", value: "WordPress, PHP, custom theme, JavaScript" },
  ],
  sections: [
    {
      id: "context",
      title: "Context",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Gas Outlook publishes news, analysis and long reads on global gas markets. Some articles appear in several languages, and readers needed a way to switch that fits the existing design.",
          ],
        },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "I had designed and led the first two versions of the site, then led a graphic designer and a developer on its redesign. For the switcher, I designed the UI in Adobe XD and then built the prototype myself, a working beta version. I wrote the technical spec, and an external developer built the final version under my close supervision.",
          ],
        },
      ],
    },
    {
      id: "component",
      title: "One component, two forms",
      blocks: [
        { kind: "subheading", text: "Circle buttons" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Up to five languages show as round buttons with ISO 639-1 codes, in alphabetical order, opposite the article tags. The switcher only appears when a translation exists, and it uses the site’s existing colours.",
            "The active language is filled dark and can’t be switched off. To leave it, readers pick another language, so there is never a state with no language selected.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "gasoutlook-toggle-circles",
              alt: "Long read with a whale photo; below it, five round language buttons with the selected one in red and a tooltip in Japanese",
              caption: "Circle buttons on a long read, with the native-name tooltip",
            },
          ],
        },
        { kind: "subheading", text: "Native names on hover" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Codes are short but not always clear, so hovering shows the language in its own name and script, including the region: Português (Brasil), English (UK). That meant the build had to know regional variants such as English for the US and UK, or Portuguese for Brazil, Portugal and Angola.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "gasoutlook-script-ja",
              alt: "Article headline and summary in Japanese, with JP selected in the row of language buttons",
              caption: "Japanese",
            },
            {
              image: "gasoutlook-script-ru",
              alt: "Article headline and summary in Russian, with RU selected",
              caption: "Russian",
            },
          ],
        },
        { kind: "subheading", text: "A dropdown past five" },
        {
          kind: "paragraphs",
          paragraphs: [
            "With more than five languages, or on any screen narrower than 1280px, the buttons become a dropdown with a languages icon and a chevron. It lists native names instead of codes, the Select language prompt appears in the current language, the active language is highlighted, and long lists scroll.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "gasoutlook-toggle-dropdown",
              alt: "Open dropdown listing languages by their native names, from Arabic to Russian",
              caption: "Dropdown with native names",
            },
            {
              image: "gasoutlook-toggle-scroll",
              alt: "Open dropdown with a long list of languages and a scroll bar",
              caption: "Long lists scroll",
            },
          ],
        },
        {
          kind: "figures",
          layout: "phones",
          figures: [
            {
              image: "gasoutlook-mobile-de",
              alt: "Mobile article in German with the dropdown open, the prompt Sprache auswählen and German highlighted",
              caption: "Mobile, in German",
            },
          ],
        },
      ],
    },
    {
      id: "scripts",
      title: "Every script",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Right-to-left languages such as Arabic and Farsi flip the alignment of the title, excerpt, body text, author, date and captions. The XD design covered Latin, Arabic, Cyrillic and Japanese screens.",
            "The site’s fonts covered Latin and Arabic script. For everything else, the spec asked for a sans-serif fallback, so no language falls back to boxes.",
          ],
        },
        { kind: "subheading", text: "Where the design and the site differ" },
        {
          kind: "paragraphs",
          paragraphs: [
            "XD’s font sizes didn’t match the live site, so the spec set them explicitly: 14px (0.875rem) for the buttons, the same as the tags, and 11 or 12px (0.6875 or 0.75rem) for the tooltip.",
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "Outcome",
      blocks: [
        {
          kind: "stats",
          stats: [
            { value: "5", label: "languages as buttons before the dropdown takes over" },
            { value: "1280px", label: "below this width, always the dropdown" },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "The switcher is live on gasoutlook.com, built as specified. Most articles carry fewer languages than the design shows, but the component handles any number.",
          ],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

const skyscannerBestTimeToBook = {
  title: "Skyscanner: Best Time To Book",
  lead: "When should you book a flight? How price and search data became answers inside our articles.",
  metaDescription:
    "Case study: how I designed the interface of Skyscanner’s Best Time To Book tool, and designed and coded reusable components for the German-language blog.",
  facts: [
    { label: "Client", value: "Skyscanner, German-language blog" },
    { label: "Role", value: "Web & Content Lead" },
    { label: "Years", value: "2016–2020" },
    { label: "Team", value: "Research, interface changes and content" },
    { label: "Scope", value: "340+ routes from 15 German airports" },
  ],
  sections: [
    {
      id: "problem",
      title: "Problem",
      blocks: [
        { kind: "paragraphs", paragraphs: ["Google Analytics showed that people found our articles but left quickly."] },
      ],
    },
    {
      id: "role",
      title: "My role",
      blocks: [
        { kind: "paragraphs", paragraphs: ["I was Web & Content Lead for the German-language blog. I analysed the data, designed and coded numerous reusable components, and decided where and when they appeared.", "For Best Time To Book I designed the interface and helped redesign it from its first version. I didn’t code that tool. I worked with a team on research, interface changes and content."] },
      ],
    },
    {
      id: "tool",
      title: "Best Time To Book",
      blocks: [
        { kind: "figures", layout: "grid", figures: [{ image: "skyscanner-weeks", alt: "Best Time To Book for Berlin to Bangkok by weeks ahead: booking in the week of departure is the most expensive, in red, and 16 weeks ahead is the cheapest, in green", caption: "How many weeks ahead should I book?" }, { image: "skyscanner-months", alt: "Best Time To Book for Berlin to Bangkok by month: July and December are the most expensive, in red, and May and June are the cheapest, in green", caption: "Which months are cheapest?" }] },
        { kind: "subheading", text: "Answer the question for the reader’s own route" },
        { kind: "paragraphs", paragraphs: ["People picked a departure city and a destination, then switched between two questions: how many weeks ahead should I book, and which months are cheapest? The tool covered 340+ routes from 15 German airports, based on two years of data."] },
        { kind: "subheading", text: "Make the answer readable at a glance" },
        { kind: "paragraphs", paragraphs: ["Bars above the line are more expensive, bars below are cheaper. The most expensive is red and the cheapest is green."] },
        { kind: "subheading", text: "Lead straight to the next step" },
        { kind: "paragraphs", paragraphs: ["The button under the chart repeats the chosen route, for example “Findet die besten Preise Berlin - Bangkok” (find the best prices Berlin - Bangkok)."] },
      ],
    },
    {
      id: "components",
      title: "Build once, use often",
      blocks: [
        { kind: "paragraphs", paragraphs: ["I designed and coded numerous components that were reused across articles, such as call-to-action buttons, tables and highlight boxes. The destination card is one example: a photo, the city and one clear action. The image scaled up on hover, and a click led to flights to that city."] },
        { kind: "figures", layout: "single", figures: [{ image: "skyscanner-destination-card", alt: "Destination card with a photo of Barcelona, the city name and the German call to action to search for cheap flights to Barcelona", caption: "Destination card · One of the reusable components I designed and coded" }] },
        { kind: "subheading", text: "Let the data decide what appears" },
        { kind: "paragraphs", paragraphs: ["Prices and searches by route, week and month determined which component to show when, and what the button should say."] },
        { kind: "subheading", text: "Test the changes" },
        { kind: "paragraphs", paragraphs: ["We tested interface changes with user interviews and A/B tests."] },
      ],
    },
    {
      id: "result",
      title: "Result",
      blocks: [
        { kind: "stats", stats: [{ value: "81%", label: "higher product activation in total across 45 articles, on near-flat traffic" }, { value: "2nd", label: "of 30+ markets for user activations: the German-language blog" }] },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

const hydrogenScienceCoalition = {
  title: "Hydrogen Science Coalition",
  lead: "A tracker of hydrogen projects worldwide, cancelled ones included. I designed the UI for the whole system.",
  metaDescription:
    "Case study: how I designed the search, filters and tables of a tracker covering 192 hydrogen projects, cancelled ones included.",
  cover: {
    image: "hydrogen-cover",
    alt: "Hydrogen Science Coalition tracker with search, filters and a data table",
  },
  facts: [
    { label: "Client", value: "Hydrogen Science Coalition" },
    { label: "Role", value: "UI design" },
    { label: "Year", value: "2025" },
    { label: "Scope", value: "The whole tracker system" },
    { label: "Size", value: "192 projects" },
  ],
  sections: [
    {
      id: "problem",
      title: "Problem",
      blocks: [
        { kind: "paragraphs", paragraphs: ["Hydrogen’s real role in the energy transition is hard to see without the full picture, cancelled projects included."] },
      ],
    },
    {
      id: "steps",
      title: "From 85 projects to the ones you need",
      blocks: [
        { kind: "subheading", text: "Hide what you don’t need" },
        {
          kind: "figures",
          layout: "grid",
          figures: [
            { image: "hydrogen-default", alt: "Default tracker table with the Products, Capacity and End Use columns", caption: "The default table of production projects. Every column except the project name has an “x”." },
            { image: "hydrogen-hidden-column", alt: "Tracker without the Capacity column and with an Add Capacity button above the table", caption: "Capacity is hidden with its “x”. It returns as an “Add Capacity +” button above the table." },
          ],
        },
        { kind: "subheading", text: "Search as you type" },
        {
          kind: "figures",
          layout: "grid",
          figures: [
            { image: "hydrogen-search", alt: "Tracker filtered to projects in Canada after typing Canada in the search field", caption: "“Canada” in the search field. The table filters as you type, with no submit button." },
            { image: "hydrogen-mobile", alt: "Hydrogen tracker on mobile with search and a table that scrolls sideways", caption: "The table on mobile" },
          ],
        },
        { kind: "subheading", text: "Keep the table on mobile" },
        { kind: "paragraphs", paragraphs: ["Cards are the usual mobile pattern. In our tests, coalition members and target users struggled with them. The classic table worked, so we kept it."] },
      ],
    },
    {
      id: "table",
      title: "One table, many questions",
      blocks: [
        {
          kind: "figures",
          layout: "single",
          figures: [
            { image: "hydrogen-columns", alt: "Tracker table with sort arrows, column filters and colour-coded products and priority ratings", caption: "Colour shows the product type and the priority rating at a glance" },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "Two tabs separate production projects from end uses. Each column can be sorted, and most can be filtered in the header.",
            "Readers choose how much they see: 10 more, 10 fewer, or all entries.",
          ],
        },
      ],
    },
    {
      id: "result",
      title: "Result",
      blocks: [
        { kind: "stats", stats: [{ value: "192", label: "projects in the tracker" }, { value: "60+", label: "global media mentions" }] },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

const core = {
  title: "Climate Opinion Research Exchange",
  lead: "CORE shares opinion research on climate change and the energy transition.",
  metaDescription:
    "Case study: how I built CORE, a platform for opinion research on climate change and the energy transition, from a coded first version to the current site.",
  cover: {
    image: "core-cover",
    alt: "CORE Data Explorer with country filters and a stacked bar chart of 20 countries",
  },
  facts: [
    { label: "Client", value: "CORE (Climate Opinion Research Exchange)" },
    { label: "Role", value: "Built" },
    { label: "Year", value: "2025" },
    { label: "Design", value: "First version by me, current site by a UX/UI designer" },
    { label: "Stack", value: "WordPress, PHP, custom theme, JavaScript" },
  ],
  sections: [
    {
      id: "role",
      title: "My role",
      blocks: [
        { kind: "paragraphs", paragraphs: ["I designed and coded the first version, then built the current site from a UX/UI designer’s design."] },
      ],
    },
    {
      id: "explorer",
      title: "Data explorer",
      blocks: [
        {
          kind: "figures",
          layout: "single",
          figures: [
            { image: "core-explorer", alt: "CORE Data Explorer with filters on the left and a stacked bar chart of 17 countries", caption: "One bar per country, with the values on the bar" },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "One panel sets the dataset, country, wave and question. Selected countries appear as tags that can be removed.",
            "Charts can be copied, embedded or downloaded.",
          ],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

export const caseStudies = [
  {
    id: "zero-carbon-analytics",
    projectId: "zero-carbon-analytics-original",
    content: zeroCarbonAnalytics,
  },
  {
    id: "orryana",
    projectId: "orryana",
    content: orryana,
  },
  {
    id: "zero-carbon-analytics-rebrand",
    projectId: "zero-carbon-analytics-rebrand",
    content: zeroCarbonAnalyticsRebrand,
  },
  {
    id: "steelwatch",
    projectId: "steelwatch",
    content: steelwatch,
  },
  {
    id: "gasoutlook",
    projectId: "gasoutlook",
    content: gasoutlook,
  },
] as const satisfies readonly CaseStudy[];

export const englishOnlyCaseStudies: readonly CaseStudy[] = [
  {
    id: "skyscanner-best-time-to-book",
    projectId: "skyscanner-best-time-to-book",
    content: skyscannerBestTimeToBook,
  },
  {
    id: "hydrogen-science-coalition",
    projectId: "hydrogen-science-coalition",
    roleProfileId: "energy",
    content: hydrogenScienceCoalition,
  },
  {
    id: "core",
    projectId: "core",
    roleProfileId: "energy",
    content: core,
  },
];

export type CaseStudyId = (typeof caseStudies)[number]["id"];
