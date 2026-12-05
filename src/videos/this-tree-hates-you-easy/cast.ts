// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 88.
// LEO (teal shirt + beige shorts + sandals + straw hat + round glasses, the
// stranded man) + 2-3 tourists in the far background (S4 only).
// Fx cards: milky sap, blisters, green apple fruit (+ bite), aroma, big leaf,
// toxic smoke, lungs glow, lightning bolt. The manchineel tree + red X +
// campfire are 3D in build.ts.
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// Every crowd is 4-12 people, never one lonely figure (Kondo 1 Des 2026).
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (kaget/senyum/takut).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan; kursi upload + kursi penonton selalu kelihatan.
// The fruit / sap / blisters / smoke / lungs glow are Fx cards
// (camera-facing billboards) so they read from every angle including the S3
// orbit; the tree, palms, sea, sand and campfire are 3D in build.ts.
// LEO sits IN THE SAND in S9-S10 (mode "sit" on the sand, contact blob
// clear) — no chair in this video.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, townsfolk, fxShadow, fxContact,
  Outfit, Expr, FrontOpts, SideOpts, mix,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01, V3,
  HOOK_END, TODAY, CTA,
  TREE, FIRE, SAND_SIT, LEO_HOME, TOURISTS, PALMS,
  leoAt,
  sapAt, blisterAt, faceRedAt, biteAt, aromaAt, fireAt, smokeAt, eyeRedAt, lungsAt,
  BURST_FRAMES, flashU,
  WHAT, DEAD, POISON, STORM, RAIN_W, BLISTERS, SWEET, BITE, FIRE_MOUTH, GLASS,
  LEAF, DEATH, FIRE_BUILD, SMOKE, BLIND, FOUR51, LUCKILY, SIT_W, RESCUE, SO_W,
  SUBSCRIBE, DAY_LAST,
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
/** LEO (the stranded man): teal shirt + beige shorts + sandals + STRAW HAT +
 *  ROUND GLASSES (character sheet tokoh_utama: teal #1fa88a + kacamata bulat).
 *  Blisters appear S3 and stay S4-S8 (blisterFx card on his arm); face turns
 *  red S5-S6 (headTint); eyes red S7-S8 (expr pained + eyeRedAt). */
const LEO_O: Outfit = { jacket: "#1fa88a", pants: "#d9c49a", boots: "#8a6a3a", hat: "straw", hair: "#2a2018", skin: "#f5c9a0", buttons: "#d9dde0", glasses: true };

/** LEO, front-facing (sits in the sand S9-S10, stands otherwise). */
const leo = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, side = false, yOff = 0, waveArm = false) => {
  const at = leoAt(f);
  const sitting = at.mode === "sit";
  const swaps = [HOOK_END / FPS, DEAD / FPS, POISON / FPS, STORM / FPS, BLISTERS / FPS, SWEET / FPS, BITE / FPS, GLASS / FPS, LEAF / FPS, DEATH / FPS, SMOKE / FPS, BLIND / FPS, LUCKILY / FPS, RESCUE / FPS, SO_W / FPS, CTA / FPS];
  const red = faceRedAt(f);
  const fo: FrontOpts = { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, swaps), phase: fq(f) / 66.7 + 1.11 };
  const so: SideOpts = {};
  if (red > 0.6) { fo.headTint = "#d94a35"; so.headTint = "#d94a35"; }
  if (waveArm) fo.wave = 1;
  out.places.push(person(cam, { i, o: LEO_O, okey: "leo" }, x, yOff, z, { side, mirror: false }, fo, so));
  blob(out, x, 0, z);
};
/** one tourist in the far background (S4 only), front-facing, small. */
const tourist = (cam: CamInfo, t: number, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 2970 + k;
  out.places.push(person(cam, { i, o: townsfolk(40 + k), okey: `tour${k}` }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, [TODAY / FPS, CTA / FPS]), phase: fq(f) / 66.7 + ((2970 + k) % 7) * 0.37 }, {}, 0.9));
  blob(out, x, 0, z, 0.9);
};

// ---------------- fx cards ----------------
/** milky sap drips (S2-S3): white drops falling from a bark crack + from the
 *  canopy edge in the rain. Shape follows the verified description
 *  (Guinness/ACEP: "milky white sap leaks from any cut") — see REFERENCES.md. */
