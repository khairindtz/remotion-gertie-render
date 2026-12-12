import React from "react";
// Entry Video 158 mimic-octopus — HANYA komposisi MimicOctopusEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { MimicOctopusEasy } from "./videos/mimic-octopus-easy/MimicOctopusEasy";
import { FPS, TOTAL } from "./videos/mimic-octopus-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="MimicOctopusEasy" component={MimicOctopusEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
