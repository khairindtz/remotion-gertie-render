// Entry KHUSUS Samurai Flying Thunder — HANYA komposisi SamuraiFlyingThunderEasy
// (1080x1920, 30fps, 2042 frame = 68,06 dtk). Dipakai oleh workflow GitHub
// samurai-flying-thunder-easy.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// samurai-flying-thunder-easy masih dipakai.
// VIDEO 116 — "WHY SAMURAI FEARED THE FLYING THUNDER" (Ricks Clips #148).
// Build ke STOK — JANGAN upload, JANGAN WA.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { SamuraiFlyingThunderEasy } from "./videos/samurai-flying-thunder-easy/SamuraiFlyingThunderEasy";
import { FPS as PPFPS, TOTAL as PPTOTAL } from "./videos/samurai-flying-thunder-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SamuraiFlyingThunderEasy"
        component={SamuraiFlyingThunderEasy}
        durationInFrames={PPTOTAL}
        fps={PPFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
