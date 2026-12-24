import Link from "next/link";
import {
  disciplineAccent,
  disciplineShape,
  fillTemplate,
  profile,
  profileLinkLabels,
  type ProjectDiscipline,
} from "@/constants";
import { getUi } from "@/i18n/getUi";
import ArrowDownIcon from "@/components/icons/ArrowDownIcon";
import SocialIcon from "@/components/icons/SocialIcon";
import { accentTextClasses } from "@/components/ui/accentClasses";
import ShapeMarker from "@/components/ui/ShapeMarker";
import { localizeHref } from "@/i18n/config";
import { getLocale } from "@/i18n/getLocale";

const linkClasses = "focus-ring text-ink-muted transition-colors hover:text-ink";

export interface FooterProps {
  readonly currentDiscipline?: ProjectDiscipline;
  readonly counterpartHref?: string;
}

export default async function Footer({ currentDiscipline, counterpartHref }: FooterProps) {
  const ui = await getUi();
  const locale = await getLocale();

  return (
    <footer className="border-t border-white/10">
      {currentDiscipline ? (
        <nav
          aria-label={ui.footer.disciplinesLead}
          className="mx-auto flex max-w-frame flex-wrap items-center justify-center gap-x-3 gap-y-3 px-5 pt-8 font-mono text-xs tracking-widest text-ink-muted uppercase md:px-10"
        >
          <p className="max-md:w-full max-md:text-center">{ui.footer.disciplinesLead}</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
            {ui.footer.disciplineLinks.map(({ discipline, name, link }, index) => (
              <li key={discipline} className="flex items-center gap-3 whitespace-nowrap">
                <span className="flex items-center gap-2">
                  <ShapeMarker
                    shape={disciplineShape[discipline]}
                    className={`size-2.5 ${accentTextClasses[disciplineAccent[discipline]]}`}
                  />
                  {discipline === currentDiscipline && !counterpartHref ? (
                    <span aria-current="page">{name}</span>
                  ) : (
                    <Link href={discipline === currentDiscipline && counterpartHref ? counterpartHref : link} className={`underline decoration-white/30 underline-offset-4 ${linkClasses}`}>
                      {name}
                    </Link>
                  )}
                </span>
                {index < ui.footer.disciplineLinks.length - 1 ? <span aria-hidden="true">·</span> : null}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      <div className="mx-auto flex max-w-frame flex-col items-center gap-6 px-5 py-8 font-mono text-xs tracking-widest uppercase md:flex-row md:justify-between md:px-10">
        <p className="text-ink-muted max-md:order-last">{ui.footer.copyright}</p>

        <div className="flex items-center gap-8">
          <Link href={localizeHref(locale, ui.footer.privacyLink.link)} className={linkClasses}>
            {ui.footer.privacyLink.name}
          </Link>
          <a href="#top" className={`inline-flex items-center gap-2 ${linkClasses}`}>
            {ui.footer.backToTopLabel}
            <ArrowDownIcon className="size-3.5 rotate-180" />
          </a>
        </div>

        <ul className="flex items-center gap-5 max-md:order-first">
          {profile.links.map(({ kind, href }) => (
            <li key={kind}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fillTemplate(ui.nav.profileLinkAriaTemplate, {
                  name: profileLinkLabels[kind],
                })}
                className={`block ${linkClasses}`}
              >
                <SocialIcon kind={kind} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
