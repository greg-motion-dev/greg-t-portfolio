import type { ReactNode } from "react";
import type { PdfLink } from "@/components/portfolio/PdfLinks";

export interface PdfSlideProps {
  readonly pageLabel: string;
  readonly footerLabel: string;
  readonly footerLink?: PdfLink;
  readonly children: ReactNode;
  readonly showFooter?: boolean;
}

export default function PdfSlide({
  pageLabel,
  footerLabel,
  footerLink,
  children,
  showFooter = true,
}: PdfSlideProps) {
  return (
    <section
      data-slide
      className="relative flex h-[210mm] w-[297mm] shrink-0 flex-col overflow-hidden bg-canvas px-[14mm] pt-[12mm] pb-[16mm] text-ink [break-after:page] [page:portfolio] [print-color-adjust:exact] last:[break-after:auto]"
    >
      {children}
      {showFooter ? (
        <footer className="absolute inset-x-[14mm] bottom-[6mm] flex items-center justify-between font-mono text-[11px] tracking-widest text-ink-muted uppercase">
          <span>
            {footerLabel}
            {footerLink ? (
              <>
                {" · "}
                <a href={footerLink.href}>{footerLink.label}</a>
              </>
            ) : null}
          </span>
          <span className="tabular-nums">{pageLabel}</span>
        </footer>
      ) : null}
    </section>
  );
}
