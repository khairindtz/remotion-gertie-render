// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 93.
// KENJI (fictional pachinko player, 30s: TEAL hoodie + white tee + jeans +
// BLACK cap — SCRIPT.md) + POLISI Jepang (blue uniform + cap + gold badge) +
// STAF PARLOR (red vest + cap) + CLERK (only a hand + white shirt sleeve,
// the "unseen hand" gag) + a CROWD of 10 parlor players (whole people,
// backs to the camera, facing their machines) + 8 night-street pedestrians
// + a CHILD'S HAND (1920s Corinth cutaway).
// Fx cards: LCD (7-7-7), pinfield macro (brass pins + falling steel balls +
// start pocket), gold prize card (macro + slot + mini travelling card),
// yen banknotes, clerk hand + yen out of the slot, ball handful, mini coin
// pile ("tiny cut"), wooden Corinth ball, police badge + red law book,
// pointing arm, prohibition pictogram, ball-tray cups for the crowd.
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): KENJI speaks with his own voice
// (Twenty); lip-sync 4.2 Hz via talkAt() — mouth OPEN only while he talks.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): every character draw is
// wrapped in apply298 v2 (toon.ts, copied unchanged from Video 91/92) and the
// pool key carries `|298`.
// GAYA DUDUK v2 (Kondo 6 Des 2026 ~17:54 WIB): KENJI duduk MENGHADAP MESIN
// (punggung ke kamera), kepala menoleh 3/4 hanya di shot yang butuh wajah
// (S1 hook, S7b reaksi, S12 dialog) — bodyBack di toon.ts.
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height).
// NUMBERS / LABELS IN FRAME ARE THE OBJECTS' OWN (story content): the LCD
// symbols (7), the gold card nominal, the prohibition pictogram — NOT video
// captions. No other text on screen.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, townsfolk, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts, mix,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01, V3,
  HOOK_END, TODAY, CTA,
  CAMP, TABLE_POS, CHAIR_POS, TENT_POS,
  KENJI_HOME, MACHINE_POS, STOOL_POS, POLICE_HOME, KENJI_POLICE, AISLE_POS,
  COUNTER_KENJI, STAFF_POS, COUNTER_POS, ALLEY_START, ALLEY_END, BOOTH_POS,
  KENJI_BOOTH, MINI_TABLE_POS, KENJI_MINI, STREET_KENJI, CORINTH_POS,
  JAKE_HOME, STOOL_HOME,
  kenjiAt, policeAt, staffAt,
  kenjiVisible, policeVisible, staffVisible,
  lcdOff, jackpotAt, pinBallAt, pocketAt, ballRainAt, knobAt,
  goldCardAt, coinCutAt, corinthBallAt, yenOutAt, kenjiTakeAt, neonAt,
  talkAt, kenjiTalking,
  crowdAt_pos, crowdCard, crowdSide, CROWD_N,
  streetAt_pos, STREET_N,
  HE_W, CRIME_W, BECAUSE_W, GAME_W, ART185_W, YEN_W, BUT_W, NOISE_W,
  RENTS_W, KNOB_W, RAIN_W, POCKET_W, SCREEN_W, JACKPOT_W, LUCKILY_W,
  UNLUCKILY_W, YEN2_W, BYLAW_W, WANTS_W, ONEPRIZE_W, INSIDE_W, TAKES_W,
  WINDOW_W, ONE_GOLD_W, PLEASE_W, HAND_W, CASH_W, THREE_W, CUT_W,
  NOBODY_W, YEAR_W, STARTED_W, ROOM_W, LAW_W, SUBSCRIBE, SHARE_LAST,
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
/** KENJI (fictional pachinko player, 30s — SCRIPT.md): TEAL hoodie + white
 *  tee (collar shows) + jeans + BLACK baseball cap. Teal #1fa88a = hero
 *  colour from the character sheet (tokoh utama). */
const KENJI_O: Outfit = { jacket: "#1fa88a", pants: "#3b5b9a", boots: "#2a2018", hat: "cap", cap: "#1a1a1a", hair: "#2a1a10", skin: "#f5c9a0", buttons: "#e8e8e8" };
/** POLISI Jepang (S3): blue uniform + dark-blue cap + gold badge (badgeFx
 *  card) + black belt. Ref: police-officer-japan.jpg. */
const POLICE_O: Outfit = { jacket: "#2563eb", pants: "#1e3a8a", boots: "#1a1a1a", hat: "cap", cap: "#1e3a8a", hair: "#2a1a10", skin: "#f5c9a0", buttons: "#facc15" };
/** STAF PARLOR (S9): red vest + black trousers + red cap. */
const STAFF_O: Outfit = { jacket: "#c0353a", pants: "#2a2a2e", boots: "#1a1a1a", hat: "cap", cap: "#8a1a20", hair: "#2a1a10", skin: "#ecd0b6", buttons: "#e8e8e8" };

const SWAPS_KENJI = [HOOK_END / FPS, BECAUSE_W / FPS, ART185_W / FPS, BUT_W / FPS, RENTS_W / FPS, RAIN_W / FPS, SCREEN_W / FPS, JACKPOT_W / FPS, LUCKILY_W / FPS, UNLUCKILY_W / FPS, BYLAW_W / FPS, ONEPRIZE_W / FPS, TAKES_W / FPS, ONE_GOLD_W / FPS, HAND_W / FPS, THREE_W / FPS, NOBODY_W / FPS, STARTED_W / FPS, LAW_W / FPS, SUBSCRIBE / FPS];
const SWAPS_POLICE = [ART185_W / FPS, YEN_W / FPS];
const SWAPS_STAFF = [BYLAW_W / FPS, WANTS_W / FPS];

/** REACH HAND targets (design units — PROBE 6 Des 2026, /tmp probe:
 *  ray kamera -> target memotong bidang kartu KENJI): titik tangan KENJI
 *  saat lengannya terulur.
 *  S1: tangan kanan memegang YEN di depan dada (yen di (-0.42,1.02,10.55));
 *  S5: tangan kanan memutar KENOP (0.22,0.9,-0.18); S8: tangan mengangkat
 *  segenggam bola (0.3,0.95,0.35). */
