// Entry KHUSUS Video 97 Levels of Pirate Cannonballs — HANYA komposisi PirateCannonballsEasy
// (720x1280, 30fps, 2010 frame = 67,01 dtk). Dipakai oleh workflow GitHub
// pirate-cannonballs-easy.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// pirate-cannonballs-easy masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { PirateCannonballsEasy } from "./videos/pirate-cannonballs-easy/PirateCannonballsEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/pirate-cannonballs-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PirateCannonballsEasy"
        component={PirateCannonballsEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
