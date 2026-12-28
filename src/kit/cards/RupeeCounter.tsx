import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, inr, palette } from "../theme";
import { clamp, pop } from "../motion";
import { Easing } from "remotion";

/** Big ₹ number that rolls from `from` to `to` (Indian digit grouping) and pops when it lands. */
export const RupeeCounter: React.FC<{ from?: number; to: number; start?: number; duration?: number; label?: string; size?: number; color?: string; x?: number; y?: number; suffix?: string }> = ({ from = 0, to, start = 0, duration = 36, label, size = 150, color = palette.ink, x = 540, y = 330, suffix = "" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = interpolate(f, [start, start + duration], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  const landed = pop(f, fps, start + duration, 8);
  const enter = pop(f, fps, start - 6, 14);
  const bump = f >= start + duration ? 1 + 0.12 * Math.sin(Math.min(1, landed) * Math.PI) : 1;
  return (
    <div style={{ position: "absolute", left: x - 500, width: 1000, top: y - size * 0.6, textAlign: "center", fontFamily, transform: `scale(${(0.7 + 0.3 * enter) * bump})`, opacity: enter }}>
      <div style={{ fontWeight: 800, fontSize: size, color, lineHeight: 1, fontVariantNumeric: "tabular-nums", letterSpacing: -2 }}>{inr(v)}{suffix}</div>
      {label && <div style={{ fontWeight: 700, fontSize: size * 0.3, color: palette.inkSoft, marginTop: 8 }}>{label}</div>}
    </div>
  );
};
