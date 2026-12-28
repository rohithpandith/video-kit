import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, palette } from "../theme";
import { clamp, pop } from "../motion";

export type Slice = { label: string; value: number; color?: string };

const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1} Z`;
};

/** Pie that sweeps open clockwise; slices show their % and a legend below. `explode` lifts one slice out. */
export const PieChart: React.FC<{ slices: Slice[]; start?: number; duration?: number; x?: number; y?: number; r?: number; explode?: number; title?: string }> = ({ slices, start = 0, duration = 30, x = 540, y = 820, r = 300, explode, title }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = slices.reduce((s, x) => s + x.value, 0);
  const sweep = interpolate(f, [start, start + duration], [0, Math.PI * 2], clamp);
  const colors = [palette.saffron, palette.teal, palette.plum, palette.mango, palette.coral, palette.royal];
  const enter = pop(f, fps, start - 4, 12);
  const out = pop(f, fps, start + duration, 10);
  let a = 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, fontFamily }}>
      {title && <div style={{ position: "absolute", top: y - r - 170, width: 1080, textAlign: "center", fontSize: 62, fontWeight: 800, color: palette.ink, opacity: enter }}>{title}</div>}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <ellipse cx={x} cy={y + r + 30} rx={r * 0.9} ry={30} fill="#5A3A4A" opacity={0.1} />
        <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * enter}) translate(${-x} ${-y})`}>
          {slices.map((s, i) => {
            const a0 = a, a1 = a + (s.value / total) * Math.PI * 2;
            a = a1;
            const e0 = Math.min(a0, sweep), e1 = Math.min(a1, sweep);
            if (e1 <= e0) return null;
            const mid = (a0 + a1) / 2;
            const lift = explode === i ? 34 * out : 0;
            const dx = Math.sin(mid) * lift, dy = -Math.cos(mid) * lift;
            const pct = Math.round((s.value / total) * 100);
            return (
              <g key={i} transform={`translate(${dx} ${dy})`}>
                <path d={arc(x, y, r, e0, e1 - 0.0001)} fill={s.color ?? colors[i % colors.length]} stroke="#FFF5E8" strokeWidth={8} strokeLinejoin="round" />
                {sweep >= a1 && pct >= 6 && (
                  <text x={x + Math.sin(mid) * r * 0.62} y={y - Math.cos(mid) * r * 0.62 + 20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill="#fff">{pct}%</text>
                )}
              </g>
            );
          })}
          <circle cx={x - r * 0.35} cy={y - r * 0.4} r={r * 0.35} fill="#fff" opacity={0.12} />
        </g>
      </svg>
      <div style={{ position: "absolute", top: y + r + 80, width: 1080, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px 36px", padding: "0 80px", boxSizing: "border-box" }}>
        {slices.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 42, fontWeight: 700, color: palette.ink, opacity: out }}>
            <div style={{ width: 30, height: 30, borderRadius: 10, background: s.color ?? colors[i % colors.length] }} />{s.label}
          </div>
        ))}
      </div>
    </div>
  );
};
