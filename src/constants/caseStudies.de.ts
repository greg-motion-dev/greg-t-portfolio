import {
  orryanaCode,
  orryanaSwatches,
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
  lead: "Marke, UI und ein individuelles WordPress-Theme für eine unabhängige Klima-Forschungsgruppe: von verstreuten E-Mails zu einer Forschungsplattform mit über 200 Publikationen.",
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
              value: "200+",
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

const orryanaDe = {
  title: "Orryana",
  lead: "Marke, UI und ein Next.js-Frontend für eine Finanz-Creatorin mit über 30.000 Followern: Rechner, ein Broker-Vergleich und Finanzratgeber statt einer WordPress-Seite von der Stange.",
  metaDescription:
    "Case Study: wie ich Orryana von Logo-Konzepten zu einem typisierten Next.js-Frontend gebracht habe, mit Design-Tokens, teilbaren Rechnern und einem Broker-Vergleich, der keine ungeprüften Zahlen zeigen kann.",
  cover: {
    image: "orryana-cover",
    alt: "Hero der Orryana-Startseite in Next.js, mit einem KI-generierten Porträt von Orryana und drei Rechner-Shortcuts",
  },
  facts: [
    { label: "Kundin", value: "Orryana, Finanz-Creatorin mit über 30.000 Followern" },
    { label: "Rolle", value: "Marke, UI-Design und Frontend-Entwicklung" },
    { label: "Seit", value: "März 2026" },
    { label: "Launch", value: "Soft Launch Dezember 2026, voller Launch Q1 2027" },
    {
      label: "Stack",
      value: "Next.js, React, TypeScript, Tailwind CSS v4, Motion, GSAP, Recharts",
    },
  ],
  sections: [
    {
      id: "context",
      title: "Ausgangslage",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Orryana ist Finanz-Creatorin mit über 30.000 Followern. Ihre Website lief auf einem WordPress-Setup von der Stange: altmodisch, nicht individuell und langsam.",
            "Die neue Plattform ersetzt es durch ein eigenes Next.js-Frontend, gebaut um interaktive Tools: Rechner, einen Broker-Vergleich und Finanzratgeber.",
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
            "Ich gestalte und entwickle sie komplett: die Marke, das UI in Figma und das gesamte Frontend, von den Design-Tokens bis zur Rechenlogik.",
          ],
        },
      ],
    },
    {
      id: "brand",
      title: "Von der Marke zu Tokens",
      blocks: [
        { kind: "subheading", text: "Ein Buchstabe gewinnt" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Ich habe Orryana mehrere Logo-Konzepte gezeigt. Zwei davon, The Yield Archer und The Net-Worth Navigator, machten aus einem Buchstaben einen steigenden Pfeil, jeweils mit eigenem Claim und Startseiten-Mockup. Ein weiteres setzte eine Wachstumskurve in das O. Die Porträts in allen Mockups sind KI-generierte Bilder von Orryana.",
            "Sie hat sich für das O entschieden: Ein Zeichen aus ihrem Anfangsbuchstaben war ihr lieber als die Pfeile. Damit war auch das UI entschieden, denn sie tendierte zu der Designrichtung, die dieses Logo trug.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "orryana-concept-archer",
              alt: "Wortmarke Konzept 1: Das Y von ORRYANA wird zu einem smaragdgrünen Pfeil, mit dem Claim Fokus. Mindset. Premium.",
              caption: "Konzept 1 · The Yield Archer",
            },
            {
              image: "orryana-concept-navigator",
              alt: "Wortmarke Konzept 2: Das N von ORRYANA wird zu einem petrolfarbenen Pfeil, der nach oben schwingt, mit dem Claim Struktur. Präzision. Führung.",
              caption: "Konzept 2 · The Net-Worth Navigator",
            },
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "orryana-concept-archer-hero",
              alt: "Startseiten-Mockup zu Konzept 1 in Maulbeere und Smaragd, mit einem KI-generierten Porträt von Orryana und drei Tool-Karten",
              caption: "Startseiten-Mockup Konzept 1",
            },
            {
              image: "orryana-concept-navigator-hero",
              alt: "Startseiten-Mockup zu Konzept 2 in Petrol und Bernstein, mit einem KI-generierten Porträt von Orryana im Kreis und drei Tool-Karten",
              caption: "Startseiten-Mockup Konzept 2",
            },
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "orryana-logo-final",
              alt: "Finales Logo: ORRYANA in Petrol, mit einer Wachstumskurve in Koralle und Petrol im O",
              caption: "Das gewählte Zeichen: eine Wachstumskurve im O",
              surface: "paper",
            },
          ],
        },
        { kind: "subheading", text: "Farben als Tokens" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Die finale Palette ist ein tiefes Cyan mit einer helleren und einer dunkleren Stufe, dazu Koralle und Zitronengelb als Akzente. Ich habe sie aus den Figma-Styles in Theme-Tokens für Tailwind v4 übersetzt, sodass jede Komponente ihre Farbe aus einer Quelle bezieht.",
          ],
        },
        { kind: "palette", swatches: orryanaSwatches },
      ],
    },
    {
      id: "figma-to-code",
      title: "Von Figma zu Code",
      blocks: [
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "orryana-figma-hero",
              alt: "Hero der Startseite in Figma: Headline, zwei Buttons und ein KI-generiertes Porträt von Orryana im Kreis mit drei Tool-Karten",
              caption: "Figma",
            },
            {
              image: "orryana-cover",
              alt: "Derselbe Hero in Next.js gebaut, mit der Wachstumskurve als zartem Hintergrund",
              caption: "Gebaut in Next.js",
            },
          ],
        },
        { kind: "subheading", text: "Die Kurve verlässt das Logo" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Die Wachstumskurve aus dem O kehrt als Hintergrund des Heros zurück. Sie ist ein einziger SVG-Pfad mit Verlaufsfüllung und einer Haarlinie, die bei jeder Bildschirmgröße gleich stark bleibt. Die Ebene ist rein dekorativ, Screenreader überspringen sie.",
          ],
        },
        { kind: "code", excerpt: orryanaCode.growthCurve },
        { kind: "subheading", text: "Motion, die leicht bleibt" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Animationen laufen mit Motion, dessen DOM-Features erst bei Bedarf geladen werden. So bleibt der Animationscode aus dem ersten Laden heraus. Für Abschnitte, die auf das Scrollen reagieren, kommt GSAP dazu.",
          ],
        },
      ],
    },
    {
      id: "calculators",
      title: "Rechner",
      blocks: [
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "orryana-figma-calculator",
              alt: "Zinseszinsrechner in Figma: Schieberegler für Startkapital, Sparrate, Laufzeit und Zins, drei Ergebniskarten und ein Wachstumsdiagramm",
              caption: "Zinseszinsrechner, Figma",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "Die Rechner sind das Herz der Plattform: Zinseszins und Sparplan, mit Live-Diagrammen. Die Finanzmathematik steckt in reinen TypeScript-Funktionen. Die Komponenten kümmern sich nur um Eingabe und Darstellung, und die Logik lässt sich für sich testen.",
            "Die URL hält den Zustand. Jeder Wert wird aus dem Query-String gelesen, gerundet und auf seinen erlaubten Bereich begrenzt, sodass ein geteilter Link immer eine gültige Berechnung öffnet. Artikel nutzen denselben Helfer: Jede Spar-Challenge verlinkt direkt auf einen Rechner mit ihren Zahlen.",
          ],
        },
        { kind: "code", excerpt: orryanaCode.calculatorUrl },
        {
          kind: "paragraphs",
          paragraphs: [
            "Die Diagramm-Bibliothek liegt in einem eigenen Bundle und lädt im Browser, bis dahin steht ein Platzhalter. Screenreader bekommen statt des Diagramms eine geschriebene Zusammenfassung, und die eigenen Schieberegler behalten sichtbare Fokuszustände und verzichten bei reduzierter Bewegung auf Übergänge.",
          ],
        },
      ],
    },
    {
      id: "data",
      title: "Ehrliche Daten",
      blocks: [
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "orryana-figma-broker-table",
              alt: "Broker-Vergleich in Figma: Filter und eine Tabelle mit sechs Brokern, Bewertungen und Gebühren",
              caption: "Broker-Vergleich, Figma",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "Ich habe den Broker-Vergleich gebaut, während Orryana die Gebührendaten noch bestätigte. Statt Platzhalterzahlen, die echt aussehen, ist jeder Wert als geprüft oder ausstehend typisiert.",
          ],
        },
        { kind: "code", excerpt: orryanaCode.brokerData },
        {
          kind: "paragraphs",
          paragraphs: [
            "Abgeleitete Werte folgen derselben Regel: Die jährlichen Kosten eines Einsteiger-Sparplans werden nur berechnet, wenn beide Gebühren dahinter geprüft sind. Ein ausstehender Wert erscheint als Hinweis, nie als geschätzte Zahl.",
          ],
        },
      ],
    },
    {
      id: "content",
      title: "Content-Modell",
      blocks: [
        {
          kind: "figures",
          layout: "grid",
          figures: [
            {
              image: "orryana-figma-article-callouts",
              alt: "Artikelabschnitt in Figma mit einem Statistik-Kasten und einer Sparkarte: 5 Euro pro Woche ergeben 260 Euro im Jahr",
              caption: "Statistik-Kasten und Sparkarte",
            },
            {
              image: "orryana-figma-article-challenges",
              alt: "Zwei Spar-Challenge-Karten in Figma, jede mit einem Button, der den Sparplan öffnet",
              caption: "Challenge-Karten mit Rechner-Links",
            },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "Artikel sind mehr als Text: Statistik-Kästen, Sparkarten, Challenge-Karten und Rechner-Teaser stehen mitten im Fließtext. Ich habe jeden davon als typisierten Portable-Text-Block mit eigener React-Komponente modelliert. Artikel liefern außerdem strukturierte Daten für Article und FAQPage aus.",
            "Portable Text ist das Format, in dem Sanity Rich Text speichert, und Sanity ist als CMS geplant. Beim Umzug der Artikel wird also nur die Datenquelle getauscht, nicht die Komponenten neu geschrieben.",
          ],
        },
      ],
    },
    {
      id: "privacy",
      title: "Datenschutz",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Externe Inhalte warten auf Einwilligung. TikTok-Videos liegen hinter einer Sperre, die erklärt, welche Daten beim Laden an TikTok gehen. Google Analytics lädt erst nach einer Zustimmung zu Statistiken, mit abgeschalteten Werbefunktionen, und ein Widerruf schaltet es ab und entfernt seine Cookies.",
            "Das Cookie-Banner gewichtet Zustimmen und Ablehnen gleich, und in einem Einstellungsdialog lässt sich jede Kategorie später ändern.",
          ],
        },
      ],
    },
    {
      id: "status",
      title: "Stand",
      blocks: [
        {
          kind: "stats",
          stats: [
            { value: "12/2026", label: "Soft Launch" },
            { value: "Q1 2027", label: "Voller Launch auf orryana.com" },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: ["Eine Live-Vorschau ist bereits online."],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

export const caseStudiesDe = {
  "zero-carbon-analytics": zeroCarbonAnalyticsDe,
  orryana: orryanaDe,
} as const satisfies Record<CaseStudyId, CaseStudyContent>;
