import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily, inr, palette } from "../theme";
import { clamp, pop } from "../motion";

export type BillRow = { item: string; amount: number; qty?: string };

/** Receipt-style bill that adds rows one by one while the total counts up. */
export const BillCard: React.FC<{ title?: string; rows: BillRow[]; start?: number; rowEvery?: number; x?: number; y?: number; width?: number; totalLabel?: string; stamp?: string; accent?: string }> = ({ title = "BILL", rows, start = 0, rowEvery = 18, x = 540, y = 960, width = 820, totalLabel = "TOTAL", stamp, accent = palette.saffron }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = pop(f, fps, start, 13);
  const shownTotal = rows.reduce((sum, r, i) => {
    const t0 = start + 10 + i * rowEvery;
    return sum + r.amount * interpolate(f, [t0 + 4, t0 + rowEvery * 0.8], [0, 1], clamp);
  }, 0);
  const done = start + 10 + rows.length * rowEvery;
  const totalPop = pop(f, fps, done, 9);
  const stampT = pop(f, fps, done + 14, 8);
  const rowH = 78;
  const h = 200 + rows.length * rowH + 130;
  const zig = Array.from({ length: 21 }, (_, i) => `${(i * width) / 20},${i % 2 ? 0 : 22}`).join(" ");
  return (
    <div style={{ position: "absolute", left: x - width / 2, top: y - h / 2, width, transform: `translateY(${(1 - enter) * 300}px) rotate(${(1 - enter) * 8 - 1.5}deg)`, opacity: Math.min(1, enter * 2) }}>
      <div style={{ background: "#fff", borderRadius: "36px 36px 0 0", padding: "40px 54px 30px", boxShadow: "0 24px 60px rgba(90,58,74,0.22)", fontFamily, color: palette.ink }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ fontWeight: 800, fontSize: 58 }}>{title}</div>
          <div style={{ background: accent, color: "#fff", fontWeight: 800, fontSize: 30, borderRadius: 999, padding: "6px 22px" }}>{"\u20B9"}</div>
        </div>
        <div style={{ borderTop: `4px dashed ${palette.peach}`, marginBottom: 10 }} />
        {rows.map((r, i) => {
          const t = pop(f, fps, start + 10 + i * rowEvery, 14);
          return (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", height: rowH, alignItems: "center", fontSize: 46, fontWeight: 700, opacity: Math.min(1, t * 1.6), transform: `translateX(${(1 - t) * -60}px)` }}>
              <span>{r.item}{r.qty && <span style={{ color: palette.inkSoft, fontWeight: 500 }}> × {r.qty}</span>}</span>
              <span style={{ fontVariantNumeric: "tabular-nums" }}>{inr(r.amount)}</span>
            </div>
          );
        })}
        <div style={{ borderTop: `4px dashed ${palette.peach}`, margin: "14px 0 18px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: totalPop > 0.05 ? "#FFF0C2" : "transparent", borderRadius: 24, padding: "12px 20px", margin: "0 -20px", fontSize: 62, fontWeight: 800, transform: `scale(${1 + 0.06 * Math.sin(totalPop * Math.PI)})` }}>
          <span>{totalLabel}</span>
          <span style={{ fontVariantNumeric: "tabular-nums", color: totalPop > 0.5 ? "#D9361F" : palette.ink }}>{inr(shownTotal)}</span>
        </div>
      </div>
      <svg width={width} height={22} viewBox={`0 0 ${width} 22`} style={{ display: "block" }}><polygon points={`0,0 ${zig} ${width},0`} fill="#fff" /></svg>
      {stamp && f >= done + 14 && (
        <div style={{ position: "absolute", right: 40, top: 110, transform: `rotate(-14deg) scale(${2.2 - 1.2 * stampT})`, opacity: Math.min(1, stampT * 1.5), border: "8px solid #D9361F", color: "#D9361F", borderRadius: 20, padding: "4px 24px", fontFamily, fontWeight: 800, fontSize: 64 }}>{stamp}</div>
      )}
    </div>
  );
};
