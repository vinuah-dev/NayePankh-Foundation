export default function Wings({ className = "", size = 120 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <path d="M60 96C40 90 24 74 22 50" opacity="0.9" />
        <path d="M60 96C44 84 34 70 32 52" opacity="0.7" />
        <path d="M60 96C48 78 44 64 44 52" opacity="0.5" />
        <path d="M60 96C80 90 96 74 98 50" opacity="0.9" />
        <path d="M60 96C76 84 86 70 88 52" opacity="0.7" />
        <path d="M60 96C72 78 76 64 76 52" opacity="0.5" />
      </g>
      <circle cx="60" cy="100" r="4" fill="currentColor" />
    </svg>
  );
}
