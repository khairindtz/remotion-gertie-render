// Video 142 wood frog — WoodFrogEasy 1080x1920 30fps. Dissolve 10f, CTA suara saja.
// Dissolve 10 frame (0,33 dtk) di tiap batas shot; CTA suara saja, tanpa kartu UI.
import React, { useMemo } from "react";
import type { PerspectiveCamera } from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, N8AO, DepthOfField, Bloom } from "@react-three/postprocessing";
import { ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World } from "./world";
import { InkPass, noInkFallback } from "./ink";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./grade";
import { TOTAL, SHOTS, shotAt, camAt, lightAt, fadeAt } from "./story";

export const WOOD_FROG_EASY_FRAMES = TOTAL;

const Inner: React.FC<{ id: number; frozenCamAt?: number }> = ({ id, frozenCamAt }) => {
  const f = useCurrentFrame();
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new World(), []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as PerspectiveCamera),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC }),
    grade: new GradeEffect(GRADES.calm, GRADE_STRENGTH.calm),
  }), [camera, scene]);
  const post = useMemo(() => {
    const s = SHOTS[id - 1];
    const mid = camAt(Math.floor((s.a + s.b) / 2));
    const fd = Math.hypot(mid.pos[0] - mid.look[0], mid.pos[1] - mid.look[1], mid.pos[2] - mid.look[2]);
    return (
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null} />
      <N8AO quality="performance" intensity={1} aoRadius={2} distanceFalloff={1} />
      <DepthOfField worldFocusDistance={fd} worldFocusRange={3} focalLength={0.05} bokehScale={1.2} />
      <Bloom mipmapBlur intensity={0.3} luminanceThreshold={1.0} luminanceSmoothing={0.1} />
      <primitive object={fx.tone} dispose={null} />
      <primitive object={fx.grade} dispose={null} />
    </EffectComposer>
    );
  }, [fx, id]);
  const cam = camera as PerspectiveCamera;
  world.update(id, f, cam, scene, frozenCamAt);
  world.applySkyEnvironment(gl, scene, lightAt(f));
  noInkFallback(world.root);
  gradeFor(fx.grade, lightAt(f));
  // Grade matching batas shot 3->4 (lompatan luminance +40,6 > gerbang 40):
  // cutaway sel gelap diangkat, hutan salju terang diturunkan eksposurnya.
  fx.grade.lift = id === 3 ? 0.035 : id === 4 ? -0.045 : 0;
  return (
    <>
      <primitive object={world.root} dispose={null} />
      {post}
    </>
  );
};

const ShotView: React.FC<{ id: number; alpha: number; frozenCamAt?: number }> = ({ id, alpha, frozenCamAt }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} frozenCamAt={frozenCamAt} />
    </ThreeCanvas>
  </AbsoluteFill>
);

const XFADE_FRAMES = 10; // dissolve 0,33 dtk (Ricks 0,2-0,5)
// Batas shot 3 (cutaway sel gelap, lum ~118) -> shot 4 (hutan salju terang,
// lum ~158) melompat +40,6 antar-detik (>40 gerbang kecerahan rata). Perbaikan
// di akar transisi: dissolve lambat reveal 16 frame khusus batas ini (skill:
// dissolve lambat keluar reveal ~16f), shot lain tetap 10f.
const XFADE_BY_SHOT: Record<number, number> = { 4: 16 };

export const WoodFrogEasy: React.FC = () => {
  const f = useCurrentFrame();
  const fade = fadeAt(f);
  const id = shotAt(f);
  const s = SHOTS[id - 1];
  const xfade = XFADE_BY_SHOT[id] ?? XFADE_FRAMES;
  const inDissolve = id > 1 && f - s.a < xfade;
  const dissolveIn = inDissolve ? (f - s.a + 1) / xfade : 1;
  return (
    <AbsoluteFill style={{ background: "#dfeaf2" }}>
      {inDissolve && (
        // Crossfade sejati: layer lama tetap alpha 1, layer baru fade di
        // atasnya. Alpha dua-duanya <1 membuat latar #dfeaf2 terang bocor
        // dan mid-dissolve justru lebih terang (flash) dari kedua shot.
        <ShotView id={id - 1} alpha={1} frozenCamAt={SHOTS[id - 2].b} />
      )}
      <ShotView id={id} alpha={dissolveIn} />
      {fade > 0 && <AbsoluteFill style={{ background: "#000000", opacity: fade }} />}
    </AbsoluteFill>
  );
};
