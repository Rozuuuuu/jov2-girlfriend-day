import { useState } from "react";
import { motion } from "framer-motion";
import FloatingHearts from "./FloatingHearts";
import Envelope from "./Envelope";
import "./EnvelopeScreen.css";

export default function EnvelopeScreen({ onOpen }) {
  const [opening, setOpening] = useState(false);

  function handleOpen() {
    if (opening) return;
    setOpening(true);
    // Let the flap and the letter finish before swapping screens.
    setTimeout(onOpen, 1150);
  }

  return (
    <motion.section
      className="envelope-screen"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <FloatingHearts />

      <div className="envelope-screen__inner">
        <motion.p
          className="envelope-screen__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          For you
        </motion.p>

        <motion.h1
          className="envelope-screen__title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35 }}
        >
          Happy Girlfriend&rsquo;s Day Lovee🫶
        </motion.h1>

        <motion.button
          className="envelope-screen__tap"
          onClick={handleOpen}
          aria-label="Open the letter"
          initial={{ opacity: 0, y: 24 }}
          animate={
            opening
              ? { opacity: 1, y: 0, scale: 1.06 }
              : { opacity: 1, y: [0, -7, 0], scale: 1 }
          }
          transition={
            opening
              ? { duration: 0.6 }
              : {
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 1, delay: 0.55 },
                }
          }
          whileTap={{ scale: 0.97 }}
        >
          <Envelope opening={opening} />
        </motion.button>

        <motion.p
          className="envelope-screen__hint"
          animate={{ opacity: opening ? 0 : [0.45, 1, 0.45] }}
          transition={opening ? { duration: 0.3 } : { duration: 2.6, repeat: Infinity }}
        >
          Tap to open
        </motion.p>
      </div>
    </motion.section>
  );
}
