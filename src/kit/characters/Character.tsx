import React, { useId } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { palette, shade } from "../theme";
import { clamp, pop, wobble } from "../motion";
import type { Action, CharacterSpec } from "./types";

export type Mood = "happy" | "neutral" | "sad" | "worried";

export type CharacterProps = {
  spec: CharacterSpec;
  action?: Action;
  /** Frame (inside the current Sequence) when the action starts; drives one-shot moves like point and shock. */
  actionStart?: number;
  talking?: boolean;
  mood?: Mood;
  /** Feet position in composition pixels. */
  x: number;
  y: number;
  height?: number;
  facing?: 1 | -1;
};

type Pose = {
  bodyY: number; bodyX: number; tilt: number; headTilt: number;
  lArm: number; rArm: number; lLeg: number; rLeg: number;
  eyes: "normal" | "wide" | "closed"; lookX: number; lookY: number; brow: number;
  mouth: "smile" | "open" | "o" | "sad" | "flat"; open: number;
  counting: boolean; shockT: number;
};

const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7);

function computePose(action: Action, f: number, fps: number, talking: boolean, mood: Mood, seed: number): Pose {
  const local = f;
  const p: Pose = {
    bodyY: wobble(f, 48, 2.2, seed), bodyX: 0, tilt: 0, headTilt: wobble(f, 90, 1.5, seed),
    lArm: 8 + wobble(f, 48, 2, seed), rArm: -8 - wobble(f, 48, 2, seed), lLeg: 0, rLeg: 0,
    eyes: "normal", lookX: 0, lookY: 0, brow: 0,
    mouth: mood === "sad" || mood === "worried" ? "sad" : mood === "neutral" ? "flat" : "smile", open: 0,
    counting: false, shockT: 0,
  };
  const blinkPhase = (f + seed * 13) % 96;
  if (blinkPhase < 4) p.eyes = "closed";

  if (action === "walk") {
    const s = Math.sin((f / 16) * 2 * Math.PI);
    p.lLeg = s * 24; p.rLeg = -s * 24;
    p.lArm = 10 + s * 22; p.rArm = -10 + s * 22;
    p.bodyY = -Math.abs(s) * 7; p.tilt = 3; p.headTilt = s * 2;
  }
  if (action === "talk" || talking) {
    const o = Math.abs(Math.sin(f * 0.55)) * (0.55 + 0.45 * Math.abs(Math.sin(f * 0.21 + seed)));
    p.mouth = "open"; p.open = o;
    if (action === "talk") {
      p.rArm = -22 + wobble(f, 34, 14, seed); p.lArm = 12 + wobble(f, 52, 5, seed);
      p.headTilt = wobble(f, 60, 3.5, seed);
    }
  }
  if (action === "point") {
    const t = pop(local, fps, 0, 11);
    p.rArm = interpolate(t, [0, 1], [-8, -118]);
    p.lookX = 4 * t; p.headTilt = -4 * t; p.tilt = -2 * t;
  }
  if (action === "count") {
    const t = pop(local, fps, 0, 14);
    p.lArm = interpolate(t, [0, 1], [8, -34]); p.rArm = interpolate(t, [0, 1], [-8, 34]);
    p.lookY = 4 * t; p.counting = t > 0.6;
    p.bodyY += Math.abs(Math.sin((f / 10) * Math.PI)) * -2;
  }
  if (action === "shock") {
    const t = pop(local, fps, 0, 8);
    p.shockT = t;
    p.bodyY = local < 14 ? -38 * Math.sin((Math.PI * Math.max(0, local)) / 14) : 0;
    p.bodyX = local > 14 ? Math.sin(f * 2.6) * 2 : 0;
    p.lArm = interpolate(t, [0, 1], [8, 148]); p.rArm = interpolate(t, [0, 1], [-8, -148]);
    p.eyes = "wide"; p.brow = -12 * t; p.mouth = "o"; p.open = 1;
  }
  if (mood === "worried" || mood === "sad") p.brow += 2;
  return p;
}

