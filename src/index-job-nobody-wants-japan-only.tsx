// Entry KHUSUS Video 99 The Job Nobody Wants in Japan — HANYA komposisi JobNobodyWantsJapanEasy
// (1080x1920, 30fps, 2084 frame = 69,45 dtk). Dipakai oleh workflow GitHub
// job-nobody-wants-japan-easy.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// job-nobody-wants-japan-easy masih dipakai.
// 1080p (Kondo 8 Des ~01:19 WIB, MANDAT: semua video 1080p, TIDAK ADA LAGI 720p).
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { JobNobodyWantsJapanEasy } from "./videos/job-nobody-wants-japan-easy/JobNobodyWantsJapanEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/job-nobody-wants-japan-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="JobNobodyWantsJapanEasy"
        component={JobNobodyWantsJapanEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
