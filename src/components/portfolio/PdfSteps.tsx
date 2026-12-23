import { portfolioVisuals, type DeckStep } from "@/constants";
import PdfCalloutNumber from "@/components/portfolio/PdfCalloutNumber";
import PdfDevice from "@/components/portfolio/PdfDevice";
import PdfText from "@/components/portfolio/PdfText";

export interface PdfStepsProps {
  readonly steps: readonly DeckStep[];
  readonly accentClassName: string;
}

const stepWidth = 325;

export default function PdfSteps({ steps, accentClassName }: PdfStepsProps) {
  return (
    <ol className="flex justify-between">
      {steps.map((step, index) => (
        <li key={step.visual} style={{ width: stepWidth }}>
          <div className="mb-4 flex h-[66px] gap-3">
            <PdfCalloutNumber value={index + 1} accentClassName={accentClassName} />
            <PdfText text={step.text} className="text-[14px] leading-[1.45] text-ink" />
          </div>
          <PdfDevice visual={portfolioVisuals[step.visual]} device="plain" width={stepWidth} />
        </li>
      ))}
    </ol>
  );
}
