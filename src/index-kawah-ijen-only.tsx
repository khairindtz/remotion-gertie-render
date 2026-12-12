import React from "react";
// Entry Video 150 kawah-ijen — HANYA komposisi KawahIjenEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { KawahIjenEasy } from "./videos/kawah-ijen-easy/KawahIjenEasy";
import { FPS, TOTAL } from "./videos/kawah-ijen-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="KawahIjenEasy" component={KawahIjenEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
