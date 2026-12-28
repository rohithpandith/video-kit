import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fontFamily, palette, shade } from "../theme";
import { Awning, Ball, Box, Floor, Gloss, Plant, Shelf, Sign, Window } from "./parts";

/**
 * Ten toy-style business sets. Each draws only the set pieces (transparent elsewhere) so it sits on SoftBackground.
 * Characters stand with their feet at y ≈ 1340. The top ~460 px stay free for titles and counters,
 * and the band around y = 1500 for caption pills.
 */
export const FLOOR_Y = 1340;

const T: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode; w?: number }> = ({ x, y, s, c = palette.ink, children, w = 800 }) => (
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} textAnchor="middle" style={{ fontVariantNumeric: "tabular-nums" }} textLength={undefined} width={w}>
    {children}
  </text>
);

const Kirana: React.FC<{ sign: string }> = ({ sign }) => (
  <g>
    <Floor color="#F3C9A0" />
    <Box x={110} y={560} w={860} h={760} r={36} fill="#FFE9C7" />
    <Sign x={250} y={470} w={580} text={sign} fill={palette.saffron} color="#fff" />
    <Awning x={110} y={580} w={860} a="#FF6B6B" b="#FFF5E8" />
    <Shelf x={150} y={800} w={780} seed={1} />
    <Shelf x={150} y={950} w={780} seed={4} />
    <Shelf x={150} y={1100} w={780} seed={7} />
    <Box x={170} y={1130} w={740} h={200} r={28} fill="#C98A5A" />
    <rect x={200} y={1160} width={680} height={20} rx={10} fill={shade("#C98A5A", 0.2)} />
    <g transform="translate(760 1130)">
      <rect x={-40} y={-24} width={80} height={24} rx={8} fill="#9AA3B5" />
      <Ball cx={0} cy={-46} r={30} fill="#E8ECF2" />
      <rect x={-60} y={-90} width={120} height={14} rx={7} fill="#9AA3B5" />
    </g>
    {[200, 300].map((x, i) => (
      <g key={x}>
        <path d={`M${x - 46} 1330 Q${x - 58} 1250 ${x - 30} 1220 L${x + 30} 1220 Q${x + 58} 1250 ${x + 46} 1330 Z`} fill={i ? "#E9D3A8" : "#F2E0BB"} />
        <ellipse cx={x} cy={1222} rx={32} ry={10} fill="#FFF5E8" />
      </g>
    ))}
  </g>
);

const Chai: React.FC<{ sign: string; f: number }> = ({ sign, f }) => (
  <g>
    <Floor color="#E9C29C" />
    <rect x={250} y={640} width={18} height={560} rx={9} fill="#8A5A3C" />
    <rect x={812} y={640} width={18} height={560} rx={9} fill="#8A5A3C" />
    <Awning x={200} y={600} w={680} a="#17A398" b="#FFF5E8" stripes={6} />
    <Sign x={340} y={510} w={400} text={sign} fill="#7A3E2A" color="#FFE7B8" />
    <Box x={220} y={1010} w={640} h={200} r={30} fill="#FF8A3D" />
    <rect x={250} y={1040} width={580} height={22} rx={11} fill="#FFC23D" />
    {[340, 740].map((cx) => (
      <g key={cx}><Ball cx={cx} cy={1240} r={58} fill="#4A3A33" /><Ball cx={cx} cy={1240} r={22} fill="#C9B9A8" /></g>
    ))}
    <g transform="translate(420 1010)">
      <rect x={-60} y={-30} width={120} height={30} rx={10} fill="#4A4F5C" />
      <path d="M-70 -30 Q-80 -150 0 -160 Q80 -150 70 -30 Z" fill="#C9CED8" />
      <path d="M-70 -30 Q-80 -150 0 -160 Q80 -150 70 -30 Z" fill="url(#loc-gloss)" />
      <path d="M70 -110 Q130 -120 120 -60" stroke="#C9CED8" strokeWidth={16} fill="none" strokeLinecap="round" />
      <rect x={-12} y={-182} width={24} height={26} rx={10} fill="#4A4F5C" />
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 20) % 60) / 60;
        return <path key={i} d={`M${-20 + i * 20} ${-200 - t * 120} q-20 -30 0 -60 q20 -30 0 -60`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7 * (1 - t)} />;
      })}
    </g>
    {[600, 660, 720].map((x) => (
      <g key={x}><path d={`M${x - 22} 940 L${x + 22} 940 L${x + 16} 1010 L${x - 16} 1010 Z`} fill="#fff" opacity={0.85} /><rect x={x - 18} y={960} width={36} height={46} fill="#C8834F" /></g>
    ))}
  </g>
);

