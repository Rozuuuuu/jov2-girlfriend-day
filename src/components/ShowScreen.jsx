import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import FloatingHearts from "./FloatingHearts";
import MusicPlayer from "./MusicPlayer";
import HoldMeButton from "./HoldMeButton";
import CinematicShow from "./CinematicShow";
import "./ShowScreen.css";

export default function ShowScreen({ isPlaying, onStart }) {
  const musicRef = useRef(null);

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
            <p className="show__lede">
              Everything I wanted to say, in the order it happened.
            </p>
          </div>
        </>
      )}

      <AnimatePresence>
        {isPlaying && <CinematicShow key="cine" />}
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
