import React from "react";
// Entry Video 160 alkemade-fall — HANYA komposisi AlkemadeFallEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { AlkemadeFallEasy } from "./videos/alkemade-fall-easy/AlkemadeFallEasy";
import { FPS, TOTAL } from "./videos/alkemade-fall-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="AlkemadeFallEasy" component={AlkemadeFallEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
