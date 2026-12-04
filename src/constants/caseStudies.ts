export interface CaseStudyImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

const zcaPath = "/images/case-studies/zero-carbon-analytics";

const zcaLogoSize = { width: 304, height: 140 } as const;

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

export type CaseStudyBlock =
  | { readonly kind: "paragraphs"; readonly paragraphs: readonly string[] }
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
  lead: "Brand, UI and a custom WordPress theme for an independent group of climate researchers: from scattered emails to a research hub with 170+ publications.",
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
              value: "170+",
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

export const caseStudies = [
  {
    id: "zero-carbon-analytics",
    projectId: "zero-carbon-analytics-original",
    content: zeroCarbonAnalytics,
  },
] as const satisfies readonly CaseStudy[];

export type CaseStudyId = (typeof caseStudies)[number]["id"];
