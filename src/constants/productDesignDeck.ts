import type { PortfolioStage, PortfolioVisualKey } from "./portfolioVisuals";
import type { ProjectDiscipline } from "./projects";

export interface DeckFact {
  readonly label: string;
  readonly text: string;
}

export interface DeckCallout {
  readonly x: number;
  readonly y: number;
  readonly text: string;
}

export interface DeckStep {
  readonly visual: PortfolioVisualKey;
  readonly text: string;
}

export interface DeckComponentState {
  readonly visual: PortfolioVisualKey;
  readonly width: number;
  readonly label: string;
  readonly rule: string;
}

export interface DeckTableCell {
  readonly text: string;
  readonly translation: string;
}

export interface DeckTableRow {
  readonly label: string;
  readonly cells: readonly DeckTableCell[];
}

export interface DeckTable {
  readonly columns: readonly string[];
  readonly rows: readonly DeckTableRow[];
}

export interface DeckPageHeading {
  readonly title: string;
  readonly note: string;
}

interface DeckPageBase {
  readonly heading?: DeckPageHeading;
  readonly title: string;
  readonly text?: string;
}

export interface DeckAside {
  readonly title: string;
  readonly facts: readonly DeckFact[];
}

export type DeckPage =
  | (DeckPageBase & {
      readonly kind: "image";
      readonly stage: PortfolioStage;
      readonly facts?: readonly DeckFact[];
      readonly aside?: DeckAside;
    })
  | (DeckPageBase & {
      readonly kind: "column";
      readonly textWidth: number;
      readonly stage: PortfolioStage;
      readonly facts: readonly DeckFact[];
    })
  | (DeckPageBase & { readonly kind: "steps"; readonly imageWidth?: number; readonly steps: readonly DeckStep[] })
  | (DeckPageBase & { readonly kind: "comparison"; readonly table: DeckTable; readonly stage: PortfolioStage })
  | (DeckPageBase & {
      readonly kind: "annotated";
      readonly stage: PortfolioStage;
      readonly calloutSide: "right" | "below";
      readonly callouts: readonly DeckCallout[];
    })
  | (DeckPageBase & {
      readonly kind: "states";
      readonly states: readonly DeckComponentState[];
      readonly expanded: DeckComponentState;
    });

export interface DeckProject {
  readonly projectId: string;
  readonly caseStudyId?: string;
  readonly disciplines?: readonly ProjectDiscipline[];
  readonly pages: readonly DeckPage[];
}

export interface DeckMethod {
  readonly title: string;
  readonly points: readonly DeckFact[];
}

const skyscannerReviewHeading: DeckPageHeading = {
  title: "Skyscanner: testing the booking flow",
  note: "Usability review, 2018",
};

export const productDesignMethod: DeckMethod = {
  title: "How I work",
  points: [
    {
      label: "Research",
      text: "At Skyscanner, my team and I led user interviews, ran A/B tests of interface changes, and invited people to show us how they search, without saying that Skyscanner should be their choice.",
    },
    {
      label: "Systems",
      text: "I design components with their states, limits and responsive rules, not only screens.",
    },
    {
      label: "Handoff",
      text: "I have written 20+ specs for developers and agencies, and I code, so I know what they need.",
    },
    {
      label: "Leadership",
      text: "I was the first designer in the European Climate Foundation’s digital team, led it when it grew to six people, and handled the recruiting.",
    },
  ],
};

