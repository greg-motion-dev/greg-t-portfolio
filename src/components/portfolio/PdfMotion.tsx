import { Fragment } from "react";
import type { PortfolioTextPart } from "@/constants";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfDevice from "@/components/portfolio/PdfDevice";
import PdfText from "@/components/portfolio/PdfText";

export interface PdfMotionItem {
  readonly key: string;
  readonly image: ResolvedPortfolioImage;
  readonly meta: string;
  readonly title: string;
  readonly text: string;
}

export interface PdfMotionProps {
  readonly title: string;
  readonly intro: readonly PortfolioTextPart[];
  readonly items: readonly PdfMotionItem[];
}

const imageWidth = 290;

export default function PdfMotion({ title, intro, items }: PdfMotionProps) {
  return (
    <>
      <div className="flex items-end justify-between gap-[10mm]">
        <h2 className="text-[32px] leading-none font-black tracking-tight text-ink uppercase">
          {title}
        </h2>
        <p className="max-w-[150mm] text-[14px] leading-[1.5] text-pretty text-ink-muted">
          {intro.map((part, index) =>
            part.highlight ? (
              <strong key={index} className="font-bold whitespace-nowrap text-brand-pink">
                {part.text}
              </strong>
            ) : (
              <Fragment key={index}>{part.text}</Fragment>
            ),
          )}
        </p>
      </div>
      <ul className="grid min-h-0 flex-1 grid-cols-2 content-evenly gap-x-[21px]">
        {items.map((item) => (
          <li key={item.key} className="flex gap-4">
            <div className="shrink-0">
              <PdfDevice visual={item.image} device="plain" width={imageWidth} />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-wider text-brand-pink uppercase">
                {item.meta}
              </p>
              <h3 className="mt-1 text-[16px] leading-snug font-bold text-balance text-ink">
                {item.title}
              </h3>
              <PdfText
                text={item.text}
                className="mt-1.5 text-[13.5px] leading-[1.45] text-ink-muted"
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
