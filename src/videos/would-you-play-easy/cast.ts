// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 83.
// DANIEL (blue jacket + brown cap, the player) + THE STRANGER (black suit +
// top hat + moustache + red sash, the showman) + park crowds (townsfolk).
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// Every crowd is 4-12 people, never one lonely figure (Kondo 1 Des 2026).
// KUALITAS REFERENSI — VIDEO ES PUTER + STANDAR VISUAL REL KERETA: characters are BIG
// in frame (medium/close-up dominant, 60-70% of frame height) — the cameras in
// story.ts sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (kaget/senyum/takut).
// SKILL BARU stickman-aksi-benda (Kondo 6 Des 2026): benda tidak pernah melayang
// tanpa tangan — koin SELALU di tangan / di meja / di udara saat DILEMPAR (aksi
// lempar = benda di udara itu BENAR, bukan melayang); titik kontak kelihatan.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, townsfolk, fxShadow, fxContact,
  Outfit, Expr, FrontOpts, SideOpts, mix,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01, V3,
  HOOK_END, TODAY, CTA,
  TABLE, BOARD, CROWD_4, CROWD_8, CROWD_12, CROWD_6, BOARD_CROWD,
  danielAt, strangerAt, danielPhase,
  moneyAt, moneyVanishAt, coinSpinAt, coinYAt, coinXZAt, coinTailsAt, flashU,
  BURST_FRAMES,
  HEADS1, TAILS1, YES, CAUGHT, ONESIXTY, FIVE120, FLIPQ, SHAKING, NODDED,
  SPUN, TAILS2, GASSED, LUCKILY, UNLUCKILY, TRICK, PROMISE, Y1713, ZERO,
  PICKED, SMILED, MATH, TELL,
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
/** DANIEL (the player): blue jacket + brown cap, ordinary young man. */
const DANIEL_O: Outfit = { jacket: "#2f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "cap", cap: "#6a4a2f", skin: "#f5c9a0", buttons: "#d9dde0" };
/** THE STRANGER (the showman): black suit + tall top hat + moustache + red sash. */
const STRANGER_O: Outfit = { jacket: "#1a1a20", pants: "#2a2f3a", boots: "#1a1a20", hat: "tophat", moustache: "#2a201a", skin: "#f5c9a0", sash: "#c0353a", buttons: "#e8c45a" };

/** Daniel, front-facing (march when walking away, S10). */
const daniel = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2800) => {
  const at = danielAt(f);
  const walking = at.mode === "walk";
  const swaps = [HOOK_END / FPS, YES / FPS, CAUGHT / FPS, ONESIXTY / FPS, FLIPQ / FPS, TAILS2 / FPS, LUCKILY / FPS, UNLUCKILY / FPS, PROMISE / FPS, ZERO / FPS, MATH / FPS, TELL / FPS, CTA / FPS];
  out.places.push(person(cam, { i, o: DANIEL_O, okey: "dan" }, x, 0, z, { side: false, mirror: false },
    { mode: walking ? "march" : "stand", expr, blink: lidAt(t, i, swaps), phase: walking ? danielPhase(fq(f)) : fq(f) / 66.7 + 1.11 }, {}));
  blob(out, x, 0, z);
};
/** The stranger, front-facing. */
const stranger = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2810) => {
  const swaps = [HOOK_END / FPS, TAILS1 / FPS, CAUGHT / FPS, FIVE120 / FPS, FLIPQ / FPS, TAILS2 / FPS, GASSED / FPS, Y1713 / FPS, PICKED / FPS, SMILED / FPS, MATH / FPS];
  out.places.push(person(cam, { i, o: STRANGER_O, okey: "str" }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, swaps), phase: fq(f) / 66.7 + 2.22 }, {}));
  blob(out, x, 0, z);
};
/** one park onlooker / crowd member, front-facing. */
const villager = (cam: CamInfo, t: number, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 2870 + k;
  out.places.push(person(cam, { i, o: townsfolk(40 + k), okey: `villager${k}` }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, [TODAY / FPS, CTA / FPS]), phase: fq(f) / 66.7 + ((2870 + k) % 7) * 0.37 }, {}));
  blob(out, x, 0, z);
};

// ---------------- fx cards ----------------
/** the gold coin: spinning disc (fake spin = squashed ellipse by |cos|),
 *  HEADS = gold + "$", TAILS = dark bronze + "T". Drawn on a 300x300 card. */
