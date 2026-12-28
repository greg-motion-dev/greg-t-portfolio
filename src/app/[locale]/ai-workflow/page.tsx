import type { Metadata } from "next";
import Link from "next/link";
import { aiWorkflowContent, designEngineerIconHref } from "@/constants";
import CaseStudySection from "@/components/case-study/CaseStudySection";
import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import ProjectLinkArrow from "@/components/projects/ProjectLinkArrow";
import { accentTextClasses } from "@/components/ui/accentClasses";
import { uiFor } from "@/i18n/getUi";
import { requireEnglish } from "@/lib/roleProfilePage";
import { sharePreview } from "@/lib/sharePreview";

export async function generateMetadata(): Promise<Metadata> {
  await requireEnglish();
  const { meta } = uiFor("en");
  const title = `${aiWorkflowContent.title} | Greg Telakis`;
  const description = aiWorkflowContent.closing;
  return {
    title,
    description,
    alternates: { canonical: aiWorkflowContent.path, languages: {} },
    icons: { icon: [{ url: designEngineerIconHref, type: "image/svg+xml" }] },
    ...sharePreview({ title, description, locale: meta.openGraphLocale, image: meta.previewImage }),
  };
}

export default async function AiWorkflowPage() {
  await requireEnglish();
  const { title, lead, linkLabel, sections, closing, profilesTitle, profileLinks } = aiWorkflowContent;
  return (
    <>
      <NavBar languageSwitch={false} />
      <main id="main" className="flex-1 pt-nav">
        <article>
          <header className="mx-auto max-w-6xl px-5 pt-16 pb-20 md:px-10 md:pt-24">
            <p className="font-mono text-sm tracking-widest text-brand-yellow uppercase">{linkLabel}</p>
            <h1 className="mt-4 max-w-4xl text-hero font-black tracking-tight text-balance text-ink uppercase md:text-hero-lg">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink-muted">{lead}</p>
          </header>
          {sections.map((section, index) => (
            <CaseStudySection
              key={section.id}
              section={section}
              index={index}
              accentClassName={accentTextClasses.yellow}
            />
          ))}
          <div className="border-t border-white/10">
            <p className="mx-auto max-w-6xl px-5 py-20 text-3xl leading-tight font-black tracking-tight text-balance text-ink md:px-10 md:py-28 md:text-5xl">
              {closing}
            </p>
          </div>
        </article>
        <nav aria-labelledby="ai-workflow-profiles" className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-10">
            <h2 id="ai-workflow-profiles" className="font-mono text-xs tracking-widest text-ink-muted uppercase">
              {profilesTitle}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
              {profileLinks.map(({ name, link }) => (
                <li key={link}>
                  <Link
                    href={link}
                    className="group/link focus-ring inline-flex items-center gap-3 font-mono text-sm tracking-widest text-ink uppercase"
                  >
                    {name}
                    <ProjectLinkArrow trigger="card" destination="internal" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </main>
      <Footer />
    </>
  );
}
