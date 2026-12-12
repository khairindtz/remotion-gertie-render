import React from "react";
// Entry Video 144 immortal-jellyfish — HANYA komposisi ImmortalJellyfishEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { ImmortalJellyfishEasy } from "./videos/immortal-jellyfish-easy/ImmortalJellyfishEasy";
import { FPS, TOTAL } from "./videos/immortal-jellyfish-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="ImmortalJellyfishEasy" component={ImmortalJellyfishEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
