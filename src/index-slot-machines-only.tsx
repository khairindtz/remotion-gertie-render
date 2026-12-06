// Entry KHUSUS Video 92 The Science Behind Slot Machines — HANYA komposisi SlotMachinesEasy
// (720x1280, 30fps, 2147 frame = 71,58 dtk). Dipakai oleh workflow GitHub
// slot-machines-only.yml — BUKAN src/index.ts/Root.tsx (Root.tsx mengimpor
// folder yang belum tentu ada di repo). JANGAN hapus file ini selama workflow
// slot-machines-only masih dipakai.
import { registerRoot } from "remotion";
import { Composition } from "remotion";
import { SlotMachinesEasy } from "./videos/slot-machines-easy/SlotMachinesEasy";
import { FPS as TTHFPS, TOTAL as TTHTOTAL } from "./videos/slot-machines-easy/story";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SlotMachinesEasy"
        component={SlotMachinesEasy}
        durationInFrames={TTHTOTAL}
        fps={TTHFPS}
        width={720}
        height={1280}
      />
    </>
  );
};

registerRoot(RemotionRoot);
