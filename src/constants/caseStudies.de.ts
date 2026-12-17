import {
  orryanaCode,
  orryanaSwatches,
  zcaTopicColours,
  type CaseStudyContent,
  type CaseStudySwatch,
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
    { label: "Launch", value: "Soft Launch Januar 2027, voller Launch Q1 2027" },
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
            "Orryana ist Finanz-Creatorin mit über 30.000 Followern, bekannt für ihre Videos über Aktien, Investieren und Finanzen. Mit orryana.com baut sie eine Marke für Finanzberatung auf. Ihre Website lief auf einem WordPress-Setup von der Stange: altmodisch, nicht individuell und langsam.",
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
            { value: "01/2027", label: "Soft Launch" },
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

const steelwatchGreysDe = [
  { name: "Text", token: "Fließtext · Überschriften", hex: "#3b4648" },
  { name: "Navigation", token: "Menü · Footer-Links", hex: "#666666" },
  { name: "Metadaten", token: "Tags · Trennlinien", hex: "#6e6f6e" },
  { name: "Füllung", token: "Icons · Team-Rahmen", hex: "#cccccc" },
] as const satisfies readonly CaseStudySwatch[];

const zeroCarbonAnalyticsRebrandDe = {
  title: "Zero Carbon Analytics (2025 Rebrand)",
  lead: "Vier Jahre nach dem Launch habe ich das Redesign der Forschungsplattform geleitet, die ich ursprünglich selbst gestaltet und gebaut hatte: die Website in Module zerlegt, eine neue Agentur gefunden, als die erste vor der Umsetzung ausstieg, und die Umsetzung bis zum Launch geleitet.",
  metaDescription:
    "Case Study: wie ich das Redesign von Zero Carbon Analytics geleitet habe, von der Modul-Analyse der alten Website über ein kleineres Modulset und einen 48-seitigen Styleguide bis zum neuen WordPress-Theme.",
  cover: {
    image: "zcar-cover",
    alt: "Neu gestaltete Startseite von Zero Carbon Analytics mit einem hervorgehobenen Artikel zur Instabilität fossiler Brennstoffe und Pressologos",
  },
  facts: [
    { label: "Kunde", value: "Zero Carbon Analytics, unabhängige Klima-Forschungsgruppe" },
    { label: "Rolle", value: "Projektleitung und Co-Creator, alleiniger Creator der ursprünglichen Website" },
    { label: "Team", value: "Erste Agentur für Logo, Farben und UI, danach Le Silk für die Umsetzung" },
    { label: "Relaunch", value: "Ende 2025" },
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
            "Die erste Website von Zero Carbon Analytics habe ich 2021 gestaltet und gebaut. 2024 umfasste sie über 200 Publikationen in sechs Forschungsthemen, und die Gruppe wollte eine neue Marke und eine neue Website.",
            "Ein Redesign ist der günstigste Moment, die Struktur aufzuräumen. Bevor ein neuer Screen entstand, haben wir uns angesehen, woraus die Website besteht.",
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
            "Ich habe das Projekt geleitet. Die erste Agentur hat Logo, Farben und UI neu gestaltet und sollte die Website auch bauen, stieg aber im Dezember 2024 vor der Umsetzung aus. Über mein Netzwerk habe ich Le Silk dazugeholt. Die Agentur hat die Umsetzung unter meiner Leitung übernommen, und ich habe bei der Technik mitgearbeitet. Weil ich das ursprüngliche Theme gebaut hatte, wusste ich, wo seine Komplexität steckte.",
          ],
        },
      ],
    },
    {
      id: "scope",
      title: "In Modulen planen",
      blocks: [
        { kind: "subheading", text: "Bestand erfassen" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Gemeinsam mit der ersten Agentur und dem ZCA-Team haben wir die Live-Website Seite für Seite erfasst und jede Seite in Module zerlegt. Jedes Modul bekam eine Markierung, wie aufwendig es ist, gemessen an Designdetails, QA, Backend und Entwicklung. Die Website nutzte über 14 verschiedene Module, 6 davon aufwendig.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "zcar-sitemap-live",
              alt: "Sitemap der Live-Website: jede Seite in farbige Module zerlegt, jeweils als weniger oder mehr komplex markiert, mit einer Legende von 14 Modultypen",
              caption: "Die Live-Website, nach Modulen und Aufwand erfasst",
            },
          ],
        },
        { kind: "subheading", text: "Die Struktur vereinfachen" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Der Vorschlag: Who we are und Team werden eine einzige About-Seite mit aufklappbarem Team-Raster, und die eigene Suchseite geht in der Ergebnisseite auf. Das spart einen Seitentyp und ein aufwendiges Modul.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "zcar-sitemap-simplified",
              alt: "Vereinfachte Sitemap: About ist eine einzige Seite mit Team-Raster und Dropdowns, die Suche führt direkt zur Ergebnisseite",
              caption: "Vorschlag für eine einfachere Struktur",
            },
          ],
        },
        { kind: "subheading", text: "Weniger, dafür größere Module" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Im Oktober 2024 ergaben die Anforderungen der Gruppe 19 Module, mindestens 6 davon aufwendig. Durch das Zusammenlegen verwandter Module wurden es 16: Intro und Text & Bild wurden ein Modul, CTA, Quick Links und Newsletter ein weiteres.",
            "Jedes Modul muss gestaltet, gebaut, getestet und der Redaktion erklärt werden. Jede Zusammenlegung spart Arbeit an allen vier Stellen.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "zcar-modules-list",
              alt: "Übersicht von 19 Modulen von Navbar bis Search Bar, jeweils als weniger oder mehr komplex markiert",
              caption: "19 Module aus den Anforderungen, Oktober 2024",
            },
            {
              image: "zcar-modules-merged",
              alt: "Dieselben Module, Intro mit Text & Image zusammengelegt sowie CTA, Quick Links und Newsletter zusammengelegt",
              caption: "Zwei Zusammenlegungen: 16 Module",
            },
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "zcar-sitemap-basic",
              alt: "Einfache Sitemap: Startseite mit hervorgehobenen Artikeln, Zitat- und Call-to-Action-Modulen, sechs Themenseiten mit Filter-Tags und Artikelkarten sowie Footer-Seiten",
              caption: "Die Struktur, auf der das neue Design aufbaut",
            },
          ],
        },
      ],
    },
    {
      id: "system",
      title: "Designsystem",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Die erste Agentur hat die Marke in einen 48-seitigen digitalen Styleguide übersetzt. Weil die Module vorher feststanden, konnte der Guide jedes Element als etwas Baubares beschreiben: Farben mit Kontrastregeln, eine Typo-Skala in DM Sans für Desktop und Mobil, Layout-Raster und UI-Elemente von Buttons und Tags bis zu Karten und Akkordeons.",
          ],
        },
        { kind: "subheading", text: "Farbe mit Kontrastregeln" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Die Palette kombiniert Navy und Waldgrün mit Lime als Akzent. Jede erlaubte Kombination erfüllt WCAG AA: 4,5:1 für normalen Text und 3:1 für großen Text. Kombinationen, die durchfallen, sind im Guide durchgestrichen.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "zcar-guide-palette",
              alt: "Styleguide-Seite mit der Farbpalette: Navy, Waldgrün, Blau, Schwarz, Lime und Off-White",
              caption: "Primärpalette",
            },
            {
              image: "zcar-guide-contrast",
              alt: "Styleguide-Seite mit Farbpaaren im Kontrasttest, durchgefallene Paare rot durchgestrichen",
              caption: "Kontrastprüfung",
            },
          ],
        },
        { kind: "subheading", text: "Typo, Raster und Komponenten" },
        {
          kind: "figures",
          layout: "grid",
          figures: [
            {
              image: "zcar-guide-type-scale",
              alt: "Typo-Skala für Desktop und Tablet mit Schriftgrößen und Zeilenhöhen für Überschriften und Fließtext",
              caption: "Typo-Skala, Desktop und Tablet",
            },
            {
              image: "zcar-guide-grid",
              alt: "Seite mit Spaltenrastern für Mobil mit 375 Pixeln und Tablet mit 768 Pixeln",
              caption: "Layout-Raster",
            },
            {
              image: "zcar-guide-buttons",
              alt: "Button-Stile: primär, sekundär und tertiär in drei Größen mit Icon und Zuständen",
              caption: "Buttons und Zustände",
            },
            {
              image: "zcar-guide-tags",
              alt: "Tags und Labels mit Abstandsmaßen und ein Themenfilter auf dunklem und hellem Hintergrund",
              caption: "Tags und Themenfilter",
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
            "Le Silk hat ein neues, individuelles WordPress-Theme gebaut. Die Redaktion setzt Seiten im Block-Editor aus den vereinbarten Modulen zusammen, mit Custom Fields (ACF) für strukturierte Inhalte. Die Modulliste wurde so zur Oberfläche der Redaktion.",
            "Meine Aufgabe war, Design und Entwicklung im Takt zu halten: die Entwicklung steuern und bei der technischen Umsetzung helfen, wo Inhalte aus dem alten Theme übernommen werden mussten.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "zcar-live-article",
              alt: "Live-Briefing zur Abholzung im Kongobecken mit lavendelfarbenem Header und einem Foto von Kakaofrüchten",
              caption: "Briefing-Seite",
            },
            {
              image: "zcar-live-cards",
              alt: "Autorenbox, Share-Icons und eine Reihe Weiterlesen mit drei Artikelkarten und grünen Buttons",
              caption: "Autorenbox, Teilen und verwandte Artikel",
            },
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
            { value: "19 → 16", label: "Module nach dem Zusammenlegen verwandter Module" },
            { value: "48", label: "Seiten digitaler Styleguide" },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: ["Die neue Website ist seit Ende 2025 unter zerocarbon-analytics.org online."],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

const steelwatchDe = {
  title: "SteelWatch",
  lead: "Marke, UI und eine baufertige Spezifikation für eine unabhängige Organisation, die die Klimawirkung der Stahlindustrie verfolgt, gestartet auf Englisch, Japanisch und Koreanisch.",
  metaDescription:
    "Case Study: wie ich SteelWatch vom Stahlträger-Logo zu einer dreisprachigen WordPress-Website gebracht habe, mit technischer Spezifikation, einem dokumentierten Launch und einem Handbuch zur Übergabe.",
  cover: {
    image: "steelwatch-cover",
    alt: "Startseite von SteelWatch mit einem hervorgehobenen Artikel zur Dekarbonisierung von Stahl 2025",
  },
  facts: [
    { label: "Kunde", value: "SteelWatch, unabhängige Organisation zur Stahlindustrie" },
    { label: "Rolle", value: "Marke und UI, technische Spezifikation, externe Entwicklung geführt" },
    { label: "Sprachen", value: "Englisch, Japanisch, Koreanisch" },
    { label: "Launch", value: "2023" },
    { label: "Stack", value: "WordPress, PHP, Custom Theme, WPML, JavaScript" },
  ],
  sections: [
    {
      id: "context",
      title: "Ausgangslage",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "SteelWatch analysiert den Weg der Stahlindustrie zur Dekarbonisierung, mit Berichten, Kommentaren und Unternehmensprofilen. Gebraucht wurden eine Marke und eine Website, die vom ersten Tag an in drei Sprachen veröffentlicht.",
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
            "Ich habe Marke und UI in Adobe XD gestaltet, die technische Spezifikation geschrieben und die externe Entwicklung des individuellen WordPress-Themes geführt. Nach dem Launch habe ich ein Handbuch geschrieben, damit das Team die Website selbst betreiben kann.",
          ],
        },
      ],
    },
    {
      id: "brand",
      title: "Marke",
      blocks: [
        { kind: "subheading", text: "Stahl und Zukunft" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Das Team wollte ein Zeichen, das Stahl zeigt und für künftige Effizienz steht. Die ersten Entwürfe zeichneten das W als eine Linie mit Niete, gefolgt von einem gestrichelten Pfeil nach oben.",
            "Danach wurde das W zu genieteten Stahlträgern. Ich habe sie überlappend ausprobiert, als drei einzelne Platten und ineinander gefaltet, mit Petrol-Verlauf oder orangefarbenem Akzent. Das Träger-W wurde zum Zeichen, und der Claim wechselte später von A Spotlight on the Future of Steel zu Driving climate urgency in steel.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "steelwatch-logo-versions",
              alt: "Sieben Versionen des SteelWatch-Logos: zwei Strichzeichnungen eines W mit Niete und Pfeil nach oben, dann Ws aus genieteten Stahlträgern, überlappend, als drei Platten mit einer in Petrol, gefaltet mit Petrol-Verläufen und mit orangefarbenem Akzent",
              caption: "Von Linie und Pfeil zu genieteten Trägern",
            },
          ],
        },
      ],
    },
    {
      id: "spec",
      title: "Eine Spezifikation zum Bauen",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Gebaut wurde nach der XD-Datei und meiner technischen Beschreibung. Sie deckte ab, was ein Mockup nicht zeigen kann: Verhalten, Felder für die Redaktion und Sonderfälle.",
          ],
        },
        { kind: "subheading", text: "Schrift und Farbe für drei Schriftsysteme" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Noto Sans deckt Englisch, Japanisch und Koreanisch in einer Familie ab, so klingt jede Sprache gleich. XD verfälscht gern Grautöne, deshalb habe ich jedes Grau über seine Rolle festgelegt, statt es dem Export zu überlassen.",
          ],
        },
        { kind: "palette", swatches: steelwatchGreysDe },
        { kind: "subheading", text: "Sechsecke aus einem SVG" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Die Sechsecke greifen die Nieten im Logo auf. Sie sind ein einziges SVG, per CSS-fill eingefärbt oder als Kontur. Rahmt ein Sechseck ein Foto, lädt die Redaktion ein beliebiges Bild hoch, und mix-blend-mode blendet es in den Rahmen ein, auf petrolfarbenem Standardhintergrund.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "steelwatch-live-company",
              alt: "Unternehmensprofil zu Nippon Steel mit einem Berichtscover im Sechseck-Rahmen neben der Zusammenfassung",
              caption: "Sechseck-Rahmen in einem Unternehmensprofil",
            },
            {
              image: "steelwatch-live-press",
              alt: "Pressemitteilung mit Tags, Überschrift, Datum und dem Foto eines Stahlwerks",
              caption: "Pressemitteilung mit Tags",
            },
          ],
        },
        { kind: "subheading", text: "Regeln für Inhalte" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Der neueste Beitrag wird Top Story, außer die Redaktion setzt einen älteren mit der Kategorie topstory fest, und es gibt immer nur eine. Listen zeigen 9 Beiträge, dann folgt die Paginierung. Jeder Beitrag hat eine Kategorie und höchstens vier Tags, eine Tag-Wolke zeigt die 20 meistgenutzten.",
            "Berichtscover sind A4, deshalb zentrieren die Vorschaubilder das Cover, statt es zu beschneiden. Jeder Artikel bietet sein PDF in allen drei Sprachen an, und mit der Sprache wechselt auch der Haupt-Download.",
            "Die Spezifikation nannte auch bekannte Lücken der Mockups: Mobil zeigt absichtlich weniger Beiträge, Hover-Effekte sind nur für Desktop gezeichnet, und Überschriften bekommen semantische Tags, auch wo das Design sie nicht kennzeichnet.",
          ],
        },
      ],
    },
    {
      id: "launch",
      title: "Launch in drei Sprachen",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Der Launch lief über ein gemeinsames Issue-Log: jedes Problem mit Schritten zum Nachstellen, Status und Lösung. Die meisten Probleme waren kein Code. Übersetzte Seiten waren noch Entwürfe, Oberflächentexte wie Read now und Showing 1–4 brauchten eigene Übersetzungen in WPML, eine japanische Kategorie hatte den falschen Slug, und Menülinks sprangen zurück ins Englische.",
            "Ein Layoutfehler kam aus den Inhalten: Text aus einem Übersetzungstool brachte eigenes HTML in den Editor und zerschoss die Abstände. Neu als reiner Text eingegeben, war er behoben. Eine Zeit lang verhinderte das Caching am CDN sogar, einen Fix zu testen.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "steelwatch-live-team-ja",
              alt: "Japanische Team-Profilseite mit Porträt, japanischer Biografie und japanischem Footer",
              caption: "Ein Team-Profil auf Japanisch",
            },
          ],
        },
      ],
    },
    {
      id: "handover",
      title: "Übergabe",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Damit das Team für Routinearbeit keine Entwicklung braucht, habe ich ein Handbuch geschrieben: wo Markenmaterial und Website liegen, wie sich jede Cache-Ebene leeren lässt und wann wer gebraucht wird. Eine neue Seite in einem bestehenden Layout braucht niemanden. Ein neues Layout braucht zuerst Design, dann Entwicklung.",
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
            { value: "3", label: "Sprachen ab Launch: Englisch, Japanisch, Koreanisch" },
            { value: "170+", label: "Berichte in einem durchsuchbaren Archiv" },
          ],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

