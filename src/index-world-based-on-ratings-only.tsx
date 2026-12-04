// Entry khusus untuk render Video 78 (World Based On Ratings) di GitHub Actions.
// Registers ONLY WorldBasedOnRatingsEasy so the bundle stays small and does not
// depend on Root.tsx (yang mengimpor puluhan komposisi lain — keputusan induk
// 4 Des 2026, sama seperti burglar-only / chainsaw-pants-only / prisoner-bank-only).
// Dipakai oleh workflow .github/workflows/world-based-on-ratings-only.yml.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { WorldBasedOnRatingsEasy } from "./videos/world-based-on-ratings-easy/WorldBasedOnRatingsEasy";
import { FPS as WBRFPS, TOTAL as WBRTOTAL } from "./videos/world-based-on-ratings-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WorldBasedOnRatingsEasy"
        component={WorldBasedOnRatingsEasy}
        durationInFrames={WBRTOTAL}
        fps={WBRFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
