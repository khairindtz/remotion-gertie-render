// Entry KHUSUS Dog Waited Nine Years — HANYA komposisi DogWaitedNineYearsEasy
// (1080x1920, 30fps, 2005 frame = 66,84 dtk). Dipakai oleh workflow GitHub
// dog-waited-nine-years-easy.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// dog-waited-nine-years-easy masih dipakai.
// VIDEO 123 — "THE DOG WHO WAITED NINE YEARS" (Seri: Fakta Unik).
// Build ke STOK — JANGAN upload, JANGAN WA.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { DogWaitedNineYearsEasy } from "./videos/dog-waited-nine-years-easy/DogWaitedNineYearsEasy";
import { FPS as DWFPS, TOTAL as DWTOTAL } from "./videos/dog-waited-nine-years-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DogWaitedNineYearsEasy"
        component={DogWaitedNineYearsEasy}
        durationInFrames={DWTOTAL}
        fps={DWFPS}
        width={1080}
        height={1920}
      />
    </>
  );
};

registerRoot(RemotionRoot);
