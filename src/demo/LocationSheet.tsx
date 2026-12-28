import React from "react";
import { AbsoluteFill } from "remotion";
import { SoftBackground } from "../kit/Background";
import { LOCATION_KINDS, Location } from "../kit/locations/Locations";
import { fontFamily, palette } from "../kit/theme";

const S = 0.36;

/** 2x5 grid of all ten locations. */
export const LocationSheet: React.FC = () => (
  <AbsoluteFill>
    <SoftBackground />
    {LOCATION_KINDS.map((k, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      return (
        <div key={k} style={{ position: "absolute", left: col * 540, top: row * 384, width: 540, height: 384, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${(540 - 1080 * S) / 2}px, ${-430 * S}px) scale(${S})`, transformOrigin: "0 0" }}>
            <Location kind={k} />
          </div>
          <div style={{ position: "absolute", bottom: 6, width: "100%", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 28, color: palette.ink }}>{k}</div>
        </div>
      );
    })}
  </AbsoluteFill>
);
