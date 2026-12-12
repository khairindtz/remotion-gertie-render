import React from "react";
// Entry Video 154 tu-youyou — HANYA komposisi TuYouyouEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { TuYouyouEasy } from "./videos/tu-youyou-easy/TuYouyouEasy";
import { FPS, TOTAL } from "./videos/tu-youyou-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="TuYouyouEasy" component={TuYouyouEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
