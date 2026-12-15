import { fillTemplate } from "@/constants";
import ArrowDownIcon from "@/components/icons/ArrowDownIcon";
import { getUi } from "@/i18n/getUi";

export interface TimelineHighlightsProps {
  readonly highlights: readonly string[];
  readonly roleTitle: string;
}

const visibleCount = 2;
const listClasses = "flex max-w-3xl flex-col gap-3 text-base text-ink-muted";

function renderHighlight(highlight: string) {
  return (
    <li key={highlight} className="relative pl-6">
      <span aria-hidden="true" className="absolute left-0 text-white/30">
        –
      </span>
      {highlight}
    </li>
  );
}

export default async function TimelineHighlights({
  highlights,
  roleTitle,
}: TimelineHighlightsProps) {
  const ui = await getUi();
  const hidden = highlights.slice(visibleCount);

  return (
    <>
      <ul className={`mt-6 ${listClasses}`}>
        {highlights.slice(0, visibleCount).map(renderHighlight)}
      </ul>
      {hidden.length > 0 ? (
        <details className="disclosure group/more flex flex-col">
          <summary className="focus-ring order-last mt-6 inline-flex min-h-11 cursor-pointer list-none items-center gap-3 self-start border border-brand-yellow px-5 font-mono text-sm text-brand-yellow transition-colors hover:bg-brand-yellow hover:text-canvas motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
            <span className="group-open/more:hidden">
              {fillTemplate(ui.experience.showMoreTemplate, { count: String(hidden.length) })}
            </span>
            <span className="hidden group-open/more:inline">{ui.experience.showLessLabel}</span>
            <span className="sr-only">: {roleTitle}</span>
            <ArrowDownIcon className="size-4 transition-transform duration-600 ease-in-out group-open/more:rotate-180 motion-reduce:transition-none" />
          </summary>
          <ul className={`pt-3 ${listClasses}`}>{hidden.map(renderHighlight)}</ul>
        </details>
      ) : null}
    </>
  );
}
