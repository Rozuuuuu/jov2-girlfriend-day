import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import EnvelopeScreen from "./components/EnvelopeScreen";
import ShowScreen from "./components/ShowScreen";

const STAGES = {
  ENVELOPE: "envelope",
  SHOW_IDLE: "show_idle",
  SHOW_PLAYING: "show_playing",
};

export default function App() {
  const [stage, setStage] = useState(STAGES.ENVELOPE);

  return (
    <AnimatePresence mode="wait">
      {stage === STAGES.ENVELOPE && (
        <EnvelopeScreen key="envelope" onOpen={() => setStage(STAGES.SHOW_IDLE)} />
      )}
      {(stage === STAGES.SHOW_IDLE || stage === STAGES.SHOW_PLAYING) && (
        <ShowScreen
          key="show"
          isPlaying={stage === STAGES.SHOW_PLAYING}
          onStart={() => setStage(STAGES.SHOW_PLAYING)}
        />
      )}
    </AnimatePresence>
  );
}
