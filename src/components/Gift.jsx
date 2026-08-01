import { motion } from "framer-motion";
import "./Gift.css";

const ROSES = [
  { x: 38, y: 54, r: 14, fill: "#c0405a", swirl: "#7c1c30" },
  { x: 62, y: 40, r: 15.5, fill: "#d4566d", swirl: "#8f2036" },
  { x: 85, y: 57, r: 13, fill: "#b03350", swirl: "#6f1526" },
  { x: 48, y: 76, r: 12, fill: "#d97088", swirl: "#8f2036" },
  { x: 76, y: 78, r: 12.5, fill: "#c0405a", swirl: "#7c1c30" },
];

// Baby's breath scattered between the blooms.
const FILLER = [
  [28, 40], [52, 22], [78, 28], [98, 44], [34, 68],
  [64, 62], [92, 74], [44, 40], [70, 92], [24, 56],
];

function Bouquet() {
  return (
    <svg viewBox="0 0 120 152" className="gift__svg gift__svg--bouquet" aria-hidden="true">
      <defs>
        <linearGradient id="giftWrap" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="55%" stopColor="#f7e9e2" />
          <stop offset="100%" stopColor="#e9d3ca" />
        </linearGradient>
      </defs>

      {/* Leaves behind the blooms */}
      <g fill="#5f7a53" opacity="0.85">
        <path d="M60 96C44 92 30 78 26 60c16 2 30 14 34 30z" />
        <path d="M60 96c16-4 30-18 34-36-16 2-30 14-34 30z" />
        <path d="M60 98c-9-6-16-18-17-32 9 6 16 18 17 30z" opacity="0.7" />
      </g>

      {FILLER.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill="#fffdf6" opacity="0.9" />
      ))}

      {ROSES.map((rose, i) => (
        <g key={i} transform={`translate(${rose.x} ${rose.y})`}>
          <circle r={rose.r} fill={rose.fill} />
          <circle r={rose.r} fill="none" stroke={rose.swirl} strokeWidth="0.8" opacity="0.4" />
          {/* Petal spiral */}
          <path
            d={`M0 ${-rose.r * 0.52} A${rose.r * 0.52} ${rose.r * 0.52} 0 1 1 ${-rose.r * 0.4} ${rose.r * 0.3} A${rose.r * 0.32} ${rose.r * 0.32} 0 1 0 ${rose.r * 0.2} ${rose.r * 0.12}`}
            fill="none"
            stroke={rose.swirl}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse
            cx={-rose.r * 0.3}
            cy={-rose.r * 0.42}
            rx={rose.r * 0.36}
            ry={rose.r * 0.22}
            fill="#ffffff"
            opacity="0.22"
          />
        </g>
      ))}

      {/* Paper cone */}
      <path d="M26 90 L60 150 L94 90 Z" fill="url(#giftWrap)" />
      <path d="M26 90 L60 150 L60 90 Z" fill="#000000" opacity="0.05" />
      <path d="M26 90 L60 150 L94 90" fill="none" stroke="#d8bcb2" strokeWidth="1.1" />
      <path d="M60 90 L60 150" stroke="#d8bcb2" strokeWidth="0.8" opacity="0.7" />

      {/* Ribbon */}
      <g>
        <path d="M46 118 H74" stroke="#a62639" strokeWidth="5" strokeLinecap="round" />
        <path d="M60 118c-7-8-16-6-15 1 1 6 10 6 15-1z" fill="#c0405a" />
        <path d="M60 118c7-8 16-6 15 1-1 6-10 6-15-1z" fill="#c0405a" />
        <circle cx="60" cy="118.5" r="3.2" fill="#8f2036" />
        <path d="M57 122 L52 133" stroke="#a62639" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M63 122 L69 132" stroke="#a62639" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

const HEART =
  "M65 106C26 79 13 59 13 43 13 27 25 17 39 17c10 0 20 6 26 16 6-10 16-16 26-16 14 0 26 10 26 26 0 16-13 36-52 63z";

function Chocolates() {
  return (
    <svg viewBox="0 0 130 118" className="gift__svg gift__svg--box" aria-hidden="true">
      <defs>
        <linearGradient id="giftBox" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#c94055" />
          <stop offset="55%" stopColor="#a62639" />
          <stop offset="100%" stopColor="#6f1526" />
        </linearGradient>
        <clipPath id="giftHeartClip">
          <path d={HEART} />
        </clipPath>
      </defs>

      {/* Box side, so the lid reads as having depth */}
      <path d={HEART} transform="translate(0 6)" fill="#5d1122" />
      <path d={HEART} fill="url(#giftBox)" />

      {/* Gold bands, clipped to the lid */}
      <g clipPath="url(#giftHeartClip)">
        <rect x="58" y="0" width="13" height="118" fill="#d4af37" opacity="0.92" />
        <rect x="0" y="48" width="130" height="13" fill="#d4af37" opacity="0.92" />
        <rect x="58" y="0" width="4" height="118" fill="#f0d071" opacity="0.5" />
        <rect x="0" y="48" width="130" height="4" fill="#f0d071" opacity="0.5" />
      </g>

      <path d={HEART} fill="none" stroke="#4f0f1c" strokeWidth="1.6" opacity="0.5" />
      <path
        d="M39 26c-8 2-14 9-13 18"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.28"
      />

      {/* Bow at the top notch */}
      <g transform="translate(65 16)">
        <path d="M0 4C-11-8-25-5-24 4c-1 8 13 11 24 0z" fill="#d4af37" />
        <path d="M0 4C11-8 25-5 24 4c1 8-13 11-24 0z" fill="#d4af37" />
        <path d="M0 4C-9-5-19-3-18 4c-1 6 10 8 18 0z" fill="#f0d071" opacity="0.55" />
        <path d="M0 4C9-5 19-3 18 4c1 6-10 8-18 0z" fill="#f0d071" opacity="0.55" />
        <ellipse rx="5" ry="4.5" cy="4" fill="#b8942c" />
      </g>
    </svg>
  );
}

export default function Gift({ delay = 0 }) {
  return (
    <div className="gift">
      <motion.div
        className="gift__item gift__item--bouquet"
        initial={{ opacity: 0, y: 34, rotate: -12 }}
        animate={{ opacity: 1, y: 0, rotate: -6 }}
        transition={{ duration: 1, delay, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Bouquet />
      </motion.div>

      <motion.div
        className="gift__item gift__item--box"
        initial={{ opacity: 0, y: 30, scale: 0.85, rotate: 10 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 5 }}
        transition={{ duration: 0.9, delay: delay + 0.25, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Chocolates />
      </motion.div>
    </div>
  );
}
