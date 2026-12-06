import type { CaseStudyBlock, CaseStudySection, CaseStudyTopic } from "@/constants";
import CaseStudyFigures from "@/components/case-study/CaseStudyFigures";
import CaseStudyImage from "@/components/case-study/CaseStudyImage";

export interface PdfDesignBoardProps {
  readonly section: CaseStudySection;
  readonly accentClassName: string;
}

interface TitledBlock {
  readonly heading: string | undefined;
  readonly block: CaseStudyBlock;
}

function titledBlocks(blocks: readonly CaseStudyBlock[]): readonly TitledBlock[] {
  let heading: string | undefined;
  const result: TitledBlock[] = [];
  for (const block of blocks) {
    if (block.kind === "subheading") {
      heading = block.text;
    } else if (block.kind === "figures" || block.kind === "topics") {
      result.push({ heading, block });
    }
  }
  return result;
}

function TopicGrid({ topics }: { readonly topics: readonly CaseStudyTopic[] }) {
  return (
    <ul className="grid grid-cols-3 auto-rows-fr gap-px border border-white/10 bg-white/10">
      {topics.map((topic) => (
        <li key={topic.name} className="flex flex-col bg-canvas">
          <div
            className="relative aspect-[1440/420] shrink-0"
            style={{ backgroundColor: topic.hex }}
          >
            <CaseStudyImage
              image={topic.banner}
              alt=""
              sizes="220px"
              className="absolute inset-0 h-full w-full object-cover mix-blend-multiply"
            />
          </div>
          <div className="flex flex-1 flex-col gap-1 p-3">
            <p className="min-h-[2lh] text-[13px] leading-snug font-bold text-balance text-ink">
              {topic.name}
            </p>
            <div className="mt-auto flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                {topic.hex}
              </p>
              <div className="shrink-0 bg-ink px-1.5 py-1">
                <CaseStudyImage image={topic.logo} alt="" sizes="80px" className="h-5 w-auto" />
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function BoardHeading({
  text,
  accentClassName,
}: {
  readonly text: string;
  readonly accentClassName: string;
}) {
  return (
    <h3 className="flex items-center gap-3 text-[15px] font-black tracking-tight text-ink uppercase">
      <span aria-hidden="true" className={`h-px w-6 bg-current ${accentClassName}`} />
      {text}
    </h3>
  );
}

function BoardBlock({
  entry,
  accentClassName,
  showHeading,
}: {
  readonly entry: TitledBlock;
  readonly accentClassName: string;
  readonly showHeading: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      {showHeading && entry.heading ? (
        <BoardHeading text={entry.heading} accentClassName={accentClassName} />
      ) : null}
      {entry.block.kind === "topics" ? (
        <TopicGrid topics={entry.block.topics} />
      ) : entry.block.kind === "figures" ? (
        <CaseStudyFigures layout={entry.block.layout} figures={entry.block.figures} />
      ) : null}
    </div>
  );
}

export default function PdfDesignBoard({ section, accentClassName }: PdfDesignBoardProps) {
  const entries = titledBlocks(section.blocks).filter(
    (entry) =>
      entry.block.kind === "topics" ||
      (entry.block.kind === "figures" &&
        entry.block.layout !== "phones" &&
        entry.block.layout !== "grid"),
  );
  const topics = entries.filter((entry) => entry.block.kind === "topics");
  const figures = entries.filter((entry) => entry.block.kind === "figures");
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h2 className="text-[32px] leading-none font-black tracking-tight text-ink uppercase">
        {section.title}
        <span className={accentClassName}>.</span>
      </h2>
      <div className="mt-6 grid min-h-0 flex-1 grid-cols-[42%_minmax(0,1fr)] gap-[10mm]">
        <div className="flex min-h-0 flex-col gap-5">
          {figures.map((entry, index) => (
            <BoardBlock
              key={`figures-${index}`}
              entry={entry}
              accentClassName={accentClassName}
              showHeading={entry.heading !== figures[index - 1]?.heading}
            />
          ))}
        </div>
        <div className="flex min-h-0 flex-col gap-5">
          {topics.map((entry, index) => (
            <BoardBlock
              key={`topics-${index}`}
              entry={entry}
              accentClassName={accentClassName}
              showHeading
            />
          ))}
        </div>
      </div>
    </div>
  );
}
