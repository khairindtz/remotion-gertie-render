// GabunganTestEasy — SATU shot test (720x1280, 30 fps, 90 frame = 3,00 dtk):
// bus kuning melaju pelan, sopir + 3 penumpang kelihatan lewat jendela.
// TEMPLATE UPGRADE (standar wajib — pola terverifikasi Video 75 / demo-10s):
// ACES tone mapping + MSAA 4 + GTAO (N8AO) + shadow map 4096 + PMREM env
// dari langit. Post chain: InkPass -> GTAO -> DOF -> Bloom (thr 1,0) -> ACES
// -> grade. Tanpa audio, tanpa end card, tanpa subtitle — ini frame test.
import React, { useMemo } from "react";
import type { PerspectiveCamera } from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, N8AO, DepthOfField, Bloom } from "@react-three/postprocessing";
import { ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World } from "./world";
import { InkPass, noInkFallback } from "./assets/textures/ink";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./assets/textures/grade";
import { TOTAL, camAt } from "./story";

export const GABUNGAN_TEST_EASY_FRAMES = TOTAL;

const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new World(), []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as PerspectiveCamera),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [camera, scene]);
  const post = useMemo(() => {
    // DOF focus: jarak kamera->look di tengah shot (tetap — DepthOfField
    // dibuat ulang bila worldFocusDistance berubah tiap frame).
    const mid = camAt(Math.floor(TOTAL / 2));
    const fd = Math.hypot(mid.pos[0] - mid.look[0], mid.pos[1] - mid.look[1], mid.pos[2] - mid.look[2]);
    return (
      <EffectComposer multisampling={4}>
        <primitive object={fx.ink} dispose={null} />
        <N8AO quality="performance" intensity={1} aoRadius={2} distanceFalloff={1} />
        <DepthOfField worldFocusDistance={fd} worldFocusRange={6} focalLength={0.05} bokehScale={1.5} />
        <Bloom mipmapBlur intensity={0.15} luminanceThreshold={1.0} luminanceSmoothing={0.1} />
        <primitive object={fx.tone} dispose={null} />
        <primitive object={fx.grade} dispose={null} />
      </EffectComposer>
    );
  }, [fx]);
  const cam = camera as PerspectiveCamera;
  world.update(f, cam, scene);
  world.applySkyEnvironment(gl, scene, "day");
  noInkFallback(world.root);
  gradeFor(fx.grade, "day");
  return (
    <>
      <primitive object={world.root} dispose={null} />
      {post}
    </>
  );
};

export const GabunganTestEasy: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#cfe3f2" }}>
      <AbsoluteFill>
        <ThreeCanvas width={720} height={1280} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
          camera={{ fov: 40, near: 0.2, far: 1500 }}>
          <Inner />
        </ThreeCanvas>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
