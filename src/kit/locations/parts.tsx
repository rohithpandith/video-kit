import React from "react";
import { fontFamily, palette, shade } from "../theme";

/** Shared toy-style set pieces. All coordinates are composition pixels on a 1080x1920 frame. */
export const Gloss: React.FC = () => (
  <defs>
    <linearGradient id="loc-gloss" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity={0.35} />
      <stop offset="0.5" stopColor="#fff" stopOpacity={0.04} />
      <stop offset="1" stopColor="#000" stopOpacity={0.12} />
    </linearGradient>
    <radialGradient id="loc-ball" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stopColor="#fff" stopOpacity={0.55} />
      <stop offset="0.5" stopColor="#fff" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.18} />
    </radialGradient>
  </defs>
);

export const Box: React.FC<{ x: number; y: number; w: number; h: number; r?: number; fill: string; shadow?: boolean }> = ({ x, y, w, h, r = 18, fill, shadow = true }) => (
  <g>
    {shadow && <rect x={x + 8} y={y + 12} width={w} height={h} rx={r} fill="#5A3A4A" opacity={0.12} />}
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill="url(#loc-gloss)" />
  </g>
);

export const Ball: React.FC<{ cx: number; cy: number; r: number; fill: string }> = ({ cx, cy, r, fill }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={fill} />
    <circle cx={cx} cy={cy} r={r} fill="url(#loc-ball)" />
  </g>
);

export const Floor: React.FC<{ color: string; y?: number }> = ({ color, y = 1290 }) => (
  <g>
    <ellipse cx={540} cy={y + 90} rx={560} ry={70} fill="#5A3A4A" opacity={0.08} />
    <rect x={40} y={y} width={1000} height={120} rx={60} fill={color} />
    <rect x={40} y={y} width={1000} height={120} rx={60} fill="url(#loc-gloss)" />
  </g>
);

export const Sign: React.FC<{ x: number; y: number; w: number; h?: number; text: string; fill?: string; color?: string; size?: number }> = ({ x, y, w, h = 92, text, fill = palette.ink, color = palette.cream, size = 54 }) => (
  <g>
    <Box x={x} y={y} w={w} h={h} r={h / 2.4} fill={fill} />
    <text x={x + w / 2} y={y + h / 2 + size * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={size} fill={color}>
      {text}
    </text>
  </g>
);

export const Awning: React.FC<{ x: number; y: number; w: number; a: string; b: string; stripes?: number }> = ({ x, y, w, a, b, stripes = 8 }) => {
  const sw = w / stripes;
  return (
    <g>
      <rect x={x + 8} y={y + 14} width={w} height={110} rx={20} fill="#5A3A4A" opacity={0.12} />
      {Array.from({ length: stripes }, (_, i) => (
        <path key={i} d={`M${x + i * sw} ${y + 20} Q${x + i * sw} ${y} ${x + i * sw + 20} ${y} L${x + (i + 1) * sw - (i === stripes - 1 ? 20 : 0)} ${y} L${x + (i + 1) * sw} ${y + 90} A${sw / 2} ${sw / 2.6} 0 0 1 ${x + i * sw} ${y + 90} Z`} fill={i % 2 ? b : a} />
      ))}
      <rect x={x} y={y} width={w} height={100} rx={20} fill="url(#loc-gloss)" />
    </g>
  );
};

const ITEM_COLORS = ["#FF8A3D", "#4D6BFE", "#5ED3A8", "#FF6B6B", "#FFC23D", "#7C4DDB", "#FF7FAF", "#17A398"];

/** Shelf plank with a row of jars and packets. */
export const Shelf: React.FC<{ x: number; y: number; w: number; seed?: number; plank?: string }> = ({ x, y, w, seed = 0, plank = "#C98A5A" }) => {
  const items = [];
  let cx = x + 18;
  let i = seed;
  while (cx < x + w - 70) {
    const kind = i % 3;
    const c = ITEM_COLORS[(i * 5 + seed) % ITEM_COLORS.length];
    const iw = kind === 0 ? 56 : kind === 1 ? 46 : 64;
    const ih = kind === 0 ? 80 : kind === 1 ? 96 : 66;
    items.push(
      <g key={i}>
        <rect x={cx} y={y - ih} width={iw} height={ih} rx={kind === 1 ? 20 : 10} fill={c} />
        {kind === 1 && <rect x={cx + 6} y={y - ih - 12} width={iw - 12} height={16} rx={6} fill={shade(c, -0.25)} />}
        <rect x={cx + 8} y={y - ih * 0.62} width={iw - 16} height={ih * 0.3} rx={6} fill="#fff" opacity={0.7} />
        <rect x={cx} y={y - ih} width={iw} height={ih} rx={kind === 1 ? 20 : 10} fill="url(#loc-gloss)" />
      </g>,
    );
    cx += iw + 14;
    i++;
  }
  return (
    <g>
      {items}
      <rect x={x} y={y} width={w} height={20} rx={10} fill={plank} />
      <rect x={x} y={y} width={w} height={20} rx={10} fill="url(#loc-gloss)" />
    </g>
  );
};

export const Window: React.FC<{ x: number; y: number; w: number; h: number; sky?: [string, string]; frame?: string; children?: React.ReactNode }> = ({ x, y, w, h, sky = ["#9ED8FF", "#DFF3FF"], frame = "#FFFFFF", children }) => {
  const gid = `sky-${x}-${y}`;
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
        <clipPath id={`${gid}-c`}><rect x={x} y={y} width={w} height={h} rx={22} /></clipPath>
      </defs>
      <Box x={x - 14} y={y - 14} w={w + 28} h={h + 28} r={30} fill={frame} />
      <rect x={x} y={y} width={w} height={h} rx={22} fill={`url(#${gid})`} />
      <g clipPath={`url(#${gid}-c)`}>{children}</g>
      <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}`} stroke={frame} strokeWidth={12} />
    </g>
  );
};

export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-30, -110, 34], [26, -126, 38], [0, -160, 36], [-12, -80, 30], [30, -84, 28]].map(([cx, cy, r], i) => <Ball key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? palette.leaf : "#58C77F"} />)}
    <path d="M-46 -60 L46 -60 L36 0 L-36 0 Z" fill="#E0703A" />
    <rect x={-52} y={-70} width={104} height={20} rx={10} fill="#F08A52" />
  </g>
);
