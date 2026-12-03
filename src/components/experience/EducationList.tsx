import type { ReactNode } from "react";
import { education, type TimelineEntry, type TimelineMilestone } from "@/constants";
import { formatYearSpan } from "@/lib/formatDates";
import ProjectLinkArrow from "@/components/projects/ProjectLinkArrow";
import EducationRow from "@/components/experience/EducationRow";

export interface EducationListProps {
  readonly trainings: readonly TimelineEntry[];
  readonly certifications: readonly TimelineMilestone[];
  readonly presentLabel: string;
}

function yearOf(value: string): number {
  return Number(value.slice(0, 4));
}

function formatTrainingYears(entry: TimelineEntry, presentLabel: string): string {
  const startYear = yearOf(entry.start);
  return entry.end === "present"
    ? `${startYear}—${presentLabel}`
    : formatYearSpan(startYear, yearOf(entry.end));
}

function renderCertificationTitle(milestone: TimelineMilestone): ReactNode {
  if (!milestone.link) {
    return milestone.title;
  }

  return (
    <a
      href={milestone.link.href}
      target={milestone.link.external ? "_blank" : undefined}
      rel={milestone.link.external ? "noopener noreferrer" : undefined}
      className="group/link focus-ring inline-flex items-center gap-3 underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-ink"
    >
      {milestone.title}
      <ProjectLinkArrow trigger="self" />
    </a>
  );
}

export default function EducationList({
  trainings,
  certifications,
  presentLabel,
}: EducationListProps) {
  return (
    <ul className="flex flex-col justify-between gap-6">
      {trainings.map((entry) => (
        <EducationRow
          key={entry.id}
          title={entry.title}
          years={formatTrainingYears(entry, presentLabel)}
          institution={entry.organisation}
        />
      ))}
      {education.map((entry) => (
        <EducationRow
          key={entry.id}
          title={entry.degree}
          years={formatYearSpan(entry.startYear, entry.endYear)}
          institution={entry.institution}
          award={"award" in entry ? `${entry.award.name} · ${entry.award.year}` : undefined}
        />
      ))}
      {certifications.map((milestone) => (
        <EducationRow
          key={milestone.id}
          title={renderCertificationTitle(milestone)}
          years={String(yearOf(milestone.start))}
          institution={milestone.subtitle}
        />
      ))}
    </ul>
  );
}
