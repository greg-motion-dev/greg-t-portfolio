import { profile } from "@/constants";
import { getUi } from "@/i18n/getUi";
import HeroCtaButton from "@/components/hero/HeroCtaButton";
import HeroOrbit from "@/components/hero/HeroOrbit";
import OrbitHint from "@/components/hero/OrbitHint";
import OrbitStateProvider from "@/components/hero/OrbitStateProvider";
import Portrait from "@/components/hero/Portrait";

const titleLines = profile.title.split(" | ");
const titleSwapSeconds = 5;
const titleSwapCycles = 3;

export default async function Hero() {
  const ui = await getUi();
  return (
    <section
      id="about"
      aria-labelledby="hero-title"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 pt-[calc(var(--spacing-nav)+4rem)] pb-16 md:px-10 md:pt-45"
    >
      <OrbitStateProvider>
        <div className="pointer-events-none relative z-10 flex max-w-4xl flex-col items-center text-center">
          <div className="relative">
            <HeroOrbit />
            <Portrait />
          </div>

          <p className="pointer-events-auto mt-12 font-mono text-sm text-brand-yellow md:mt-20 md:text-base hero-xl:mt-26 hero-xl:text-xl">
            {ui.hero.greeting}
          </p>

          <h1
            id="hero-title"
            className="pointer-events-auto mt-4 text-[1.75rem] leading-tight font-extrabold text-ink md:text-[2.875rem] md:leading-[1.15] hero-xl:mt-5 hero-xl:text-[3.25rem]"
          >
            <span className="sr-only">
              {profile.name}, {titleLines.join(", ")}
            </span>
            <span aria-hidden="true" className="grid justify-items-center">
              {titleLines.map((line, index) => (
                <span
                  key={line}
                  style={{
                    animationDelay: `${index * -titleSwapSeconds}s`,
                    animationIterationCount: titleSwapCycles + index / 2,
                  }}
                  className={`[grid-area:1/1] animate-title-swap motion-reduce:animate-none ${index > 0 ? "motion-reduce:hidden" : ""}`}
                >
                  {line}
                </span>
              ))}
            </span>
          </h1>

          <p className="pointer-events-auto mt-4 max-w-2xl text-sm text-ink-muted max-md:text-balance md:mt-6 md:text-base hero-xl:mt-10 hero-xl:max-w-[52.5rem] hero-xl:text-xl">
            {ui.hero.intro}
          </p>

          <div className="pointer-events-auto mt-6 flex flex-col gap-4 sm:flex-row md:mt-8 hero-xl:mt-13">
            {ui.hero.ctas.map((cta) => (
              <HeroCtaButton key={cta.id} cta={cta} />
            ))}
          </div>
        </div>
        <OrbitHint label={ui.hero.orbitHint} />
      </OrbitStateProvider>
    </section>
  );
}
