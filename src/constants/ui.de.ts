import { caseStudyUiDe } from "./caseStudies.de";
import { contactContent } from "./contact";
import { heroCtas } from "./hero";
import { privacyContentDe } from "./legal.de";
import { footerContent, navContact, navLinks } from "./navigation";
import { notFoundContent } from "./notFound";
import { previewImageSize, type UiContent } from "./ui";

const [workCta, resumeCta, portfolioCta] = heroCtas;

const heroIntroDe =
  "13 Jahre Erfahrung in Digital Design, UI/UX und Web, darunter die Leitung von Design und Entwicklung für über 25 Klima- und Energie-Websites. Ich gestalte und baue Interfaces mit React, Next.js und TypeScript; Motion und 3D sind meine Stärken.";

const heroMetaDescriptionDe =
  "Design Engineer mit 13 Jahren Erfahrung in Digital Design, UI/UX und Web. Ich baue Interfaces mit React, Next.js und TypeScript, mit Motion und 3D als Stärken.";

export const uiContentDe = {
  meta: {
    title: "Greg Telakis | Design Engineer",
    description: heroMetaDescriptionDe,
    openGraphLocale: "de_DE",
    previewImage: {
      url: "/og/greg-telakis-de.png",
      alt: "Greg Telakis, Design Engineer, mit seinem Porträt in drei Umlaufbahnen",
      ...previewImageSize,
    },
  },
  nav: {
    links: [
      { name: "über mich", link: navLinks[0].link },
      { name: "projekte", link: navLinks[1].link },
      { name: "erfahrung", link: navLinks[2].link },
      { name: "techstack", link: navLinks[3].link },
    ],
    contact: { name: "kontakt", link: navContact.link },
    ariaLabel: "Hauptnavigation",
    languageSwitchLabel: "Sprache",
    profileLinkAriaTemplate: "{name}-Profil",
    skipToContent: "Zum Inhalt springen",
  },
  mobileNav: {
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    menu: "Menü",
  },
  footer: {
    copyright: footerContent.copyright,
    backToTopLabel: "Nach oben",
    privacyLink: { name: "Datenschutz", link: footerContent.privacyLink.link },
    disciplinesLead: "Eine Person, drei Disziplinen:",
    disciplineLinks: footerContent.disciplineLinks,
  },
  notFound: {
    code: notFoundContent.code,
    title: "Seite nicht gefunden",
    body: "Diese Seite ist aus der Umlaufbahn geraten.",
    homeLabel: "Zur Startseite",
    homeHref: notFoundContent.homeHref,
  },
  hero: {
    greeting: "Moin! Ich bin Greg.",
    intro: heroIntroDe,
    metrics: [
      { value: "192", label: "Projekte im Wasserstoff-Tracker, dessen UI ich gestaltet habe" },
      { value: "200+", label: "Publikationen auf Zero Carbon Analytics, ganz ohne Code veröffentlicht" },
      { value: "81 %", label: "mehr Produktaktivierungen in 45 Skyscanner-Artikeln" },
      { value: "Platz 1", label: "bei Backlinks & Shares unter ECF-unterstützten Digitalprogrammen" },
    ],
    ctas: [
      { ...workCta, label: "Projekte ansehen" },
      { ...resumeCta, label: "Lebenslauf", href: "/greg-telakis-cv-de.pdf" },
      { ...portfolioCta, label: "Portfolio (EN)" },
    ],
    orbitHint: "zum Drehen ziehen",
    inspect: {
      openLabel: "inspect",
      closeLabel: "Inspect schließen",
      title: "Hero untersuchen",
      speedLabel: "Tempo",
      sizeLabel: "Formgröße",
      starsLabel: "Sterne",
      accentLabel: "Akzentfarbe",
      accentNames: { yellow: "Gelb", teal: "Türkis", pink: "Pink" },
      reducedMotionNote: "Aus: Dein Gerät reduziert Bewegung",
      copyLabel: "kopieren",
      copiedLabel: "kopiert",
      failedLabel: "Fehler",
      resetLabel: "reset",
    },
    portraitAlt: "Porträt von Greg Telakis",
  },
  contact: {
    title: "Kontakt",
    introLines: [
      "Ich spreche immer gern über neue Rollen und Projekte.",
      "Am besten erreichst du mich per E-Mail.",
    ],
    availability: ["Offen für Festanstellung & freie Mitarbeit", "Ansässig in Deutschland", "Remote (EU-Zeitzonen)"],
    email: contactContent.email,
    copyLabel: "E-Mail kopieren",
    copiedLabel: "Kopiert",
    copyFailedLabel: "Kopieren fehlgeschlagen",
  },
  clients: {
    title: "Zusammenarbeit mit",
    notes: {
      adobe: "UI-Tester für Deutsch · 2022–2025",
      canva: "Content Writer · 2019–2022",
      "zeit-online": "Zukunft-Sichern-Anzeigen · 2020",
      "government-of-alberta": "Website Protect Waters Alberta",
      skyscanner: "Web & Content Lead, Blogs · 2016–2020",
      bigpoint: "Digital Media Creative · 2013–2016",
      "edinburgh-international-film-festival": "Projection Mapping Atmosphere:Hellboy · 2012",
      "lancet-countdown": "Erklärvideos · 2021",
      "city-of-edinburgh-council": "Projection Mapping Inspiration:Burns · 2012",
      "european-climate-foundation": "Teamleitung Mediendesign & Web · 2020–2023",
      "zero-carbon-analytics": "Erste Website gestaltet & gebaut · 2021",
      steelwatch: "Marke & Website gestaltet · 2023",
      "gas-outlook": "Vom ersten Build bis zum Redesign geleitet",
      "hydrogen-science-coalition": "UI des Wasserstoff-Trackers gestaltet · 2025",
    },
  },
  techStack: {
    title: "Tech-Stack",
    workingKnowledgeTitle: "Weitere Kenntnisse",
  },
  experience: {
    title: "Erfahrung",
    presentLabel: "heute",
    educationTitle: "Ausbildung & Zertifikat",
    languagesTitle: "Sprachen",
    alsoTitle: "Weiteres",
    freelanceLabel: "Freiberuflich",
    earlyWorkLabel: "Projection Mapping",
  },
  publicationKindLabels: {
    "master-thesis": "Masterarbeit",
  },
  lineup: {
    title: "Ausgewählte Projekte",
    linkPendingLabel: "Link folgt",
    githubCtaLabel: "Mehr auf GitHub",
    githubAlsoLabel: "Auch auf GitHub",
    motionLinkLabel: "Motion- & Kampagnenarbeit",
    galleryImagesLabel: "Bilder",
    galleryOpenLabel: "Galerie öffnen",
    galleryCloseLabel: "Galerie schließen",
    galleryPreviousLabel: "Vorheriges Bild",
    galleryNextLabel: "Nächstes Bild",
    galleryScrollHint: "Scrollen, um die ganze Seite zu sehen",
    filterAriaLabel: "Projekte filtern",
    featuredFilterLabel: "Highlights",
    allFilterLabel: "Alle",
    filterResultsLabel: "Projekte angezeigt",
    filterOverlapNote: "Projekte können zu mehreren Disziplinen gehören",
  },
  disciplinesAriaLabel: "Disziplinen",
  eraLabels: {
    travel: "Reisen",
    professional: "Forschung & Politik",
    product: "Produkt & Marke",
    installation: "3D & Projektion",
    engineering: "Code & Motion",
  },
  roleLabels: {
    "led-with-team": "Geleitet, im Team",
    built: "Entwickelt",
    "designed-and-built": "Gestaltet & entwickelt",
    designed: "Gestaltet",
    led: "Geleitet",
    "edited-and-animated": "Geschnitten & animiert",
    "designed-and-animated": "Gestaltet & animiert",
    "designed-and-directed": "Design & Regie",
  },
  cvPage: {
    documentTitle: "Lebenslauf | Greg Telakis",
    profileSummary:
      "Ich gestalte, code & will wissen, ob es wirkt. Produktaktivierungen in 45 Skyscanner-Artikeln um 81 % gesteigert & allein eine Website gebaut: Platz 1 bei Backlinks unter ECF-unterstützten Digitalprogrammen. Heute mit React, Next.js, TypeScript, Motion & 3D.",
    trainingDetail: "Jun – Sep 2026, 720 Stunden",
    experienceTitle: "Berufserfahrung",
    skillsTitle: "Kenntnisse",
    backEndTitle: "Back-end (Grundkenntnisse)",
    toolingTitle: "CMS & Tooling",
    languagesTitle: "Sprachen",
    educationTitle: "Ausbildung",
    freelanceTitle: "Freiberuflich",
    earlyWorkTitle: "Projection Mapping",
    publicationTitle: "Masterarbeit",
    alsoTitle: "Weiteres",
    workedWithTitle: "Tätig für",
    presentLabel: "heute",
    certificationTitle: "Zertifikat",
    teachingTitle: "Lehre & Dokumentation",
    teachingLines: [
      "Designteams 2 Jahre in HTML, CSS & JS geschult · 20+ Übergabe-Specs für Entwicklungsteams",
    ],
  },
  privacy: privacyContentDe,
  caseStudy: caseStudyUiDe,
} as const satisfies UiContent;
