import type { PdfLink } from "@/components/portfolio/PdfLinks";
import ShapeMarker from "@/components/ui/ShapeMarker";

export interface PdfContactProps {
  readonly title: string;
  readonly introLines: readonly string[];
  readonly availability: readonly string[];
  readonly email: string;
  readonly website: PdfLink;
}

export default function PdfContact({
  title,
  introLines,
  availability,
  email,
  website,
}: PdfContactProps) {
  return (
    <div className="flex flex-1 flex-col justify-center">
      <h2 className="text-[40px] leading-[1.25] font-black tracking-tight [word-spacing:0.15em] text-ink uppercase">
        {title}
      </h2>
      <p className="mt-12 text-[24px] leading-[1.4] text-ink">
        {introLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <ul className="mt-6 flex flex-col gap-2 font-mono text-[12px] tracking-wider text-ink-muted uppercase">
        {availability.map((line) => (
          <li key={line} className="flex items-center gap-3">
            <ShapeMarker shape="circle" className="size-2 text-brand-yellow" />
            {line}
          </li>
        ))}
      </ul>
      <a
        href={`mailto:${email}`}
        className="mt-12 self-start font-mono text-[36px] text-brand-yellow underline decoration-brand-yellow/30 decoration-2 underline-offset-8"
      >
        {email}
      </a>
      <a
        href={website.href}
        className="mt-6 self-start font-mono text-[14px] tracking-widest text-ink uppercase underline decoration-white/30 underline-offset-4"
      >
        {website.label}
      </a>
    </div>
  );
}
