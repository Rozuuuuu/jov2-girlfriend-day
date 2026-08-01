import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import HoldHand from "./HoldHand";
import "./HoldMeButton.css";

const HOLD_MS = 1400;
const RING_R = 46;
const RING_C = 2 * Math.PI * RING_R;

/**
 * Press and hold. Releasing early rewinds the ring and nothing happens.
 *
 * `onPrime` fires on pointerdown, inside the real user gesture, so the audio
 * element can be unlocked before the hold completes.
 */
export default function HoldMeButton({ onPrime, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);

  const rafRef = useRef(0);
  const startRef = useRef(0);
  const doneRef = useRef(false);

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
  }, []);

  useEffect(() => stop, [stop]);

  const begin = useCallback(
    (e) => {
      if (doneRef.current || rafRef.current) return;
      e.preventDefault();
      onPrime?.();
      setHolding(true);
      startRef.current = performance.now();

      const tick = (now) => {
        const p = Math.min(1, (now - startRef.current) / HOLD_MS);
        setProgress(p);
        if (p >= 1) {
          doneRef.current = true;
          stop();
          onComplete();
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [onPrime, onComplete, stop]
  );

  const cancel = useCallback(() => {
    if (doneRef.current) return;
    stop();
    setHolding(false);
    setProgress(0);
  }, [stop]);

  return (
    <motion.div
      className="hold-me"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 16 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <p className="hold-me__label">
        {holding
          ? "I’ve got you. Don’t let go…"
          : "Hold me please, I want to take you and guide you"}
      </p>

      <motion.button
        className={`hold-me__pad ${holding ? "is-holding" : ""}`}
        onPointerDown={begin}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") begin(e);
        }}
        onKeyUp={cancel}
        aria-label="Press and hold to begin"
        animate={holding ? { scale: 1.04 } : { scale: [1, 1.035, 1] }}
        transition={
          holding
            ? { duration: 0.25 }
            : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <svg className="hold-me__ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle className="hold-me__ring-track" cx="50" cy="50" r={RING_R} />
          <circle
            className="hold-me__ring-fill"
            cx="50"
            cy="50"
            r={RING_R}
            strokeDasharray={RING_C}
            strokeDashoffset={RING_C * (1 - progress)}
          />
        </svg>

        <span className="hold-me__hand">
          <HoldHand holding={holding} />
        </span>
      </motion.button>

      <p className="hold-me__caption">{holding ? "ako ni" : "press and hold"}</p>
    </motion.div>
  );
}
