import type { NavLink } from "./navigation";
import type { AccentColor, BrandShape } from "./projects";

export type MotionCategoryId = "ad-creative" | "explainers" | "motion-systems";

export interface MotionCategory {
  readonly id: MotionCategoryId;
  readonly label: string;
  readonly shape: BrandShape;
  readonly accent: AccentColor;
}

export interface MotionMediaBase {
  readonly id: string;
  readonly width: number;
  readonly height: number;
  readonly label: string;
  readonly alt: string;
}

export interface MotionVideoVariant {
  readonly id: string;
  readonly width: number;
  readonly height: number;
}

export interface MotionVideoMedia extends MotionMediaBase {
  readonly kind: "video";
  readonly seconds: number;
  readonly src?: string;
  readonly poster?: string;
  readonly withSound?: boolean;
  readonly fullscreenOnMobileOnly?: boolean;
  readonly mobile?: MotionVideoVariant;
}

export interface MotionImageMedia extends MotionMediaBase {
  readonly kind: "image";
  readonly src?: string;
}

export type MotionMedia = MotionVideoMedia | MotionImageMedia;

export type MotionMediaColumns = 2 | 3 | 4;

export type MotionMediaLayout = "grid" | "lead" | "side";

export interface MotionLink {
  readonly label: string;
  readonly href: string;
}

export interface MotionStory {
  readonly problem: string;
  readonly role: string;
  readonly decisions: readonly string[];
  readonly result?: string;
  readonly production?: string;
}

export interface MotionGallery {
  readonly label: string;
  readonly media: readonly MotionMedia[];
  readonly columns: MotionMediaColumns;
}

export interface MotionProcessNote {
  readonly title: string;
  readonly paragraphs: readonly string[];
}

export interface MotionProject {
  readonly id: string;
  readonly category: MotionCategoryId;
  readonly title: string;
  readonly client: string;
  readonly year: string;
  readonly channels: string;
  readonly role: string;
  readonly summary: string;
  readonly result?: string;
  readonly story?: MotionStory;
  readonly tools: readonly string[];
  readonly links: readonly MotionLink[];
  readonly media: readonly MotionMedia[];
  readonly layout: MotionMediaLayout;
  readonly columns: MotionMediaColumns;
  readonly clickToPlay?: boolean;
  readonly processNote?: MotionProcessNote;
  readonly gallery?: MotionGallery;
}

export interface MotionSmallPiece {
  readonly id: string;
  readonly category: MotionCategoryId;
  readonly title: string;
  readonly meta: string;
  readonly text: string;
  readonly links?: readonly MotionLink[];
  readonly media: readonly MotionMedia[];
  readonly columns: MotionMediaColumns;
}

export interface MotionSoundLabel {
  readonly turnOn: string;
  readonly turnOff: string;
}

export interface MotionPrinciple {
  readonly title: string;
  readonly text: string;
}

export interface MotionPortfolioContent {
  readonly heroLoop: boolean;
  readonly nav: readonly NavLink[];
  readonly documentTitle: string;
  readonly description: string;
  readonly label: string;
  readonly role: string;
  readonly intro: string;
  readonly designEngineerLink: {
    readonly lead: string;
    readonly homeLabel: string;
    readonly homeHref: string;
  };
  readonly categories: readonly MotionCategory[];
  readonly ctaLabel: string;
  readonly storyLabels: {
    readonly problem: string;
    readonly role: string;
    readonly decisions: string;
    readonly result: string;
    readonly production: string;
  };
  readonly toolsLabel: string;
  readonly soundLabel: MotionSoundLabel;
  readonly projects: readonly MotionProject[];
  readonly smallPiecesTitle: string;
  readonly smallPieces: readonly MotionSmallPiece[];
  readonly principlesTitle: string;
  readonly principles: readonly MotionPrinciple[];
  readonly formatsTitle: string;
  readonly formats: readonly string[];
  readonly toolsTitle: string;
  readonly tools: readonly string[];
  readonly languagesTitle: string;
}

