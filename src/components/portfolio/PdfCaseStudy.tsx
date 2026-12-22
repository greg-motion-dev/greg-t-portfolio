import type { ReactNode } from "react";
import {
  disciplineAccent,
  type PortfolioCaseStudy,
  type PortfolioStage,
  type Project,
} from "@/constants";
import type { PdfLink } from "@/components/portfolio/PdfLinks";
import PdfProjectHeader from "@/components/portfolio/PdfProjectHeader";
import PdfProjectTitle from "@/components/portfolio/PdfProjectTitle";
import PdfScreens from "@/components/portfolio/PdfScreens";
import PdfText from "@/components/portfolio/PdfText";
import PdfUiText from "@/components/portfolio/PdfUiText";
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
  readonly domain: string | undefined;
}

export interface PdfCaseStudyProps {
  readonly project: Project;
  readonly indexLabel: string;
  readonly caseStudy: PortfolioCaseStudy;
  readonly labels: PdfCaseLabels;
  readonly stage: PortfolioStage;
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
    <div className="border-t border-white/10 py-3 first:border-t-0 first:pt-0 last:pb-0">
      <div className="mb-1.5 flex items-baseline gap-2.5">
        <p className={`font-mono text-[12px] tracking-widest ${accentClassName}`}>
          {String(number).padStart(2, "0")}
        </p>
        <h3 className="text-[14px] leading-tight font-black tracking-tight text-ink uppercase">
          {title}
        </h3>
      </div>
      {children}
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
              <span>
                <PdfUiText text={decision} />
              </span>
            </li>
          ))}
        </ul>
      </StorySection>
      {caseStudy.result ? (
        <StorySection number={4} title={labels.result} accentClassName={accentClassName}>
          <PdfText text={caseStudy.result} className={bodyClasses} />
        </StorySection>
      ) : null}
    </div>
  );
}

export default function PdfCaseStudy({
  project,
  indexLabel,
  caseStudy,
  labels,
  stage,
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
          indexLabel={indexLabel}
          roleLabel={compact.roleLabel}
          links={compact.links}
        />
        <div className="mt-5 flex min-h-0 flex-1 items-center justify-between">
          <div className="w-[296px]">
            <PdfProjectTitle title={project.title} className="mb-5 text-[28px]" />
            {sections}
          </div>
          <PdfScreens stage={stage} domain={compact.domain} />
        </div>
      </>
    );
  }
  return (
    <div className="flex min-h-0 flex-1 items-center justify-between">
      <div className="w-[300px]">{sections}</div>
      <PdfScreens stage={stage} />
    </div>
  );
}
