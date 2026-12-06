import type { ReactNode } from "react";

export interface AtsSectionProps {
  readonly title: string;
  readonly children: ReactNode;
}

export default function AtsSection({ title, children }: AtsSectionProps) {
  return (
    <section className="mt-[2mm] w-full">
      <h2 className="border-b border-paper-line pb-[0.6mm] text-[11pt] font-bold text-paper-ink">
        {title}
      </h2>
      <div className="mt-[1mm]">{children}</div>
    </section>
  );
}
