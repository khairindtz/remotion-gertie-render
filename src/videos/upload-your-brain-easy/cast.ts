// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 87.
// ALEX (teal jacket, the volunteer) + DR. NOVA (white coat, the scientist) +
// REP EVERMORE (dark suit + top hat + moustache + red sash, the salesman) +
// lab scientists + queue of 8 signing up.
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// Every crowd is 4-12 people, never one lonely figure (Kondo 1 Des 2026).
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (kaget/senyum/takut).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan; kursi upload + kursi penonton selalu kelihatan.
// The brain jar + oxygen machine + slicer + EVERMORE board are Fx cards
// (camera-facing billboards, like the coin in Video 83) so they read from
// every angle including the S3 orbit; the bench/chair/table/screen frame are
// 3D in build.ts. The body under the sheet (S9-S10) is a 3D sheet shape in
// build.ts, NOT a lying character card (rig cannot lie a character down).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, townsfolk, fxShadow, fxContact,
  Outfit, Expr, FrontOpts, SideOpts, mix,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01, V3,
  HOOK_END, TODAY, CTA,
  JAR, OXYGEN, SCREEN, CHAIR, OPTABLE, BOARD, SLICER, BENCH,
  QUEUE_8, LAB_6, LAB_2, LAB_9,
  alexAt, novaAt, novaVisible, repAt,
  neuronFadeAt, oxygenAt, brainGlowAt, memoryAt, flowAt, sliceAt,
  BURST_FRAMES, flashU, helmetAt, copyWakeAt,
  WHAT, JAR_W, SECONDS, MINUTE, OXYGEN_W, FIRING, THINK, COPY_W, COMPUTER,
  FOREVER, CABLE, WORM, FLY, REAL, CATCH, HAIR, FATAL, EVERMORE, SIGNING,
  LUCKILY, UNLUCKILY, BIRTHDAY, BIKE, DEAD, LIVES, TELL, SIGN, SUBSCRIBE,
  DAY_LAST,
  lightAt,
} from "./story";
import { NOINK } from "./ink";
import { cardShade, blobMaterial, CARD_K } from "./cardshade";

// ---------------- canvas pool ----------------
type Entry = { cv: HTMLCanvasElement; tex: THREE.CanvasTexture; w: number; h: number };
export type Req = { key: string; w: number; h: number; k: number; draw: (p: Pen) => void; tex?: THREE.CanvasTexture };
const makeEntry = (w: number, h: number): Entry => {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  // v2: NO mipmaps on character/fx card textures — with alphaTest 0.5 the
  // mipmap blend of a thin limb stroke (arm/leg, ~6 px) against transparency
  // drops its alpha below 0.5 at minification, so the limb breaks into
  // DASHES (v1 f100: dashed line below NOVA's hand). LinearFilter keeps the
  // strokes continuous at distance (same fix as Fx blob textures in bind()).
  tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
  return { cv, tex, w, h };
};
export class Pool {
  private live = new Map<string, Entry>();
  private free: Entry[] = [];
  private reqs: Req[] = [];
  req(key: string, w: number, h: number, k: number, draw: (p: Pen) => void) {
    const r: Req = { key: `${w}x${h}|${key}`, w, h, k, draw };
    this.reqs.push(r);
    return r;
  }
  flush() {
    const want = new Map<string, Req[]>();
    for (const r of this.reqs) { const l = want.get(r.key); if (l) l.push(r); else want.set(r.key, [r]); }
    for (const [key, e] of this.live) if (!want.has(key)) { this.live.delete(key); this.free.push(e); }
    for (const [key, rs] of want) {
      let e = this.live.get(key);
      if (!e) {
        const r = rs[0], i = this.free.findIndex((x) => x.w === r.w && x.h === r.h);
        e = i >= 0 ? this.free.splice(i, 1)[0] : makeEntry(r.w, r.h);
        const g = e.cv.getContext("2d")!;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, e.w, e.h); g.setTransform(r.k, 0, 0, r.k, 0, 0);
        r.draw(new Pen(g));
        e.tex.needsUpdate = true;
        this.live.set(key, e);
      }
      for (const r of rs) r.tex = e.tex;
    }
    this.reqs = [];
  }
}

// ---------------- sprite meshes ----------------
const blank = (() => { const c = document.createElement("canvas"); c.width = c.height = 2; return new THREE.CanvasTexture(c); })();
export const SU = 0.00216; // metres per design unit: 1000 units = 2.16 m
const BODY = (() => { const g = new THREE.PlaneGeometry(600 * SU, 1000 * SU); g.translate(0, (975 - 500) * SU, 0); return g; })();
const CARD = new THREE.PlaneGeometry(1, 1);
const ROOTS = new Set<THREE.Object3D>();

