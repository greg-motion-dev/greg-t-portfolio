import type { DeckCallout, PortfolioStage } from "@/constants";
import PdfCalloutNumber from "@/components/portfolio/PdfCalloutNumber";
import PdfScreens from "@/components/portfolio/PdfScreens";
import PdfText from "@/components/portfolio/PdfText";

export interface PdfAnnotatedScreenProps {
  readonly stage: PortfolioStage;
  readonly callouts: readonly DeckCallout[];
  readonly calloutSide: "right" | "below";
  readonly accentClassName: string;
}

const layoutClasses = {
  right: { root: "flex items-center gap-12", list: "flex flex-1 flex-col gap-8", text: "text-[17px]" },
  below: { root: "flex flex-col gap-4", list: "grid grid-cols-4 gap-6", text: "text-[13px]" },
} as const satisfies Record<PdfAnnotatedScreenProps["calloutSide"], { root: string; list: string; text: string }>;

export default function PdfAnnotatedScreen({ stage, callouts, calloutSide, accentClassName }: PdfAnnotatedScreenProps) {
  const classes = layoutClasses[calloutSide];
  return (
    <div className={classes.root}>
      <div className="relative shrink-0" style={{ width: stage.width }}>
        <PdfScreens stage={stage} />
        {callouts.map((callout, index) => (
          <span
            key={callout.text}
            aria-hidden="true"
            className="absolute flex -translate-1/2"
            style={{ left: callout.x, top: callout.y }}
          >
            <PdfCalloutNumber value={index + 1} accentClassName={accentClassName} />
          </span>
        ))}
      </div>
      <ol className={classes.list}>
        {callouts.map((callout, index) => (
          <li key={callout.text} className="flex gap-3">
            <PdfCalloutNumber value={index + 1} accentClassName={accentClassName} />
            <PdfText text={callout.text} className={`leading-[1.4] text-ink ${classes.text}`} />
          </li>
        ))}
      </ol>
    </div>
  );
}
