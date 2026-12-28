import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, inr, palette } from "../theme";
import { pop } from "../motion";

export type Bar = { label: string; value: number; color?: string; display?: string };

/** Rounded bars that grow one after another with their ₹ value on top. */
export const BarChart: React.FC<{ bars: Bar[]; start?: number; stagger?: number; x?: number; y?: number; width?: number; height?: number; title?: string }> = ({ bars, start = 0, stagger = 8, x = 540, y = 1250, width = 860, height = 620, title }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...bars.map((b) => b.value));
  const slot = width / bars.length;
  const bw = Math.min(170, slot * 0.62);
  const colors = [palette.saffron, palette.teal, palette.plum, palette.royal, palette.coral];
  return (
    <div style={{ position: "absolute", left: x - width / 2, top: y - height - (title ? 120 : 0), width, height: height + 120 + (title ? 120 : 0), fontFamily }}>
      {title && <div style={{ textAlign: "center", fontSize: 60, fontWeight: 800, color: palette.ink, height: 120, opacity: pop(f, fps, start) }}>{title}</div>}
      <div style={{ position: "relative", height }}>
        {bars.map((b, i) => {
          const t = pop(f, fps, start + 6 + i * stagger, 13);
          const h = Math.max(0, (b.value / max) * (height - 110) * t);
          return (
            <div key={i} style={{ position: "absolute", left: i * slot + (slot - bw) / 2, bottom: 0, width: bw }}>
              <div style={{ textAlign: "center", fontSize: 46, fontWeight: 800, color: palette.ink, opacity: t, marginBottom: 10, fontVariantNumeric: "tabular-nums" }}>{b.display ?? inr(b.value * Math.min(1, t))}</div>
              <div style={{ height: h, borderRadius: "28px 28px 12px 12px", background: `linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0) 40%), ${b.color ?? colors[i % colors.length]}`, boxShadow: "0 12px 26px rgba(90,58,74,0.18)" }} />
            </div>
          );
        })}
        <div style={{ position: "absolute", left: -20, right: -20, bottom: -8, height: 8, borderRadius: 4, background: palette.ink, opacity: 0.8 }} />
      </div>
      <div style={{ display: "flex" }}>
        {bars.map((b, i) => <div key={i} style={{ width: slot, textAlign: "center", fontSize: 42, fontWeight: 700, color: palette.inkSoft, marginTop: 18 }}>{b.label}</div>)}
      </div>
    </div>
  );
};
