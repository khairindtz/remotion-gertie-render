import React from "react";
// Entry Video 136 mantis-shrimp — HANYA komposisi MantisShrimpEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { MantisShrimpEasy } from "./videos/mantis-shrimp-easy/MantisShrimpEasy";
import { FPS, TOTAL } from "./videos/mantis-shrimp-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="MantisShrimpEasy" component={MantisShrimpEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
