import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfFramedImage from "@/components/portfolio/PdfFramedImage";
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
  readonly intro: string;
  readonly items: readonly PdfMotionItem[];
}

export default function PdfMotion({ title, intro, items }: PdfMotionProps) {
  return (
    <>
      <div className="flex items-end justify-between gap-[10mm]">
        <h2 className="text-[32px] leading-none font-black tracking-tight text-ink uppercase">
          {title}
        </h2>
        <p className="max-w-[150mm] text-[13.5px] leading-[1.45] text-pretty text-ink-muted">
          {intro}
        </p>
      </div>
      <ul className="mt-6 grid min-h-0 flex-1 grid-cols-4 gap-[6mm]">
        {items.map((item) => (
          <li key={item.key} className="flex min-h-0 flex-col">
            <div className="h-[46mm] shrink-0">
              <PdfFramedImage image={item.image} sizes="320px" fill />
            </div>
            <p className="mt-3 font-mono text-[11px] tracking-widest text-brand-pink uppercase">
              {item.meta}
            </p>
            <h3 className="mt-1 text-[16px] font-bold text-balance text-ink">{item.title}</h3>
            <PdfText text={item.text} className="mt-1 text-[12px] leading-[1.5] text-ink-muted" />
          </li>
        ))}
      </ul>
    </>
  );
}
