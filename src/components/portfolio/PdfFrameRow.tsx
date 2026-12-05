import type { CSSProperties } from "react";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfFramedImage, { chromeOf, contentRatioOf } from "@/components/portfolio/PdfFramedImage";

export interface PdfFrameRowItem {
  readonly image: ResolvedPortfolioImage;
  readonly caption?: string;
  readonly domain?: string;
}

export type PdfFrameRowAlign = "start" | "center" | "end";

export interface PdfFrameRowProps {
  readonly items: readonly PdfFrameRowItem[];
  readonly sizes: string;
  readonly align?: PdfFrameRowAlign;
}

interface RowStyle extends CSSProperties {
  readonly "--frame-height": string;
}

const gapPx = 20;
const captionPx = 40;

const alignClasses = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
} as const satisfies Record<PdfFrameRowAlign, string>;

const captionClasses = "font-mono text-[11px] tracking-wider text-pretty text-ink-muted uppercase";

export default function PdfFrameRow({ items, sizes, align = "start" }: PdfFrameRowProps) {
  const measured = items.map((item) => ({
    item,
    ratio: contentRatioOf(item.image),
    chrome: chromeOf(item.image.frame),
  }));
  const ratioSum = measured.reduce((sum, entry) => sum + entry.ratio, 0);
  const fixedWidth =
    gapPx * (items.length - 1) +
    measured.reduce(
      (sum, entry) => sum + entry.chrome.horizontal - entry.chrome.vertical * entry.ratio,
      0,
    );
  const hasCaptions = items.some((item) => item.caption !== undefined);
  const style: RowStyle = {
    "--frame-height": `min(calc(100cqh - ${hasCaptions ? captionPx : 0}px), calc((100cqw - ${fixedWidth.toFixed(2)}px) / ${ratioSum.toFixed(4)}))`,
  };
  return (
    <div
      className={`flex h-full w-full justify-center [container-type:size] ${alignClasses[align]}`}
    >
      <div className="flex items-start" style={{ ...style, gap: `${gapPx}px` }}>
        {measured.map(({ item, ratio, chrome }) => {
          const width = `calc((var(--frame-height) - ${chrome.vertical}px) * ${ratio.toFixed(4)} + ${chrome.horizontal}px)`;
          return (
            <figure key={item.image.src} className="flex flex-col gap-2" style={{ width }}>
              <PdfFramedImage image={item.image} sizes={sizes} domain={item.domain} width={width} />
              {item.caption ? (
                <figcaption className={captionClasses}>{item.caption}</figcaption>
              ) : null}
            </figure>
          );
        })}
      </div>
    </div>
  );
}
