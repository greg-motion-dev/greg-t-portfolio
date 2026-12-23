import type { DeckFact } from "@/constants";
import PdfText from "@/components/portfolio/PdfText";

export interface PdfFactsProps {
  readonly facts: readonly DeckFact[];
  readonly accentClassName: string;
  readonly direction: "row" | "column";
}

const directionClasses = {
  row: "grid auto-cols-fr grid-flow-col gap-8",
  column: "flex flex-col gap-5",
} as const satisfies Record<PdfFactsProps["direction"], string>;

export default function PdfFacts({ facts, accentClassName, direction }: PdfFactsProps) {
  return (
    <dl className={directionClasses[direction]}>
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className={`font-mono text-[12px] tracking-widest uppercase ${accentClassName}`}>{fact.label}</dt>
          <dd className="mt-1.5">
            <PdfText text={fact.text} className="text-[14px] leading-[1.45] text-ink" />
          </dd>
        </div>
      ))}
    </dl>
  );
}
