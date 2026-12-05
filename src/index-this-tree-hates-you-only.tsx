// Entry KHUSUS Video 88 This Tree Hates You — HANYA komposisi ThisTreeHatesYouEasy
// (720x1280, 30fps, 1871 frame = 62,37 dtk). Dipakai oleh workflow GitHub
// this-tree-hates-you-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// this-tree-hates-you-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { ThisTreeHatesYouEasy } from "./videos/this-tree-hates-you-easy/ThisTreeHatesYouEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/this-tree-hates-you-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ThisTreeHatesYouEasy"
        component={ThisTreeHatesYouEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