const REACH_S1: [number, number] = [499, 499];
const REACH_S5: [number, number] = [467, 518];
const REACH_S8: [number, number] = [454, 529];

/** KENJI, back-facing when bo is given (v2: BACK view — badan menghadap
 *  mesin/pintu, kepala menoleh 3/4 bila bo.look > 0), side profile when
 *  side=true (S9/S11/S15), front otherwise (S3). `talk` = quantized
 *  lip-sync amount (0 = mouth closed). `walk` = side march cycle. */
const kenji = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, side = false, yOff = 0, mirror = false, bo?: Partial<BackOpts>, walk = false) => {
  const at = kenjiAt(f);
  const sitting = at.mode === "sit";
  const talk = kenjiTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, SWAPS_KENJI), phase: fq(f) / 66.7 + 1.11, talk };
  const so: SideOpts = walk
    ? { mode: "march", phase: fq(f) / 15, stride: 1.0, talk }
    : { mode: "stand", phase: fq(f) / 33.3, stride: 0.9, talk };
  const bOpts: BackOpts = { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, SWAPS_KENJI), phase: fq(f) / 66.7 + 1.11, talk, ...bo };
  out.places.push(person(cam, { i, o: KENJI_O, okey: "kenji" }, x, yOff, z, { side, mirror, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** POLISI, front-facing, stern, arms at his sides. */
const police = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, yOff = 0) => {
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_POLICE), phase: fq(f) / 66.7 + 2.22, talk: 0 };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: POLICE_O, okey: "police" }, x, yOff, z, { side: false, mirror: false }, fo, so));
  blob(out, x, yOff, z);
};
/** STAF PARLOR, profile facing west (toward KENJI across the counter). */
const staff = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2960, yOff = 0) => {
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_STAFF), phase: fq(f) / 66.7 + 3.33, talk: 0 };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: STAFF_O, okey: "staff" }, x, yOff, z, { side: true, mirror: true }, fo, so));
  blob(out, x, yOff, z);
};
/** one parlor crowd member: fixed blink 0 + fixed phase so the texture pool
 *  stays stable across frames. Back-row members face their machines (north)
 *  so their BACKS are to the camera — bodyBack stand, look 0 (v2: pemain
 *  menghadap mesin, bukan kamera). Side-row members are profile. */
const crowdMember = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 3000 + k;
  const side = crowdSide(k);
  // bodySide faces +x (east) by default; west-side players (x<0) need mirror.
  const mirror = side && x < 0;
  const back = !side;
  out.places.push(person(cam, { i, o: townsfolk(k % 12), okey: `crowd${k % 12}` }, x, 0, z, { side, mirror, back },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0 }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, 0.95 + (k % 3) * 0.03));
  blob(out, x, 0, z, 0.95);
};
/** one night-street pedestrian (S15): side march, slow, various directions. */
const streetWalker = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 3100 + k;
  const mirror = k % 2 === 0;
  out.places.push(person(cam, { i, o: townsfolk((k + 4) % 12), okey: `street${k % 12}` }, x, 0, z, { side: true, mirror, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0 },
    { mode: "march", phase: fq(f) / 18 + k, stride: 0.8, talk: 0 },
    undefined, 0.95 + (k % 3) * 0.03));
  blob(out, x, 0, z, 0.95);
};

// ---------------- fx cards ----------------
/** one LCD symbol, drawn into a 120x120 cell (ref pachinko-machine-modern-
 *  front.jpg: red 7 with gold trim on the LCD). */
