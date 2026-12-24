import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, disciplineAccent, englishOnlyCaseStudies, previewCards, roleProfiles } from "@/constants";
import { localizeHref } from "@/i18n/config";
import { caseStudyFor, projectsFor } from "@/i18n/content";
import { getLocale } from "@/i18n/getLocale";
import { getUi } from "@/i18n/getUi";
import { getAlternates } from "@/i18n/metadata";
import CaseStudyEnd from "@/components/case-study/CaseStudyEnd";
import CaseStudyHeader from "@/components/case-study/CaseStudyHeader";
import CaseStudySection from "@/components/case-study/CaseStudySection";
import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import { accentTextClasses } from "@/components/ui/accentClasses";
import { displayDomain } from "@/lib/displayDomain";
import { roleProfileNavItems } from "@/lib/roleProfilePage";
import { sharePreview } from "@/lib/sharePreview";

export function generateStaticParams(): { id: string }[] {
  return [...caseStudies, ...englishOnlyCaseStudies].map((caseStudy) => ({ id: caseStudy.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/work/[id]">): Promise<Metadata> {
  const { id } = await params;
  const locale = await getLocale();
  const caseStudy = caseStudyFor(locale, id);
  if (caseStudy === undefined) {
    return {};
  }
  const project = projectsFor(locale).find((entry) => entry.id === caseStudy.projectId);
  const roleProfileId = caseStudy.roleProfileId ?? project?.roleProfileId;
  const title = `${caseStudy.content.title} | Greg Telakis`;
  const description = caseStudy.content.metaDescription;
  const { meta } = await getUi();
  const page = {
    title,
    description,
    ...sharePreview({
      title,
      description,
      locale: meta.openGraphLocale,
      image: roleProfileId ? previewCards[roleProfileId].image : meta.previewImage,
    }),
  };
  if (roleProfileId) {
    return {
      ...page,
      alternates: { canonical: `/work/${caseStudy.id}`, languages: {} },
      icons: { icon: [{ url: roleProfiles[roleProfileId].iconHref, type: "image/svg+xml" }] },
    };
  }
  return {
    ...page,
    alternates: await getAlternates(`/work/${caseStudy.id}`),
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/work/[id]">) {
  const { id } = await params;
  const locale = await getLocale();
  const caseStudy = caseStudyFor(locale, id);
  const project = projectsFor(locale).find((entry) => entry.id === caseStudy?.projectId);
  if (caseStudy === undefined || project === undefined) {
    notFound();
  }

  const ui = await getUi();
  const accentClassName = accentTextClasses[disciplineAccent[project.discipline]];
  const roleProfileId = caseStudy.roleProfileId ?? project.roleProfileId;
  const homePath = roleProfileId ? roleProfiles[roleProfileId].path : "/";
  const backHref = localizeHref(locale, `${homePath}#work-${project.id}`);
  const liveLink = project.links.find((link) => link.kind === "live");

  return (
    <>
      {roleProfileId ? (
        <NavBar items={roleProfileNavItems(roleProfileId)} homeHref={`${homePath}#about`} languageSwitch={false} />
      ) : (
        <NavBar />
      )}
      <main id="main" className="flex-1 pt-nav">
        <article>
          <CaseStudyHeader
            content={caseStudy.content}
            labels={ui.caseStudy}
            year={project.year}
            backHref={backHref}
            domain={liveLink ? displayDomain(liveLink.href) : undefined}
            accentClassName={accentClassName}
          />
          {caseStudy.content.sections.map((section, index) => (
            <CaseStudySection
              key={section.id}
              section={section}
              index={index}
              accentClassName={accentClassName}
            />
          ))}
          <CaseStudyEnd
            links={project.links}
            backHref={backHref}
            backLabel={ui.caseStudy.backLabel}
          />
        </article>
      </main>
      <Footer />
    </>
  );
}
