export function RamitaCeleste({ className = "" }: { className?: string }) {
  return (
    <svg
      width="120"
      height="28"
      viewBox="0 0 120 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="ramaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C8A85D" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#C8A85D" />
          <stop offset="100%" stopColor="#C8A85D" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {/* Tallo central */}
      <line x1="10" y1="14" x2="110" y2="14" stroke="url(#ramaGrad)" strokeWidth="1" />
      {/* Hojas lado izquierdo */}
      <path d="M30 14 Q26 9 22 10" stroke="#C8A85D" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M30 14 Q26 18 22 17" stroke="#C8A85D" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M45 14 Q42 9 38 10" stroke="#C8A85D" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M45 14 Q42 18 38 17" stroke="#C8A85D" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.8" />
      {/* Centro */}
      <circle cx="60" cy="14" r="2" fill="#C8A85D" opacity="0.9" />
      {/* Hojas lado derecho */}
      <path d="M75 14 Q78 9 82 10" stroke="#C8A85D" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M75 14 Q78 18 82 17" stroke="#C8A85D" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M90 14 Q93 9 97 10" stroke="#C8A85D" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M90 14 Q93 18 97 17" stroke="#C8A85D" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.8" />
      {/* Puntos terminales */}
      <circle cx="10" cy="14" r="1.5" fill="#C8A85D" opacity="0.5" />
      <circle cx="110" cy="14" r="1.5" fill="#C8A85D" opacity="0.5" />
    </svg>
  );
}

export function RamitaLuna({ className = "" }: { className?: string }) {
  return (
    <svg
      width="140"
      height="36"
      viewBox="0 0 140 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="ramaLunaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C8A85D" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#C8A85D" />
          <stop offset="100%" stopColor="#C8A85D" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      {/* Tallo */}
      <line x1="5" y1="18" x2="130" y2="18" stroke="url(#ramaLunaGrad)" strokeWidth="0.8" />
      {/* Hojas */}
      <path d="M25 18 Q21 12 17 13" stroke="#C8A85D" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M25 18 Q21 23 17 22" stroke="#C8A85D" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M40 18 Q37 13 33 14" stroke="#C8A85D" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M40 18 Q37 22 33 21" stroke="#C8A85D" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* Luna central */}
      <path d="M70 10 C70 10 76 13 76 18 C76 23 70 26 70 26 C70 26 63 25 62 20 C61 15 64 11 68 10 C69 9.8 69.5 9.9 70 10Z" fill="#C8A85D" opacity="0.9" />
      <path d="M69 11 C69 11 67 13 67 17 C67 21 69 24 69 24 C66 23.5 63 21 63 18 C63 15 66 11 69 11Z" fill="#F2EDE6" />
      {/* Hojas derecha */}
      <path d="M100 18 Q103 13 107 14" stroke="#C8A85D" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M100 18 Q103 22 107 21" stroke="#C8A85D" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M115 18 Q118 13 122 14" stroke="#C8A85D" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M115 18 Q118 22 122 21" stroke="#C8A85D" strokeWidth="0.7" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx="5" cy="18" r="1.2" fill="#C8A85D" opacity="0.4" />
      <circle cx="130" cy="18" r="1.2" fill="#C8A85D" opacity="0.4" />
    </svg>
  );
}
