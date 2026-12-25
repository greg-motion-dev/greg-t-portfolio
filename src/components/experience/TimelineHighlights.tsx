import type { TimelineEntry } from "@/constants";
import TimelineText from "@/components/experience/TimelineText";

export interface TimelineHighlightsProps {
  readonly entry: TimelineEntry;
}

export default function TimelineHighlights({ entry }: TimelineHighlightsProps) {
  return (
    <ul className="mt-6 flex max-w-3xl flex-col gap-3 text-base text-ink-muted">
      {entry.highlights.map((highlight) => (
        <li key={highlight} className="relative pl-6">
          <span aria-hidden="true" className="absolute left-0 text-ink-muted">
            –
          </span>
          <TimelineText text={highlight} entry={entry} />
        </li>
      ))}
    </ul>
  );
}
