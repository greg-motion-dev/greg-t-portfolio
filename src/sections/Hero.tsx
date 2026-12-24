import {
  disciplineAccent,
  disciplineOrder,
  profile,
  type HeroCta,
  type InspectContent,
  type RoleProfile,
} from "@/constants";
import { getUi } from "@/i18n/getUi";
import ElectricityPortrait from "@/components/hero/ElectricityPortrait";
import HeroCtaButton from "@/components/hero/HeroCtaButton";
import HeroGreeting from "@/components/hero/HeroGreeting";
import HeroOrbit from "@/components/hero/HeroOrbit";
import MorphPortrait from "@/components/hero/MorphPortrait";
import OrbitHint from "@/components/hero/OrbitHint";
import OrbitStateProvider from "@/components/hero/OrbitStateProvider";
import Portrait from "@/components/hero/Portrait";
import PortraitTintPicker from "@/components/hero/PortraitTintPicker";
import InspectableOrbit from "@/components/inspect/InspectableOrbit";
import InspectButton from "@/components/inspect/InspectButton";
import { getElectricityMix } from "@/lib/electricityMix";

const titleLines = profile.title.split(" | ");
const titleSwapSeconds = 5;
const portraitTintSeconds = 0.4;
const titleSwapCycles = 3;
const metricColumns: Readonly<Record<number, string>> = { 4: "md:grid-cols-4" };

export interface HeroProps {
  readonly roleProfile?: RoleProfile;
}

function roleProfileCtas({ cvHref, deck }: RoleProfile, ctas: readonly HeroCta[]): readonly HeroCta[] {
  const hrefs: Readonly<Record<string, string>> = { resume: cvHref, portfolio: deck.pdfHref };
  return ctas.map((cta) => (cta.status === "available" ? { ...cta, href: hrefs[cta.id] ?? cta.href } : cta));
}

function roleProfileLines({ title, alternateTitle }: RoleProfile): readonly string[] {
  return alternateTitle ? [title, alternateTitle] : [title];
}

interface HeroPortraitProps {
  readonly roleProfile: RoleProfile | undefined;
  readonly inspect: InspectContent;
}

function HeroPortrait({ roleProfile, inspect }: HeroPortraitProps) {
  if (roleProfile === undefined) {
    return (
      <>
        <MorphPortrait>
          <Portrait tintable />
        </MorphPortrait>
        <InspectButton labels={inspect} />
      </>
    );
  }
  if (roleProfile.portraitTint) {
    return (
      <PortraitTintPicker {...roleProfile.portraitTint}>
        <Portrait tintable />
      </PortraitTintPicker>
    );
  }
  return <Portrait />;
}

export default async function Hero({ roleProfile }: HeroProps) {
  const ui = await getUi();
  const lines = roleProfile ? roleProfileLines(roleProfile) : titleLines;
  const spokenTitle = roleProfile?.title ?? titleLines.join(", ");
  const ctas = roleProfile ? roleProfileCtas(roleProfile, ui.hero.ctas) : ui.hero.ctas;
  const metrics = roleProfile?.metrics ?? ui.hero.metrics;
  const tintDisciplines = roleProfile ? roleProfile.portraitTint?.disciplines : disciplineOrder;
  const electricity = roleProfile?.electricity;
  const electricityMix = electricity ? await getElectricityMix() : null;
  const hasPortraitControl = tintDisciplines !== undefined || electricityMix !== null;
  return (
    <section
      id="about"
      aria-labelledby="hero-title"
      className="relative flex min-h-dvh tablet:min-h-0 items-center justify-center overflow-clip px-5 pt-[calc(var(--spacing-nav)+4rem)] pb-16 md:px-10 md:pt-45"
    >
      <OrbitStateProvider tints={tintDisciplines?.map((discipline) => disciplineAccent[discipline])}>
        <div className="pointer-events-none relative z-10 flex max-w-4xl flex-col items-center text-center">
          <div className="relative">
            {roleProfile ? (
              <HeroOrbit tintSeconds={portraitTintSeconds} />
            ) : (
              <InspectableOrbit tintSeconds={portraitTintSeconds} />
            )}
            <HeroPortrait roleProfile={roleProfile} inspect={ui.hero.inspect} />
            {electricity && electricityMix ? <ElectricityPortrait mix={electricityMix} content={electricity} /> : null}
          </div>

          <HeroGreeting
            text={ui.hero.greeting}
            accent={roleProfile?.accent}
            className={hasPortraitControl ? "mt-20 md:mt-26 hero-xl:mt-30" : "mt-12 md:mt-20 hero-xl:mt-26"}
          />

          <h1
            id="hero-title"
            data-inspect="h1"
            data-inspect-kind="text"
            data-inspect-compact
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

          <p data-inspect="p" data-inspect-kind="text" className="pointer-events-auto mt-4 max-w-2xl text-sm whitespace-pre-line text-ink-muted max-md:text-balance md:mt-6 md:text-base hero-xl:mt-10 hero-xl:max-w-[52.5rem] hero-xl:text-xl">
            {roleProfile?.intro ?? ui.hero.intro}
          </p>

          <div data-inspect="HeroCtaButton" data-inspect-kind="group" data-inspect-compact className="pointer-events-auto mt-6 flex flex-col gap-4 sm:flex-row md:mt-8 hero-xl:mt-13">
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