const sapFx = (f: number, out: Stage) => {
  const s = sapAt(f);
  if (s <= 0) return;
  out.fx.push({
    key: `sap${Math.round(s * 8)}_${Math.floor(f / 4)}`, cw: 200, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save(); g.globalAlpha = s;
      // crack in the bark
      g.strokeStyle = "#4a3a28"; g.lineWidth = 5; g.lineCap = "round";
      g.beginPath(); g.moveTo(100, 40); g.lineTo(100, 120); g.stroke();
      // milky drops sliding down
      for (let i = 0; i < 4; i++) {
        const fall = ((f * 1.4 + i * 55) % 220);
        p.ell(100, 50 + fall, 9, 12, "rgba(250,250,240,0.95)", 2);
      }
      // milky pool at the crack
      p.ell(100, 125, 26, 10, "rgba(250,250,240,0.9)", 0);
      g.restore();
    },
    x: 0.15, y: 1.9, z: -1.5, w: 0.7, h: 1.05, soft: true,
  });
};
/** red blisters on LEO's arm (S3-S8): red raised dots, growing with blisterAt.
 *  Stylised cartoon blisters (no medical photo used — see REFERENCES.md). */
const blisterFx = (f: number, out: Stage) => {
  const b = blisterAt(f);
  if (b <= 0) return;
  const at = leoAt(f);
  out.fx.push({
    key: `blister${Math.round(b * 10)}`, cw: 200, ch: 160,
    draw: (p) => {
      const g = p.g;
      g.save(); g.globalAlpha = b;
      for (let i = 0; i < 7; i++) {
        const px = 55 + hh(i, 2) * 90, py = 45 + hh(i, 9) * 70;
        p.ell(px, py, 10 + hh(i, 4) * 6, 8 + hh(i, 5) * 5, "#d42a2a", 2);
        p.ell(px - 3, py - 3, 3, 3, "#ff8a7a", 0);
      }
      g.restore();
    },
    x: at.x + 0.28, y: 1.05, z: at.z + 0.12, w: 0.55, h: 0.44, soft: true,
  });
};
/** the green apple fruit in LEO's hand (S4-S5): round green apple with a stem
 *  + leaf, ref fruit-single.jpg / fruit-branch.jpg. The bite mark appears
 *  with biteAt (f916-930) — a pale wedge + seeds showing. */
const fruitFx = (f: number, out: Stage, x: number, y: number, z: number, s = 1) => {
  const bite = biteAt(f);
  out.fx.push({
    key: `fruit${Math.round(bite * 8)}`, cw: 200, ch: 220,
    draw: (p) => {
      const g = p.g;
      // stem + leaf
      g.save();
      g.strokeStyle = "#5a4632"; g.lineWidth = 6; g.lineCap = "round";
      g.beginPath(); g.moveTo(100, 62); g.lineTo(100, 38); g.stroke();
      g.restore();
      p.ell(128, 46, 26, 12, "#3f7a34", 3);
      // the apple: round, green, glossy highlight (ref: fruit-single.jpg)
      p.ell(100, 125, 62, 66, "#7cb342", 5);
      g.save();
      g.fillStyle = "rgba(255,255,255,0.5)";
      g.beginPath(); g.ellipse(78, 98, 14, 22, -0.4, 0, Math.PI * 2); g.fill();
      g.restore();
      // bite mark: pale wedge out of the right side + seeds
      if (bite > 0.05) {
        g.save(); g.globalAlpha = bite;
        p.ell(152, 118, 26, 30, "#e8f0c8", 3);
        p.dot(146, 112, 4, "#6a4a2a"); p.dot(158, 122, 4, "#6a4a2a"); p.dot(150, 130, 4, "#6a4a2a");
        g.restore();
      }
    },
    x, y, z, w: 0.55 * s, h: 0.6 * s, soft: false,
  });
};
/** sweet aroma wisps (S4): thin curls rising from the fruit while LEO smells it. */
const aromaFx = (f: number, out: Stage) => {
  const a = aromaAt(f);
  if (a <= 0) return;
  const at = leoAt(f);
  out.fx.push({
    key: `aroma${Math.floor(f / 6)}`, cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save(); g.globalAlpha = a * 0.8;
      g.strokeStyle = "#fff8e0"; g.lineWidth = 5; g.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        const x0 = 60 + i * 40, rise = ((f * 1.2 + i * 40) % 120);
        g.beginPath();
        g.moveTo(x0, 180 - rise);
        g.quadraticCurveTo(x0 + 14, 150 - rise, x0, 120 - rise);
        g.stroke();
      }
      g.restore();
    },
    x: at.x + 0.3, y: 1.55, z: at.z + 0.1, w: 0.6, h: 0.6, soft: true,
  });
};
/** the big soft leaf (S6): oval dark-green leaf with a centre vein, in LEO's
 *  hand until the hop (f~1180), then falling to the sand. Ref: fruit-branch.jpg
 *  (daun lonjong hijau, urat tengah jelas). */
