import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { palette } from "./theme";
import { wobble } from "./motion";

type Blob = { x: number; y: number; r: number; color: string };

const DEFAULT_BLOBS: Blob[] = [
  { x: 0.12, y: 0.12, r: 380, color: palette.apricot },
  { x: 0.88, y: 0.22, r: 320, color: "#FFE3A3" },
  { x: 0.2, y: 0.62, r: 300, color: "#FFC7D6" },
  { x: 0.85, y: 0.74, r: 360, color: "#CFEFE0" },
  { x: 0.5, y: 0.95, r: 420, color: palette.peach },
];

/** Cream-to-peach backdrop with slowly drifting blurred colour circles. */
export const SoftBackground: React.FC<{ blobs?: Blob[]; top?: string; bottom?: string }> = ({
  blobs = DEFAULT_BLOBS,
  top = palette.cream,
  bottom = "#FFE6D3",
}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${top}, ${bottom})`, overflow: "hidden" }}>
      {blobs.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `calc(${b.x * 100}% - ${b.r}px)`,
            top: `calc(${b.y * 100}% - ${b.r}px)`,
            width: b.r * 2,
            height: b.r * 2,
            borderRadius: "50%",
            background: b.color,
            opacity: 0.75,
            filter: "blur(70px)",
            transform: `translate(${wobble(f, 220, 40, i)}px, ${wobble(f, 260, 30, i + 0.5)}px)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
