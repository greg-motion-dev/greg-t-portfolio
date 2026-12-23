import localFont from "next/font/local";
import type { ReactNode } from "react";
import {
  disciplineAccent,
  disciplineOrder,
  portfolioPdfContent,
  portfolioVisuals,
  profile,
  roleProfiles,
  type PortfolioPdfContent,
  type PortfolioCaseStudy,
  type RoleProfile,
  type RoleProfileId,
  type PortfolioScreen,
  type Project,
} from "@/constants";
import { localizeHref, type Locale } from "@/i18n/config";
import { caseStudyFor, projectsFor } from "@/i18n/content";
import { getLocale } from "@/i18n/getLocale";
import { getUi } from "@/i18n/getUi";
import { displayDomain } from "@/lib/displayDomain";
import {
  coverImageOf,
  requireProject,
  resolvePortfolioImage,
} from "@/lib/portfolioImage";
import PdfCaseStudy from "@/components/portfolio/PdfCaseStudy";
import PdfContact from "@/components/portfolio/PdfContact";
import PdfContents, {
  type PdfContentsEntry,
} from "@/components/portfolio/PdfContents";
import PdfCover from "@/components/portfolio/PdfCover";
import PdfDeckPage from "@/components/portfolio/PdfDeckPage";
import PdfDesignBoard from "@/components/portfolio/PdfDesignBoard";
import { accentTextClasses } from "@/components/ui/accentClasses";
import PdfFilm, { type PdfFilmStill } from "@/components/portfolio/PdfFilm";
import type { PdfLink } from "@/components/portfolio/PdfLinks";
import PdfMethod from "@/components/portfolio/PdfMethod";
import PdfMoreWork from "@/components/portfolio/PdfMoreWork";
import PdfMotion from "@/components/portfolio/PdfMotion";
import PdfProjectIntro from "@/components/portfolio/PdfProjectIntro";
import PdfSlide from "@/components/portfolio/PdfSlide";

