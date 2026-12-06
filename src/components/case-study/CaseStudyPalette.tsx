import type { CaseStudySwatch } from "@/constants";

export interface CaseStudyPaletteProps {
  readonly swatches: readonly CaseStudySwatch[];
}

export default function CaseStudyPalette({ swatches }: CaseStudyPaletteProps) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
      {swatches.map((swatch) => (
        <li key={swatch.token} className="flex flex-col border border-white/10 bg-surface">
          <div
            aria-hidden="true"
            className="aspect-[4/3] border-b border-white/10"
            style={{ backgroundColor: swatch.hex }}
          />
          <div className="flex min-w-0 flex-col gap-1 p-4">
            <p className="font-bold text-ink">{swatch.name}</p>
            <p className="font-mono text-xs tracking-wider text-ink-muted uppercase">
              {swatch.hex}
            </p>
            <p className="font-mono text-xs break-all text-ink-muted">
              {swatch.token}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
