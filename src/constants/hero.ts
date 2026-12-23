export type HeroCtaVariant = "solid" | "outline";

interface HeroCtaBase {
  readonly id: string;
  readonly label: string;
  readonly variant: HeroCtaVariant;
}

export interface HeroLinkCta extends HeroCtaBase {
  readonly status: "available";
  readonly href: string;
  readonly opensInNewTab: boolean;
}

export interface HeroPendingCta extends HeroCtaBase {
  readonly status: "pending";
  readonly pendingLabel: string;
}

export type HeroCta = HeroLinkCta | HeroPendingCta;

export const heroIntro =
  "13 years in digital design, UI/UX and the web, including leading the design and development of 25+ climate and energy websites. I design and build interfaces in React, Next.js and TypeScript, with motion and 3D as my strengths.";

export const heroMetaDescription =
  "Design Engineer with 13 years in digital design, UI/UX and the web, building interfaces in React, Next.js and TypeScript with motion and 3D as strengths.";

export const heroCtas = [
  {
    id: "see-my-work",
    label: "see my work",
    variant: "solid",
    status: "available",
    href: "#work",
    opensInNewTab: false,
  },
  {
    id: "resume",
    label: "resume",
    variant: "outline",
    status: "available",
    href: "/greg-telakis-cv.pdf",
    opensInNewTab: true,
  },
] as const satisfies readonly HeroCta[];

export interface HeroPortrait {
  readonly backdrop: string;
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export const heroPortrait = {
  src: "/images/profile.jpg",
  alt: "Portrait of Greg Telakis",
  width: 832,
  height: 832,
  backdrop: "#faae06",
} as const satisfies HeroPortrait;

export const heroGreeting = "Ahoi! My name is Greg.";

export const heroOrbitHint = "drag to orbit";