const drawCoin = (p: Pen, spin: number, tails: boolean) => {
  const c = 150, sq = Math.max(0.14, Math.abs(Math.cos(spin)));
  const rx = 105 * sq, ry = 105;
  const face = tails ? "#6a4a2a" : "#f2c230", rim = tails ? "#3a2a18" : "#a87818";
  p.ell(c, c, rx, ry, face, 8);
  p.ell(c, c, rx * 0.78, ry * 0.78, null, 5);
  if (sq > 0.55) {
    p.g.save();
    p.g.font = "900 92px 'Arial Black', sans-serif";
    p.g.textAlign = "center"; p.g.textBaseline = "middle";
    p.g.fillStyle = tails ? "#e8d8b0" : "#7a5410";
    p.g.fillText(tails ? "T" : "$", c, c + 4);
    p.g.restore();
  }
  void rim;
};
/** coin placement per frame: S1 spinning above table; S2 toss (f250-320);
 *  S3/S4 spinning above table; S5 resting on table; S6 macro spin+fall+TAILS;
 *  S10 in the stranger's hand (f>=1539). Hidden otherwise. */
const coinFx = (f: number, out: Stage) => {
  const id = (f < 162) ? 1 : (f < 324) ? 2 : (f < 819) ? 3 : (f < 1004) ? 6 : (f >= 1529 && f < 1656) ? 10 : 0;
  if (id === 0) return;
  if (id === 2 && (f < 250 || f >= 320)) return; // in the hand, not visible
  const [cx, cz] = coinXZAt(f);
  const cy = coinYAt(f);
  const spin = coinSpinAt(f);
  const tails = coinTailsAt(f);
  const big = id === 6;
  const w = id === 10 ? 0.32 : big ? 1.5 : 0.55;
  out.fx.push({
    key: `coin${id}_${tails ? "T" : "H"}_${Math.round(spin * 4) % 8}`, cw: 300, ch: 300,
    draw: (p) => drawCoin(p, spin, tails),
    x: cx, y: cy, z: cz, w, h: w, soft: false,
  });
  // spin motion lines while airborne (S1/S2/S3/S4/S6 before the fall)
  if ((id === 1 || id === 2 || id === 3 || (id === 6 && f < 905)) && spin % (Math.PI * 2) < 3) {
    out.fx.push({
      key: `coinswirl${id}_${Math.floor(f / 6)}`, cw: 300, ch: 300,
      draw: (p) => {
        p.g.save();
        p.g.globalAlpha = 0.35;
        p.ell(150, 150, 128, 128, null, 4);
        p.g.restore();
      },
      x: cx, y: cy, z: cz, w: w * 1.15, h: w * 1.15, soft: true,
    });
  }
};
/** the money pile on the table: stacked green bills, grows with moneyAt level
 *  0..10 ($10 -> $10,240). Vanishes f920-980 (dissolve + rising particles). */
const drawMoney = (p: Pen, level: number, vanish: number) => {
  const n = Math.min(11, level + 1);
  p.g.save();
  if (vanish > 0) p.g.globalAlpha = 1 - vanish;
  for (let i = 0; i < n; i++) {
    const y = 265 - i * 20, dx = (i % 2 === 0 ? 6 : -6);
    p.poly([[40 + dx, y], [260 + dx, y], [260 + dx, y + 16], [40 + dx, y + 16]], "#3f8f3c", 4);
    p.poly([[120 + dx, y + 3], [180 + dx, y + 3], [180 + dx, y + 13], [120 + dx, y + 13]], "#e8f2d8", 0);
    p.g.font = "900 13px 'Arial Black', sans-serif";
    p.g.textAlign = "center"; p.g.textBaseline = "middle";
    p.g.fillStyle = "#1e4d1a";
    p.g.fillText("$", 150 + dx, y + 8);
  }
  // coins on top when the pile is big
  if (level >= 5) {
    p.ell(150, 265 - n * 20 - 8, 34, 12, "#f2c230", 4);
    p.ell(150, 265 - n * 20 - 8, 20, 7, "#a87818", 0);
  }
  p.g.restore();
};
const moneyPileFx = (f: number, out: Stage) => {
  const level = moneyAt(f);
  if (level < 0 && f >= 1004) return; // gone for good after the snap shot
  if (level < 0) {
    // dissolving during S6 (f920-1004): shrinking pile + rising particles
    const v = moneyVanishAt(f);
    if (v >= 1) return;
    out.fx.push({
      key: `moneygone${Math.round(v * 10)}`, cw: 300, ch: 300,
      draw: (p) => {
        drawMoney(p, 10, v);
        for (let i = 0; i < 12; i++) {
          const px = 60 + hh(i, 3) * 180, py = 240 - v * 160 - hh(i, 11) * 40;
          p.dot(px, py, 3 + hh(i, 5) * 3, `rgba(120,220,120,${(0.9 * (1 - v)).toFixed(2)})`);
        }
      },
      x: TABLE[0] + 0.15, y: 0.86, z: TABLE[1], w: 1.15 * (1 - v * 0.5), h: 1.15 * (1 - v * 0.5), soft: false,
    });
    return;
  }
  const w = 0.55 + level * 0.06;
  out.fx.push({
    key: `money${level}`, cw: 300, ch: 300,
    draw: (p) => drawMoney(p, level, 0),
    x: TABLE[0] + 0.15, y: 0.86, z: TABLE[1], w, h: w, soft: false,
  });
};
/** chalkboard cutaway (S8/S9): "1713" + coin diagram + "1 in 1,024" + "50-50".
 *  Clean, readable in 1 second — the mechanism SHOWN, not just told. */
