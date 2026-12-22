import { disciplineAccent, type Project } from "@/constants";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfDevice from "@/components/portfolio/PdfDevice";
import { accentTextClasses } from "@/components/ui/accentClasses";

export interface PdfMoreWorkItem {
  readonly project: Project;
  readonly image: ResolvedPortfolioImage;
  readonly roleLabel: string;
  readonly context: string | undefined;
}

export interface PdfMoreWorkProps {
  readonly title: string;
  readonly items: readonly PdfMoreWorkItem[];
}

const cardWidth = 390;

export default function PdfMoreWork({ title, items }: PdfMoreWorkProps) {
  return (
    <div className="flex min-h-0 flex-1 justify-between">
      <h2 className="max-w-[170px] text-[32px] leading-none font-black tracking-tight text-ink uppercase">
        {title}
      </h2>
      <ul className="grid grid-cols-[390px_390px] content-between gap-x-[26px]">
        {items.map((item) => (
          <li key={item.project.id}>
            <PdfDevice
              visual={item.image}
              device={item.image.frame === "browser" ? "browser" : "plain"}
              width={cardWidth}
            />
            <p
              className={`mt-2.5 font-mono text-[11px] ${accentTextClasses[disciplineAccent[item.project.discipline]]}`}
            >
              {[item.roleLabel, item.project.year, item.context].filter(Boolean).join(" · ")}
            </p>
            <h3 className="mt-0.5 text-[15px] leading-snug font-bold text-ink">
              {item.project.title}
            </h3>
          </li>
        ))}
      </ul>
    </div>
  );
}
