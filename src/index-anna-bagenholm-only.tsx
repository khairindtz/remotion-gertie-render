import React from "react";
// Entry Video 146 anna-bagenholm — HANYA komposisi AnnaBagenholmEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { AnnaBagenholmEasy } from "./videos/anna-bagenholm-easy/AnnaBagenholmEasy";
import { FPS, TOTAL } from "./videos/anna-bagenholm-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="AnnaBagenholmEasy" component={AnnaBagenholmEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