const leafFx = (f: number, out: Stage) => {
  const at = leoAt(f);
  const falling = f >= 1180;
  const fy = falling ? 1.1 - Math.min(0.9, (f - 1180) * 0.012) : 1.15;
  out.fx.push({
    key: `leaf${falling ? "fall" + Math.floor(f / 6) : "hand"}`, cw: 200, ch: 260,
    draw: (p) => {
      const g = p.g;
      // big oval leaf, pointed tip, centre vein + side veins
      p.ell(100, 130, 52, 92, "#2e6b2e", 4);
      g.save();
      g.strokeStyle = "#8fce4e"; g.lineWidth = 5; g.lineCap = "round";
      g.beginPath(); g.moveTo(100, 48); g.lineTo(100, 212); g.stroke();
      g.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        const y = 80 + i * 32;
        g.beginPath(); g.moveTo(100, y); g.lineTo(132, y + 14); g.stroke();
        g.beginPath(); g.moveTo(100, y); g.lineTo(68, y + 14); g.stroke();
      }
      g.restore();
    },
    x: falling ? at.x + 0.5 : at.x + 0.35, y: fy, z: at.z + 0.15, w: 0.5, h: 0.65,
    rot: falling ? (f - 1180) * 0.02 : 0.3, soft: false,
  });
};
/** toxic smoke (S7-S8): blue-grey curls rising from the campfire into LEO's
 *  eyes. Ref: campfire smoke is grey-blue, not black. */
const smokeFx = (f: number, out: Stage) => {
  const s = smokeAt(f);
  if (s <= 0) return;
  out.fx.push({
    key: `smoke${Math.floor(f / 5)}`, cw: 300, ch: 360,
    draw: (p) => {
      const g = p.g;
      g.save(); g.globalAlpha = 0.5 * s;
      // irregular wisps (bukan gelembung bulat sempurna): elips pipih,
      // alpha rendah, warna abu gelap — asap, bukan sabun
      for (let i = 0; i < 5; i++) {
        const rise = ((f * 1.1 + i * 70) % 300);
        const cx = 150 + Math.sin((rise / 300) * Math.PI * 3 + i) * 55;
        const cy = 330 - rise;
        const rr = 12 + rise * 0.1 + (i % 2) * 6;
        p.ell(cx, cy, rr, rr * 0.62, "rgba(110,118,140,0.5)", 0);
      }
      g.restore();
    },
    x: 2.1, y: 1.6, z: 1.7, w: 1.1, h: 1.3, soft: true,
  });
};
/** lungs glowing orange (S8 punch): orange glow + heat shimmer over LEO's
 *  chest — "scorches your lungs to 451°F". The number 451 comes from the
 *  SUBTITLE only, never as text in frame (OCR rule). */
const lungsFx = (f: number, out: Stage) => {
  const l = lungsAt(f);
  if (l <= 0) return;
  const at = leoAt(f);
  out.fx.push({
    key: `lungs${Math.round(l * 10)}`, cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      const grad = g.createRadialGradient(100, 100, 10, 100, 100, 95);
      grad.addColorStop(0, `rgba(255,120,20,${(0.75 * l).toFixed(2)})`);
      grad.addColorStop(0.6, `rgba(255,90,0,${(0.4 * l).toFixed(2)})`);
      grad.addColorStop(1, "rgba(255,90,0,0)");
      g.save(); g.fillStyle = grad; g.fillRect(0, 0, 200, 200); g.restore();
      // heat shimmer: wavy vertical lines rising from the chest
      g.save(); g.globalAlpha = 0.6 * l;
      g.strokeStyle = "#ffd23e"; g.lineWidth = 4; g.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        const x0 = 70 + i * 30;
        g.beginPath();
        g.moveTo(x0, 150);
        g.quadraticCurveTo(x0 + 10 * Math.sin(f * 0.3 + i), 110, x0, 70);
        g.stroke();
      }
      g.restore();
    },
    x: at.x, y: 1.3, z: at.z + 0.15, w: 0.8, h: 0.8, soft: true,
  });
};
/** lightning bolt (S3 storm): jagged white bolt in the sky, visible only
 *  around the flash at f600 (7 f envelope, like 87's slice flash). */
