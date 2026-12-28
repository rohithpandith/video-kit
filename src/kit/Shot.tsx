import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp } from "./motion";

export type Enter = "cut" | "whip" | "pop" | "zoom";

/**
 * Wraps one shot. `scale` frames tighter (1.3 ≈ medium shot of a set). `enter`: hard cut (default, ~73% of measured changes), a 0.3 s blurred whip
 * for a jump in place or time, a pop-in, or a zoom-in. `push` slowly scales the shot (camera drift).
 */
export const Shot: React.FC<{ enter?: Enter; push?: number; focus?: [number, number]; scale?: number; children: React.ReactNode }> = ({ enter = "cut", push = 0.04, focus = [540, 1000], scale = 1, children }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const w = Math.round(0.3 * fps);
  let tx = 0, blur = 0, s = scale * (1 + push * (f / Math.max(1, durationInFrames))), op = 1;
  if (enter === "whip") {
    tx = interpolate(f, [0, w], [700, 0], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
    blur = interpolate(f, [0, w], [40, 0], clamp);
  }
  if (enter === "pop") { s *= interpolate(f, [0, 8], [0.9, 1], clamp); op = interpolate(f, [0, 5], [0, 1], clamp); }
  if (enter === "zoom") s *= interpolate(f, [0, 10], [1.25, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  return (
    <AbsoluteFill style={{ transform: `translateX(${tx}px) scale(${s})`, transformOrigin: `${focus[0]}px ${focus[1]}px`, filter: blur ? `blur(${blur}px)` : undefined, opacity: op, overflow: "hidden" }}>
      {children}
    </AbsoluteFill>
  );
};

/** Big bold title for the top safe area. */
export const Headline: React.FC<{ children: React.ReactNode; y?: number; size?: number; color?: string }> = ({ children, y = 220, size = 88, color }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.min(1, f / (0.25 * fps));
  return (
    <div style={{ position: "absolute", top: y, left: 60, right: 60, textAlign: "center", fontWeight: 800, fontSize: size, lineHeight: 1.05, color: color ?? "#2A2037", transform: `translateY(${(1 - t) * 30}px)`, opacity: t }}>{children}</div>
  );
};
