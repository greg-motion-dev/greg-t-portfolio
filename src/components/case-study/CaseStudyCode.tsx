import type { CaseStudyCodeExcerpt } from "@/constants";

export interface CaseStudyCodeProps {
  readonly excerpt: CaseStudyCodeExcerpt;
}

export default function CaseStudyCode({ excerpt }: CaseStudyCodeProps) {
  return (
    <figure className="flex min-w-0 flex-col border border-white/10 bg-surface">
      <figcaption className="border-b border-white/10 px-5 py-3 font-mono text-xs tracking-wider text-ink-muted">
        {excerpt.file}
      </figcaption>
      <pre
        tabIndex={0}
        aria-label={excerpt.file}
        className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed [font-variant-ligatures:none] text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-yellow"
      >
        <code>{excerpt.lines.join("\n")}</code>
      </pre>
    </figure>
  );
}
