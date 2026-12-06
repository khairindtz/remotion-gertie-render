// Entry KHUSUS Video 91 The Scientist's Insane Time Test — HANYA komposisi ScientistTimeTestEasy
// (720x1280, 30fps, 2091 frame = 69,70 dtk). Dipakai oleh workflow GitHub
// scientist-time-test-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// scientist-time-test-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { ScientistTimeTestEasy } from "./videos/scientist-time-test-easy/ScientistTimeTestEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/scientist-time-test-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ScientistTimeTestEasy"
        component={ScientistTimeTestEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
