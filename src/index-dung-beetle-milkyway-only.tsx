import React from "react";
// Entry Video 163 dung-beetle-milkyway — HANYA DungBeetleMilkywayEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { DungBeetleMilkywayEasy } from "./videos/dung-beetle-milkyway-easy/DungBeetleMilkywayEasy";
import { FPS, TOTAL } from "./videos/dung-beetle-milkyway-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="DungBeetleMilkywayEasy" component={DungBeetleMilkywayEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
