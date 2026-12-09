// Entry KHUSUS Video 114 "How Mine Salting Worked" — 1080p ONLY
// HANYA komposisi MineSaltingEasy (1080x1920, 30fps, 2100 frame = 70,00 dtk).
// Dipakai oleh workflow GitHub mine-salting-1080p-only.yml — BUKAN
// src/index.ts/Root.tsx (Root.tsx mengimpor folder yang belum tentu ada di repo).
// UPGRADE 1080p (Kondo 8 Des 2026: semua video harus 1080p; CRF 17).
// ThreeCanvas mengikuti komposisi via useVideoConfig (pola Video 97) —
// 1080x1920 lewat entry ini.
// JANGAN hapus file ini selama workflow mine-salting-1080p-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { MineSaltingEasy } from "./videos/mine-salting-easy/MineSaltingEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/mine-salting-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MineSaltingEasy"
        component={MineSaltingEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