const Bank: React.FC<{ sign: string }> = ({ sign }) => (
  <g>
    <Floor color="#D9DDE8" />
    <path d="M120 720 L540 500 L960 720 Z" fill="#E7EBF5" />
    <path d="M120 720 L540 500 L960 720 Z" fill="url(#loc-gloss)" />
    <Ball cx={540} cy={640} r={58} fill={palette.mango} />
    <T x={540} y={664} s={70} c="#7A4A00">{"\u20B9"}</T>
    <Box x={130} y={720} w={820} h={70} r={20} fill="#C9D0E2" />
    {[200, 360, 720, 880].map((x) => <Box key={x} x={x - 34} y={790} w={68} h={430} r={24} fill="#F4F6FB" />)}
    <Box x={430} y={860} w={220} h={360} r={110} fill="#4D6BFE" />
    <rect x={538} y={880} width={4} height={340} fill="#3550D0" />
    <Sign x={380} y={760} w={320} h={74} text={sign} fill={palette.ink} color="#fff" size={46} />
    <Box x={110} y={1220} w={860} h={50} r={20} fill="#C9D0E2" />
    <Box x={80} y={1270} w={920} h={50} r={20} fill="#B8C0D6" />
  </g>
);

const Factory: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Floor color="#C8CCD6" />
    <path d="M100 700 L100 600 L280 500 L280 600 L460 500 L460 600 L640 500 L640 600 L820 500 L820 600 L980 520 L980 1300 L100 1300 Z" fill="#E4E7EF" />
    {[160, 340, 520, 700].map((x) => <path key={x} d={`M${x} 600 L${x + 110} 540 L${x + 110} 640 L${x} 700 Z`} fill="#B9E3FF" />)}
    <rect x={120} y={780} width={840} height={26} rx={13} fill="#9AA3B5" />
    {[0, 1].map((i) => {
      const cx = 300 + i * 220, cy = 940;
      return (
        <g key={i} transform={`rotate(${(f * (i ? -3 : 3)) % 360} ${cx} ${cy})`}>
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={cx - 14} y={cy - 92} width={28} height={36} rx={6} fill="#FFC23D" transform={`rotate(${k * 45} ${cx} ${cy})`} />)}
          <Ball cx={cx} cy={cy} r={68} fill="#FFC23D" />
          <circle cx={cx} cy={cy} r={20} fill="#B07A00" />
        </g>
      );
    })}
    <Box x={700} y={850} w={220} h={260} r={30} fill="#5ED3A8" />
    <rect x={730} y={890} width={160} height={70} rx={14} fill="#2A2037" />
    <circle cx={760} cy={1010} r={14} fill="#FF6B6B" /><circle cx={806} cy={1010} r={14} fill="#FFC23D" /><circle cx={852} cy={1010} r={14} fill="#fff" />
    <Box x={120} y={1150} w={840} h={60} r={30} fill="#4A4F5C" />
    {Array.from({ length: 5 }, (_, k) => {
      const x = 130 + ((k * 168 + f * 4) % 740);
      return <Box key={k} x={x} y={1070} w={100} h={80} r={14} fill="#E0A86A" />;
    })}
    {[180, 900].map((x) => <Ball key={x} cx={x} cy={1180} r={40} fill="#6B7180" />)}
  </g>
);

