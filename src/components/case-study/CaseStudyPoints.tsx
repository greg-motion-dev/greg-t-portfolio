import type { CaseStudyPoint } from "@/constants";

export interface CaseStudyPointsProps {
  readonly points: readonly CaseStudyPoint[];
}

export default function CaseStudyPoints({ points }: CaseStudyPointsProps) {
  return (
    <dl className="flex max-w-2xl flex-col gap-6 text-lg leading-relaxed">
      {points.map((point) => (
        <div key={point.label}>
          <dt className="font-bold text-ink">{point.label}</dt>
          <dd className="mt-1 text-ink-muted">{point.text}</dd>
        </div>
      ))}
    </dl>
  );
}
