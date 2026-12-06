import { disciplineAccent, type Project } from "@/constants";
import DisciplinePill from "@/components/projects/DisciplinePill";
import PdfLinks, { type PdfLink } from "@/components/portfolio/PdfLinks";
import PdfStack from "@/components/portfolio/PdfStack";
import PdfText from "@/components/portfolio/PdfText";
import { accentBgClasses, accentTextClasses } from "@/components/ui/accentClasses";

export interface PdfProjectHeaderProps {
  readonly project: Project;
  readonly index: number;
  readonly roleLabel: string;
  readonly links: readonly PdfLink[];
  readonly confirm?: string;
}

export default function PdfProjectHeader({
  project,
  index,
  roleLabel,
  links,
  confirm,
}: PdfProjectHeaderProps) {
  const accent = disciplineAccent[project.discipline];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 pb-4">
      <span
        className={`px-2 py-0.5 font-mono text-[13px] font-bold text-canvas tabular-nums ${accentBgClasses[accent]}`}
      >
        {String(index).padStart(2, "0")}
      </span>
      <DisciplinePill discipline={project.discipline} />
      <span
        className={`border border-current px-2 py-0.5 font-mono text-[11px] tracking-widest uppercase ${accentTextClasses[accent]}`}
      >
        {roleLabel}
      </span>
      <span className="font-mono text-[12px] tracking-widest text-ink-muted tabular-nums">
        {project.year}
      </span>
      <PdfStack stack={project.stack} />
      {confirm ? <PdfText text={confirm} className="text-[11px]" /> : null}
      <PdfLinks links={links} className="ml-auto" />
    </div>
  );
}
