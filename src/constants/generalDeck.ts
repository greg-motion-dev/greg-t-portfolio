import { energyProjects } from "./energyDeck";
import { sharedProject, type DeckPage, type DeckProject } from "./productDesignDeck";

function energyPage(projectId: string, title: string): DeckPage {
  const page = energyProjects
    .find((project) => project.projectId === projectId)
    ?.pages.find((item) => item.title === title);
  if (!page) throw new Error(`No energy deck page "${title}" for ${projectId}`);
  return page;
}

const orryana = sharedProject("orryana");
const core = sharedProject("core");
const gasOutlook = sharedProject("gasoutlook");
const hydrogen = sharedProject("hydrogen-science-coalition");

export const generalProjects: readonly DeckProject[] = [
  {
    ...orryana,
    disciplines: ["frontend", "design"],
    pages: [...orryana.pages.slice(0, 1), energyPage("orryana", "From formula to interface")],
  },
  {
    projectId: "zero-carbon-analytics-original",
    caseStudyId: "zero-carbon-analytics",
    pages: [
      {
        kind: "column",
        title: "Zero Carbon Analytics",
        textWidth: 290,
        stage: {
          width: 690,
          height: 580,
          items: [
            { visual: "zca-article-data", device: "browser", x: 0, y: 80, width: 356 },
            { visual: "zca-home", device: "browser", x: 334, y: 0, width: 356 },
          ],
        },
        facts: [
          {
            label: "Problem",
            text: "An independent group of climate researchers had no website. They needed a credible home for briefings that they could publish to themselves.",
          },
          { label: "My role", text: "Sole designer and developer: brand, UI and custom WordPress theme." },
          {
            label: "Result",
            text: "No. 1 for backlinks and shares among ECF-backed digital programmes, with 200+ publications.",
          },
        ],
      },
      {
        kind: "image",
        title: "Built for the people who publish",
        text: "With ACF and Gutenberg, the researchers published on their own. When a headless stack was discussed, I recommended staying on WordPress: they were fast with it.",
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
      energyPage("zero-carbon-analytics-original", "One template, six topics"),
    ],
  },
  {
    projectId: "interactive-calculator",
    pages: [
      {
        kind: "image",
        title: "Interest-ing",
        stage: {
          width: 1017,
          height: 482,
          items: [
            { visual: "interesting-calculator", device: "browser", x: 0, y: 0, width: 660 },
            { visual: "interesting-mobile", device: "phone", x: 787, y: 0, width: 230 },
          ],
        },
        facts: [
          {
            label: "Problem",
            text: "Compound interest is abstract. Savings goals feel far away when they are just numbers.",
          },
          { label: "My role", text: "A personal project that I designed and built, end to end." },
          {
            label: "Built with",
            text: "Next.js, TypeScript and Recharts. The calculation functions are kept separate from the interface.",
          },
        ],
      },
      {
        kind: "annotated",
        title: "Two plans in one chart",
        text: "Move a slider and the numbers and chart update straight away. Save a plan, then compare it with the next one.",
        calloutSide: "right",
        stage: {
          width: 660,
          height: 451,
          items: [{ visual: "interesting-comparison", device: "plain", x: 0, y: 0, width: 660 }],
        },
        callouts: [
          { x: 262, y: 45, text: "Pick a saved scenario to compare, or clear it again." },
          { x: 197, y: 131, text: "Solid lines are deposits, dashed lines are interest." },
          { x: 130, y: 252, text: "Teal is the current plan, red the saved one." },
          { x: 417, y: 164, text: "The tooltip lists both plans for the chosen year." },
        ],
      },
      {
        kind: "steps",
        title: "From goal to monthly rate",
        steps: [
          { visual: "interesting-goal-inputs", text: "Set a target amount, start capital, duration and interest rate." },
          { visual: "interesting-goal-rate", text: "The app works out the monthly rate, shows it per week and suggests ways to save it." },
          { visual: "interesting-goal-chart", text: "The chart splits every year into deposits and interest." },
        ],
      },
    ],
  },
  {
    ...core,
    caseStudyId: "core",
    pages: [
      ...core.pages,
      {
        kind: "image",
        title: "Research on every screen",
        text: "I built the current site as a custom WordPress theme from the UX/UI designer’s design.",
        stage: {
          width: 1017,
          height: 540,
          items: [
            { visual: "core-explorer-mobile", device: "phone", x: 40, y: 0, width: 244, caption: "Mobile explorer" },
            { visual: "core-article", device: "tablet", x: 316, y: 0, width: 385, caption: "Publication on tablet" },
            { visual: "core-research-mobile", device: "phone", x: 733, y: 0, width: 244, caption: "Mobile research" },
          ],
        },
      },
    ],
  },
  sharedProject("steelwatch"),
  { ...gasOutlook, pages: gasOutlook.pages.slice(0, 1) },
  { ...hydrogen, caseStudyId: "hydrogen-science-coalition", pages: hydrogen.pages.slice(0, 1) },
];
