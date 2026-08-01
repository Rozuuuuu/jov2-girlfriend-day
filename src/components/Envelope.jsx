import "./Envelope.css";

/**
 * Layered paper envelope.
 *
 * Body, letter and flap are separate elements sharing one 300x200 coordinate
 * space, so the flap can rotate in real 3D (SVG perspective is unreliable) while
 * the folds keep their shading. The flap carries a front and back face, which is
 * what sells the opening.
 */
export default function Envelope({ opening }) {
  return (
    <div className={`env ${opening ? "is-open" : ""}`}>
      {/* Shared gradients, grain and wax filters */}
      <svg className="env__defs" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="paperLeft" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#f4e6e4" />
            <stop offset="100%" stopColor="#fdf4ef" />
          </linearGradient>
          <linearGradient id="paperRight" x1="1" y1="0" x2="0" y2="0.4">
            <stop offset="0%" stopColor="#fffdf7" />
            <stop offset="100%" stopColor="#f9ece8" />
          </linearGradient>
          <linearGradient id="paperBottom" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fbf0ea" />
            <stop offset="100%" stopColor="#f6e4e0" />
          </linearGradient>
          <linearGradient id="paperInterior" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#7d4a4c" />
            <stop offset="55%" stopColor="#a9686a" />
            <stop offset="100%" stopColor="#c98e8c" />
          </linearGradient>
          <linearGradient id="flapOut" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fffdf7" />
            <stop offset="60%" stopColor="#fbeeea" />
            <stop offset="100%" stopColor="#f2ddda" />
          </linearGradient>
          <linearGradient id="flapIn" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#e9c9c6" />
            <stop offset="100%" stopColor="#fbf1ec" />
          </linearGradient>
          <radialGradient id="waxFill" cx="0.36" cy="0.3" r="0.85">
            <stop offset="0%" stopColor="#d4485c" />
            <stop offset="55%" stopColor="#a62639" />
            <stop offset="100%" stopColor="#6f1526" />
          </radialGradient>

          {/* Fibre grain, laid over the paper at low opacity */}
          <filter id="grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="4"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix in="noise" type="saturate" values="0" />
          </filter>

          {/* Warps the seal's outline so it reads as poured wax */}
          <filter id="wax" x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.06"
              numOctaves="2"
              seed="11"
              result="turb"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turb"
              scale="5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Interior, visible once the flap lifts */}
      <svg className="env__layer env__interior" viewBox="0 0 300 200" preserveAspectRatio="none">
        <path d="M0 0 H300 V200 H0 Z" fill="url(#paperInterior)" />
        <path d="M0 0 H300 L150 108 Z" fill="#5f3436" opacity="0.55" />
      </svg>

      {/* The note, sliding up out of the pocket */}
      <svg className="env__layer env__letter" viewBox="0 0 300 200">
        <g>
          <rect x="26" y="10" width="248" height="182" rx="4" fill="#fffdf6" />
          <rect x="26" y="10" width="248" height="182" rx="4" fill="none" stroke="#e8d9cd" strokeWidth="1" />
          <rect x="26" y="10" width="248" height="182" rx="4" filter="url(#grain)" opacity="0.05" />
          {[46, 66, 86, 106, 126].map((y) => (
            <rect key={y} x="52" y={y} width={y === 126 ? 120 : 196} height="4" rx="2" fill="#e7d3cb" />
          ))}
          <path
            d="M196 150c8-12 22-10 22 0 0-10 14-12 22 0 5 8-11 22-22 28-11-6-27-20-22-28z"
            fill="#e9b9bd"
          />
        </g>
      </svg>

      {/* Front face: three folds, each shaded differently */}
      <svg className="env__layer env__front" viewBox="0 0 300 200">
        <path d="M0 0 L150 108 L0 200 Z" fill="url(#paperLeft)" />
        <path d="M300 0 L150 108 L300 200 Z" fill="url(#paperRight)" />
        <path d="M0 200 L150 108 L300 200 Z" fill="url(#paperBottom)" />

        {/* Creases */}
        <path d="M0 0 L150 108 L300 0" fill="none" stroke="#d8b8b4" strokeWidth="0.8" opacity="0.75" />
        <path d="M0 200 L150 108 L300 200" fill="none" stroke="#e3c6c1" strokeWidth="0.8" opacity="0.6" />

        {/* Shadow the closed flap casts on the front */}
        <path className="env__castshadow" d="M0 0 L150 108 L300 0 Z" fill="#a2706c" opacity="0.22" />

        <rect x="0" y="0" width="300" height="200" filter="url(#grain)" opacity="0.055" />
        <rect x="0.5" y="0.5" width="299" height="199" rx="5" fill="none" stroke="#dcbdb8" strokeWidth="1" />
      </svg>

      {/* Flap: real 3D, two faces */}
      <div className="env__flap">
        <div className="env__face env__face--out">
          <svg viewBox="0 0 300 108" preserveAspectRatio="none">
            <path d="M0 0 H300 L150 108 Z" fill="url(#flapOut)" />
            <path d="M0 0 H300 L150 108 Z" fill="none" stroke="#dcbdb8" strokeWidth="1.2" />
            <path d="M0 0 H300 L150 108 Z" filter="url(#grain)" opacity="0.055" />
            <path d="M10 3 L150 100 L290 3" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.55" />
          </svg>
        </div>
        <div className="env__face env__face--in">
          <svg viewBox="0 0 300 108" preserveAspectRatio="none">
            <path d="M0 0 H300 L150 108 Z" fill="url(#flapIn)" />
            <path d="M0 0 H300 L150 108 Z" filter="url(#grain)" opacity="0.07" />
          </svg>
        </div>

        {/* Wax seal rides the flap tip */}
        <div className="env__seal">
          <svg viewBox="0 0 60 60">
            <g filter="url(#wax)">
              <circle cx="30" cy="30" r="24" fill="url(#waxFill)" />
            </g>
            <circle cx="30" cy="30" r="24" fill="none" stroke="#5d0f1e" strokeWidth="1" opacity="0.45" />
            <ellipse cx="22" cy="20" rx="11" ry="7" fill="#ffffff" opacity="0.18" />
            <path
              d="M30 43s-11-7-15-13.5C11.8 24.3 14.5 18 20 17c3.3-.6 6.4.5 8 3.1 1.6-2.6 4.7-3.7 8-3.1 5.5 1 8.2 7.3 5 12.5C41 36 30 43 30 43z"
              fill="#4f0f1c"
              opacity="0.45"
            />
            <path
              d="M30 42s-11-7-15-13.5C11.8 23.3 14.5 17 20 16c3.3-.6 6.4.5 8 3.1 1.6-2.6 4.7-3.7 8-3.1 5.5 1 8.2 7.3 5 12.5C41 35 30 42 30 42z"
              fill="#c0405a"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>

      <div className="env__shadow" aria-hidden="true" />
    </div>
  );
}
