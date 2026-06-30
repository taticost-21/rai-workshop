export function Estrella8({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="estGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E8CE8A" />
          <stop offset="60%" stopColor="#C8A85D" />
          <stop offset="100%" stopColor="#A88040" />
        </radialGradient>
      </defs>
      <path
        d="M12 1 L13.2 8.8 L19.8 4.2 L15.2 10.8 L23 12 L15.2 13.2 L19.8 19.8 L13.2 15.2 L12 23 L10.8 15.2 L4.2 19.8 L8.8 13.2 L1 12 L8.8 10.8 L4.2 4.2 L10.8 8.8 Z"
        fill="url(#estGrad)"
      />
    </svg>
  );
}

export function EstrellaMini({ className = "" }: { className?: string }) {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M4 0.5 L4.4 3 L6.8 1.2 L5 3.6 L7.5 4 L5 4.4 L6.8 6.8 L4.4 5 L4 7.5 L3.6 5 L1.2 6.8 L3 4.4 L0.5 4 L3 3.6 L1.2 1.2 L3.6 3 Z"
        fill="#C8A85D"
      />
    </svg>
  );
}
