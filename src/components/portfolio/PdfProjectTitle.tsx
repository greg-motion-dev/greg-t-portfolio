export interface PdfProjectTitleProps {
  readonly title: string;
  readonly className: string;
}

const subtitlePattern = /^(.+?)\s*\((.+)\)$/;

export default function PdfProjectTitle({ title, className }: PdfProjectTitleProps) {
  const [, name = title, subtitle] = subtitlePattern.exec(title) ?? [];
  return (
    <h2 className={className}>
      <span className="block leading-[1.05] font-black tracking-tight text-balance text-ink uppercase">
        {name}
      </span>
      {subtitle ? (
        <span className="mt-2 block text-[18px] leading-snug font-normal text-balance text-ink-muted">
          {subtitle}
        </span>
      ) : null}
    </h2>
  );
}
