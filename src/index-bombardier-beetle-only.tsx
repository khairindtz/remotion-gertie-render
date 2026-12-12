import React from "react";
// Entry Video 141 bombardier-beetle — HANYA komposisi BombardierBeetleEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { BombardierBeetleEasy } from "./videos/bombardier-beetle-easy/BombardierBeetleEasy";
import { FPS, TOTAL } from "./videos/bombardier-beetle-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="BombardierBeetleEasy" component={BombardierBeetleEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