export class Actor {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; dmat: THREE.MeshDepthMaterial; r: Req | null = null;
  constructor(parent: THREE.Object3D, geo: THREE.BufferGeometry = BODY) {
    this.mat = cardShade(new THREE.MeshLambertMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide }));
    this.mat.alphaToCoverage = false;
    this.dmat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: blank, alphaTest: 0.5, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.customDepthMaterial = this.dmat;
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1280; };
    this.mesh.castShadow = false; this.mesh.receiveShadow = true; this.mesh.visible = false;
    this.mesh.rotation.order = "YXZ"; this.mesh.renderOrder = 1; this.mesh.layers.set(NOINK);
    parent.add(this.mesh);
    ROOTS.add(parent);
  }
  bind() { const t = this.r?.tex; if (t) { this.mat.map = t; this.dmat.map = t; } }
}
export class Fx {
  mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; soft: THREE.MeshBasicMaterial; blob: THREE.MeshBasicMaterial; r: Req | null = null;
  constructor(parent: THREE.Object3D) {
    this.mat = new THREE.MeshBasicMaterial({ map: blank, alphaTest: 0.5, side: THREE.DoubleSide });
    this.mat.alphaToCoverage = false;
    this.soft = new THREE.MeshBasicMaterial({ map: blank, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    this.blob = blobMaterial(blank);
    this.mesh = new THREE.Mesh(CARD, this.mat);
    this.mesh.visible = false; this.mesh.layers.set(NOINK);
    parent.add(this.mesh);
  }
  use(soft: boolean) { this.mesh.material = soft ? this.soft : this.mat; }
  bind() {
    const t = this.r?.tex;
    if (!t) return;
    if (this.r!.key.includes("|blob|")) {
      if (t.generateMipmaps) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; }
      this.blob.map = t; this.mesh.material = this.blob; this.mesh.renderOrder = 0.5;
    }
    else { this.mat.map = t; this.soft.map = t; this.mesh.renderOrder = 0; }
  }
}

// ---------------- placements ----------------
export type Place = {
  key: string; draw: (p: Pen) => void; x: number; y: number; z: number;
  scale?: number; mirror?: boolean; yaw?: number; roll?: number; sy?: number; size?: [number, number, number];
};
export type FxPlace = { key: string; cw: number; ch: number; draw: (p: Pen) => void; x: number; y: number; z: number; w: number; h: number; flat?: boolean; rot?: number; soft?: boolean };
export type CamInfo = { pos: THREE.Vector3; right: THREE.Vector3; sun?: THREE.Vector3 };

const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const q = (v: number, n = 120) => Math.round(v * n) / n;
const seedOf = (i: number) => ((i * 5 + 3) % 7) + 1;
const tier = (d: number): [number, number, number] =>
  d < 3.2 ? [1080, 1800, 1.8] : d < 6.5 ? [720, 1200, 1.2] : d < 16 ? [360, 600, 0.6] : [180, 300, 0.3];

// ---------------- light ----------------
const SUN = new THREE.Vector3(0.5, 0.75, -0.4).normalize();
const tmp = new THREE.Vector3();
let LNAME: "day" | "golden" | "night" | "silver" = "day";
const sunOf = (root: THREE.Object3D) => {
  let s: THREE.DirectionalLight | null = null;
  root.traverse((o) => { if (!s && o instanceof THREE.DirectionalLight && o.castShadow) s = o; });
  return s as THREE.DirectionalLight | null;
};
const findSun = (cam: CamInfo, out: THREE.Vector3) => {
  if (cam.sun) return out.copy(cam.sun).normalize();
  let best: THREE.DirectionalLight | null = null, err = Infinity;
  for (const r of ROOTS) {
    if (!r.parent) continue;
    const s = sunOf(r);
    if (!s) continue;
    const d = tmp.copy(s.target.position).sub(cam.pos), e = Math.abs(d.dot(cam.right)) / (d.length() || 1);
    if (e < err) { err = e; best = s; }
  }
  return best ? out.copy(best.position).sub(best.target.position).normalize() : out;
};
const light2D = (cam: CamInfo, mirror: boolean) => {
  const sx = SUN.dot(cam.right) * (mirror ? -1 : 1), sy = -SUN.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};

const viewOf = (cam: CamInfo, x: number, z: number, dx: number, dz: number) => {
  const tx = cam.pos.x - x, tz = cam.pos.z - z, tl = Math.hypot(tx, tz) || 1;
  const c = (tx * dx + tz * dz) / tl;
  return { side: c < 0.57, mirror: dx * cam.right.x + dz * cam.right.z < 0, fs: Math.round(Math.sqrt(Math.max(0, 1 - c * c)) * 20) / 20 };
};

// ---------------- life: blinks and reaction timing ----------------
/** reference expression and action changes land 0-3 f before the word onset */
const LEAD = 2 / FPS;
const LID = [0.5, 1, 1, 0.5];
const lidAt = (t: number, i: number, swaps: number[] = []) => {
  const f = Math.round(t * FPS);
  for (const ts of swaps) { const k = f - Math.round((ts - LEAD) * FPS) + 1; if (k >= 0 && k < 4) return LID[k]; }
  let s = Math.round(-60 * hh(i, 9));
  for (let n = 0; s <= f && n < 400; n++) {
    const k = f - s;
    if (k >= 0 && k < 4) return LID[k];
    s += Math.round(70 + 54 * hh(i * 31 + n, 13)); // kit stickman 2.5D: blink every ±96 f (avg ~97 f), offset per character
  }
  return 0;
};

/** POSE-TO-POSE ~12 fps (kit stickman 2.5D): character POSE phases are quantized
 *  to 2.5 f steps (12 fps effective) — positions, camera, blinks and world
 *  effects stay smooth and unquantized. */
const fq = (f: number) => Math.floor(f / 2.5) * 2.5;
/** easeOutBack (kit stickman 2.5D, s=1.9): overshoots past 1 then settles — the
 *  springy end of a gesture (a point, a step, an entrance). */
const easeOutBack = (t: number, s = 1.9) => { const u = t - 1; return 1 + (s + 1) * u * u * u + s * u * u; };
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? q(v) : v));

