// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 111.
// RAKA (protagonist — teal shirt + round glasses, voice Twenty, dialog S4 +
// S9) + TOMMY (lead host, sceptic — fedora khaki + field jacket olive + rust
// scarf, voice briggs, dialog S5 + S8 + S13) + WERNER STENGEL (supporting,
// white hair + dark suit, no dialog — S10 + S11 + S16) + 6 TRAIN RIDERS
// (generic passengers, 2.98D, hands on the lap bar) + 12 FAIRGROUND
// SPECTATORS 1895 + 10 MODERN SPECTATORS 1976 + 8+ S14 CROWD. ALL people —
// leads, riders, crowds — are the SAME 2.98D stickman cards (Kondo 8 Des 2026
// ~06:11 WIB: no exceptions, not even background). The COASTER TRAIN is 3D
// volumetric (world.ts/buildRandom.ts); the riders sit ON it (mode "sit",
// yOff 0.95, roll from the car up-vector — INVERTED at the loop top).
// Fx cards: loop dust (S6 slam), glint stars, the diagram glow (S11).
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): RAKA + TOMMY speak with their own
// voices (Twenty / briggs); lip-sync 4.2 Hz via talkAt() — the mouth is OPEN
// only while they talk, CLOSED otherwise (toon.ts talk opt).
// DUO WAJIB (Kondo 7 Des 2026 ~22:22/22:23/22:25 WIB): TOMMY + RAKA appear in
// EVERY video, their names are SPOKEN, they DEBATE the fact (3 exchanges:
// S4-S5, S8-S9, S13).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): every character draw is
// wrapped in apply298 v2 (toon.ts) and the pool key carries `|298`.
// TOMMY v3 (fedora + field jacket, DISETUJUI Kondo 7 Des ~23:07 WIB) + RAKA v2
// (quiff) vendored into toon.ts; Raka's teal shirt + round glasses are a
// costume swap on the SAME Raka face (skin/quiff/brows unchanged).
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (tegas/kaget/panik/senyum).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan (riders' hands on the lap bar; Stengel's hand on
// the blueprint). S17 RAKA + TOMMY stand with their BACKS to the camera
// (full back, heads not turned).
// No text on screen anywhere (the FLIP FLAP / CLOSED signs are 3D props in
// world.ts — the words are VOICE).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts, mix, TOMMY_MAIN, STENGEL,
  fxBurst,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01,
  RAKA_HOME, TOMMY_HOME, TABLE_POS, RIDER_Z_OFF, CAR_SPACING,
  CROWD_FAIR, CROWD_MODERN, CROWD_S14,
  rakaAt, tommyAt, stengelAt,
  rakaVisible, tommyVisible, stengelVisible, ridersVisible,
  trainCarsAt,
  talkAt, rakaTalking, tommyTalking,
  crowdAt_pos, crowdCard, crowdSide, crowdPirate, CROWD_N,
  THE_W, RAKA1_W, RAKA1_END, TOMMY1_W, TOMMY1_END,
  TOMMY2_W, TOMMY2_END, RAKA2_W, RAKA2_END,
  TOMMY3_W, TOMMY3_END, SUBSCRIBE, SHARE_LAST,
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
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; } // UPGRADE 1080p: /1280 -> /1920 (uPx = height/1920)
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

