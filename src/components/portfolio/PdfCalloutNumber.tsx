export interface PdfCalloutNumberProps {
  readonly value: number;
  readonly accentClassName: string;
}

export default function PdfCalloutNumber({ value, accentClassName }: PdfCalloutNumberProps) {
  return (
    <span
      className={`inline-flex size-[26px] shrink-0 items-center justify-center rounded-md border-2 border-current bg-canvas font-mono text-[13px] leading-none font-bold tabular-nums ${accentClassName}`}
    >
      {value}
    </span>
  );
}
