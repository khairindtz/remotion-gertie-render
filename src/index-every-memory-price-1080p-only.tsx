// Entry KHUSUS Video 105 Every Memory Has a Price — 1080p UPGRADE
// HANYA komposisi EveryMemoryPriceEasy (1080x1920, 30fps, 2070 frame = 69,01 dtk).
// Dipakai oleh workflow GitHub every-memory-price-1080p-only.yml — BUKAN
// src/index.ts/Root.tsx (Root.tsx mengimpor folder yang belum tentu ada di repo).
// UPGRADE 1080p (Kondo 8 Des 2026: semua video harus 1080p; CRF 17).
// ThreeCanvas mengikuti komposisi via useVideoConfig (pola Video 97) —
// 1080x1920 lewat entry ini.
// JANGAN hapus file ini selama workflow every-memory-price-1080p-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { EveryMemoryPriceEasy } from "./videos/every-memory-price-easy/EveryMemoryPriceEasy";
import { FPS as EMPFPS, TOTAL as EMPTOTAL } from "./videos/every-memory-price-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EveryMemoryPriceEasy"
        component={EveryMemoryPriceEasy}
        durationInFrames={EMPTOTAL}
        fps={EMPFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
