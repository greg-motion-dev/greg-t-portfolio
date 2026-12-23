import type { ReactNode } from "react";

export interface EducationRowProps {
  readonly title: ReactNode;
  readonly years: string;
  readonly institution: string;
  readonly award?: string;
}

export default function EducationRow({ title, years, institution, award }: EducationRowProps) {
  return (
    <li>
      <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4">
        <p className="font-bold text-balance text-ink">{title}</p>
        <p className="font-mono text-xs tracking-wider text-ink-muted">{years}</p>
      </div>
      <p className="mt-1 text-sm text-balance text-ink-muted">{institution}</p>
      {award ? (
        <p className="mt-2 font-mono text-xs tracking-wider text-brand-yellow">{award}</p>
      ) : null}
    </li>
  );
}
