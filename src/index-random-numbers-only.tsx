// Entry KHUSUS Video 90 Why Humans Can't Pick Random Numbers — HANYA komposisi RandomNumbersEasy
// (720x1280, 30fps, 2054 frame = 68,47 dtk). Dipakai oleh workflow GitHub
// random-numbers-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// random-numbers-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { RandomNumbersEasy } from "./videos/random-numbers-easy/RandomNumbersEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/random-numbers-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RandomNumbersEasy"
        component={RandomNumbersEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
