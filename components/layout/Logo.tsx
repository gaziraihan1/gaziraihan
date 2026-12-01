/**
 * The Interlocked RG logo mark — one shared stem carries both letters;
 * the R's leg dives into the G's bowl and lands on the G's crossbar,
 * the single lime segment. Drawn paths (not type), flat colors only.
 * The letter strokes use currentColor; the crossbar is always lime.
 */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="30">
        <path d="M78 36 V204" strokeLinecap="square" />
        <path
          d="M78 36 H130 A33 33 0 0 1 130 102 H78"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
        <path d="M104 102 L138 136" strokeLinecap="square" />
        <path d="M145 106 A49 49 0 1 0 177 152" strokeLinecap="round" />
      </g>
      <path
        d="M177 152 H140"
        fill="none"
        stroke="#C8F04A"
        strokeWidth="30"
        strokeLinecap="butt"
      />
    </svg>
  );
}
