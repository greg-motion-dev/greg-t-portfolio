import Link from "next/link";
import type { TimelineEntry } from "@/constants";
import { localizeHref } from "@/i18n/config";
import { getLocale } from "@/i18n/getLocale";
import { splitByTerms } from "@/lib/splitByTerms";

export interface TimelineTextProps {
  readonly text: string;
  readonly entry: TimelineEntry;
}

export default async function TimelineText({ text, entry }: TimelineTextProps) {
  const locale = await getLocale();
  const { keyResults = [], caseStudies = [] } = entry;
  const terms = [...keyResults, ...caseStudies.map(({ label }) => label)];

  return splitByTerms(text, terms).map((part, index) => {
    const caseStudy = caseStudies.find(({ label }) => label === part);
    if (caseStudy !== undefined) {
      return (
        <Link
          key={index}
          href={localizeHref(locale, `/work/${caseStudy.id}`)}
          className="focus-ring text-ink underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-ink motion-reduce:transition-none"
        >
          {part}
        </Link>
      );
    }
    return keyResults.includes(part) ? (
      <strong key={index} className="font-bold text-ink">
        {part}
      </strong>
    ) : (
      part
    );
  });
}
