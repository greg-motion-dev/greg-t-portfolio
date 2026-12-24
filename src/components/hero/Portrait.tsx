import Image from "next/image";
import { heroPortrait } from "@/constants";
import { getUi } from "@/i18n/getUi";

export interface PortraitProps {
  readonly tintable?: boolean;
}

export default async function Portrait({ tintable = false }: PortraitProps) {
  const ui = await getUi();
  return (
    <Image
      data-inspect="Portrait"
      data-inspect-kind="box"
      data-inspect-compact
      src={heroPortrait.src}
      alt={ui.hero.portraitAlt}
      width={heroPortrait.width}
      height={heroPortrait.height}
      sizes="(min-width: 1920px) and (min-height: 1200px) 258px, (min-width: 768px) 198px, 132px"
      preload
      className={`relative size-33 shrink-0 object-cover md:size-49.5 hero-xl:size-[16.0875rem] ${tintable ? "" : "-z-20 rounded-full bg-brand-yellow"}`}
    />
  );
}
