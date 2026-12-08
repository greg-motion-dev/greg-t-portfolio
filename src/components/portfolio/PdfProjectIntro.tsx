import { disciplineAccent, type PortfolioStage, type Project } from "@/constants";
import DisciplinePill from "@/components/projects/DisciplinePill";
import PdfLinks, { type PdfLink } from "@/components/portfolio/PdfLinks";
import PdfProjectTitle from "@/components/portfolio/PdfProjectTitle";
import PdfScreens from "@/components/portfolio/PdfScreens";
import PdfText from "@/components/portfolio/PdfText";
import { accentBgClasses, accentTextClasses } from "@/components/ui/accentClasses";

export interface PdfProjectIntroProps {
  readonly project: Project;
  readonly index: number;
  readonly eraLabel: string;
  readonly roleLabel: string;
  readonly links: readonly PdfLink[];
  readonly stage: PortfolioStage;
  readonly domain: string | undefined;
}

export default function PdfProjectIntro({
  project,
  index,
  eraLabel,
  roleLabel,
  links,
  stage,
  domain,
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
      <div className="mt-5 flex min-h-0 flex-1 items-center justify-between">
        <div className="flex w-[296px] flex-col">
          <p className="font-mono text-[12px] tracking-wider text-ink-muted uppercase">
            {eraLabel} · {project.year}
          </p>
          <PdfProjectTitle title={project.title} className="mt-3 text-[34px]" />
          <PdfText
            text={project.summary}
            className="mt-5 text-[15px] leading-[1.55] text-ink-muted"
          />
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
          <PdfLinks links={links} className="mt-8" />
        </div>
        <PdfScreens stage={stage} domain={domain} />
      </div>
    </>
  );
}
