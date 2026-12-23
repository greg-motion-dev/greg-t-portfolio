import type { PortfolioProofPoint, ProjectDiscipline } from "@/constants";
import DisciplinePill from "@/components/projects/DisciplinePill";
import PdfOrbit from "@/components/portfolio/PdfOrbit";
import PdfUiText from "@/components/portfolio/PdfUiText";

export interface PdfCoverProps {
  readonly label: string;
  readonly labelClassName?: string;
  readonly name: string;
  readonly role: string;
  readonly disciplines: readonly ProjectDiscipline[];
  readonly proofPoints: readonly PortfolioProofPoint[];
  readonly email: string;
  readonly website: { readonly label: string; readonly href: string };
}

export default function PdfCover({ label, labelClassName = "text-brand-yellow", name, role, disciplines, proofPoints, email, website }: PdfCoverProps) {
  return (
    <>
      <div className="pointer-events-none absolute top-[30mm] left-[117mm] h-[150mm] w-[190mm]">
        <PdfOrbit />
      </div>
      <div className="relative flex flex-1 flex-col justify-center">
        <p className={`font-mono text-[13px] tracking-widest uppercase ${labelClassName}`}>{label}</p>
        <h1 className="mt-6 text-[64px] leading-[0.95] font-black tracking-tight text-ink uppercase">
          {name}
        </h1>
        <p className="mt-5 text-[28px] font-bold tracking-tight text-ink">
          <PdfUiText text={role} />
        </p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {disciplines.map((discipline) => (
            <li key={discipline}>
              <DisciplinePill discipline={discipline} />
            </li>
          ))}
        </ul>
        <p className="mt-7 flex flex-col items-start gap-2 font-mono text-[13px] tracking-wider text-ink">
          <a href={`mailto:${email}`} className="underline decoration-white/30 underline-offset-4">
            {email}
          </a>
          <a href={website.href} className="underline decoration-white/30 underline-offset-4">
            {website.label}
          </a>
        </p>
      </div>
      <ul className="relative grid auto-cols-fr grid-flow-col gap-6 border-t border-white/10 pt-5">
        {proofPoints.map((point) => (
          <li key={point.value}>
            <p className="text-[22px] leading-none font-black tracking-tight text-ink">{point.value}</p>
            <p className="mt-2 text-[11px] leading-[1.4] text-ink-muted">{point.label}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
