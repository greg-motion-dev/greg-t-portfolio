import type { LanguageProficiency, SkillName, languages, timeline } from "./cv";

type TimelineData = (typeof timeline)[number];

type TimelineTextOf<Item> = Item extends { readonly highlights: infer Highlights }
  ? {
      readonly highlights: { readonly [Index in keyof Highlights]: string };
      readonly organisation?: string;
    } & (Item extends { readonly keyResults: infer Results }
      ? { readonly keyResults: { readonly [Index in keyof Results]: string } }
      : object)
  : { readonly subtitle: string };

export type TimelineTranslation = {
  readonly [Item in TimelineData as Item["id"]]: TimelineTextOf<Item>;
};

export type LanguageName = (typeof languages)[number]["name"];

export const timelineDe = {
  "spiced-academy": {
    highlights: [
      "16-wöchiges Vollzeit-Remote-Programm: 720 Stunden (960 Unterrichtseinheiten) Programmierpraxis mit JavaScript, React, Next.js, Node.js, REST-APIs & Unit-Tests.",
      "Projekte im Pair Programming & in agilen Teams umgesetzt, inklusive KI-gestützter Entwicklung mit Claude Code.",
      "GSAP & Motion parallel zum Programm in eigenen Kursen & Projekten vertieft.",
    ],
  },
  "sanity-certified-content-operator": {
    subtitle: "Sanity",
  },
  orryana: {
    highlights: [
      "Gestalte & baue die Headless-Plattform einer Finanzmarke mit über 30.000 Followern in Next.js & TypeScript, als Ersatz für WordPress.",
      "Finanzformeln in interaktive Recharts-Rechner übersetzt, mit der Rechenlogik getrennt vom UI.",
      "KI-geschriebener Code gilt erst nach 5 Prüfungen als fertig: tsc, Lint, Build, Responsive Layout & Reduced Motion.",
    ],
    organisation: "Orryana (orryana.de)",
  },
  "meliore-foundation": {
    highlights: [
      "Suche, Filter & Datentabellen für den Tracker der Hydrogen Science Coalition gestaltet, der heute 192 Projekte umfasst.",
      "Den Rebrand von Zero Carbon Analytics nach dem Ausstieg einer Agentur bis zum Launch geleitet & 19 geplante Module auf 16 reduziert.",
      "Über 25 Klima- & Energie-Websites für Zielgruppen in über 8 Ländern geleitet (2020–2025, beide Stiftungen), rund 10 komplett selbst gestaltet & gebaut.",
      "Beim Redesign von Gas Outlook Grafikdesign & Entwicklung geleitet, danach Sprachumschalter mit Rechts-nach-links-Support & Infografiken gestaltet & als Prototyp gebaut.",
      "Über 20 technische Übergabe-Specs für externe Entwicklungsteams & Agenturen geschrieben: Typografie in rem, Font-Fallbacks für RTL, Kyrillisch & CJK, Komponentenzustände & Abweichungen zwischen Prototyp & Live-Site.",
    ],
    keyResults: ["192 Projekte", "Über 25 Klima- & Energie-Websites"],
  },
  "european-climate-foundation": {
    highlights: [
      "Die ursprüngliche Website von Zero Carbon Analytics allein gestaltet & gebaut. Platz 1 bei Backlinks & Shares unter ECF-unterstützten Digitalprogrammen.",
      "Dem Forschungsteam über 200 Publikationen ohne Code ermöglicht, mit themenbasierten Templates & strukturierter Bearbeitung (2021–2025).",
      "SteelWatch in 3 Sprachen gelauncht: Marke & UI gestaltet, die technische Spezifikation geschrieben & den externen Entwickler geführt.",
      "Die ersten zwei Versionen von Gas Outlook, einem journalistischen Portal zu globalen Gasmärkten, gestaltet & geleitet.",
      "Zwei Jahre lang Grafikdesign-Teams der European Climate Foundation, der Meliore Foundation & von Partnerorganisationen in HTML, CSS & JavaScript-Grundlagen geschult, für eine bessere Zusammenarbeit mit Entwicklungsteams.",
    ],
    keyResults: ["Platz 1 bei Backlinks & Shares"],
  },
  skyscanner: {
    highlights: [
      "Produktaktivierungen in 45 Artikeln bei nahezu gleichem Traffic um 81 % gesteigert, durch ein Redesign mit interaktiven Buttons, Tabellen & Highlight-Boxen.",
      "Deutschsprachigen Blog bei Nutzeraktivierungen auf Platz 2 von 30+ Märkten gebracht.",
      "Die Entwicklung von Reiseblog-Seiten für 5 Länder verantwortet & über 10 Freelancer geführt.",
      "Reisetrends mit SQL-gestützter Datenanalyse aufgedeckt & die Erkenntnisse in gezielte visuelle Kommunikation & Tests von UI-Komponenten übertragen.",
    ],
    keyResults: ["81 %"],
  },
  bigpoint: {
    highlights: [
      "Prototypen für In-Game-Oberflächen gestaltet & die meistgesehenen Teaser der Bigpoint-Kampagnen 2015 produziert.",
      "150 Freiwillige in 22 Sprachteams koordiniert.",
      "3D-basierte Social Ads für Facebook, Twitch & weitere Kanäle produziert, damals neu im Unternehmen: vorhandene Monster- & Item-Modelle des Spiels gerendert, an jede Szene angepasst & in After Effects animiert.",
    ],
    keyResults: ["meistgesehenen Teaser"],
  },
} as const satisfies TimelineTranslation;

export const languageNamesDe = {
  German: "Deutsch",
  Greek: "Griechisch",
  English: "Englisch",
  Dutch: "Niederländisch",
  Spanish: "Spanisch",
  Portuguese: "Portugiesisch",
} as const satisfies Record<LanguageName, string>;

export const proficiencyLabelsDe = {
  native: "Muttersprache",
  "near-native": "muttersprachennah",
  intermediate: "gute Kenntnisse",
} as const satisfies Record<LanguageProficiency, string>;

export const skillNamesDe = {
  "Motion (formerly Framer Motion)": "Motion (Framer Motion)",
} as const satisfies Partial<Record<SkillName, string>>;
