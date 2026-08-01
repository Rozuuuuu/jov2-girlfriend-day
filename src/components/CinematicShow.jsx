import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { beats } from "../data/beats";
import { chapters } from "../data/chapters";
import Gift from "./Gift";
import HoldHand from "./HoldHand";
import "./CinematicShow.css";

const EASE = [0.2, 0.8, 0.2, 1];

export default function CinematicShow({ onHoldChange }) {
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  // She arrives here mid-hold, straight off the button.
  const [holding, setHolding] = useState(true);

  const remainingRef = useRef(beats[0].duration);
  const startedAtRef = useRef(0);

  const beat = beats[index];
  const running = holding || finished;

  /* Listen on the window, not the stage: the release that ends the button's
     hold lands after that button has already unmounted. */
  useEffect(() => {
    const down = () => setHolding(true);
    const up = () => setHolding(false);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  useEffect(() => {
    onHoldChange?.(running);
  }, [running, onHoldChange]);

  // A new beat gets a full clock. Declared first so it wins over the
  // pause bookkeeping below when both run on the same index change.
  useEffect(() => {
    remainingRef.current = beats[index].duration;
  }, [index]);

  // Runs only while held. On release the cleanup banks the time already spent,
  // so the next hold picks the line up where it stopped instead of restarting.
  useEffect(() => {
    if (!holding || finished) return undefined;
    startedAtRef.current = performance.now();
    const timer = setTimeout(() => {
      if (index + 1 >= beats.length) setFinished(true);
      else setIndex(index + 1);
    }, remainingRef.current);

    return () => {
      clearTimeout(timer);
      remainingRef.current = Math.max(
        0,
        remainingRef.current - (performance.now() - startedAtRef.current)
      );
    };
  }, [holding, finished, index]);

  function replay() {
    remainingRef.current = beats[0].duration;
    setIndex(0);
    setFinished(false);
  }

  return (
    <div className="cine">
      {/* Blurred fill behind the print. Keyed on the shot, not the beat, so a
          photo spanning two lines is never re-mounted mid-sentence. */}
      <AnimatePresence>
        <motion.div
          key={`bg-${beat.shotKey}`}
          className="cine__bg"
          style={{ backgroundImage: `url(/photos/${beat.photos[0]})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        />
      </AnimatePresence>

      <div className="cine__scrim" />

      {/* One segment per chapter, filling as its beats play. */}
      <div className="cine__progress" aria-hidden="true">
        {chapters.map((c, i) => {
          const inChapter = beats.filter((b) => b.chapterIndex === i);
          const played = beats
            .slice(0, index + 1)
            .filter((b) => b.chapterIndex === i).length;
          const pct = finished ? 100 : (played / inChapter.length) * 100;
          return (
            <span key={c.id} className="cine__seg">
              <span className="cine__seg-fill" style={{ width: `${pct}%` }} />
            </span>
          );
        })}
      </div>

      {/* Everything below is one centred column. */}
      <div className="cine__stage">
        <div className="cine__heading-slot">
          <AnimatePresence>
            <motion.h2
              key={beat.chapterIndex}
              className="cine__heading"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {beat.heading}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Prints: every card is the same size, whatever the photo's shape. */}
        <div className="cine__frame">
          <AnimatePresence>
            <motion.div
              key={beat.shotKey}
              className="cine__shot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            >
              <figure className={`print ${beat.paired ? "print--pair" : ""}`}>
                <div className="print__wells">
                  {beat.photos.map((file) => (
                    <div className="print__well" key={file}>
                      <img
                        src={`/photos/${file}`}
                        alt=""
                        className="print__img"
                        style={{
                          animationDuration: `${beat.shotDuration + 1400}ms`,
                          animationPlayState: running ? "running" : "paused",
                        }}
                      />
                    </div>
                  ))}
                </div>
                <span className="print__grain" aria-hidden="true" />
              </figure>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Torn note. Both cards overlap during the swap, so it dissolves
            rather than emptying the slot and popping back in. */}
        <div className="cine__popup-slot">
          <AnimatePresence>
            <motion.div
              key={beat.id}
              className="cine__popup"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <div className="note">
                <span className="note__grain" aria-hidden="true" />
                <p>{beat.text}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Let go and everything waits for you. */}
      <AnimatePresence>
        {!running && (
          <motion.div
            className="cine__paused"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span className="cine__paused-hand">
              <HoldHand holding={false} />
            </span>
            <p className="cine__paused-title">Don&rsquo;t let go</p>
            <p className="cine__paused-sub">Hold anywhere to keep going</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {finished && (
          <motion.div
            className="cine__end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              Happy Girlfriend&rsquo;s Day
            </motion.h2>

            <Gift delay={1} />

            <motion.p
              className="cine__gift-line"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.9 }}
            >
              Here&rsquo;s a chocolate and flowers for you.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2.5 }}
            >
              I&rsquo;d hold your hand through all of it again.
            </motion.p>

            <motion.button
              className="cine__replay"
              onClick={replay}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 3.2 }}
            >
              <RotateCcw size={16} />
              <span>Watch it again</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {running && !finished && <p className="cine__hint">keep holding</p>}
    </div>
  );
}
