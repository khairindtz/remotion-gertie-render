// Entry KHUSUS Video 131 Olympic Marathon 1904 — HANYA OlympicMarathon1904Easy
// (1080x1920, 30fps). Workflow olympic-marathon-1904-easy.yml. JANGAN push Root.tsx.
import { registerRoot, Composition } from "remotion";
import { OlympicMarathon1904Easy } from "./videos/olympic-marathon-1904-easy/OlympicMarathon1904Easy";
import { FPS, TOTAL } from "./videos/olympic-marathon-1904-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="OlympicMarathon1904Easy" component={OlympicMarathon1904Easy}
    durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
