import { disciplineAccent, type Project } from "@/constants";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import DisciplinePill from "@/components/projects/DisciplinePill";
import PdfFrameRow from "@/components/portfolio/PdfFrameRow";
import PdfLinks, { type PdfLink } from "@/components/portfolio/PdfLinks";
import PdfText from "@/components/portfolio/PdfText";
import { accentBgClasses, accentTextClasses } from "@/components/ui/accentClasses";

export interface PdfProjectIntroProps {
  readonly project: Project;
  readonly index: number;
  readonly eraLabel: string;
  readonly roleLabel: string;
  readonly links: readonly PdfLink[];
  readonly hero: ResolvedPortfolioImage;
  readonly domain: string | undefined;
  readonly confirm: string | undefined;
}

export default function PdfProjectIntro({
  project,
  index,
  eraLabel,
  roleLabel,
  links,
  hero,
  domain,
  confirm,
}: PdfProjectIntroProps) {
  const accent = disciplineAccent[project.discipline];
  return (
    <>
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <span
          className={`px-2.5 py-1 font-mono text-[14px] font-bold text-canvas tabular-nums ${accentBgClasses[accent]}`}
        >
          {String(index).padStart(2, "0")}
        </span>
        <DisciplinePill discipline={project.discipline} />
      </div>
      <div className="mt-[8mm] grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-[10mm]">
        <div className="flex flex-col justify-center">
          <p className="font-mono text-[12px] tracking-wider text-ink-muted uppercase">
            {eraLabel} · {project.year}
          </p>
          <h2 className="mt-3 text-[34px] leading-[1.05] font-black tracking-tight text-balance text-ink uppercase">
            {project.title}
          </h2>
          <p className="mt-5 text-[15px] leading-[1.55] text-pretty text-ink-muted">
            {project.summary}
          </p>
          <ul className="mt-6 flex flex-wrap gap-1.5 font-mono text-[11px] tracking-wider uppercase">
            <li className={`border border-current px-2 py-0.5 ${accentTextClasses[accent]}`}>
              {roleLabel}
            </li>
            {project.stack.map((technology) => (
              <li key={technology} className="border border-white/10 px-2 py-0.5 text-ink-muted">
                {technology}
              </li>
            ))}
          </ul>
          {confirm ? <PdfText text={confirm} className="mt-2 self-start text-[11px]" /> : null}
          <PdfLinks links={links} className="mt-8" />
        </div>
        <PdfFrameRow items={[{ image: hero, domain }]} sizes="1200px" align="center" />
      </div>
    </>
  );
}
