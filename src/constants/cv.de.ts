import type { LanguageProficiency, SkillName, languages, timeline } from "./cv";

type TimelineData = (typeof timeline)[number];

type TimelineTextOf<Item> = Item extends { readonly highlights: infer Highlights }
  ? { readonly highlights: { readonly [Index in keyof Highlights]: string } }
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
      "Headless-React-Plattform für Orryana (Finanz-Creator, 30.000+ Follower) als Nachfolger der WordPress-Website gestaltet & entwickelt.",
      "Frontend mit Next.js, TypeScript & Tailwind CSS umgesetzt, von Finanzratgebern bis zu Rechnern.",
      "Motion mit GSAP; der Launch läuft.",
    ],
  },
  "meliore-foundation": {
    highlights: [
      "Design & Webentwicklung von über 25 Klima- & Energie-Websites von 2020 bis 2025 geleitet, für Zielgruppen in über 8 Ländern, von Japan & Korea bis Südafrika & Kolumbien.",
      "Rund 10 davon selbst von Anfang bis Ende gestaltet & gebaut, von Marke & UI über ein individuelles WordPress-Theme bis zum Launch.",
      "Gas Outlook, ein journalistisches Portal zu globalen Gasmärkten, vom ersten Build bis zum Launch geleitet, danach Sprachumschalter & interaktive Elemente gestaltet.",
      "Abläufe zwischen visuellem Design & Entwicklung geleitet & Richtlinien für das Design System sowie die Übergabe von Komponenten etabliert.",
    ],
  },
  "european-climate-foundation": {
    highlights: [
      "SteelWatch 2023 vom Konzept bis zum Launch gestaltet & den externen Entwickler geführt: eine dreisprachige Plattform (Englisch, Japanisch, Koreanisch) mit einem durchsuchbaren Archiv von über 170 Berichten.",
      "SteelWatch um interaktive Datentools ergänzt, einen Emissionsrechner & einen Tracker zur Transformation von Unternehmen, die die Reichweite der Forschung erhöhen.",
      "Marke & UI von Zero Carbon Analytics von Grund auf gestaltet & das individuelle WordPress-Theme gebaut, als Plattform für Klimaforschung.",
      "Digitale Identität, Web-Layouts & interaktive Motion-Assets verantwortet, mit Adobe Creative Suite (Photoshop, Illustrator, After Effects) & Webtechnologien.",
    ],
  },
  skyscanner: {
    highlights: [
      "WordPress-Blogs für Deutschland, Österreich, die Schweiz, Griechenland & Zypern betreut; dank meiner Komponenten erreichte der deutschsprachige Blog die zweithöchsten Nutzeraktivierungen von über 30 Märkten, nach Großbritannien.",
      "Visuelle Ausrichtung & Content-Strategie für Artikel, Videos & Bilder verantwortet & einen Teil der visuellen Assets selbst erstellt.",
      "Reisetrends mit SQL-gestützter Datenanalyse aufgedeckt & die Erkenntnisse in gezielte visuelle Kommunikation & Tests von UI-Komponenten übertragen.",
      "Ein internationales Team aus über 10 Freelancern bei der Expansion in neue Märkte geführt.",
    ],
  },
  bigpoint: {
    highlights: [
      "Video-Teaser & Medieninhalte für Kampagnen erstellt; meine Teaser erzielten die höchsten Aufrufzahlen aller Bigpoint-Kampagnen 2015.",
      "UX/UI-Prototypen für In-Game-Oberflächen gestaltet.",
      "Leitfäden, Walkthroughs, Infografiken & Podcasts für die Spieler-Community erstellt.",
      "Ein Team aus 150 externen Freiwilligen in 22 Sprachteams koordiniert.",
    ],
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
