import Image from "next/image";
import type { ProjectFrame } from "@/constants";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import BrowserFrame from "@/components/projects/BrowserFrame";
import PhoneFrame from "@/components/projects/PhoneFrame";

export interface FrameChrome {
  readonly vertical: number;
  readonly horizontal: number;
}

const frameChrome = {
  browser: { vertical: 38, horizontal: 0 },
  phone: { vertical: 18, horizontal: 18 },
  none: { vertical: 2, horizontal: 2 },
} as const satisfies Record<ProjectFrame, FrameChrome>;

const minimumPhoneRatio = 9 / 19.5;

export function chromeOf(frame: ProjectFrame): FrameChrome {
  return frameChrome[frame];
}

export function contentRatioOf(image: ResolvedPortfolioImage, ratio?: number): number {
  const natural = ratio ?? image.width / image.height;
  return image.frame === "phone" ? Math.max(natural, minimumPhoneRatio) : natural;
}

export interface PdfFramedImageProps {
  readonly image: ResolvedPortfolioImage;
  readonly sizes: string;
  readonly domain?: string;
  readonly width?: string;
  readonly ratio?: number;
  readonly fill?: boolean;
}

function Picture({
  image,
  sizes,
  ratio,
  fill,
}: {
  readonly image: ResolvedPortfolioImage;
  readonly sizes: string;
  readonly ratio: number;
  readonly fill: boolean;
}) {
  return (
    <div
      className={`relative w-full ${fill ? "min-h-0 flex-1" : ""}`}
      style={fill ? undefined : { aspectRatio: ratio }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        loading="eager"
        unoptimized={image.src.endsWith(".svg")}
        className="object-cover object-top"
      />
    </div>
  );
}

export default function PdfFramedImage({
  image,
  sizes,
  domain,
  width,
  ratio,
  fill = false,
}: PdfFramedImageProps) {
  const contentRatio = contentRatioOf(image, ratio);
  const sizing = fill ? "flex h-full w-full flex-col" : "";
  const style = fill ? undefined : { width };
  const picture = <Picture image={image} sizes={sizes} ratio={contentRatio} fill={fill} />;
  if (image.frame === "browser") {
    return (
      <BrowserFrame domain={domain} className={`shadow-none ${sizing}`} style={style}>
        {picture}
      </BrowserFrame>
    );
  }
  if (image.frame === "phone" && !fill) {
    return <PhoneFrame style={style}>{picture}</PhoneFrame>;
  }
  return (
    <div
      className={`overflow-hidden rounded-lg border border-white/15 bg-surface ${sizing}`}
      style={style}
    >
      {picture}
    </div>
  );
}
