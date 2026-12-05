// Entry KHUSUS Video 87 Would You Upload Your Brain? — HANYA komposisi UploadYourBrainEasy
// (720x1280, 30fps, 1890 frame = 63,00 dtk). Dipakai oleh workflow GitHub
// upload-your-brain-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// upload-your-brain-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { UploadYourBrainEasy } from "./videos/upload-your-brain-easy/UploadYourBrainEasy";
import { FPS as UYBFPS, TOTAL as UYBTOTAL } from "./videos/upload-your-brain-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="UploadYourBrainEasy"
        component={UploadYourBrainEasy}
        durationInFrames={UYBTOTAL}
        fps={UYBFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
