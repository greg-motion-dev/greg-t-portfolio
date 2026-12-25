const handPaths = {
  open: [
    "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
    "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",
    "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",
    "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",
  ],
  closed: [
    "M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0",
    "M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4",
    "M14 10V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",
    "M10 9.9V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5",
  ],
} as const;

const handSilhouettes = {
  open: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L6 14V6a2 2 0 0 1 4 0V4a2 2 0 0 1 4 0V6a2 2 0 0 1 4 0Z",
  closed: "M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8a2 2 0 0 1 4 0V9a2 2 0 0 1 4 0V8a2 2 0 0 1 4 0V9a2 2 0 0 1 4 0Z",
} as const satisfies Record<keyof typeof handPaths, string>;

export interface HandIconProps {
  readonly pose: keyof typeof handPaths;
  readonly className?: string;
}

export default function HandIcon({ pose, className }: HandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={0.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={handSilhouettes[pose]} stroke="none" className="fill-canvas" />
      {handPaths[pose].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
