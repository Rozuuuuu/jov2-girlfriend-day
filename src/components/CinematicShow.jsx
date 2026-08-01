import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { beats } from "../data/beats";
import { chapters } from "../data/chapters";
import Gift from "./Gift";
import "./CinematicShow.css";

const EASE = [0.2, 0.8, 0.2, 1];

export default function CinematicShow() {
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  const beat = beats[index];

  // Each beat holds for its own duration, then flips itself.
  useEffect(() => {
    if (finished) return undefined;
    const timer = setTimeout(() => {
      if (index + 1 >= beats.length) setFinished(true);
      else setIndex(index + 1);
    }, beat.duration);
    return () => clearTimeout(timer);
  }, [index, finished, beat.duration]);

  function skip() {
    if (finished) return;
    if (index + 1 >= beats.length) setFinished(true);
    else setIndex(index + 1);
  }

  function replay() {
    setIndex(0);
    setFinished(false);
  }

  return (
    <div className="cine" onClick={skip}>
      {/* Blurred fill behind the print. Keyed on the shot, not the beat, so a
          photo spanning two lines is never re-mounted mid-sentence. */}
      <AnimatePresence>
        <motion.div
          key={`bg-${beat.shotKey}`}
          className="cine__bg"
          style={{ backgroundImage: `url(/photos/${beat.photo})` }}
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

        {/* Photo prints: every card is the same size, whatever the photo's shape. */}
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
              <figure className="print">
                <div className="print__well">
                  <img
                    src={`/photos/${beat.photo}`}
                    alt=""
                    className="print__img"
                    style={{ animationDuration: `${beat.shotDuration + 1400}ms` }}
                  />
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
              onClick={(e) => {
                e.stopPropagation();
                replay();
              }}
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

      {!finished && <p className="cine__hint">tap to skip ahead</p>}
    </div>
  );
}
