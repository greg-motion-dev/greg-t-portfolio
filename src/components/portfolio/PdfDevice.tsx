import Image from "next/image";
import type { PortfolioDevice, PortfolioVisual } from "@/constants";

interface DeviceStyle {
  readonly frame: string;
  readonly screen: string;
}

export interface PdfDeviceProps {
  readonly visual: PortfolioVisual;
  readonly device: PortfolioDevice;
  readonly width: number;
  readonly domain?: string;
}

const deviceStyles = {
  browser: { frame: "rounded-lg border border-white/20 bg-surface", screen: "" },
  tablet: { frame: "rounded-[22px] border border-white/25 bg-surface p-3", screen: "rounded-[10px]" },
  phone: { frame: "rounded-[24px] border border-white/25 bg-surface p-[7px]", screen: "rounded-[17px]" },
  plain: { frame: "rounded-lg border border-white/20 bg-surface", screen: "" },
} as const satisfies Record<PortfolioDevice, DeviceStyle>;

function BrowserBar({ domain }: { readonly domain: string | undefined }) {
  return (
    <div className="flex h-[22px] items-center gap-3 border-b border-white/10 px-2.5">
      <span aria-hidden="true" className="flex gap-1">
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
      </span>
      {domain ? (
        <span className="flex-1 pr-8 text-center font-mono text-[11px] leading-none text-ink-muted">
          {domain}
        </span>
      ) : null}
    </div>
  );
}

export default function PdfDevice({ visual, device, width, domain }: PdfDeviceProps) {
  const style = deviceStyles[device];
  return (
    <div data-frame style={{ width }} className={`overflow-hidden ${style.frame}`}>
      {device === "browser" ? <BrowserBar domain={domain} /> : null}
      <Image
        src={visual.src}
        alt={visual.alt}
        width={visual.width}
        height={visual.height}
        sizes={`${width}px`}
        loading="eager"
        className={`block h-auto w-full ${style.screen}`}
      />
    </div>
  );
}
