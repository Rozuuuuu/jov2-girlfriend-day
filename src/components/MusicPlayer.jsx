import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Music, Pause } from "lucide-react";
import "./MusicPlayer.css";

// Spaces and parentheses need encoding to survive the URL.
const TRACK = encodeURI("/music/wave to earth - love. (Official Lyric Video).mp3");
const TARGET_VOLUME = 0.85;
const FADE_MS = 2500;

/**
 * Owns the <audio> element.
 *
 * `prime()` runs on pointerdown, when the hold begins: it plays and instantly
 * pauses, which is what satisfies mobile Safari and Chrome autoplay rules.
 * `start()` then runs when the hold completes and the element is already unlocked.
 */
const MusicPlayer = forwardRef(function MusicPlayer(_props, ref) {
  const audioRef = useRef(null);
  const fadeRef = useRef(0);
  const primedRef = useRef(false);
  // Set when she silences it by hand, so resuming a hold won't override her.
  const mutedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => () => clearInterval(fadeRef.current), []);

  function fadeIn(audio) {
    clearInterval(fadeRef.current);
    const step = TARGET_VOLUME / (FADE_MS / 50);
    fadeRef.current = setInterval(() => {
      const next = Math.min(TARGET_VOLUME, audio.volume + step);
      audio.volume = next;
      if (next >= TARGET_VOLUME) clearInterval(fadeRef.current);
    }, 50);
  }

  useImperativeHandle(ref, () => ({
    prime() {
      const audio = audioRef.current;
      if (!audio || primedRef.current) return;
      primedRef.current = true;
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          audio.pause();
          audio.currentTime = 0;
        })
        .catch(() => {
          // Locked until the next gesture; start() will try again.
          primedRef.current = false;
        });
    },
    start() {
      const audio = audioRef.current;
      if (!audio) return;
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setPlaying(true);
          fadeIn(audio);
        })
        .catch((err) => {
          console.warn("Playback blocked, use the music button:", err);
        });
    },
    /** Follows the hold: the song stops the moment she lets go. */
    setActive(active) {
      const audio = audioRef.current;
      if (!audio || mutedRef.current) return;
      if (active && audio.paused) {
        audio
          .play()
          .then(() => {
            setPlaying(true);
            if (audio.volume < TARGET_VOLUME) fadeIn(audio);
          })
          .catch(() => {});
      } else if (!active && !audio.paused) {
        clearInterval(fadeRef.current);
        audio.pause();
        setPlaying(false);
      }
    },
  }));

  function toggle(e) {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      mutedRef.current = false;
      audio
        .play()
        .then(() => {
          setPlaying(true);
          fadeIn(audio);
        })
        .catch((err) => console.warn("Could not play audio:", err));
    } else {
      mutedRef.current = true;
      clearInterval(fadeRef.current);
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={TRACK}
        loop
        preload="auto"
        onError={() => setUnavailable(true)}
      />
      {!unavailable && (
        <button
          className={`music-player ${playing ? "music-player--on" : ""}`}
          onClick={toggle}
          aria-label={playing ? "Pause the music" : "Play the music"}
        >
          {playing ? <Pause size={18} /> : <Music size={18} />}
        </button>
      )}
    </>
  );
});

export default MusicPlayer;
