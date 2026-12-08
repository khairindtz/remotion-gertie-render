// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 107.
// RAKA (the jockey, protagonist — yellow silks + red cap, quiff face, voice
// Twenty, dialog S3 + S11) + TOMMY (sceptical rival trainer, lead host — fedora
// khaki + field jacket olive + rust scarf, voice briggs, dialog S4 + S7 + S13)
// + RIVAL JOCKEY (red silks + green cap, no dialog) + 2 BACKGROUND JOCKEYS
// (blue/pink silks) + 30 GRANDSTAND SPECTATORS (1890s dress: bowlers, straw
// hats, long dresses) + 6+ JOCKEYS crowding Raka in S14. ALL people — leads,
// riders, crowds — are the SAME 2.98D stickman cards (Kondo 8 Des 2026 ~06:11
// WIB: no exceptions, not even background). The HORSES are 3D volumetric
// (world.ts/buildRandom.ts); the riders sit ON them (yOff 0.95, mode "sit" —
// the card's legs hide behind the horse's near side from the south camera,
// so the rider reads as sitting IN the saddle, feet at the stirrups).
// Fx cards: hoof dust (S6/S8-S12), mirror glints (S1/S10), the riding crop
// (S11), handshake sparkle (S13), the folding hand (S15 macro). Cards live on
// the NOINK layer so the world ink pass never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): RAKA + TOMMY speak with their own
// voices (Twenty / briggs); lip-sync 4.2 Hz via talkAt() — the mouth is OPEN
// only while they talk, CLOSED otherwise (toon.ts talk opt).
// DUO WAJIB (Kondo 7 Des 2026 ~22:22/22:23/22:25 WIB): TOMMY + RAKA appear in
// EVERY video, their names are SPOKEN, they DEBATE the fact (3 exchanges).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): every character draw is
// wrapped in apply298 v2 (toon.ts) and the pool key carries `|298`.
// TOMMY v3 (fedora + field jacket, DISETUJUI Kondo 7 Des ~23:07 WIB) + RAKA v2
// (quiff) vendored into toon.ts; the jockey silks are an outfit swap on the
// same Raka face (skin/quiff/brows unchanged).
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (tegas/kaget/panik/senyum).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan (Raka's hands on the reins; the crop in his hand;
// the folding hand grips the mirror arm). Nobody sits facing the camera
// except the riders (they face the camera because the horse runs across it —
// the template messenger precedent). S18 RAKA + TOMMY stand with their BACKS
// to the camera (full back, heads not turned).
// No text on screen anywhere (the mirror glasses are a 3D prop in world.ts —
// the words are VOICE).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts, mix, TOMMY_MAIN,
  fxBurst,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01,
  HOOK_END, TODAY, CTA,
  CAMP, TABLE_POS, CHAIR_POS, TENT_POS, CALENDAR_POS, SURFACE, TEXAS, MOUTH,
  RAKA_HOME, TOMMY_HOME, FINISH_X, GATE_X, LANE_Z, RIDER_Z_OFF,
  rakaAt, tommyAt, rivalAt, bgJockeyAt,
  rakaVisible, tommyVisible, rivalVisible, bgJockeyVisible, jockeyCrowdVisible,
  horseAt, dustAt, reflectionAt, carAt,
  talkAt, rakaTalking, tommyTalking,
  crowdAt_pos, crowdCard, crowdSide, crowdPirate, CROWD_N, CROWD_JOCKEYS,
  THE_W, MIRROR_W, BOSTON_W, TOP_W, RAKA1_W, RAKA1_END, TOMMY1_W, TOMMY1_END,
  BUT_W, REINS_W, ONE_W, LOSE_W, TOMMY2_W, TOMMY2_END, GATES_W, SHOOK_W,
  HALFWAY_W, WIDE_W, RAKA2_W, PUSH_W, RAKA3_W, RAKA3_END, CROSSED_W, FEET_W,
  TOMMY3_W, TOMMY3_END, LUCKILY_W, MONDAY_W, INSIDE_W, BEHIND_W, THINK_W,
  AROUND_W, THIRTEEN_W, HUNDRED_W, NEXT_W, SUBSCRIBE, SHARE_LAST,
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
/** RAKA (jockey, protagonist) + TOMMY (rival trainer, lead host) —
 *  the APPROVED character defs, vendored into toon.ts (TOMMY_MAIN v3 +
 *  RAKA v2). Wajah JANGAN diubah — the jockey outfit is a costume swap on
 *  the SAME Raka face (skin/quiff/brows). */
const TOMMY_O = TOMMY_MAIN;
/** RAKA JOCKEY (ref 01 lithograph "A Fast Heat" + ref 11 silks): bright
 *  YELLOW silks, RED cap, white breeches, black boots — the leading jockey. */
const RAKA_JOCKEY_O: Outfit = {
  jacket: "#f2c200", pants: "#f7f5ef", boots: "#14100f",
  hat: "cap", cap: "#c0353a", skin: "#ffe2c2",
  shirt: "#f7f5ef", buttons: "#c0353a", shine: true,
};
const RAKA_O = RAKA_JOCKEY_O;
/** RIVAL JOCKEY (red silks + green cap, no dialog). Ref 01: the red-jacketed
 *  rider behind the leader. */
const RIVAL_O: Outfit = {
  jacket: "#c0353a", pants: "#f7f5ef", boots: "#14100f",
  hat: "cap", cap: "#2f7a3a", skin: "#f5c9a0",
  shirt: "#f7f5ef", buttons: "#f2c200", shine: true,
};
/** BACKGROUND JOCKEYS (blue + pink silks, ref 01/11). */
const BG_JOCKEY_O: Outfit[] = [
  { jacket: "#2f5fb5", pants: "#f7f5ef", boots: "#14100f", hat: "cap", cap: "#e8b820", skin: "#ecd0b6", shirt: "#f7f5ef", buttons: "#f2c200", shine: true },
  { jacket: "#d9758a", pants: "#f7f5ef", boots: "#14100f", hat: "cap", cap: "#2f5fb5", skin: "#c99067", shirt: "#f7f5ef", buttons: "#2f5fb5", shine: true },
];
/** S14 JOCKEY CROWD silks (varied, all 2.98D): yellow/red/blue/pink/green. */
const CROWD_SILKS_O: Outfit[] = [
  RAKA_JOCKEY_O, RIVAL_O, BG_JOCKEY_O[0], BG_JOCKEY_O[1],
  { jacket: "#3f8f3c", pants: "#f7f5ef", boots: "#14100f", hat: "cap", cap: "#f2c200", skin: "#ffe2c2", shirt: "#f7f5ef", shine: true },
  { jacket: "#7b5ac9", pants: "#f7f5ef", boots: "#14100f", hat: "cap", cap: "#c0353a", skin: "#f5c9a0", shirt: "#f7f5ef", shine: true },
];
/** GRANDSTAND SPECTATORS, 1890s dress (refs 07-08: Chantilly + Chicago Derby
 *  crowds — bowlers, straw boaters, long dresses, dark suits). */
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

const SWAPS_RAKA = [THE_W / FPS, MIRROR_W / FPS, BOSTON_W / FPS, RAKA1_W / FPS, RAKA1_END / FPS, RAKA2_W / FPS, PUSH_W / FPS, RAKA3_W / FPS, RAKA3_END / FPS, CROSSED_W / FPS, LUCKILY_W / FPS, INSIDE_W / FPS, THINK_W / FPS, NEXT_W / FPS, SUBSCRIBE / FPS];
const SWAPS_TOMMY = [BUT_W / FPS, REINS_W / FPS, ONE_W / FPS, LOSE_W / FPS, TOMMY1_W / FPS, TOMMY1_END / FPS, TOMMY2_W / FPS, TOMMY2_END / FPS, TOMMY3_W / FPS, TOMMY3_END / FPS, LUCKILY_W / FPS, NEXT_W / FPS, SUBSCRIBE / FPS];
const SWAPS_RIVAL = [GATES_W / FPS, SHOOK_W / FPS, HALFWAY_W / FPS, WIDE_W / FPS, CROSSED_W / FPS, FEET_W / FPS];
const SWAPS_CROWD = [GATES_W / FPS, HALFWAY_W / FPS, CROSSED_W / FPS, LUCKILY_W / FPS, MONDAY_W / FPS];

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
/** RAKA RIDING (S1? no — S6/S8-S12): the jockey card sits ON the 3D horse
 *  (mode "sit", yOff 0.95 — the card's legs hide behind the horse's near
 *  side from the south camera, so he reads as sitting IN the saddle, feet
 *  at the stirrups). Front view (the template messenger precedent): his
 *  face + the mirror glasses stay readable while the horse gallops across.
 *  No blob — the 3D horse casts the shadow. `wave` = right arm raised
 *  (S11: the riding crop). `talk` = quantized lip-sync (RAKA talks in S11,
 *  Twenty — mouth "O" only while he talks). */
const rakaRide = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, wave?: number) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: "sit", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: "stand", talk };
  out.places.push(person(cam, { i, o: RAKA_O, okey: "raka" }, x, 0.95, z, { side: false, mirror: false }, fo, so));
};
/** RIVAL JOCKEY (red silks + green cap, no dialog): mounted (yOff 0.95) in
 *  S5/S6/S8-S12, on foot in S14. Glances back + panic while his stride
 *  breaks (S6/S9), shocked at the finish (S12-S13). */
