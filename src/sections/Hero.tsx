import { disciplineAccent, profile, type HeroCta, type RoleProfile } from "@/constants";
import { getUi } from "@/i18n/getUi";
import { accentTextClasses } from "@/components/ui/accentClasses";
import HeroCtaButton from "@/components/hero/HeroCtaButton";
import HeroOrbit from "@/components/hero/HeroOrbit";
import OrbitHint from "@/components/hero/OrbitHint";
import OrbitStateProvider from "@/components/hero/OrbitStateProvider";
import Portrait from "@/components/hero/Portrait";
import PortraitTintPicker from "@/components/hero/PortraitTintPicker";

const titleLines = profile.title.split(" | ");
const titleSwapSeconds = 5;
const portraitTintSeconds = 0.4;
const titleSwapCycles = 3;
const metricColumns: Readonly<Record<number, string>> = { 4: "md:grid-cols-4" };

export interface HeroProps {
  readonly roleProfile?: RoleProfile;
}

function roleProfileCtas(roleProfile: RoleProfile, ctas: readonly HeroCta[]): readonly HeroCta[] {
  return [
    ...ctas.map((cta) => (cta.id === "resume" && cta.status === "available" ? { ...cta, href: roleProfile.cvHref } : cta)),
    {
      id: "portfolio",
      label: roleProfile.portfolioLabel,
      variant: "outline",
      status: "available",
      href: roleProfile.deck.pdfHref,
      opensInNewTab: true,
    },
  ];
}

function roleProfileLines({ title, alternateTitle }: RoleProfile): readonly string[] {
  return alternateTitle ? [title, alternateTitle] : [title];
}

export default async function Hero({ roleProfile }: HeroProps) {
  const ui = await getUi();
  const lines = roleProfile ? roleProfileLines(roleProfile) : titleLines;
  const spokenTitle = roleProfile?.title ?? titleLines.join(", ");
  const ctas = roleProfile ? roleProfileCtas(roleProfile, ui.hero.ctas) : ui.hero.ctas;
  const metrics = roleProfile?.metrics ?? ui.hero.metrics;
  const greetingAccent = accentTextClasses[roleProfile?.accent ?? "yellow"];
  const portraitTint = roleProfile?.portraitTint;
  return (
    <section
      id="about"
      aria-labelledby="hero-title"
      className="relative flex min-h-dvh tablet:min-h-0 items-center justify-center overflow-clip px-5 pt-[calc(var(--spacing-nav)+4rem)] pb-16 md:px-10 md:pt-45"
    >
      <OrbitStateProvider tints={portraitTint?.disciplines.map((discipline) => disciplineAccent[discipline])}>
        <div className="pointer-events-none relative z-10 flex max-w-4xl flex-col items-center text-center">
          <div className="relative">
            <HeroOrbit tintSeconds={portraitTintSeconds} />
            {portraitTint ? (
              <PortraitTintPicker {...portraitTint}>
                <Portrait tintable />
              </PortraitTintPicker>
            ) : (
              <Portrait />
            )}
          </div>

          <p className={`pointer-events-auto font-mono text-sm ${greetingAccent} md:text-base ${portraitTint ? "mt-20 md:mt-26 hero-xl:mt-30" : "mt-12 md:mt-20 hero-xl:mt-26"} hero-xl:text-xl`}>
            {ui.hero.greeting}
          </p>

          <h1
            id="hero-title"
            className="pointer-events-auto mt-4 text-[1.75rem] leading-tight font-extrabold text-ink md:text-[2.875rem] md:leading-[1.15] hero-xl:mt-5 hero-xl:text-[3.25rem]"
          >
            <span className="sr-only">
              {profile.name}, {spokenTitle}
            </span>
            <span aria-hidden="true" className="grid justify-items-center">
              {lines.map((line, index) => (
                <span
                  key={line}
                  style={
                    lines.length > 1
                      ? {
                          animationDelay: `${index * -titleSwapSeconds}s`,
                          animationIterationCount: titleSwapCycles + index / 2,
                        }
                      : undefined
                  }
                  className={`[grid-area:1/1] ${lines.length > 1 ? "animate-title-swap motion-reduce:animate-none" : ""} ${index > 0 ? "motion-reduce:hidden" : ""}`}
                >
                  {line}
                </span>
              ))}
            </span>
          </h1>

          <p className="pointer-events-auto mt-4 max-w-2xl text-sm whitespace-pre-line text-ink-muted max-md:text-balance md:mt-6 md:text-base hero-xl:mt-10 hero-xl:max-w-[52.5rem] hero-xl:text-xl">
            {roleProfile?.intro ?? ui.hero.intro}
          </p>

          <div className="pointer-events-auto mt-6 flex flex-col gap-4 sm:flex-row md:mt-8 hero-xl:mt-13">
            {ctas.map((cta) => (
              <HeroCtaButton key={cta.id} cta={cta} />
            ))}
          </div>

          <ul className={`pointer-events-auto mt-10 grid w-full max-w-4xl grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 text-left tablet:text-center reveal-on-scroll ${metricColumns[metrics.length] ?? "md:grid-cols-3"}`}>
            {metrics.map((metric) => (
              <li key={metric.value}>
                <p className="text-xl font-extrabold text-ink md:text-2xl">{metric.value}</p>
                <p className="mt-1 text-xs leading-snug text-balance text-ink-muted md:text-sm">{metric.label}</p>
              </li>
            ))}
          </ul>
        </div>
        <OrbitHint label={ui.hero.orbitHint} />
      </OrbitStateProvider>
    </section>
  );
}