type Who = { i: number; o: Outfit; okey: string };
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean }, fo: FrontOpts, so: SideOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const key = view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`;
  // SQUASH & STRETCH (kit stickman 2.5D): the body stretches at the top of a
  // step and squashes on landing, ±3% on the walk phase; stand = 1 (no squash).
  // The walk phase is already pose-to-pose quantized by the caller, so the
  // squash steps at 12 fps too. Roll is a mesh transform (a falling body tips
  // over), NOT part of the draw key — the texture is shared across the tip-over.
  const ph = view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  return {
    key, x, y, z, scale, mirror, tierKey: `${w}`, sy, ...(roll ? { roll } : {}),
    draw: (p) => (view.side ? bodySide(p, who.o, s2) : bodyFront(p, who.o, f2)),
    size: [w, h, k],
  };
};

const CONTACT: Record<"day" | "golden" | "night" | "silver", [number, number, number]> = {
  day: [0.2, 0.21, 0.33], golden: [0.24, 0.2, 0.33], night: [0.12, 0.12, 0.2], silver: [0.16, 0.16, 0.26],
};
const TAIL: [number, number, number] = [0.42, 0.44, 0.62];
const toSrgb = (v: number) => { const c = clamp01(v); return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055; };
const hexOf = (c: [number, number, number], k: number) => "#" + c.map((v) => Math.round(255 * toSrgb(1 - (1 - v) * k)).toString(16).padStart(2, "0")).join("");
const blob = (out: Stage, x: number, y: number, z: number, sc = 1, k = 1) => {
  const hl = Math.hypot(SUN.x, SUN.z) || 1, ox = -SUN.x / hl, oz = -SUN.z / hl, rot = Math.atan2(-ox, -oz);
  if (LNAME === "day") {
    const el = Math.asin(Math.min(0.99, Math.max(0.1, SUN.y)));
    const len = Math.min(2.4, Math.max(0.5, 1.6 / Math.tan(el))) * sc, h = len + 0.55 * sc, c = 0.3 * h;
    const tc = hexOf(TAIL, k);
    out.fx.push({ key: `blob|shadow|${tc}`, cw: 128, ch: 256, draw: (p) => fxShadow(p, tc), x: x + ox * c, y: y + 0.018, z: z + oz * c,
      w: 0.72 * sc, h, flat: true, rot });
  }
  const cc = hexOf(CONTACT[LNAME], k);
  out.fx.push({ key: `blob|contact|${cc}`, cw: 128, ch: 128, draw: (p) => fxContact(p, cc), x: x + ox * 0.03 * sc, y: y + 0.022, z: z + oz * 0.03 * sc,
    w: 0.52 * sc, h: 0.4 * sc, flat: true, rot });
};
// ---------------- outfits ----------------
/** ALEX (the volunteer): teal jacket + hair, no glasses (toon.ts has no glasses
 *  support — identity carried by teal + hair, per character sheet tokoh_utama). */
const ALEX_O: Outfit = { jacket: "#1fa88a", pants: "#2e4a6b", boots: "#2f6fd0", hat: "hair", hair: "#2a2018", skin: "#f5c9a0", buttons: "#d9dde0" };
/** DR. NOVA (the scientist): white lab coat + hair. */
const NOVA_O: Outfit = { jacket: "#f4f1ea", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#4a3426", skin: "#f5c9a0", buttons: "#8a94a6" };
/** REP EVERMORE (the salesman): dark suit + tall top hat + moustache + red sash. */
const REP_O: Outfit = { jacket: "#1a1a20", pants: "#2a2f3a", boots: "#1a1a20", hat: "tophat", moustache: "#2a201a", skin: "#f5c9a0", sash: "#c0353a", buttons: "#e8c45a" };

/** ALEX, front-facing (sits in the upload chair S8, stands otherwise). */
const alex = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900) => {
  const at = alexAt(f);
  const sitting = at.mode === "sit";
  const swaps = [HOOK_END / FPS, SECONDS / FPS, OXYGEN_W / FPS, COPY_W / FPS, FLY / FPS, CATCH / FPS, FATAL / FPS, LUCKILY / FPS, UNLUCKILY / FPS, DEAD / FPS, TELL / FPS, CTA / FPS];
  out.places.push(person(cam, { i, o: ALEX_O, okey: "alex" }, x, 0, z, { side: false, mirror: false },
    { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, swaps), phase: fq(f) / 66.7 + 1.11 }, {}));
  blob(out, x, 0, z);
};
/** DR. NOVA, front-facing. */
const nova = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2910) => {
  const swaps = [HOOK_END / FPS, MINUTE / FPS, FIRING / FPS, THINK / FPS, COMPUTER / FPS, REAL / FPS, BIRTHDAY / FPS, DEAD / FPS];
  out.places.push(person(cam, { i, o: NOVA_O, okey: "nova" }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, swaps), phase: fq(f) / 66.7 + 2.22 }, {}));
  blob(out, x, 0, z);
};
/** REP EVERMORE, front-facing (S7 only). */
const rep = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2920) => {
  const swaps = [EVERMORE / FPS, SIGNING / FPS];
  out.places.push(person(cam, { i, o: REP_O, okey: "rep" }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, swaps), phase: fq(f) / 66.7 + 3.33 }, {}));
  blob(out, x, 0, z);
};
/** one lab scientist / queue member, front-facing. */
const scientist = (cam: CamInfo, t: number, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 2970 + k;
  out.places.push(person(cam, { i, o: townsfolk(40 + k), okey: `sci${k}` }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, [TODAY / FPS, CTA / FPS]), phase: fq(f) / 66.7 + ((2970 + k) % 7) * 0.37 }, {}));
  blob(out, x, 0, z);
};

// ---------------- fx cards ----------------
/** the brain in the glass jar: pink bumpy brain in liquid, glass outline,
 *  bubbles rising (faster when the oxygen pump runs), pink glow when the
 *  brain "wakes" (brainGlowAt). Drawn on a 300x400 card, centre y 1.38 m
 *  (jar base rests on the bench, top y=0.9; the bench edge occludes the card
 *  below y~1.07 from the low S1 camera, so the brain sits just above it).
 *  v2 REDRAW vs ref-photos/brain-top.jpg (real brain, top view): a real brain
 *  is an elongated oval split by a LONGITUDINAL FISSURE down the middle and
 *  covered in winding GYRI (ridges) separated by dark SULCI (grooves) — v1
 *  was 8 bumps + 4 short squiggles and read as a pink cloud. Now: bigger
 *  brain, centre fissure, 11 winding gyri curves across the whole surface.
 *  Glass v2: thicker outline + 2 highlight streaks + blue tint wash so the
 *  jar reads as GLASS (v1 glass was nearly invisible). */
const drawBrain = (p: Pen, f: number, glow: number, pump: number) => {
  const g = p.g;
  // glow halo (brain waking up)
  if (glow > 0.02) {
    const grad = g.createRadialGradient(150, 200, 20, 150, 200, 150);
    grad.addColorStop(0, `rgba(255,120,180,${(0.55 * glow).toFixed(2)})`);
    grad.addColorStop(1, "rgba(255,120,180,0)");
    g.save(); g.fillStyle = grad; g.fillRect(0, 0, 300, 400); g.restore();
  }
  // liquid
  p.poly([[70, 150], [230, 150], [230, 350], [70, 350]], "rgba(120,200,255,0.35)", 0);
  // the brain: elongated oval of overlapping bumps (bigger than v1)
  const bumps: [number, number, number][] = [
    [150, 195, 58], [112, 210, 42], [188, 210, 42], [128, 162, 38], [174, 164, 36],
    [106, 240, 34], [194, 240, 34], [150, 232, 44], [150, 155, 30],
  ];
  for (const [bx, by, br] of bumps) p.ell(bx, by, br, br * 0.95, "#ff7fa8", 0);
  // longitudinal fissure: the deep centre groove splitting the two halves
  g.save();
  g.strokeStyle = "#c2456f"; g.lineWidth = 7; g.lineCap = "round";
  g.beginPath(); g.moveTo(150, 138); g.quadraticCurveTo(146, 195, 150, 252); g.stroke();
  // gyri: winding ridges all over the surface (real brain = folded worms)
  g.strokeStyle = "#d14d7e"; g.lineWidth = 5; g.lineCap = "round";
  const gyri: [number, number, number, number][] = [
    [112, 172, 30, -14], [168, 176, 32, 10], [118, 200, 34, -8], [172, 204, 30, 12],
    [120, 228, 32, -10], [170, 230, 30, 8], [136, 152, 26, -12], [164, 156, 24, 14],
    [104, 214, 22, -16], [196, 218, 22, 16], [150, 188, 26, 0],
  ];
  for (const [sx, sy, len, dy] of gyri) {
    g.beginPath();
    g.moveTo(sx, sy);
    g.quadraticCurveTo(sx + len / 2, sy + dy - 10, sx + len, sy + dy);
    g.stroke();
  }
  g.restore();
  // bubbles rising (speed + count grow with the pump)
  const n = pump > 0.5 ? 9 : 4;
  for (let i = 0; i < n; i++) {
    const bx = 95 + hh(i, 7) * 110;
    const rise = ((f * (pump > 0.5 ? 2.2 : 0.9) + hh(i, 3) * 200) % 200);
    const by = 330 - rise;
    g.save();
    g.globalAlpha = 0.75;
    g.strokeStyle = "#eaf7ff"; g.lineWidth = 3;
    g.beginPath(); g.arc(bx, by, 5 + hh(i, 5) * 5, 0, Math.PI * 2); g.stroke();
    g.restore();
  }
  // glass jar: blue tint wash + outline + 2 highlight streaks + lid
  // (v2: the glass must READ as glass — v1 was thin white lines, invisible)
  g.save();
  g.fillStyle = "rgba(180,220,255,0.10)";
  g.fillRect(62, 60, 176, 302);
  g.strokeStyle = "#cfe8ff"; g.lineWidth = 9;
  g.beginPath();
  g.moveTo(62, 60); g.lineTo(62, 340); g.quadraticCurveTo(62, 362, 84, 362);
  g.lineTo(216, 362); g.quadraticCurveTo(238, 362, 238, 340); g.lineTo(238, 60);
  g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 10; g.lineCap = "round";
  g.beginPath(); g.moveTo(84, 90); g.lineTo(84, 300); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(214, 100); g.lineTo(214, 260); g.stroke();
  g.fillStyle = "#8a94a6";
  g.fillRect(52, 40, 196, 22);
  g.restore();
  // tubes out of the lid (to the oxygen machine)
  g.save();
  g.strokeStyle = "#5a7a96"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(90, 40); g.quadraticCurveTo(60, 10, 20, 14); g.stroke();
  g.beginPath(); g.moveTo(210, 40); g.quadraticCurveTo(240, 10, 280, 14); g.stroke();
  g.restore();
};
const jarFx = (f: number, out: Stage) => {
  const glow = brainGlowAt(f), pump = oxygenAt(f);
  out.fx.push({
    key: `jar_g${Math.round(glow * 10)}_p${pump > 0.5 ? 1 : 0}_b${Math.floor(f / 6)}`, cw: 300, ch: 400,
    draw: (p) => drawBrain(p, f, glow, pump),
    x: JAR[0], y: 1.38, z: JAR[1], w: 0.95, h: 1.27, soft: false,
  });
};
/** neurons dimming (S2): red dots over the brain fading out with neuronFadeAt. */
const neuronFx = (f: number, out: Stage) => {
  const fade = neuronFadeAt(f);
  if (fade >= 1 || f < 88) return;
  const a = 1 - fade;
  out.fx.push({
    key: `neuron${Math.round(fade * 12)}`, cw: 300, ch: 400,
    draw: (p) => {
      p.g.save();
      p.g.globalAlpha = a;
      for (let i = 0; i < 14; i++) {
        const px = 100 + hh(i, 2) * 100, py = 130 + hh(i, 9) * 130;
        p.dot(px, py, 5 + hh(i, 4) * 4, "#e23b3b");
      }
      p.g.restore();
    },
    x: JAR[0], y: 1.38, z: JAR[1] + 0.06, w: 0.95, h: 1.27, soft: true,
  });
};
/** oxygen machine (S1-S3): steel box + green lamp (bright when pumping) +
 *  gauge + tube toward the jar. */
const oxygenFx = (f: number, out: Stage) => {
  if (f >= 395) return;
  const on = oxygenAt(f);
  out.fx.push({
    key: `oxygen${Math.round(on * 8)}`, cw: 300, ch: 300,
    draw: (p) => {
      const g = p.g;
      // body
      p.poly([[60, 80], [240, 80], [240, 280], [60, 280]], "#b8c4cc", 5);
      p.poly([[60, 80], [240, 80], [240, 130], [60, 130]], "#8a94a6", 0);
      // green lamp
      const lamp = on > 0.05 ? "#39e75f" : "#2a6b3a";
      p.ell(110, 105, 16, 16, lamp, 4);
      if (on > 0.05) {
        g.save(); g.globalAlpha = 0.5 * on;
        p.ell(110, 105, 30, 30, "rgba(57,231,95,0.6)", 0);
        g.restore();
      }
      // gauge
      p.ell(190, 105, 22, 22, "#f4f0e6", 4);
      g.save();
      g.strokeStyle = "#c0353a"; g.lineWidth = 4; g.lineCap = "round";
      const ga = -Math.PI * 0.75 + on * Math.PI * 0.9;
      g.beginPath(); g.moveTo(190, 105); g.lineTo(190 + 16 * Math.cos(ga), 105 + 16 * Math.sin(ga)); g.stroke();
      g.restore();
      // vents + tube
      for (let i = 0; i < 4; i++) p.poly([[80, 170 + i * 22], [220, 170 + i * 22], [220, 178 + i * 22], [80, 178 + i * 22]], "#6a7682", 0);
      g.save();
      g.strokeStyle = "#5a7a96"; g.lineWidth = 7;
      g.beginPath(); g.moveTo(240, 200); g.quadraticCurveTo(280, 180, 292, 120); g.stroke();
      g.restore();
    },
    x: OXYGEN[0], y: 1.12, z: OXYGEN[1], w: 1.25, h: 1.25, soft: false, // sits on the cabinet (top y=0.5) in buildLab
  });
};
/** memory icons (S3): birthday cake / family / bike float up above the jar
 *  as the brain remembers — alpha + rise follow memoryAt. */
const memoryFx = (f: number, out: Stage) => {
  const m = memoryAt(f);
  if (m <= 0) return;
  out.fx.push({
    key: `memory${Math.round(m * 10)}`, cw: 360, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save(); g.globalAlpha = m;
      // birthday cake
      p.poly([[40, 210], [110, 210], [110, 260], [40, 260]], "#f2a0c0", 4);
      p.poly([[40, 210], [110, 210], [110, 226], [40, 226]], "#fff4f8", 0);
      for (let i = 0; i < 3; i++) {
        p.poly([[56 + i * 22, 188], [60 + i * 22, 188], [60 + i * 22, 210], [56 + i * 22, 210]], "#ffd23e", 0);
        p.dot(58 + i * 22, 182, 4, "#ff9f1c");
      }
      // family: three small stick figures
      for (let i = 0; i < 3; i++) {
        const fx0 = 160 + i * 42, fy = 210 + (i === 1 ? 14 : 0), r = i === 1 ? 10 : 13;
        p.ell(fx0, fy, r, r, "#f5c9a0", 4);
        g.strokeStyle = "#1a1a20"; g.lineWidth = 5; g.lineCap = "round";
        g.beginPath(); g.moveTo(fx0, fy + r); g.lineTo(fx0, fy + r + 26); g.stroke();
        g.beginPath(); g.moveTo(fx0 - 12, fy + r + 12); g.lineTo(fx0 + 12, fy + r + 12); g.stroke();
        g.beginPath(); g.moveTo(fx0, fy + r + 26); g.lineTo(fx0 - 9, fy + r + 48); g.moveTo(fx0, fy + r + 26); g.lineTo(fx0 + 9, fy + r + 48); g.stroke();
      }
      // bike: two wheels + frame
      g.strokeStyle = "#2f6fd0"; g.lineWidth = 6;
      g.beginPath(); g.arc(300, 240, 22, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(348, 240, 22, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(300, 240); g.lineTo(322, 205); g.lineTo(348, 240); g.lineTo(312, 240); g.lineTo(322, 205); g.stroke();
      g.beginPath(); g.moveTo(322, 205); g.lineTo(314, 196); g.moveTo(322, 205); g.lineTo(336, 200); g.stroke();
      g.restore();
    },
    x: JAR[0], y: 2.15 + m * 0.25, z: JAR[1], w: 1.9, h: 1.58, soft: true,
  });
};
/** pattern flow (S4): glowing dots stream from the jar to the big screen
 *  ("COPY it... into a computer"). Wide camera-facing card, dots march +x. */
const flowFx = (f: number, out: Stage) => {
  const fl = flowAt(f);
  if (fl <= 0) return;
  out.fx.push({
    key: `flow${Math.round(fl * 10)}_${Math.floor(f / 3)}`, cw: 900, ch: 160,
    draw: (p) => {
      p.g.save(); p.g.globalAlpha = fl;
      for (let i = 0; i < 10; i++) {
        const px = ((f * 14 + i * 90) % 900);
        const py = 80 + Math.sin((px / 900) * Math.PI * 2 + i) * 22;
        p.dot(px, py, 7 + (i % 3) * 2, i % 3 === 0 ? "#39e75f" : "#7fd4ff");
      }
      p.g.restore();
    },
    x: 2.25, y: 1.9, z: -4.25, w: 5.6, h: 1.0, soft: true,
  });
};
/** the digital fly (S5 cutaway): on the big screen, a fly walks in a virtual
 *  world looking for food — body + wings + legs, walking back and forth.
 *  v2 REBUILD vs ref-photos/fruit-fly.webp (real Drosophila): a real fruit fly
 *  is TAN/AMBER (not black), has HUGE RED compound eyes (the dominant
 *  feature), TRANSPARENT veined wings held flat over the back, 6 long thin
 *  jointed legs and a striped abdomen. v1 was a small black blob with red
 *  dots on a transparent card over a DARK screen (~85% black void, f870-930).
 *  Now the card carries its own BRIGHT virtual world (sky gradient + sun +
 *  clouds + green ground + food crumbs) and a BIG fly (~40% of card height),
 *  card 3.0 x 2.0 m covering most of the 3.6 x 2.4 m screen. */
const flyFx = (f: number, out: Stage) => {
  if (f < 664 || f >= 989) return;
  // v2.1: walk ±30 (v2 ±90 pushed the fly out of the macro's visible
  // window [171,429] of the 600 px card — head cut at the right edge,
  // f800/f900) + cx 310 so the 188 px body sits symmetric in the window.
  const walk = Math.sin(f * 0.12) * 30;
  out.fx.push({
    key: `fly${Math.floor(f / 4)}`, cw: 600, ch: 400,
    draw: (p) => {
      const g = p.g;
      // BRIGHT virtual world: sky gradient + sun + clouds
      // (v2.1: sun/clouds/crumbs moved INTO the visible window [171,429]
      // — v2 had the sun at x 500 and crumbs at 420-530, off-frame right)
      const sky = g.createLinearGradient(0, 0, 0, 280);
      sky.addColorStop(0, "#8ec9f2"); sky.addColorStop(1, "#dff2ff");
      g.fillStyle = sky; g.fillRect(0, 0, 600, 400);
      g.fillStyle = "#ffe14d";
      g.beginPath(); g.arc(390, 60, 34, 0, Math.PI * 2); g.fill();
      g.fillStyle = "rgba(255,255,255,0.9)";
      for (const [cx0, cy0, cr] of [[200, 70, 34], [300, 48, 26], [400, 110, 22]] as const) {
        g.beginPath(); g.arc(cx0, cy0, cr, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(cx0 + cr, cy0 + 6, cr * 0.7, 0, Math.PI * 2); g.fill();
      }
      // green ground + food crumbs the fly is looking for
      p.poly([[0, 280], [600, 280], [600, 400], [0, 400]], "#7ec850", 0);
      p.poly([[0, 280], [600, 280], [600, 296], [0, 296]], "#93d96a", 0);
      for (let i = 0; i < 6; i++) p.dot(330 + i * 18, 290 - (i % 2) * 6, 6, "#8a5a2a");
      // the fly: tan/amber body, striped abdomen, huge red eyes, clear wings, 6 legs
      const cx = 310 + walk, cy = 250;
      g.save();
      // transparent wings held flat over the back (veins visible)
      // v2.1: fill 0.55 -> 0.75 + outline stroke so the wing SHAPE reads
      // (v2 wings were nearly invisible against the light sky, f800)
      g.fillStyle = "rgba(255,255,255,0.75)";
      g.strokeStyle = "rgba(100,130,160,0.9)"; g.lineWidth = 3;
      g.beginPath(); g.ellipse(cx - 30, cy - 42, 78, 26, -0.28, 0, Math.PI * 2); g.fill(); g.stroke();
      g.beginPath(); g.ellipse(cx + 34, cy - 44, 74, 24, 0.24, 0, Math.PI * 2); g.fill(); g.stroke();
      g.strokeStyle = "rgba(120,140,160,0.7)"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(cx - 90, cy - 28); g.lineTo(cx + 20, cy - 52); g.stroke();
      g.beginPath(); g.moveTo(cx - 20, cy - 56); g.lineTo(cx + 92, cy - 30); g.stroke();
      g.restore();
      // abdomen: tan with dark stripes
      p.ell(cx - 52, cy + 6, 52, 34, "#c89058", 5);
      g.save();
      g.strokeStyle = "#8a5a2a"; g.lineWidth = 5;
      for (let i = 0; i < 3; i++) {
        g.beginPath(); g.arc(cx - 52, cy + 6, 18 + i * 12, -1.1, 1.1); g.stroke();
      }
      g.restore();
      // thorax (hairy amber) + head
      p.ell(cx + 8, cy, 42, 36, "#d8a860", 5);
      p.ell(cx + 46, cy - 8, 24, 22, "#d8a860", 4);
      // HUGE red compound eyes (the fly's signature)
      p.ell(cx + 56, cy - 16, 15, 18, "#d42a2a", 3);
      p.ell(cx + 62, cy + 4, 11, 13, "#d42a2a", 3);
      g.save();
      g.fillStyle = "rgba(255,255,255,0.7)";
      g.beginPath(); g.arc(cx + 51, cy - 22, 4, 0, Math.PI * 2); g.fill();
      g.restore();
      // antennae
      g.save();
      g.strokeStyle = "#8a5a2a"; g.lineWidth = 3; g.lineCap = "round";
      g.beginPath(); g.moveTo(cx + 66, cy - 14); g.lineTo(cx + 82, cy - 30); g.stroke();
      g.beginPath(); g.moveTo(cx + 68, cy - 4); g.lineTo(cx + 84, cy - 12); g.stroke();
      // 6 thin jointed legs (3 per side, walking)
      for (let i = 0; i < 3; i++) {
        const lx = cx - 28 + i * 30, sw = Math.sin(f * 0.5 + i * 2.1) * 10;
        g.beginPath(); g.moveTo(lx, cy + 26); g.lineTo(lx - 12 + sw, cy + 52); g.lineTo(lx - 20 + sw, cy + 74); g.stroke();
      }
      g.restore();
    },
    // v2.1: card moved FORWARD +0.8 m and WEST to x 4.13 (ON the S5 view
    // axis at z -5.7) — v2 sat at z -6.35 (only 0.15 in front of the
    // screen); the -25 deg billboard swung its west edge to z -6.98,
    // BEHIND the screen plane, so the dark screen occluded the card's
    // left 38% (f800/f900: dark left third) and the fly slid right.
    x: 4.13, y: 2.2, z: SCREEN[1] + 0.8, w: 3.0, h: 2.0, soft: false,
  });
};
/** the slicer (S6 top-down cutaway): blade descends with sliceAt, a paper-thin
 *  slice peels off, red "100% FATAL" warning — intentional in-frame text
 *  (recorded in SHOT_SPEC.md, same precedent as Video 83's board). */
const sliceFx = (f: number, out: Stage) => {
  if (f < 989 || f >= 1213) return;
  const s = sliceAt(f);
  out.fx.push({
    key: `slice${Math.round(s * 12)}`, cw: 400, ch: 300,
    draw: (p) => {
      const g = p.g;
      // machine base
      p.poly([[40, 200], [360, 200], [360, 260], [40, 260]], "#8a94a6", 5);
      // thin slice (peels off as the blade lands)
      if (s > 0.55) {
        p.poly([[150, 200], [250, 200], [250, 200 + 26 * (s - 0.55) * 2], [150, 200 + 26 * (s - 0.55) * 2]], "#ffb3c8", 3);
      }
      // blade descending
      const by = 30 + s * 150;
      p.poly([[170, by], [230, by], [200, by + 46]], "#d9dde0", 4);
      p.poly([[196, by - 34], [204, by - 34], [204, by], [196, by]], "#5a6672", 0);
      // warning
      g.save();
      g.fillStyle = "#c0353a"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = "900 44px 'Arial Black', sans-serif";
      g.fillText("100% FATAL", 200, 92);
      g.restore();
    },
    x: SLICER[0], y: 1.35, z: SLICER[1], w: 1.7, h: 1.28, soft: false,
  });
};
/** EVERMORE board (S7): "EVERMORE — LIVE FOREVER" + small brain icon.
 *  Intentional in-frame text (recorded in SHOT_SPEC.md). */
const boardFx = (f: number, out: Stage) => {
  if (f < 1213 || f >= 1341) return;
  out.fx.push({
    key: "boardEvermore", cw: 420, ch: 300,
    draw: (p) => {
      const g = p.g;
      p.poly([[6, 6], [414, 6], [414, 294], [6, 294]], "#6a4a2a", 6); // wood frame
      p.poly([[18, 18], [402, 18], [402, 282], [18, 282]], "#1f2a44", 0); // dark board
      g.save();
      g.fillStyle = "#ffe14d"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = "900 52px 'Arial Black', sans-serif";
      g.fillText("EVERMORE", 210, 62);
      g.fillStyle = "#f4f0e6";
      g.font = "900 34px 'Arial Black', sans-serif";
      g.fillText("LIVE FOREVER", 210, 116);
      // small brain icon (v2: real brain shape — oval + centre fissure +
      // winding gyri, like drawBrain; v1 was a flat pink egg)
      p.ell(210, 200, 52, 42, "#ff7fa8", 5);
      g.save();
      g.strokeStyle = "#c2456f"; g.lineWidth = 4; g.lineCap = "round";
      g.beginPath(); g.moveTo(210, 162); g.lineTo(210, 238); g.stroke();
      g.strokeStyle = "#d14d7e"; g.lineWidth = 3;
      for (const [sx, sy, len] of [[182, 178, 22], [212, 186, 22], [184, 206, 22], [210, 214, 22]] as const) {
        g.beginPath();
        g.moveTo(sx, sy);
        g.quadraticCurveTo(sx + len / 2, sy - 8, sx + len, sy + 2);
        g.stroke();
      }
      g.restore();
      g.fillStyle = "#f4f0e6";
      g.font = "900 26px 'Arial Black', sans-serif";
      g.fillText("SIGN UP TODAY", 210, 250);
      g.restore();
    },
    x: BOARD[0], y: 1.5, z: BOARD[1], w: 2.9, h: 2.07, soft: false,
  });
};
/** the digital copy wakes (S9-S10): ALEX's face on the big screen — eyes
 *  closed then opening with copyWakeAt, smile growing. No text (subtitle
 *  carries "It's me!"). */
const copyFx = (f: number, out: Stage) => {
  if (f < 1470 || f >= 1753) return;
  const w = copyWakeAt(f);
  out.fx.push({
    key: `copy${Math.round(w * 10)}`, cw: 300, ch: 300,
    draw: (p) => {
      const g = p.g;
      // screen glow behind the face
      if (w > 0.02) {
        const grad = g.createRadialGradient(150, 150, 20, 150, 150, 140);
        grad.addColorStop(0, `rgba(127,212,255,${(0.5 * w).toFixed(2)})`);
        grad.addColorStop(1, "rgba(127,212,255,0)");
        g.save(); g.fillStyle = grad; g.fillRect(0, 0, 300, 300); g.restore();
      }
      // face
      p.ell(150, 155, 82, 88, "#f5c9a0", 6);
      // teal hair
      g.save();
      g.fillStyle = "#1fa88a";
      g.beginPath(); g.arc(150, 130, 82, Math.PI, 0); g.fill();
      g.fillRect(68, 118, 164, 26);
      g.restore();
      // eyes: closed lines -> open dots
      g.save();
      g.strokeStyle = "#1a1a20"; g.lineWidth = 6; g.lineCap = "round";
      g.fillStyle = "#1a1a20";
      if (w < 0.5) {
        g.beginPath(); g.moveTo(106, 150); g.lineTo(132, 150); g.stroke();
        g.beginPath(); g.moveTo(168, 150); g.lineTo(194, 150); g.stroke();
      } else {
        p.dot(119, 150, 8, "#1a1a20");
        p.dot(181, 150, 8, "#1a1a20");
      }
      g.restore();
      // smile grows with the wake
      g.save();
      g.strokeStyle = "#1a1a20"; g.lineWidth = 6; g.lineCap = "round";
      g.beginPath(); g.arc(150, 178, 18 + w * 22, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
      g.restore();
    },
    x: SCREEN[0], y: 2.2, z: SCREEN[1] + 0.15, w: 2.0, h: 2.0, soft: false,
  });
};
/** scanner helmet (S8): dome + ring lowering onto ALEX's head with helmetAt.
 *  v2: y = 2.35 - h*0.83 (rest 1.52) — the dome ring lands at ~1.45 m, ON the
 *  seated head; v1 rested at 1.63 (ring ~1.56, floating ~0.15 m above the
 *  head, read as a UFO at f1400). */
const helmetFx = (f: number, out: Stage) => {
  if (f < 1341 || f >= 1470) return;
  const h = helmetAt(f);
  const y = 2.35 - h * 0.83; // lowers from 2.35 to 1.52 (ring onto the head)
  out.fx.push({
    key: `helmet${Math.round(h * 10)}`, cw: 300, ch: 300,
    draw: (p) => {
      const g = p.g;
      // dome
      g.save();
      g.fillStyle = "#c8d4dc";
      g.beginPath(); g.arc(150, 170, 78, Math.PI, 0); g.fill();
      g.strokeStyle = "#5a6672"; g.lineWidth = 5; g.stroke();
      // ring + lights
      p.poly([[66, 170], [234, 170], [234, 196], [66, 196]], "#8a94a6", 4);
      for (let i = 0; i < 5; i++) p.dot(92 + i * 32, 183, 7, i % 2 ? "#39e75f" : "#7fd4ff");
      // visor slit
      p.poly([[110, 120], [190, 120], [190, 138], [110, 138]], "#1f2a44", 0);
      g.restore();
    },
    x: CHAIR[0], y, z: CHAIR[1], w: 1.05, h: 1.05, soft: false,
  });
};
/** slice spark burst (f1087 "hair,"): hot white core + gold glow + rays at the
 *  blade contact point (demo v3 spark standard: big, bright, exactly at the
 *  contact point). */
const drawBurst = (p: Pen, a = 1) => {
  const c = 150;
  p.g.save();
  p.g.globalAlpha = a;
  for (let i = 0; i < 16; i++) {
    const an = (i * Math.PI * 2) / 16 + 0.2;
    const r1 = 95 + (i % 2) * 35;
    p.poly([
      [c + 14 * Math.cos(an - 0.10), c + 14 * Math.sin(an - 0.10)],
      [c + r1 * Math.cos(an), c + r1 * Math.sin(an)],
      [c + 14 * Math.cos(an + 0.10), c + 14 * Math.sin(an + 0.10)],
    ], "#ffe9b0", 0);
  }
  p.ell(c, c, 55, 55, "rgba(255,230,160,0.95)", 0);
  p.ell(c, c, 26, 26, "#ffffff", 0);
  p.g.restore();
};
const burstFx = (f: number, out: Stage) => {
  for (const s of BURST_FRAMES) {
    const u = (f - s) / 10;
    if (u < 0 || u >= 1) continue;
    const sc = u < 0.25 ? 0.55 + 0.45 * (u / 0.25) : 1 - (u - 0.25) / 0.75;
    out.fx.push({
      key: `burst${s}_${Math.round(u * 8)}`, cw: 300, ch: 300,
      draw: (p) => drawBurst(p),
      x: SLICER[0], y: 1.35, z: SLICER[1], w: 1.6 * sc + 0.3, h: 1.6 * sc + 0.3, soft: true,
    });
  }
  const a = flashU(f);
  if (a > 0) {
    out.fx.push({
      key: `sliceflash${Math.round(a * 20)}`, cw: 300, ch: 300,
      draw: (p) => {
        p.ell(150, 150, 120, 120, `rgba(255,200,80,${(a * 0.7).toFixed(2)})`, 0);
        drawBurst(p, a);
      },
      x: SLICER[0], y: 1.35, z: SLICER[1], w: 1.1 + a * 1.5, h: 1.1 + a * 1.5, soft: true,
    });
  }
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void mix; void D0; void SHOTS; void viewOf; void easeOutBack;
  void WHAT; void JAR_W; void OXYGEN_W; void FIRING; void THINK; void COPY_W;
  void COMPUTER; void FOREVER; void CABLE; void WORM; void FLY; void REAL;
  void CATCH; void HAIR; void FATAL; void EVERMORE; void SIGNING; void LUCKILY;
  void UNLUCKILY; void BIRTHDAY; void BIKE; void DEAD; void LIVES; void TELL;
  void SIGN; void SUBSCRIBE; void DAY_LAST; void BENCH; void OPTABLE;
  const al = alexAt(f);
  const nv = novaAt(f);
  switch (id) {
    case 1: { // HOOK: low CU — glowing brain in the jar, ALEX shocked behind it
      alex(cam, t, f, out, "shock", al.x, al.z);
      nova(cam, t, f, out, "neutral", nv.x, nv.z);
      jarFx(f, out);
      oxygenFx(f, out);
      LAB_2.forEach(([x, z], k) => scientist(cam, t, f, out, k, x, z, "neutral"));
      break;
    }
    case 2: { // OTS: NOVA points at the jar (deadpan), neurons dim one by one
      alex(cam, t, f, out, f < 180 ? "nervous" : "pained", al.x, al.z);
      nova(cam, t, f, out, "neutral", nv.x, nv.z);
      jarFx(f, out);
      neuronFx(f, out);
      oxygenFx(f, out);
      LAB_2.forEach(([x, z], k) => scientist(cam, t, f, out, 10 + k, x, z, "neutral"));
      break;
    }
    case 3: { // ORBIT: oxygen pumps, brain lights up, memories float up
      alex(cam, t, f, out, f < 316 ? "shock" : "smile", al.x, al.z);
      nova(cam, t, f, out, "smile", nv.x, nv.z);
      jarFx(f, out);
      oxygenFx(f, out);
      memoryFx(f, out);
      LAB_2.forEach(([x, z], k) => scientist(cam, t, f, out, 20 + k, x, z, "grin"));
      break;
    }
    case 4: { // HIGH WIDE: whole lab, pattern flows jar -> screen, 6 scientists
      alex(cam, t, f, out, "nervous", al.x, al.z);
      nova(cam, t, f, out, "neutral", nv.x, nv.z);
      jarFx(f, out);
      flowFx(f, out);
      LAB_6.forEach(([x, z], k) => scientist(cam, t, f, out, 30 + k, x, z, k % 3 === 0 ? "grin" : "neutral"));
      break;
    }
    case 5: { // THREE-QUARTER MACRO: the digital fly walks on the big screen
      alex(cam, t, f, out, "smile", al.x, al.z);
      nova(cam, t, f, out, "smile", nv.x, nv.z);
      flyFx(f, out);
      LAB_2.forEach(([x, z], k) => scientist(cam, t, f, out, 40 + k, x, z, "neutral"));
      break;
    }
    case 6: { // TOP-DOWN: the slicer — blade, thin slice, "100% FATAL"
      alex(cam, t, f, out, f < 1087 ? "shock" : "pained", al.x, al.z);
      nova(cam, t, f, out, "shock", nv.x, nv.z);
      jarFx(f, out);
      sliceFx(f, out);
      burstFx(f, out);
      LAB_2.forEach(([x, z], k) => scientist(cam, t, f, out, 50 + k, x, z, "shock"));
      break;
    }
    case 7: { // PUSH-IN: REP EVERMORE + board, queue of 8 signing up
      alex(cam, t, f, out, "nervous", al.x, al.z);
      const rp = repAt(f);
      rep(cam, t, f, out, "grin", rp.x, rp.z);
      boardFx(f, out);
      QUEUE_8.forEach(([x, z], k) => scientist(cam, t, f, out, 60 + k, x, z, k % 2 ? "grin" : "smile"));
      break;
    }
    case 8: { // CRANE DOWN: ALEX SITS in the upload chair, helmet lowers
      alex(cam, t, f, out, f < 1420 ? "nervous" : "shock", al.x, al.z);
      helmetFx(f, out);
      LAB_2.forEach(([x, z], k) => scientist(cam, t, f, out, 70 + k, x, z, "neutral"));
      break;
    }
    case 9: { // CRANE UP KLIMAKS (night): still body on the table + copy wakes
      nova(cam, t, f, out, f < 1560 ? "shock" : "nervous", nv.x, nv.z);
      copyFx(f, out);
      LAB_9.forEach(([x, z], k) => scientist(cam, t, f, out, 80 + k, x, z, "shock"));
      break;
    }
    case 10: { // WIDE punch (night): copy insists vs the still body
      nova(cam, t, f, out, "shock", nv.x, nv.z);
      copyFx(f, out);
      LAB_9.forEach(([x, z], k) => scientist(cam, t, f, out, 90 + k, x, z, "shock"));
      break;
    }
    case 11: { // FINALE golden: ALEX faces the camera, asks + CTA VOICE (no UI)
      alex(cam, t, f, out, f < 1796 ? "neutral" : "smile", al.x, al.z);
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
