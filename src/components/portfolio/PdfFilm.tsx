import type { Project } from "@/constants";
import PdfFramedImage from "@/components/portfolio/PdfFramedImage";
import type { PdfLink } from "@/components/portfolio/PdfLinks";
import PdfProjectHeader from "@/components/portfolio/PdfProjectHeader";
import type { PdfScreen } from "@/components/portfolio/PdfScreens";

export interface PdfFilmProps {
  readonly project: Project;
  readonly index: number;
  readonly roleLabel: string;
  readonly stills: readonly PdfScreen[];
  readonly links: readonly PdfLink[];
}

export default function PdfFilm({ project, index, roleLabel, stills, links }: PdfFilmProps) {
  return (
    <>
      <PdfProjectHeader project={project} index={index} roleLabel={roleLabel} links={links} />
      <div className="mt-[8mm] grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-[10mm]">
        <div className="flex flex-col justify-center">
          <h2 className="text-[34px] leading-[1.05] font-black tracking-tight text-balance text-ink uppercase">
            {project.title}
          </h2>
          <p className="mt-5 text-[15px] leading-[1.55] text-pretty text-ink-muted">
            {project.summary}
          </p>
        </div>
        <ul className="grid min-h-0 grid-cols-2 grid-rows-2 gap-x-[5mm] gap-y-[4mm]">
          {stills.map((still) => (
            <li key={still.image.src} className="flex min-h-0 flex-col gap-2">
              <div className="min-h-0 flex-1">
                <PdfFramedImage image={still.image} sizes="480px" fill />
              </div>
              <p className="h-[9mm] font-mono text-[11px] tracking-wider text-pretty text-ink-muted uppercase">
                {still.caption}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
