// Entry KHUSUS Video 101 What the Grave Bell Really Meant — HANYA komposisi GraveBellEasy
// (720x1280, 30fps, 2069 frame = 68,96 dtk). Dipakai oleh workflow GitHub
// grave-bell-easy.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// grave-bell-easy masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { GraveBellEasy } from "./videos/grave-bell-easy/GraveBellEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/grave-bell-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GraveBellEasy"
        component={GraveBellEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
