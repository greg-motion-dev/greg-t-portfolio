import Image from "next/image";
import type { MotionMedia, MotionVideoVariant } from "@/constants";
import SoundIcon from "@/components/icons/SoundIcon";

export interface MotionMediaTileProps {
  readonly media: MotionMedia;
  readonly soundLabel: string;
}

interface VideoFrameProps {
  readonly variant: MotionVideoVariant;
  readonly alt: string;
  readonly soundLabel: string | undefined;
  readonly className?: string;
}

const mediaRoot = "/media/motion";

function VideoFrame({ variant, alt, soundLabel, className }: VideoFrameProps) {
  return (
    <div
      className={`relative overflow-hidden border border-white/10 bg-surface ${className ?? ""}`}
      style={{ aspectRatio: `${variant.width} / ${variant.height}` }}
    >
      <video
        src={`${mediaRoot}/${variant.id}.mp4`}
        poster={`${mediaRoot}/${variant.id}.jpg`}
        preload="none"
        controls
        playsInline
        aria-label={alt}
        className="size-full object-cover"
      />
      {soundLabel === undefined ? null : (
        <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-2 bg-canvas/80 px-2.5 py-1.5 font-mono text-[11px] tracking-widest text-ink uppercase">
          <SoundIcon className="size-3.5 text-brand-pink" />
          {soundLabel}
        </span>
      )}
    </div>
  );
}

export default function MotionMediaTile({ media, soundLabel }: MotionMediaTileProps) {
  return (
    <figure className="flex flex-col gap-3">
      {media.kind === "video" ? (
        <>
          <VideoFrame
            variant={media}
            alt={media.alt}
            soundLabel={media.withSound ? soundLabel : undefined}
            className={media.mobile ? "max-sm:hidden" : undefined}
          />
          {media.mobile ? (
            <VideoFrame
              variant={media.mobile}
              alt={media.alt}
              soundLabel={media.withSound ? soundLabel : undefined}
              className="sm:hidden"
            />
          ) : null}
        </>
      ) : (
        <div className="overflow-hidden border border-white/10 bg-surface">
          <Image
            src={media.src ?? `${mediaRoot}/${media.id}.jpg`}
            alt={media.alt}
            width={media.width}
            height={media.height}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      )}
      <figcaption className="font-mono text-xs tracking-widest text-ink-muted uppercase">
        {media.label}
      </figcaption>
    </figure>
  );
}
