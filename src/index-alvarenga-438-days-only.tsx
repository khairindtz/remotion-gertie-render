// Entry KHUSUS Video 85 Alvarenga 438 Days — HANYA komposisi AlvarengaEasy
// (720x1280, 30fps, 2100 frame = 70,00 dtk). Dipakai oleh workflow GitHub
// alvarenga-438-days-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// alvarenga-438-days-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { AlvarengaEasy } from "./videos/alvarenga-438-days-easy/AlvarengaEasy";
import { FPS as ALVFPS, TOTAL as ALVTOTAL } from "./videos/alvarenga-438-days-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AlvarengaEasy"
        component={AlvarengaEasy}
        durationInFrames={ALVTOTAL}
        fps={ALVFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
