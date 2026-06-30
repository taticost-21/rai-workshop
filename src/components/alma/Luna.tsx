export function Luna({ size = 80, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="lunaGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E8CE8A" />
          <stop offset="45%" stopColor="#C8A85D" />
          <stop offset="100%" stopColor="#9A7A35" />
        </radialGradient>
        <filter id="lunaSombra" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#9A7A35" floodOpacity="0.3" />
        </filter>
      </defs>
      {/* Forma de luna creciente */}
      <path
        d="M52 12 C52 12 62 22 62 40 C62 58 52 68 52 68 C52 68 32 66 26 52 C20 38 24 22 36 16 C42 13 48 11 52 12Z"
        fill="url(#lunaGrad)"
        filter="url(#lunaSombra)"
        opacity="0.95"
      />
      {/* Recorte interior para creciente */}
      <path
        d="M50 15 C50 15 44 20 42 30 C40 40 42 52 46 60 C40 62 30 60 25 52 C20 44 21 28 30 20 C38 13 48 13 50 15Z"
        fill="#F2EDE6"
        opacity="0.98"
      />
      {/* Brillos bordado */}
      <path
        d="M55 20 C57 22 59 28 59 35"
        stroke="#E8CE8A"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="57" cy="38" r="1" fill="#E8CE8A" opacity="0.5" />
    </svg>
  );
}