export const motionPortfolioContent = {
  heroLoop: true,
  nav: [
    { name: "work", link: "/motion#work" },
    { name: "format", link: "/motion#formats" },
    { name: "tools", link: "/motion#tools" },
    { name: "method", link: "/motion#method" },
    { name: "contact", link: "/motion#contact" },
  ],
  documentTitle: "Greg Telakis | Motion Designer & Video Editor",
  description:
    "Ad creative, explainers and motion systems by Greg Telakis, for social and performance channels in multiple languages.",
  label: "Motion portfolio",
  role: "Motion Designer & Video Editor",
  intro:
    "I make ad video and explainers for social channels in multiple languages,\nand build templates so one idea can be tested in many variants.",
  designEngineerLink: {
    lead: "Also a Design Engineer,",
    homeLabel: "see my front-end and UI work",
    homeHref: "/",
  },
  categories: [
    { id: "ad-creative", label: "Ad creative", shape: "square", accent: "yellow" },
    { id: "explainers", label: "Explainers", shape: "diamond", accent: "teal" },
    { id: "motion-systems", label: "Motion systems", shape: "triangle", accent: "pink" },
  ],
  ctaLabel: "See the work",
  storyLabels: {
    problem: "Problem",
    role: "My role",
    decisions: "Key decisions",
    result: "Result",
    production: "How it was made",
  },
  toolsLabel: "Tools",
  soundLabel: { turnOn: "Sound on", turnOff: "Sound off" },
  projects: [
    {
      id: "skyscanner-explainers",
      category: "explainers",
      title: "Skyscanner App Explainers",
      client: "Skyscanner",
      year: "2017",
      channels: "Facebook, YouTube, Instagram · 16:9",
      role: "Designed & animated",
      summary:
        "Short German how-to videos for Skyscanner’s German-speaking market, each explaining one app feature, from price alerts to the “everywhere” search. Concept, animation and sound design by me, as part of a series.",
      result:
        "In the same role, I raised product activation 81% across 45 articles on near-flat traffic by redesigning them with interactive buttons, tables and highlight boxes.",
      tools: ["After Effects", "Illustrator", "Photoshop", "Audacity"],
      links: [],
      media: [
        { kind: "video", id: "skyscanner-preisalarm", seconds: 38, width: 1280, height: 720, label: "Preisalarm · 38 s", alt: "Skyscanner explainer on price alerts, opening with a presenter at a laptop" },
        { kind: "video", id: "skyscanner-flugsuche", seconds: 52, width: 1280, height: 720, label: "Flugsuche · 52 s", alt: "Skyscanner explainer on searching flights in the app" },
        { kind: "video", id: "skyscanner-alle-orte", seconds: 54, width: 1280, height: 720, label: "Alle Orte · 54 s", alt: "Skyscanner explainer on the everywhere search" },
      ],
      layout: "grid",
      columns: 3,
    },
    {
      id: "zukunft-sichern",
      category: "motion-systems",
      title: "Zukunft Sichern",
      client: "European Climate Foundation · Die Zeit",
      year: "2020",
      channels: "Facebook · 9:16",
      role: "Brand, ad template & landing page",
      summary:
        "German-language Facebook video ads for conservative audiences in Germany, mobile-first in 9:16. I created the brand, the reusable After Effects ad template and the landing page.",
      story: {
        problem:
          "The campaign had to find out which messages, images and senders worked with its audience, across four two-week flights from August to December 2020.",
        role: "I designed the brand and built the After Effects template and the landing page. Colleagues filled the template with new copy and images, and a media agency ran the ads.",
        decisions: [
          "Kept the design fixed, so copy, images, landing pages and sender pages could be swapped and tested without touching the layout.",
          "Built every frame around Facebook’s safe zones and its rules for text on images.",
        ],
        result:
          "Delivered the brand, one After Effects template and the landing page for four two-week flights from August to December 2020; every 9:16 test variant came from that one template. The campaign results are confidential and were not shared with me.",
      },
      tools: ["After Effects", "Illustrator", "Photoshop"],
      links: [],
      media: [
        { kind: "video", id: "zukunft-sichern-1", seconds: 10, width: 720, height: 1280, label: "9:16 · 10 s", alt: "Ad for ZEIT ONLINE’s Zeit für Europa: how machine builders profit from climate protection, with a hiker on a misty mountain" },
        { kind: "video", id: "zukunft-sichern-2", seconds: 10, width: 720, height: 1280, label: "9:16 · 10 s", alt: "The same ad with the ZEIT ONLINE logo moved into the centre" },
        { kind: "video", id: "zukunft-sichern-3", seconds: 5, width: 720, height: 1280, label: "9:16 · 5 s", alt: "Five-second cut with the Zeit für Europa badge" },
        { kind: "video", id: "zukunft-sichern-4", seconds: 5, width: 720, height: 1280, label: "9:16 · 5 s", alt: "Five-second cut with a smaller ZEIT ONLINE logo" },
      ],
      layout: "grid",
      columns: 4,
    },
    {
      id: "stop-pointless-business-flights",
      category: "explainers",
      title: "Can Big Tech Stop Flying So Much?",
      client: "Stop Pointless Business Flights",
      year: "2021, re-run 2023",
      channels: "Social · 16:9 & 1:1 · EN & PT-BR",
      role: "Concept to final cut",
      summary:
        "Why fly when you can log on? An animated call on big tech to cut unnecessary business flights, at the centre of a campaign aimed at employees of big tech and Big Four firms.",
      story: {
        problem:
          "The campaign asked employees of big tech and Big Four firms to push their employers to cut unnecessary business flights.",
        role: "I created all of the campaign’s videos. For the animated explainer that meant everything from concept to final cut: script, direction, design, edit, motion graphics, voice casting and sound.",
        decisions: [
          "Three formats for one message, differing in tone, visual style and length: an animated explainer, personal testimonials and a 20-second text ad.",
          "Delivered 16:9 and 1:1 versions, and a Brazilian Portuguese version of the testimonials.",
        ],
        result:
          "Videos with narration or speakers worked better than text-only videos. The Guardian and MSN covered the\u00a0campaign.",
      },
      tools: ["After Effects", "Premiere Pro", "Illustrator", "Photoshop", "Audacity"],
      links: [],
      media: [
        {
          kind: "video",
          id: "spbf-explainer",
          seconds: 106,
          width: 1280,
          height: 720,
          label: "Animated explainer · 1:46",
          alt: "Opening title card asking Can Big Tech stop flying so much, with a plane over a map",
          withSound: true,
          mobile: { id: "spbf-explainer-square", width: 720, height: 720 },
        },
        { kind: "image", id: "spbf-still-01", src: "/images/projects/can-big-tech-stop-flying/still-01.jpg", width: 1600, height: 897, label: "Value", alt: "Phone showing that tech’s top seven companies added $3.4 trillion in value in 2020" },
        { kind: "image", id: "spbf-still-02", src: "/images/projects/can-big-tech-stop-flying/still-02.jpg", width: 1600, height: 895, label: "Flights", alt: "Animated line chart of global flights dropping in 2020" },
        { kind: "image", id: "spbf-still-03", src: "/images/projects/can-big-tech-stop-flying/still-03.jpg", width: 1600, height: 895, label: "Happier", alt: "Illustrated video call grid with smiling colleagues and the caption and their employees are happier" },
        { kind: "image", id: "spbf-still-04", src: "/images/projects/can-big-tech-stop-flying/still-04.jpg", width: 1600, height: 897, label: "No-brainer", alt: "Pilot cap and sunglasses reading Captain Obvious with the caption it’s really a no-brainer" },
        { kind: "image", id: "spbf-still-05", src: "/images/projects/can-big-tech-stop-flying/still-05.jpg", width: 1600, height: 895, label: "The ask", alt: "Real video call on a laptop with the caption Making video calls the norm for all business meetings" },
        { kind: "video", id: "spbf-text-ad", seconds: 20, width: 1280, height: 720, label: "Text ad · 20 s", alt: "Businessman with his hand over his face in a plane seat" },
      ],
      layout: "lead",
      columns: 3,
    },
    {
      id: "propriopoly",
      category: "ad-creative",
      title: "Propriopoly",
      client: "Fact-check group, France",
      year: "2025, animated 2026",
      channels: "Social · 4:5 · French",
      role: "Designed & directed",
      summary:
        "A board-game parody explaining how a housing law change lets landlords of badly insulated flats keep renting them out. It began as a carousel I designed in Illustrator; I then directed two narrated films based on it.",
      story: {
        problem: "The law is technical, and the carousel had to be read slide by slide.",
        role: "I designed the carousel and directed both films: the concept, the focus on the landlord and the money, the voice-over and the sound ideas.",
        decisions: [
          "Two films: one in colour for the problem, one in grayscale and red for the rules.",
          "A sound for each consequence: a cash register for every payment, a sneeze for illness, a disgusted crowd for mould.",
          "A quiet accordion track that stays below the narration.",
        ],
        production:
          "AI-assisted. The Illustrator artwork was animated in code with Claude. The French voice-over is synthetic.",
      },
      tools: ["Illustrator", "Claude (animation in code, voice-over, sound)"],
      links: [],
      media: [
        { kind: "video", id: "propriopoly-le-jeu", seconds: 76, width: 864, height: 1080, label: "Le jeu · 1:16", alt: "Propriopoly film in colour, in French: a moustached landlord with folded arms behind the red Propriopoly sign, surrounded by banknotes", withSound: true },
        { kind: "video", id: "propriopoly-les-regles", seconds: 122, width: 864, height: 1080, label: "Les règles · 2:03", alt: "Propriopoly film in grayscale and red, in French, explaining the new rules of the game", withSound: true },
      ],
      layout: "grid",
      columns: 2,
      clickToPlay: true,
      processNote: {
        title: "Propriopoly: directing an AI animation",
        paragraphs: [
          "Propriopoly began as a still carousel, a parody about a housing law. I had drawn all the illustrations myself in Illustrator, so I animated my own artwork instead of generating new images.",
          "I briefed the AI like a motion director: who the protagonist is, who the audience is, which illustrations move and how. I directed the sound too: a synthetic French voice-over, an evil laugh for the landlords, a sneeze where the copy mentions illness, and a cash register for every payment.",
          "In the first renders, numbers got stuck and text froze mid-transition. I pinpointed the moments and had those sections rendered again. The landlord’s eyes sometimes looked the wrong way, so I set a limit they must never cross.",
          "It took three rounds. The animation and sound were done in Claude, without Premiere Pro or After Effects. The AI rendered. I directed.",
        ],
      },
      gallery: {
        label: "Original carousel · 2025",
        media: [
          { kind: "image", id: "propriopoly-1", width: 1024, height: 1280, label: "Cover", alt: "Propriopoly title card with a moustached landlord over a pile of banknotes" },
          { kind: "image", id: "propriopoly-4", width: 1024, height: 1280, label: "Property card", alt: "Avenue de la Passoire property card listing rent, energy costs, mould and bronchitis" },
          { kind: "image", id: "propriopoly-2", width: 1024, height: 1280, label: "Joker card", alt: "Property card comparing rent, temperature and health in a heat trap and a cold flat" },
          { kind: "image", id: "propriopoly-3", width: 1024, height: 1280, label: "Rules", alt: "Rules card announcing the new rules of Propriopoly" },
        ],
        columns: 4,
      },
    },
    {
      id: "polycrisis",
      category: "ad-creative",
      title: "The Polycrisis",
      client: "thepolycrisis.org",
      year: "2025",
      channels: "LinkedIn · 1.91:1",
      role: "Motion graphics designer",
      summary:
        "Three ads for The Polycrisis, a monthly newsletter on geopolitics and climate: a logo intro, “The BRICS in 2025” and “The Crisis”. Made for LinkedIn, with YouTube and Google ads planned.",
      tools: ["After Effects", "Illustrator", "Photoshop"],
      links: [{ label: "thepolycrisis.org", href: "https://thepolycrisis.org/" }],
      media: [
        { kind: "video", id: "polycrisis-logo-intro", seconds: 15, width: 1200, height: 626, label: "Logo intro · 15 s", alt: "Geopolitics and Climate turns into The Polycrisis wordmark over animated blue line frames" },
        { kind: "video", id: "polycrisis-brics-2025", seconds: 15, width: 1200, height: 626, label: "The BRICS in 2025 · 15 s", alt: "The BRICS in 2025 title in the colours of the member states’ flags above five heads of state" },
        { kind: "video", id: "polycrisis-the-crisis", seconds: 10, width: 1200, height: 626, label: "The Crisis · 10 s", alt: "The Crisis becomes The Polycrisis above three world leaders with labels over their eyes" },
      ],
      layout: "grid",
      columns: 3,
    },
    {
      id: "drakensang-online",
      category: "ad-creative",
      title: "Drakensang Online",
      client: "Bigpoint",
      year: "2013–2016",
      channels: "Facebook, Twitch, YouTube",
      role: "Rendered & animated",
      summary:
        "3D-based social ads, new for the company at the time: I rendered the game’s existing monster and item models, adjusted them to each scene and animated them in After Effects.",
      result:
        "On Facebook, two giveaway teasers drew about 2K and 1.7K comments, and 1.7K and 547 shares. Both posts asked people to share to take part.",
      tools: ["Blender (models from Maya)", "After Effects", "Photoshop"],
      links: [
        { label: "Teaser on Facebook · 1.7K shares", href: "https://www.facebook.com/drakensangonline/videos/1017054035007997/" },
        { label: "Teaser on Facebook · 547 shares", href: "https://www.facebook.com/drakensangonline/videos/1024220884291312/" },
      ],
      media: [
        { kind: "video", id: "drakensang-bone-wings", seconds: 17, width: 640, height: 306, label: "Bone Wings · 17 s", alt: "Winged skeleton mount in a torch-lit dungeon" },
        { kind: "video", id: "drakensang-feathered-wings", seconds: 17, width: 640, height: 306, label: "Feathered Wings · 17 s", alt: "Golden knight with feathered wings in a jungle ruin" },
        { kind: "video", id: "drakensang-bone-dragon", seconds: 17, width: 640, height: 306, label: "Bone Dragon · 17 s", alt: "Bone dragon mount rising in a flooded crypt" },
        { kind: "image", id: "drakensang-fire-gnome", width: 843, height: 403, label: "Horned Fire Gnome", alt: "Item card for the Horned Fire Gnome pet, a small red gnome with a pitchfork" },
        { kind: "image", id: "drakensang-armored-tiger", width: 843, height: 403, label: "Armored Tiger", alt: "Item card for the Armored Tiger mount leaping through a jungle" },
        { kind: "image", id: "drakensang-white-tiger", width: 843, height: 403, label: "Armored White Tiger", alt: "Item card for the Armored White Tiger mount on a mossy tree trunk" },
      ],
      layout: "grid",
      columns: 3,
    },
    {
      id: "lancet-countdown",
      category: "explainers",
      title: "Lancet Countdown",
      client: "Lancet Countdown",
      year: "2021",
      channels: "Social · 1:1 with subtitles",
      role: "Edited & animated",
      summary:
        "A mini-series giving healthcare workers on the front line of extreme heat a space to share how it affects their patients and their jobs. I edited it, designed the sound and created the motion graphics.",
      tools: ["After Effects", "Premiere Pro", "Audacity"],
      links: [],
      media: [
        { kind: "video", id: "lancet-countdown", seconds: 150, width: 720, height: 720, label: "1:1 · 2:30", alt: "Dr Kim Loo in her practice with the subtitle it increases the risk of my patients becoming sicker", withSound: true },
        { kind: "image", id: "lancet-still-02", src: "/images/projects/lancet-countdown/still-02.jpg", width: 1600, height: 896, label: "Firefighter", alt: "Firefighter Zac Unger with his lower-third name title" },
        { kind: "image", id: "lancet-still-06", src: "/images/projects/lancet-countdown/still-06.jpg", width: 1600, height: 898, label: "Wildfire", alt: "Firefighter silhouetted against a burning building with a subtitle about growing danger" },
        { kind: "image", id: "lancet-still-04", src: "/images/projects/lancet-countdown/still-04.jpg", width: 1600, height: 895, label: "Medical student", alt: "Medical student Shashank Timalsina in Kathmandu with his lower-third name title" },
        { kind: "image", id: "lancet-still-05", src: "/images/projects/lancet-countdown/still-05.jpg", width: 1600, height: 895, label: "Patients", alt: "Patient in bed with the subtitle Threats to human health are multiplying and intensifying due to climate change" },
      ],
      layout: "side",
      columns: 2,
    },
  ],
  smallPiecesTitle: "Smaller pieces",
  smallPieces: [
    {
      id: "nexr",
      category: "ad-creative",
      title: "NEXR Show",
      meta: "2021 · 1:1",
      text: "Social promos for the NEXR Show, each ending in a logo reveal.",
      media: [
        { kind: "video", fullscreenOnMobileOnly: true, id: "nexr-apr28", seconds: 11, width: 800, height: 800, label: "Virtual live concerts · 11 s", alt: "Virtual live concerts title over a stage, ending in the NEXR Show logo" },
        { kind: "video", fullscreenOnMobileOnly: true, id: "nexr-apr19", seconds: 6, width: 800, height: 800, label: "Logo reveal · portal", alt: "A glowing portal in a dark forest opens into the red NEXR Show logo" },
        { kind: "video", fullscreenOnMobileOnly: true, id: "nexr-apr13", seconds: 5, width: 800, height: 800, label: "Logo reveal · ink wipe", alt: "NEXR Show logo revealed by an ink wipe on purple" },
        { kind: "video", fullscreenOnMobileOnly: true, id: "nexr-jun07", seconds: 17, width: 800, height: 800, label: "The party is back · 17 s", alt: "Kinetic type spelling The party is back over a virtual concert crowd, ending in the NEXR Show logo" },
      ],
      columns: 4,
    },
    {
      id: "atmosphere-hellboy",
      category: "motion-systems",
      title: "Atmosphere:Hellboy",
      meta: "2012 · Projection mapping · Edinburgh International Film Festival",
      text: "21 effects and digital landscapes that changed with the film across 65 scenes. I created the 3D in Blender; Ami Bogin led the 2D.",
      links: [{ label: "Watch film", href: "https://vimeo.com/55405563" }],
      media: [
        { kind: "video", id: "hellboy-loop", src: "/videos/projects/atmosphere-hellboy/loop.mp4", poster: "/images/projects/atmosphere-hellboy/poster.jpg", seconds: 11, width: 768, height: 480, label: "Effects in the cinema · 11 s", alt: "Cyan fire effect projected across the cinema walls during a Hellboy screening, with a digital preview inset" },
        { kind: "image", id: "hellboy-still-02", src: "/images/projects/atmosphere-hellboy/still-02.jpg", width: 1600, height: 1000, label: "Light columns", alt: "Hellboy screening with projected light columns along the cinema walls" },
        { kind: "image", id: "hellboy-still-04", src: "/images/projects/atmosphere-hellboy/still-04.jpg", width: 1600, height: 1000, label: "X-ray film sets", alt: "X-ray film-set projections on the walls beside the screen" },
      ],
      columns: 3,
    },
  ],
  principlesTitle: "How I work",
  principles: [
    {
      title: "Templates for testing",
      text: "I build fixed templates so copy, images and senders can be swapped and tested without redesigning each ad.",
    },
    {
      title: "One message, many formats",
      text: "I cut one idea into different lengths, tones, aspect ratios and languages for each channel.",
    },
    {
      title: "Briefing and leading others",
      text: "I led 10+ freelancers at Skyscanner, wrote 20+ technical handoff specs for external developers and agencies, and taught graphic designers HTML and CSS for 2 years.",
    },
  ],
  formatsTitle: "Formats",
  formats: ["9:16", "4:5", "1:1", "16:9", "1.91:1"],
  toolsTitle: "Tools",
  tools: ["After Effects", "Premiere Pro", "Illustrator", "Photoshop", "Audacity", "Blender", "Lottie"],
  languagesTitle: "Languages",
} as const satisfies MotionPortfolioContent;
