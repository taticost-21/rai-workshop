const lunaId = () => `luna-${Math.random().toString(36).slice(2, 7)}`;

export function Luna({ size = 80, className = "" }: { size?: number; className?: string }) {
  // IDs únicos para que múltiples instancias no colisionen
  const id = typeof window !== "undefined" ? "" : "ssr";
  const gradId = `lunaGrad${id}`;
  const maskId = `lunaMask${id}`;
  const filterId = `lunaSombra${id}`;

  // Centro y radio del círculo principal
  const cx = 40;
  const cy = 40;
  const r = 26;
  // El círculo de máscara desplazado hacia la derecha crea la forma creciente
  // Cuanto más a la derecha, más delgada la creciente
  const maskOffsetX = 18;
  const maskCx = cx + maskOffsetX;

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
        {/* Gradiente dorado: más claro en el borde iluminado (izquierda) */}
        <radialGradient id={gradId} cx="30%" cy="32%" r="70%" gradientUnits="objectBoundingBox">
          <stop offset="0%" stopColor="#F0DC9A" />
          <stop offset="35%" stopColor="#D4AD62" />
          <stop offset="75%" stopColor="#B8903A" />
          <stop offset="100%" stopColor="#9A7528" />
        </radialGradient>

        {/* Máscara: el círculo de fondo recorta el principal → forma creciente */}
        <mask id={maskId}>
          {/* Área visible: círculo completo en blanco */}
          <circle cx={cx} cy={cy} r={r} fill="white" />
          {/* Área recortada: círculo desplazado en negro */}
          <circle cx={maskCx} cy={cy} r={r + 1} fill="black" />
        </mask>

        <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#7A5E1A" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Sombra exterior suave */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#C8A85D"
        mask={`url(#${maskId})`}
        filter={`url(#${filterId})`}
        opacity="0.4"
      />

      {/* Luna creciente con gradiente dorado */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={`url(#${gradId})`}
        mask={`url(#${maskId})`}
      />

      {/* Hilo de brillo superior — efecto bordado */}
      <path
        d="M 26 22 Q 22 32 22 40 Q 22 50 27 58"
        stroke="#F5E4A8"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
        mask={`url(#${maskId})`}
      />

      {/* Punto de luz — detalle de hilo metálico */}
      <circle cx="24" cy="34" r="1.2" fill="#F5E4A8" opacity="0.6" mask={`url(#${maskId})`} />
      <circle cx="23" cy="46" r="0.8" fill="#F0DC9A" opacity="0.4" mask={`url(#${maskId})`} />
    </svg>
  );
}
