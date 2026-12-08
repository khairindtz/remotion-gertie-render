// Entry KHUSUS Video 107 "How a Mirror Rigged a Horse Race" — 1080p ONLY
// HANYA komposisi MirrorRiggedHorseRaceEasy (1080x1920, 30fps, 2050 frame = 68,33 dtk).
// Dipakai oleh workflow GitHub mirror-rigged-horse-race-1080p-only.yml — BUKAN
// src/index.ts/Root.tsx (Root.tsx mengimpor folder yang belum tentu ada di repo).
// UPGRADE 1080p (Kondo 8 Des 2026: semua video harus 1080p; CRF 17).
// ThreeCanvas mengikuti komposisi via useVideoConfig (pola Video 97) —
// 1080x1920 lewat entry ini.
// JANGAN hapus file ini selama workflow mirror-rigged-horse-race-1080p-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { MirrorRiggedHorseRaceEasy } from "./videos/mirror-rigged-horse-race-easy/MirrorRiggedHorseRaceEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/mirror-rigged-horse-race-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MirrorRiggedHorseRaceEasy"
        component={MirrorRiggedHorseRaceEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
