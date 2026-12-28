import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { cardThemes, fontFamily, type CardTheme } from "../theme";
import { pop, wobble } from "../motion";

/**
 * Full-screen colour card for a key line. Words pop in one after another;
 * wrap a word in *stars* to paint it in the highlight colour.
 */
export const ColorCard: React.FC<{ text: string; theme?: CardTheme; size?: number; wordEvery?: number; kicker?: string }> = ({ text, theme = "saffron", size = 132, wordEvery = 4, kicker }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [bg, fg, hi] = cardThemes[theme];
  const words = text.split(" ");
  return (
    <AbsoluteFill style={{ background: bg, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      {[[-120, 260, 380], [900, 1500, 420], [880, 200, 220]].map(([x, y, r], i) => (
        <div key={i} style={{ position: "absolute", left: x - r, top: y - r + wobble(f, 120, 20, i), width: r * 2, height: r * 2, borderRadius: "50%", background: "#fff", opacity: 0.12, filter: "blur(40px)" }} />
      ))}
      <div style={{ width: 900, textAlign: "center", fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.05, color: fg, letterSpacing: -1 }}>
        {kicker && <div style={{ fontSize: size * 0.32, fontWeight: 700, opacity: 0.85 * pop(f, fps, 0), marginBottom: 24, letterSpacing: 2 }}>{kicker.toUpperCase()}</div>}
        {words.map((w, i) => {
          const t = pop(f, fps, 2 + i * wordEvery, 10);
          const isHi = w.startsWith("*") && w.endsWith("*");
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 0.12em", transform: `translateY(${(1 - t) * 40}px) scale(${0.6 + 0.4 * t})`, opacity: Math.min(1, t * 1.5), color: isHi ? hi : fg }}>
              {isHi ? w.slice(1, -1) : w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
