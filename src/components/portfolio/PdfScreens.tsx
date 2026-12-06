import type { ResolvedPortfolioImage } from "@/lib/portfolioImage";
import PdfFrameRow from "@/components/portfolio/PdfFrameRow";

export interface PdfScreen {
  readonly image: ResolvedPortfolioImage;
  readonly caption: string;
}

export interface PdfScreensProps {
  readonly screens: readonly PdfScreen[];
}

export default function PdfScreens({ screens }: PdfScreensProps) {
  const hasPhone = screens.some((screen) => screen.image.frame === "phone");
  const rows = hasPhone ? [screens] : screens.map((screen) => [screen]);
  return (
    <div className="flex h-full min-h-0 flex-col justify-center gap-[6mm]">
      {rows.map((row) => (
        <div key={row[0]?.image.src} className={hasPhone ? "h-full min-h-0" : "min-h-0 flex-1"}>
          <PdfFrameRow
            items={row.map((screen) => ({ image: screen.image, caption: screen.caption }))}
            sizes={hasPhone ? "480px" : "640px"}
            align={hasPhone ? "center" : "start"}
          />
        </div>
      ))}
    </div>
  );
}
