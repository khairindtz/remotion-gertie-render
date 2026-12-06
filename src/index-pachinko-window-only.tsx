// Entry KHUSUS Video 93 "The Window That Breaks Japan's Gambling Law" — HANYA komposisi PachinkoWindowEasy
// (720x1280, 30fps, 2151 frame = 71,70 dtk FINAL dari words.json). Dipakai oleh workflow GitHub
// pachinko-window-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// pachinko-window-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { PachinkoWindowEasy } from "./videos/pachinko-window-easy/PachinkoWindowEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/pachinko-window-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PachinkoWindowEasy"
        component={PachinkoWindowEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
