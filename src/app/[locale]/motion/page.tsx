import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  motionCvHref,
  motionIconHref,
  motionPortfolioContent,
  previewCards,
  type MotionCategory,
  type MotionCategoryId,
  type MotionPortfolioContent,
} from "@/constants";
import { getLocale } from "@/i18n/getLocale";
import { getUi } from "@/i18n/getUi";
import LanguageList from "@/components/experience/LanguageList";
import HeroCtaButton from "@/components/hero/HeroCtaButton";
import HeroOrbit from "@/components/hero/HeroOrbit";
import OrbitHint from "@/components/hero/OrbitHint";
import OrbitStateProvider from "@/components/hero/OrbitStateProvider";
import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import MotionHeroLoop from "@/components/motion/MotionHeroLoop";
import MotionMediaGrid from "@/components/motion/MotionMediaGrid";
import MotionProjectSection from "@/components/motion/MotionProjectSection";
import PdfLinks from "@/components/portfolio/PdfLinks";
import MotionVideoSequence from "@/components/motion/MotionVideoSequence";
import { accentTextClasses } from "@/components/ui/accentClasses";
import CircleRevealLink from "@/components/ui/CircleRevealLink";
import ShapeMarker from "@/components/ui/ShapeMarker";
import { sharePreview } from "@/lib/sharePreview";
import Contact from "@/sections/Contact";

const motionTrackedSectionIds = ["work", "formats", "method", "contact"];

const labelClasses = "font-mono text-xs tracking-widest text-ink-muted uppercase";
const sectionTitleClasses =
  "text-hero font-black tracking-tight [word-spacing:0.15em] text-ink uppercase md:text-hero-lg";

interface PieceMarkerProps {
  readonly categoryId: MotionCategoryId;
  readonly categories: readonly MotionCategory[];
}

function PieceMarker({ categoryId, categories }: PieceMarkerProps) {
  const category = categories.find((item) => item.id === categoryId);
  return category ? (
    <ShapeMarker shape={category.shape} className={`size-2.5 ${accentTextClasses[category.accent]}`} />
  ) : null;
}

async function requireEnglish(): Promise<void> {
  if ((await getLocale()) !== "en") {
    notFound();
  }
}

export async function generateMetadata(): Promise<Metadata> {
  await requireEnglish();
  const { meta } = await getUi();
  return {
    title: motionPortfolioContent.documentTitle,
    description: motionPortfolioContent.description,
    alternates: { canonical: previewCards.motion.path, languages: {} },
    icons: { icon: [{ url: motionIconHref, type: "image/svg+xml" }] },
    ...sharePreview({
      title: motionPortfolioContent.documentTitle,
      description: motionPortfolioContent.description,
      locale: meta.openGraphLocale,
      image: previewCards.motion.image,
    }),
  };
}

