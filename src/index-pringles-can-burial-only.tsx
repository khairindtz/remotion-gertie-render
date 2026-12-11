// Entry KHUSUS Video 133 Pringles Can Burial — HANYA PringlesCanBurialEasy
// (1080x1920, 30fps, 1721 frame). Workflow pringles-can-burial-easy.yml.
import React from "react";
import { registerRoot, Composition } from "remotion";
import { PringlesCanBurialEasy } from "./videos/pringles-can-burial-easy/PringlesCanBurialEasy";
import { FPS, TOTAL } from "./videos/pringles-can-burial-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="PringlesCanBurialEasy" component={PringlesCanBurialEasy}
    durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
