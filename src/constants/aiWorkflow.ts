import type { CaseStudySection } from "./caseStudies";
import type { NavLink } from "./navigation";
import type { RoleProfileId } from "./profiles";

export type AiWorkflowLinkId = RoleProfileId | "home";

export interface AiWorkflowContent {
  readonly path: string;
  readonly title: string;
  readonly lead: string;
  readonly closing: string;
  readonly linkLabel: string;
  readonly linkTexts: Readonly<Record<AiWorkflowLinkId, string>>;
  readonly sections: readonly CaseStudySection[];
  readonly profilesTitle: string;
  readonly profileLinks: readonly NavLink[];
}

export const aiWorkflowContent: AiWorkflowContent = {
  path: "/ai-workflow",
  title: "Building my portfolio with coding agents: what worked, what broke",
  lead: "One designer, four profiles, one agent in the loop.",
  closing: "The agent made me faster. It did not make the decisions. That part is still the job.",
  linkLabel: "AI workflow",
  linkTexts: {
    home: "How I build and run a production site with coding agents.",
    "product-design": "How I use AI in my design process without giving up judgement.",
    energy: "Building data-heavy interfaces with an agent in the loop.",
  },
  sections: [
    {
      id: "what-i-built",
      title: "What I built and why",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "This site is a hiring portfolio. It has four profiles, because each role needs different proof: design engineering, motion, product design and energy. Each has its own CV and its own selection of work.",
            "I keep the brand constraint by hand: three accent colours, teal, yellow and pink, with the Saturn favicon recoloured per profile. The agent does not get to invent a fourth.",
          ],
        },
      ],
    },
    {
      id: "how-i-brief",
      title: "How I brief the agent",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Each task starts with a written brief: constraints, non-goals and acceptance checks. It names the profile it is for, so four profiles don’t blur back into one.",
          ],
        },
        {
          kind: "points",
          points: [
            { label: "Plan first", text: "I approve a plan before any code is written." },
            { label: "Five checks", text: "Types, lint, build, responsive layout and reduced motion must all pass." },
            { label: "Git stays with me", text: "Only I commit and push." },
            {
              label: "Small steps",
              text: "I review a preview before anything merges. The role-profile work ran through PRs #62 to #67 in December 2026.",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "The agent writes code. I own positioning, copy accuracy, and what is true about my experience.",
          ],
        },
      ],
    },
    {
      id: "where-it-failed",
      title: "Where it failed",
      blocks: [
        {
          kind: "points",
          points: [
            { label: "Order", text: "Older WordPress projects came before my current work." },
            {
              label: "Counting",
              text: "The project filters added up to more than the total, and nothing explained that projects can belong to several disciplines. Gallery labels announced the wrong position.",
            },
            {
              label: "Missing context",
              text: "A client list named organisations without saying what I did for them. A long stack list implied equal depth in everything.",
            },
            {
              label: "Performance",
              text: "The motion page filled up with self-hosted videos that play on scroll. My rules asked for compressed media, but no brief set a limit for the whole page.",
            },
            {
              label: "Taste",
              text: "On a client project, I asked for a preview of what the AI considers good UI. The result was completely homogeneous. What helped was that I had created the brand first, so I could give the agent guidelines to build inside. Left alone, it averages. The designer has to supply what makes the work distinct, in writing, before generation starts.",
            },
            {
              label: "Scope",
              text: "On the same project, I asked for a starting page for beginners and got a calculator far too complicated for them. The agent aimed for completeness, not for the audience’s level.",
            },
          ],
        },
      ],
    },
    {
      id: "what-i-changed",
      title: "What I changed in response",
      blocks: [
        {
          kind: "points",
          points: [
            {
              label: "Audit first",
              text: "A read-only review of the whole site, then one brief to fix the mistakes in order.",
            },
            {
              label: "Accuracy rules in every brief",
              text: "Never invent clients, projects or metrics.",
            },
            {
              label: "Brand before generation",
              text: "Guidelines exist before the agent builds any UI.",
            },
            {
              label: "Audience as a constraint",
              text: "“For beginners” now comes with a list of what to leave out.",
            },
          ],
        },
      ],
    },
    {
      id: "what-i-would-do-differently",
      title: "What I would do differently now",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "I would add page weight and content accuracy to the definition of done from day one. The five checks prove that the code works, not that the page is light or the text is true.",
            "I would also treat agent output like a junior’s pull request from the start: fast, tireless, and wrong in ways that look right.",
          ],
        },
      ],
    },
  ],
  profilesTitle: "The four profiles",
  profileLinks: [
    { name: "Design Engineer", link: "/" },
    { name: "Product design", link: "/product-design" },
    { name: "Motion", link: "/motion" },
    { name: "Energy", link: "/energy" },
  ],
};
