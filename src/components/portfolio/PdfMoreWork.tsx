import { disciplineAccent, type Project } from "@/constants";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfLinks, { type PdfLink } from "@/components/portfolio/PdfLinks";
import PdfDevice from "@/components/portfolio/PdfDevice";
import { accentTextClasses } from "@/components/ui/accentClasses";

export interface PdfMoreWorkItem {
  readonly project: Project;
  readonly image: ResolvedPortfolioImage;
  readonly roleLabel: string;
  readonly context: string | undefined;
  readonly links: readonly PdfLink[];
}

export interface PdfMoreWorkProps {
  readonly title: string;
  readonly items: readonly PdfMoreWorkItem[];
}

const pairLayout = {
  cardWidth: 390,
  root: "justify-between",
  title: "max-w-[170px]",
  grid: "grid-cols-[390px_390px] content-between gap-x-[26px]",
} as const;

const tripleLayout = {
  cardWidth: 325,
  root: "flex-col gap-8",
  title: "",
  grid: "grid-cols-3 gap-x-[21px] gap-y-8",
} as const;

export default function PdfMoreWork({ title, items }: PdfMoreWorkProps) {
  const layout = items.length > 4 ? tripleLayout : pairLayout;
  return (
    <div className={`flex min-h-0 flex-1 ${layout.root}`}>
      <h2 className={`text-[32px] leading-none font-black tracking-tight text-ink uppercase ${layout.title}`}>
        {title}
      </h2>
      <ul className={`grid ${layout.grid}`}>
        {items.map((item) => (
          <li key={item.project.id}>
            <PdfDevice
              visual={item.image}
              device={item.image.frame === "browser" ? "browser" : "plain"}
              width={layout.cardWidth}
            />
            <p
              className={`mt-2.5 font-mono text-[11px] ${accentTextClasses[disciplineAccent[item.project.discipline]]}`}
            >
              {[item.roleLabel, item.project.year, item.context].filter(Boolean).join(" · ")}
            </p>
            <h3 className="mt-0.5 text-[15px] leading-snug font-bold text-ink">
              {item.project.title}
            </h3>
            {item.links.length > 0 ? <PdfLinks links={item.links} className="mt-1.5" /> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
