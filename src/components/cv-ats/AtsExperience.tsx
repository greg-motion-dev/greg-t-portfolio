import {
  cvAtsHighlightIndexes,
  freelance,
  type TimelineEntry,
  type TimelineItem,
} from "@/constants";
import { cvAtsFor, getTimeline } from "@/i18n/content";
import { getLocale } from "@/i18n/getLocale";
import { getUi } from "@/i18n/getUi";
import { formatDateRange } from "@/lib/formatDates";

function isWorkEntry(item: TimelineItem): item is TimelineEntry {
  return item.kind === "work";
}

function selectedHighlights(id: string, highlights: readonly string[]): readonly string[] {
  const indexes = cvAtsHighlightIndexes[id];
  if (indexes === undefined) {
    return highlights;
  }
  return indexes.flatMap((index) => {
    const highlight = highlights[index];
    return highlight === undefined ? [] : [highlight];
  });
}

export default async function AtsExperience() {
  const ui = await getUi();
  const locale = await getLocale();
  const content = cvAtsFor(locale);
  const entries = (await getTimeline()).filter(isWorkEntry);
  const present = ui.cvPage.presentLabel;
  return (
    <div className="space-y-[1.4mm]">
      {entries.map((entry) => (
        <div key={entry.id}>
          <h3 className="font-bold text-paper-ink">
            {entry.title} — {entry.organisation}
            <span className="font-normal">
              {" · "}
              {formatDateRange(entry.start, entry.end, present, locale)} · {entry.location}
            </span>
          </h3>
          <ul className="mt-[0.4mm] list-disc space-y-[0.2mm] pl-[4.5mm]">
            {selectedHighlights(entry.id, entry.highlights).map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      ))}
      <p>
        <strong>{content.freelanceLabel}:</strong>{" "}
        {freelance
          .map(
            (entry) =>
              `${entry.role}, ${entry.client} (${entry.start.slice(0, 4)}–${entry.end.slice(0, 4)})`,
          )
          .join(" · ")}
      </p>
    </div>
  );
}
