import Link from "next/link";
import type { CaseStudyContent, CaseStudyUiContent } from "@/constants";
import BrowserFrame from "@/components/projects/BrowserFrame";
import CaseStudyImage from "@/components/case-study/CaseStudyImage";

export interface CaseStudyHeaderProps {
  readonly content: CaseStudyContent;
  readonly labels: CaseStudyUiContent;
  readonly year: string;
  readonly backHref: string;
  readonly domain: string | undefined;
  readonly accentClassName: string;
}

export default function CaseStudyHeader({
  content,
  labels,
  year,
  backHref,
  domain,
  accentClassName,
}: CaseStudyHeaderProps) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-16 pb-20 md:px-10 md:pt-24">
      <Link
        href={backHref}
        className="focus-ring inline-flex items-center gap-3 font-mono text-xs tracking-widest text-ink-muted uppercase transition-colors hover:text-ink motion-reduce:transition-none"
      >
        <span aria-hidden="true">←</span>
        {labels.backLabel}
      </Link>
      <p className={`mt-12 font-mono text-sm tracking-widest uppercase ${accentClassName}`}>
        {labels.eyebrow} · {year}
      </p>
      <h1 className="mt-4 text-hero font-black tracking-tight text-ink uppercase md:text-hero-lg">
        {content.title}
      </h1>
      <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink-muted">{content.lead}</p>
      <dl
        aria-label={labels.factsLabel}
        className="mt-12 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5"
      >
        {content.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2 bg-canvas p-5">
            <dt className="font-mono text-xs tracking-widest text-ink-muted uppercase">
              {fact.label}
            </dt>
            <dd className="text-sm text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
      {content.cover ? (
        <BrowserFrame domain={domain} className="mt-16">
          <CaseStudyImage
            image={content.cover.image}
            alt={content.cover.alt}
            sizes="(min-width: 1280px) 1100px, 100vw"
            priority
            className="h-auto w-full"
          />
        </BrowserFrame>
      ) : null}
    </header>
  );
}