const rival = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2980, yOff = 0.95) => {
  const sit = yOff > 0;
  const fo: FrontOpts = { mode: sit ? "sit" : "stand", expr, blink: lidAt(t, i, SWAPS_RIVAL), phase: fq(f) / 66.7 + 3.33, talk: 0 };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: RIVAL_O, okey: "rival" }, x, yOff, z, { side: false, mirror: false }, fo, so));
  if (!sit) blob(out, x, 0, z);
};
/** BACKGROUND JOCKEY (lanes 2-3, blue/pink silks): mounted in S6/S8-S12,
 *  on foot in S14. */
const bgJockey = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, lane: number, i = 2981, yOff = 0.95) => {
  const sit = yOff > 0;
  const o = BG_JOCKEY_O[lane - 2];
  const fo: FrontOpts = { mode: sit ? "sit" : "stand", expr, blink: lidAt(t, i + lane, SWAPS_CROWD), phase: fq(f) / 66.7 + 4.44, talk: 0 };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i: i + lane, o, okey: `bgJockey${lane}` }, x, yOff, z, { side: false, mirror: false }, fo, so));
  if (!sit) blob(out, x, 0, z);
};
/** one grandstand spectator: fixed blink 0 + fixed phase so the texture
 *  pool stays stable across frames (no per-frame redraw churn). Spectators
 *  stand ON their tier (yOff = tier top from crowdAt_pos); the blob sits on
 *  the same tier. All whole, all doing something (cheering / gasping /
 *  waving). 1890s dress via spectatorLady (bonnet + dress on odd k). */
