import { disciplineAccent, type Project } from "@/constants";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfFramedImage from "@/components/portfolio/PdfFramedImage";
import { accentTextClasses } from "@/components/ui/accentClasses";

export interface PdfMoreWorkItem {
  readonly project: Project;
  readonly image: ResolvedPortfolioImage;
  readonly roleLabel: string;
}

export interface PdfMoreWorkProps {
  readonly title: string;
  readonly items: readonly PdfMoreWorkItem[];
}

export default function PdfMoreWork({ title, items }: PdfMoreWorkProps) {
  return (
    <>
      <h2 className="text-[32px] leading-none font-black tracking-tight text-ink uppercase">
        {title}
      </h2>
      <ul className="mt-6 grid min-h-0 flex-1 grid-cols-4 grid-rows-2 gap-x-[6mm] gap-y-[5mm]">
        {items.map((item) => (
          <li key={item.project.id} className="flex min-h-0 flex-col">
            <div className="min-h-0 flex-1">
              <PdfFramedImage image={item.image} sizes="300px" fill />
            </div>
            <p
              className={`mt-2 font-mono text-[11px] tracking-widest uppercase ${accentTextClasses[disciplineAccent[item.project.discipline]]}`}
            >
              {item.roleLabel} · {item.project.year}
            </p>
            <h3 className="mt-0.5 text-[14px] leading-snug font-bold text-balance text-ink">
              {item.project.title}
            </h3>
          </li>
        ))}
      </ul>
    </>
  );
}
