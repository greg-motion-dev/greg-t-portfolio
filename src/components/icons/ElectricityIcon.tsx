import type { ReactNode } from "react";
import type { ElectricityIconName } from "@/constants";

export interface ElectricityIconProps {
  readonly name: ElectricityIconName;
  readonly className?: string;
}

const shapes = {
  leaf: (
    <>
      <path d="M20 4C10 4 5 8 5 14a5 5 0 0 0 5 5c7 0 10-6 10-15Z" />
      <path d="M4 21c2-5 5-8 10-10" />
    </>
  ),
  flame: <path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 1.5-2 .5-5 2-9.5Z" />,
  atom: (
    <>
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </>
  ),
} as const satisfies Record<ElectricityIconName, ReactNode>;

export default function ElectricityIcon({ name, className }: ElectricityIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {shapes[name]}
    </svg>
  );
}
