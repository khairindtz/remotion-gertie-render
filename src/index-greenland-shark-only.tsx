import React from "react";
// Entry Video 152 greenland-shark — HANYA komposisi GreenlandSharkEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { GreenlandSharkEasy } from "./videos/greenland-shark-easy/GreenlandSharkEasy";
import { FPS, TOTAL } from "./videos/greenland-shark-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="GreenlandSharkEasy" component={GreenlandSharkEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