const boardFx = (f: number, out: Stage) => {
  if (f < 1129 || f >= 1529) return;
  out.fx.push({
    key: "board1713", cw: 420, ch: 300,
    draw: (p) => {
      p.poly([[6, 6], [414, 6], [414, 294], [6, 294]], "#6a4a2a", 6); // wood frame
      p.poly([[18, 18], [402, 18], [402, 282], [18, 282]], "#2f4a3a", 0); // chalkboard
      const g = p.g;
      g.save();
      g.fillStyle = "#f4f0e6"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = "900 54px 'Arial Black', sans-serif";
      g.fillText("1713", 210, 58);
      g.font = "900 30px 'Arial Black', sans-serif";
      g.fillText("1 in 1,024", 210, 108);
      // two coins: heads + tails
      g.beginPath(); g.arc(150, 180, 42, 0, Math.PI * 2); g.fillStyle = "#f2c230"; g.fill();
      g.lineWidth = 5; g.strokeStyle = "#a87818"; g.stroke();
      g.fillStyle = "#7a5410"; g.font = "900 44px 'Arial Black', sans-serif";
      g.fillText("$", 150, 182);
      g.beginPath(); g.arc(270, 180, 42, 0, Math.PI * 2); g.fillStyle = "#6a4a2a"; g.fill();
      g.lineWidth = 5; g.strokeStyle = "#3a2a18"; g.stroke();
      g.fillStyle = "#e8d8b0"; g.fillText("T", 270, 182);
      g.font = "900 30px 'Arial Black', sans-serif"; g.fillStyle = "#f4f0e6";
      g.fillText("50 - 50", 210, 252);
      g.restore();
    },
    x: BOARD[0], y: 1.5, z: BOARD[1], w: 2.9, h: 2.07, soft: false,
  });
};
/** TAILS flash burst (f911-927): hot white core + gold glow + rays at the
 *  coin, exactly at the snap point (demo v3 spark standard: big, bright,
 *  exactly at the contact point). */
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
    const [cx, cz] = coinXZAt(f);
    const sc = u < 0.25 ? 0.55 + 0.45 * (u / 0.25) : 1 - (u - 0.25) / 0.75;
    out.fx.push({
      key: `burst${s}_${Math.round(u * 8)}`, cw: 300, ch: 300,
      draw: (p) => drawBurst(p),
      x: cx, y: 1.1, z: cz, w: 1.6 * sc + 0.3, h: 1.6 * sc + 0.3, soft: true,
    });
  }
  const a = flashU(f);
  if (a > 0) {
    const [cx, cz] = coinXZAt(f);
    out.fx.push({
      key: `tailsflash${Math.round(a * 20)}`, cw: 300, ch: 300,
      draw: (p) => {
        p.ell(150, 150, 120, 120, `rgba(255,200,80,${(a * 0.7).toFixed(2)})`, 0);
        drawBurst(p, a);
      },
      x: cx, y: 1.1, z: cz, w: 1.1 + a * 1.5, h: 1.1 + a * 1.5, soft: true,
    });
  }
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth;
  const dan = danielAt(f);
  const str = strangerAt(f);
  switch (id) {
    case 1: { // HOOK: two-shot, coin spinning above the table, small money pile
      daniel(cam, t, f, out, f < 148 ? "smile" : "grin", dan.x, dan.z);
      stranger(cam, t, f, out, "sly", str.x, str.z);
      coinFx(f, out);
      moneyPileFx(f, out);
      villager(cam, t, f, out, 0, -3.2, 2.5, "neutral");
      villager(cam, t, f, out, 1, 3.4, 2.2, "grin");
      break;
    }
    case 2: { // SETTING: stranger tosses the coin high and catches it
      daniel(cam, t, f, out, f < 314 ? "neutral" : "smile", dan.x, dan.z);
      stranger(cam, t, f, out, f < 250 ? "smile" : "grin", str.x, str.z);
      coinFx(f, out);
      moneyPileFx(f, out);
      CROWD_4.forEach(([x, z], k) => villager(cam, t, f, out, k, x, z, "neutral"));
      break;
    }
    case 3: { // FLIPS 1: coin spins, money grows $20->$160; Daniel grin->nervous
      daniel(cam, t, f, out, f < 458 ? "grin" : "nervous", dan.x, dan.z);
      stranger(cam, t, f, out, "sly", str.x, str.z);
      coinFx(f, out);
      moneyPileFx(f, out);
      CROWD_4.forEach(([x, z], k) => villager(cam, t, f, out, 10 + k, x, z, k % 2 ? "grin" : "neutral"));
      break;
    }
    case 4: { // FLIPS 2 + WIDE: crowd 8->12, money $320->$5,120
      daniel(cam, t, f, out, "nervous", dan.x, dan.z);
      stranger(cam, t, f, out, f < 619 ? "sly" : "grin", str.x, str.z);
      coinFx(f, out);
      moneyPileFx(f, out);
      const crowd = f < 560 ? CROWD_8 : CROWD_12;
      crowd.forEach(([x, z], k) => villager(cam, t, f, out, 20 + k, x, z, k % 3 === 0 ? "grin" : "neutral"));
      break;
    }
    case 5: { // PEAK: money pile HUGE ($10,240), Daniel nervous, stranger sly
      daniel(cam, t, f, out, "nervous", dan.x, dan.z);
      stranger(cam, t, f, out, f < 808 ? "sly" : "grin", str.x, str.z);
      coinFx(f, out);
      moneyPileFx(f, out);
      CROWD_12.forEach(([x, z], k) => villager(cam, t, f, out, 30 + k, x, z, k % 3 === 0 ? "grin" : "neutral"));
      break;
    }
    case 6: { // SNAP: macro coin spins, falls, lands TAILS; money vanishes
      daniel(cam, t, f, out, f < 911 ? "shock" : "pained", dan.x, dan.z);
      stranger(cam, t, f, out, f < 936 ? "sly" : "grin", str.x, str.z);
      coinFx(f, out);
      moneyPileFx(f, out);
      burstFx(f, out);
      CROWD_12.forEach(([x, z], k) => villager(cam, t, f, out, 40 + k, x, z, f < 911 ? "neutral" : "shock"));
      break;
    }
    case 7: { // DEADPAN: Luckily / Unluckily
      daniel(cam, t, f, out, f < 1072 ? "pained" : "nervous", dan.x, dan.z);
      stranger(cam, t, f, out, "sly", str.x, str.z);
      CROWD_6.forEach(([x, z], k) => villager(cam, t, f, out, 50 + k, x, z, "neutral"));
      break;
    }
    case 8: { // TRICK: board "1713" + 50-50 + "one in a thousand" + promise
      daniel(cam, t, f, out, f < 1331 ? "neutral" : "nervous", dan.x, dan.z);
      stranger(cam, t, f, out, "sly", str.x, str.z);
      boardFx(f, out);
      BOARD_CROWD.forEach(([x, z], k) => villager(cam, t, f, out, 60 + k, x, z, "neutral"));
      break;
    }
    case 9: { // BERNOULLI: 1713, proved, forever, "zero."
      daniel(cam, t, f, out, f < 1521 ? "nervous" : "pained", dan.x, dan.z);
      stranger(cam, t, f, out, f < 1521 ? "sly" : "grin", str.x, str.z);
      boardFx(f, out);
      BOARD_CROWD.forEach(([x, z], k) => villager(cam, t, f, out, 70 + k, x, z, "neutral"));
      break;
    }
    case 10: { // STRANGER: picks up the coin, smiles sly, "It is math."
      // Daniel walks away south (f1561-1656); stranger at the table.
      daniel(cam, t, f, out, "pained", dan.x, dan.z);
      stranger(cam, t, f, out, f < 1646 ? "grin" : "sly", str.x, str.z);
      coinFx(f, out);
      CROWD_4.slice(0, 3).forEach(([x, z], k) => villager(cam, t, f, out, 80 + k, x, z, "neutral"));
      break;
    }
    case 11: { // FINALE golden: Daniel faces the camera, asks the question
      daniel(cam, t, f, out, f < 1663 ? "neutral" : "smile", dan.x, dan.z);
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
