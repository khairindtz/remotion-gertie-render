// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 109.
// RAKA (teen in a navy suit + burgundy tie, quiff hair — the story's lead who
// lives the 30 sleepless days, voice Absorbed Paintbox) + TOMMY (the channel's
// main host: khaki fedora + olive field jacket + rust scarf, voice Weary
// Suitcase). NO crowd in this video (CROWD_N = 0) — the rooms are intimate.
// RAKA + TOMMY are drawn from their own self-contained files
// (toon-raka.ts / toon-tommy.ts, imported as namespaces — both files export
// the SAME names, so they must never be merged into one file).
// Fx cards: the SLEEPING HEAD (S18-S19 — Raka LYING DOWN asleep, blanket
// mound is 3D in build.ts, only his head shows as a card, eyes closed —
// NEVER sitting up in bed). Cards live on the NOINK layer so the world
// ink pass never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): RAKA + TOMMY speak with their own
// voices (Absorbed Paintbox / Weary Suitcase); lip-sync 4.2 Hz via talkAt()
// — the mouth is OPEN only while the speaker talks, CLOSED otherwise (talk
// opt). The listener's mouth is always closed.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): every character draw is
// wrapped in apply298 v2 (toon-tommy.ts / toon-raka.ts / toon.ts) and the
// pool key carries `|298`. Seed 7 for Tommy + Raka (approved-still faces).
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (dazed/pained/shock/relief).
// SLEEP-DEPRIVED RAKA: expr "dazed" (spiral eyes) through the night — the
// toon kit has no red-eye tint; the spiral eyes + deepening eye bags (the
// "dazed" face) carry the exhaustion. S13 microsleep: lid override via
// microAt (eyes close 0.8 s — NOT a normal 4-frame blink).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan (Raka points at the calendar / traces the book
// with prop "write"; Tommy's hand on Raka's shoulder S9; Raka's hands grip
// the steering wheel S11-S13 via prop "wheel" (both hands, 10-and-2 fists
// on the rim — the "write" arm was a desk pose that reached the wrong way
// and never touched the wheel). Raka SITS at the desk in S6-S7 (mode "sit",
// seat y=0.45) and in the car in S11-S13 (mode "sit", yOff 0.18 = feet on
// (bodySide "march", stride matched to the 1.5 m/s ground speed — translate
// + walk cycle, NOT a treadmill), SITS on the laundry floor in S17
// (mode "sit", y=0). No text on screen anywhere except DIEGETIC prop
// content (the sleep calendar's own dates, the book's printed lines, the
// number boards 1-5, the street-sign poster — the story objects).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, townsfolk, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts,
} from "./toon";
import * as Tommy from "./toon-tommy";
import * as Raka from "./toon-raka";
import {
  FPS, clamp01, smooth,
  HOOK_END, LOS_W, RAKA_W, FOURTEEN_W, TOMMY_W, AGO_W, BUT_W, COUNT_W, ORDER_W,
  IN_W, HERE_W, IT_W, SO_W, CHEATING_W, LUCKILY_W, SO2_W, SHE2_W, ONLY_W, SUBSCRIBE,
  rakaAt, tommyAt,
  rakaVisible, tommyVisible,
  talkAt, rakaTalking, tommyTalking,
  microAt,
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
  // DASHES. LinearFilter keeps the strokes continuous at distance.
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
export type FxPlace = { key: string; cw: number; ch: number; draw: (p: Pen) => void; x: number; y: number; z: number; w: number; h: number; flat?: boolean; rot?: number; soft?: boolean; tilt?: number };
export type CamInfo = { pos: THREE.Vector3; right: THREE.Vector3; sun?: THREE.Vector3 };

const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const q = (v: number, n = 120) => Math.round(v * n) / n;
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
    s += Math.round(70 + 54 * hh(i * 31 + n, 13));
  }
  return 0;
};

/** POSE-TO-POSE ~12 fps: character POSE phases are quantized to 2.5 f steps
 *  (12 fps effective) — positions, camera, blinks and world effects stay
 *  smooth and unquantized. Lip-sync talk is quantized to 3 steps (0 / 0.5 /
 *  1) so the texture pool stays stable during dialog. */
