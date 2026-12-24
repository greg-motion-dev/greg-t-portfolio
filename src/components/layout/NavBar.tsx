import { profile, type NavLink } from "@/constants";
import { getUi } from "@/i18n/getUi";
import LanguageSwitch from "@/components/layout/LanguageSwitch";
import MobileNav from "@/components/layout/MobileNav";
import NavSectionLinks from "@/components/layout/NavSectionLinks";
import NavShell from "@/components/layout/NavShell";
import SectionLink from "@/components/layout/SectionLink";
import { localizeHref } from "@/i18n/config";
import { getLocale } from "@/i18n/getLocale";

export interface NavBarProps {
  readonly items?: readonly NavLink[];
  readonly trackedIds?: readonly string[];
  readonly homeHref?: string;
  readonly languageSwitch?: boolean;
}

export default async function NavBar({
  items,
  trackedIds,
  homeHref = "/#about",
  languageSwitch = true,
}: NavBarProps) {
  const ui = await getUi();
  const locale = await getLocale();
  const navItems = items ?? [...ui.nav.links, ui.nav.contact];

  return (
    <>
      <a
        href="#main"
        className="focus-ring fixed top-3 left-3 z-60 -translate-y-24 bg-brand-yellow px-4 py-2 font-mono text-sm font-bold text-canvas focus:translate-y-0 motion-safe:transition-transform"
      >
        {ui.nav.skipToContent}
      </a>
      <NavShell>
        <div className="mx-auto flex h-nav max-w-frame items-center justify-between gap-3 px-5 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          <SectionLink
            href={localizeHref(locale, homeHref)}
            className="focus-ring justify-self-start font-mono text-sm font-extrabold tracking-widest text-ink uppercase sm:text-base md:text-lg"
          >
            {profile.name}
          </SectionLink>

          <nav aria-label={ui.nav.ariaLabel} className="hidden lg:block">
            <NavSectionLinks locale={locale} items={navItems} trackedIds={trackedIds} />
          </nav>

          <div className="flex items-center gap-4 justify-self-end">
            {languageSwitch ? (
              <LanguageSwitch locale={locale} label={ui.nav.languageSwitchLabel} />
            ) : null}
            <div className="-mr-2 lg:hidden">
              <MobileNav
                locale={locale}
                nav={ui.nav}
                labels={ui.mobileNav}
                items={navItems}
                trackedIds={trackedIds}
                homeHref={homeHref}
                languageSwitch={languageSwitch}
              />
            </div>
          </div>
        </div>
      </NavShell>
    </>
  );
}
