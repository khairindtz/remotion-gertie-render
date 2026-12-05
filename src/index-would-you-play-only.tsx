// Entry KHUSUS Video 83 Would You Play? — HANYA komposisi WouldYouPlayEasy
// (720x1280, 30fps, 1890 frame = 63,00 dtk). Dipakai oleh workflow GitHub
// would-you-play-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// would-you-play-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { WouldYouPlayEasy } from "./videos/would-you-play-easy/WouldYouPlayEasy";
import { FPS as WYPFPS, TOTAL as WYPTOTAL } from "./videos/would-you-play-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WouldYouPlayEasy"
        component={WouldYouPlayEasy}
        durationInFrames={WYPTOTAL}
        fps={WYPFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
