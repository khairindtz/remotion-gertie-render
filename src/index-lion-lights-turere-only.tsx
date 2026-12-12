import React from "react";
// Entry Video 137 lion-lights-turere — HANYA komposisi LionLightsTurereEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { LionLightsTurereEasy } from "./videos/lion-lights-turere-easy/LionLightsTurereEasy";
import { FPS, TOTAL } from "./videos/lion-lights-turere-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="LionLightsTurereEasy" component={LionLightsTurereEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