const Warehouse: React.FC = () => (
  <g>
    <Floor color="#D8C3A5" />
    <Box x={110} y={540} w={860} h={780} r={34} fill="#EADBC6" />
    <Sign x={340} y={480} w={400} text="GODOWN" fill="#56607A" color="#fff" />
    <Box x={340} y={620} w={400} h={380} r={20} fill="#A9B3C7" />
    {Array.from({ length: 9 }, (_, k) => <rect key={k} x={350} y={640 + k * 40} width={380} height={8} rx={4} fill="#8B95AB" />)}
    <rect x={340} y={1000} width={400} height={320} fill="#4A4258" />
    {[[140, 1180], [140, 1050], [230, 1180], [180, 920]].map(([x, y], i) => <Box key={i} x={x} y={y} w={160} h={130} r={16} fill={i % 2 ? "#E0A86A" : "#D69552"} />)}
    {[[820, 1250], [900, 1250], [860, 1170], [780, 1170], [940, 1170], [820, 1090], [900, 1090]].map(([x, y], i) => (
      <g key={i}><ellipse cx={x} cy={y} rx={64} ry={52} fill={i % 2 ? "#F2E0BB" : "#E9D3A8"} /><ellipse cx={x} cy={y} rx={64} ry={52} fill="url(#loc-ball)" /></g>
    ))}
    <Box x={420} y={1250} w={240} h={30} r={8} fill="#B07A4A" />
  </g>
);

const Office: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Floor color="#D7DCEB" />
    <Box x={100} y={520} w={880} h={800} r={36} fill="#F2F4FA" />
    <Window x={160} y={590} w={420} h={340}>
      {[[180, 120], [260, 200], [340, 150], [420, 230], [500, 170]].map(([x, h], i) => <rect key={i} x={x} y={930 - h} width={70} height={h} rx={10} fill={i % 2 ? "#8FA6E8" : "#A9B9F0"} />)}
    </Window>
    <Box x={650} y={600} w={270} h={220} r={20} fill="#fff" />
    <path d={`M680 780 L740 740 L800 760 L880 ${650 + Math.sin(f / 20) * 6}`} stroke={palette.leaf} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Box x={220} y={1060} w={640} h={60} r={20} fill="#C98A5A" />
    <rect x={260} y={1120} width={30} height={200} rx={12} fill="#A8714A" />
    <rect x={790} y={1120} width={30} height={200} rx={12} fill="#A8714A" />
    <Box x={420} y={930} w={220} h={140} r={14} fill="#3B3F4E" />
    <rect x={436} y={946} width={188} height={108} rx={8} fill="#8FD3FF" />
    <Box x={380} y={1060} w={300} h={16} r={8} fill="#9AA3B5" shadow={false} />
    <Box x={700} y={1000} w={60} h={64} r={16} fill={palette.coral} />
    <Plant x={140} y={1320} />
  </g>
);

const Market: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Floor color="#EBC9A2" />
    <path d={`M60 520 Q540 ${600 + Math.sin(f / 18) * 10} 1020 520`} stroke="#8A5A3C" strokeWidth={5} fill="none" />
    {Array.from({ length: 11 }, (_, i) => {
      const x = 100 + i * 88, y = 520 + Math.sin((i / 10) * Math.PI) * (80 + Math.sin(f / 18) * 10);
      return <path key={i} d={`M${x - 30} ${y} L${x + 30} ${y} L${x} ${y + 60} Z`} fill={["#FF6B6B", "#FFC23D", "#5ED3A8", "#4D6BFE", "#FF7FAF"][i % 5]} />;
    })}
    {[
      { x: 80, a: "#FF8A3D", fruit: ["#FF6B6B", "#FF8A3D"] },
      { x: 400, a: "#4D6BFE", fruit: ["#58C77F", "#FFC23D"] },
      { x: 720, a: "#7C4DDB", fruit: ["#FFC23D", "#FF7FAF"] },
    ].map((s, k) => (
      <g key={k}>
        <rect x={s.x + 20} y={800} width={14} height={360} rx={7} fill="#8A5A3C" />
        <rect x={s.x + 246} y={800} width={14} height={360} rx={7} fill="#8A5A3C" />
        <Awning x={s.x} y={760} w={280} a={s.a} b="#FFF5E8" stripes={4} />
        <Box x={s.x} y={1100} w={280} h={170} r={22} fill="#C98A5A" />
        {Array.from({ length: 9 }, (_, i) => <Ball key={i} cx={s.x + 50 + (i % 5) * 46 + (i > 4 ? 23 : 0)} cy={i > 4 ? 1046 : 1080} r={26} fill={s.fruit[i % 2]} />)}
      </g>
    ))}
  </g>
);

