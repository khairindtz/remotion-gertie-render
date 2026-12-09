// "What If You Didn't Sleep for 30 Days?" —
// EASY-RENDER version (WhatIf30DaysNoSleepEasy, 1080x1920, 30 fps, 2136 frames).
// Simplified from Apollo13Short: no Kenney kit loading.
// FILM LOOK (Kondo 5 Des 2026): subtle DepthOfField (subject sharp, background
// soft — focus = the camera look point, worldFocusRange 3 m) + Bloom
// (threshold 1.0 — only the sun/lamps/fire glow; strength per light: day 0.15,
// golden 0.2, night 0.5, silver 0.35 — Kondo 5 Des 2026 ~03:57 WIB "LEBIH
// TERANG DAN BAGUS"). Chain: InkPass -> GTAO -> DOF -> Bloom -> ACES -> grade.
// TEMPLATE UPGRADE (5 Des 2026, standar wajib — pola terverifikasi Video 75):
// ACES tone mapping + MSAA 4 + GTAO (N8AO) + shadow map 4096 + PMREM environment
// from the sky. Post chain: InkPass (world ink lines, own pass) -> [GTAO -> ACES
// tone mapping + colour grade], MSAA 4.
// One three.js world (world.ts) posed per frame from the story timeline (story.ts).
// Place changes crossfade by stacking a second canvas for the fade frames; NO
// WHITE FLASH in this video (flashAt is always 0 — the glowing dates are GOLD
// Fx, never a white overlay).
// NO VISUAL END CARD (Kondo 6 Des 2026 ~03:59 WIB): no Subscribe button, no
// Like/Share icons, no bell, no CTA text on screen — the subscribe+like+share
// call is VOICE ONLY, the last line of the script over the closing scene (S19),
// then a plain fade out.
import React, { useEffect, useMemo, useState } from "react";
import type { PerspectiveCamera } from "three";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, N8AO, DepthOfField, Bloom } from "@react-three/postprocessing";
import { ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World } from "./world";
import { InkPass, noInkFallback } from "./ink";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./grade";
import { TOTAL, FLASHES, flashAt, SHOTS, layersAt, camAt, lightAt, fadeAt } from "./story";

export const WHAT_IF_30_DAYS_NO_SLEEP_EASY_FRAMES = TOTAL;

const BG_NAMES = ["bedroom", "desk", "kitchen", "car", "laundry"] as const;

const Inner: React.FC<{ id: number; backgrounds: Record<string, THREE.Texture> }> = ({ id, backgrounds }) => {
  const f = useCurrentFrame();
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => new World(), []);
  // HYBRID v2: the AI backgrounds are loaded once by the top-level
  // component (delayRender) and handed in here — Inner only mounts
  // once they exist, so the backdrop is never rendered texture-less.
  world.setBackgrounds(backgrounds);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as PerspectiveCamera),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [camera, scene]);
  const post = useMemo(() => {
    // DOF focus: FIXED per shot (mid-shot camera->look distance). The
    // DepthOfField effect is RECREATED when worldFocusDistance changes, so a
    // per-frame value would rebuild it every frame. The creep inside a shot
    // moves the distance by ~1-3 m, inside worldFocusRange 3.
    const s = SHOTS[id - 1];
    const mid = camAt(id, Math.floor((s.a + s.b) / 2));
    const fd = Math.hypot(mid.pos[0] - mid.look[0], mid.pos[1] - mid.look[1], mid.pos[2] - mid.look[2]);
    // BLOOM per light (Kondo 5 Des 2026 ~03:57 WIB): threshold 1.0 so only
    // HDR-bright sources glow (sun disc 6.0/4.4/2.4, ember, torch flames);
    // strength day 0.15 / golden 0.2 / night 0.5 / silver 0.35. Light is
    // constant inside a shot (lightAt changes only on cuts), so the mid-frame
    // light is the shot's light; the memo is keyed on [fx, id].
    const bloomLight = lightAt(Math.floor((s.a + s.b) / 2));
    const bloomI = { day: 0.15, golden: 0.2, night: 0.35, silver: 0.35 }[bloomLight];
    // HYBRID v2: worldFocusRange 40 — the AI backdrop sits at D = 10 m
    // and must stay SHARP (a 3 m range would blur it into mush).
    return (
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null} />
      <N8AO quality="performance" intensity={1} aoRadius={2} distanceFalloff={1} />
      <DepthOfField worldFocusDistance={fd} worldFocusRange={40} focalLength={0.05} bokehScale={1.5} />
      <Bloom mipmapBlur intensity={bloomI} luminanceThreshold={1.0} luminanceSmoothing={0.1} />
      <primitive object={fx.tone} dispose={null} />
      <primitive object={fx.grade} dispose={null} />
    </EffectComposer>
    );
  }, [fx, id]);
  const cam = camera as PerspectiveCamera;
  world.update(id, f, cam, scene);
  world.applySkyEnvironment(gl, scene, lightAt(f)); // per-frame light (day/night/golden); cached by key, regenerates only on change
  noInkFallback(world.root);
  gradeFor(fx.grade, lightAt(f));
  return (
    <>
      <primitive object={world.root} dispose={null} />
      {post}
    </>
  );
};

// UPGRADE 1080p (Kondo 8 Des 2026): ukuran canvas mengikuti komposisi
// (useVideoConfig — pola terverifikasi Video 97) — 720x1280 lewat entry 720p
// lama, 1080x1920 lewat entry 1080p-only. JANGAN hardcode lagi: hardcode 720
// akan merusak render 1080p, hardcode 1080 akan merusak entry 720p.
const ShotView: React.FC<{ id: number; alpha: number; backgrounds: Record<string, THREE.Texture> }> = ({ id, alpha, backgrounds }) => {
  const { width, height } = useVideoConfig();
  return (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} backgrounds={backgrounds} />
    </ThreeCanvas>
  </AbsoluteFill>
  );
};

export const WhatIf30DaysNoSleepEasy: React.FC = () => {
  const f = useCurrentFrame();
  const flash = flashAt(f);
  const fade = fadeAt(f);
  void FLASHES; // flash start frames live in story.ts (FLASHES) — flashAt(f) reads them; always 0 here (gold glints only, no white flash)
  // HYBRID v2: load the 5 AI backgrounds once (delayRender so no frame
  // renders before they are ready). The ShotViews only mount once the
  // textures exist — otherwise the first captured frame would show the
  // bare sky (the backdrop stays hidden while backgrounds is null).
  const [bgHandle] = useState(() => delayRender("what-if-109-backgrounds"));
  const [backgrounds, setBackgrounds] = useState<Record<string, THREE.Texture> | null>(null);
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    Promise.all(BG_NAMES.map(async (n) => {
      const t = await loader.loadAsync(staticFile(`backgrounds/${n}-night.webp`));
      t.colorSpace = THREE.SRGBColorSpace;
      return [n, t] as const;
    })).then((entries) => {
      setBackgrounds(Object.fromEntries(entries));
      continueRender(bgHandle);
    });
  }, [bgHandle]);
  if (!backgrounds) return <AbsoluteFill style={{ background: "#cfe3f2" }} />;
  return (
    <AbsoluteFill style={{ background: "#cfe3f2" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} alpha={l.alpha} backgrounds={backgrounds} />)}
      {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
      {fade > 0 && <AbsoluteFill style={{ background: "#000000", opacity: fade }} />}
    </AbsoluteFill>
  );
};
