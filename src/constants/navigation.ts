import type { ProjectDiscipline } from "./projects";

export interface NavLink {
  readonly name: string;
  readonly link: string;
}

export const navLinks = [
  { name: "about", link: "/#about" },
  { name: "work", link: "/#work" },
  { name: "experience", link: "/#experience" },
  { name: "techstack", link: "/#techstack" },
] as const satisfies readonly NavLink[];

export const navContact = {
  name: "contact",
  link: "/#contact",
} as const satisfies NavLink;

export interface FooterDisciplineLink extends NavLink {
  readonly discipline: ProjectDiscipline;
}

export interface FooterContent {
  readonly copyright: string;
  readonly backToTopLabel: string;
  readonly privacyLink: NavLink;
  readonly disciplinesLead: string;
  readonly disciplineLinks: readonly FooterDisciplineLink[];
}

export const footerContent = {
  copyright: "© Greg Telakis",
  backToTopLabel: "Back to top",
  privacyLink: { name: "Privacy Policy", link: "/privacy" },
  disciplinesLead: "One person, three disciplines:",
  disciplineLinks: [
    { discipline: "frontend", name: "Front-end", link: "/" },
    { discipline: "design", name: "Product design", link: "/product-design" },
    { discipline: "motion", name: "Motion", link: "/motion" },
  ],
} as const satisfies FooterContent;

export interface MobileNavLabels {
  readonly openMenu: string;
  readonly closeMenu: string;
  readonly menu: string;
}

export const mobileNavLabels = {
  openMenu: "Open menu",
  closeMenu: "Close menu",
  menu: "Menu",
} as const satisfies MobileNavLabels;

export const sectionIdFromLink = (link: string): string => link.slice(link.indexOf("#") + 1);

export const trackedSectionIds = [...navLinks.slice(1), navContact].map(({ link }) =>
  sectionIdFromLink(link),
);
