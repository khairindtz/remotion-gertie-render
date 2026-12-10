// Entry KHUSUS Video 111 "This Shape Saved Roller Coasters" — 1080p ONLY
// HANYA komposisi RollerCoasterLoopEasy (1080x1920, 30fps, 2076 frame = 69,19 dtk).
// Dipakai oleh workflow GitHub roller-coaster-loop-1080p-only.yml — BUKAN
// src/index.ts/Root.tsx (Root.tsx mengimpor folder yang belum tentu ada di repo).
// UPGRADE 1080p (Kondo 8 Des 2026: semua video harus 1080p; CRF 17).
// ThreeCanvas mengikuti komposisi via useVideoConfig (pola Video 97) —
// 1080x1920 lewat entry ini.
// JANGAN hapus file ini selama workflow roller-coaster-loop-1080p-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { RollerCoasterLoopEasy } from "./videos/roller-coaster-loop-easy/RollerCoasterLoopEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/roller-coaster-loop-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RollerCoasterLoopEasy"
        component={RollerCoasterLoopEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
