// What If You Didn't Sleep for 30 Days? — EASY-RENDER version
// (WhatIf30DaysNoSleepEasy, 1080x1920, 30 fps, 2136 frames).
// FIVE sets (y=0 floor): the BEDROOM at (0,0), the KITCHEN at (30,0), the
// STREET + CAR at (60,0), the LAUNDRY ROOM at (90,0), the BEDROOM AT DAWN
// (0,0 again — S18-S19 callback). Night light S1-S17 (the "night" preset is
// NOT a dark night: pale sky, warm lamps, readable faces), golden S18-S19
// (dawn through the east window). Warm lamps (the "fire" interface) burn
// all night and go OFF when Tommy switches the lamp off at f2070 (lampAt).
// The sleep calendar's gold glow follows calendarGlowAt (S2); the number
// boards 1-5 glow gold via numberGlowAt; the gas flame is volumetric blue
// (flameAt); the window backdrop tints golden at dawn; gulls circle over
// the car street in S11 only.
// TEMPLATE UPGRADE (5 Des 2026, standar wajib — pola terverifikasi Video 75):
// ACES tone mapping + MSAA 4 + GTAO (N8AO) + shadow map 4096 + PMREM environment
// from the sky.
// Anti-flicker: floor/wall planes sit 0.05-0.1 m above the ground plane,
// never coplanar; fog fades over 12+ f (no pop-in anywhere).
// Camera safety (Video 17 lesson): no tall prop within 5 m of any camera path.
// S15 REST: the camera is dead still f1467-1503 — the micro-vibration below is
// zeroed during those frames (true rest: no creep, no float, no drift).
import * as THREE from "three";
import { Batch, V, lam } from "./build";
import { buildWhatIf30DaysHybrid } from "./build";
import type { WhatIf30DaysSet } from "./build";
import { ctex } from "./paint";
import { LIGHTS, LOOK, LightPreset } from "./lights";
import { TONE, CHAR, twoTone, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx, stage } from "./cast";
import { FPS, SHOTS, camAt, V3, smooth, clamp01, ShotDef, lightAt,
  fogAt, rainAt, gateOpenAt, flagDropAt, flashAt,
  calendarGlowAt, brainGlowAt, reelAt, lampAt, flameAt, boilAt, steamAt,
  carXAt, wheelAt, spoonAt, shadowAt, shirtLiftAt, pileFlatAt, clockAt,
  numberGlowAt } from "./story";

const discTex = () => ctex("sunDisc", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 58, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});
const haloTex = () => ctex("sunHalo", 256, 256, (g) => {
  const im = g.createImageData(256, 256);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
    const u = Math.hypot(x - 127.5, y - 127.5) / 128;
    const a = (0.55 * Math.exp(-((u / 0.25) ** 2)) + 0.35 * Math.exp(-((u / 0.6) ** 2))) * (1 - Math.min(1, Math.max(0, (u - 0.8) / 0.2)));
    const i = (y * 256 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = 255; im.data[i + 3] = Math.round(255 * Math.min(1, a));
  }
  g.putImageData(im, 0, 0);
});

/** AI background per shot (HYBRID v2): bedroom S1-5 + S18-19, desk S6-9,
 *  kitchen S10, car S11-13, laundry S14-17. */
const BACKDROP_FOR_SHOT: Record<number, string> = {
  1: "bedroom", 2: "bedroom", 3: "bedroom", 4: "bedroom", 5: "bedroom",
  6: "desk", 7: "desk", 8: "desk", 9: "desk",
  10: "kitchen",
  11: "car", 12: "car", 13: "car",
  14: "laundry", 15: "laundry", 16: "laundry", 17: "laundry",
  18: "bedroom", 19: "bedroom",
};

/** deterministic hash in [0, 1) */
const hh = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/** all camera (pos, look) samples, every 3 f across all shots — computed once. */
const CAM_SAMPLES: { pos: V3; look: V3 }[] = (() => {
  const out: { pos: V3; look: V3 }[] = [];
  for (let id = 1; id <= SHOTS.length; id++) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f < s.b; f += 3) {
      const c = camAt(id, f);
      out.push({ pos: c.pos, look: c.look });
    }
  }
  return out;
})();
void CAM_SAMPLES;
void Batch;

