import React from "react";
// Entry Video 139 abebe-bikila — HANYA komposisi AbebeBikilaEasy (1080x1920, 30fps).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { AbebeBikilaEasy } from "./videos/abebe-bikila-easy/AbebeBikilaEasy";
import { FPS, TOTAL } from "./videos/abebe-bikila-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="AbebeBikilaEasy" component={AbebeBikilaEasy} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