const drawSymbol = (g: CanvasRenderingContext2D, sym: string, cx: number, cy: number, s: number) => {
  g.save();
  g.translate(cx, cy);
  if (sym === "7") {
    g.fillStyle = "#d21f26";
    g.font = `bold ${Math.round(84 * s)}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = 6 * s; g.strokeStyle = "#e8c45a";
    g.strokeText("7", 0, 0); g.fillText("7", 0, 0);
  } else if (sym === "cherry") {
    g.fillStyle = "#d21f26";
    g.beginPath(); g.arc(-16 * s, 12 * s, 20 * s, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(16 * s, 14 * s, 20 * s, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 3 * s;
    g.beginPath(); g.arc(-16 * s, 12 * s, 20 * s, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(16 * s, 14 * s, 20 * s, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "#3a7a3a"; g.lineWidth = 4 * s;
    g.beginPath(); g.moveTo(-16 * s, -4 * s); g.quadraticCurveTo(0, -34 * s, 20 * s, -26 * s); g.stroke();
    g.beginPath(); g.moveTo(16 * s, -2 * s); g.quadraticCurveTo(24 * s, -30 * s, 20 * s, -26 * s); g.stroke();
    g.fillStyle = "#4a9a3a";
    g.beginPath(); g.ellipse(22 * s, -28 * s, 14 * s, 7 * s, -0.5, 0, Math.PI * 2); g.fill();
  } else { // lemon
    g.fillStyle = "#f2d24a";
    g.beginPath(); g.ellipse(0, 0, 26 * s, 18 * s, 0.3, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 3 * s; g.stroke();
    g.fillStyle = "#c8a24a";
    g.beginPath(); g.arc(-26 * s, -8 * s, 5 * s, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(26 * s, 8 * s, 5 * s, 0, Math.PI * 2); g.fill();
  }
  g.restore();
};
const SYMS = ["7", "cherry", "lemon"];
/** the LCD screen on the hero machine's face (S2/S5/S7/S8): three symbols
 *  from lcdOff(f, k) — slow drift while playing, fast spin in S7a, frozen
 *  7-7-7 from f871 (jackpot). The machine cabinet itself is 3D. */
const lcdFx = (f: number, out: Stage) => {
  const o0 = Math.floor(lcdOff(f, 0)) % 3, o1 = Math.floor(lcdOff(f, 1)) % 3, o2 = Math.floor(lcdOff(f, 2)) % 3;
  const blur = f >= 780 && f < 871 ? 1 : 0;
  const jack = jackpotAt(f);
  out.fx.push({
    key: `lcd|${o0}|${o1}|${o2}|${blur}|${Math.round(jack * 4)}`, cw: 360, ch: 150,
    draw: (p) => {
      const g = p.g;
      g.save();
      // screen frame (dark blue-gold, ref pachinko-machine-modern-front.jpg)
      g.fillStyle = "#1a2a4a"; g.fillRect(0, 0, 360, 150);
      g.strokeStyle = "#e8c45a"; g.lineWidth = 5; g.strokeRect(4, 4, 352, 142);
      if (jack > 0.03) {
        const gr = g.createRadialGradient(180, 75, 4, 180, 75, 190);
        gr.addColorStop(0, `rgba(255,220,120,${0.3 + 0.5 * jack})`);
        gr.addColorStop(1, "rgba(255,220,120,0)");
        g.fillStyle = gr; g.fillRect(0, 0, 360, 150);
      }
      for (let k = 0; k < 3; k++) {
        const cx = 60 + k * 120;
        g.fillStyle = "#0a1420"; g.fillRect(cx - 52, 14, 104, 122);
        g.strokeStyle = "#c8ccd2"; g.lineWidth = 3; g.strokeRect(cx - 52, 14, 104, 122);
        if (blur) {
          g.fillStyle = "rgba(210,31,38,0.6)"; g.fillRect(cx - 40, 30, 80, 18);
          g.fillStyle = "rgba(242,210,74,0.6)"; g.fillRect(cx - 40, 66, 80, 18);
          g.fillStyle = "rgba(74,200,232,0.6)"; g.fillRect(cx - 40, 102, 80, 18);
        } else {
          drawSymbol(g, SYMS[[o0, o1, o2][k]], cx, 75, 0.62);
        }
      }
      g.restore();
    },
    x: 0, y: 1.42, z: -0.26, w: 0.5, h: 0.21, soft: false,
  });
};
/** the pinfield macro (S6 + machine face in S2/S4/S5/S7/S8): round playfield
 *  with brass pins, steel balls falling (pinBallAt), start pocket at the
 *  bottom centre (green light when pocketAt=1). Ref: pachinko-playfield-
 *  modern.webp + pachinko-playfield-alt.jpg. */
const pinfieldFx = (f: number, out: Stage) => {
  const pk = pocketAt(f);
  const b0 = pinBallAt(f, 0), b1 = pinBallAt(f, 1), b2 = pinBallAt(f, 2);
  out.fx.push({
    key: `pins|${Math.round(b0 * 20)}|${Math.round(b1 * 20)}|${Math.round(b2 * 20)}|${pk}`, cw: 360, ch: 360,
    draw: (p) => {
      const g = p.g;
      g.save();
      // round playfield (cream board + gold rim)
      g.fillStyle = "#f4ead2";
      g.beginPath(); g.arc(180, 180, 172, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#c8a24a"; g.lineWidth = 8;
      g.beginPath(); g.arc(180, 180, 172, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = "#241726"; g.lineWidth = 3;
      g.beginPath(); g.arc(180, 180, 164, 0, Math.PI * 2); g.stroke();
      // brass pins: staggered rows (the ~500-pin field, read as a dense grid)
      g.fillStyle = "#c8a24a";
      for (let r = 0; r < 9; r++) {
        const y = 42 + r * 32;
        const off = r % 2 ? 16 : 0;
        for (let c = 0; c < 9; c++) {
          const x = 44 + c * 32 + off;
          if (Math.hypot(x - 180, y - 180) > 158) continue;
          g.beginPath(); g.arc(x, y, 4.5, 0, Math.PI * 2); g.fill();
          g.fillStyle = "#8a6a10";
          g.beginPath(); g.arc(x - 1, y - 1, 1.5, 0, Math.PI * 2); g.fill();
          g.fillStyle = "#c8a24a";
        }
      }
      // acrylic channels (two curved guides)
      g.strokeStyle = "rgba(120,160,200,0.5)"; g.lineWidth = 5;
      g.beginPath(); g.arc(180, 180, 120, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
      g.beginPath(); g.arc(180, 180, 70, Math.PI * 0.15, Math.PI * 0.85); g.stroke();
      // start pocket (bottom centre) — green glow when the ball drops in
      if (pk > 0) {
        const gr = g.createRadialGradient(180, 316, 2, 180, 316, 46);
        gr.addColorStop(0, "rgba(80,255,120,0.9)"); gr.addColorStop(1, "rgba(80,255,120,0)");
        g.fillStyle = gr; g.fillRect(130, 266, 100, 90);
      }
      g.fillStyle = "#2a2a30";
      g.beginPath(); g.arc(180, 316, 20, 0, Math.PI * 2); g.fill();
      g.strokeStyle = pk > 0 ? "#5aff7a" : "#c8ccd2"; g.lineWidth = 4;
      g.beginPath(); g.arc(180, 316, 20, 0, Math.PI * 2); g.stroke();
      // the falling balls (zigzag down the field)
      const ball = (u: number, r: number, col: string) => {
        if (u < 0) return;
        const y = 30 + u * 280;
        const x = 180 + Math.sin(u * Math.PI * 6) * 110 * (1 - u * 0.4);
        const bx = u >= 0.88 ? 180 : x, by = u >= 0.88 ? 316 : y;
        g.fillStyle = col;
        g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 2;
        g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.stroke();
        g.fillStyle = "rgba(255,255,255,0.7)";
        g.beginPath(); g.arc(bx - 3, by - 3, 3, 0, Math.PI * 2); g.fill();
      };
      ball(b0, 10, "#c8ccd2"); ball(b1, 9, "#a8a8b0"); ball(b2, 9, "#d8d8e0");
      g.restore();
    },
    x: 0, y: 1.0, z: -0.27, w: 0.52, h: 0.52, soft: false,
  });
};
/** steel balls raining into the tray (S7b jackpot, f874-922): silver balls
 *  falling in front of the hero machine — the jackpot paying out. */
const ballRainFx = (f: number, out: Stage) => {
  if (ballRainAt(f) <= 0) return;
  for (let i = 0; i < 14; i++) {
    const fall = (((f - 874) * 0.06 + i * 0.4) % 2.0);
    const y = 2.1 - fall;
    const x = -0.35 + (i % 7) * 0.11;
    const z = -0.05 + Math.floor(i / 7) * 0.22;
    out.fx.push({
      key: `ballrain|${i}|${Math.round(fall * 8)}`, cw: 80, ch: 80,
      draw: (p) => {
        const g = p.g;
        g.save();
        const gr = g.createRadialGradient(34, 32, 4, 40, 40, 32);
        gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.5, "#c8ccd2"); gr.addColorStop(1, "#6a6a72");
        g.fillStyle = gr; g.beginPath(); g.arc(40, 40, 30, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#3a3a42"; g.lineWidth = 3; g.beginPath(); g.arc(40, 40, 30, 0, Math.PI * 2); g.stroke();
        g.restore();
      },
      x, y, z, w: 0.09, h: 0.09, rot: f * 0.05 + i, soft: false,
    });
  }
};
/** KENJI's hand scooping a handful of steel balls (S8): cupped hand + a
 *  mound of silver balls spilling back into the tray. */
const ballHandFx = (f: number, out: Stage) => {
  const spill = f >= 993 ? smooth((f - 993) / 24) : 0;
  out.fx.push({
    key: `ballhand|${Math.round(spill * 4)}`, cw: 220, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // cupped palm (skin) + fingers curling over the balls
      g.fillStyle = "#f5c9a0";
      g.beginPath();
      g.moveTo(40, 120); g.quadraticCurveTo(110, 80, 180, 120);
      g.quadraticCurveTo(190, 160, 140, 175); g.quadraticCurveTo(80, 185, 45, 160);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      // the handful: a mound of steel balls in the palm
      for (let i = 0; i < 9; i++) {
        const bx = 70 + (i % 3) * 32, by = 108 - Math.floor(i / 3) * 22 + spill * 30;
        const gr = g.createRadialGradient(bx - 4, by - 4, 2, bx, by, 15);
        gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.5, "#c8ccd2"); gr.addColorStop(1, "#6a6a72");
        g.fillStyle = gr; g.beginPath(); g.arc(bx, by, 14, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#3a3a42"; g.lineWidth = 2; g.beginPath(); g.arc(bx, by, 14, 0, Math.PI * 2); g.stroke();
      }
      // fingers over the top
      g.fillStyle = "#f5c9a0";
      for (let i = 0; i < 3; i++) {
        g.beginPath(); g.ellipse(78 + i * 30, 88, 12, 20, 0.2, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      }
      g.restore();
    },
    x: 0.3, y: 0.95, z: 0.35, w: 0.34, h: 0.31, soft: false,
  });
};
/** the special-prize gold card in KENJI's open palm (S10 macro): small
 *  transparent plastic card, green frame, a gold sliver sealed inside +
 *  hologram strip + sparkle. Ref: special-prize-gold-5000.jpg. */
const goldCardFx = (f: number, out: Stage) => {
  const tw = 0.5 + 0.5 * Math.sin(f * 0.35);
  out.fx.push({
    key: `goldcard|${Math.round(tw * 6)}`, cw: 400, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save();
      // open palm below the card
      g.fillStyle = "#f5c9a0";
      g.beginPath();
      g.moveTo(60, 210); g.quadraticCurveTo(200, 170, 340, 210);
      g.quadraticCurveTo(350, 260, 280, 285); g.quadraticCurveTo(140, 295, 70, 260);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      // the card (transparent plastic + green frame)
      g.fillStyle = "rgba(220,240,230,0.85)";
      g.fillRect(90, 40, 220, 140);
      g.strokeStyle = "#2a8a4a"; g.lineWidth = 8; g.strokeRect(90, 40, 220, 140);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(90, 40, 220, 140);
      // gold sliver sealed inside (bright, catching the light)
      const gr = g.createRadialGradient(200, 110, 4, 200, 110, 60);
      gr.addColorStop(0, `rgba(255,240,170,${0.7 + 0.3 * tw})`);
      gr.addColorStop(1, "rgba(255,210,90,0.15)");
      g.fillStyle = gr; g.fillRect(120, 60, 160, 100);
      g.fillStyle = "#e8c45a";
      g.beginPath(); g.moveTo(170, 75); g.lineTo(230, 75); g.lineTo(230, 145); g.lineTo(170, 145); g.closePath(); g.fill();
      g.strokeStyle = "#8a6a10"; g.lineWidth = 3; g.stroke();
      g.fillStyle = "#fff2b0";
      g.beginPath(); g.moveTo(180, 85); g.lineTo(220, 85); g.lineTo(220, 100); g.lineTo(180, 100); g.closePath(); g.fill();
      // hologram strip + sparkles
      g.fillStyle = `rgba(120,200,255,${0.4 + 0.4 * tw})`;
      g.fillRect(100, 150, 200, 14);
      // fingers curling over the card's bottom edge + thumb on the side —
      // without them the palm reads as a featureless blob (stills v2 S10).
      for (let i = 0; i < 4; i++) {
        g.fillStyle = "#f5c9a0";
        g.beginPath(); g.ellipse(125 + i * 48, 182, 17, 24, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      }
      g.fillStyle = "#f5c9a0";
      g.beginPath(); g.ellipse(62, 232, 15, 22, 0.5, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      g.fillStyle = "#fff8d0";
      for (const [sx, sy] of [[120, 60], [290, 70], [130, 150], [280, 155]] as const) {
        const r = 4 + 4 * tw;
        g.beginPath(); g.moveTo(sx, sy - r); g.lineTo(sx + r * 0.3, sy - r * 0.3); g.lineTo(sx + r, sy); g.lineTo(sx + r * 0.3, sy + r * 0.3);
        g.lineTo(sx, sy + r); g.lineTo(sx - r * 0.3, sy + r * 0.3); g.lineTo(sx - r, sy); g.lineTo(sx - r * 0.3, sy - r * 0.3);
        g.closePath(); g.fill();
      }
      g.restore();
    },
    x: 7.7, y: 1.05, z: 3.2, w: 0.42, h: 0.32, soft: false,
  });
};
/** the gold card held out at the prize counter (S9): staff's hand offers it,
 *  KENJI points at it. Small version of the macro card. */
const goldCardS9Fx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "goldcard9", cw: 160, ch: 120,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "rgba(220,240,230,0.9)";
      g.fillRect(10, 10, 140, 100);
      g.strokeStyle = "#2a8a4a"; g.lineWidth = 6; g.strokeRect(10, 10, 140, 100);
      g.strokeStyle = "#241726"; g.lineWidth = 2; g.strokeRect(10, 10, 140, 100);
      g.fillStyle = "#e8c45a";
      g.beginPath(); g.moveTo(55, 35); g.lineTo(105, 35); g.lineTo(105, 85); g.lineTo(55, 85); g.closePath(); g.fill();
      g.strokeStyle = "#8a6a10"; g.lineWidth = 2; g.stroke();
      g.fillStyle = "#fff2b0"; g.fillRect(62, 42, 36, 14);
      g.restore();
    },
    x: 8.2, y: 1.1, z: 3.2, w: 0.22, h: 0.17, soft: false,
  });
};
/** yen banknotes in KENJI's hand (S1 hook + S17 finale): fanned ¥10,000
 *  notes, brown-gold. Ref: yen-banknotes-scattered.jpg. */
const yenFx = (f: number, out: Stage, x: number, y: number, z: number, w = 0.34) => {
  void f;
  out.fx.push({
    key: "yen", cw: 220, ch: 140,
    draw: (p) => {
      const g = p.g;
      g.save();
      for (let i = 0; i < 3; i++) {
        g.save();
        g.translate(110, 80); g.rotate(-0.25 + i * 0.25); g.translate(-110, -80);
        g.fillStyle = i === 1 ? "#c8a45a" : "#b8944a";
        g.fillRect(20, 35, 180, 90);
        g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(20, 35, 180, 90);
        g.fillStyle = "#8a6a2a";
        g.font = "bold 26px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText("10000", 110, 80);
        g.strokeStyle = "#6a4a1a"; g.lineWidth = 2;
        g.beginPath(); g.arc(110, 80, 34, 0, Math.PI * 2); g.stroke();
        g.restore();
      }
      g.restore();
    },
    x, y, z, w, h: w * 0.64, soft: false,
  });
};
/** the gold card sliding into the TUC slot (S12 end + S13 start). */
const goldCardSlotFx = (f: number, out: Stage) => {
  if (f >= 1482) return; // the card is gone inside the booth
  // f1410-1441: in KENJI's left hand, held out to his left-front while he
  // speaks; f1441-1470: slides from his hand into the slot; f1470-1482: in.
  const kj = kenjiAt(f);
  const handX = kj.x - 0.35, handZ = kj.z - 0.2;
  const slide = f >= 1441 ? smooth((f - 1441) / 29) : 0;
  out.fx.push({
    key: `goldslot|${Math.round(slide * 6)}`, cw: 160, ch: 120,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "rgba(220,240,230,0.95)";
      g.fillRect(10, 10, 140, 100);
      g.strokeStyle = "#2a8a4a"; g.lineWidth = 6; g.strokeRect(10, 10, 140, 100);
      g.fillStyle = "#e8c45a";
      g.beginPath(); g.moveTo(55, 35); g.lineTo(105, 35); g.lineTo(105, 85); g.lineTo(55, 85); g.closePath(); g.fill();
      g.strokeStyle = "#8a6a10"; g.lineWidth = 2; g.stroke();
      g.restore();
    },
    x: handX + (20 - handX) * slide, y: 1.05 + slide * 0.02,
    z: handZ + (-1.95 - handZ) * slide - (f >= 1470 ? ((f - 1470) / 12) * 0.08 : 0),
    w: 0.2, h: 0.15, soft: false,
  });
};
/** the clerk's hand (S13): white shirt sleeve + hand pushing yen notes out
 *  through the slot — the hand nobody ever sees (gag visual). */
const clerkHandFx = (f: number, out: Stage) => {
  const k = yenOutAt(f);
  if (k <= 0) return;
  out.fx.push({
    key: `clerkhand|${Math.round(k * 6)}`, cw: 300, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // white shirt sleeve coming down from inside the booth (top of card)
      g.fillStyle = "#f4f1ea";
      g.beginPath(); g.moveTo(110, 0); g.lineTo(190, 0); g.lineTo(185, 90); g.lineTo(115, 90); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      // the hand, palm down, holding the yen
      g.fillStyle = "#f5c9a0";
      g.beginPath(); g.ellipse(150, 105, 42, 24, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      for (let i = 0; i < 4; i++) {
        g.fillStyle = "#f5c9a0";
        g.beginPath(); g.ellipse(112 + i * 26, 128, 12, 18, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 2; g.stroke();
      }
      // the yen notes pushed out (slide with k)
      g.save();
      g.translate(0, (1 - k) * 60);
      g.fillStyle = "#c8a45a"; g.fillRect(90, 140, 120, 52);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(90, 140, 120, 52);
      g.fillStyle = "#8a6a2a"; g.font = "bold 20px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("10000", 150, 166);
      g.restore();
      g.restore();
    },
    x: 20, y: 1.0, z: -1.95, w: 0.5, h: 0.33, soft: false,
  });
};
/** KENJI's hand taking the yen from the slot (S13, f1517+). */
const kenjiHandFx = (f: number, out: Stage) => {
  const k = kenjiTakeAt(f);
  if (k <= 0) return;
  out.fx.push({
    key: `kenjihand|${Math.round(k * 6)}`, cw: 240, ch: 180,
    draw: (p) => {
      const g = p.g;
      g.save();
      // teal sleeve coming up from below (KENJI's hoodie)
      g.fillStyle = "#1fa88a";
      g.beginPath(); g.moveTo(90, 180); g.lineTo(150, 180); g.lineTo(145, 100); g.lineTo(95, 100); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      // the hand grasping the notes
      g.fillStyle = "#f5c9a0";
      g.beginPath(); g.ellipse(120, 82, 38, 22, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      for (let i = 0; i < 4; i++) {
        g.fillStyle = "#f5c9a0";
        g.beginPath(); g.ellipse(88 + i * 24, 62, 11, 16, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 2; g.stroke();
      }
      // the yen in his grip
      g.fillStyle = "#c8a45a"; g.fillRect(70, 30, 100, 44);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(70, 30, 100, 44);
      g.fillStyle = "#8a6a2a"; g.font = "bold 18px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("10000", 120, 52);
      g.restore();
    },
    x: 20, y: 0.82, z: -1.75, w: 0.4, h: 0.3, soft: false,
  });
};
/** the travelling gold card (S14): a mini gold card on the table, moving
 *  between the three mini buildings (goldCardAt 0..1). */
const miniCardFx = (f: number, out: Stage) => {
  const u = goldCardAt(f);
  const x = 16.6 + u * 1.8;
  out.fx.push({
    key: `minicard|${Math.round(u * 20)}`, cw: 120, ch: 90,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "rgba(220,240,230,0.95)";
      g.fillRect(8, 8, 104, 74);
      g.strokeStyle = "#2a8a4a"; g.lineWidth = 5; g.strokeRect(8, 8, 104, 74);
      g.fillStyle = "#e8c45a";
      g.beginPath(); g.moveTo(40, 25); g.lineTo(80, 25); g.lineTo(80, 65); g.lineTo(40, 65); g.closePath(); g.fill();
      g.strokeStyle = "#8a6a10"; g.lineWidth = 2; g.stroke();
      g.fillStyle = "#fff2b0"; g.fillRect(46, 32, 28, 10);
      g.restore();
    },
    x, y: 0.83, z: 3.78, w: 0.18, h: 0.13, flat: true, rot: 0, soft: false,
  });
};
/** the "tiny cut" coin pile (S14): a small stack of gold coins in the middle
 *  of the mini table — the window's commission. */
const coinCutFx = (f: number, out: Stage) => {
  const k = coinCutAt(f);
  if (k <= 0) return;
  out.fx.push({
    key: `coincut|${Math.round(k * 4)}`, cw: 120, ch: 100,
    draw: (p) => {
      const g = p.g;
      g.save();
      for (let i = 0; i < 5; i++) {
        const bx = 25 + (i % 3) * 35, by = 72 - Math.floor(i / 3) * 22;
        g.fillStyle = "#f5d76a";
        g.beginPath(); g.ellipse(bx, by, 27, 13, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#8a6a10"; g.lineWidth = 3; g.stroke();
      }
      g.restore();
    },
    x: 18.5, y: 0.85, z: 3.9, w: 0.34, h: 0.28, flat: true, rot: 0, soft: false,
  });
};
/** the wooden Corinth ball rolling down the board (S16). */
const corinthBallFx = (f: number, out: Stage) => {
  const u = corinthBallAt(f);
  if (u < 0) return;
  const x = -20.15 + u * 0.3;
  const y = 1.28 - u * 0.46;
  const z = 17.95 + u * 0.12;
  out.fx.push({
    key: `corinthball|${Math.round(u * 20)}`, cw: 80, ch: 80,
    draw: (p) => {
      const g = p.g;
      g.save();
      const gr = g.createRadialGradient(34, 32, 4, 40, 40, 32);
      gr.addColorStop(0, "#e8cfa4"); gr.addColorStop(0.6, "#a8724a"); gr.addColorStop(1, "#6a4a2a");
      g.fillStyle = gr; g.beginPath(); g.arc(40, 40, 30, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(40, 40, 30, 0, Math.PI * 2); g.stroke();
      g.restore();
    },
    x, y, z, w: 0.09, h: 0.09, soft: false,
  });
};
/** a child's hand launching the wooden ball (S16 cutaway, sepia). */
const childHandFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "childhand", cw: 200, ch: 160,
    draw: (p) => {
      const g = p.g;
      g.save();
      // small hand, index finger flicking the ball
      g.fillStyle = "#f5c9a0";
      g.beginPath(); g.ellipse(100, 90, 46, 30, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      for (let i = 0; i < 4; i++) {
        g.fillStyle = "#f5c9a0";
        g.beginPath(); g.ellipse(62 + i * 26, 62, 11, 18, -0.3, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 2; g.stroke();
      }
      // cuff of a 1920s child's shirt
      g.fillStyle = "#fdf8ec";
      g.fillRect(60, 118, 80, 26);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(60, 118, 80, 26);
      g.restore();
    },
    x: -20, y: 0.9, z: 18.6, w: 0.32, h: 0.26, soft: false,
  });
};
/** the police badge (S3): gold star on the blue uniform. */
const badgeFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "badge", cw: 80, ch: 80,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#facc15";
      g.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
        const x = 40 + Math.cos(a) * 30, y = 40 + Math.sin(a) * 30;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.closePath(); g.fill();
      g.strokeStyle = "#8a6a10"; g.lineWidth = 3; g.stroke();
      g.fillStyle = "#c89a1a"; g.beginPath(); g.arc(40, 40, 10, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    x: -5.35, y: 0.92, z: 2.65, w: 0.12, h: 0.12, soft: false,
  });
};
/** the red law book in the policeman's hand (S3): thick, plain red cover —
 *  NO readable text (skill: tanpa teks di frame). */
const lawBookFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "lawbook", cw: 140, ch: 180,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#8a1a20"; g.fillRect(15, 10, 110, 160);
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(15, 10, 110, 160);
      g.fillStyle = "#c0353a"; g.fillRect(22, 10, 96, 160);
      g.strokeStyle = "#e8c45a"; g.lineWidth = 3;
      g.strokeRect(30, 22, 80, 136);
      g.fillStyle = "#e8c45a"; g.fillRect(30, 22, 80, 6); g.fillRect(30, 158, 80, 6);
      // plain gold band, no title text
      g.fillStyle = "#e8c45a"; g.fillRect(52, 80, 36, 10);
      g.restore();
    },
    x: -5.25, y: 0.88, z: 2.65, w: 0.26, h: 0.33, soft: false,
  });
};
/** a pointing arm (S3: KENJI points at the law book; S9: KENJI points at the
 *  gold card). Sleeve + forearm + pointing finger, camera-facing card. */
const pointArmFx = (f: number, out: Stage, x: number, y: number, z: number, rot: number) => {
  void f;
  out.fx.push({
    key: `point|${x}|${rot}`, cw: 240, ch: 120,
    draw: (p) => {
      const g = p.g;
      g.save();
      // teal sleeve + forearm
      g.fillStyle = "#1fa88a";
      g.beginPath(); g.moveTo(10, 40); g.lineTo(150, 30); g.lineTo(150, 80); g.lineTo(10, 90); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      // hand + pointing finger
      g.fillStyle = "#f5c9a0";
      g.beginPath(); g.ellipse(165, 55, 26, 20, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      g.fillStyle = "#f5c9a0";
      g.beginPath(); g.ellipse(205, 52, 26, 9, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      g.restore();
    },
    x, y, z, w: 0.42, h: 0.21, rot, soft: false,
  });
};
/** the prohibition pictogram on the parlor back wall (S3): white board,
 *  red circle-slash over a black die — NO text. */
const pictogramFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "pictogram", cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#fdf8ec"; g.fillRect(6, 6, 188, 188);
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(6, 6, 188, 188);
      // black die
      g.fillStyle = "#1a1a22";
      g.beginPath(); g.arc(100, 105, 52, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#fdf8ec";
      for (const [dx, dy] of [[-22, -22], [22, -22], [0, 0], [-22, 22], [22, 22]] as const) {
        g.beginPath(); g.arc(100 + dx, 105 + dy, 9, 0, Math.PI * 2); g.fill();
      }
      // red circle-slash
      g.strokeStyle = "#d21f26"; g.lineWidth = 14;
      g.beginPath(); g.arc(100, 100, 78, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.moveTo(45, 155); g.lineTo(155, 45); g.stroke();
      g.restore();
    },
    x: -5, y: 2.2, z: -7.9, w: 0.9, h: 0.9, soft: false,
  });
};
/** crowd props: a ball tray cup at the player's side (back row) so the crowd
 *  reads as PLAYING, not standing dolls. */
const crowdPropFx = (f: number, out: Stage, k: number, x: number, z: number) => {
  void f;
  const kind = crowdCard(k);
  if (kind !== "CUP") return;
  const backRow = !crowdSide(k);
  out.fx.push({
    key: `crowd|cup|${k % 2}`, cw: 120, ch: 140,
    draw: (p) => {
      const g = p.g;
      g.save();
      // red ball tray with steel balls
      g.fillStyle = "#c0353a";
      g.beginPath(); g.moveTo(20, 60); g.lineTo(100, 60); g.lineTo(92, 130); g.lineTo(28, 130); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      for (let i = 0; i < 3; i++) {
        const gr = g.createRadialGradient(48 + i * 22 - 3, 50, 2, 48 + i * 22, 54, 12);
        gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.6, "#c8ccd2"); gr.addColorStop(1, "#6a6a72");
        g.fillStyle = gr;
        g.beginPath(); g.arc(48 + i * 22, 54, 11, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#3a3a42"; g.lineWidth = 2; g.stroke();
      }
      g.restore();
    },
    x: backRow ? x + 0.38 : x + 0.15, y: 0.95, z: backRow ? z - 0.05 : z + 0.2, w: 0.24, h: 0.28, soft: false,
  });
};
/** the gold card in KENJI's hand while he walks the alley (S11): small,
 *  held at his front (camera side). */
const goldCardWalkFx = (f: number, out: Stage, x: number, z: number) => {
  void f;
  out.fx.push({
    key: "goldwalk", cw: 160, ch: 120,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "rgba(220,240,230,0.95)";
      g.fillRect(10, 10, 140, 100);
      g.strokeStyle = "#2a8a4a"; g.lineWidth = 6; g.strokeRect(10, 10, 140, 100);
      g.fillStyle = "#e8c45a";
      g.beginPath(); g.moveTo(55, 35); g.lineTo(105, 35); g.lineTo(105, 85); g.lineTo(55, 85); g.closePath(); g.fill();
      g.strokeStyle = "#8a6a10"; g.lineWidth = 2; g.stroke();
      g.restore();
    },
    x: x + 0.25, y: 0.65, z: z + 0.2, w: 0.14, h: 0.11, soft: false,
  });
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void mix; void D0; void SHOTS; void easeOutBack;
  void HE_W; void CRIME_W; void BECAUSE_W; void GAME_W; void ART185_W; void YEN_W;
  void BUT_W; void NOISE_W; void RENTS_W; void KNOB_W; void RAIN_W; void POCKET_W;
  void SCREEN_W; void JACKPOT_W; void LUCKILY_W; void UNLUCKILY_W; void YEN2_W;
  void BYLAW_W; void WANTS_W; void ONEPRIZE_W; void INSIDE_W; void TAKES_W;
  void WINDOW_W; void ONE_GOLD_W; void PLEASE_W; void HAND_W; void CASH_W;
  void THREE_W; void CUT_W; void NOBODY_W; void YEAR_W; void STARTED_W;
  void ROOM_W; void LAW_W; void SUBSCRIBE; void SHARE_LAST;
  void CAMP; void TABLE_POS; void CHAIR_POS; void TENT_POS;
  void KENJI_HOME; void MACHINE_POS; void STOOL_POS; void POLICE_HOME; void KENJI_POLICE;
  void AISLE_POS; void COUNTER_KENJI; void STAFF_POS; void COUNTER_POS;
  void ALLEY_START; void ALLEY_END; void BOOTH_POS; void KENJI_BOOTH;
  void MINI_TABLE_POS; void KENJI_MINI; void STREET_KENJI; void CORINTH_POS;
  void JAKE_HOME; void STOOL_HOME;
  void neonAt; void knobAt;
  const kj = kenjiAt(f), po = policeAt(f), st = staffAt(f);
  const kenjiHere = kenjiVisible(f), policeHere = policeVisible(f), staffHere = staffVisible(f);
  const crowd = (n: number, exprs: Expr[]) => {
    for (let k = 0; k < n; k++) {
      const [x, z] = crowdAt_pos(k);
      crowdMember(cam, f, out, k, x, z, exprs[k % exprs.length]);
      crowdPropFx(f, out, k, x, z);
    }
  };
  const street = (n: number, exprs: Expr[]) => {
    for (let k = 0; k < n; k++) {
      const [x, z] = streetAt_pos(k);
      streetWalker(cam, f, out, k, x, z, exprs[k % exprs.length]);
    }
  };
  switch (id) {
    case 1: { // HOOK: LOW CU — KENJI BIG (60-70%+), BACK 3/4 to camera, head
      // turned 3/4 (face + thin smile read), right hand holding YEN at his
      // chest; glass door + neon sign behind him. First word "He" at f0.
      if (kenjiHere) kenji(cam, t, f, out, f < 53 ? "neutral" : "grin", kj.x, kj.z, 2900, false, kj.y, false, { look: 0.85, reach: 1, reachHand: REACH_S1 });
      yenFx(f, out, -0.42, 1.02, 10.55);
      break;
    }
    case 2: { // MEDIUM 3/4 — KENJI standing at the hero machine, BACK to
      // camera, head turned 3/4, hand on the launch knob; machine face
      // (LCD + pinfield) + crowd behind at their machines.
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, false, kj.y, false, { look: 0.85, reach: 1, reachHand: REACH_S5 });
      lcdFx(f, out);
      pinfieldFx(f, out);
      crowd(8, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 3: { // LOW MEDIUM TWO-SHOT — POLISI (stern, red law book in hand)
      // + KENJI (innocent, pointing at the book); prohibition pictogram on
      // the back wall behind them.
      if (policeHere) police(cam, t, f, out, "stern", po.x, po.z, 2950, po.y);
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, false, kj.y);
      lawBookFx(f, out);
      badgeFx(f, out);
      pointArmFx(f, out, -4.75, 1.05, 2.8, Math.PI);
      pictogramFx(f, out);
      break;
    }
    case 4: { // WIDE parlor — KENJI small walking north down the aisle
      // (back view, slow drift), 10 players at their machines, rows of
      // machines + neon + carpet.
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, false, kj.y, false, { look: 0 });
      lcdFx(f, out);
      pinfieldFx(f, out);
      crowd(10, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 5: { // MEDIUM 3/4 — KENJI seated on the STOOL (visible + contact),
      // BACK to camera, right hand turning the LAUNCH KNOB; steel balls in
      // the tray; crowd behind.
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, false, kj.y, false, { look: 0, reach: 1, reachHand: REACH_S5 });
      lcdFx(f, out);
      pinfieldFx(f, out);
      crowd(6, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 6: { // MACRO pinfield — brass pins + falling steel balls, one ball
      // drops into the start pocket (green light). No KENJI in this shot.
      pinfieldFx(f, out);
      break;
    }
    case 7: { // CU LCD 7-7-7 -> hard cut at f874 to CU of KENJI's face
      // (shock-happy, head turned 3/4, body at the machine) + ball rain.
      if (f < 874) {
        lcdFx(f, out);
        pinfieldFx(f, out);
      } else {
        lcdFx(f, out); // 7-7-7 frozen behind him, above his head
        if (kenjiHere) kenji(cam, t, f, out, "shock", kj.x, kj.z, 2900, false, kj.y, false, { look: 0.85 });
        ballRainFx(f, out);
      }
      break;
    }
    case 8: { // MEDIUM — KENJI seated, back to camera, tray FULL of steel
      // balls (3D mound); his hand scoops a handful (ballHandFx); expression
      // changes at "Unluckily" (grin -> nervous).
      if (kenjiHere) kenji(cam, t, f, out, f < UNLUCKILY_W ? "grin" : "nervous", kj.x, kj.z, 2900, false, kj.y, false, { look: 0, reach: 1, reachHand: REACH_S8 });
      lcdFx(f, out);
      pinfieldFx(f, out);
      ballHandFx(f, out);
      break;
    }
    case 9: { // MEDIUM 3/4 prize counter — KENJI (profile east) + STAFF
      // (profile west) + rice cooker + prizes on the counter; KENJI shakes
      // his head and points at the little gold card in the staff's hand.
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, true, kj.y, false);
      if (staffHere) staff(cam, t, f, out, "neutral", st.x, st.z, 2960, st.y);
      goldCardS9Fx(f, out);
      pointArmFx(f, out, 7.9, 1.05, 3.2, 0);
      break;
    }
    case 10: { // MACRO gold card in KENJI's palm (sparkle + bloom).
      // KENJI's body stays out of the macro frame — hand + card only.
      goldCardFx(f, out);
      break;
    }
    case 11: { // TRACKING SIDE — KENJI WALKS east along the night alley
      // (walk cycle, profile march), gold card in his hand; neon parallax.
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, true, kj.y, false, undefined, true);
      goldCardWalkFx(f, out, kj.x, kj.z);
      break;
    }
    case 12: { // MEDIUM dialog KENJI (lip-sync 4.2 Hz) at the TUC booth —
      // back 3/4 + head turned 3/4 so the talking mouth reads; at the end
      // his hand slides the gold card into the slot.
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, false, kj.y, false, { look: 0.85 });
      // left arm holds the card out to his left-front while he speaks
      // (f1412 "One" .. f1441, when the card starts sliding into the slot).
      if (f >= 1412 && f < 1441) pointArmFx(f, out, kj.x - 0.15, 1.05, kj.z - 0.2, Math.PI);
      goldCardSlotFx(f, out);
      break;
    }
    case 13: { // CU SLOT — card goes in, 0.5 s of silence, the CLERK's hand
      // (white sleeve, no face) pushes YEN out, KENJI's hand takes it.
      goldCardSlotFx(f, out);
      clerkHandFx(f, out);
      kenjiHandFx(f, out);
      break;
    }
    case 14: { // HIGH ANGLE MEDIUM — living diagram: three mini buildings
      // on the table, the gold card travelling 1->2->3, the "tiny cut" coin
      // pile in the middle; KENJI small at the south edge pointing.
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, false, kj.y, false, { look: 0 });
      miniCardFx(f, out);
      coinCutFx(f, out);
      break;
    }
    case 15: { // HIGH ANGLE WIDE — Tokyo night street from above: neon
      // parlor facades + lit windows + cars + pedestrians; KENJI small on
      // the sidewalk, walking with the cash.
      if (kenjiHere) kenji(cam, t, f, out, "neutral", kj.x, kj.z, 2900, true, kj.y, false, undefined, true);
      street(8, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 16: { // CUTAWAY TOP-DOWN — 1920s Corinth board on the wooden
      // table, sepia light; a CHILD'S HAND launches one wooden ball.
      corinthBallFx(f, out);
      childHandFx(f, out);
      break;
    }
    case 17: { // FINALE slow push-in CU — KENJI from BEHIND (full back),
      // walking slowly away down the golden neon street, yen in his right
      // hand; CTA VOICE over this scene, no UI.
      if (kenjiHere) kenji(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", kj.x, kj.z, 2900, false, kj.y, false, { look: 0 });
      yenFx(f, out, -19.7, 0.95, 2.6, 0.3);
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
