import type { CaseStudyBlock as CaseStudyBlockData } from "@/constants";
import CaseStudyCode from "@/components/case-study/CaseStudyCode";
import CaseStudyFigures from "@/components/case-study/CaseStudyFigures";
import CaseStudyPalette from "@/components/case-study/CaseStudyPalette";
import CaseStudyPoints from "@/components/case-study/CaseStudyPoints";
import CaseStudyStats from "@/components/case-study/CaseStudyStats";
import CaseStudyTopics from "@/components/case-study/CaseStudyTopics";

export interface CaseStudyBlockProps {
  readonly block: CaseStudyBlockData;
  readonly accentClassName: string;
}

export default function CaseStudyBlock({ block, accentClassName }: CaseStudyBlockProps) {
  switch (block.kind) {
    case "paragraphs":
      return (
        <div className="flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-ink-muted">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      );
    case "points":
      return <CaseStudyPoints points={block.points} />;
    case "palette":
      return <CaseStudyPalette swatches={block.swatches} />;
    case "code":
      return <CaseStudyCode excerpt={block.excerpt} />;
    case "subheading":
      return <h3 className="pt-6 text-2xl font-bold tracking-tight text-ink">{block.text}</h3>;
    case "figures":
      return <CaseStudyFigures layout={block.layout} figures={block.figures} />;
    case "topics":
      return <CaseStudyTopics topics={block.topics} />;
    case "stats":
      return <CaseStudyStats stats={block.stats} accentClassName={accentClassName} />;
  }
}
