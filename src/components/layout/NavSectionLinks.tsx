"use client";

import { sectionIdFromLink, trackedSectionIds, type NavLink } from "@/constants";
import SectionLink from "@/components/layout/SectionLink";
import { useActiveSection } from "@/hooks/useActiveSection";
import { localizeHref, type Locale } from "@/i18n/config";

export interface NavSectionLinksProps {
  readonly locale: Locale;
  readonly items: readonly NavLink[];
  readonly trackedIds?: readonly string[];
}

export default function NavSectionLinks({
  locale,
  items,
  trackedIds = trackedSectionIds,
}: NavSectionLinksProps) {
  const activeId = useActiveSection(trackedIds);

  return (
    <ul className="flex items-center gap-8">
      {items.map(({ name, link }) => {
        const active = sectionIdFromLink(link) === activeId;
        return (
          <li key={name}>
            <SectionLink
              href={localizeHref(locale, link)}
              aria-current={active ? "true" : undefined}
              className={`focus-ring font-mono text-sm transition-colors ${active ? "text-brand-yellow" : "text-ink-muted hover:text-ink"}`}
            >
              {name}
            </SectionLink>
          </li>
        );
      })}
    </ul>
  );
}
