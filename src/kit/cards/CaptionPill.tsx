import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, palette } from "../theme";
import { pacing } from "../pacing";
import { pop } from "../motion";

export type CaptionWord = { text: string; at: number };

/**
 * Small rounded caption pill. Shows 1-3 words at a time (the chunk containing the current word)
 * and highlights the word being spoken. `at` is in seconds from the start of the Sequence.
 */
export const CaptionPill: React.FC<{ words: CaptionWord[]; chunk?: number; y?: number; accent?: string }> = ({ words, chunk = pacing.captionWords[1], y = pacing.captionY, accent = palette.mango }) => {
  const f = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const t = f / fps;
  let cur = -1;
  words.forEach((w, i) => { if (w.at <= t) cur = i; });
  if (cur < 0) return null;
  const start = Math.floor(cur / chunk) * chunk;
  const shown = words.slice(start, start + chunk);
  const s = pop(f, fps, Math.round(words[start].at * fps), 14);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: height * y, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: `translateY(-50%) scale(${0.85 + 0.15 * s})`, background: "rgba(255,255,255,0.92)", borderRadius: 999, padding: "14px 34px", boxShadow: "0 10px 30px rgba(90,58,74,0.18)", fontFamily, fontWeight: 800, fontSize: 56, color: palette.ink, whiteSpace: "nowrap" }}>
        {shown.map((w, i) => (
          <span key={i} style={{ padding: "0 10px", borderRadius: 18, background: start + i === cur ? accent : "transparent" }}>{w.text}</span>
        ))}
      </div>
    </div>
  );
};

/** Spread words of a line evenly from `from` seconds at the measured speaking rate. */
export const timeWords = (line: string, from = 0, wpm = pacing.wordsPerMinute): CaptionWord[] =>
  line.split(" ").map((text, i) => ({ text, at: from + (i * 60) / wpm }));
