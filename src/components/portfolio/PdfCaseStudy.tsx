import type { ReactNode } from "react";
import { disciplineAccent, type PortfolioCaseStudy, type Project } from "@/constants";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfFrameRow from "@/components/portfolio/PdfFrameRow";
import type { PdfLink } from "@/components/portfolio/PdfLinks";
import PdfProjectHeader from "@/components/portfolio/PdfProjectHeader";
import PdfScreens, { type PdfScreen } from "@/components/portfolio/PdfScreens";
import PdfText from "@/components/portfolio/PdfText";
import { accentTextClasses } from "@/components/ui/accentClasses";

export interface PdfCaseLabels {
  readonly problem: string;
  readonly role: string;
  readonly decisions: string;
  readonly result: string;
}

export interface PdfCompactHeader {
  readonly roleLabel: string;
  readonly links: readonly PdfLink[];
  readonly hero: ResolvedPortfolioImage;
  readonly domain: string | undefined;
}

export interface PdfCaseStudyProps {
  readonly project: Project;
  readonly index: number;
  readonly caseStudy: PortfolioCaseStudy;
  readonly labels: PdfCaseLabels;
  readonly screens: readonly PdfScreen[];
  readonly compact: PdfCompactHeader | undefined;
}

const bodyClasses = "text-[13.5px] leading-[1.5] text-pretty text-ink";

function StorySection({
  number,
  title,
  accentClassName,
  children,
}: {
  readonly number: number;
  readonly title: string;
  readonly accentClassName: string;
  readonly children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-[34mm_minmax(0,1fr)] gap-[5mm] border-t border-white/10 py-3.5 first:border-t-0 first:pt-0">
      <div>
        <p className={`font-mono text-[12px] tracking-widest ${accentClassName}`}>
          {String(number).padStart(2, "0")}
        </p>
        <h3 className="mt-1 text-[14px] leading-tight font-black tracking-tight text-balance text-ink uppercase">
          {title}
        </h3>
      </div>
      <div>{children}</div>
    </div>
  );
}

function StorySections({
  caseStudy,
  labels,
  accentClassName,
}: {
  readonly caseStudy: PortfolioCaseStudy;
  readonly labels: PdfCaseLabels;
  readonly accentClassName: string;
}) {
  return (
    <div className="flex flex-col">
      <StorySection number={1} title={labels.problem} accentClassName={accentClassName}>
        <PdfText text={caseStudy.problem} className={bodyClasses} />
      </StorySection>
      <StorySection number={2} title={labels.role} accentClassName={accentClassName}>
        <PdfText text={caseStudy.role} className={bodyClasses} />
      </StorySection>
      <StorySection number={3} title={labels.decisions} accentClassName={accentClassName}>
        <ul className="flex flex-col gap-1.5">
          {caseStudy.decisions.map((decision) => (
            <li key={decision} className={`flex gap-2 ${bodyClasses}`}>
              <span aria-hidden="true" className={accentClassName}>
                –
              </span>
              <span>{decision}</span>
            </li>
          ))}
        </ul>
      </StorySection>
      <StorySection number={4} title={labels.result} accentClassName={accentClassName}>
        <PdfText text={caseStudy.result} className={bodyClasses} />
      </StorySection>
    </div>
  );
}

export default function PdfCaseStudy({
  project,
  index,
  caseStudy,
  labels,
  screens,
  compact,
}: PdfCaseStudyProps) {
  const accentClassName = accentTextClasses[disciplineAccent[project.discipline]];
  const sections = (
    <StorySections caseStudy={caseStudy} labels={labels} accentClassName={accentClassName} />
  );
  if (compact) {
    return (
      <>
        <PdfProjectHeader
          project={project}
          index={index}
          roleLabel={compact.roleLabel}
          links={compact.links}
          confirm={caseStudy.confirm}
        />
        <div className="mt-[7mm] grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-[10mm]">
          <div className="flex min-h-0 flex-col">
            <h2 className="mb-5 text-[28px] leading-[1.05] font-black tracking-tight text-balance text-ink uppercase">
              {project.title}
            </h2>
            {sections}
          </div>
          <PdfFrameRow
            items={[{ image: compact.hero, domain: compact.domain }]}
            sizes="1200px"
            align="center"
          />
        </div>
      </>
    );
  }
  return (
    <div className="grid min-h-0 flex-1 grid-cols-[46%_minmax(0,1fr)] gap-[10mm]">
      {sections}
      <PdfScreens screens={screens} />
    </div>
  );
}
