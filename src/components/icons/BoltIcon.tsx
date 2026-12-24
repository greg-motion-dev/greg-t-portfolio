export interface BoltIconProps {
  readonly className?: string;
}

export default function BoltIcon({ className }: BoltIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d="M14 2 4 14h7l-1 8 10-12h-7z" />
    </svg>
  );
}
