import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import {
  BarChart, BillCard, CaptionPill, Character, ColorCard, FLOOR_Y, Headline, Location, PieChart,
  RupeeCounter, Shot, SoftBackground, cast, clamp, fontFamily, palette, timeWords, type Enter,
} from "../kit";

/** Moves a character across the floor while it walks. */
const Walker: React.FC<{ from: number; to: number; frames: number; children: (x: number) => React.ReactNode }> = ({ from, to, frames, children }) => {
  const f = useCurrentFrame();
  return <>{children(interpolate(f, [0, frames], [from, to], clamp))}</>;
};

type Beat = { frames: number; enter?: Enter; line: string; body: React.ReactNode; push?: number; scale?: number; focus?: [number, number] };

// 20 s at 30 fps. Shots average ~1.8 s (measured reference: 2.0 s); 2 of 10 changes are whips (place jumps).
const beats: Beat[] = [
  {
    frames: 54, scale: 1.3, line: "Meet Mohan, a kirana owner",
    body: (<><Location kind="kirana" sign="MOHAN STORES" /><Character spec={cast.shopOwner} action="talk" x={540} y={FLOOR_Y + 10} height={760} /></>),
  },
  {
    frames: 42, scale: 1.25, line: "Lata buys her monthly groceries", focus: [540, 1000],
    body: (<><Location kind="kirana" sign="MOHAN STORES" />
      <Character spec={cast.shopOwner} action="idle" x={820} y={FLOOR_Y} height={600} facing={-1} />
      <Walker from={-80} to={330} frames={42}>{(x) => <Character spec={cast.customer} action="walk" x={x} y={FLOOR_Y + 30} height={640} />}</Walker></>),
  },
  {
    frames: 84, line: "Rice, dal, oil and soap", push: 0.02,
    body: (<><SoftBackground /><Headline>Lata's bill</Headline>
      <BillCard title="MOHAN STORES" start={4} rowEvery={14} stamp="PAID" y={900}
        rows={[{ item: "Rice", qty: "5 kg", amount: 260 }, { item: "Toor dal", qty: "1 kg", amount: 160 }, { item: "Oil", qty: "1 L", amount: 145 }, { item: "Soap", qty: "4", amount: 120 }]} /></>),
  },
  {
    frames: 48, line: "Six hundred eighty-five rupees", enter: "zoom", focus: [540, 1100],
    body: (<><Location kind="kirana" sign="MOHAN STORES" /><RupeeCounter to={685} start={4} duration={28} label="in the cash box" y={300} />
      <Character spec={cast.shopOwner} action="count" x={540} y={FLOOR_Y + 160} height={900} /></>),
  },
  {
    frames: 48, line: "But how much is profit?",
    body: <ColorCard theme="ink" text="But how much is *profit?*" wordEvery={3} />,
  },
  {
    frames: 54, scale: 1.3, line: "First, the supplier gets paid", enter: "whip",
    body: (<><Location kind="warehouse" />
      <Character spec={cast.supplier} action="point" x={720} y={FLOOR_Y + 20} height={720} facing={-1} />
      <Walker from={60} to={320} frames={54}>{(x) => <Character spec={cast.worker} action="walk" x={x} y={FLOOR_Y + 40} height={620} />}</Walker></>),
  },
  {
    frames: 72, line: "Then rent and electricity", push: 0.03,
    body: (<><SoftBackground />
      <PieChart title="Where ₹685 goes" start={4} duration={34} explode={3} y={760} r={280}
        slices={[{ label: "Supplier", value: 548 }, { label: "Rent", value: 54 }, { label: "Power", value: 21 }, { label: "Profit", value: 62, color: palette.leaf }]} />
      <Character spec={cast.narrator} action="point" x={880} y={1780} height={420} facing={-1} /></>),
  },
  {
    frames: 48, line: "Only sixty-two rupees!", enter: "zoom", focus: [540, 700],
    body: (<><Location kind="kirana" sign="MOHAN STORES" /><RupeeCounter to={62} start={6} duration={18} label="profit" color="#D9361F" y={300} />
      <Character spec={cast.shopOwner} action="shock" actionStart={8} x={540} y={FLOOR_Y + 260} height={1000} /></>),
  },
  {
    frames: 66, line: "So shops win on volume",
    body: (<><SoftBackground /><Headline size={76}>Profit per day</Headline>
      <BarChart start={4} stagger={9} y={1200} height={680} bars={[{ label: "1 bill", value: 62 }, { label: "20 bills", value: 1240 }, { label: "60 bills", value: 3720 }]} />
      <Character spec={cast.student} action="talk" x={170} y={1800} height={420} /></>),
  },
  {
    frames: 48, scale: 1.3, line: "Uncle saves it at the bank", enter: "whip",
    body: (<><Location kind="bank" sign="NAGAR BANK" />
      <Character spec={cast.banker} action="talk" x={790} y={FLOOR_Y + 40} height={680} facing={-1} />
      <Character spec={cast.uncle} action="count" x={300} y={FLOOR_Y + 60} height={700} /></>),
  },
  {
    frames: 36, line: "Small margin, big volume",
    body: <ColorCard theme="saffron" text="Small margin, *big* volume" wordEvery={2} size={140} />,
  },
];

export const BUSINESS_TEST_FRAMES = beats.reduce((s, b) => s + b.frames, 0);

export const BusinessTest: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{ background: palette.cream, fontFamily }}>
      {beats.map((b, i) => {
        const from = at;
        at += b.frames;
        const isCard = !b.line || i === 4 || i === beats.length - 1;
        return (
          <Sequence key={i} from={from} durationInFrames={b.frames}>
            <Shot enter={b.enter} push={b.push ?? 0.05} focus={b.focus} scale={b.scale}>{b.body}</Shot>
            {!isCard && <CaptionPill words={timeWords(b.line, 0.1)} />}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
