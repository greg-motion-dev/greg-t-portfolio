import type { ReactNode } from "react";

export interface HairlineGridProps {
  readonly className?: string;
  readonly gridClassName: string;
  readonly children: ReactNode;
}

export default function HairlineGrid({
  className = "",
  gridClassName,
  children,
}: HairlineGridProps) {
  return (
    <div className={`border-y border-white/10 ${className}`}>
      <div className="mx-auto max-w-frame md:px-10">
        <ul className={`grid gap-px border-white/10 bg-white/10 md:border-x ${gridClassName}`}>
          {children}
        </ul>
      </div>
    </div>
  );
}