const Limb: React.FC<{ x: number; y: number; angle: number; len: number; w: number; color: string; sleeve?: string; sleeveLen?: number; end: React.ReactNode }> = ({ x, y, angle, len, w, color, sleeve, sleeveLen = 0, end }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <rect x={-w / 2} y={-4} width={w} height={len} rx={w / 2} fill={color} />
    {sleeve && <rect x={-w / 2 - 2} y={-6} width={w + 4} height={sleeveLen} rx={(w + 4) / 2} fill={sleeve} />}
    <g transform={`translate(0 ${len})`}>{end}</g>
  </g>
);

export const Character: React.FC<CharacterProps> = ({ spec, action = "idle", actionStart = 0, talking = false, mood = "happy", x, y, height = 640, facing = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const seed = hash(spec.name) % 10;
  const p = computePose(action, frame - actionStart < 0 ? frame : frame - actionStart, fps, talking, mood, seed);
  if (frame < actionStart && (action === "point" || action === "shock" || action === "count")) {
    Object.assign(p, computePose("idle", frame, fps, talking, mood, seed));
  }
  const S = spec;
  const width = height / 2;
  const skinDark = shade(S.skin, -0.22);
  const sleeve = S.outfit === "saree" ? S.accent : S.top;
  const sleeveLen = S.outfit === "saree" || S.outfit === "deliveryVest" ? 30 : 62;
  const isSaree = S.outfit === "saree";
  const isKurta = S.outfit === "kurta" || S.outfit === "kurtaVest";
  const torsoBottom = isKurta ? 332 : 300;
  const belly = S.belly ? 18 : 0;
  const torso = `M64 184 Q100 168 136 184 Q${146 + belly} 246 ${142 + belly / 3} ${torsoBottom} Q100 ${torsoBottom + 8} ${58 - belly / 3} ${torsoBottom} Q${54 - belly} 246 64 184 Z`;
  const hand = (pointing: boolean) => (
    <g>
      <circle r={14} fill={S.skin} />
      <circle r={14} fill={`url(#gl${id})`} />
      {pointing && <rect x={-4} y={4} width={8} height={20} rx={4} fill={S.skin} />}
    </g>
  );
  const shoe = <g><ellipse cx={0} cy={6} rx={20} ry={11} fill={S.shoes} /><ellipse cx={-6} cy={2} rx={7} ry={3} fill="#fff" opacity={0.35} /></g>;
  const handL = hand(false);
  const handR = hand(action === "point" && frame >= actionStart);

  const eye = (cx: number) => {
    const ex = cx + p.lookX, ey = 118 + p.lookY;
    if (p.eyes === "wide")
      return (
        <g key={cx}>
          <circle cx={ex} cy={ey} r={14 + 2 * p.shockT} fill="#fff" stroke={palette.ink} strokeWidth={3} />
          <circle cx={ex} cy={ey + 1} r={5} fill={palette.ink} />
        </g>
      );
    if (p.eyes === "closed") return <path key={cx} d={`M${ex - 8} ${ey} Q${ex} ${ey + 5} ${ex + 8} ${ey}`} stroke={palette.ink} strokeWidth={4} fill="none" strokeLinecap="round" />;
    return (
      <g key={cx}>
        <ellipse cx={ex} cy={ey} rx={7.5} ry={10} fill={palette.ink} />
        <circle cx={ex + 2.6} cy={ey - 3.6} r={2.8} fill="#fff" />
      </g>
    );
  };
  const browTilt = mood === "worried" || mood === "sad" ? 6 : 0;
  const brow = (cx: number, dir: 1 | -1) => (
    <path
      key={`b${cx}`}
      d={`M${cx - 11} ${96 + p.brow + (dir === 1 ? -browTilt : browTilt) * 0} Q${cx} ${90 + p.brow} ${cx + 11} ${96 + p.brow}`}
      transform={`rotate(${dir * browTilt} ${cx} ${94 + p.brow})`}
      stroke={S.hair === "bald" ? shade(S.hairColor, -0.35) : S.hairColor}
      strokeWidth={5}
      strokeLinecap="round"
      fill="none"
    />
  );
  const mouthY = S.moustache ? 156 : 152;
  let mouth: React.ReactNode;
  if (p.mouth === "open" || p.mouth === "o") {
    const ry = p.mouth === "o" ? 13 : 2.5 + 10 * p.open;
    const rx = p.mouth === "o" ? 10 : 11;
    mouth = (
      <g>
        <ellipse cx={100} cy={mouthY + ry / 2} rx={rx} ry={ry} fill="#5B1F2B" />
        {ry > 6 && <ellipse cx={100} cy={mouthY + ry * 1.05} rx={rx * 0.6} ry={ry * 0.35} fill="#F07A8A" />}
      </g>
    );
  } else if (p.mouth === "sad") mouth = <path d={`M88 ${mouthY + 8} Q100 ${mouthY - 2} 112 ${mouthY + 8}`} stroke={palette.ink} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  else if (p.mouth === "flat") mouth = <path d={`M90 ${mouthY + 3} L110 ${mouthY + 3}`} stroke={palette.ink} strokeWidth={4.5} strokeLinecap="round" />;
  else mouth = <path d={`M86 ${mouthY} Q100 ${mouthY + 15} 114 ${mouthY}`} stroke={palette.ink} strokeWidth={4.5} fill="none" strokeLinecap="round" />;

  const hairBack = () => {
    if (S.hair === "long") return <rect x={22} y={86} width={156} height={160} rx={60} fill={S.hairColor} />;
    if (S.hair === "bob") return <rect x={18} y={84} width={164} height={98} rx={44} fill={S.hairColor} />;
    return null;
  };
  const hairFront = () => {
    const c = S.hairColor;
    const hl = <path d="M58 52 Q90 34 128 40" stroke={shade(c, 0.35)} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />;
    switch (S.hair) {
      case "short":
        return <g><path d="M24 114 C20 42 70 24 100 24 C150 24 182 48 176 114 C168 86 152 72 126 66 C100 76 66 74 46 72 C34 84 26 98 24 114 Z" fill={c} />{hl}</g>;
      case "sidepart":
        return <g><path d="M24 116 C18 44 66 22 106 24 C156 26 184 58 176 116 C172 88 162 74 148 64 C124 60 88 68 68 54 C52 70 34 88 24 116 Z" fill={c} /><path d="M68 54 Q74 40 92 34" stroke={shade(c, 0.3)} strokeWidth={4} fill="none" strokeLinecap="round" />{hl}</g>;
      case "curly":
        return (
          <g fill={c}>
            <path d="M26 112 C22 50 64 30 100 30 C140 30 180 50 174 112 C160 80 130 70 100 70 C70 70 40 80 26 112 Z" />
            {[[36, 84, 22], [54, 56, 24], [84, 40, 26], [118, 40, 26], [148, 54, 24], [166, 82, 22], [100, 58, 22]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}
            {hl}
          </g>
        );
      case "bun":
        return <g><circle cx={100} cy={26} r={26} fill={c} /><path d="M24 116 C20 40 70 26 100 26 C130 26 180 40 176 116 C166 80 130 62 100 64 C70 62 34 80 24 116 Z" fill={c} /><path d="M100 30 L100 62" stroke={shade(c, 0.25)} strokeWidth={3} />{hl}</g>;
      case "long":
        return <g><path d="M22 124 C18 40 70 24 100 24 C130 24 182 40 178 124 C170 84 140 60 102 58 C64 60 32 84 22 124 Z" fill={c} /><path d="M100 28 Q98 46 100 58" stroke={shade(c, 0.25)} strokeWidth={3} fill="none" />{hl}</g>;
      case "bob":
        return <g><path d="M20 120 C16 40 70 22 100 22 C140 22 184 42 180 120 C176 90 160 80 150 78 C120 82 70 82 46 74 C34 86 24 100 20 120 Z" fill={c} />{hl}</g>;
      case "bald":
        return <g fill={c}><ellipse cx={30} cy={118} rx={10} ry={20} /><ellipse cx={170} cy={118} rx={10} ry={20} /></g>;
    }
  };
  const hat = () => {
    if (S.hat === "hardhat")
      return (
        <g>
          <path d="M28 96 C28 26 172 26 172 96 Z" fill="#FFC531" />
          <path d="M28 96 C28 26 172 26 172 96 Z" fill={`url(#gl${id})`} />
          <rect x={94} y={34} width={12} height={62} rx={6} fill="#F0A800" />
          <ellipse cx={100} cy={96} rx={88} ry={11} fill="#F0A800" />
        </g>
      );
    if (S.hat === "cap") {
      const cc = shade(S.top, -0.35);
      return (
        <g>
          <path d="M30 94 C32 30 168 30 170 94 Z" fill={cc} />
          <path d="M30 94 C32 30 168 30 170 94 Z" fill={`url(#gl${id})`} />
          <ellipse cx={128} cy={94} rx={58} ry={11} fill={shade(cc, -0.25)} />
          <circle cx={100} cy={38} r={6} fill={shade(cc, -0.2)} />
        </g>
      );
    }
    return null;
  };

  const outfitDetails = () => {
    switch (S.outfit) {
      case "kurtaVest":
        return (
          <g>
            <path d="M64 186 Q76 180 88 196 L86 318 Q70 320 58 314 Q54 246 64 186 Z" fill={S.accent} />
            <path d="M136 186 Q124 180 112 196 L114 318 Q130 320 142 314 Q146 246 136 186 Z" fill={S.accent} />
            <path d="M100 188 L100 300" stroke={shade(S.top, -0.15)} strokeWidth={3} />
            {[212, 236, 260].map((cy) => <circle key={cy} cx={100} cy={cy} r={3.5} fill={shade(S.accent, -0.2)} />)}
          </g>
        );
      case "kurta":
        return (
          <g>
            <path d="M100 186 L100 250" stroke={S.accent} strokeWidth={4} />
            {[204, 222, 240].map((cy) => <circle key={cy} cx={100} cy={cy} r={3.5} fill={S.accent} />)}
            <path d="M84 184 Q100 196 116 184" stroke={S.accent} strokeWidth={4} fill="none" />
          </g>
        );
      case "saree":
        return (
          <g>
            <path d="M62 190 Q90 178 104 186 L146 292 L120 300 Z" fill={shade(S.top, -0.12)} />
            <path d="M66 186 L142 296" stroke={S.accent} strokeWidth={7} strokeLinecap="round" />
          </g>
        );
      case "overalls":
        return (
          <g>
            <rect x={74} y={222} width={52} height={80} rx={10} fill={S.accent} />
            <path d="M76 226 L68 184 M124 226 L132 184" stroke={S.accent} strokeWidth={9} strokeLinecap="round" />
            <circle cx={80} cy={230} r={4} fill="#FFD25E" /><circle cx={120} cy={230} r={4} fill="#FFD25E" />
            <rect x={88} y={246} width={24} height={18} rx={4} fill={shade(S.accent, -0.15)} />
          </g>
        );
      case "uniform":
        return (
          <g>
            <path d="M100 186 L94 196 L100 262 L106 196 Z" fill={S.accent} />
            <rect x={58} y={288} width={84} height={12} rx={4} fill="#3A3346" />
            {S.backpack && <path d="M70 188 L70 290 M130 188 L130 290" stroke={S.backpack} strokeWidth={9} strokeLinecap="round" />}
          </g>
        );
      case "suit":
        return (
          <g>
            <path d="M80 182 L100 250 L120 182 Z" fill="#fff" />
            <path d="M100 194 L94 204 L100 252 L106 204 Z" fill={S.accent} />
            <path d="M78 184 L100 252 L86 260 L66 192 Z M122 184 L100 252 L114 260 L134 192 Z" fill={shade(S.top, -0.22)} />
            {[272, 290].map((cy) => <circle key={cy} cx={100} cy={cy} r={3.5} fill={shade(S.top, 0.35)} />)}
          </g>
        );
      case "deliveryVest":
        return (
          <g>
            <path d="M66 190 Q80 184 90 194 L90 300 L60 300 Q56 246 66 190 Z M134 190 Q120 184 110 194 L110 300 L140 300 Q144 246 134 190 Z" fill={S.accent} />
            <rect x={58} y={256} width={34} height={8} fill="#E8EEF5" /><rect x={108} y={256} width={34} height={8} fill="#E8EEF5" />
          </g>
        );
      case "blazer":
        return (
          <g>
            <path d="M82 182 L100 236 L118 182 Z" fill={S.accent} />
            <path d="M80 184 L100 240 L88 262 L66 194 Z M120 184 L100 240 L112 262 L134 194 Z" fill={shade(S.top, -0.2)} />
            <circle cx={100} cy={276} r={4} fill={shade(S.top, 0.4)} />
          </g>
        );
    }
  };

  const fNote = frame % 12;
  const noteT = Math.min(1, fNote / 10);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 400"
      style={{ position: "absolute", left: x - width / 2, top: y - height, overflow: "visible", transform: `scaleX(${facing})` }}
    >
      <defs>
        <radialGradient id={`gl${id}`} cx="0.32" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#fff" stopOpacity={0.5} />
          <stop offset="0.45" stopColor="#fff" stopOpacity={0.05} />
          <stop offset="1" stopColor="#000" stopOpacity={0.2} />
        </radialGradient>
        <linearGradient id={`sh${id}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={0.28} />
          <stop offset="0.6" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.18} />
        </linearGradient>
      </defs>
      <ellipse cx={100} cy={394} rx={62 - p.bodyY * 0.4} ry={10} fill="#3A2340" opacity={0.16} />
      <g transform={`translate(${p.bodyX} ${p.bodyY}) rotate(${p.tilt} 100 392)`}>
        {S.backpack && <rect x={54} y={192} width={92} height={110} rx={28} fill={S.backpack} />}
        {hairBack()}
        {isSaree ? (
          <g>
            <g transform={`translate(${82 + p.lLeg * 0.5} 380)`}>{shoe}</g>
            <g transform={`translate(${118 + p.rLeg * 0.5} 380)`}>{shoe}</g>
            <path d={`M60 288 Q100 280 140 288 L${156 + p.lLeg * 0.2} 384 Q100 394 ${44 + p.lLeg * 0.2} 384 Z`} fill={S.top} />
            <path d={`M60 288 Q100 280 140 288 L${156 + p.lLeg * 0.2} 384 Q100 394 ${44 + p.lLeg * 0.2} 384 Z`} fill={`url(#sh${id})`} />
            <path d={`M${46 + p.lLeg * 0.2} 374 Q100 384 ${154 + p.lLeg * 0.2} 374`} stroke={S.accent} strokeWidth={8} fill="none" />
          </g>
        ) : (
          <g>
            <Limb x={82} y={290} angle={p.lLeg} len={92} w={30} color={S.bottom} end={shoe} />
            <Limb x={118} y={290} angle={p.rLeg} len={92} w={30} color={S.bottom} end={shoe} />
          </g>
        )}
        <path d={torso} fill={S.top} />
        {outfitDetails()}
        <path d={torso} fill={`url(#sh${id})`} />
        <rect x={86} y={164} width={28} height={24} rx={10} fill={skinDark} />
        <Limb x={62} y={196} angle={p.lArm} len={84} w={22} color={S.skin} sleeve={sleeve} sleeveLen={sleeveLen} end={handL} />
        <Limb x={138} y={196} angle={p.rArm} len={84} w={22} color={S.skin} sleeve={sleeve} sleeveLen={sleeveLen} end={handR} />
        {p.counting && (
          <g transform="translate(100 262)">
            {[0, 1, 2].map((i) => <rect key={i} x={-26} y={-16 + i * 3} width={52} height={28} rx={4} fill={i % 2 ? "#B9E3A8" : "#CDB8F0"} stroke="#6E8F6A" strokeWidth={1.2} />)}
            <g transform={`translate(${interpolate(noteT, [0, 1], [-14, 14])} ${-8 - Math.sin(noteT * Math.PI) * 18}) rotate(${interpolate(noteT, [0, 1], [-20, 20])})`}>
              <rect x={-24} y={-14} width={48} height={26} rx={4} fill="#B9E3A8" stroke="#6E8F6A" strokeWidth={1.2} />
              <text x={0} y={6} textAnchor="middle" fontSize={16} fontWeight={800} fill="#3E6B3A" fontFamily="sans-serif">{"\u20B9"}</text>
            </g>
          </g>
        )}
        <g transform={`rotate(${p.headTilt} 100 170)`}>
          <circle cx={26} cy={120} r={13} fill={skinDark} />
          <circle cx={174} cy={120} r={13} fill={skinDark} />
          <circle cx={100} cy={112} r={78} fill={S.skin} />
          <circle cx={100} cy={112} r={78} fill={`url(#gl${id})`} />
          <ellipse cx={70} cy={66} rx={24} ry={11} fill="#fff" opacity={S.hair === "bald" ? 0.55 : 0.0} transform="rotate(-25 70 66)" />
          {hairFront()}
          {hat()}
          <ellipse cx={66} cy={62} rx={20} ry={8} fill="#fff" opacity={0.32} transform="rotate(-28 66 62)" />
          <ellipse cx={62} cy={142} rx={11} ry={6.5} fill="#FF7F96" opacity={0.42} />
          <ellipse cx={138} cy={142} rx={11} ry={6.5} fill="#FF7F96" opacity={0.42} />
          {S.beard && <path d="M36 132 Q100 214 164 132 Q156 192 100 196 Q44 192 36 132 Z" fill={S.hairColor} opacity={0.22} />}
          {eye(76)}{eye(124)}
          {brow(76, 1)}{brow(124, -1)}
          <path d="M95 124 Q99 138 106 131" stroke={skinDark} strokeWidth={4} fill="none" strokeLinecap="round" />
          {S.moustache && <path d="M78 148 Q90 134 100 143 Q110 134 122 148 Q110 145 100 149 Q90 145 78 148 Z" fill={S.hairColor === "#EDE7E0" ? "#F4F1EC" : S.hairColor} stroke={shade(S.hairColor, -0.3)} strokeWidth={1} />}
          {mouth}
          {S.glasses === "round" && (
            <g stroke="#3B2C2C" strokeWidth={3.5} fill="#fff" fillOpacity={0.12}>
              <circle cx={76} cy={118} r={17} /><circle cx={124} cy={118} r={17} /><path d="M93 116 Q100 111 107 116" fill="none" />
            </g>
          )}
          {S.glasses === "square" && (
            <g stroke="#2A2230" strokeWidth={3.5} fill="#fff" fillOpacity={0.12}>
              <rect x={58} y={104} width={36} height={28} rx={8} /><rect x={106} y={104} width={36} height={28} rx={8} /><path d="M94 114 L106 114" fill="none" />
            </g>
          )}
          {S.bindi && <circle cx={100} cy={100} r={4.5} fill="#D7263D" />}
        </g>
        {action === "shock" && frame >= actionStart && (
          <g opacity={interpolate(frame - actionStart, [0, 4], [0, 1], clamp)}>
            <g stroke={palette.ink} strokeWidth={5} strokeLinecap="round">
              <path d="M56 22 L44 2" /><path d="M100 10 L100 -14" /><path d="M144 22 L156 2" />
            </g>
            <path d={`M168 ${64 + ((frame - actionStart) % 30) * 0.8} q8 14 0 20 q-8 -6 0 -20 Z`} fill="#8FD3FF" />
          </g>
        )}
      </g>
    </svg>
  );
};
