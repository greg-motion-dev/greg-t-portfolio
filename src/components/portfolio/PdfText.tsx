export interface PdfTextProps {
  readonly text: string;
  readonly className?: string;
}

const confirmClasses = "bg-brand-pink/15 px-1 text-brand-pink ring-1 ring-brand-pink/60";

export default function PdfText({ text, className }: PdfTextProps) {
  const needsConfirmation = text.includes("[CONFIRM");
  return (
    <p className={`text-pretty ${className ?? ""} ${needsConfirmation ? confirmClasses : ""}`}>
      {text}
    </p>
  );
}
