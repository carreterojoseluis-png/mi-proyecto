export function Iso({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M50 8 L88 46 L74 60 L50 36 L42 44 L58 60 L44 74 L28 58 L20 66 L36 82 L24 94 L8 78 L50 8 Z"
        fill="#FFCC33"
      />
      <rect x="58" y="76" width="16" height="16" transform="rotate(45 66 84)" fill="#fff" />
    </svg>
  );
}
