type DecorProps = { className?: string };

export function Sparkle({ className = "h-8 w-8" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current stroke-ink ${className}`}
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 1C12 7.5 16.5 12 23 12C16.5 12 12 16.5 12 23C12 16.5 7.5 12 1 12C7.5 12 12 7.5 12 1Z" />
    </svg>
  );
}

export function Squiggle({ className = "h-4 w-40" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 120 12"
      className={`fill-none stroke-current ${className}`}
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <path d="M2 6 Q 12 -1 22 6 T 42 6 T 62 6 T 82 6 T 102 6 T 118 6" />
    </svg>
  );
}

export function Dot({ className = "h-6 w-6" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current stroke-ink ${className}`}
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}