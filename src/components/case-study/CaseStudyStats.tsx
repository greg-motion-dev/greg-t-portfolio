import type { CaseStudyStat } from "@/constants";

export interface CaseStudyStatsProps {
  readonly stats: readonly CaseStudyStat[];
  readonly accentClassName: string;
}

export default function CaseStudyStats({ stats, accentClassName }: CaseStudyStatsProps) {
  return (
    <dl className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
      {stats.map((stat) => (
        <div key={stat.value} className="flex flex-col-reverse gap-3 bg-canvas p-8">
          <dt className="text-base text-ink-muted">{stat.label}</dt>
          <dd className={`text-5xl font-black tracking-tight md:text-6xl ${accentClassName}`}>
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
