import type { ReactNode } from "react";
import type { DeckMethod } from "@/constants";
import PdfText from "@/components/portfolio/PdfText";

export interface PdfMethodProps {
  readonly method: DeckMethod;
  readonly accentClassName: string;
  readonly children: ReactNode;
}

export default function PdfMethod({ method, accentClassName, children }: PdfMethodProps) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-[1fr_400px] gap-16">
      <div>
        <h2 className="text-[32px] leading-none font-black tracking-tight text-ink uppercase">{method.title}</h2>
        <dl className="mt-8 flex flex-col gap-7">
          {method.points.map((point) => (
            <div key={point.label} className="border-t border-white/10 pt-4">
              <dt className={`text-[18px] leading-tight font-bold ${accentClassName}`}>{point.label}</dt>
              <dd className="mt-2">
                <PdfText text={point.text} className="text-[15px] leading-[1.5] text-ink" />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {children}
    </div>
  );
}
