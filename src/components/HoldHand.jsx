import "./HoldHand.css";

/**
 * A hand that closes when `holding` is true: fingers fold down into the palm in
 * sequence, the thumb swings across, and a small heart lands in the grip.
 */
export default function HoldHand({ holding }) {
  return (
    <svg
      className={`hand ${holding ? "is-holding" : ""}`}
      viewBox="0 0 100 124"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="handSkin" x1="0.2" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#f6cdb0" />
          <stop offset="60%" stopColor="#efbe9c" />
          <stop offset="100%" stopColor="#dfa47f" />
        </linearGradient>
      </defs>

      <g className="hand__inner">
        {/* Wrist */}
        <rect x="35" y="100" width="31" height="24" rx="10" fill="#dfa47f" />

        {/* Thumb, behind the palm */}
        <g className="hand__thumb">
          <rect
            x="13"
            y="64"
            width="13"
            height="36"
            rx="6.5"
            fill="url(#handSkin)"
            stroke="#c98a68"
            strokeWidth="1.2"
          />
        </g>

        {/* Fingers, longest in the middle */}
        <g className="hand__fingers">
          <g className="hand__finger hand__finger--index">
            <rect x="31" y="30" width="11.5" height="40" rx="5.75" fill="url(#handSkin)" stroke="#c98a68" strokeWidth="1.2" />
          </g>
          <g className="hand__finger hand__finger--middle">
            <rect x="43.5" y="22" width="12" height="48" rx="6" fill="url(#handSkin)" stroke="#c98a68" strokeWidth="1.2" />
          </g>
          <g className="hand__finger hand__finger--ring">
            <rect x="56.5" y="28" width="11.5" height="42" rx="5.75" fill="url(#handSkin)" stroke="#c98a68" strokeWidth="1.2" />
          </g>
          <g className="hand__finger hand__finger--pinky">
            <rect x="69" y="39" width="10" height="31" rx="5" fill="url(#handSkin)" stroke="#c98a68" strokeWidth="1.2" />
          </g>
        </g>

        {/* Palm sits over the finger bases */}
        <rect
          x="28"
          y="58"
          width="46"
          height="50"
          rx="17"
          fill="url(#handSkin)"
          stroke="#c98a68"
          strokeWidth="1.4"
        />
        <path
          d="M38 76c4 6 5 14 3 21"
          fill="none"
          stroke="#d09a76"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* What it ends up holding */}
        <g className="hand__heart">
          <path
            d="M51 94s-9-5.6-12-9.9c-2.4-3.5-.3-8.1 4.1-8.8 2.6-.4 5.1.4 6.4 2.5 1.3-2.1 3.8-2.9 6.4-2.5 4.4.7 6.5 5.3 4.1 8.8C57 88.4 51 94 51 94z"
            fill="#c0405a"
            stroke="#8f2036"
            strokeWidth="1.2"
          />
        </g>
      </g>
    </svg>
  );
}
