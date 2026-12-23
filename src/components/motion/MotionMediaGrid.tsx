import type { MotionMedia, MotionMediaColumns, MotionSoundLabel } from "@/constants";
import MotionMediaTile from "@/components/motion/MotionMediaTile";

export interface MotionMediaGridProps {
  readonly media: readonly MotionMedia[];
  readonly columns: MotionMediaColumns;
  readonly soundLabel: MotionSoundLabel;
}

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
} as const satisfies Record<MotionMediaColumns, string>;

export default function MotionMediaGrid({ media, columns, soundLabel }: MotionMediaGridProps) {
  return (
    <div className={`grid gap-6 ${columnClasses[columns]}`}>
      {media.map((item) => (
        <MotionMediaTile key={item.id} media={item} soundLabel={soundLabel} />
      ))}
    </div>
  );
}
