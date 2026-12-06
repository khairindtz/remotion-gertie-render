// Entry KHUSUS Video 95 An Unstoppable Spear vs an Unbreakable Shield — HANYA komposisi SpearVsShieldEasy
// (720x1280, 30fps, 1956 frame = 65,21 dtk). Dipakai oleh workflow GitHub
// spear-vs-shield-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// spear-vs-shield-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { SpearVsShieldEasy } from "./videos/spear-vs-shield-easy/SpearVsShieldEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/spear-vs-shield-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SpearVsShieldEasy"
        component={SpearVsShieldEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