const fq = (f: number) => Math.floor(f / 2.5) * 2.5;
const talkQ = (f: number) => Math.round(talkAt(f) * 2) / 2;
/** easeOutBack: overshoots past 1 then settles — the springy end of a gesture. */
const easeOutBack = (t: number, s = 1.9) => { const u = t - 1; return 1 + (s + 1) * u * u * u + s * u * u; };
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? q(v) : v));

// ---------------- person() — three kits, one placement logic ----------------
// The three toon files share the same Pen API (structurally identical), but
// each exports its own Pen/Outfit/FrontOpts types. The pool hands us the
// template Pen; the Tommy/Raka draw calls cast it to their own Pen type
// (safe: same methods, same canvas). Seed 7 for Tommy + Raka (approved faces).
type View = { side: boolean; mirror: boolean; back?: boolean };
const place = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, scale: number, mirror: boolean, sy: number, roll: number, w: number, h: number, k: number): Place & { tierKey: string } => ({
  key, x, y, z, scale, mirror, tierKey: `${w}`, sy, ...(roll ? { roll } : {}), draw, size: [w, h, k],
});
type Who = { i: number; o: Outfit; okey: string };
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: View, fo: FrontOpts, so: SideOpts, bo?: BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = ((who.i * 5 + 3) % 7) + 1;
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const b2: BackOpts = { ...(bo ?? {}), light, seed };
  // 2.98D REMAKE: the pool key carries `|298` (never the old 2.8D key).
  const key = (view.back ? `B|${who.okey}|${fkey(b2)}` : view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`) + "|298";
  const ph = view.back ? (bo?.phase ?? 0) : view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.back ? bo?.mode : view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  return place(key, (p) => { if (view.back) bodyBack(p, who.o, b2); else if (view.side) bodySide(p, who.o, s2); else bodyFront(p, who.o, f2); apply298(p); },
    x, y, z, scale, mirror, sy, roll, w, h, k);
};
/** TOMMY — fedora khaki + olive field jacket + rust scarf (TOMMY_MAIN, seed 7). */
const personTommy = (cam: CamInfo, x: number, y: number, z: number, view: View, fo: Tommy.FrontOpts, so: Tommy.SideOpts, bo?: Tommy.BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror);
  const f2: Tommy.FrontOpts = { ...fo, light, seed: 7 }, s2: Tommy.SideOpts = { ...so, light, seed: 7 };
  const b2: Tommy.BackOpts = { ...(bo ?? {}), light, seed: 7 };
  const key = (view.back ? `B|tommy|${fkey(b2)}` : view.side ? `S|tommy|${fkey(s2)}` : `F|tommy|${fkey(f2)}`) + "|298";
  const ph = view.back ? (bo?.phase ?? 0) : view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.back ? bo?.mode : view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  const o = Tommy.TOMMY_MAIN;
  return place(key, (p) => {
    const tp = p as unknown as Tommy.Pen;
    if (view.back) Tommy.bodyBack(tp, o, b2); else if (view.side) Tommy.bodySide(tp, o, s2); else Tommy.bodyFront(tp, o, f2);
    Tommy.apply298(tp);
  }, x, y, z, scale, mirror, sy, roll, w, h, k);
};
/** RAKA — navy suit + burgundy tie + quiff (RAKA, seed 7). */
const personRaka = (cam: CamInfo, x: number, y: number, z: number, view: View, fo: Raka.FrontOpts, so: Raka.SideOpts, bo?: Raka.BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror);
  const f2: Raka.FrontOpts = { ...fo, light, seed: 7 }, s2: Raka.SideOpts = { ...so, light, seed: 7 };
  const b2: Raka.BackOpts = { ...(bo ?? {}), light, seed: 7 };
  const key = (view.back ? `B|raka|${fkey(b2)}` : view.side ? `S|raka|${fkey(s2)}` : `F|raka|${fkey(f2)}`) + "|298";
  const ph = view.back ? (bo?.phase ?? 0) : view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.back ? bo?.mode : view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  const o = Raka.RAKA;
  return place(key, (p) => {
    const rp = p as unknown as Raka.Pen;
    if (view.back) Raka.bodyBack(rp, o, b2); else if (view.side) Raka.bodySide(rp, o, s2); else Raka.bodyFront(rp, o, f2);
    Raka.apply298(rp);
  }, x, y, z, scale, mirror, sy, roll, w, h, k);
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
// ---------------- outfits (crowd only — Tommy/Raka come from their own files) ----------------

const SWAPS_RAKA = [HOOK_END / FPS, LOS_W / FPS, RAKA_W / FPS, FOURTEEN_W / FPS, BUT_W / FPS, COUNT_W / FPS, ORDER_W / FPS, IN_W / FPS, HERE_W / FPS, IT_W / FPS, SHE2_W / FPS, ONLY_W / FPS, SUBSCRIBE / FPS];
const SWAPS_TOMMY = [RAKA_W / FPS, TOMMY_W / FPS, AGO_W / FPS, SO_W / FPS, CHEATING_W / FPS, LUCKILY_W / FPS, SO2_W / FPS, SUBSCRIBE / FPS];


/** RAKA, front-facing unless bo is given (back view for the listener in a
 *  reverse two-shot). `prop` = "write" (pointing at the calendar / tracing
 *  the book / hands on the wheel), "paper" (holding something up), "notebook"
 *  (book in his lap). `talk` = quantized lip-sync amount (0 = mouth closed).
 *  `blinkO` = lid override (S13 microsleep: microAt closes the eyes 0.8 s).
 *  `mode` via opts: "sit" (desk S6-S7, car S11-S13, floor S17) — the spread
 *  overrides the default. */
const raka = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, yOff = 0, opts: Partial<Raka.FrontOpts> = {}, bo?: Partial<Raka.BackOpts>, blinkO?: number) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const fo: Raka.FrontOpts = { mode: "stand", expr, blink: blinkO ?? lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk, ...opts };
  const so: Raka.SideOpts = { mode: "stand", talk };
  const bOpts: Raka.BackOpts = { mode: "stand", expr, blink: blinkO ?? lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk: 0, ...bo };
  out.places.push(personRaka(cam, x, yOff, z, { side: false, mirror: false, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** RAKA in profile (debate face-to-face: bodySide + mirror). `mirror` = faces
 *  screen-left (toward Tommy when Tommy stands screen-left of him). */
const rakaSide = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, mirror: boolean, i = 2900, yOff = 0, blinkO?: number) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const fo: Raka.FrontOpts = { mode: "stand", expr, blink: blinkO ?? lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk };
  const so: Raka.SideOpts = { mode: "stand", talk, phase: fq(f) / 66.7 + 1.11 };
  out.places.push(personRaka(cam, x, yOff, z, { side: true, mirror }, fo, so));
  blob(out, x, yOff, z);
};
/** TOMMY, front-facing unless bo is given. `prop` = "write" (challenging,
 *  pointing back at the calendar), "chest" (demanding proof, S8). `talk` =
 *  quantized lip-sync amount. */
const tommy = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, yOff = 0, opts: Partial<Tommy.FrontOpts> = {}, bo?: Partial<Tommy.BackOpts>) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const fo: Tommy.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk, ...opts };
  const so: Tommy.SideOpts = { mode: "stand", talk };
  const bOpts: Tommy.BackOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk: 0, ...bo };
  out.places.push(personTommy(cam, x, yOff, z, { side: false, mirror: false, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** TOMMY in profile (debate face-to-face). */
const tommySide = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, mirror: boolean, i = 2950, yOff = 0) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const fo: Tommy.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk };
  const so: Tommy.SideOpts = { mode: "stand", talk, phase: fq(f) / 66.7 + 2.22 };
  out.places.push(personTommy(cam, x, yOff, z, { side: true, mirror }, fo, so));
  blob(out, x, yOff, z);
};
/** RAKA WALKING (S5): profile march — the walk cycle is bodySide "march"
 *  (cycloid feet: the stance foot plants at zero ground speed), stride
 *  matched to the 1.5 m/s ground speed (0.75 m step = stride 1.18), phase
 *  advancing 2.0 steps/s, quantized to 2.5 f pose steps. He walks EAST
 *  (+x, screen-right from the south camera) — mirror=false. `startF` = the
 *  frame the walk starts (f407 here). A slight roll sway (tired). */
const rakaWalk = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, startF = 407, i = 2900, yOff = 0) => {
  const phase = (fq(f - startF) / FPS) * 2.0;
  const fo: Raka.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk: 0 };
  const so: Raka.SideOpts = { mode: "march", talk: 0, phase, stride: 1.18 };
  const roll = 0.05 * Math.sin(f * 0.2);
  out.places.push(personRaka(cam, x, yOff, z, { side: true, mirror: false }, fo, so, undefined, 1, roll));
  blob(out, x, yOff, z);
};

// ---------------- fx cards ----------------
/** the SLEEPING HEAD (S18-S19): Raka LYING DOWN asleep — the blanket mound
 *  is 3D in build.ts (visible only at dawn); only his head shows, as a card
 *  on the pillow, eyes closed, quiff hair, soft half-smile. NEVER sitting up
 *  in bed. Drawn in the same 2.98D style (flat skin, ink outline). Card
 *  0.55 x 0.66 m, lying flat-ish on the pillow (tilted back ~70° so the
 *  push-in camera sees his face). */
const sleepingHeadFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  void f;
  out.fx.push({
    key: "sleepinghead", cw: 300, ch: 360,
    draw: (p) => {
      const g = p.g;
      g.save();
      // pillow edge behind the head
      g.fillStyle = "#f7f2e6";
      g.strokeStyle = "#241726"; g.lineWidth = 4;
      g.beginPath();
      if (typeof g.roundRect === "function") g.roundRect(20, 240, 260, 100, 40); else g.rect(20, 240, 260, 100);
      g.fill(); g.stroke();
      // head: bean ellipse, skin flat + ink outline
      g.fillStyle = "#ffe2c2";
      g.strokeStyle = "#241726"; g.lineWidth = 6;
      g.beginPath(); g.ellipse(150, 170, 105, 125, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      // quiff hair (dark, swept up)
      g.fillStyle = "#2a2118";
      g.beginPath();
      g.moveTo(48, 130);
      g.bezierCurveTo(60, 20, 150, 10, 210, 45);
      g.bezierCurveTo(240, 60, 252, 105, 238, 135);
      g.bezierCurveTo(200, 95, 120, 85, 80, 110);
      g.bezierCurveTo(60, 120, 52, 125, 48, 130);
      g.closePath(); g.fill();
      // closed eyes: two soft downward curves + eye bags (exhaustion)
      g.strokeStyle = "#241726"; g.lineWidth = 5; g.lineCap = "round";
      for (const ex of [108, 192]) {
        g.beginPath(); g.arc(ex, 165, 22, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
      }
      g.strokeStyle = "rgba(120,80,60,0.55)"; g.lineWidth = 3;
      for (const ex of [108, 192]) {
        g.beginPath(); g.arc(ex, 192, 18, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
      }
      // nose + soft half-smile (finally asleep, at peace)
      g.strokeStyle = "#241726"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(150, 190); g.quadraticCurveTo(158, 210, 148, 218); g.stroke();
      g.beginPath(); g.arc(150, 232, 18, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
      // blush of sleep (warm cheek)
      g.fillStyle = "rgba(220,120,90,0.25)";
      g.beginPath(); g.ellipse(95, 215, 16, 10, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(205, 215, 16, 10, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    x, y, z, w: 0.55, h: 0.66, soft: false,
  });
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  const [rkx, rkz] = rakaAt(f), [tmx, tmz] = tommyAt(f);
  const rakaHere = rakaVisible(f), tommyHere = tommyVisible(f);
  switch (id) {
    case 1: { // HOOK: LOW CU — RAKA BIG sitting on the bed edge, pained +
      // dazed (spiral eyes, 30 days awake), messy hair; warm lamp left,
      // wall clock 3 AM + sleep calendar behind him; TOMMY sceptical
      // peeking over his shoulder (back view, look 0.6).
      if (rakaHere) raka(cam, t, f, out, "pained", rkx, rkz, 2900, 0, { mode: "sit" });
      if (tommyHere) tommy(cam, t, f, out, "stern", tmx, tmz, 2950, 0, {}, { look: 0.6 });
      break;
    }
    case 2: { // MEDIUM 3/4 — Raka points at the SLEEP CALENDAR on the back
      // wall (3D, 11 days crossed out red, day 30 circled gold — prop
      // "write"); Tommy leans in, nervous. Twist kedua lands f186-196.
      if (rakaHere) raka(cam, t, f, out, "dazed", rkx, rkz, 2900, 0, { prop: "write" });
      if (tommyHere) tommy(cam, t, f, out, "nervous", tmx, tmz, 2950, 0);
      break;
    }
    case 3: { // OTS TOMMY — Raka stands tall, smug, "I can do thirty."
      // Dialog RAKA (lip-sync). Camera behind Tommy's shoulder.
      if (rakaHere) raka(cam, t, f, out, "grin", rkx, rkz, 2900, 0);
      if (tommyHere) tommy(cam, t, f, out, "stern", tmx, tmz, 2950, 0, {}, {}); // v3: was { look: 0.6 } — the turned head showed Tommy's FACE in the OTS foreground (v3f250); pure back-of-head now
      break;
    }
    case 4: { // REVERSE TWO-SHOT — Tommy challenges: the record-holder
      // hallucinated by day nine. Dialog TOMMY (lip-sync). Raka listens,
      // smile fading to nervous by the end of the shot.
      if (tommyHere) tommy(cam, t, f, out, "stern", tmx, tmz, 2950, 0, { prop: "write" });
      if (rakaHere) raka(cam, t, f, out, f < 350 ? "smile" : "nervous", rkx, rkz, 2900, 0, {}, {}); // v3: was no back view — Raka's FACE filled the OTS foreground (v3f350); pure back-of-head now
      break;
    }
    case 5: { // HIGH + DUTCH 6° — Raka WALKS, swaying, bedroom → desk
      // (translate + march, 1.5 m/s); 4 beer glasses on the desk (3D).
      if (rakaHere) rakaWalk(cam, t, f, out, "dazed", rkx, rkz, 407, 2900, 0);
      break;
    }
    case 6: { // MACRO — the OPEN BOOK on the desk (3D, real pages +
      // printed text); Raka SITS at the desk (mode "sit", seat y=0.45)
      // and traces the same line again (prop "trace": 3D wiFinger on the
      // page + re-aimed card arm — the old "write" hand floated 0.44 m
      // above the page, v3f600); number board "1" is 3D beside the book.
      if (rakaHere) raka(cam, t, f, out, "dazed", rkx, rkz, 2900, 0.45, { mode: "sit", prop: "trace" });
      break;
    }
    case 7: { // CLOSE-UP FACE — Raka's red-rimmed dazed eyes, "Why won't
      // the words stay still?" Dialog RAKA (lip-sync). Punch-in.
      if (rakaHere) raka(cam, t, f, out, "pained", rkx, rkz, 2900, 0.45, { mode: "sit" });
      break;
    }
    case 8: { // MEDIUM — the SPOON falls off the desk (3D, spoonAt);
      // number board "2" is 3D; Tommy enters at the door (back view).
      if (rakaHere) raka(cam, t, f, out, "angry", rkx, rkz, 2900, 0);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tmx, tmz, 2950, 0, {}, { look: 0.6 });
      break;
    }
    case 9: { // LOW ANGLE — Tommy's hand on Raka's shoulder, "Breathe."
      // Dialog TOMMY (lip-sync). Raka breathes (chest 0.45 Hz — the
      // "stand" idle already breathes; the low angle sells the calm).
      if (tommyHere) tommy(cam, t, f, out, "smile", tmx, tmz, 2950, 0, { prop: "chest" });
      if (rakaHere) raka(cam, t, f, out, "pained", rkx, rkz, 2900, 0);
      break;
    }
    case 10: { // LOW ANGLE KITCHEN — the gas stove, stainless pot, BLUE
      // volumetric flame (3D); Raka reaches SLOWLY toward the pot, hand
      // lagging the boil (prop "write" toward the stove). Number board
      // "3" is 3D.
      if (rakaHere) raka(cam, t, f, out, "dazed", rkx, rkz, 2900, 0, { prop: "write" });
      if (tommyHere) tommy(cam, t, f, out, "nervous", tmx, tmz, 2950, 0);
      break;
    }
    case 11: { // SIDE TRACKING — the car drives down the night street;
      // Raka SITS in the driver seat (mode "sit", yOff 0.18 = feet on the
      // cabin floor, hips on the cushion — the card origin is the FEET, so
      // yOff is the floor height, NOT the seat height; v3 used 0.55 and he
      // floated 0.38 m above the cushion with his feet inside the body
      // box). Both hands grip the wheel (prop "wheel", 10-and-2 fists);
      // eyes drooping (dazed). Tommy rides shotgun, nervous. Number
      // board "4" is 3D on the dashboard.
      if (rakaHere) raka(cam, t, f, out, "dazed", rkx, rkz, 2900, 0.18, { mode: "sit", prop: "wheel" });
      if (tommyHere) tommy(cam, t, f, out, "nervous", tmx, tmz, 2950, 0.18, { mode: "sit" });
      break;
    }
    case 12: { // OTS STEERING — car stopped on the sidewalk; Raka panics,
      // "Why is the car on the sidewalk?" Dialog RAKA (lip-sync).
      if (rakaHere) raka(cam, t, f, out, "shock", rkx, rkz, 2900, 0.18, { mode: "sit", prop: "wheel" });
      if (tommyHere) tommy(cam, t, f, out, "stern", tmx, tmz, 2950, 0.18, { mode: "sit" }, { look: 0.6 });
      break;
    }
    case 13: { // MACRO EYES — Raka's eyes close 0.8 s (microsleep, lid
      // override via microAt — NOT a normal blink) then snap open.
      // Dialog TOMMY (lip-sync, off-frame). Hands stay on the wheel.
      if (rakaHere) raka(cam, t, f, out, "shock", rkx, rkz, 2900, 0.18, { mode: "sit", prop: "wheel" }, undefined, microAt(f));
      if (tommyHere) tommy(cam, t, f, out, "stern", tmx, tmz, 2950, 0.18, { mode: "sit" });
      break;
    }
    case 14: { // CRANE DOWN LAUNDRY — washer (round glass door) → the
      // LAUNDRY PILE (3D); number board "5" is 3D; a shirt on top shifts
      // slightly (shadowAt); Raka points, shock.
      if (rakaHere) raka(cam, t, f, out, "shock", rkx, rkz, 2900, 0, { prop: "write" });
      if (tommyHere) tommy(cam, t, f, out, "nervous", tmx, tmz, 2950, 0);
      break;
    }
    case 15: { // LOW ANGLE + TRUE REST 1.2 s — the pile looms like a figure;
      // Raka stares, then "Tommy! There is a man in the laundry!"
      // Dialog RAKA (lip-sync). CAMERA DEAD STILL f1467-1503 (story.ts).
      if (rakaHere) raka(cam, t, f, out, "shock", rkx, rkz, 2900, 0);
      break;
    }
    case 16: { // REVERSE — Tommy lifts one shirt (3D shirtMesh rises from
      // the pile and swings in to his left side — story.ts shirtAt; his
      // LEFT arm reaches for it (prop "lift", same u as the shirt, so arm +
      // 3D fist + shirt meet) and the pile flattens — the "figure"
      // collapses into an ordinary pile). "It is laundry." Dialog TOMMY
      // (lip-sync). Raka's relief lands after f1600.
      if (tommyHere) tommy(cam, t, f, out, "smile", tmx, tmz, 2950, 0, { prop: ["lift", clamp01((f - 1560) / 50)] });
      if (rakaHere) raka(cam, t, f, out, f < 1600 ? "shock" : "relief", rkx, rkz, 2900, 0);
      break;
    }
    case 17: { // WIDE LAUNDRY — Raka + Tommy SIT on the floor (mode "sit",
      // y=0) leaning on the washer; the street-sign poster is 3D on the
      // wall; Raka points at it (prop "write").
      if (rakaHere) raka(cam, t, f, out, "relief", rkx, rkz, 2900, 0, { mode: "sit", prop: "write" });
      if (tommyHere) tommy(cam, t, f, out, "smile", tmx, tmz, 2950, 0, { mode: "sit" });
      break;
    }
    case 18: { // SLOW PUSH-IN FACE — BEDROOM AT DAWN: Raka LYING DOWN
      // asleep (blanket mound 3D + sleeping-head Fx on the pillow, eyes
      // closed — NEVER sitting up); Tommy stands beside the bed, calm.
      sleepingHeadFx(f, out, -1.7, 0.72, -4.35);
      if (tommyHere) tommy(cam, t, f, out, "smile", tmx, tmz, 2950, 0);
      break;
    }
    case 19: { // CRANE UP + PULL-BACK — wide dawn bedroom: Raka sleeps
      // (same head card + mound), Tommy switches the lamp off at f2070
      // (lampAt fades the fire group); "Day thirty?" + CTA voice.
      sleepingHeadFx(f, out, -1.7, 0.72, -4.35);
      if (tommyHere) tommy(cam, t, f, out, "smile", tmx, tmz, 2950, 0);
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
