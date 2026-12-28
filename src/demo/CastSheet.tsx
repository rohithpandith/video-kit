import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SoftBackground } from "../kit/Background";
import { Character } from "../kit/characters/Character";
import { cast, type CastKey } from "../kit/characters/presets";
import type { Action } from "../kit/characters/types";
import { fontFamily, palette } from "../kit/theme";

const ACTIONS: Action[] = ["talk", "walk", "point", "count", "shock", "idle", "talk", "point"];

/** All eight characters, each showing one action. Useful as a quick visual check. */
export const CastSheet: React.FC = () => {
  useCurrentFrame();
  const keys = Object.keys(cast) as CastKey[];
  return (
    <AbsoluteFill>
      <SoftBackground />
      {keys.map((k, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const x = 270 + col * 540, y = 430 + row * 450;
        return (
          <React.Fragment key={k}>
            <Character spec={cast[k]} action={ACTIONS[i]} x={x} y={y} height={380} />
            <div style={{ position: "absolute", left: x - 200, width: 400, top: y + 4, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 30, color: palette.ink }}>
              {cast[k].role} · {ACTIONS[i]}
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