type Who = { i: number; o: Outfit; okey: string };
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean; back?: boolean }, fo: FrontOpts, so: SideOpts, bo?: BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const b2: BackOpts = { ...(bo ?? {}), light, seed };
  // 2.98D REMAKE: the pool key carries `|298` (never the old 2.8D key).
  const key = (view.back ? `B|${who.okey}|${fkey(b2)}` : view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`) + "|298";
  const ph = view.back ? (bo?.phase ?? 0) : view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.back ? bo?.mode : view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  return {
    key, x, y, z, scale, mirror, tierKey: `${w}`, sy, ...(roll ? { roll } : {}),
    // 2.98D: wrap the body draw in apply298 v2 (volumetric shading + rim + AO).
    draw: (p) => { if (view.back) bodyBack(p, who.o, b2); else if (view.side) bodySide(p, who.o, s2); else bodyFront(p, who.o, f2); apply298(p); },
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
/** RAKA (protagonist) + TOMMY (lead host) — the APPROVED character defs,
 *  vendored into toon.ts (TOMMY_MAIN v3 + RAKA v2). Wajah JANGAN diubah —
 *  Raka's teal shirt + round glasses are a costume swap on the SAME Raka
 *  face (skin/quiff/brows). */
const TOMMY_O = TOMMY_MAIN;
/** RAKA (SCRIPT.md: teal shirt + round glasses — the story's hero, an
 *  ordinary kid in a teal shirt, not the navy-blazer RAKA v2). */
const RAKA_O: Outfit = {
  jacket: "#1fa88a", pants: "#3b3f52", boots: "#2a2018",
  hat: "quiff", hair: "#241a12", skin: "#ffe2c2",
  shirt: "#f7f5ef", buttons: "#d9b45a", glasses: true, shine: false,
};
/** STENGEL (supporting, no dialog): white hair + dark suit + light shirt. */
const STENGEL_O = STENGEL;
/** TRAIN RIDERS (generic passengers, 2.98D, 6 = 2 per car): varied
 *  everyday clothes, no hats that read as uniforms. */
const RIDER_O: Outfit[] = [
  { jacket: "#c0353a", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#6a4a2f", skin: "#ffe2c2" },
  { jacket: "#2f5fb5", pants: "#3b3f52", boots: "#2a2018", hat: "hair", hair: "#4a3020", skin: "#f5c9a0" },
  { jacket: "#3f8f3c", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#2f5fb5", skin: "#ecd0b6" },
  { jacket: "#d9758a", pants: "#3b3f52", boots: "#2a2018", hat: "hair", hair: "#2a201a", skin: "#c99067" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#c0353a", skin: "#ffe2c2" },
  { jacket: "#b5653f", pants: "#3b3f52", boots: "#2a2018", hat: "hair", hair: "#5a3b2a", skin: "#f5c9a0" },
];
/** FAIRGROUND SPECTATORS 1895 (refs: Coney Island crowds — bowlers, straw
 *  boaters, long dresses, dark suits). */
const SPECTATOR_O: Outfit[] = [
  { jacket: "#3b3f52", pants: "#2a2a30", boots: "#2a2018", hat: "cap", cap: "#1a1a1a", skin: "#ffe2c2" },
  { jacket: "#8c3b4a", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#6a4a2f", skin: "#f5c9a0", sash: "#d9a441" },
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#d9c89a", skin: "#ecd0b6", sash: "#c0353a" },
  { jacket: "#5d7a3a", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#1a1a1a", skin: "#c99067", sash: "#d9a441" },
  { jacket: "#b5653f", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#d9c89a", skin: "#ffe2c2", sash: "#3f6fb5" },
  { jacket: "#2f5f6a", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#1a1a1a", skin: "#f5c9a0", sash: "#c0353a" },
];
const spectatorOutfit = (v = 0): Outfit => SPECTATOR_O[v % SPECTATOR_O.length];
const spectatorLady = (v = 0): Outfit => {
  const o = spectatorOutfit(v);
  return v % 2 ? { ...o, hat: "bonnet", dress: ["#d9a441", "#c25a7a", "#5a8fc2"][v % 3] } : o;
};
/** MODERN SPECTATORS 1976 (summer dress: bright tees, shorts, sunglasses-era
 *  casual — same 2.98D cards, warmer palette). */
const MODERN_O: Outfit[] = [
  { jacket: "#e86a33", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#f2c200", skin: "#ffe2c2" },
  { jacket: "#2f9e8a", pants: "#3b3f52", boots: "#2a2018", hat: "hair", hair: "#2a201a", skin: "#f5c9a0" },
  { jacket: "#f2c200", pants: "#8c3b4a", boots: "#2a2018", hat: "cap", cap: "#2f5fb5", skin: "#ecd0b6" },
  { jacket: "#c25a7a", pants: "#3b3f52", boots: "#2a2018", hat: "hair", hair: "#4a3020", skin: "#c99067" },
  { jacket: "#5a8fc2", pants: "#3b3f52", boots: "#2a2018", hat: "cap", cap: "#e86a33", skin: "#ffe2c2" },
  { jacket: "#3f8f3c", pants: "#3b3f52", boots: "#2a2018", hat: "hair", hair: "#5a3b2a", skin: "#f5c9a0" },
];
const modernOutfit = (v = 0): Outfit => MODERN_O[v % MODERN_O.length];

const SWAPS_RAKA = [THE_W / FPS, RAKA1_W / FPS, RAKA1_END / FPS, RAKA2_W / FPS, RAKA2_END / FPS, SUBSCRIBE / FPS];
const SWAPS_TOMMY = [TOMMY1_W / FPS, TOMMY1_END / FPS, TOMMY2_W / FPS, TOMMY2_END / FPS, TOMMY3_W / FPS, TOMMY3_END / FPS, SUBSCRIBE / FPS];
const SWAPS_STENGEL = [SUBSCRIBE / FPS];
const SWAPS_CROWD = [SUBSCRIBE / FPS];

/** RAKA, front-facing unless bo is given (S18: BACK view — full back, head not
 *  turned, gazing at the track + sunset). `wave` = right arm raised (S2: holds
 *  the mirror glasses up; S3: points; S13/S14: reaches out). `run` = march
 *  mode, fast phase. `talk` = quantized lip-sync amount (RAKA talks in
 *  S3 + S11, Twenty — mouth "O" only while he talks). */
const raka = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, yOff = 0, wave?: number, run = false, bo?: Partial<BackOpts>) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: run ? "march" : "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: run ? f / 6 : fq(f) / 66.7 + 1.11, talk, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: run ? "march" : "stand", talk };
  const bOpts: BackOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk: 0, ...bo };
  out.places.push(person(cam, { i, o: RAKA_O, okey: "raka" }, x, yOff, z, { side: false, mirror: false, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** TOMMY, front-facing unless bo is given (S18: BACK view beside Raka).
 *  `talk` = quantized lip-sync amount (TOMMY talks in S4 + S7 + S13, briggs). */
const tommy = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, yOff = 0, wave?: number, run = false, bo?: Partial<BackOpts>) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: run ? "march" : "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: run ? f / 6 : fq(f) / 66.7 + 2.22, talk, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: run ? "march" : "stand", talk };
  const bOpts: BackOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk: 0, ...bo };
  out.places.push(person(cam, { i, o: TOMMY_O, okey: "tommy" }, x, yOff, z, { side: false, mirror: false, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** TRAIN RIDER (S2/S5/S6/S12/S13/S17): a generic passenger card sits IN the
 *  3D coaster car (mode "sit", yOff 0.95 — the card's legs hide behind the
 *  car's near side from the south camera, so he reads as sitting IN the
 *  seat, hands on the lap bar). `roll` = the car's roll (0 upright, PI
 *  inverted at the loop top — the rider hangs upside down WITH the car).
 *  `wave` = right arm raised (S12: arms up, cheering). `whip` (S6) = head
 *  snaps back at the slam (headTilt via expr "shock" + tilt). No blob — the
 *  3D car casts the shadow. */
const rider = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, yBase: number, z: number, k: number, roll = 0, wave?: number) => {
  const i = 2900 + k;
  const o = RIDER_O[k % RIDER_O.length];
  const fo: FrontOpts = { mode: "sit", expr, blink: lidAt(t, i, SWAPS_CROWD), phase: fq(f) / 66.7 + 1.11 + k * 0.37, talk: 0, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o, okey: `rider${k % RIDER_O.length}` }, x, yBase, z, { side: false, mirror: false }, fo, so, undefined, 1, roll));
};
/** STENGEL (supporting, no dialog): stands behind the workshop table
 *  (S10/S11, wave=1 = pointing at the blueprint/models) or between the
 *  clothoid loop and the railway in golden hour (S16). */
const stengel = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2960, wave?: number) => {
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_STENGEL), phase: fq(f) / 66.7 + 3.33, talk: 0, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: STENGEL_O, okey: "stengel" }, x, 0, z, { side: false, mirror: false }, fo, so));
  blob(out, x, 0, z);
};
/** one grandstand spectator: fixed blink 0 + fixed phase so the texture
 *  pool stays stable across frames (no per-frame redraw churn). Spectators
 *  stand ON their tier (yOff = tier top from crowdAt_pos); the blob sits on
 *  the same tier. All whole, all doing something (cheering / gasping /
 *  waving). 1890s dress via spectatorLady (bonnet + dress on odd k). */
/** one fairground spectator 1895: fixed blink 0 + fixed phase so the
 *  texture pool stays stable across frames (no per-frame redraw churn).
 *  All whole, all doing something (cheering / gasping / waving). 1890s dress
 *  via spectatorLady (bonnet + dress on odd k). */
const spectator = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, y: number, expr: Expr, wave?: number) => {
  const i = 3000 + k;
  const side = k % 4 === 1;
  const mirror = side && x < 0;
  out.places.push(person(cam, { i, o: spectatorLady(k), okey: `spec${k % 6}` }, x, y, z, { side, mirror, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0, ...(wave !== undefined ? { wave } : {}) }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, 0.95 + (k % 3) * 0.03));
  blob(out, x, y, z, 0.95);
};
/** one modern spectator 1976: same 2.98D cards, summer palette. */
const modernSpectator = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, wave?: number) => {
  const i = 3050 + k;
  const side = k % 4 === 1;
  const mirror = side && x < 14;
  out.places.push(person(cam, { i, o: modernOutfit(k), okey: `modern${k % 6}` }, x, 0, z, { side, mirror, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0, ...(wave !== undefined ? { wave } : {}) }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, 0.95 + (k % 3) * 0.03));
  blob(out, x, 0, z, 0.95);
};
/** one S14 crowd member (modern, all 2.98D): stands on foot, watching +
 *  pointing at the clothoid loop (wave=1). */
const crowdMember = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 3100 + k;
  const o = modernOutfit(k);
  out.places.push(person(cam, { i, o, okey: `crowd${k % 6}` }, x, 0, z, { side: k % 2 === 0, mirror: false, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 5) * 0.4, talk: 0, wave: 1 }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 5) * 0.4, look: 0 }, 0.95));
  blob(out, x, 0, z, 0.95);
};

// ---------------- fx cards ----------------
/** glint star (S1 hook): a white star flash on Raka's glasses — the "aha"
 *  sparkle. */
const glintFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  out.fx.push({
    key: `glint|${f % 8}`, cw: 200, ch: 200,
    draw: (p) => fxBurst(p, (f % 24) / 24, "#ffffff", 4, 20, 90),
    x, y, z, w: 0.35, h: 0.35, soft: false,
  });
};
/** loop dust (S6 slam): soft tan puffs, billboarded. */
const dustFx = (f: number, out: Stage, x: number, y: number, z: number, big = false) => {
  out.fx.push({
    key: `dust|${Math.round(f / 6)}|${big ? "big" : "small"}`, cw: 300, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      for (let i = 0; i < 6; i++) {
        const t = hh(i, 5), bx = 60 + t * 180, by = 120 + (hh(i, 9) - 0.5) * 60;
        const gr = g.createRadialGradient(bx, by, 2, bx, by, 34 + t * 20);
        gr.addColorStop(0, "rgba(200,184,152,0.55)"); gr.addColorStop(1, "rgba(200,184,152,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(bx, by, 34 + t * 20, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    },
    x, y, z, w: big ? 6 : 2.5, h: big ? 4 : 1.6, soft: true,
  });
};
/** handshake sparkle (S13): golden star burst between the two reaching hands
 *  (symbolic handshake — no contact-handshake rig). */
const sparkleFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  out.fx.push({
    key: `sparkle|${f % 6}`, cw: 240, ch: 240,
    draw: (p) => fxBurst(p, (f % 30) / 30, "#ffe14d", 8, 30, 110),
    x, y, z, w: 0.5, h: 0.5, soft: false,
  });
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void mix; void D0; void SHOTS; void easeOutBack;
  void RAKA_HOME; void TOMMY_HOME; void TABLE_POS; void CAR_SPACING;
  void THE_W; void RAKA1_W; void RAKA1_END; void TOMMY1_W; void TOMMY1_END;
  void TOMMY2_W; void TOMMY2_END; void RAKA2_W; void RAKA2_END;
  void TOMMY3_W; void TOMMY3_END; void SUBSCRIBE; void SHARE_LAST;
  void crowdPirate; void crowdCard; void crowdSide; void CROWD_N;
  const rk = rakaAt(f), tm = tommyAt(f), st = stengelAt(f);
  const rakaHere = rakaVisible(f), tommyHere = tommyVisible(f), stengelHere = stengelVisible(f);
  const ridersHere = ridersVisible(f);
  /** the 1895 fairground crowd: 12 spectators around the circle loop
   *  (CROWD_FAIR, [x, z]); cheering in S2/S6, gasping at the slam. */
  const fairCrowd = (n: number, exprs: Expr[], waveK = -1) => {
    for (let k = 0; k < Math.min(n, CROWD_FAIR.length); k++) {
      const [x, z] = CROWD_FAIR[k];
      spectator(cam, f, out, k, x, z, 0, exprs[k % exprs.length], k === waveK ? 1 : undefined);
    }
  };
  /** the 1976 modern crowd: 10 spectators around the clothoid loop. */
  const modernCrowd = (n: number, exprs: Expr[], waveK = -1) => {
    for (let k = 0; k < Math.min(n, CROWD_MODERN.length); k++) {
      const [x, z] = CROWD_MODERN[k];
      modernSpectator(cam, f, out, k, x, z, exprs[k % exprs.length], k === waveK ? 1 : undefined);
    }
  };
  /** the 6 train riders: 2 per car (cars 0-2), seated IN the 3D cars.
   *  Riders sit RIDER_Z_OFF toward the camera (south) of the car centre
   *  so their legs hang beside the near side — NOT hidden behind the car
   *  body (stills v1 lesson, Video 107). The seat anchor follows the car's
   *  UP vector (carPos + up * 0.95): at the loop top the seat hangs BELOW
   *  the car, so the rider hangs with it — world +y left riders floating
   *  beside the car (stills v2). Roll = the car's roll (inverted at the
   *  loop top). `wave` = arms up (S12 cheering). */
  const riders = (expr: Expr, wave?: number) => {
    const cars = trainCarsAt(f);
    if (!cars) return;
    for (let k = 0; k < 3; k++) {
      const c = cars[k];
      for (const seat of [0, 1]) {
        const j = k * 2 + seat;
        const sx = seat === 0 ? -0.35 : 0.35;
        // seat offset across the car (local x) -> world: rotate by car yaw
        const yaw = Math.atan2(c.tan[0], c.tan[2]);
        const ox = Math.cos(yaw) * sx, oz = -Math.sin(yaw) * sx;
        // yBase = the SEAT: the car's rail height + seat height (0.95) along
        // the car's UP vector — the rider sits ON the car, not on the ground
        // (stills v1: riders stood on the ground while the train was up on
        // the loop) and hangs WITH the car when inverted (stills v2).
        rider(cam, t, f, out, expr, c.pos[0] + ox + c.up[0] * 0.95, c.pos[1] + c.up[1] * 0.95, c.pos[2] + oz + RIDER_Z_OFF + c.up[2] * 0.95, j, c.roll, wave);
      }
    }
  };
  /** loop dust behind the train at the slam (small billboard — the world.ts
   *  3D puffs carry the volume; stills v1: w 6 h 4 hid the train). */
  const slamDust = () => {
    dustFx(f, out, -12, 0.4, -8, false);
  };
  switch (id) {
    case 1: { // HOOK: LOW CU — RAKA BIG (60-70%), SHOCKED-serious (kaget-serius),
      // round glasses glinting + glint star; the wooden circle loop + flag behind his
      // shoulder; the fairground crowd behind.
      // (stills v2: "grin" read as a happy closed-eye smile — wrong for the hook.)
      if (rakaHere) raka(cam, t, f, out, f < 70 ? "shock" : "neutral", rk.x, rk.z, 2900, rk.y);
      glintFx(f, out, rk.x + 0.12, 1.18, rk.z + 0.15); // on the glasses (face centre 1.12 m)
      fairCrowd(8, ["smile", "grin", "neutral", "smile"], 0);
      break;
    }
    case 2: { // WIDE SIDE-TRACKING — the train enters the circle loop;
      // RAKA + TOMMY stand by the FLIP FLAP sign; the crowd watches.
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      if (ridersHere) riders("smile");
      fairCrowd(12, ["smile", "grin", "smile", "grin"], 3);
      break;
    }
    case 3: { // MEDIUM 3/4 — RAKA points at the FLIP FLAP sign (wave=1),
      // TOMMY beside him; the circle loop behind.
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y, 1);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      fairCrowd(6, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 4: { // MEDIUM TWO-SHOT — DEBATE 1: RAKA dialog (lip-sync, Twenty)
      // points at the loop (wave=1), confident; TOMMY arms crossed,
      // sceptical.
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, 1);
      if (tommyHere) tommy(cam, t, f, out, "stern", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 5: { // MEDIUM WIDE — TOMMY dialog (lip-sync, briggs) points at
      // the train crawling over the loop top (wave=1); RAKA bows his head
      // briefly (nervous); riders visible at the top, upside down.
      if (tommyHere) tommy(cam, t, f, out, "stern", tm.x, tm.z, 2950, tm.y, 1);
      if (rakaHere) raka(cam, t, f, out, "nervous", rk.x, rk.z, 2900, rk.y);
      if (ridersHere) riders("nervous");
      break;
    }
    case 6: { // SIDE TRACKING — THE SLAM: the train SLAMS into the loop
      // bottom (world.ts shake + dust); riders whip back (shock); the
      // crowd gasps.
      if (ridersHere) riders("shock");
      slamDust();
      fairCrowd(12, ["shock", "shock", "shock", "shock"]);
      break;
    }
    case 7: { // WIDE PULL-BACK — the fairground goes quiet: CLOSED sign
      // on the loop (world.ts), the crowd walks away; dust lingers.
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      fairCrowd(8, ["neutral", "neutral", "neutral", "neutral"]);
      break;
    }
    case 8: { // MEDIUM — DEBATE 2: TOMMY dialog (lip-sync, briggs) laughs
      // + dismissive wave (wave=1); RAKA stands by, thinking.
      if (tommyHere) tommy(cam, t, f, out, "grin", tm.x, tm.z, 2950, tm.y, 1);
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 9: { // MEDIUM — DEBATE 2b: RAKA dialog (lip-sync, Twenty) points
      // toward the workshop (wave=1, warm light in the shed door); TOMMY
      // stops laughing.
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, 1);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 10: { // MEDIUM WORKSHOP — STENGEL at the table: blueprint + wire
      // loop models + old computer (world.ts); RAKA + TOMMY peek from the
      // shed door.
      if (stengelHere) stengel(cam, t, f, out, "neutral", st.x, st.z, 2960, 1);
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 11: { // MACRO ORBIT — DIAGRAM: the circle model vs the teardrop
      // model on the table (world.ts diagram line + dot); STENGEL points
      // at the teardrop (wave=1). No duo — the models ARE the action.
      if (stengelHere) stengel(cam, t, f, out, "neutral", st.x, st.z, 2960, 1);
      break;
    }
    case 12: { // WIDE TRACKING — THE CLOTHOID: the train glides SMOOTHLY
      // through the teardrop loop; riders smile, arms up (wave=1); the
      // modern crowd cheers.
      if (ridersHere) riders("smile", 1);
      modernCrowd(10, ["smile", "grin", "smile", "grin"], 2);
      break;
    }
    case 13: { // MEDIUM TWO-SHOT — DEBATE 3: TOMMY dialog (lip-sync,
      // briggs) doubt turns to wonder; RAKA smiles, hand on chest
      // (prop "chest"); the train passes behind the duo.
      if (tommyHere) tommy(cam, t, f, out, "grin", tm.x, tm.z, 2950, tm.y);
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y);
      if (ridersHere) riders("smile");
      break;
    }
    case 14: { // WIDE PULL-BACK — the crowd (8+, all 2.98D) watches +
      // points at the clothoid loop; TOMMY shrugs; RAKA watches, amazed.
      for (let k = 0; k < CROWD_S14.length; k++) {
        const [x, z] = CROWD_S14[k];
        crowdMember(cam, f, out, k, x, z, k % 2 ? "smile" : "shock");
      }
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      if (rakaHere) raka(cam, t, f, out, "smile", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 15: { // SIDE TRACKING — ANALOGY: the sedan exits the highway
      // (world.ts sedanAt). No characters.
      break;
    }
    case 16: { // CRANE WIDE GOLDEN — the clothoid loop + the railway curve
      // + the train passing (world.ts railwayTrainAt); STENGEL stands
      // between them, smiling.
      if (stengelHere) stengel(cam, t, f, out, "smile", st.x, st.z, 2960);
      break;
    }
    case 17: { // FINALE golden — RAKA + TOMMY from BEHIND (full back,
      // heads not turned) gazing at the loop + sunset; the train hangs
      // inverted at the clothoid top (world.ts, riders smiling); CTA
      // VOICE (no UI).
      if (rakaHere) raka(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", rk.x, rk.z, 2900, rk.y, undefined, false, { look: 0 });
      if (tommyHere) tommy(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", tm.x, tm.z, 2950, tm.y, undefined, false, { look: 0 });
      if (ridersHere) riders("smile");
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
