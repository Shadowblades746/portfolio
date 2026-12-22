type DecorProps = { className?: string };

/** Registration-mark plus sign */
export function Cross({ className = "h-8 w-8" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current stroke-ink ${className}`}
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9 1h6v8h8v6h-8v8H9v-8H1V9h8z" />
    </svg>
  );
}

/** Hex nut */
export function Hex({ className = "h-10 w-10" }: DecorProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`fill-current stroke-ink ${className}`}
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 1.5l9 5.25v10.5L12 22.5l-9-5.25V6.75z" />
      <circle cx="12" cy="12" r="3.5" className="fill-paper" />
    </svg>
  );
}