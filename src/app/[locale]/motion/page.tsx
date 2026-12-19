import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  motionPortfolioContent,
  profile,
  type MotionCategory,
  type MotionCategoryId,
} from "@/constants";
import { localizeHref } from "@/i18n/config";
import { getLocale } from "@/i18n/getLocale";
import { getUi } from "@/i18n/getUi";
import LanguageList from "@/components/experience/LanguageList";
import HeroOrbit from "@/components/hero/HeroOrbit";
import OrbitHint from "@/components/hero/OrbitHint";
import OrbitStateProvider from "@/components/hero/OrbitStateProvider";
import Footer from "@/components/layout/Footer";
import MotionHeroLoop from "@/components/motion/MotionHeroLoop";
import MotionMediaGrid from "@/components/motion/MotionMediaGrid";
import MotionProjectSection from "@/components/motion/MotionProjectSection";
import MotionVideoSequence from "@/components/motion/MotionVideoSequence";
import { accentTextClasses } from "@/components/ui/accentClasses";
import CircleRevealLink from "@/components/ui/CircleRevealLink";
import ShapeMarker from "@/components/ui/ShapeMarker";
import Contact from "@/sections/Contact";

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
  return { title: motionPortfolioContent.documentTitle, description: motionPortfolioContent.description };
}

export default async function MotionPage() {
  await requireEnglish();
  const content = motionPortfolioContent;
  const ui = await getUi();
  const facts = [
    { title: content.formatsTitle, items: content.formats },
    { title: content.toolsTitle, items: content.tools },
  ];

  return (
    <>
      <header id="top" className="border-b border-white/10">
        <div className="mx-auto flex max-w-frame items-center px-5 py-5 md:px-10">
          <a
            href={localizeHref("en", "/")}
            className="focus-ring font-mono text-sm tracking-widest text-ink uppercase"
          >
            {profile.name}
          </a>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section
          aria-labelledby="motion-title"
          className="relative flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden px-5 py-16 md:px-10"
        >
          <OrbitStateProvider>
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
              <p className="pointer-events-auto mt-4 max-w-2xl text-sm text-pretty text-ink-muted md:mt-6 md:text-base">
                {content.intro}
              </p>
              <ul className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
                {content.categories.map((category) => (
                  <li key={category.label} className="flex items-center gap-3 font-mono text-xs tracking-widest text-ink uppercase">
                    <ShapeMarker shape={category.shape} className={`size-2.5 ${accentTextClasses[category.accent]}`} />
                    {category.label}
                  </li>
                ))}
              </ul>
              <div className="pointer-events-auto mt-10">
                <CircleRevealLink href="#work" label={content.ctaLabel} />
              </div>
            </div>
            <OrbitHint label={ui.hero.orbitHint} />
          </OrbitStateProvider>
        </section>

        <div id="work">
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
                    <p className="leading-relaxed text-pretty text-ink-muted">{piece.text}</p>
                  </div>
                  <MotionVideoSequence>
                    <MotionMediaGrid media={piece.media} columns={piece.columns} soundLabel={content.soundLabel} />
                  </MotionVideoSequence>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="principles-title" className="border-t border-white/10 py-16 md:py-24">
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
            <dl className="mt-16 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.title}>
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
              <div>
                <dt className={labelClasses}>{content.languagesTitle}</dt>
                <dd className="mt-4">
                  <LanguageList />
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
