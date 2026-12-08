import PdfUiText from "@/components/portfolio/PdfUiText";

export interface PdfTextProps {
  readonly text: string;
  readonly className?: string;
}

export default function PdfText({ text, className }: PdfTextProps) {
  return (
    <p className={`text-pretty ${className ?? ""}`}>
      <PdfUiText text={text} />
    </p>
  );
}
