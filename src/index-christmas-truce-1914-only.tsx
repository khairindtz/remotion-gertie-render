// Entry KHUSUS Video 125 Christmas Truce 1914 — HANYA ChristmasTruce1914Easy
// (1080x1920, 30fps). Workflow christmas-truce-1914-easy.yml. JANGAN push Root.tsx.
import { registerRoot, Composition } from "remotion";
import { ChristmasTruce1914Easy } from "./videos/christmas-truce-1914-easy/ChristmasTruce1914Easy";
import { FPS, TOTAL } from "./videos/christmas-truce-1914-easy/story";
export const RemotionRoot: React.FC = () => (
  <Composition id="ChristmasTruce1914Easy" component={ChristmasTruce1914Easy}
    durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
);
registerRoot(RemotionRoot);
