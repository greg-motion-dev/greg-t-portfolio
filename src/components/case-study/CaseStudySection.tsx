import type { CaseStudySection as CaseStudySectionData } from "@/constants";
import CaseStudyBlock from "@/components/case-study/CaseStudyBlock";

export interface CaseStudySectionProps {
  readonly section: CaseStudySectionData;
  readonly index: number;
  readonly accentClassName: string;
}

export default function CaseStudySection({
  section,
  index,
  accentClassName,
}: CaseStudySectionProps) {
  const titleId = `case-study-${section.id}`;
  return (
    <section aria-labelledby={titleId} className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:px-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className={`font-mono text-sm tracking-widest ${accentClassName}`}>
            {String(index + 1).padStart(2, "0")}
          </p>
          <h2
            id={titleId}
            className="mt-3 text-3xl font-black tracking-tight break-words hyphens-auto text-ink uppercase"
          >
            {section.title}
          </h2>
        </div>
        <div className="flex min-w-0 flex-col gap-8">
          {section.blocks.map((block, blockIndex) => (
            <CaseStudyBlock
              key={`${section.id}-${blockIndex}`}
              block={block}
              accentClassName={accentClassName}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
