// Entry KHUSUS Teleportation Invented — HANYA komposisi TeleportationInventedEasy
// (1080x1920, 30fps, 2000 frame = 66,66 dtk). Dipakai oleh workflow GitHub
// teleportation-invented-easy.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// teleportation-invented-easy masih dipakai.
// VIDEO 118 — "WHAT IF HUMANS INVENTED TELEPORTATION?" (Seri: Fakta Unik).
// Build ke STOK — JANGAN upload, JANGAN WA.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { TeleportationInventedEasy } from "./videos/teleportation-invented-easy/TeleportationInventedEasy";
import { FPS as TIFPS, TOTAL as TITOTAL } from "./videos/teleportation-invented-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TeleportationInventedEasy"
        component={TeleportationInventedEasy}
        durationInFrames={TITOTAL}
        fps={TIFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