const gasoutlookDe = {
  title: "Gas Outlook",
  lead: "Ein Sprachumschalter für Langform-Journalismus über globale Gasmärkte: eine Komponente für beliebig viele Sprachen, Rechts-nach-links-Schriften und kleine Bildschirme.",
  metaDescription:
    "Case Study: wie ich den Sprachumschalter von Gas Outlook gestaltet, als Prototyp gebaut und spezifiziert habe, von runden Buttons und Tooltips in der jeweiligen Sprache bis zu Dropdown, Rechts-nach-links-Support und Font-Fallbacks.",
  cover: {
    image: "gasoutlook-cover",
    alt: "Karte von Gas Outlook mit dem Schiffsverkehr im Blue Corridor des Golfs von Kalifornien",
  },
  facts: [
    { label: "Kunde", value: "Gas Outlook, redaktionelle Plattform zu globalen Gasmärkten" },
    { label: "Rolle", value: "UX/UI-Design, funktionierender Prototyp, Spezifikation und Betreuung der finalen Umsetzung" },
    { label: "Jahr", value: "Q3 2025" },
    { label: "Tool", value: "Adobe XD" },
    { label: "Stack", value: "WordPress, PHP, Custom Theme, JavaScript" },
  ],
  sections: [
    {
      id: "context",
      title: "Ausgangslage",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Gas Outlook veröffentlicht News, Analysen und Long Reads zu globalen Gasmärkten. Manche Artikel erscheinen in mehreren Sprachen, und es fehlte ein Umschalter, der zum bestehenden Design passt.",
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
            "Die ersten zwei Versionen der Website hatte ich gestaltet und geleitet, beim Redesign dann Grafikdesign und Entwicklung. Beim Umschalter habe ich das UI in Adobe XD gestaltet und danach den Prototyp selbst gebaut, eine funktionierende Beta-Version. Dazu habe ich die technische Spezifikation geschrieben. Die finale Version entstand extern unter meiner engen Betreuung.",
          ],
        },
      ],
    },
    {
      id: "component",
      title: "Eine Komponente, zwei Formen",
      blocks: [
        { kind: "subheading", text: "Runde Buttons" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Bis zu fünf Sprachen erscheinen als runde Buttons mit Kürzeln nach ISO 639-1, alphabetisch sortiert, gegenüber den Artikel-Tags. Der Umschalter taucht nur auf, wenn es eine Übersetzung gibt, und nutzt die vorhandenen Farben der Website.",
            "Die aktive Sprache ist dunkel gefüllt und lässt sich nicht abwählen. Wer wechseln will, wählt eine andere Sprache, so gibt es nie einen Zustand ohne ausgewählte Sprache.",
          ],
        },
        {
          kind: "figures",
          layout: "single",
          figures: [
            {
              image: "gasoutlook-toggle-circles",
              alt: "Long Read mit Walfoto, darunter fünf runde Sprach-Buttons, der ausgewählte in Rot, mit einem Tooltip auf Japanisch",
              caption: "Runde Buttons in einem Long Read, mit Tooltip in der jeweiligen Sprache",
            },
          ],
        },
        { kind: "subheading", text: "Sprachnamen im Original" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Kürzel sind kurz, aber nicht immer klar. Beim Hovern zeigt der Tooltip die Sprache deshalb in ihrem eigenen Namen und ihrer eigenen Schrift, samt Region: Português (Brasil), English (UK). Dafür musste der Build regionale Varianten kennen, etwa Englisch für die USA und Großbritannien oder Portugiesisch für Brasilien, Portugal und Angola.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "gasoutlook-script-ja",
              alt: "Überschrift und Zusammenfassung eines Artikels auf Japanisch, JP in der Button-Reihe ausgewählt",
              caption: "Japanisch",
            },
            {
              image: "gasoutlook-script-ru",
              alt: "Überschrift und Zusammenfassung eines Artikels auf Russisch, RU ausgewählt",
              caption: "Russisch",
            },
          ],
        },
        { kind: "subheading", text: "Ab sechs Sprachen ein Dropdown" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Bei mehr als fünf Sprachen oder auf Bildschirmen unter 1280px werden die Buttons zu einem Dropdown mit Sprach-Icon und Chevron. Es listet die Sprachnamen im Original statt Kürzeln, die Aufforderung Select language steht in der aktuellen Sprache, die aktive Sprache ist hervorgehoben, und lange Listen scrollen.",
          ],
        },
        {
          kind: "figures",
          layout: "row",
          figures: [
            {
              image: "gasoutlook-toggle-dropdown",
              alt: "Geöffnetes Dropdown mit Sprachnamen im Original, von Arabisch bis Russisch",
              caption: "Dropdown mit Sprachnamen im Original",
            },
            {
              image: "gasoutlook-toggle-scroll",
              alt: "Geöffnetes Dropdown mit langer Sprachliste und Scrollbalken",
              caption: "Lange Listen scrollen",
            },
          ],
        },
        {
          kind: "figures",
          layout: "phones",
          figures: [
            {
              image: "gasoutlook-mobile-de",
              alt: "Mobiler Artikel auf Deutsch mit geöffnetem Dropdown, der Aufforderung Sprache auswählen und Deutsch hervorgehoben",
              caption: "Mobil, auf Deutsch",
            },
          ],
        },
      ],
    },
    {
      id: "scripts",
      title: "Jede Schrift",
      blocks: [
        {
          kind: "paragraphs",
          paragraphs: [
            "Rechts-nach-links-Sprachen wie Arabisch und Farsi kehren die Ausrichtung von Titel, Teaser, Fließtext, Autorenzeile, Datum und Bildunterschriften um. Der XD-Entwurf zeigte Screens in lateinischer, arabischer, kyrillischer und japanischer Schrift.",
            "Die Schriften der Website deckten Lateinisch und Arabisch ab. Für alles andere verlangte die Spezifikation einen serifenlosen Fallback, damit keine Sprache als leere Kästchen endet.",
          ],
        },
        { kind: "subheading", text: "Wo Entwurf und Website abweichen" },
        {
          kind: "paragraphs",
          paragraphs: [
            "Die Schriftgrößen in XD entsprachen nicht der Live-Website, deshalb legte die Spezifikation sie fest: 14px (0,875rem) für die Buttons, wie bei den Tags, und 11 oder 12px (0,6875 oder 0,75rem) für den Tooltip.",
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
            { value: "5", label: "Sprachen als Buttons, danach übernimmt das Dropdown" },
            { value: "1280px", label: "darunter immer das Dropdown" },
          ],
        },
        {
          kind: "paragraphs",
          paragraphs: [
            "Der Umschalter ist auf gasoutlook.com live, gebaut wie spezifiziert. Die meisten Artikel haben weniger Sprachen als der Entwurf, aber die Komponente kommt mit jeder Anzahl zurecht.",
          ],
        },
      ],
    },
  ],
} as const satisfies CaseStudyContent;

export const caseStudiesDe = {
  "zero-carbon-analytics": zeroCarbonAnalyticsDe,
  orryana: orryanaDe,
  "zero-carbon-analytics-rebrand": zeroCarbonAnalyticsRebrandDe,
  steelwatch: steelwatchDe,
  gasoutlook: gasoutlookDe,
} as const satisfies Record<CaseStudyId, CaseStudyContent>;
