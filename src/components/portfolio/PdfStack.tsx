export interface PdfStackProps {
  readonly stack: readonly string[];
}

export default function PdfStack({ stack }: PdfStackProps) {
  return (
    <ul className="flex flex-wrap gap-1.5 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
      {stack.map((technology) => (
        <li key={technology} className="border border-white/10 px-2 py-0.5">
          {technology}
        </li>
      ))}
    </ul>
  );
}
