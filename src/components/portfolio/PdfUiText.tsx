import { Fragment } from "react";

export interface PdfUiTextProps {
  readonly text: string;
}

export default function PdfUiText({ text }: PdfUiTextProps) {
  return text.split(/\bUI\b/).map((part, index) => (
    <Fragment key={index}>
      {index > 0 ? (
        <span className="tracking-normal whitespace-nowrap">
          U<span className="[font-feature-settings:'ss01']">I</span>
        </span>
      ) : null}
      {part}
    </Fragment>
  ));
}
