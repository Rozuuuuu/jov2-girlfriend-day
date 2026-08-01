import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "./HoldMeButton.css";

const HOLD_MS = 1400;

/**
 * Press and hold. Releasing early rewinds the fill and nothing happens.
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
      exit={{ opacity: 0, scale: 0.85, y: 20 }}
      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <motion.button
        className={`hold-me__btn ${holding ? "is-holding" : ""}`}
        onPointerDown={begin}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") begin(e);
        }}
        onKeyUp={cancel}
        animate={holding ? { scale: 1.06 } : { scale: [1, 1.04, 1] }}
        transition={
          holding
            ? { duration: 0.25 }
            : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <span
          className="hold-me__fill"
          style={{ transform: `scaleX(${progress})` }}
        />
        <span className="hold-me__label">
          {holding
            ? "I've got you. Don't let go…"
            : "Hold me please, I want to take you and guide you"}
        </span>
      </motion.button>

      <p className="hold-me__caption">
        {holding ? "ako ni" : "press and hold"}
      </p>
    </motion.div>
  );
}
