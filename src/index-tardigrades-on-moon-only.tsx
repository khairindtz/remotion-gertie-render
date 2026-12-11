import React from "react";
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { TardigradesOnMoonEasy } from "./videos/tardigrades-on-moon-easy/TardigradesOnMoonEasy";
import { FPS, TOTAL } from "./videos/tardigrades-on-moon-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="TardigradesOnMoonEasy" component={TardigradesOnMoonEasy}
    durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
