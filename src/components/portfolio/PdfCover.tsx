import { disciplineOrder } from "@/constants";
import DisciplinePill from "@/components/projects/DisciplinePill";
import PdfOrbit from "@/components/portfolio/PdfOrbit";
import PdfUiText from "@/components/portfolio/PdfUiText";

export interface PdfCoverProps {
  readonly label: string;
  readonly name: string;
  readonly role: string;
}

export default function PdfCover({ label, name, role }: PdfCoverProps) {
  return (
    <>
      <div className="pointer-events-none absolute top-[30mm] left-[117mm] h-[150mm] w-[190mm]">
        <PdfOrbit />
      </div>
      <div className="relative flex flex-1 flex-col justify-center">
        <p className="font-mono text-[13px] tracking-widest text-brand-yellow uppercase">{label}</p>
        <h1 className="mt-6 text-[64px] leading-[0.95] font-black tracking-tight text-ink uppercase">
          {name}
        </h1>
        <p className="mt-5 text-[28px] font-bold tracking-tight text-ink">
          <PdfUiText text={role} />
        </p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {disciplineOrder.map((discipline) => (
            <li key={discipline}>
              <DisciplinePill discipline={discipline} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