const spectator = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, y: number, expr: Expr, wave?: number) => {
  const i = 3000 + k;
  const side = k % 4 === 1;
  const mirror = side && x < 0;
  out.places.push(person(cam, { i, o: spectatorLady(k), okey: `spec${k % 6}` }, x, y, z, { side, mirror, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0, ...(wave !== undefined ? { wave } : {}) }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, 0.95 + (k % 3) * 0.03));
  blob(out, x, y, z, 0.95);
};
/** one S14 jockey crowding Raka (varied silks, all 2.98D): stands on foot,
 *  leaning in, amazed. */
const jockeyCrowdMember = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 3100 + k;
  const o = CROWD_SILKS_O[k % CROWD_SILKS_O.length];
  out.places.push(person(cam, { i, o, okey: `crowdSilk${k % CROWD_SILKS_O.length}` }, x, 0, z, { side: k % 2 === 0, mirror: false, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 5) * 0.4, talk: 0 }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 5) * 0.4, look: 0 }, 0.95));
  blob(out, x, 0, z, 0.95);
};

// ---------------- fx cards ----------------
/** the riding crop RAKA raises in S11 (whip up, shouting "Push!"): a thin
 *  dark crop with a leather handle + wrist loop, held at his raised hand. */
const whipFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  void f;
  out.fx.push({
    key: "whip", cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.translate(100, 100); g.rotate(-0.6);
      g.strokeStyle = "#3a2418"; g.lineWidth = 7; g.lineCap = "round";
      g.beginPath(); g.moveTo(-70, 0); g.lineTo(70, 0); g.stroke();
      g.strokeStyle = "#8a5a2a"; g.lineWidth = 12;
      g.beginPath(); g.moveTo(-70, 0); g.lineTo(-45, 0); g.stroke();
      g.strokeStyle = "#3a2418"; g.lineWidth = 4;
      g.beginPath(); g.arc(-78, 0, 12, 0, Math.PI * 2); g.stroke();
      g.restore();
    },
    x, y, z, w: 0.5, h: 0.5, rot: 0.3, soft: false,
  });
};
/** mirror glint (S1 hook + S10 reflection): a white star flash on the
 *  glasses — the "aha" sparkle that sells the mirror idea. */
const glintFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  out.fx.push({
    key: `glint|${f % 8}`, cw: 200, ch: 200,
    draw: (p) => fxBurst(p, (f % 24) / 24, "#ffffff", 4, 20, 90),
    x, y, z, w: 0.35, h: 0.35, soft: false,
  });
};
/** horse-hoof dust (S9) + ruin dust (S12): soft tan puffs, billboarded. */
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
    x, y, z, w: big ? 6 : 1.6, h: big ? 4 : 1.0, soft: true,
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
  void HOOK_END; void TODAY; void CTA;
  void CAMP; void TABLE_POS; void CHAIR_POS; void TENT_POS; void CALENDAR_POS;
  void SURFACE; void TEXAS; void MOUTH; void RAKA_HOME; void TOMMY_HOME;
  void FINISH_X; void GATE_X; void LANE_Z;
  void THE_W; void MIRROR_W; void BOSTON_W; void TOP_W; void RAKA1_W;
  void RAKA1_END; void TOMMY1_W; void TOMMY1_END; void BUT_W; void REINS_W;
  void ONE_W; void LOSE_W; void TOMMY2_W; void TOMMY2_END; void GATES_W;
  void SHOOK_W; void HALFWAY_W; void WIDE_W; void RAKA2_W; void PUSH_W;
  void RAKA3_W; void RAKA3_END; void CROSSED_W; void FEET_W; void TOMMY3_W;
  void TOMMY3_END; void LUCKILY_W; void MONDAY_W; void INSIDE_W; void BEHIND_W;
  void THINK_W; void AROUND_W; void THIRTEEN_W; void HUNDRED_W; void NEXT_W;
  void SUBSCRIBE; void SHARE_LAST;
  void reflectionAt; void carAt; void dustAt;
  void crowdPirate; void crowdCard; void crowdSide; void CROWD_N;
  const rk = rakaAt(f), tm = tommyAt(f), rv = rivalAt(f);
  const rakaHere = rakaVisible(f), tommyHere = tommyVisible(f), rivalHere = rivalVisible(f);
  const bgHere = bgJockeyVisible(f), crowdHere = jockeyCrowdVisible(f);
  /** the grandstand crowd: 50 spectators on 5 tiers (crowdAt_pos gives
   *  [x, z, tierTopY]); cheering in S8/S12, gasping at the finish. */
  const grandstand = (n: number, exprs: Expr[], waveK = -1) => {
    for (let k = 0; k < n; k++) {
      const [x, z, y] = crowdAt_pos(k);
      spectator(cam, f, out, k, x, z, y, exprs[k % exprs.length], k === waveK ? 1 : undefined);
    }
  };
  /** the four riders in the race (lanes 0-3), in riding order.
   *  Mounted riders sit RIDER_Z_OFF toward the camera (south) of the horse
   *  centre so their legs hang beside the near flank, boots at the stirrups
   *  — NOT hidden behind the horse body (stills v1: legs invisible). */
  const riders = (exprRaka: Expr, exprRival: Expr, exprBg: Expr, waveRaka?: number) => {
    if (rakaHere) rakaRide(cam, t, f, out, exprRaka, rk.x, rk.z + RIDER_Z_OFF, 2900, waveRaka);
    if (rivalHere) rival(cam, t, f, out, exprRival, rv.x, rv.z + (rv.y > 0 ? RIDER_Z_OFF : 0), 2980, rv.y);
    if (bgHere) {
      for (const lane of [2, 3]) {
        const b = bgJockeyAt(f, lane);
        bgJockey(cam, t, f, out, exprBg, b.x, b.z + (b.y > 0 ? RIDER_Z_OFF : 0), lane, 2981, b.y);
      }
    }
  };
  /** hoof dust behind Raka's horse while galloping. */
  const hoofDust = () => {
    const h = horseAt(f, 0);
    if (h) dustFx(f, out, h.x - 1.2, 0.35, h.z, false);
  };
  switch (id) {
    case 1: { // HOOK: LOW CU — RAKA BIG (60-70%), grinning, mirror glasses
      // ON his face (3D prop in world.ts) + glint star; his dark bay horse
      // stands behind his shoulder; the grandstand crowd behind.
      if (rakaHere) raka(cam, t, f, out, f < 70 ? "grin" : "neutral", rk.x, rk.z, 2900, rk.y);
      glintFx(f, out, rk.x + 0.12, 1.18, rk.z + 0.15); // on the glasses (face centre 1.12 m)
      grandstand(20, ["smile", "grin", "neutral", "smile"], 0);
      break;
    }
    case 2: { // MEDIUM 3/4 — the PADDOCK TABLE; RAKA holds the mirror
      // glasses UP (wave=1, 3D prop at his raised hand); TOMMY behind the
      // table, arms crossed; a few spectators watch.
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y, 1);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      grandstand(12, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 3: { // MEDIUM TWO-SHOT — DEBATE 1: RAKA dialog (lip-sync, Twenty)
      // points at the glasses (wave=1), confident; TOMMY arms crossed,
      // sceptical.
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, 1);
      if (tommyHere) tommy(cam, t, f, out, "stern", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 4: { // MEDIUM — TOMMY dialog (lip-sync, briggs): points at the
      // glasses (wave=1), shakes his head; RAKA bows his head briefly
      // (nervous). Glasses still on Raka's face (3D prop).
      if (tommyHere) tommy(cam, t, f, out, "stern", tm.x, tm.z, 2950, tm.y, 1);
      if (rakaHere) raka(cam, t, f, out, "nervous", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 5: { // WIDE — REINS + STRIDE: RAKA stands by his horse's head
      // (the 3D horse waits, head low); the RIVAL sits mounted on the
      // chestnut, turning his head to glance back (world.ts head turn);
      // TOMMY watches from the rail.
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y);
      if (rivalHere) rival(cam, t, f, out, "shock", rv.x, rv.z + RIDER_Z_OFF, 2980, rv.y);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 6: { // TRACKING — THE HEAT: all four jockeys gallop (3D horses,
      // legs alternating, dust at hooves); the RIVAL swerves wide +
      // glances back (world.ts rivalSwerveAt/rivalHeadAt); the grandstand
      // crowd cheers.
      riders("stern", "shock", "stern");
      hoofDust();
      grandstand(24, ["smile", "grin", "smile", "grin"], 3);
      break;
    }
    case 7: { // MEDIUM — TOMMY dialog (lip-sync, briggs): waves his hand,
      // dismissing (wave=1); RAKA stands by his horse, staring at the
      // glasses; the four horses wait mid-track (world.ts STANDING_SPOTS).
      if (tommyHere) tommy(cam, t, f, out, "grin", tm.x, tm.z, 2950, tm.y, 1);
      if (rakaHere) raka(cam, t, f, out, "nervous", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 8: { // WIDE — THE START: the 4-stall gate (world.ts doors open
      // f800-812) bursts open; all four jockeys surge out; gate dust +
      // hoof dust; the grandstand (30, ALL 2.98D) rises and cheers.
      riders("stern", "shock", "stern");
      if (f >= 800) hoofDust();
      grandstand(30, ["smile", "grin", "smile", "grin"], 5);
      break;
    }
    case 9: { // TRACKING — THE SWERVE: Raka's horse pulls ahead; the
      // RIVAL swerves wide (world.ts) + glances back; dust at the hooves;
      // the crowd gasps.
      riders("stern", "shock", "stern");
      hoofDust();
      grandstand(24, ["shock", "shock", "shock", "shock"]);
      break;
    }
    case 10: { // MEDIUM TRACKING — THE MIRROR: Raka gallops, glasses ON
      // (3D prop); the rival horse shows IN his right mirror (world.ts
      // reflectHorse, reflectionAt=1); glint star on the mirror; the
      // rival glances back, panicking.
      riders("stern", "shock", "stern");
      glintFx(f, out, rk.x + 0.12, 2.12, rk.z + RIDER_Z_OFF + 0.15); // on the glasses (riding face 0.95 + 1.12 = 2.07 m)
      hoofDust();
      break;
    }
    case 11: { // MEDIUM TRACKING — THE SHOUT: RAKA dialog (lip-sync,
      // Twenty) + crop raised (wave=1, whipFx at his hand); the rival
      // falls back, shocked; dust at the hooves.
      riders("stern", "shock", "stern", 1);
      whipFx(f, out, rk.x + 0.42, 2.15, rk.z + RIDER_Z_OFF + 0.2);
      hoofDust();
      break;
    }
    case 12: { // WIDE — THE FINISH: all four jockeys cross the finish
      // post (world.ts blue-white post at x 20); Raka leads by feet;
      // the grandstand (30, ALL 2.98D) erupts.
      riders("grin", "shock", "stern");
      hoofDust();
      grandstand(30, ["smile", "grin", "smile", "grin"], 7);
      break;
    }
    case 13: { // MEDIUM TWO-SHOT — DEBATE 3: TOMMY dialog (lip-sync,
      // briggs) + RAKA on foot at the finish, reaching out (wave 0.6 =
      // half-raised reaching arms, sparkle between their hands —
      // symbolic handshake, no contact rig); the rival + bg jockeys
      // stand behind, shocked; the four horses wait (world.ts).
      if (tommyHere) tommy(cam, t, f, out, "grin", tm.x, tm.z, 2950, tm.y, 0.6);
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, 0.6);
      sparkleFx(f, out, (tm.x + rk.x) / 2, 1.1, (tm.z + rk.z) / 2);
      if (rivalHere) rival(cam, t, f, out, "shock", rv.x, rv.z, 2980, rv.y);
      if (bgHere) {
        for (const lane of [2, 3]) {
          const b = bgJockeyAt(f, lane);
          bgJockey(cam, t, f, out, "shock", b.x, b.z, lane, 2981, b.y);
        }
      }
      break;
    }
    case 14: { // MEDIUM — THE CROWD: Raka holds the glasses UP (wave=1,
      // 3D prop at his raised hand) while 6+ jockeys crowd around him
      // (all 2.98D, varied silks); TOMMY watches, smiling; the four
      // horses wait behind.
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, 1);
      if (crowdHere) {
        for (let k = 0; k < CROWD_JOCKEYS.length; k++) {
          const [x, z] = CROWD_JOCKEYS[k];
          jockeyCrowdMember(cam, f, out, k, x, z, k % 2 ? "smile" : "shock");
        }
      }
      if (rivalHere) rival(cam, t, f, out, "shock", rv.x, rv.z, 2980, rv.y);
      if (bgHere) {
        for (const lane of [2, 3]) {
          const b = bgJockeyAt(f, lane);
          bgJockey(cam, t, f, out, "smile", b.x, b.z, lane, 2981, b.y);
        }
      }
      if (tommyHere) tommy(cam, t, f, out, "smile", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 15: { // MACRO — MECHANISM: the mirror glasses BIG on the table
      // (world.ts macro, foldAt animates the mirrors folding over the
      // lenses and back). No characters, no hand card: the folding mirrors
      // ARE the action — the 2D hand card floated like a white glove above
      // the flat glasses (stills v3) and is deleted.
      break;
    }
    case 16: { // MACRO — ANALOGY: the Marmon Wasp's bonnet mirror
      // (world.ts carMirrorRefl). No characters.
      break;
    }
    case 17: { // WIDE GOLDEN — INDY: the Marmon Wasp crosses the finish
      // in golden hour (world.ts carAt drives it). No characters.
      break;
    }
    case 18: { // FINALE golden CU — RAKA from BEHIND (full back, head not
      // turned) gazing at the track + sunset; TOMMY beside him, also from
      // behind; his dark bay horse waits nearby (world.ts STANDING_SPOTS);
      // CTA VOICE (no UI).
      if (rakaHere) raka(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", rk.x, rk.z, 2900, rk.y, undefined, false, { look: 0 });
      if (tommyHere) tommy(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", tm.x, tm.z, 2950, tm.y, undefined, false, { look: 0 });
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
