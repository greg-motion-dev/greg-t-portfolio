import type { CaseStudyFigure as CaseStudyFigureData, CaseStudyFigureLayout } from "@/constants";
import CaseStudyFigure from "@/components/case-study/CaseStudyFigure";

export interface CaseStudyFiguresProps {
  readonly layout: CaseStudyFigureLayout;
  readonly figures: readonly CaseStudyFigureData[];
}

const halfWidthSizes = "(min-width: 768px) 50vw, 100vw";

const layoutClasses = {
  single: "grid gap-8",
  phones: "grid max-w-2xl grid-cols-2 gap-6 md:gap-10",
  grid: "grid gap-8 md:grid-cols-2",
  row: "grid gap-8 md:grid-cols-2",
} as const satisfies Record<CaseStudyFigureLayout, string>;

const layoutSizes = {
  single: "(min-width: 1280px) 900px, 100vw",
  phones: "(min-width: 768px) 320px, 50vw",
  grid: halfWidthSizes,
  row: halfWidthSizes,
} as const satisfies Record<CaseStudyFigureLayout, string>;

const phoneFrameClasses = "aspect-[9/19] rounded-[1.5rem]";
const phoneImageClasses = "h-full object-cover object-top";

export default function CaseStudyFigures({ layout, figures }: CaseStudyFiguresProps) {
  const isPhone = layout === "phones";
  return (
    <div className={layoutClasses[layout]}>
      {figures.map((figure) => (
        <CaseStudyFigure
          key={figure.image}
          figure={figure}
          sizes={layoutSizes[layout]}
          frameClassName={isPhone ? phoneFrameClasses : undefined}
          imageClassName={isPhone ? phoneImageClasses : undefined}
        />
      ))}
    </div>
  );
}
