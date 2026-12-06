export interface CaseStudyImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

const zcaPath = "/images/case-studies/zero-carbon-analytics";

const zcaLogoSize = { width: 304, height: 140 } as const;

const orryanaPath = "/images/case-studies/orryana";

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
  readonly cover: CaseStudyFigure;
  readonly facts: readonly CaseStudyFact[];
  readonly sections: readonly CaseStudySection[];
}

export interface CaseStudy {
  readonly id: string;
  readonly projectId: string;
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
    { label: "Launch", value: "Soft launch December 2026, full launch Q1 2027" },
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
            "Orryana is a personal-finance creator with more than 30,000 followers. Her website ran on an off-the-shelf WordPress setup: old-school, not custom and slow.",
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
            { value: "Dec 2026", label: "Soft launch" },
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
] as const satisfies readonly CaseStudy[];

export type CaseStudyId = (typeof caseStudies)[number]["id"];
