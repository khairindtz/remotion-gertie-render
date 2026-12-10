// Entry KHUSUS Dashcam Road — HANYA komposisi DashcamRoadEasy
// (1080x1920, 30fps, 2011 frame = 67,041 dtk). Dipakai oleh workflow GitHub
// dashcam-road-easy.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// dashcam-road-easy masih dipakai.
// VIDEO 112 — "WHY EVERY DRIVER IN RUSSIA FILMS THE ROAD" (Seri: Fakta Unik).
// Build ke STOK — JANGAN upload, JANGAN WA.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { DashcamRoadEasy } from "./videos/dashcam-road/DashcamRoadEasy";
import { FPS as DRFPS, TOTAL as DRTOTAL } from "./videos/dashcam-road/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DashcamRoadEasy"
        component={DashcamRoadEasy}
        durationInFrames={DRTOTAL}
        fps={DRFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
