interface RadarShieldProps {
  className?: string;
}

export function RadarShield({ className = '' }: RadarShieldProps) {
  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 220"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="radar-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#39ff88" stopOpacity="0.16" />
            <stop offset="65%" stopColor="#39ff88" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#39ff88" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sweep-grad" x1="110" y1="110" x2="195" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#39ff88" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#39ff88" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ambient radial core */}
        <circle cx="110" cy="110" r="98" fill="url(#radar-glow)" />

        {/* Concentric range rings */}
        <circle cx="110" cy="110" r="96" stroke="#39ff88" strokeOpacity="0.22" strokeWidth="1" />
        <circle
          cx="110"
          cy="110"
          r="70"
          stroke="#39ff88"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="110" cy="110" r="44" stroke="#39ff88" strokeOpacity="0.24" strokeWidth="1" />

        {/* Crosshair axes */}
        <line x1="14" y1="110" x2="206" y2="110" stroke="#39ff88" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="110" y1="14" x2="110" y2="206" stroke="#39ff88" strokeOpacity="0.12" strokeWidth="1" />

        {/* Outer tick markers */}
        <g stroke="#39ff88" strokeOpacity="0.4" strokeWidth="1.2">
          <line x1="110" y1="8" x2="110" y2="18" />
          <line x1="110" y1="202" x2="110" y2="212" />
          <line x1="8" y1="110" x2="18" y2="110" />
          <line x1="202" y1="110" x2="212" y2="110" />
        </g>

        {/* Rotating sweep sector */}
        <g className="animate-radar-sweep">
          <path d="M110 110 L110 14 A96 96 0 0 1 193 62 Z" fill="url(#sweep-grad)" />
          <line x1="110" y1="110" x2="110" y2="14" stroke="#39ff88" strokeOpacity="0.72" strokeWidth="1.5" />
        </g>

        {/* Passive radar blips */}
        <circle cx="152" cy="74" r="3" fill="#39ff88" fillOpacity="0.85" className="animate-status-pulse" />
        <circle cx="71" cy="146" r="2.2" fill="#39ff88" fillOpacity="0.55" />
        <circle cx="164" cy="138" r="2.4" fill="#ff4d5e" fillOpacity="0.75" />

        {/* Center Shield Emblem */}
        <g>
          <path
            d="M110 72L82 84.5V107C82 125.6 93.8 142.3 110 147.5C126.2 142.3 138 125.6 138 107V84.5L110 72Z"
            fill="#0c1410"
            stroke="#39ff88"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M110 80L89 89.2V106.5C89 120.8 98 133.7 110 138.2C122 133.7 131 120.8 131 106.5V89.2L110 80Z"
            fill="#39ff88"
            fillOpacity="0.08"
          />
          <path
            d="M99.5 109.5L106.8 116.8L121.5 101"
            stroke="#39ff88"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