const boltFx = (f: number, out: Stage) => {
  const a = flashU(f);
  if (a <= 0) return;
  out.fx.push({
    key: `bolt${Math.round(a * 10)}`, cw: 200, ch: 400,
    draw: (p) => {
      const g = p.g;
      g.save(); g.globalAlpha = a;
      g.strokeStyle = "#ffffff"; g.lineWidth = 10; g.lineCap = "round"; g.lineJoin = "round";
      g.beginPath();
      g.moveTo(110, 10); g.lineTo(80, 130); g.lineTo(120, 140); g.lineTo(70, 260);
      g.lineTo(105, 270); g.lineTo(80, 390);
      g.stroke();
      g.strokeStyle = "#bcd4ff"; g.lineWidth = 4;
      g.beginPath();
      g.moveTo(120, 140); g.lineTo(160, 190); g.stroke();
      g.restore();
    },
    x: -4, y: 14, z: -20, w: 3.0, h: 6.0, soft: true,
  });
};
/** lightning flash burst (f600): hot white core at the bolt, like 87's burst. */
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
      x: -4, y: 12, z: -18, w: 2.2 * sc + 0.3, h: 2.2 * sc + 0.3, soft: true,
    });
  }
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void mix; void D0; void SHOTS; void viewOf; void easeOutBack;
  void WHAT; void DEAD; void POISON; void STORM; void RAIN_W; void BLISTERS;
  void SWEET; void BITE; void FIRE_MOUTH; void GLASS; void LEAF; void DEATH;
  void FIRE_BUILD; void SMOKE; void BLIND; void FOUR51; void LUCKILY;
  void SIT_W; void RESCUE; void SO_W; void SUBSCRIBE; void DAY_LAST;
  void TREE; void FIRE; void SAND_SIT; void LEO_HOME; void TOURISTS; void PALMS;
  void fireAt; void eyeRedAt;
  const al = leoAt(f);
  // hop in S6: LEO jumps in pain when the leaf sap hits (f1180-1215)
  const hop = id === 6 && f >= 1180 && f < 1215 ? Math.sin(((f - 1180) / 35) * Math.PI) * 0.35 : 0;
  switch (id) {
    case 1: { // HOOK: LOW CU — LEO BIG reaching for the green apple, red X behind
      leo(cam, t, f, out, "shock", al.x, al.z, 2900, false, 0, true);
      fruitFx(f, out, 0.35, 1.95, -1.0, 1.1);
      break;
    }
    case 2: { // OTS: LEO points at the red X, milky sap drips
      leo(cam, t, f, out, f < 300 ? "shock" : "nervous", al.x, al.z);
      sapFx(f, out);
      break;
    }
    case 3: { // ORBIT STORM: rain, LEO shelters, sap + blisters, lightning f600
      leo(cam, t, f, out, f < 580 ? "nervous" : "pained", al.x, al.z);
      sapFx(f, out);
      blisterFx(f, out);
      boltFx(f, out);
      burstFx(f, out);
      break;
    }
    case 4: { // HIGH WIDE morning: whole beach, LEO smells the fruit, tourists far
      leo(cam, t, f, out, "smile", al.x, al.z);
      fruitFx(f, out, al.x + 0.3, 1.15, al.z + 0.2, 1);
      aromaFx(f, out);
      TOURISTS.forEach(([x, z], k) => tourist(cam, t, f, out, k, x, z, k % 2 ? "smile" : "neutral"));
      break;
    }
    case 5: { // MACRO: the bite — fruit in hand, face turns red, hand at throat
      leo(cam, t, f, out, f < 949 ? "smile" : "pained", al.x, al.z);
      fruitFx(f, out, al.x + 0.55, 1.05, al.z + 0.1, 0.8);
      blisterFx(f, out);
      break;
    }
    case 6: { // THREE-QUARTER: the leaf — grab, wipe, HOP in pain, leaf falls
      leo(cam, t, f, out, f < 1180 ? "neutral" : "shock", al.x, al.z, 2900, true, hop);
      leafFx(f, out);
      blisterFx(f, out);
      break;
    }
    case 7: { // LOW NIGHT: campfire, smoke into LEO's eyes, cough
      leo(cam, t, f, out, f < 1389 ? "nervous" : "pained", al.x, al.z);
      smokeFx(f, out);
      blisterFx(f, out);
      break;
    }
    case 8: { // CRANE UP punch (night): chest glows orange (451°F)
      leo(cam, t, f, out, "pained", al.x, al.z);
      lungsFx(f, out);
      smokeFx(f, out);
      blisterFx(f, out);
      break;
    }
    case 9: { // WIDE golden: LEO SITS IN THE SAND far from the tree, relieved
      leo(cam, t, f, out, f < 1573 ? "relief" : "smile", al.x, al.z);
      break;
    }
    case 10: { // FINALE golden: LEO faces the camera, asks + CTA VOICE (no UI)
      leo(cam, t, f, out, f < 1763 ? "neutral" : "smile", al.x, al.z);
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
