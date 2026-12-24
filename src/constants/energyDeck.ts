import { productDesignProjects, type DeckMethod, type DeckProject } from "./productDesignDeck";

function sharedProject(projectId: string): DeckProject {
  const project = productDesignProjects.find((item) => item.projectId === projectId);
  if (!project) throw new Error(`No shared deck pages for ${projectId}`);
  return project;
}

const gasOutlook = sharedProject("gasoutlook");
const steelWatch = sharedProject("steelwatch");

export const energyMethod: DeckMethod = {
  title: "How I work",
  points: [
    {
      label: "Data first",
      text: "I design search, filters and tables so people can answer their own question.",
    },
    {
      label: "Design and code",
      text: "I build working prototypes and front ends myself, so design problems show up early.",
    },
    {
      label: "Many languages",
      text: "I have designed for English, Japanese, Korean and right-to-left scripts.",
    },
    {
      label: "Quality",
      text: "AI-written code has to pass five checks: tsc, lint, build, responsive layout and reduced motion.",
    },
  ],
};

export const energyProjects: readonly DeckProject[] = [
  { ...sharedProject("hydrogen-science-coalition"), caseStudyId: "hydrogen-science-coalition" },
  { ...sharedProject("core"), caseStudyId: "core" },
  {
    projectId: "zero-carbon-analytics-original",
    caseStudyId: "zero-carbon-analytics",
    pages: [
      {
        kind: "image",
        title: "Zero Carbon Analytics",
        text: "I designed and built the whole site alone: brand, UI and custom WordPress theme. Researchers released 200+ publications without writing code. It ranked No. 1 for backlinks and shares among ECF-backed digital programmes.",
        stage: {
          width: 1017,
          height: 540,
          items: [
            { visual: "zca-article-mobile", device: "phone", x: 0, y: 0, width: 236, caption: "Mobile briefing" },
            { visual: "zca-tablet-top", device: "tablet", x: 262, y: 0, width: 493, caption: "Topic page on tablet" },
            { visual: "zca-glossary-mobile", device: "phone", x: 781, y: 0, width: 236, caption: "Mobile glossary" },
          ],
        },
      },
      {
        kind: "image",
        title: "One template, six topics",
        text: "Each research topic has its own colour, carried through logo variants and banners, so readers tell the fields apart at a glance.",
        stage: {
          width: 1017,
          height: 490,
          items: [
            { visual: "zca-topic-energy", device: "plain", x: 0, y: 0, width: 500 },
            { visual: "zca-topic-netzero", device: "plain", x: 517, y: 0, width: 500 },
            { visual: "zca-banner-science", device: "plain", x: 0, y: 319, width: 500 },
            { visual: "zca-banner-finance", device: "plain", x: 517, y: 319, width: 500 },
            { visual: "zca-banner-food", device: "plain", x: 0, y: 408, width: 500 },
            { visual: "zca-banner-justice", device: "plain", x: 517, y: 408, width: 500 },
          ],
        },
      },
    ],
  },
  {
    ...gasOutlook,
    pages: [
      ...gasOutlook.pages,
      {
        kind: "image",
        title: "Making gas supply visible",
        text: "I designed the infographics and built working prototypes. An external developer built the final versions under my close supervision.",
        stage: {
          width: 1017,
          height: 496,
          items: [
            { visual: "gasoutlook-terminals", device: "plain", x: 0, y: 0, width: 606, caption: "LNG terminals and routes" },
            { visual: "gasoutlook-supply", device: "plain", x: 627, y: 0, width: 390, caption: "Mexico gas supply" },
            { visual: "gasoutlook-shipping", device: "plain", x: 627, y: 256, width: 390, caption: "Shipping in the Gulf of California" },
          ],
        },
      },
    ],
  },
  {
    ...steelWatch,
    pages: [
      ...steelWatch.pages,
      {
        kind: "image",
        title: "Concepts for steel data tools",
        text: "I designed the layout concepts for an emissions calculator and a company tracker. The final tools differ from my handover.",
        stage: {
          width: 1017,
          height: 400,
          items: [
            { visual: "steelwatch-calculator", device: "plain", x: 0, y: 0, width: 530, caption: "Emissions calculator. Concept, built after I left" },
            { visual: "steelwatch-charts", device: "plain", x: 549, y: 0, width: 468, caption: "Transformation tracker. Concept, built after I left" },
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
        kind: "image",
        title: "From formula to interface",
        text: "My current React work: I design and build this finance platform in Next.js and TypeScript. The calculation logic is kept separate from the interface, and Recharts draws the results. A live preview is online; soft launch is planned for January 2027.",
        stage: {
          width: 790,
          height: 500,
          items: [
            { visual: "orryana-compound", device: "browser", x: 0, y: 0, width: 545 },
            { visual: "orryana-compound-mobile", device: "phone", x: 568, y: 0, width: 222 },
          ],
        },
        aside: {
          title: "How I build with AI",
          facts: [
            { label: "Plan", text: "I approve a plan before code." },
            { label: "TypeScript", text: "Strict mode throughout." },
            { label: "Five checks", text: "tsc, lint, build, responsive, reduced motion." },
            { label: "Git", text: "Only I commit and push." },
          ],
        },
      },
    ],
  },
];
