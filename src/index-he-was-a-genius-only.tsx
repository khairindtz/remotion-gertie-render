// Entry KHUSUS He Was A Genius (Video 76, Global, Ricks Clips #2, 5 Des 2026) —
// dipakai untuk stills QA DAN render produksi GitHub Actions (workflow
// he-was-a-genius-only.yml). Registers ONLY HeWasAGeniusEasy so the bundle
// stays small and does not depend on Root.tsx (keputusan induk 4 Des 2026,
// pola burglar-only / chainsaw-pants-only / prisoner-bank-only /
// self-healing-concrete-only). JANGAN edit Root.tsx untuk video ini.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { HeWasAGeniusEasy } from "./videos/he-was-a-genius-easy/HeWasAGeniusEasy";
import { FPS as HWAGFPS, TOTAL as HWAGTOTAL } from "./videos/he-was-a-genius-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HeWasAGeniusEasy"
        component={HeWasAGeniusEasy}
        durationInFrames={HWAGTOTAL}
        fps={HWAGFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
