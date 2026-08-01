import { useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import FloatingHearts from "./FloatingHearts";
import MusicPlayer from "./MusicPlayer";
import HoldMeButton from "./HoldMeButton";
import CinematicShow from "./CinematicShow";
import "./ShowScreen.css";

export default function ShowScreen({ isPlaying, onStart }) {
  const musicRef = useRef(null);

  // The song runs only while she is holding.
  const handleHoldChange = useCallback((holding) => {
    musicRef.current?.setActive(holding);
  }, []);

  return (
    <motion.div
      className="show"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <MusicPlayer ref={musicRef} />

      {!isPlaying && (
        <>
          <FloatingHearts subtle />

          <header className="show__bar">
            <span className="show__bar-icon" aria-hidden="true">
              <Heart size={20} fill="currentColor" />
            </span>
            <h1 className="show__title">Our Story</h1>
            <span className="show__bar-spacer" />
          </header>

          <div className="show__idle">
            <div className="show__lede">
              <p>Wala man ko ara Cebu karon.</p>
              <p className="show__lede-sub">
                So hold this instead, and act like it&rsquo;s me. I&rsquo;ll take it
                from there.
              </p>
            </div>
          </div>
        </>
      )}

      <AnimatePresence>
        {isPlaying && (
          <CinematicShow key="cine" onHoldChange={handleHoldChange} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isPlaying && (
          <HoldMeButton
            key="cta"
            onPrime={() => musicRef.current?.prime()}
            onComplete={() => {
              musicRef.current?.start();
              onStart();
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
