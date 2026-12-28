import type { MotionProcessNote as MotionProcessNoteData } from "@/constants";
import ChevronDownIcon from "@/components/icons/ChevronDownIcon";

export interface MotionProcessNoteProps {
  readonly note: MotionProcessNoteData;
}

export default function MotionProcessNote({ note }: MotionProcessNoteProps) {
  return (
    <details className="group/note mt-12 border border-white/10 bg-surface">
      <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-6 p-5 md:px-8 md:py-6 [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg font-bold text-ink">{note.title}</h3>
        <ChevronDownIcon className="size-5 shrink-0 text-ink-muted transition-transform group-open/note:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div className="flex max-w-3xl flex-col gap-5 px-5 pt-3 pb-6 leading-relaxed text-pretty text-ink-muted md:px-8 md:pb-8">
        {note.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </details>
  );
}