export const productDesignProjects: readonly DeckProject[] = [
  {
    projectId: "hydrogen-science-coalition",
    pages: [
      {
        kind: "image",
        title: "Hydrogen Science Coalition",
        stage: {
          width: 1017,
          height: 472,
          items: [{ visual: "hydrogen-tracker", device: "plain", x: 0, y: 0, width: 1017 }],
        },
        facts: [
          {
            label: "Problem",
            text: "Hydrogen’s real role in the energy transition is hard to see without the full picture, cancelled projects included.",
          },
          { label: "My role", text: "I designed the UI for the whole tracker system." },
          { label: "Result", text: "192 projects, 60+ global media mentions." },
        ],
      },
      {
        kind: "steps",
        title: "From 85 projects to the ones you need",
        steps: [
          { visual: "hydrogen-step-default", text: "The default table of production projects. Every column except the project name has an “x”." },
          { visual: "hydrogen-step-columns", text: "Capacity is hidden with its “x”. It returns as an “Add Capacity +” button above the table." },
          { visual: "hydrogen-step-search", text: "“Canada” in the search field. The table filters as you type, with no submit button." },
        ],
      },
      {
        kind: "annotated",
        title: "One table, many questions",
        text: "Cards are the usual mobile pattern. In our tests, coalition members and target users struggled with them. The classic table worked, so we kept it.",
        calloutSide: "below",
        stage: {
          width: 1017,
          height: 492,
          items: [
            { visual: "hydrogen-tab-bar", device: "plain", x: 0, y: 0, width: 640 },
            { visual: "hydrogen-columns", device: "plain", x: 0, y: 66, width: 640 },
            { visual: "hydrogen-entries", device: "plain", x: 0, y: 444, width: 640 },
            { visual: "hydrogen-table-mobile", device: "phone", x: 706, y: 0, width: 311 },
          ],
        },
        callouts: [
          { x: 449, y: 28, text: "Two tabs separate production projects from end uses." },
          { x: 62, y: 160, text: "Each column can be sorted, and most can be filtered in the header." },
          { x: 391, y: 197, text: "Colour shows the product type and the priority rating at a glance." },
          { x: 474, y: 468, text: "Readers choose how much they see: 10 more, 10 fewer, or all entries." },
        ],
      },
    ],
  },
  {
    projectId: "skyscanner-best-time-to-book",
    caseStudyId: "skyscanner-best-time-to-book",
    pages: [
      {
        kind: "image",
        title: "Skyscanner: Best Time To Book",
        text: "When should you book a flight? I designed the interface that answers it for the reader’s own route.",
        stage: {
          width: 1017,
          height: 512,
          items: [
            { visual: "skyscanner-weeks", device: "plain", x: 0, y: 0, width: 494, caption: "How many weeks ahead should I book?" },
            { visual: "skyscanner-months", device: "plain", x: 523, y: 0, width: 494, caption: "Which months are cheapest?" },
          ],
        },
      },
      {
        kind: "annotated",
        title: "One route, two questions",
        calloutSide: "right",
        stage: {
          width: 575,
          height: 568,
          items: [{ visual: "skyscanner-weeks", device: "plain", x: 0, y: 0, width: 575 }],
        },
        callouts: [
          { x: 548, y: 78, text: "Pick a departure city and a destination: 340+ routes from 15 German airports." },
          { x: 365, y: 296, text: "Red is the most expensive, green the cheapest." },
          { x: 375, y: 466, text: "Switch between two questions: how many weeks ahead, or which month." },
          { x: 548, y: 524, text: "The button repeats the chosen route and leads to the search." },
        ],
      },
      {
        kind: "column",
        title: "Build once, use often",
        textWidth: 250,
        stage: {
          width: 727,
          height: 520,
          items: [
            { visual: "skyscanner-post-island", device: "plain", x: 0, y: 0, width: 231, caption: "One post layout" },
            { visual: "skyscanner-post-berlin", device: "plain", x: 248, y: 0, width: 231 },
            { visual: "skyscanner-post-holiday", device: "plain", x: 496, y: 0, width: 231 },
            { visual: "skyscanner-destination-card", device: "plain", x: 0, y: 281, width: 463, caption: "Destination card" },
            { visual: "skyscanner-display-ad", device: "plain", x: 483, y: 281, width: 244, caption: "Display ad" },
          ],
        },
        facts: [
          {
            label: "My role",
            text: "I designed and coded numerous reusable components, such as call-to-action buttons, tables, highlight boxes and destination cards.",
          },
          {
            label: "Rule",
            text: "Price and search data decided which one appeared when, and what its button said.",
          },
          {
            label: "Result",
            text: "Product activation up 81% across 45 articles on near-flat traffic, and 2nd of 30+ markets for user activations.",
          },
        ],
      },
      {
        kind: "steps",
        heading: skyscannerReviewHeading,
        title: "Booking a train like a customer",
        text: "I tested rail booking in the Skyscanner app and compared its journey with Deutsche Bahn’s and GoEuro’s.",
        imageWidth: 296,
        steps: [
          { visual: "skyscanner-rail-station-search", text: "Berlin’s main station appeared several times. I suggested one main entry, because the list would confuse anyone who doesn’t know the city." },
          { visual: "skyscanner-rail-results", text: "You could only see where to change trains after choosing both journeys." },
          { visual: "goeuro-rail-results", text: "GoEuro opened those details inside the result. I suggested the same." },
        ],
      },
      {
        kind: "comparison",
        heading: skyscannerReviewHeading,
        title: "One action, many names",
        text: "I tested hotel booking on web, mobile web and app, in German and English, and mapped the button wording against flights and car hire.",
        table: {
          columns: ["German website", "Step 1", "Step 2", "Step 3"],
          rows: [
            {
              label: "Hotels",
              cells: [
                { text: "Hotels suchen", translation: "search hotels" },
                { text: "Details anzeigen", translation: "show details" },
                { text: "Deal anzeigen", translation: "show deal" },
              ],
            },
            {
              label: "Flights",
              cells: [
                { text: "Suchen", translation: "search" },
                { text: "Angebot prüfen", translation: "check offer" },
                { text: "Zum Angebot", translation: "to the offer" },
              ],
            },
            {
              label: "Car hire",
              cells: [
                { text: "Suchen", translation: "search" },
                { text: "Prüfen", translation: "check" },
                { text: "Prüfen", translation: "check" },
              ],
            },
          ],
        },
        stage: {
          width: 298,
          height: 480,
          items: [
            {
              visual: "skyscanner-hotel-rooms",
              device: "plain",
              x: 0,
              y: 0,
              width: 298,
              caption: "A search for two people mixed different room types, from €195 to €1,624, in one price list.",
            },
          ],
        },
      },
    ],
  },
  {
    projectId: "orryana",
    caseStudyId: "orryana",
    disciplines: ["design", "frontend"],
    pages: [
      {
        kind: "column",
        title: "Orryana",
        textWidth: 290,
        stage: {
          width: 690,
          height: 584,
          items: [
            { visual: "orryana-broker-table", device: "plain", x: 0, y: 0, width: 690, caption: "Broker comparison, Figma design" },
          ],
        },
        facts: [
          {
            label: "Problem",
            text: "Orryana, a finance creator with 30k+ followers, had outgrown WordPress. She needed a faster platform for finance guides and interactive calculators.",
          },
          { label: "My role", text: "Designed and built by me in Next.js." },
        ],
      },
      {
        kind: "image",
        title: "Compound interest calculator",
        text: "A live preview is online. Soft launch is planned for January 2027.",
        stage: {
          width: 1017,
          height: 545,
          items: [
            { visual: "orryana-compound", device: "browser", x: 0, y: 0, width: 660 },
            { visual: "orryana-compound-mobile", device: "phone", x: 747, y: 0, width: 270 },
          ],
        },
      },
    ],
  },
  {
    projectId: "gasoutlook",
    caseStudyId: "gasoutlook",
    pages: [
      {
        kind: "column",
        title: "Gas Outlook language switcher",
        textWidth: 226,
        stage: {
          width: 775,
          height: 560,
          items: [
            { visual: "gasoutlook-dropdown", device: "browser", x: 0, y: 70, width: 610 },
            { visual: "gasoutlook-switcher-mobile", device: "phone", x: 515, y: 0, width: 260 },
          ],
        },
        facts: [
          {
            label: "Problem",
            text: "Some articles appear in several languages, and readers needed a way to switch that fits the existing design.",
          },
          {
            label: "My role",
            text: "I designed the switcher and built working prototypes. An external developer built the final version under my close supervision.",
          },
        ],
      },
      {
        kind: "states",
        title: "One component, any number of languages",
        text: "Arabic is aligned right to left, and every script has a font fallback.",
        states: [
          { visual: "gasoutlook-state-default", width: 262, label: "Default", rule: "Up to five languages as round buttons." },
          { visual: "gasoutlook-state-hover", width: 266, label: "Hover", rule: "The language’s own name appears above the button." },
          { visual: "gasoutlook-state-selected", width: 258, label: "Selected", rule: "The current language is filled black." },
        ],
        expanded: {
          visual: "gasoutlook-state-dropdown",
          width: 310,
          label: "Dropdown",
          rule: "More than five languages, or under 1280px: a dropdown with native names.",
        },
      },
    ],
  },
  {
    projectId: "steelwatch",
    caseStudyId: "steelwatch",
    pages: [
      {
        kind: "column",
        title: "SteelWatch",
        textWidth: 330,
        stage: {
          width: 1017,
          height: 578,
          items: [
            { visual: "steelwatch-reports-en", device: "plain", x: 377, y: 0, width: 640, caption: "English" },
            { visual: "steelwatch-reports-ja", device: "plain", x: 0, y: 328, width: 498, caption: "Japanese" },
            { visual: "steelwatch-reports-ko", device: "plain", x: 519, y: 328, width: 498, caption: "Korean" },
          ],
        },
        facts: [
          {
            label: "Problem",
            text: "An independent organisation analysing steel decarbonisation needed a brand and a site that works in three languages.",
          },
          { label: "My role", text: "I designed the brand and UI and led the external developer who built the site." },
          { label: "Result", text: "170+ reports in a searchable archive." },
        ],
      },
    ],
  },
  {
    projectId: "zero-carbon-analytics-original",
    caseStudyId: "zero-carbon-analytics",
    pages: [
      {
        kind: "image",
        title: "Zero Carbon Analytics",
        stage: {
          width: 1017,
          height: 480,
          items: [
            { visual: "zca-article-mobile", device: "phone", x: 0, y: 0, width: 214, caption: "Mobile briefing" },
            { visual: "zca-tablet-top", device: "tablet", x: 281, y: 0, width: 455, caption: "Topic page on tablet" },
            { visual: "zca-glossary-mobile", device: "phone", x: 803, y: 0, width: 214, caption: "Mobile glossary" },
          ],
        },
        facts: [
          { label: "My role", text: "Sole designer and developer: brand, UI and WordPress theme." },
          { label: "Decision", text: "When a headless stack was discussed, I recommended staying on WordPress: the researchers were fast with it." },
          { label: "Result", text: "No. 1 for backlinks and shares among ECF-backed digital programmes." },
        ],
      },
    ],
  },
  {
    projectId: "core",
    pages: [
      {
        kind: "annotated",
        title: "Climate Opinion Research Exchange",
        text: "CORE shares opinion research on climate change and the energy transition. I designed and coded the first version, then built the current site from a UX/UI designer’s design.",
        calloutSide: "below",
        stage: {
          width: 1017,
          height: 428,
          items: [{ visual: "core-explorer", device: "plain", x: 0, y: 0, width: 1017 }],
        },
        callouts: [
          { x: 332, y: 106, text: "One panel sets the dataset, country, wave and question." },
          { x: 332, y: 284, text: "Selected countries appear as tags that can be removed." },
          { x: 1000, y: 108, text: "One bar per country, with the values on the bar." },
          { x: 834, y: 413, text: "Charts can be copied, embedded or downloaded." },
        ],
      },
    ],
  },
];

export function sharedProject(projectId: string): DeckProject {
  const project = productDesignProjects.find((item) => item.projectId === projectId);
  if (!project) throw new Error(`No shared deck pages for ${projectId}`);
  return project;
}
