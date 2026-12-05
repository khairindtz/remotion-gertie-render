// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Alvarenga.
// ALVARENGA — fisherman (white sailor cap + blue-white striped shirt + tan skin;
// beard grows longer over time = the time marker: short S1-S2 -> medium S4 ->
// long S6-S10). CÓRDOBA (22, green shirt, brown cap) ONLY S2-S4 — he weakens,
// then lies flat (SLEEP = lying on his back, eyes closed) and is gone after S4.
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// Every crowd is 6-14 people, never one lonely figure (Kondo 1 Des 2026).
// Characters are BIG in frame (medium/close-up dominant, 60-70% of frame height).
// ACTIONS (stickman-aksi-benda semantics, applied in three.js, not kit JSON):
// EAT = hand to mouth + chew 3 Hz (raw fish S4/S6); DRINK = hand to mouth, head
// back (rainwater / turtle blood S6); POINT_UP = arm raised (moon S6);
// WAVE = waving (ship S6); SWIM = body horizontal sideways (S8, bodySide rotated
// 90 deg on an fx card + splash); SLEEP = lying flat, eyes closed (Córdoba S4).
// Grips: food/drink held at the mouth (grip `mouth`) — never floating.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, townsfolk, KID, fxNote, fxStars, fxShadow, fxContact,
  Outfit, Expr, FrontOpts, SideOpts, RIFLEMAN, OFFICER, mix, INK,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01, V3,
  HOOK_END, TODAY, CTA, DECK_Y, TURTLE_POS,
  PIER_CROWD, BEACH_CROWD,
  alvarengaAt, cordobaAt, lieAt, swimU,
  NOV17, TRIP, TWO_DAYS, ENGINE, AWAY, LUCKILY, FOUR_MONTHS, CORDOBA_WEAK,
  NOT_WAKE, ALONE, AHEAD, EAT_FISH, TURTLES_W, RAINWATER, TURTLE_BLOOD,
  MOONS, FIFTEEN, SHIPS, NONE_SAW, CRAZY, CURRENTS, MILES6700, JAN30,
  GREEN, ISLAND, SWAM, EBON, MARSHALL, FIRST_PERSON, LEFT30, CAME_HOME,
  DAYS438, SO_TELL, SUBSCRIBE, SHARE, DAY_LAST,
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
let LNAME: "day" | "golden" | "night" | "silver" | "storm" = "day";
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
    s += Math.round(70 + 54 * hh(i * 31 + n, 13));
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
// Beard geometry (adult build, design units 600x1000): head centre hc ~453,
// mouth ~500, chin bottom ~564. Beard hangs BELOW the chin so it never covers
// the mouth: top y=535, length by stage (1=short 25, 2=45, 3=70, 4=long 110).
const BEARD_LEN = [0, 25, 45, 70, 110];
const drawBeard = (p: Pen, stageN: number) => {
  const len = BEARD_LEN[stageN] ?? 0;
  if (len <= 0) return;
  const top = 535, bot = top + len, cx = 300;
  p.poly([
    [cx - 62, top], [cx + 62, top], [cx + 48, top + len * 0.55],
    [cx + 22, bot - 8], [cx, bot], [cx - 22, bot - 8], [cx - 48, top + len * 0.55],
  ], "#2a201a", 5);
};
/** striped shirt: white horizontal bands across the blue torso (adult torso
 *  spans x ~225-375, y ~560-750 in design space). */
const drawStripes = (p: Pen) => {
  for (const y of [585, 630, 675, 720]) {
    p.poly([[232, y], [368, y], [368, y + 16], [232, y + 16]], "#f4f2ea", 0);
  }
};

