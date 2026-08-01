import { chapters } from "./chapters";

const MIN_MS = 5000;
const MAX_MS = 8000;
const MS_PER_WORD = 380;

// Longer lines hold longer, clamped to the 5-8s window.
function readingTime(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.min(MAX_MS, Math.max(MIN_MS, Math.round(words * MS_PER_WORD)));
}

/** One beat = one line of the letter, paired with the photo(s) behind it. */
const raw = chapters.flatMap((chapter, chapterIndex) =>
  chapter.lines.map((text, i) => ({
    id: `${chapter.id}-${i}`,
    chapterIndex,
    heading: chapter.heading,
    // A `pairing` chapter shows its whole set side by side on every line.
    // Otherwise walk forward through the photos, never wrapping back to the
    // first one: fewer photos than lines just means a photo holds longer.
    photos: chapter.pairing
      ? chapter.photos
      : [
          chapter.photos[
            Math.floor((i * chapter.photos.length) / chapter.lines.length)
          ],
        ],
    paired: Boolean(chapter.pairing),
    text,
    duration: readingTime(text),
  }))
);

/**
 * Consecutive beats showing the same photo(s) form one shot. They share a key,
 * so React keeps the images mounted instead of re-fading them on every line,
 * and a duration covering the whole run so the slow zoom spans it.
 */
let run = -1;
raw.forEach((beat, i) => {
  const prev = raw[i - 1];
  if (!prev || prev.photos.join() !== beat.photos.join()) run += 1;
  beat.shotKey = `shot-${run}`;
});

const spans = new Map();
raw.forEach((b) => spans.set(b.shotKey, (spans.get(b.shotKey) ?? 0) + b.duration));
raw.forEach((b) => {
  b.shotDuration = spans.get(b.shotKey);
});

export const beats = raw;

export const totalDuration = beats.reduce((sum, b) => sum + b.duration, 0);