const pdfSans = localFont({
  variable: "--font-plus-jakarta-sans",
  src: [
    {
      path: "../../app/[locale]/cv/fonts/PlusJakartaSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../app/[locale]/cv/fonts/PlusJakartaSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../app/[locale]/cv/fonts/PlusJakartaSans-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
  ],
});

const pdfMono = localFont({
  variable: "--font-jetbrains-mono",
  src: [
    {
      path: "../../app/[locale]/cv/fonts/JetBrainsMono-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../app/[locale]/cv/fonts/JetBrainsMono-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

function siteUrl(locale: Locale, path: string): string {
  return `${new URL(profile.website.href).origin}${localizeHref(locale, path)}`;
}

function projectLinks(
  project: Project,
  extra: readonly PdfLink[],
): readonly PdfLink[] {
  return [
    ...extra,
    ...project.links.map((link) => ({ label: link.label, href: link.href })),
  ];
}

function liveDomainOf(project: Project): string | undefined {
  const live = project.links.find((link) => link.kind === "live");
  return live ? displayDomain(live.href) : undefined;
}

function resolveScreens(
  screens: readonly PortfolioScreen[],
  projects: readonly Project[],
): readonly PdfFilmStill[] {
  return screens.map((screen) => ({
    image: resolvePortfolioImage(
      screen.image,
      projects,
      screen.caption,
      screen.frame,
    ),
    caption: screen.caption,
  }));
}

type DeckItem =
  | { readonly kind: "case"; readonly caseStudy: PortfolioCaseStudy }
  | { readonly kind: "film" };

function deckItemsFor(
  content: PortfolioPdfContent,
  projects: readonly Project[],
  projectIds: readonly string[] | undefined,
): readonly DeckItem[] {
  if (!projectIds) {
    return [
      ...content.caseStudies
        .filter(({ projectId }) =>
          projects.some((project) => project.id === projectId && project.roleProfileId === undefined),
        )
        .map((caseStudy) => ({ kind: "case", caseStudy }) as const),
      { kind: "film" },
    ];
  }
  return projectIds.map((id) => {
    if (id === content.film.projectId) return { kind: "film" } as const;
    const caseStudy = content.caseStudies.find((item) => item.projectId === id);
    if (!caseStudy) throw new Error(`No portfolio case study for ${id}`);
    return { kind: "case", caseStudy } as const;
  });
}

export interface PortfolioDeckProps {
  readonly roleProfileId?: RoleProfileId;
}

export default async function PortfolioDeck({
  roleProfileId,
}: PortfolioDeckProps) {
  const roleProfile: RoleProfile | undefined = roleProfileId ? roleProfiles[roleProfileId] : undefined;
  const locale = await getLocale();
  const ui = await getUi();
  const content: PortfolioPdfContent = portfolioPdfContent;
  const projects = projectsFor(locale);
  const footerLabel = `${profile.name} · ${content.coverLabel}`;
  const websitePath = roleProfile?.deck.websitePath;
  const website = websitePath
    ? { label: `${profile.website.label}${websitePath}`, href: siteUrl(locale, websitePath) }
    : { label: profile.website.label, href: profile.website.href };
  const labels = {
    problem: content.problemLabel,
    role: content.roleLabel,
    decisions: content.decisionsLabel,
    result: content.resultLabel,
  };

  const caseStudyLinks = (caseStudyId: string | undefined): readonly PdfLink[] =>
    caseStudyId
      ? [{ label: content.caseStudyLinkLabel, href: siteUrl(locale, `/work/${caseStudyId}`), destination: "internal" }]
      : [];
  const padded = (value: number): string => String(value).padStart(2, "0");
  const projectLabel = (index: number): string =>
    `${content.projectNumberLabel} ${padded(index)}`;
  const slides: { key: string; children: ReactNode; showFooter: boolean }[] =
    [];
  const contentsEntries: PdfContentsEntry[] = [];
  const addSlide = (
    key: string,
    children: ReactNode,
    showFooter = true,
  ): void => {
    slides.push({ key, children, showFooter });
  };
  const addEntry = (entry: Omit<PdfContentsEntry, "page">): void => {
    contentsEntries.push({ ...entry, page: slides.length + 1 });
  };

  addSlide(
    "cover",
    <PdfCover
      label={roleProfile?.deck.coverLabel ?? content.coverLabel}
      labelClassName={accentTextClasses[roleProfile?.accent ?? "yellow"]}
      name={profile.name}
      role={roleProfile?.deck.coverRole ?? content.coverRole}
      disciplines={roleProfile?.disciplineOrder ?? disciplineOrder}
      proofPoints={roleProfile?.deck.proofPoints ?? roleProfile?.metrics ?? content.proofPoints}
      email={ui.contact.email}
      website={website}
    />,
    false,
  );
  const contentsIndex = slides.length;
  addSlide("contents", null);

  let projectIndex = 0;
  const filmProject = requireProject(projects, content.film.projectId);
  const addFilm = (): void => {
    projectIndex += 1;
    addEntry({
      key: filmProject.id,
      title: filmProject.title,
      number: padded(projectIndex),
      accentClassName:
        accentTextClasses[disciplineAccent[filmProject.discipline]],
    });
    addSlide(
      "film",
      <PdfFilm
        project={filmProject}
        indexLabel={projectLabel(projectIndex)}
        roleLabel={ui.roleLabels[filmProject.role]}
        stills={resolveScreens(content.film.stills, projects)}
        links={projectLinks(filmProject, [])}
      />,
    );
  };
  for (const item of deckItemsFor(content, projects, roleProfile?.deck.projectIds)) {
    if (item.kind === "film") {
      addFilm();
      continue;
    }
    const { caseStudy } = item;
    projectIndex += 1;
    const project = requireProject(projects, caseStudy.projectId);
    const domain = liveDomainOf(project);
    const roleLabel = ui.roleLabels[project.role];
    const links = projectLinks(project, caseStudyLinks(caseStudy.caseStudyId));
    addEntry({
      key: project.id,
      title: project.title,
      number: padded(projectIndex),
      accentClassName: accentTextClasses[disciplineAccent[project.discipline]],
    });
    if (caseStudy.layout === "spread") {
      addSlide(
        `${project.id}-intro`,
        <PdfProjectIntro
          project={project}
          indexLabel={projectLabel(projectIndex)}
          eraLabel={ui.eraLabels[project.era]}
          roleLabel={roleLabel}
          links={links}
          stage={caseStudy.intro}
          domain={domain}
        />,
      );
    }
    addSlide(
      `${project.id}-story`,
      <PdfCaseStudy
        project={project}
        indexLabel={projectLabel(projectIndex)}
        caseStudy={caseStudy}
        labels={labels}
        stage={
          caseStudy.layout === "spread" ? caseStudy.detail : caseStudy.intro
        }
        compact={
          caseStudy.layout === "spread"
            ? undefined
            : { roleLabel, links, domain }
        }
      />,
    );
    const { board } = caseStudy;
    if (board) {
      const topics = caseStudy.caseStudyId
        ? (
            caseStudyFor(locale, caseStudy.caseStudyId)?.content.sections ?? []
          ).flatMap((section) =>
            section.blocks.flatMap((block) =>
              block.kind === "topics" ? block.topics : [],
            ),
          )
        : [];
      addSlide(
        `${project.id}-board`,
        <PdfDesignBoard
          board={board}
          topics={topics}
          accentClassName={
            accentTextClasses[disciplineAccent[project.discipline]]
          }
        />,
      );
    }
  }

  for (const { projectId, caseStudyId, disciplines, pages } of roleProfile?.deck.projects ?? []) {
    projectIndex += 1;
    const indexLabel = projectLabel(projectIndex);
    const project = requireProject(projects, projectId);
    const [leadDiscipline = project.discipline] = disciplines ?? [];
    const accentClassName = accentTextClasses[disciplineAccent[leadDiscipline]];
    addEntry({ key: project.id, title: project.title, number: padded(projectIndex), accentClassName });
    pages.forEach((page, pageIndex) => {
      addSlide(
        `${project.id}-${pageIndex}`,
        <PdfDeckPage
          page={page}
          accentClassName={accentClassName}
          header={{
            indexLabel,
            projectTitle: page.heading?.title ?? project.title,
            disciplines: disciplines ?? [project.discipline],
            year: page.heading?.note ?? project.year,
            links: pageIndex === 0 ? projectLinks(project, caseStudyLinks(caseStudyId)) : [],
          }}
        />,
      );
    });
  }

  if (roleProfile?.deck.includeMotion ?? true) {
    addEntry({ key: "motion", title: content.motion.title });
    addSlide(
      "motion",
      <PdfMotion
        title={content.motion.title}
        intro={content.motion.intro}
        items={[
          ...content.motion.projects.map((item) => {
            const project = requireProject(projects, item.projectId);
            return {
              key: project.id,
              image: resolvePortfolioImage(item.image, projects, project.title),
              meta: `${ui.roleLabels[project.role]} · ${project.year}`,
              title: project.title,
              text: project.summary,
            };
          }),
          {
            key: "extra",
            image: { ...content.motion.extra.image, frame: "none" },
            meta: content.motion.extra.meta,
            title: content.motion.extra.title,
            text: content.motion.extra.text,
          },
        ]}
      />,
    );
  }

  addEntry({ key: "more-work", title: content.moreWorkTitle });
  addSlide(
    "more-work",
    <PdfMoreWork
      title={content.moreWorkTitle}
      items={(roleProfile?.deck.moreWork ?? content.moreWork).map(({ projectId, visual, context, showLinks }) => {
        const project = requireProject(projects, projectId);
        return {
          project,
          image: visual
            ? { ...portfolioVisuals[visual], frame: "none" }
            : coverImageOf(project),
          roleLabel: ui.roleLabels[project.role],
          context: context ?? project.context,
          links: showLinks ? projectLinks(project, []) : [],
        };
      })}
    />,
  );

  addEntry({ key: "contact", title: content.contactNavLabel });
  addSlide(
    "contact",
    <PdfContact
      title={ui.contact.title}
      introLines={ui.contact.introLines}
      availability={ui.contact.availability}
      email={ui.contact.email}
      website={website}
    />,
  );

  const contents = (
    <PdfContents
      title={content.contentsTitle}
      projectNumberLabel={content.projectNumberLabel}
      pageNumberLabel={content.pageNumberLabel}
      entries={contentsEntries}
    />
  );
  const method = roleProfile?.deck.method;
  const contentsSlide = method ? (
    <PdfMethod method={method} accentClassName={accentTextClasses[roleProfile?.accent ?? "yellow"]}>
      {contents}
    </PdfMethod>
  ) : (
    contents
  );

  return (
    <main
      className={`${pdfSans.variable} ${pdfMono.variable} flex flex-col items-center gap-10 bg-black py-10 font-sans print:gap-0 print:bg-canvas print:py-0`}
    >
      {slides.map((slide, index) => (
        <PdfSlide
          key={slide.key}
          pageLabel={`${content.pageNumberLabel} ${padded(index + 1)}`}
          footerLabel={footerLabel}
          footerLink={websitePath ? website : undefined}
          showFooter={slide.showFooter}
        >
          {index === contentsIndex ? contentsSlide : slide.children}
        </PdfSlide>
      ))}
    </main>
  );
}
