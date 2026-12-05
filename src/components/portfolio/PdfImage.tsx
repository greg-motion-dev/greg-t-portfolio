import Image from "next/image";
import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";

export type PdfImageFit = "cover" | "natural";

export interface PdfImageProps {
  readonly image: ResolvedPortfolioImage;
  readonly sizes: string;
  readonly fit?: PdfImageFit;
  readonly className?: string;
}

export default function PdfImage({ image, sizes, fit = "cover", className }: PdfImageProps) {
  const unoptimized = image.src.endsWith(".svg");
  if (fit === "natural") {
    return (
      <div className={`flex min-h-0 items-center justify-center ${className ?? ""}`}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading="eager"
          unoptimized={unoptimized}
          className="h-auto max-h-full w-auto max-w-full border border-white/10 object-contain"
        />
      </div>
    );
  }
  return (
    <div
      className={`relative overflow-hidden border border-white/10 bg-surface ${className ?? ""}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        loading="eager"
        unoptimized={unoptimized}
        className="object-cover object-top"
      />
    </div>
  );
}
