import type { CaseStudyFigure as CaseStudyFigureData } from "@/constants";
import CaseStudyImage from "@/components/case-study/CaseStudyImage";

export interface CaseStudyFigureProps {
  readonly figure: CaseStudyFigureData;
  readonly sizes: string;
  readonly frameClassName?: string;
  readonly imageClassName?: string;
}

const surfaceClasses = {
  paper: "bg-ink px-6 py-10 md:py-14",
  plain: "bg-surface",
} as const;

const surfaceImageClasses = {
  paper: "mx-auto max-w-xs",
  plain: "",
} as const;

export default function CaseStudyFigure({
  figure,
  sizes,
  frameClassName,
  imageClassName,
}: CaseStudyFigureProps) {
  const surface = figure.surface ?? "plain";
  return (
    <figure className="flex flex-col gap-3">
      <div
        className={`overflow-hidden border border-white/10 ${surfaceClasses[surface]} ${frameClassName ?? ""}`}
      >
        <CaseStudyImage
          image={figure.image}
          alt={figure.alt}
          sizes={sizes}
          className={`h-auto w-full ${surfaceImageClasses[surface]} ${imageClassName ?? ""}`}
        />
      </div>
      {figure.caption ? (
        <figcaption className="font-mono text-xs tracking-wider text-ink-muted uppercase">
          {figure.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
