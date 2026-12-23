export interface SoundIconProps {
  readonly audible: boolean;
  readonly animated: boolean;
  readonly className?: string;
}

const partClasses = "transition-[opacity,scale] duration-200 origin-[11px_12px] motion-reduce:transition-none";

const partVisibilityClasses = {
  shown: "opacity-100 scale-100",
  hidden: "opacity-0 scale-75",
} as const;

export default function SoundIcon({ audible, animated, className }: SoundIconProps) {
  const waveClasses = animated ? "animate-sound-wave motion-reduce:animate-none" : "";
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
      <g data-sound-part="waves" className={`${partClasses} ${partVisibilityClasses[audible ? "shown" : "hidden"]}`}>
        <path className={waveClasses} d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path className={`${waveClasses} [animation-delay:200ms]`} d="M19 5a10 10 0 0 1 0 14" />
      </g>
      <g data-sound-part="mute" className={`${partClasses} ${partVisibilityClasses[audible ? "hidden" : "shown"]}`}>
        <path d="m16 9 6 6" />
        <path d="m22 9-6 6" />
      </g>
    </svg>
  );
}
