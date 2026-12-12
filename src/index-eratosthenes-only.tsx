import React from "react";
// Entry Video 153 eratosthenes — HANYA komposisi EratosthenesEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { EratosthenesEasy } from "./videos/eratosthenes-easy/EratosthenesEasy";
import { FPS, TOTAL } from "./videos/eratosthenes-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="EratosthenesEasy" component={EratosthenesEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
