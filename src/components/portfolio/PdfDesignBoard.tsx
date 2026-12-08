import {
  portfolioVisuals,
  type CaseStudyTopic,
  type PortfolioBoard,
  type PortfolioTopicPage,
} from "@/constants";
import PdfDevice from "@/components/portfolio/PdfDevice";
import PdfScreens from "@/components/portfolio/PdfScreens";

export interface PdfDesignBoardProps {
  readonly board: PortfolioBoard;
  readonly topics: readonly CaseStudyTopic[];
  readonly accentClassName: string;
}

const topicPageWidth = 325;

function TopicPages({
  pages,
  topics,
}: {
  readonly pages: readonly PortfolioTopicPage[];
  readonly topics: readonly CaseStudyTopic[];
}) {
  return (
    <ul className="grid grid-cols-3 gap-x-[21px] gap-y-9">
      {pages.map((page) => {
        const hex = topics.find((topic) => topic.name === page.topic)?.hex;
        return (
          <li key={page.topic}>
            <PdfDevice
              visual={portfolioVisuals[page.visual]}
              device="browser"
              width={topicPageWidth}
            />
            <div className="mt-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="size-4" style={{ backgroundColor: hex }} />
              <span className="text-[14px] font-bold text-ink">{page.topic}</span>
              <span className="ml-auto font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                {hex}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function PdfDesignBoard({ board, topics, accentClassName }: PdfDesignBoardProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h2 className="text-[32px] leading-none font-black tracking-tight text-ink uppercase">
        {board.title}
        <span className={accentClassName}>.</span>
      </h2>
      <div className="mt-6 flex min-h-0 flex-1 flex-col justify-center">
        {board.kind === "topics" ? (
          <TopicPages pages={board.pages} topics={topics} />
        ) : (
          <PdfScreens stage={board.stage} />
        )}
      </div>
    </div>
  );
}
