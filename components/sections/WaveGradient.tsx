export default function WaveGradient() {
  return (
    <div className="relative w-full overflow-hidden bg-white" style={{ height: '96px' }} aria-hidden="true">
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          {/* Gradient principal : bleu → violet → rose */}
          <linearGradient id="wg-base" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#818cf8" />
            <stop offset="30%"  stopColor="#a855f7" />
            <stop offset="65%"  stopColor="#e879f9" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>

          {/* Gradient couche intermédiaire : plus clair */}
          <linearGradient id="wg-mid" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#a5b4fc" />
            <stop offset="35%"  stopColor="#c084fc" />
            <stop offset="70%"  stopColor="#f0abfc" />
            <stop offset="100%" stopColor="#fda4af" />
          </linearGradient>

          {/* Gradient couche haute : très clair / pastel */}
          <linearGradient id="wg-top" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#c7d2fe" />
            <stop offset="40%"  stopColor="#ddd6fe" />
            <stop offset="75%"  stopColor="#fbcfe8" />
            <stop offset="100%" stopColor="#fecdd3" />
          </linearGradient>
        </defs>

        {/* Couche 1 — base, remplit tout le bas */}
        <path
          d="M0,48 C200,12 400,76 600,44 C800,12 1000,68 1200,38 C1320,20 1400,48 1440,42 L1440,96 L0,96 Z"
          fill="url(#wg-base)"
        />

        {/* Couche 2 — intermédiaire, légèrement décalée */}
        <path
          d="M0,58 C160,30 380,82 620,54 C860,26 1060,72 1280,50 C1380,38 1430,58 1440,56 L1440,96 L0,96 Z"
          fill="url(#wg-mid)"
          opacity="0.70"
        />

        {/* Couche 3 — plus haute, très translucide, crée la profondeur */}
        <path
          d="M0,68 C120,48 300,88 520,66 C740,44 940,80 1160,62 C1320,50 1410,70 1440,68 L1440,96 L0,96 Z"
          fill="url(#wg-top)"
          opacity="0.55"
        />

        {/* Couche 4 — effet de lumière sur les crêtes */}
        <path
          d="M0,76 C100,62 260,90 460,74 C660,58 860,86 1080,72 C1260,60 1380,78 1440,76 L1440,96 L0,96 Z"
          fill="white"
          opacity="0.22"
        />
      </svg>
    </div>
  )
}
