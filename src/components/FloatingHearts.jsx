import "./FloatingHearts.css";

// Fixed seeds so hearts don't reshuffle on every render.
const SEEDS = [
  { left: 6, delay: 0, duration: 14, size: 18 },
  { left: 18, delay: 3.5, duration: 17, size: 12 },
  { left: 31, delay: 7, duration: 13, size: 22 },
  { left: 44, delay: 1.5, duration: 19, size: 14 },
  { left: 57, delay: 9, duration: 15, size: 20 },
  { left: 69, delay: 5, duration: 18, size: 11 },
  { left: 81, delay: 11, duration: 16, size: 16 },
  { left: 92, delay: 2.5, duration: 20, size: 13 },
];

export default function FloatingHearts({ subtle = false }) {
  const seeds = subtle ? SEEDS.slice(0, 5) : SEEDS;

  return (
    <div className={`hearts ${subtle ? "hearts--subtle" : ""}`} aria-hidden="true">
      {seeds.map((s, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${s.left}%`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            width: `${s.size}px`,
            height: `${s.size}px`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21s-6.7-4.35-9.2-8.2C.6 9.3 2.2 5.5 5.6 4.6c2-.5 3.9.3 5 1.9 1.1-1.6 3-2.4 5-1.9 3.4.9 5 4.7 2.8 8.2C18.7 16.65 12 21 12 21z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
