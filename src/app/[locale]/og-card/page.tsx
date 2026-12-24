import Image from "next/image";
import { notFound } from "next/navigation";
import { heroPortrait, previewCards, profile, type PreviewCard } from "@/constants";
import { getUi } from "@/i18n/getUi";
import CvOrbit from "@/components/cv/CvOrbit";
import { accentBgClasses, accentTextClasses } from "@/components/ui/accentClasses";

const cards: Readonly<Record<string, PreviewCard | undefined>> = previewCards;

export default async function OgCardPage({ searchParams }: PageProps<"/[locale]/og-card">) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  const { profile: cardId } = await searchParams;
  const card = typeof cardId === "string" ? cards[cardId] : undefined;
  if (cardId !== undefined && card === undefined) {
    notFound();
  }
  const ui = await getUi();
  const accent = card?.accent ?? "yellow";
  const tinted = accent !== "yellow";
  const roles = card ? [card.role] : profile.title.split(" | ");

  return (
    <main className="flex flex-1 items-center justify-center bg-canvas p-10">
      <div
        data-og-card
        className="flex h-[315px] w-[600px] shrink-0 flex-col items-center justify-center overflow-hidden bg-canvas text-center text-ink"
      >
        <div className="relative mt-[22px] mb-[16px] flex h-[31.8mm] w-[57mm] scale-[1.36] items-center justify-center">
          <CvOrbit />
          <div className="relative isolate size-[25mm] overflow-hidden rounded-full">
            <Image
              src={heroPortrait.src}
              alt={ui.hero.portraitAlt}
              width={heroPortrait.width}
              height={heroPortrait.height}
              sizes="200px"
              loading="eager"
              className={`size-full object-cover ${tinted ? "brightness-135 grayscale" : ""}`}
            />
            {tinted && (
              <div aria-hidden="true" className={`absolute inset-0 mix-blend-multiply ${accentBgClasses[accent]}`} />
            )}
          </div>
        </div>
        <p className={`font-mono text-[11px] ${accentTextClasses[accent]}`}>{ui.hero.greeting}</p>
        <h1 className="mt-2 text-[2.375rem] leading-none font-extrabold tracking-[0.02em] uppercase">
          {profile.name}
        </h1>
        <p className="mt-2.5 font-mono text-[11px] text-ink-muted">
          {roles.join(" · ")} · {profile.website.label}
          {card?.path}
        </p>
      </div>
    </main>
  );
}
