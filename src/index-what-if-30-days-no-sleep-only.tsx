// Entry KHUSUS Video 109 What If You Didn't Sleep for 30 Days? — 1080p
// HANYA komposisi WhatIf30DaysNoSleepEasy (1080x1920, 30fps, 2136 frame = 71,21 dtk).
// Dipakai oleh workflow GitHub what-if-30-days-no-sleep-easy.yml — BUKAN
// src/index.ts/Root.tsx (Root.tsx mengimpor folder yang belum tentu ada di repo).
// ThreeCanvas mengikuti komposisi via useVideoConfig (pola Video 97) —
// 1080x1920 lewat entry ini.
// JANGAN hapus file ini selama workflow what-if-30-days-no-sleep-easy masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { WhatIf30DaysNoSleepEasy } from "./videos/what-if-30-days-no-sleep-easy/WhatIf30DaysNoSleepEasy";
import { FPS as WIFPS, TOTAL as WIFTOTAL } from "./videos/what-if-30-days-no-sleep-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WhatIf30DaysNoSleepEasy"
        component={WhatIf30DaysNoSleepEasy}
        durationInFrames={WIFTOTAL}
        fps={WIFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