const Classroom: React.FC = () => (
  <g>
    <Floor color="#E3D2BC" />
    <Box x={100} y={520} w={880} h={800} r={36} fill="#FFF1DA" />
    <Box x={150} y={580} w={780} h={420} r={28} fill="#8A5A3C" />
    <rect x={180} y={610} width={720} height={360} rx={18} fill="#2F6B55" />
    <T x={540} y={720} s={64} c="#F4FFF8">Profit =</T>
    <T x={540} y={810} s={64} c="#F4FFF8">Sales − Cost</T>
    <path d="M300 880 Q540 920 780 880" stroke="#FFE07A" strokeWidth={8} fill="none" strokeLinecap="round" />
    <Box x={300} y={1000} w={480} h={16} r={8} fill="#A8714A" shadow={false} />
    <Box x={640} y={1120} w={300} h={50} r={18} fill="#C98A5A" />
    <rect x={670} y={1170} width={26} height={150} rx={10} fill="#A8714A" />
    <rect x={884} y={1170} width={26} height={150} rx={10} fill="#A8714A" />
    {["#FF6B6B", "#4D6BFE", "#FFC23D"].map((c, i) => <Box key={c} x={680 + i * 8} y={1070 - i * 34} w={180} h={32} r={8} fill={c} shadow={false} />)}
    <g transform="translate(220 1180)">
      <Ball cx={0} cy={-70} r={70} fill="#6EC3FF" />
      <path d="M-40 -100 Q-10 -80 -30 -50 Q10 -40 20 -90 Q40 -60 50 -40" stroke="#58C77F" strokeWidth={16} fill="none" strokeLinecap="round" />
      <rect x={-8} y={0} width={16} height={60} fill="#8A5A3C" />
      <rect x={-50} y={60} width={100} height={20} rx={10} fill="#8A5A3C" />
    </g>
  </g>
);

const Home: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Floor color="#E8C7B4" />
    <Box x={100} y={520} w={880} h={800} r={36} fill="#FFE3D3" />
    <Window x={170} y={600} w={300} h={300} sky={["#FFD39E", "#FFF1D6"]} />
    <path d="M150 586 Q210 760 170 920 L140 920 Z M490 586 Q430 760 470 920 L500 920 Z" fill="#FF7FAF" />
    <g transform="translate(760 680)">
      <Ball cx={0} cy={0} r={80} fill="#fff" />
      <circle cx={0} cy={0} r={66} fill="#FFF8EE" />
      <path d={`M0 0 L${Math.sin(f / 30) * 40} ${-Math.cos(f / 30) * 40}`} stroke={palette.ink} strokeWidth={8} strokeLinecap="round" />
      <path d={`M0 0 L${Math.sin(f / 360) * 26} ${-Math.cos(f / 360) * 26}`} stroke={palette.ink} strokeWidth={10} strokeLinecap="round" />
    </g>
    <Box x={570} y={1000} w={380} h={180} r={50} fill="#4D6BFE" />
    <Box x={600} y={940} w={320} h={110} r={44} fill="#6E87FF" />
    <Box x={550} y={1020} w={70} h={190} r={34} fill="#3D58E0" />
    <Box x={900} y={1020} w={70} h={190} r={34} fill="#3D58E0" />
    <ellipse cx={540} cy={1330} rx={330} ry={44} fill="#FFC23D" opacity={0.75} />
    <ellipse cx={540} cy={1330} rx={250} ry={30} fill="#FF8A3D" opacity={0.6} />
    <Box x={160} y={1060} w={300} h={180} r={20} fill="#C98A5A" />
    <Box x={170} y={940} w={280} h={140} r={16} fill="#2A2037" />
    <rect x={186} y={954} width={248} height={110} rx={10} fill="#5ED3A8" opacity={0.8} />
  </g>
);

