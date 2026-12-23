import { portfolioVisuals, type DeckStep } from "@/constants";
import PdfCalloutNumber from "@/components/portfolio/PdfCalloutNumber";
import PdfDevice from "@/components/portfolio/PdfDevice";
import PdfText from "@/components/portfolio/PdfText";

export interface PdfStepsProps {
  readonly steps: readonly DeckStep[];
  readonly imageWidth?: number;
  readonly accentClassName: string;
}

const stepWidth = 325;

export default function PdfSteps({ steps, imageWidth = stepWidth, accentClassName }: PdfStepsProps) {
  return (
    <ol className="grid grid-cols-[repeat(3,auto)] justify-between gap-y-4">
      {steps.map((step, index) => (
        <li key={step.visual} className="row-span-2 grid grid-rows-subgrid" style={{ width: stepWidth }}>
          <div className="flex min-h-[66px] gap-3">
            <PdfCalloutNumber value={index + 1} accentClassName={accentClassName} />
            <PdfText text={step.text} className="text-[14px] leading-[1.45] text-ink" />
          </div>
          <PdfDevice visual={portfolioVisuals[step.visual]} device="plain" width={imageWidth} />
        </li>
      ))}
    </ol>
  );
}
