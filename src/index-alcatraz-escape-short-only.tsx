// Entry KHUSUS Video 129 — HANYA AlcatrazEscapeShortEasy (1080x1920 30fps 2082 frame).
// JANGAN push Root.tsx.
import React from "react";
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { AlcatrazEscapeShortEasy } from "./videos/alcatraz-escape-short-easy/AlcatrazEscapeShortEasy";
import { FPS, TOTAL } from "./videos/alcatraz-escape-short-easy/story";
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="AlcatrazEscapeShortEasy" component={AlcatrazEscapeShortEasy}
      durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
registerRoot(RemotionRoot);
