export interface PdfLink {
  readonly label: string;
  readonly href: string;
  readonly destination?: "internal" | "external";
}

export interface PdfLinksProps {
  readonly links: readonly PdfLink[];
  readonly className?: string;
}

export default function PdfLinks({ links, className }: PdfLinksProps) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className ?? ""}`}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className={`inline-flex items-center gap-2 font-mono text-[12px] tracking-widest uppercase underline decoration-white/30 underline-offset-4 ${link.destination === "internal" ? "text-ink" : "text-ink-muted"}`}
          >
            {link.label}
            <span aria-hidden="true">{link.destination === "internal" ? "→" : "↗"}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