const Dhaba: React.FC<{ f: number; sign: string }> = ({ f, sign }) => (
  <g>
    <Floor color="#E2B88E" />
    <path d={`M90 560 Q540 ${640 + Math.sin(f / 22) * 8} 990 560`} stroke="#5A3A4A" strokeWidth={4} fill="none" />
    {Array.from({ length: 12 }, (_, i) => {
      const x = 120 + i * 76, y = 560 + Math.sin((i / 11) * Math.PI) * (78 + Math.sin(f / 22) * 8);
      const on = (Math.floor(f / 8) + i) % 3 !== 0;
      return <Ball key={i} cx={x} cy={y + 18} r={14} fill={on ? "#FFE07A" : "#E0B85A"} />;
    })}
    <Sign x={300} y={660} w={480} text={sign} fill="#D9361F" color="#FFF1D6" />
    <Box x={160} y={790} w={360} h={300} r={24} fill="#2F3B35" />
    {["Dal  \u20B980", "Roti  \u20B910", "Chai  \u20B915", "Paneer  \u20B9160"].map((t, i) => (
      <text key={t} x={190} y={860 + i * 60} fontFamily={fontFamily} fontWeight={700} fontSize={42} fill="#FFF1D6">{t}</text>
    ))}
    <g transform="translate(780 1150)">
      <path d="M-120 170 Q-140 -40 0 -60 Q140 -40 120 170 Z" fill="#D9774A" />
      <path d="M-120 170 Q-140 -40 0 -60 Q140 -40 120 170 Z" fill="url(#loc-gloss)" />
      <ellipse cx={0} cy={-56} rx={60} ry={16} fill="#5A2A1A" />
      <ellipse cx={0} cy={-60} rx={40} ry={10} fill="#FFB347" opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 9))} />
    </g>
    <Box x={160} y={1150} w={400} h={44} r={20} fill="#C98A5A" />
    <rect x={190} y={1194} width={24} height={130} rx={10} fill="#A8714A" />
    <rect x={506} y={1194} width={24} height={130} rx={10} fill="#A8714A" />
    <Ball cx={300} cy={1130} r={30} fill="#FFF5E8" />
    <Ball cx={420} cy={1130} r={30} fill="#FFF5E8" />
  </g>
);

export const LOCATION_KINDS = ["kirana", "chai", "bank", "factory", "warehouse", "office", "market", "classroom", "home", "dhaba"] as const;
export type LocationKind = (typeof LOCATION_KINDS)[number];

const DEFAULT_SIGNS: Partial<Record<LocationKind, string>> = { kirana: "KIRANA STORE", chai: "CHAI", bank: "BANK", dhaba: "DHABA" };

/** Draws one business location. `sign` overrides the board text where the set has one. */
export const Location: React.FC<{ kind: LocationKind; sign?: string }> = ({ kind, sign }) => {
  const f = useCurrentFrame();
  const s = sign ?? DEFAULT_SIGNS[kind] ?? "";
  const body = {
    kirana: <Kirana sign={s} />,
    chai: <Chai sign={s} f={f} />,
    bank: <Bank sign={s} />,
    factory: <Factory f={f} />,
    warehouse: <Warehouse />,
    office: <Office f={f} />,
    market: <Market f={f} />,
    classroom: <Classroom />,
    home: <Home f={f} />,
    dhaba: <Dhaba f={f} sign={s} />,
  }[kind];
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <Gloss />
        {body}
      </svg>
    </AbsoluteFill>
  );
};
