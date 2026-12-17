import { type TimelineEntry } from "@/constants";
import { getUi } from "@/i18n/getUi";
import TimelineHighlights from "@/components/experience/TimelineHighlights";
import TimelineText from "@/components/experience/TimelineText";
import { timelineRailClasses } from "@/components/experience/timelineRail";
import { formatDateRange, formatDuration } from "@/lib/formatDates";
import { getLocale } from "@/i18n/getLocale";

export interface TimelineItemProps {
  readonly entry: TimelineEntry;
}

export default async function TimelineItem({
  entry,
}: TimelineItemProps) {
  const ui = await getUi();
  const locale = await getLocale();
  const titleId = `timeline-${entry.id}`;
  const duration = formatDuration(entry.start, entry.end, locale);

  return (
    <li className={timelineRailClasses.item}>
      <span aria-hidden="true" className={timelineRailClasses.node}>
        <span
          data-timeline-node
          className="absolute inset-0.5 rounded-full bg-brand-yellow"
        />
      </span>

      <p data-timeline-entry className={timelineRailClasses.date}>
        <span className="text-ink">
          {formatDateRange(
            entry.start,
            entry.end,
            ui.experience.presentLabel,
            locale,
          )}
        </span>
        {duration ? <span>{duration}</span> : null}
      </p>

      <article
        data-timeline-entry
        aria-labelledby={titleId}
        className="mt-4 md:mt-0"
      >
        <div className="flex flex-wrap items-center gap-3">
          <h3
            id={titleId}
            className="text-2xl font-bold tracking-tight text-ink md:text-3xl"
          >
            {entry.title}
          </h3>
        </div>

        <p className="mt-2 text-base text-ink-muted">
          <span className="text-ink">
            <TimelineText text={entry.organisation} entry={entry} />
          </span> ·{" "}
          {entry.location}
        </p>

        <TimelineHighlights entry={entry} />
      </article>
    </li>
  );
}
