export interface PdfContentsEntry {
  readonly key: string;
  readonly title: string;
  readonly page: number;
  readonly number?: string;
  readonly accentClassName?: string;
}

export interface PdfContentsProps {
  readonly title: string;
  readonly projectNumberLabel: string;
  readonly pageNumberLabel: string;
  readonly entries: readonly PdfContentsEntry[];
}

function padded(value: number): string {
  return String(value).padStart(2, "0");
}

export default function PdfContents({
  title,
  projectNumberLabel,
  pageNumberLabel,
  entries,
}: PdfContentsProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <h2 className="text-[32px] leading-none font-black tracking-tight text-ink uppercase">
        {title}
      </h2>
      <div className="mt-8 flex justify-between border-b border-white/10 pb-2 font-mono text-[11px] tracking-widest text-ink-muted uppercase">
        <span>{projectNumberLabel}</span>
        <span>{pageNumberLabel}</span>
      </div>
      <ol className="flex flex-col">
        {entries.map((entry) => (
          <li
            key={entry.key}
            className="flex items-baseline gap-5 border-b border-white/10 py-[9px]"
          >
            <span
              className={`w-[24px] font-mono text-[13px] font-bold tabular-nums ${entry.accentClassName ?? "text-ink-muted"}`}
            >
              {entry.number ?? ""}
            </span>
            <span className="text-[17px] font-bold text-ink">{entry.title}</span>
            <span className="ml-auto font-mono text-[13px] text-ink-muted tabular-nums">
              {padded(entry.page)}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
