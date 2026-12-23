import Image from "next/image";
import type { MotionMedia, MotionSoundLabel, MotionVideoVariant } from "@/constants";
import MotionSoundButton from "./MotionSoundButton";

export interface MotionMediaTileProps {
  readonly media: MotionMedia;
  readonly soundLabel: MotionSoundLabel;
}

interface VideoFrameProps {
  readonly variant: MotionVideoVariant;
  readonly src?: string;
  readonly poster?: string;
  readonly alt: string;
  readonly soundLabel: MotionSoundLabel | undefined;
  readonly seconds: number;
  readonly fullscreenOnMobileOnly: boolean;
  readonly className?: string;
}

const mediaRoot = "/media/motion";

const fullscreenOnMobileClasses =
  "sm:[&::-webkit-media-controls-fullscreen-button]:hidden";

function VideoFrame({ variant, src, poster, alt, soundLabel, seconds, fullscreenOnMobileOnly, className }: VideoFrameProps) {
  return (
    <div
      data-video-frame
      className={`relative overflow-hidden border border-white/10 bg-surface ${className ?? ""}`}
      style={{ aspectRatio: `${variant.width} / ${variant.height}` }}
    >
      <video
        src={src ?? `${mediaRoot}/${variant.id}.mp4`}
        poster={poster ?? `${mediaRoot}/${variant.id}.jpg`}
        preload="none"
        controls
        playsInline
        data-seconds={seconds}
        aria-label={alt}
        className={`size-full object-cover ${fullscreenOnMobileOnly ? fullscreenOnMobileClasses : ""}`}
      />
      {soundLabel === undefined ? null : <MotionSoundButton label={soundLabel} />}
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
            src={media.src}
            poster={media.poster}
            alt={media.alt}
            soundLabel={media.withSound ? soundLabel : undefined}
            seconds={media.seconds}
            fullscreenOnMobileOnly={media.fullscreenOnMobileOnly ?? false}
            className={media.mobile ? "max-sm:hidden" : undefined}
          />
          {media.mobile ? (
            <VideoFrame
              variant={media.mobile}
              alt={media.alt}
              soundLabel={media.withSound ? soundLabel : undefined}
              seconds={media.seconds}
              fullscreenOnMobileOnly={media.fullscreenOnMobileOnly ?? false}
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
            className="h-auto w-full object-cover"
            style={{ aspectRatio: `${media.width} / ${media.height}` }}
          />
        </div>
      )}
      <figcaption className="font-mono text-xs tracking-widest text-ink-muted uppercase">
        {media.label}
      </figcaption>
    </figure>
  );
}
