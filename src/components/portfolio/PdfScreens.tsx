import {
  portfolioVisuals,
  type PortfolioCaptionSide,
  type PortfolioStage,
} from "@/constants";
import PdfDevice from "@/components/portfolio/PdfDevice";

export interface PdfScreensProps {
  readonly stage: PortfolioStage;
  readonly domain?: string;
}

const captionClasses = {
  below: "mt-2",
  "below-end": "mt-2 text-right",
  left: "absolute top-0 right-full mr-4 whitespace-nowrap",
} as const satisfies Record<PortfolioCaptionSide, string>;

export default function PdfScreens({ stage, domain }: PdfScreensProps) {
  return (
    <div className="relative shrink-0" style={{ width: stage.width, height: stage.height }}>
      {stage.items.map((item) => (
        <figure
          key={item.visual}
          className="absolute"
          style={{ left: item.x, top: item.y, width: item.width }}
        >
          <PdfDevice
            visual={portfolioVisuals[item.visual]}
            device={item.device}
            width={item.width}
            domain={item.showDomain ? domain : undefined}
          />
          {item.caption ? (
            <figcaption
              className={`font-mono text-[11px] leading-snug tracking-wider text-ink-muted uppercase ${captionClasses[item.captionSide ?? "below"]}`}
            >
              {item.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
