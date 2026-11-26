import React from "react";

const CHAKRA = ["#8e44c8", "#5b3fb5", "#3d9be0", "#4cae5a", "#f2c824", "#f08a24", "#e0473f"];
const DOT_Y = [138, 180, 222, 262, 300, 332, 352];

/* Meditating figure, lotus and gold arcs - echoes the logo */
export function HeroArt() {
  const petals = [-72, -50, -26, 0, 26, 50, 72];
  return (
    <svg className="hero-art" viewBox="0 0 400 460" role="img" aria-label="Meditating figure with seven chakra points on a lotus">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3bd6a" />
          <stop offset="1" stopColor="#b8862e" />
        </linearGradient>
        <linearGradient id="petal" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f6c9da" />
          <stop offset="1" stopColor="#fbe6ee" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#f3e8fa" stopOpacity="0" />
        </radialGradient>
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="200" cy="230" r="200" fill="url(#halo)" />
      <path d="M30 400 A170 190 0 0 1 370 400" fill="none" stroke="url(#gold)" strokeWidth="2" />
      <path d="M78 380 A122 150 0 0 1 322 380" fill="none" stroke="url(#gold)" strokeWidth="1.4" opacity=".7" />
      <circle cx="78" cy="380" r="3.5" fill="#c9983f" />
      <circle cx="322" cy="380" r="3.5" fill="#c9983f" />
      <path d="M200 36 v34 M183 53 h34 M189 42 l22 22 M211 42 l-22 22" stroke="#c9983f" strokeWidth="1.6" strokeLinecap="round" />

      <g transform="translate(200 372)">
        {petals.map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M0 0 C -34 -44 -34 -120 0 -168 C 34 -120 34 -44 0 0Z"
            fill="url(#petal)"
            stroke="#f0b3c8"
            strokeWidth="1"
            opacity={a === 0 ? 0.55 : 0.9}
          />
        ))}
      </g>

      <g fill="none" stroke="url(#gold)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="200" cy="120" r="22" />
        {[1, -1].map((s) => (
          <g key={s} transform={s === -1 ? "translate(400 0) scale(-1 1)" : undefined}>
            <path d="M188 146 C166 150 154 170 150 204 C146 246 140 282 128 316 C152 326 180 318 196 300" />
            <path d="M200 372 C160 366 112 370 100 354 C112 336 170 336 200 346" />
          </g>
        ))}
      </g>

      {CHAKRA.map((c, i) => (
        <circle
          key={c}
          className="chakra-dot"
          style={{ animationDelay: `${i * 0.28}s` }}
          cx="200"
          cy={DOT_Y[i] - 0}
          r="9"
          fill={c}
          filter="url(#glow)"
        />
      ))}
    </svg>
  );
}

/* Lotus + flame used in the final call-to-action band */
export function CtaArt() {
  return (
    <svg className="cta-art" viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <radialGradient id="flame" cx="50%" cy="60%" r="50%">
          <stop offset="0" stopColor="#fff7d6" />
          <stop offset="1" stopColor="#f2c14e" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="150" r="140" fill="none" stroke="#e3bd6a" strokeWidth="1.5" />
      <circle cx="150" cy="150" r="112" fill="none" stroke="#e3bd6a" strokeWidth="1" opacity=".6" />
      <g transform="translate(150 190)">
        {[-62, -40, -20, 20, 40, 62].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 0 C -28 -34 -28 -96 0 -130 C 28 -96 28 -34 0 0Z" fill="#6d3fb0" stroke="#e3bd6a" strokeWidth="1" />
        ))}
        <path d="M0 0 C -26 -34 -26 -96 0 -134 C 26 -96 26 -34 0 0Z" fill="url(#flame)" />
      </g>
    </svg>
  );
}

const common = { width: 34, height: 34, viewBox: "0 0 40 40", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export function ServiceIcon({ name }) {
  switch (name) {
    case "aura":
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="6" />
          <circle cx="20" cy="20" r="11" opacity=".7" />
          <circle cx="20" cy="20" r="16" opacity=".4" />
        </svg>
      );
    case "chakra":
      return (
        <svg {...common}>
          <circle cx="20" cy="7" r="2.4" />
          <circle cx="20" cy="14" r="2.4" />
          <circle cx="20" cy="21" r="2.4" />
          <circle cx="20" cy="28" r="2.4" />
          <path d="M8 36 C14 30 26 30 32 36" />
        </svg>
      );
    case "vastu":
      return (
        <svg {...common}>
          <path d="M6 20 L20 7 L34 20" />
          <path d="M10 18 V33 H30 V18" />
          <path d="M20 33 V24" />
          <path d="M20 2 V5 M36 20 H39 M1 20 H4" opacity=".6" />
        </svg>
      );
    case "havan":
      return (
        <svg {...common}>
          <path d="M20 5 C26 13 29 17 27 23 C26 27 23 29 20 29 C17 29 14 27 13 23 C12 19 16 17 17 12 C18 9 19 7 20 5Z" />
          <path d="M8 34 H32 M12 31 H28" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M20 33 C10 27 6 20 6 14 C6 9 10 6 14 7 C17 8 19 10 20 12 C21 10 23 8 26 7 C30 6 34 9 34 14 C34 20 30 27 20 33Z" />
          <path d="M20 12 V22" opacity=".6" />
        </svg>
      );
  }
}

export function SocialIcon({ name }) {
  const p = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (name === "instagram")
    return (
      <svg {...p}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    );
  if (name === "facebook")
    return (
      <svg {...p}>
        <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
      </svg>
    );
  return (
    <svg {...p}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" />
    </svg>
  );
}