export default async function MotionPage() {
  await requireEnglish();
  const content: MotionPortfolioContent = motionPortfolioContent;
  const ui = await getUi();
  const facts = [
    { id: "formats", title: content.formatsTitle, items: content.formats },
    { id: "tools", title: content.toolsTitle, items: content.tools },
  ];

  return (
    <>
      <NavBar
        items={content.nav}
        trackedIds={motionTrackedSectionIds}
        homeHref="/motion#top"
        languageSwitch={false}
      />

      <main id="main" className="flex-1">
        <section
          aria-labelledby="motion-title"
          className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 pt-[calc(var(--spacing-nav)+4rem)] pb-16 md:px-10 tablet:min-h-0 tablet:pt-45"
        >
          <OrbitStateProvider tints={["pink", "yellow", "teal"]}>
            <div className="pointer-events-none relative z-10 flex max-w-4xl flex-col items-center text-center">
              <div className="relative">
                <HeroOrbit />
                <div className="relative -z-20 size-33 shrink-0 rounded-full bg-surface md:size-49.5 hero-xl:size-[16.0875rem]">
                  {content.heroLoop ? <MotionHeroLoop /> : null}
                </div>
              </div>
              <p className="pointer-events-auto mt-12 font-mono text-sm tracking-widest text-brand-pink uppercase md:mt-20">
                {content.label}
              </p>
              <h1
                id="motion-title"
                className="pointer-events-auto mt-4 text-[1.75rem] leading-tight font-extrabold text-balance text-ink md:text-[2.875rem] md:leading-[1.15]"
              >
                {content.role}
              </h1>
              <p className="pointer-events-auto mt-4 max-w-2xl text-sm text-ink-muted md:mt-6 md:text-base">
                {content.intro.split("\n").map((line) => (
                  <span key={line} className="block text-balance">
                    {line}{" "}
                  </span>
                ))}
              </p>
              <ul className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
                {content.categories.map((category) => (
                  <li key={category.label} className="flex items-center gap-3 font-mono text-xs tracking-widest text-ink uppercase">
                    <ShapeMarker shape={category.shape} className={`size-2.5 ${accentTextClasses[category.accent]}`} />
                    {category.label}
                  </li>
                ))}
              </ul>
              <div className="pointer-events-auto mt-10 flex flex-col items-center gap-4 sm:flex-row">
                <CircleRevealLink href="#work" label={content.ctaLabel} />
                {ui.hero.ctas.flatMap((cta) =>
                  cta.id === "resume" && cta.status === "available"
                    ? [<HeroCtaButton key={cta.id} cta={{ ...cta, href: motionCvHref }} />]
                    : [],
                )}
              </div>
            </div>
            <OrbitHint label={ui.hero.orbitHint} />
          </OrbitStateProvider>
        </section>

        <div id="work" className="scroll-mt-nav">
          {content.projects.map((project, index) => (
            <MotionProjectSection key={project.id} project={project} index={index + 1} content={content} />
          ))}
        </div>

        <section aria-labelledby="small-pieces-title" className="border-t border-white/10 py-16 md:py-24">
          <div className="mx-auto max-w-frame px-5 md:px-10">
            <h2 id="small-pieces-title" className={sectionTitleClasses}>
              {content.smallPiecesTitle}
            </h2>
            <div className="mt-12 flex flex-col gap-16">
              {content.smallPieces.map((piece) => (
                <div key={piece.id} className="flex flex-col gap-8">
                  <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                    <div>
                      <h3 className="flex items-center gap-3 text-xl font-bold text-ink">
                        <PieceMarker categoryId={piece.category} categories={content.categories} />
                        {piece.title}
                      </h3>
                      <p className={`mt-2 ${labelClasses}`}>{piece.meta}</p>
                    </div>
                    <div>
                      <p className="leading-relaxed text-pretty text-ink-muted">{piece.text}</p>
                      {piece.links ? (
                        <PdfLinks links={piece.links.map((link) => ({ ...link, destination: "external" }))} />
                      ) : null}
                    </div>
                  </div>
                  <MotionVideoSequence>
                    <MotionMediaGrid media={piece.media} columns={piece.columns} soundLabel={content.soundLabel} />
                  </MotionVideoSequence>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="formats" aria-label={`${content.formatsTitle}, ${content.toolsTitle}`} className="border-t border-white/10 py-16 md:py-24">
          <div className="mx-auto max-w-frame px-5 md:px-10">
            <dl className="grid grid-cols-2 gap-10 md:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.id} id={fact.id === "formats" ? undefined : fact.id} className="scroll-mt-nav">
                  <dt className={labelClasses}>{fact.title}</dt>
                  <dd className="mt-4">
                    <ul className="flex flex-col gap-2 text-ink">
                      {fact.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
              <div className="col-span-2 md:col-span-1">
                <dt className={labelClasses}>{content.languagesTitle}</dt>
                <dd className="mt-4">
                  <LanguageList />
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="method" aria-labelledby="principles-title" className="border-t border-white/10 py-16 md:py-24">
          <div className="mx-auto max-w-frame px-5 md:px-10">
            <h2 id="principles-title" className={sectionTitleClasses}>
              {content.principlesTitle}
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {content.principles.map((principle, index) => (
                <li key={principle.title}>
                  <p className="font-mono text-sm text-brand-pink">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-xl font-bold text-ink">{principle.title}</h3>
                  <p className="mt-3 leading-relaxed text-pretty text-ink-muted">{principle.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-16 text-ink-muted">
              {content.designEngineerLink.lead}{" "}
              <Link href={content.designEngineerLink.homeHref} className="focus-ring text-ink underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-ink">
                {content.designEngineerLink.homeLabel}
              </Link>
            </p>
          </div>
        </section>

        <Contact />
      </main>
      <Footer currentDiscipline="motion" />
    </>
  );
}
