import type { ProjectDiscipline } from "@/constants";
import DisciplinePill from "@/components/projects/DisciplinePill";
import PdfLinks, { type PdfLink } from "@/components/portfolio/PdfLinks";

export interface PdfPageHeaderProps {
  readonly indexLabel: string;
  readonly projectTitle: string;
  readonly disciplines: readonly ProjectDiscipline[];
  readonly roleLabel?: string;
  readonly year: string;
  readonly context?: string;
  readonly links: readonly PdfLink[];
}

export default function PdfPageHeader({ indexLabel, projectTitle, disciplines, roleLabel, year, context, links }: PdfPageHeaderProps) {
  return (
    <div className="flex items-center gap-x-5 border-b border-white/10 pb-3 font-mono text-[12px] text-ink-muted">
      <span className="font-bold text-ink tabular-nums">{indexLabel}</span>
      <span>{projectTitle}</span>
      {disciplines.map((discipline) => (
        <DisciplinePill key={discipline} discipline={discipline} />
      ))}
      {roleLabel ? <span className="text-ink">{roleLabel}</span> : null}
      <span className="tabular-nums">{year}</span>
      {context ? <span className="text-ink">{context}</span> : null}
      <PdfLinks links={links} className="ml-auto" />
    </div>
  );
}