const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean }, fo: FrontOpts, so: SideOpts, scale = 1, roll = 0, extra?: { beard?: number; stripes?: boolean }): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const key = view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`;
  const ph = view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  const baseDraw = (p: Pen) => (view.side ? bodySide(p, who.o, s2) : bodyFront(p, who.o, f2));
  const draw = (p: Pen) => {
    baseDraw(p);
    if (!view.side) {
      if (extra?.stripes) drawStripes(p);
      if (extra?.beard) drawBeard(p, extra.beard);
    }
  };
  return {
    key, x, y, z, scale, mirror, tierKey: `${w}`, sy, ...(roll ? { roll } : {}),
    draw, size: [w, h, k],
  };
};

const CONTACT: Record<"day" | "golden" | "night" | "silver" | "storm", [number, number, number]> = {
  day: [0.2, 0.21, 0.33], golden: [0.24, 0.2, 0.33], night: [0.12, 0.12, 0.2], silver: [0.16, 0.16, 0.26], storm: [0.16, 0.17, 0.22],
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
/** ALVARENGA — fisherman: white sailor cap + blue-white striped shirt (stripes
 *  painted in person()), tan skin, dark moustache + growing beard. */
const ALVARENGA_O: Outfit = { jacket: "#2f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "cap", cap: "#f4f2ea", skin: "#c99067", moustache: "#2a201a" };
/** CÓRDOBA (22) — green shirt + brown cap, S2-S4 only. */
const CORDOBA_O: Outfit = { jacket: "#3f7a3a", pants: "#3b3f52", boots: "#4a3426", hat: "cap", cap: "#6a4a2f", skin: "#f5c9a0" };
/** beard stage by shot: S1-S2 short (1), S3 (1), S4 medium (2), S5 (3), S6-S10 long (4). */
const beardAt = (id: number): number => (id <= 3 ? 1 : id === 4 ? 2 : id === 5 ? 3 : 4);

const alvarenga = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, y: number, z: number, id: number, fo: Partial<FrontOpts> = {}) => {
  const i = 2800;
  const swaps = [HOOK_END / FPS, TWO_DAYS / FPS, ENGINE / FPS, LUCKILY / FPS, CORDOBA_WEAK / FPS, NOT_WAKE / FPS, ALONE / FPS, EAT_FISH / FPS, TURTLES_W / FPS, RAINWATER / FPS, MOONS / FPS, SHIPS / FPS, GREEN / FPS, SWAM / FPS, MARSHALL / FPS, LEFT30 / FPS, SO_TELL / FPS, CTA / FPS];
  out.places.push(person(cam, { i, o: ALVARENGA_O, okey: "alv" }, x, y, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, swaps), phase: fq(f) / 66.7 + 1.11, ...fo }, {}, 1, 0, { beard: beardAt(id), stripes: true }));
  blob(out, x, y, z);
};
const cordoba = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, y: number, z: number, fo: Partial<FrontOpts> = {}) => {
  const i = 2801;
  const lie = lieAt(f);
  if (lie > 0) {
    // v5 (verifikasi render v2: f750 tersandar 45° mata spiral, f780 HILANG
    // TOTAL — roll kartu vertikal tidak bisa menampilkan tubuh rebahan, tubuh
    // jatuh DI DALAM lambung solid): rebahan digambar kartu lieFx, bukan roll
    // Aktor. Aktor biasa disembunyikan selama f>=720.
    lieFx(f, out, cam, x, z);
    return;
  }
  const blink = lidAt(t, i, [CORDOBA_WEAK / FPS, NOT_WAKE / FPS]);
  out.places.push(person(cam, { i, o: CORDOBA_O, okey: "cor" }, x, y, z, { side: false, mirror: false },
    { mode: "stand", expr, blink, phase: fq(f) / 66.7 + 2.2, ...fo }, {}, 1, 0));
  blob(out, x, y, z);
};
/** one harbour villager / beach islander, front-facing.
 *  v4 (verifikasi render v85: 0 orang di dermaga/atol — AKAR: parameter di sini
 *  tertulis (x, z, y) sehingga panggilan villager(..., x, 0.45, z) menaruh
 *  kerumunan di y = z dermaga (-7,5) / y = z pantai (-47..-51), jauh di bawah
 *  laut. Urutan diperbaiki ke (x, y, z); panggilan tidak berubah. */
const villager = (cam: CamInfo, t: number, f: number, out: Stage, k: number, x: number, y: number, z: number, expr: Expr) => {
  const i = 2870 + k;
  out.places.push(person(cam, { i, o: townsfolk(40 + k), okey: `villager${k}` }, x, y, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, [TODAY / FPS, CTA / FPS]), phase: fq(f) / 66.7 + ((2870 + k) % 7) * 0.37 }, {}));
  blob(out, x, y, z);
};

// ---------------- fx cards ----------------
/** raw fish (silver, whole, recognisable in 1 s): body + tail + eye + gill. */
const drawFish = (p: Pen) => {
  p.poly([[210, 150], [150, 118], [80, 132], [70, 150], [80, 168], [150, 182], [210, 150]], "#c8d8e0", 6);
  p.poly([[210, 150], [252, 118], [252, 182]], "#9ab8c8", 5);
  p.dot(108, 142, 6, "#1a1a1a");
  p.arc(140, 150, 18, 22, 60, 300, 4, "#7a9ab0");
};
/** Raised-hand anchor (bodyFront `wave: 0.55`): the hand sits at design
 *  (459, 458) — 0.343 m to the character's left of the mouth, 1.117 m above
 *  the soles. The Actor card is yawed to face the camera, so the hand's world
 *  offset is (0.343·cos yaw, 1.117, −0.343·sin yaw), yaw from the camera.
 *  Props are placed AT that hand (v5: v2 put the fish/cup at the mouth,
 *  0.34 m from the hand — the hand was visibly not holding anything). */
const handAt = (cam: CamInfo, x: number, yBase: number, z: number): [number, number, number] => {
  const yaw = Math.atan2(cam.pos.x - x, cam.pos.z - z);
  return [x + 0.343 * Math.cos(yaw), yBase + 1.117, z - 0.343 * Math.sin(yaw)];
};
/** EAT: fish held by its tail in the raised hand, head at the mouth.
 *  v5: the fish NO LONGER cycles down to the chest (v2: f657 fish on the
 *  chest — the low point of the 1.5 Hz cycle); it stays at mouth height
 *  with a small ±0.03 m bob. Card 0.7 m wide so the drawn fish (0.42 m)
 *  spans from the mouth (left end) to the raised hand (right end). */
const fishFx = (f: number, out: Stage, cam: CamInfo, x: number, z: number, yBase: number, active: boolean) => {
  if (!active) return;
  const [hx, hy, hz] = handAt(cam, x, yBase, z);
  const bob = 0.03 * Math.sin((f / 30) * Math.PI * 2 * 1.5);
  const r = cam.right;
  const dx = cam.pos.x - x, dz = cam.pos.z - z, dl = Math.hypot(dx, dz) || 1;
  out.fx.push({
    key: `fish${Math.round(f / 2.5)}`, cw: 300, ch: 300,
    draw: drawFish,
    // centre 0.12 m toward the mouth from the hand (screen-left = −right),
    // nudged 0.06 m toward the camera so the card never z-fights the Actor
    x: hx - r.x * 0.12 + (dx / dl) * 0.06, y: hy - 0.04 + bob, z: hz - r.z * 0.12 + (dz / dl) * 0.06, w: 0.7, h: 0.7, soft: false,
  });
};
/** DRINK: cup IN the raised hand (v5: v2 had the cup at the mouth, the hand
 *  0.34 m away — the cup looked stuck to the face). */
const cupFx = (f: number, out: Stage, cam: CamInfo, x: number, z: number, yBase: number) => {
  const [hx, hy, hz] = handAt(cam, x, yBase, z);
  const dx = cam.pos.x - x, dz = cam.pos.z - z, dl = Math.hypot(dx, dz) || 1;
  out.fx.push({
    key: "cup", cw: 300, ch: 300,
    draw: (p) => {
      p.poly([[120, 110], [180, 110], [172, 210], [128, 210]], "#3a6ab5", 5);
      p.ell(150, 110, 30, 10, "#9fd4ff", 4);
      p.arc(180, 160, 18, 22, -70, 70, 7, "#3a6ab5");
    },
    x: hx + (dx / dl) * 0.06, y: hy - 0.02, z: hz + (dz / dl) * 0.06, w: 0.7, h: 0.7, soft: false,
  });
};
/** LYING (Córdoba S4 f720-806) — v5 REBUILD (verifikasi render v2: f750
 *  tersandar 45° mata spiral, f780 HILANG TOTAL; AKAR: (1) roll kartu vertikal
 *  −1,45 rad tidak bisa menampilkan tubuh rebahan — kartu tetap vertikal dan
 *  tubuhnya jatuh DI DALAM lambung solid (cap dek y=0,45 menutupi semua yang
 *  di bawahnya; kepala f780 tersembunyi di balik gunwale jauh); (2) mata
 *  "dazed" = spiral — blink=1 tidak menutup mata spiral (eyeKind
 *  mengecualikan spiral dari "dash").
 *  Perbaikan: kartu fx khusus yang menggambar bodyFront dengan rotasi KANVAS
 *  0 -> −90° (kepala menjauhi Alvarenga, ke kiri layar) selama f720-780,
 *  sekaligus NAIK 0,64 m supaya tubuh rebahan (garis tengah y≈0,72) berada
 *  DI ATAS cap dek 0,45; ekspresi "neutral" + blink=1 = mata TERTUTUP
 *  (garis dash), mulut garis lurus. Rotasi lewat transform KANVAS (g.rotate),
 *  bukan p.rot — bodyFront menimpa p.rot di awal (itu juga akar BLOKER S8b). */
const lieFx = (f: number, out: Stage, cam: CamInfo, x: number, z: number) => {
  const u = smooth((f - 720) / 60); // 0 (berdiri) -> 1 (rebahan)
  const ang = -u * Math.PI / 2;
  const rise = u * 0.64;
  const light = light2D(cam, false);
  out.fx.push({
    key: `lie${Math.round(f / 2.5)}`, cw: 1200, ch: 1200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // pivot = kaki (300,975) -> kanvas (720,900); rotasi −90° = kepala ke kiri
      g.translate(720, 900); g.rotate(ang); g.translate(-300, -975);
      bodyFront(p, CORDOBA_O, { mode: "stand", expr: "neutral", blink: 1, phase: fq(f) / 66.7 + 2.2, light, seed: 1 });
      g.restore();
    },
    x: x - 0.264, y: 0.74 + rise, z, w: 2.64, h: 2.64, soft: false,
  });
  // bayangan kontak di bawah tubuh rebahan (di atas cap dek 0,45)
  blob(out, x - 0.8, 0.45, z, 1.6);
};
/** SWIM (S8b): body horizontal sideways — v5 REBUILD (verifikasi render v2:
 *  hanya kepala oval raksasa melayang; AKAR: (1) p.rot di sini DITIMPA
 *  bodySide (p.rot=null di awal bodySide/bodyFront) — kartu TIDAK PERNAH
 *  berputar, tubuh tergambar tegak; (2) kanvas portrait 600x1000 dipetakan
 *  ke kartu landscape 2,2x1,3 m = regang horizontal 2,8x — kepala jadi oval
 *  lebar; (3) tubuh di bawah garis air tersembunyi.
 *  Perbaikan: kanvas LANDSCAPE 1000x600 (aspek = kartu 2,2x1,32 m), rotasi
 *  lewat transform KANVAS (g.rotate — bukan p.rot), bodyFront diputar +90°
 *  (kepala ke arah pantai / kanan layar, wajah menghadap kamera = gaya
 *  punggung, terbaca dalam 1 detik), garis-garis + janggut ikut berputar,
 *  satu lengan digambar TERANGKAT keluar air + splash di garis air. Kartu
 *  dipusatkan y=0,15 supaya kepala + bahu di atas air, tubuh di garis air. */
const swimFx = (f: number, out: Stage, x: number, z: number) => {
  const ph = (f / 30) * 1.8;
  out.fx.push({
    key: `swim${Math.round(f / 2.5)}`, cw: 1000, ch: 600,
    draw: (p) => {
      const g = p.g;
      g.save();
      // rotate the standing body +90° about its centre (300,615): head to the
      // right (toward the shore / screen-right), feet to the left.
      g.translate(500, 300); g.rotate(Math.PI / 2); g.translate(-300, -615);
      bodyFront(p, ALVARENGA_O, { mode: "stand", expr: "grin", blink: 0, phase: ph % 1, light: 0, seed: 1 });
      drawStripes(p);
      drawBeard(p, 4);
      g.restore();
      // recovery arm, raised OUT of the water: from the upper shoulder
      // (canvas ~(524,224)) up to (575,130); arm colour = bodyFront's arm mix.
      // The hanging left arm already lies on the surface; this one rises.
      p.stroke([[524, 224], [552, 175], [575, 130]], 12, mix(ALVARENGA_O.jacket, INK, 0.5));
      p.dot(575, 130, 13);
    },
    x, y: 0.15, z, w: 2.2, h: 1.32, soft: false,
  });
  // splash rings: two expanding white ellipses at the waterline
  for (let k = 0; k < 2; k++) {
    const u = ((f / 30) * 1.2 + k * 0.5) % 1;
    out.fx.push({
      key: `splash${k}${Math.round(u * 6)}`, cw: 300, ch: 300,
      draw: (p) => {
        p.ell(150, 150, 60 + u * 70, 26 + u * 22, `rgba(255,255,255,${(0.8 * (1 - u)).toFixed(2)})`, 0);
        p.ell(150, 150, 40 + u * 50, 16 + u * 16, `rgba(190,230,255,${(0.6 * (1 - u)).toFixed(2)})`, 0);
      },
      x: x - 0.4 + k * 0.8, y: 0.05, z: z + 0.2, w: 1.4, h: 0.5, soft: true,
    });
  }
};
/** foam burst where a wave hits the boat (S1/S3): white spray at the bow. */
const sprayFx = (f: number, out: Stage) => {
  const u = (f % 30) / 30;
  out.fx.push({
    key: `spray${Math.round(u * 6)}`, cw: 300, ch: 300,
    draw: (p) => {
      for (let i = 0; i < 12; i++) {
        const px = 150 + (hh(i, 3) - 0.5) * 180, py = 200 - u * 160 - hh(i, 5) * 40;
        p.dot(px, py, 4 + hh(i, 7) * 5, `rgba(255,255,255,${(0.9 * (1 - u)).toFixed(2)})`);
      }
    },
    x: 3.6, y: 0.6, z: 0, w: 1.6, h: 1.6, soft: true,
  });
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth;
  const at = alvarengaAt(f);
  const co = cordobaAt(f);
  switch (id) {
    case 1: { // HOOK: Alvarenga CU in the boat, big waves + rain, shocked
      alvarenga(cam, t, f, out, "shock", at.x, at.y, at.z, 1, { tilt: 0.06 });
      sprayFx(f, out);
      break;
    }
    case 2: { // WIDE harbour: two fishermen at the pier, crowd, houses, palms
      alvarenga(cam, t, f, out, f < 250 ? "smile" : "neutral", at.x, at.y, at.z, 2);
      cordoba(cam, t, f, out, "grin", co.x, co.y, co.z);
      PIER_CROWD.forEach(([x, z], k) => villager(cam, t, f, out, k, x, 0.45, z, k % 3 === 0 ? "grin" : "neutral"));
      break;
    }
    case 3: { // STORM: Alvarenga at the tiller, Córdoba holding the gunwale
      alvarenga(cam, t, f, out, f < ENGINE ? "shock" : "nervous", at.x, at.y, at.z, 3, { tilt: 0.1 });
      cordoba(cam, t, f, out, "nervous", co.x, co.y, co.z, { tilt: -0.12 });
      sprayFx(f, out);
      break;
    }
    case 4: { // MEDIUM calm boat: eat raw fish by hand; Córdoba weakens, lies down
      const chew = 0.04 * Math.sin((f / 30) * Math.PI * 2 * 3); // chew 3 Hz
      // v4: wave 0,55 = lengan kanan terangkat ke mulut (memegang ikan, cocok
      // dengan fishFx yang kini berlabuh di mulut).
      alvarenga(cam, t, f, out, f < CORDOBA_WEAK ? "neutral" : "nervous", at.x, at.y, at.z, 4, { tilt: chew, wave: f < 780 ? 0.55 : undefined });
      cordoba(cam, t, f, out, f < CORDOBA_WEAK ? "neutral" : f < NOT_WAKE ? "dazed" : "dazed", co.x, co.y, co.z, f < CORDOBA_WEAK ? { wave: 0.55 } : {});
      // both eat until Córdoba stops (f690); Alvarenga keeps eating
      fishFx(f, out, cam, at.x, at.z, at.y, f < 780);
      if (f < CORDOBA_WEAK) fishFx(f + 15, out, cam, co.x, co.z, co.y, true);
      break;
    }
    case 5: { // DAWN: Alvarenga alone in the half-empty boat, staring at the sea
      // v4: "dazed" = mata SPIRAL (terbaca pusing/sakit) -> "neutral" (sendu).
      alvarenga(cam, t, f, out, "neutral", at.x, at.y, at.z, 5, { look: 0.4 });
      break;
    }
    case 6: { // SURVIVAL MONTAGE (internal hard cuts by frame)
      if (f < 959) { // a: catch + eat fish by hand
        const chew = 0.04 * Math.sin((f / 30) * Math.PI * 2 * 3);
        alvarenga(cam, t, f, out, "grin", at.x, at.y, at.z, 6, { tilt: 0.12 + chew, wave: 0.55 });
        fishFx(f, out, cam, at.x, at.z, at.y, true);
      } else if (f < 1017) { // b: sea turtle macro beside the boat
        alvarenga(cam, t, f, out, "relief", at.x, at.y, at.z, 6, { tilt: 0.15, wave: 0.5 });
      } else if (f < 1051) { // c: drink rainwater / turtle blood
        alvarenga(cam, t, f, out, "relief", at.x, at.y, at.z, 6, { headTilt: -0.18, wave: 0.55 });
        cupFx(f, out, cam, at.x, at.z, at.y);
      } else if (f < 1089) { // d: full moon — POINT_UP at the moon
        alvarenga(cam, t, f, out, "relief", at.x, at.y, at.z, 6, { wave: 1, headTilt: -0.2 });
      } else { // e: big ship passes far away — WAVE, unseen
        const wv = 0.6 + 0.4 * Math.sin((f / 30) * Math.PI * 2 * 2);
        alvarenga(cam, t, f, out, "nervous", at.x, at.y, at.z, 6, { wave: wv });
      }
      break;
    }
    case 7: { // CUTAWAY: current map only — no characters
      break;
    }
    case 8: { // LAND: crane reveal, then SWIM ashore
      if (f < 1595) {
        alvarenga(cam, t, f, out, f < GREEN ? "shock" : "grin", at.x, at.y, at.z, 8, { wave: f >= GREEN ? 1 : undefined });
      } else {
        swimFx(f, out, at.x, at.z);
      }
      break;
    }
    case 9: { // FINALE golden beach: Alvarenga on the sand, boat beached, palms
      alvarenga(cam, t, f, out, f < CAME_HOME ? "relief" : "smile", at.x, at.y, at.z, 9);
      BEACH_CROWD.forEach(([x, z], k) => villager(cam, t, f, out, 60 + k, x, 0.15, z, "grin"));
      break;
    }
    case 10: { // END CARD: Alvarenga faces the camera, asks the question
      alvarenga(cam, t, f, out, f < SO_TELL ? "smile" : "grin", at.x, at.y, at.z, 10);
      BEACH_CROWD.slice(0, 2).forEach(([x, z], k) => villager(cam, t, f, out, 70 + k, x, 0.15, z, "grin"));
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
void D0; void TURTLE_POS; void KID; void fxNote; void fxStars; void RIFLEMAN; void OFFICER; void mix;
void bodySide; // v5: swimFx memakai bodyFront (bukan bodySide) — import dipertahankan
void NOV17; void TRIP; void AWAY; void FOUR_MONTHS; void ALONE; void AHEAD; void TURTLES_W;
void TURTLE_BLOOD; void FIFTEEN; void NONE_SAW; void CRAZY; void CURRENTS; void MILES6700;
void JAN30; void ISLAND; void EBON; void MARSHALL; void FIRST_PERSON; void DAYS438; void SHARE; void DAY_LAST;
void swimU;
