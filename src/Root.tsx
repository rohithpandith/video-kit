import React from "react";
import { Composition } from "remotion";
import { CastSheet } from "./demo/CastSheet";
import { LocationSheet } from "./demo/LocationSheet";
import { BUSINESS_TEST_FRAMES, BusinessTest } from "./demo/BusinessTest";
import { FPS, H, W } from "./kit/theme";

export const Root: React.FC = () => (
  <>
    <Composition id="CastSheet" component={CastSheet} durationInFrames={60} fps={FPS} width={W} height={H} />
    <Composition id="LocationSheet" component={LocationSheet} durationInFrames={60} fps={FPS} width={W} height={H} />
    <Composition id="BusinessTest" component={BusinessTest} durationInFrames={BUSINESS_TEST_FRAMES} fps={FPS} width={W} height={H} />
  </>
);
