import {
  education,
  timeline,
  type CefrRange,
  type TimelineEntry,
  type TimelineMilestone,
} from "@/constants";
import { cvAtsFor, getLanguages, getTimeline } from "@/i18n/content";
import { getLocale } from "@/i18n/getLocale";
import { getUi } from "@/i18n/getUi";
import { formatDateRange } from "@/lib/formatDates";

const certifications = timeline.filter(
  (item): item is Extract<(typeof timeline)[number], TimelineMilestone> =>
    item.kind === "certification",
);

export default async function AtsEducation() {
  const ui = await getUi();
  const locale = await getLocale();
  const content = cvAtsFor(locale);
  const training = (await getTimeline()).filter(
    (item): item is TimelineEntry => item.kind === "training",
  );
  const languages = await getLanguages();
  const levels = [...new Set(languages.map((language) => language.cefr))];
  const languageGroups = levels.map(
    (level: CefrRange) =>
      `${languages
        .filter((language) => language.cefr === level)
        .map((language) => language.name)
        .join(", ")} (${level})`,
  );
  return (
    <ul className="list-disc space-y-[0.4mm] pl-[4.5mm]">
      {training.map((entry) => (
        <li key={entry.id}>
          <strong>{entry.title}</strong>, {entry.organisation} (
          {formatDateRange(entry.start, entry.end, ui.cvPage.presentLabel, locale)}):{" "}
          {content.trainingSummary}
        </li>
      ))}
      <li>
        {education.map((entry, index) => (
          <span key={entry.id}>
            {index > 0 ? " · " : null}
            <strong>{entry.degree}</strong>, {entry.institution} ({entry.endYear})
            {"award" in entry ? `, ${entry.award.name}` : null}
          </span>
        ))}
        {certifications.map((entry) => (
          <span key={entry.id}>
            {" · "}
            <strong>{entry.title}</strong> ({entry.start.slice(0, 4)})
          </span>
        ))}
      </li>
      <li>
        <strong>{content.languagesLabel}:</strong> {languageGroups.join(" · ")}
      </li>
    </ul>
  );
}
