import {
  zcaTopicColours,
  type CaseStudyContent,
  type CaseStudyId,
  type CaseStudyUiContent,
} from "./caseStudies";

export const caseStudyUiDe = {
  eyebrow: "Case Study",
  backLabel: "Alle Projekte",
  readLabel: "Case Study lesen",
  factsLabel: "Projektdaten",
} as const satisfies CaseStudyUiContent;

const zeroCarbonAnalyticsDe = {
  title: "Zero Carbon Analytics",
  lead: "Marke, UI und ein individuelles WordPress-Theme für eine unabhängige Klima-Forschungsgruppe: von verstreuten E-Mails zu einer Forschungsplattform mit über 170 Publikationen.",
  metaDescription:
    "Case Study: wie ich Zero Carbon Analytics gestaltet und gebaut habe, von Wireframes und einem neu gezeichneten Logo bis zu einem Farbsystem für jedes Forschungsthema.",
  cover: {
    image: "zca-cover",
    alt: "Startseite von Zero Carbon Analytics mit einem hervorgehobenen Briefing und aktueller Forschung",
  },
  facts: [
    { label: "Kunde", value: "Zero Carbon Analytics, unabhängige Klima-Forschungsgruppe" },
    { label: "Rolle", value: "Einziger Designer und Entwickler" },
    { label: "Team", value: "Projektleitung, Copywriting, Forscher als Redaktion" },
    { label: "Online", value: "2021–2025" },
    { label: "Stack", value: "WordPress, PHP, ACF, Gutenberg, JavaScript" },
  ],
  sections: [
    {
      id: "context",
      title: "Ausgangslage",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Zero Carbon Analytics ist eine unabhängige Gruppe von Klimaforschern, unterstützt unter anderem von der European Climate Foundation. Vor 2021 hatte ihre Arbeit kein eigenes Zuhause: Sie ging per E-Mail und über verstreute Kanäle hinaus.",
            "Die Website sollte das ändern: den Forschern einen geordneten Auftritt geben und ihren Ideen mehr Reichweite verschaffen.",
          ],
        },
      ],
    },
    {
      id: "role",
      title: "Meine Rolle",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Ich war der einzige Designer und der einzige Entwickler: Marke, UI und das individuelle WordPress-Theme. Ich habe mit einem Projektleiter, selbst einer der Forscher, und einer Copywriterin zusammengearbeitet. Die Forscher veröffentlichen ihre Arbeit selbst.",
          ],
        },
      ],
    },
    {
      id: "design",
      title: "Designentscheidungen",
      blocks: [
        { kind: "subheading", text: "Erst die Wireframes" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Ich habe in Adobe XD mit 26 Wireframes begonnen, 13 Desktop-Seiten und 13 mobilen Ansichten, unter dem internen Projektnamen Research Unit. Das Logo war noch ein grauer Platzhalter.",
          ],
        },
        {
          kind: "figures",
          layout: "phones",
          figures: [
            {
              image: "zca-wireframe-mobile",
              alt: "Mobiles Wireframe einer Themenseite mit grauem Logo-Platzhalter und petrolfarbenem Header",
              caption: "Wireframe in Adobe XD, 2021",
            },
            {
              image: "zca-final-mobile",
              alt: "Live-Themenseite Food, Nature & Land auf dem Smartphone mit grünem Header und dem Logo von Zero Carbon Analytics",
              caption: "Die fertige Themenseite auf dem Smartphone",
            },
          ],
        },
        { kind: "subheading", text: "Ein Logo, neu gezeichnet" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Das erste Zeichen war ein Z mit zwei Schaltkreis-Knoten in einem Sechseck. Die Wortmarke habe ich in sechs Schriftvarianten getestet; die finale ist Ubuntu in normaler Groß- und Kleinschreibung.",
            "Nach Russlands Angriff auf die Ukraine hat das Team entschieden, das Z wegen seiner neuen Verbindung zum Krieg aufzugeben. Ich habe das Zeichen um ein C in einem doppelten Sechseck neu gezeichnet und die Wortmarke behalten, so änderte sich die Marke, ohne bei null anzufangen.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "zca-logo-z",
              alt: "Erstes Logo: ein Z mit zwei Schaltkreis-Knoten in einem Sechseck, daneben die Wortmarke",
              caption: "Das erste Zeichen",
              surface: "paper",
            },
            {
              image: "zca-logo-c",
              alt: "Finales Logo: ein C in einem doppelten Sechseck, daneben die Wortmarke",
              caption: "Das finale Zeichen",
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
              alt: "Sechs Versionen des Z-Logos mit der Wortmarke in Ubuntu und Quicksand, klein, groß und gemischt geschrieben",
              caption: "Sechs Schriftvarianten für die Wortmarke",
            },
          ],
        },
        { kind: "subheading", text: "Eine Farbe pro Thema" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Leser sollten die Forschungsfelder auf einen Blick unterscheiden können. Jedes Thema bekam seine eigene Farbe, auf Basis von Studien dazu, welche Farben Menschen mit welchem Feld verbinden: Grün für gesunde, ökologisch erzeugte Lebensmittel, Rosé für Empathie und Sanftheit bei Klimagerechtigkeit und Blau, die klassische Business-Farbe, für Finanzen.",
            "Jede Farbe zieht sich durch eine Logo-Variante und ein schwarz-weißes Objekt-Banner, das auf der Themenfarbe steht.",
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
              alt: "Themenseite Net Zero mit petrolfarbenem Header und einem Raster aus Briefings",
              caption: "Net Zero",
            },
            {
              image: "zca-topic-energy",
              alt: "Themenseite Energy & Transport mit lavendelfarbenem Header und einem Raster aus Briefings",
              caption: "Energy & Transport",
            },
            {
              image: "zca-topic-food",
              alt: "Themenseite Food, Nature & Land mit grünem Header und einem Raster aus Briefings",
              caption: "Food, Nature & Land",
            },
            {
              image: "zca-topic-justice",
              alt: "Themenseite Climate Justice mit roséfarbenem Header und einem Raster aus Briefings",
              caption: "Climate Justice",
            },
          ],
        },
      ],
    },
    {
      id: "build",
      title: "Umsetzung",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Ein individuelles WordPress-Theme mit einem eigenen Inhaltstyp pro Thema. Wenn die Forscher ein Briefing oder einen Erklärtext veröffentlichen, ordnen sie ihn seinem Thema zu, und das Theme übernimmt Farbe, Logo-Variante und Banner dieses Themas auf der Themenseite, in den Listen und im Artikel selbst.",
            "Eigene Felder (ACF) und der Block-Editor (Gutenberg) geben ihnen strukturierte Layouts, ohne dass sie Code anfassen müssen.",
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "Ergebnis",
      blocks: [
        {
          kind: "stats",
          stats: [
            {
              value: "170+",
              label: "Publikationen zwischen dem Launch 2021 und dem Rebrand Ende 2025",
            },
            {
              value: "Nr. 1",
              label:
                "bei Backlinks und Shares unter allen von der ECF unterstützten digitalen Programmen",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "Ende 2025 bekam die Website ein komplettes Redesign, und auch dieses Projekt habe ich geleitet.",
          ],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

export const caseStudiesDe = {
  "zero-carbon-analytics": zeroCarbonAnalyticsDe,
} as const satisfies Record<CaseStudyId, CaseStudyContent>;
