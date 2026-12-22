import type { Project } from "@/constants";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfDevice from "@/components/portfolio/PdfDevice";
import type { PdfLink } from "@/components/portfolio/PdfLinks";
import PdfProjectHeader from "@/components/portfolio/PdfProjectHeader";

export interface PdfFilmStill {
  readonly image: ResolvedPortfolioImage;
  readonly caption: string;
}

export interface PdfFilmProps {
  readonly project: Project;
  readonly indexLabel: string;
  readonly roleLabel: string;
  readonly stills: readonly PdfFilmStill[];
  readonly links: readonly PdfLink[];
}

const stillWidth = 328;

export default function PdfFilm({ project, indexLabel, roleLabel, stills, links }: PdfFilmProps) {
  return (
    <>
      <PdfProjectHeader project={project} indexLabel={indexLabel} roleLabel={roleLabel} links={links} />
      <div className="mt-5 flex min-h-0 flex-1 items-center justify-between">
        <div className="w-[300px]">
          <h2 className="text-[34px] leading-[1.05] font-black tracking-tight text-balance text-ink uppercase">
            {project.title}
          </h2>
          <p className="mt-5 text-[15px] leading-[1.55] text-pretty text-ink-muted">
            {project.summary}
          </p>
        </div>
        <ul className="grid grid-cols-[328px_328px] content-center gap-x-[18px] gap-y-6">
          {stills.map((still) => (
            <li key={still.image.src}>
              <PdfDevice visual={still.image} device="plain" width={stillWidth} />
              <p className="mt-2 font-mono text-[11px] leading-snug tracking-wider text-pretty text-ink-muted uppercase">
                {still.caption}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
