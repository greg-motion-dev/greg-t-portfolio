"use client";

import { disciplineAccent, disciplineShape, type AccentColor, type ProjectDiscipline } from "@/constants";
import { useOrbitState } from "@/components/hero/OrbitStateProvider";
import { accentTextClasses } from "@/components/ui/accentClasses";
import ShapeMarker from "@/components/ui/ShapeMarker";

export interface AccentPickerProps {
  readonly label: string;
  readonly disciplines: readonly ProjectDiscipline[];
  readonly tintLabels: Readonly<Record<AccentColor, string>>;
  readonly onSelect: (discipline: ProjectDiscipline) => void;
  readonly className?: string;
}

export default function AccentPicker({ label, disciplines, tintLabels, onSelect, className = "" }: AccentPickerProps) {
  const { tint } = useOrbitState();

  return (
    <div role="group" aria-label={label} className={`flex gap-2 ${className}`}>
      {disciplines.map((discipline) => {
        const accent = disciplineAccent[discipline];
        const selected = accent === tint;
        return (
          <button
            key={discipline}
            type="button"
            aria-label={tintLabels[accent]}
            aria-pressed={selected}
            onClick={() => onSelect(discipline)}
            className={`focus-ring flex size-8 cursor-pointer items-center justify-center border bg-canvas transition-colors duration-400 motion-reduce:transition-none ${accentTextClasses[accent]} ${selected ? "border-current" : "border-white/10 hover:border-white/40"}`}
          >
            <ShapeMarker shape={disciplineShape[discipline]} className="size-3" />
          </button>
        );
      })}
    </div>
  );
}