type Mats = Record<string, THREE.Material>;

export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actors: Actor[] = [];
  private fxs: Fx[] = [];
  private hemi: THREE.HemisphereLight; private sun: THREE.DirectionalLight; private fill: THREE.DirectionalLight; private rim: THREE.DirectionalLight;
  private fireLight: THREE.PointLight;
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial;
  private fog = new THREE.Fog("#b8d0ec", 25, 600);
  private sunDisc: THREE.Sprite; private sunHalo: THREE.Sprite;
  private sunCache = new Map<string, THREE.Vector3>();
  private pmrem: THREE.PMREMGenerator | null = null; private envRT: THREE.WebGLRenderTarget | null = null; private envKey = "";
  private clouds: THREE.Mesh[] = [];
  private birds: { g: THREE.Group; wl: THREE.Mesh; wr: THREE.Mesh; r: number; y: number; a0: number }[] = [];
  private set: WhatIf30DaysSet;
  private shafts: THREE.Mesh[] = []; // god-ray cones (day + golden only, follow the camera look point)
  private dust: THREE.Points; private dustMat: THREE.PointsMaterial;
  private dustSeed: { x: number; y: number; z: number; ph: number; sp: number }[] = [];
  private rain: THREE.Mesh[] = [];
  private rainMat: THREE.MeshBasicMaterial;
  private dummy = new THREE.Object3D();
  // HYBRID v2 — AI background plane (camera-parented, D = 10 m behind the
  // farthest prop; scaled per frame to exactly fill the frustum). The
  // texture swaps per shot's location only (hard cuts), never mid-shot.
  private backdrop: THREE.Mesh;
  private backdropMat: THREE.MeshBasicMaterial;
  private backgrounds: Record<string, THREE.Texture> | null = null;
  private backdropDir = new THREE.Vector3();
  private frustum = new THREE.Frustum();
  private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();

  constructor() {
    const R = this.root, M: Mats = {};
    void M;
    // ---- sky + light ----
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() },
        c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
          vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el));
          c = mix(c, c2, smoothstep(e.x, e.y, el));
          c = mix(c, c3, smoothstep(e.y, e.z, el));
          c = mix(c, c4, smoothstep(e.z, e.w, el));
          gl_FragColor = vec4(c, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), this.skyMat);
    this.sky.renderOrder = -1; this.sky.frustumCulled = false; this.sky.layers.set(NOINK);
    R.add(this.sky);
    this.sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: discTex(), color: new THREE.Color(6.0, 4.4, 2.4), fog: false, depthWrite: false }));
    this.sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: new THREE.Color(1, 1, 1), fog: false, depthWrite: false, depthTest: true,
      transparent: true, blending: THREE.AdditiveBlending }));
    this.sunDisc.renderOrder = -0.5; this.sunHalo.renderOrder = 5;
    for (const m of [this.sunDisc, this.sunHalo]) { m.frustumCulled = false; m.layers.set(NOINK); R.add(m); }
    this.hemi = new THREE.HemisphereLight("#cfe6ff", "#6c5c8c", 1.1);
    this.sun = new THREE.DirectionalLight("#fff0d6", 2.6);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096); // TEMPLATE UPGRADE: 4096 shadow map
    this.fill = new THREE.DirectionalLight("#9fb8ff", 0.35);
    this.rim = new THREE.DirectionalLight("#ffb066", 0.5);
    // warm point light (carries the ceiling lamps); repositioned per set
    // in update() — bedroom (0,3,0), kitchen (30,2.8,-1), street (60,4,-6),
    // laundry (90,3,0).
    this.fireLight = new THREE.PointLight("#ff7a1a", 0, 18, 1.8);
    this.fireLight.position.set(0, 3.0, 0);
    R.add(this.hemi, this.sun, this.sun.target, this.fill, this.fill.target, this.rim, this.rim.target, this.fireLight);
    // ---- 10 big puff clouds, always visible (billboarded toward the camera) ----
    const cloudTex = (() => {
      const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128;
      const g = cv.getContext("2d")!;
      const blob = (x: number, y: number, r: number) => {
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.7, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      };
      blob(128, 78, 55); blob(78, 88, 42); blob(180, 88, 42); blob(128, 55, 38);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.35, d = 500 + (i % 3) * 120;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, opacity: 0.95, depthWrite: false, fog: false }));
      const w = 100 + (i % 4) * 20;
      m.position.set(Math.cos(a) * d, 110 + (i % 3) * 30, Math.sin(a) * d); m.scale.set(w, w / 2, 1);
      m.layers.set(NOINK);
      this.clouds.push(m); R.add(m);
    }

    // ---- HYBRID v2: AI background plane (camera-parented, fills the
    // frame exactly) — replaces all 5 3D rooms. Textures are loaded by
    // the tsx (delayRender) and handed in via setBackgrounds().
    {
      const rays = CAM_SAMPLES.map((c) => {
        const d = new THREE.Vector3(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]);
        const len = d.length() + 5;
        return { o: new THREE.Vector3(...c.pos), d: d.normalize(), len, core: true };
      });
      this.set = buildWhatIf30DaysHybrid(R, {}, rays);
    }
    // ---- HYBRID v2 backdrop plane: 1x1 unit, scaled per frame to fill
    // the frustum at D = 10 m; MeshBasicMaterial (unlit photo), NOINK
    // layer so the ink pass never outlines it, fog:false so it never
    // hazes, depthWrite true so it occludes the sky/clouds behind it.
    this.backdropMat = new THREE.MeshBasicMaterial({ fog: false, depthWrite: true });
    this.backdrop = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.backdropMat);
    this.backdrop.layers.set(NOINK);
    this.backdrop.frustumCulled = false;
    this.backdrop.visible = false;
    R.add(this.backdrop);
    // ---- rain: 60 thin streaks (unused in this video — rainAt is always 0) ----
    this.rainMat = new THREE.MeshBasicMaterial({ color: "#cfd8e8", transparent: true, opacity: 0, depthWrite: false });
    for (let i = 0; i < 60; i++) {
      const streak = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.4, 0.02), this.rainMat);
      streak.layers.set(NOINK);
      streak.rotation.z = 0.12; // slant: wind-blown rain
      this.rain.push(streak);
      R.add(streak);
    }
    // ---- gulls circling over the car street (S11 only) ----
    {
      const birdMat = twoTone(new THREE.MeshLambertMaterial({ color: "#2a2a30" }), 0.15);
      for (let i = 0; i < 5; i++) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), birdMat);
        body.scale.set(1, 0.7, 2.2);
        g.add(body);
        const wingGeoL = new THREE.BoxGeometry(0.7, 0.04, 0.3); wingGeoL.translate(-0.35, 0, 0);
        const wingGeoR = new THREE.BoxGeometry(0.7, 0.04, 0.3); wingGeoR.translate(0.35, 0, 0);
        const wl = new THREE.Mesh(wingGeoL, birdMat); wl.position.set(-0.05, 0.05, 0);
        const wr = new THREE.Mesh(wingGeoR, birdMat); wr.position.set(0.05, 0.05, 0);
        g.add(wl, wr);
        this.birds.push({ g, wl, wr, r: 14 + i * 4, y: 22 + i * 1.5, a0: i * 1.26 });
        R.add(g);
      }
    }
    // ---- god rays + dust motes (day + golden only) ----
    {
      const shaftTex = (() => {
        const cv = document.createElement("canvas"); cv.width = 64; cv.height = 256;
        const g = cv.getContext("2d")!;
        const gr = g.createRadialGradient(32, 60, 0, 32, 128, 150);
        gr.addColorStop(0, "rgba(255,240,200,0.9)"); gr.addColorStop(0.5, "rgba(255,240,200,0.35)"); gr.addColorStop(1, "rgba(255,240,200,0)");
        g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
        const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
      })();
      for (let i = 0; i < 3; i++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.1, 9, 12, 1, true),
          new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, opacity: 0.08, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
        cone.layers.set(NOINK); cone.frustumCulled = false;
        this.shafts.push(cone); R.add(cone);
      }
    }
    // ---- dust motes: 40 fine specks in a box around the look point ----
    {
      const n = 40, pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        this.dustSeed.push({ x: hh(i, 3) * 4 - 2, y: 0.3 + hh(i, 5) * 2.2, z: hh(i, 7) * 4 - 2, ph: hh(i, 11) * Math.PI * 2, sp: 0.5 + hh(i, 13) });
        pos[i * 3] = this.dustSeed[i].x; pos[i * 3 + 1] = this.dustSeed[i].y; pos[i * 3 + 2] = this.dustSeed[i].z;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const dotTex = (() => {
        const cv = document.createElement("canvas"); cv.width = cv.height = 64;
        const g = cv.getContext("2d")!;
        const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, "rgba(255,242,204,1)"); gr.addColorStop(0.4, "rgba(255,242,204,0.5)"); gr.addColorStop(1, "rgba(255,242,204,0)");
        g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
        const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
      })();
      this.dustMat = new THREE.PointsMaterial({ color: "#fff2cc", size: 0.05, map: dotTex, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, alphaTest: 0.01 });
      this.dust = new THREE.Points(geo, this.dustMat);
      this.dust.layers.set(NOINK); this.dust.frustumCulled = false;
      R.add(this.dust);
    }
  }

  /** HYBRID v2: hand the loaded AI background textures to the world
   *  (called by the tsx once, after delayRender resolves). Idempotent. */
  public setBackgrounds(textures: Record<string, THREE.Texture>): void {
    this.backgrounds = textures;
  }

  /** camera-relative sun, frozen per shot */
  private shotSun(id: number, s: ShotDef, L: LightPreset) {
    const key = id + ":" + L.az + ":" + L.el;
    let v = this.sunCache.get(key);
    if (v) return v;
    let fx = 0, fz = 0;
    for (let f = s.a; f < s.b; f += 3) {
      const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1;
      fx += x / n; fz += z / n;
    }
    const n = Math.hypot(fx, fz) || 1; fx /= n; fz /= n;
    const ss = s as ShotDef & { sunAz?: number; sunEl?: number };
    const az = THREE.MathUtils.degToRad(ss.sunAz ?? L.az), el = THREE.MathUtils.degToRad(ss.sunEl ?? L.el);
    const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
    v = new THREE.Vector3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
    this.sunCache.set(key, v);
    return v;
  }

  private actor(i: number) {
    while (this.actors.length <= i) this.actors.push(new Actor(this.root));
    return this.actors[i];
  }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  /** PMREM environment from the sky dome itself (template upgrade: ACES + PMREM). */
  public applySkyEnvironment(renderer: THREE.WebGLRenderer, scene: THREE.Scene, lightKey: string): void {
    if (this.envKey === lightKey && this.envRT) { scene.environment = this.envRT.texture; return; }
    this.pmrem ??= new THREE.PMREMGenerator(renderer);
    const skyScene = new THREE.Scene();
    const dome = this.sky.clone();
    dome.position.set(0, 0, 0);
    dome.layers.set(0);
    skyScene.add(dome);
    this.envRT?.dispose();
    this.envRT = this.pmrem.fromScene(skyScene, 0.04, 0.1, 2000);
    scene.environment = this.envRT.texture;
    this.envKey = lightKey;
  }

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, s = SHOTS[id - 1];
    const light = lightAt(f);
    const tau = s.tau(t);
    const L = LIGHTS[light];
    // ---- camera ----
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.2; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const focus = V(...c.look), dist = cam.position.distanceTo(focus);
    // MICRO-VIBRATION DISABLED (HYBRID v2): with a camera-parented
    // backdrop the characters would jitter against a static photo.
    // S15 REST (f1467-1503) was already zero — now the whole video is.
    {
      const pxW = 2 * dist * Math.tan((c.fov * Math.PI / 180) / 2) / 1280;
      const amp = 0 * pxW;
      const nx = Math.sin(f * 0.11) * 0.6 + Math.sin(f * 0.023 + 1.7) * 0.4;
      const ny = Math.sin(f * 0.09 + 2.1) * 0.6 + Math.sin(f * 0.031 + 0.4) * 0.4;
      const rgt = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
      const upv = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 1);
      cam.position.addScaledVector(rgt, nx * amp).addScaledVector(upv, ny * amp);
      cam.updateMatrixWorld();
    }
    // ---- HYBRID v2 backdrop: camera-parented plane at D = 10 m, scaled
    // to exactly fill the frustum; texture per shot location; warm tint
    // at dawn (S18-19) + dim when Tommy switches the lamp off (f2070).
    {
      const tex = this.backgrounds?.[BACKDROP_FOR_SHOT[id] ?? "bedroom"];
      if (tex) {
        if (this.backdropMat.map !== tex) { this.backdropMat.map = tex; this.backdropMat.needsUpdate = true; }
        const fa = lampAt(f);
        const dim = 0.55 + 0.45 * fa;
        if (light === "golden") this.backdropMat.color.setRGB(1.15 * dim, 0.92 * dim, 0.68 * dim);
        else this.backdropMat.color.setRGB(dim, dim, dim);
        cam.getWorldDirection(this.backdropDir);
        const D = 10;
        this.backdrop.position.copy(cam.position).addScaledVector(this.backdropDir, D);
        this.backdrop.quaternion.copy(cam.quaternion);
        const h = 2 * D * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
        this.backdrop.scale.set(h * (9 / 16), h, 1);
        this.backdrop.visible = true;
      } else {
        this.backdrop.visible = false;
      }
    }
    cam.layers.enable(NOINK);
    // ---- light rig ----
    const K = LOOK[light], sunDir = this.shotSun(id, s, L);
    this.hemi.color.set(L.sky); this.hemi.groundColor.set(L.ground); this.hemi.intensity = L.hemiI;
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI;
    const Rr = THREE.MathUtils.clamp(dist * 1.15 + 7, 12, 95);
    this.sun.position.copy(focus).addScaledVector(sunDir, 220); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 480; sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    this.v.subVectors(focus, cam.position).normalize();
    this.fill.position.copy(cam.position); this.fill.target.position.copy(focus);
    this.fill.intensity = 0.3;
    this.rim.position.copy(focus).addScaledVector(this.v, 150); this.rim.target.position.copy(focus);
    this.rim.intensity = 0.5;
    this.rim.color.set("#ffb066");
    // NO white flash in this video (flashAt is always 0 — gold glints only).
    const fl = flashAt(f);
    this.hemi.intensity = L.hemiI + fl * 1.2;
    this.sun.intensity = L.sunI + fl * 1.5;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...LOOK[light].bounce); TONE.uSat.value = LOOK[light].sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    // ---- sky, fog, sun disc + halo, clouds ----
    const golden = light === "golden";
    const night = light === "night";
    const su = this.skyMat.uniforms;
    K.sky.c.forEach((h, i) => untone(h, su["c" + i].value));
    const e = K.sky.e.map((deg) => THREE.MathUtils.degToRad(deg));
    su.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position);
    untone(L.fog, this.fog.color);
    const fogAmt = fogAt(f);
    void fogAmt;
    this.fog.near = id === 1 ? 20 : L.fogNear;
    this.fog.far = id === 1 ? 220 : L.fogFar;
    scene.fog = this.fog; scene.background = null;
    // sun disc at golden (dawn) only — NOT at night.
    // VIDEO 109: the golden shots (S18-S19) are INDOORS in the bedroom —
    // the disc hangs low outside the east window and is occluded by the
    // room walls (depth-tested), so it never leaks into the room.
    const showSun = golden;
    this.sunDisc.visible = this.sunHalo.visible = showSun;
    if (showSun) {
      const discDeg = 1.7;
      this.sunDisc.position.copy(cam.position).addScaledVector(sunDir, 900);
      this.sunDisc.scale.setScalar(2 * 900 * Math.tan(THREE.MathUtils.degToRad(discDeg)));
      this.sunHalo.position.copy(this.sunDisc.position); this.sunHalo.scale.setScalar(2 * 900 * Math.tan(THREE.MathUtils.degToRad(24)));
      (this.sunHalo.material as THREE.SpriteMaterial).color.set(L.sunDisc).multiplyScalar(1.3);
    }
    for (let i = 0; i < this.clouds.length; i++) {
      const m2 = this.clouds[i];
      m2.lookAt(cam.position.x, m2.position.y, cam.position.z);
      m2.visible = true;
      (m2.material as THREE.MeshBasicMaterial).color.set(
        golden ? "#ffd2a8" : night ? "#7a86a8" : "#fbf8f1");
      (m2.material as THREE.MeshBasicMaterial).opacity = 0.95;
    }
    // ---- warm lamps (the "fire" group) + per-set point light ----
    // lampAt: 1 all night, fades to 0 when Tommy switches the lamp off
    // at f2070 (S19). The gas flame is separate (flameAt, S10 only).
    const fa = lampAt(f);
    this.set.fire.visible = fa > 0.02;
    // point light follows the active set: bedroom (0,3,0) S1-S9 + S18-S19,
    // kitchen (30,2.8,-1) S10, street (60,4,-6) S11-S13, laundry (90,3,0)
    // S14-S17.
    if (id === 10) this.fireLight.position.set(30, 2.8, -1);
    else if (id >= 11 && id <= 13) this.fireLight.position.set(60, 4, -6);
    else if (id >= 14 && id <= 17) this.fireLight.position.set(90, 3.0, 0);
    else this.fireLight.position.set(0, 3.0, 0);
    this.fireLight.intensity = 28 * fa * (0.85 + 0.15 * Math.sin(f * 0.9));
    const fla = flameAt(f);
    this.set.flames.forEach((flm, i) => {
      flm.visible = fla > 0.3;
      const flick = 0.85 + 0.3 * Math.sin(f * 0.7 + i * 2.1) + 0.12 * Math.sin(f * 1.9 + i);
      flm.scale.set(1, Math.max(0.4, flick) * (0.5 + 0.5 * fla), 1);
    });
    (this.set.embers.material as THREE.MeshBasicMaterial).color.setHex(fla > 0.3 ? 0x2a6cff : 0x112244);
    (this.set.embers.material as THREE.MeshBasicMaterial).opacity = Math.min(1, fla);
    // ---- sleep calendar gold glow (S2) + number boards 1-5 ----
    {
      const m = calendarGlowAt(f);
      (this.set.tableCalendarGlow.material as THREE.MeshBasicMaterial).opacity = m;
      this.set.tableCalendarGlow.visible = m > 0.01;
      const wallM = numberGlowAt(f, 1);
      (this.set.wallCalendarGlow.material as THREE.MeshBasicMaterial).opacity = wallM;
      this.set.wallCalendarGlow.visible = wallM > 0.01;
      // numberGlows order in build.ts: [1, 2, 3, 5, 4] (board 4 rides the car)
      const NUM_ORDER = [1, 2, 3, 5, 4];
      this.set.numberGlows.forEach((gl, i) => {
        const o = numberGlowAt(f, NUM_ORDER[i]);
        (gl.material as THREE.MeshBasicMaterial).opacity = o;
        gl.visible = o > 0.01;
      });
    }
    // ---- brain hippocampus gold pulse (S11) ----
    (this.set.brainGlow.material as THREE.MeshBasicMaterial).opacity = brainGlowAt(f);
    this.set.brainGlow.visible = brainGlowAt(f) > 0.01;
    // ---- split-screen memory reel scroll (S11) ----
    {
      const u = reelAt(f);
      this.set.reelFrames.forEach((fr) => {
        const base = fr.userData.baseX as number;
        let x = base - u * 2.4;
        while (x < 31.4) x += 2.48;
        fr.position.x = x;
        fr.visible = id === 11;
      });
    }
    // ---- window backdrop tints golden at dawn (S18-S19) ----
    (this.set.windowBackdrop.material as THREE.MeshBasicMaterial).color.set(golden ? "#ffc98a" : "#ffffff");
    // ---- rain (unused — rainAt is always 0 in this video) ----
    {
      const amt = rainAt(f);
      this.rainMat.opacity = 0.55 * amt;
      const on = amt > 0.01;
      this.rain.forEach((streak, i) => {
        streak.visible = on;
        if (!on) return;
        const sx = hh(i, 3) * 36 - 18, sz = hh(i, 7) * 36 - 18;
        const fall = ((f * 0.55 + hh(i, 11) * 14) % 14);
        streak.position.set(cam.position.x + sx, cam.position.y + 7 - fall, cam.position.z + sz);
      });
    }
    // ---- gulls circle over the car street in S11 only ----
    const streetSky = id === 11;
    this.birds.forEach((bd, i) => {
      bd.g.visible = streetSky;
      if (!streetSky) return;
      const a = bd.a0 + f * 0.0016;
      const cx = 60, cz = -8;
      bd.g.position.set(cx + Math.cos(a) * bd.r, bd.y, cz + Math.sin(a) * bd.r);
      bd.g.rotation.set(0, Math.atan2(-Math.sin(a), Math.cos(a)), 0);
      const flap = Math.sin(f * 0.25 + i * 1.3) * 0.5;
      bd.wl.rotation.z = flap; bd.wr.rotation.z = -flap;
    });
    // ---- god rays + dust motes: HIDDEN in HYBRID v2 — the AI image
    // already has its own lighting; beams/dust floating in front of the
    // photo would read as dirt on the lens. ----
    const showBeam = false;
    for (let i = 0; i < this.shafts.length; i++) {
      const cone = this.shafts[i];
      cone.visible = showBeam;
      if (!showBeam) continue;
      const perp = V(-sunDir.z, 0, sunDir.x).normalize();
      cone.position.copy(focus).addScaledVector(sunDir, 4).addScaledVector(perp, (i - 1) * 1.8);
      cone.quaternion.setFromUnitVectors(V(0, 1, 0), sunDir);
      (cone.material as THREE.MeshBasicMaterial).opacity = golden ? 0.11 : 0.07;
    }
    this.dust.visible = showBeam;
    if (showBeam) {
      const dp = this.dust.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < this.dustSeed.length; i++) {
        const sd = this.dustSeed[i], tt = t * sd.sp + sd.ph;
        dp.setXYZ(i, focus.x + sd.x + Math.sin(tt * 0.5) * 0.3, focus.y + sd.y + Math.sin(tt * 0.3) * 0.2, focus.z + sd.z + Math.cos(tt * 0.4) * 0.3);
      }
      dp.needsUpdate = true;
    }
    // ---- animated props (Video 109) ----
    {
      // hero car drives in S11, stopped on the sidewalk S12-S13
      this.set.carGroup.position.x = carXAt(f);
      const wa = wheelAt(f);
      this.set.carWheels.forEach((w) => { w.rotation.z = -wa; });
      // spoon falls off the desk in S8 (spoonAt: [x, y, z, roll])
      const sp = spoonAt(f);
      this.set.spoonMesh.position.set(sp[0], sp[1], sp[2]);
      this.set.spoonMesh.rotation.z = sp[3];
      // pot boils over in S10 (bubbles + spill)
      const bo = boilAt(f);
      this.set.potWater.scale.set(1 + 0.15 * bo, 1, 1 + 0.15 * bo);
      this.set.potWater.position.y = 1.055 + 0.01 * bo;
      // steam puffs rise after the boil starts
      const st = steamAt(f);
      this.set.steamMeshes.forEach((puff, i) => {
        (puff.material as THREE.MeshBasicMaterial).opacity = st * (0.25 + 0.15 * Math.sin(f * 0.3 + i * 2));
        puff.position.y = 1.15 + i * 0.06 + st * 0.25 + Math.sin(f * 0.2 + i) * 0.02;
        const sc = 1 + st * 0.6;
        puff.scale.set(sc, sc, sc);
      });
      // blanket mound: HIDDEN always in hybrid — the AI bed already has a
      // blanket; the 3D mound is a dark dome that fills the foreground (S18)
      // and covers the pillows (S19). The sleeping-head Fx card + the image
      // bed/blanket carry the sleeping read.
      this.set.blanketMound.visible = false;
      // sleep calendar: bedroom wall only (S1–S5 + S18–S19). Hidden in the
      // desk/kitchen/car/laundry shots so it never looms over the desk (S6).
      if (this.set.calendar) this.set.calendar.visible = id <= 5 || id >= 18;
      // sign poster: S17 only (Gardner thought a sign was a person).
      if (this.set.signPoster) this.set.signPoster.visible = id === 17;
      // wall clock: 3 AM at night, 5 AM at dawn. Hidden in S18 (the
      // push-in puts it at the frame edge as a cut-off sliver). It reads
      // in S1 (background) and S19 (5 AM, fully in frame).
      const clockVis = id !== 18;
      if (this.set.clockFace) this.set.clockFace.visible = clockVis;
      if (this.set.clockRim) this.set.clockRim.visible = clockVis;
      this.set.clockHour.visible = clockVis;
      this.set.clockMinute.visible = clockVis;
      this.set.clockHour.rotation.z = clockAt(f) === 5 ? -Math.PI / 3 : 0;
      // laundry pile: the top shirt shifts in S14 (like it moved), Tommy
      // lifts it in S16, and the "figure" collapses into an ordinary pile
      // HYBRID v2: shirt base y 1.05 (lands on the image pile top) — v1's
      // 0.52 was the 3D pile's top; the image pile is taller.
      this.set.shirtMesh.position.y = 1.05 + 0.5 * shirtLiftAt(f);
      this.set.shirtMesh.position.x = 91.6 + shadowAt(f);
      this.set.shirtMesh.rotation.z = shadowAt(f) * 2;
      this.set.pileGroup.scale.y = 1 - 0.45 * pileFlatAt(f);
    }
    // ---- cast + effects ----
    const right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
    const st = stage(id, t, f, { pos: cam.position, right });
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const tint = light === "golden" ? "#ffcf9e" : "#ffffff";
    let ai = 0;
    const used: Actor[] = [];
    for (const p2 of st.places) {
      const sc2 = p2.scale ?? 1;
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p2.x, p2.y + 1.1 * sc2, p2.z), 3.5))) continue;
      const a = this.actor(ai++);
      const [w, h, k] = p2.size ?? [300, 500, 0.5];
      a.r = this.pool.req(p2.key, w, h, k, p2.draw);
      a.mesh.visible = true;
      a.mesh.position.set(p2.x, p2.y, p2.z);
      a.mesh.rotation.set(0, p2.yaw ?? Math.atan2(cam.position.x - p2.x, cam.position.z - p2.z), p2.roll ?? 0);
      const sy2 = (p2.sy ?? 1) * sc2, sx2 = sc2 * (1 - ((p2.sy ?? 1) - 1) * 0.5);
      a.mesh.scale.set(p2.mirror ? -sx2 : sx2, sy2, sc2);
      if (a.mat.emissiveMap) a.mat.emissive.set(tint);
      a.mesh.castShadow = L.actorShadow;
      used.push(a);
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    let fi = 0;
    const fused: Fx[] = [];
    for (const p2 of st.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p2.x, p2.y, p2.z), Math.max(p2.w, p2.h)))) continue;
      const e = this.fx(fi++);
      e.r = this.pool.req(p2.key, p2.cw, p2.ch, 1, p2.draw);
      e.use(!!p2.soft);
      e.mesh.visible = true;
      e.mesh.position.set(p2.x, p2.y, p2.z);
      if (p2.flat) e.mesh.rotation.set(-Math.PI / 2 + (p2.tilt ?? 0), 0, p2.rot ?? 0); // tilt>0 raises the card's north (top) edge toward the camera — a sloped clipboard, not a flat sliver
      else { e.mesh.quaternion.copy(cam.quaternion); e.mesh.rotateZ(p2.rot ?? 0); }
      e.mesh.scale.set(p2.w, p2.h, 1);
      fused.push(e);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush();
    for (const a of used) a.bind();
    for (const e of fused) e.bind();
    void tau; void smooth; void clamp01; void gateOpenAt; void flagDropAt;
    return focus;
  }
}
