// Entry KHUSUS Headless Chicken — HANYA komposisi HeadlessChickenEasy
// (1080x1920, 30fps, 1930 frame = 64,33 dtk). Dipakai oleh workflow GitHub
// headless-chicken-easy.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// headless-chicken-easy masih dipakai.
// VIDEO 121 — "THE CHICKEN THAT LIVED 18 MONTHS WITHOUT A HEAD" (Seri: Fakta Unik).
// Build ke STOK — JANGAN upload, JANGAN WA.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { HeadlessChickenEasy } from "./videos/headless-chicken-easy/HeadlessChickenEasy";
import { FPS as HCFPS, TOTAL as HCTOTAL } from "./videos/headless-chicken-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HeadlessChickenEasy"
        component={HeadlessChickenEasy}
        durationInFrames={HCTOTAL}
        fps={HCFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
