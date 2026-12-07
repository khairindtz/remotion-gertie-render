// Video 99 — cast sebagai sprite 2D ber-cahaya di dunia 3D.
// TOMMY v3 (fedora khaki #6B6046 + jaket lapangan olive #9c8a58 + syal rust
// #9c4a2f + kemeja krem, suara Weary Suitcase) + RAKA v2 (jas navy #1f3a5f +
// dasi burgundy #7a1f2b + rambut quiff #241a12, suara Absorbed Paintbox) +
// TANI (Shusaku Tani, 51 thn: kemeja putih + dasi abu-biru + kacamata bulat) +
// MANAGER (jas gelap + dasi merah) + crowd pekerja kantor/pabrik.
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (lead visual); TOMMY = karakter utama channel.
// DIALOG (lip-sync 4,2 Hz via talkAt(), mulut "O" hanya saat bicara,
// TERTUTUP bila tidak bicara — toon.ts talk opt): RAKA S5 (f557-675),
// TOMMY S6 (f678-785), RAKA S7 (f788-922).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): setiap draw karakter
// dibungkus apply298 v2 (toon.ts) dan pool key membawa `|298`.
// GAYA DUDUK (Kondo 6 Des 2026 ~17:54 WIB): yang duduk menghadap BELAKANG
// (punggung ke kamera) kecuali shot yang butuh wajah; S4 TANI duduk
// membelakangi kamera (menatap jendela); S12 window-seat membelakangi kamera;
// S7 holdout menghadap kamera (wajah dibutuhkan — sedang membaca).
// Tanpa teks/label di kartu mana pun. Tanpa watermark.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts,
} from "./toon";
import {
  FPS, smooth, clamp01,
  RAKA_S5_W, RAKA_S5_END, TOMMY_S6_W, TOMMY_S6_END, RAKA_S7_W, RAKA_S7_END,
  SHUTTER_W, ENVELOPE_W, CAL1_W, CAL2_W, CHAIR_W, SUBSCRIBE,
  tommyAt, rakaAt, taniAt, managerAt,
  tommyVisible, rakaVisible, taniVisible, managerVisible,
  tommyExpr, rakaExpr, taniExpr, managerExpr,
  talkAt, tommyTalking, rakaTalking,
  holdoutExitAt, chairDragAt,
  factoryWorkers_pos, factoryExit_pos, holdouts_pos,
  windowSeat_pos, officeWorkers_pos, corridorWalkers_pos,
  castFor, lightAt,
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
  // mipmap blend of a thin limb stroke against transparency drops its alpha
  // below 0.5 at minification, so the limb breaks into DASHES.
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
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; };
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
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? q(v) : v));

type Who = { i: number; o: Outfit; okey: string };
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean; back?: boolean }, fo: FrontOpts, so: SideOpts, bo?: BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const b2: BackOpts = { ...(bo ?? {}), light, seed };
  // 2.98D: the pool key carries `|298`.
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

// ---------------- outfits (dari CharDef story.ts + toon-tommy.ts v3 / toon-raka.ts v2) ----------------
/** TOMMY v3 — KARAKTER UTAMA CHANNEL (Kondo 7 Des ~23:07 WIB, DISETUJUI):
 *  fedora khaki + jaket lapangan olive hangat + syal rust lilitan + kemeja
 *  krem + boots kulit. Definisi resmi: ~/workspace/character-utama-tommy/toon-tommy.ts (TOMMY_MAIN). */
const TOMMY_O: Outfit = { jacket: "#9c8a58", pants: "#4a4238", boots: "#3B2F2F", hat: "fedora", cap: "#6B6046", skin: "#FFE0BD", shirt: "#f2e8d5", scarf: "#9c4a2f", buttons: "#B08D3E" };
/** RAKA v2 — PEMERAN UTAMA (Kondo 7 Des ~21:36 WIB): jas navy + dasi
 *  burgundy + kemeja putih + sapu tangan + rambut quiff side-swept.
 *  Definisi resmi: ~/workspace/character-baru-remaja-jas/toon-raka.ts (RAKA). */
const RAKA_O: Outfit = { jacket: "#1f3a5f", pants: "#23272e", boots: "#14100f", hat: "quiff", cap: "#241a12", hair: "#241a12", skin: "#ffe2c2", shirt: "#f7f5ef", tie: "#7a1f2b", pocketSquare: "#f7f5ef", buttons: "#B08D3E" };
/** TANI — Shusaku Tani (51 thn, Sony 32 thn): kemeja putih + dasi abu-biru +
 *  kacamata bulat + rambut rapi gelap. Varian toon dengan opsi warna. */
const TANI_O: Outfit = { jacket: "#e8e4da", pants: "#3b3f52", boots: "#1a1a1a", hat: "hair", hair: "#2e2822", skin: "#FFE0BD", shirt: "#ffffff", tie: "#5a6a7a", buttons: "#8a8578", glasses: true };
/** MANAGER — manajer Sony generik: jas gelap + dasi merah tua + kemeja putih. */
const MANAGER_O: Outfit = { jacket: "#2f3542", pants: "#23272e", boots: "#14100f", hat: "hair", hair: "#1a1a1a", skin: "#FFE0BD", shirt: "#ffffff", tie: "#8a2a30", buttons: "#8a8578" };
/** Pekerja kantor/pabrik crowd: varian jas warna-warni + kemeja, sebagian berkacamata. */
const WORKER_VARIANTS: Outfit[] = [
  { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2e2822", skin: "#FFE0BD", shirt: "#f7f5ef", tie: "#5a6a7a", buttons: "#8a8578" },
  { jacket: "#5d7a3a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1a1a1a", skin: "#f5c9a0", shirt: "#f7f5ef", tie: "#7a1f2b", buttons: "#8a8578", glasses: true },
  { jacket: "#8c3b4a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#4a3426", skin: "#FFE0BD", shirt: "#f7f5ef", tie: "#2f5f6a", buttons: "#8a8578" },
  { jacket: "#b5653f", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#2e2822", skin: "#ecd0b6", shirt: "#f7f5ef", tie: "#5a6a7a", buttons: "#8a8578", glasses: true },
  { jacket: "#2f5f6a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#1a1a1a", skin: "#FFE0BD", shirt: "#f7f5ef", tie: "#8a2a30", buttons: "#8a8578" },
  { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#5a3b2a", skin: "#f5c9a0", shirt: "#f7f5ef", tie: "#5a6a7a", buttons: "#8a8578" },
];

const SWAPS_TOMMY = [RAKA_S5_W / FPS, TOMMY_S6_W / FPS, TOMMY_S6_END / FPS, RAKA_S7_W / FPS, RAKA_S7_END / FPS, SUBSCRIBE / FPS];
const SWAPS_RAKA = [RAKA_S5_W / FPS, TOMMY_S6_W / FPS, RAKA_S7_W / FPS, RAKA_S7_END / FPS, SUBSCRIBE / FPS];
const SWAPS_TANI = [RAKA_S5_W / FPS, SUBSCRIBE / FPS];

/** TOMMY — depan / punggung / samping. talk = lip-sync 4,2 Hz hanya saat
 *  dialog S6 (f678-785). prop "write" (stand) = lengan menunjuk ke samping. */
const tommy = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 1.11; // napas 0,45 Hz (stand breathes)
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2900, SWAPS_TOMMY), phase, talk,
    // "write" (stand) = POINT: lengan kanan terulur ke samping menunjuk.
    ...(action === "point" ? { prop: "write" as const } : {}),
    // wave + prop "paper": lengan terangkat memegang koran (S6 "Rubbish!").
    ...(action === "wave" ? { wave: 0.4 + 0.4 * Math.sin(f * 0.35), prop: "paper" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2900, SWAPS_TOMMY), phase, talk, look: 0 };
  out.places.push(person(cam, { i: 2900, o: TOMMY_O, okey: "tommy" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** RAKA — depan / punggung / samping (LEAD). talk = lip-sync 4,2 Hz hanya
 *  saat debat S5 (f557-675) + S7 (f788-922). */
const raka = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 0.97) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 2.22;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2901, SWAPS_RAKA), phase, talk,
    ...(action === "point" ? { prop: "write" as const } : {}),
    ...(action === "wave" ? { wave: 0.4 + 0.4 * Math.sin(f * 0.35 + 1) } : {}),
  };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2901, SWAPS_RAKA), phase, talk, look: 0 };
  out.places.push(person(cam, { i: 2901, o: RAKA_O, okey: "raka" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** TANI — depan / punggung (S4/S9 duduk membelakangi kamera) / samping.
 *  Tidak pernah lip-sync (kutipan "I won't leave" dinarasikan Miles). */
const tani = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1) => {
  const phase = fq(f) / 66.7 + 3.33;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2902, SWAPS_TANI), phase, talk: 0,
    ...(action === "point" ? { prop: "write" as const } : {}),
    ...(action === "hold" ? { prop: "paper" as const } : {}),
    ...(action === "read" ? { prop: "notebook" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk: 0 };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2902, SWAPS_TANI), phase, talk: 0, look: 0 };
  out.places.push(person(cam, { i: 2902, o: TANI_O, okey: "tani" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** MANAGER — depan, menggeser amplop (prop "write" = lengan terulur). */
const manager = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, action = "idle", scale = 1.05) => {
  const phase = fq(f) / 66.7 + 4.44;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2903, [ENVELOPE_W / FPS]), phase, talk: 0,
    ...(action === "slide" ? { prop: "write" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i: 2903, o: MANAGER_O, okey: "manager" }, x, yOff, z, { side: false, mirror: false }, fo, so, undefined, scale));
  blob(out, x, yOff, z, scale);
};
/** satu pekerja crowd: depan/samping/punggung bergantian (seeded, stabil). */
const workerCrowd = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, yOff = 0, scale = 0.95, prop: "paper" | "notebook" | undefined = undefined) => {
  const i = 3000 + k;
  const o = WORKER_VARIANTS[k % WORKER_VARIANTS.length];
  const isSide = k % 3 === 1;
  const back = k % 4 === 3;
  const mirror = isSide && x < 0;
  out.places.push(person(cam, { i, o, okey: `worker${k % 6}` }, x, yOff, z, { side: isSide, mirror, back },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0, ...(prop ? { prop } : {}) }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, scale));
  blob(out, x, yOff, z, scale);
};
/** TOMMY / RAKA / TANI + crowd BERJALAN (side view, march, posisi
 *  berpindah — lihat story.tommyAt/rakaAt/taniAt; di sini hanya pose jalan). */
const walker = (cam: CamInfo, t: number, f: number, out: Stage, o: Outfit, okey: string, i: number, expr: Expr, x: number, z: number, yOff = 0, scale = 1, startF = 0, mirror = false) => {
  const talk = okey === "tommy" && tommyTalking(f) ? talkQ(f) : okey === "raka" && rakaTalking(f) ? talkQ(f) : 0;
  const phase = ((f - startF) / 30) * 1.0; // 2 langkah/detik
  const fo: FrontOpts = { mode: "march", expr, blink: lidAt(t, i), phase, talk };
  const so: SideOpts = { mode: "march", expr, blink: lidAt(t, i), phase, talk, stride: 1 };
  out.places.push(person(cam, { i, o, okey }, x, yOff, z, { side: true, mirror }, fo, so, undefined, scale));
  blob(out, x, yOff, z, 1);
};
/** duduk: mode "sit" — front (wajah ke kamera, S7/S13) atau back (punggung
 *  ke kamera, S4/S9/S12 — sesuai aturan duduk). */
const sitter = (cam: CamInfo, t: number, f: number, out: Stage, okey: "tommy" | "raka" | "tani" | "manager" | "worker", expr: Expr, x: number, z: number, yOff = 0, back = false, prop: "paper" | "notebook" | "write" | undefined = undefined, k = 0) => {
  const o = okey === "tommy" ? TOMMY_O : okey === "raka" ? RAKA_O : okey === "tani" ? TANI_O : okey === "manager" ? MANAGER_O : WORKER_VARIANTS[k % WORKER_VARIANTS.length];
  const i = okey === "tommy" ? 2900 : okey === "raka" ? 2901 : okey === "tani" ? 2902 : okey === "manager" ? 2903 : 3000 + k;
  const swaps = okey === "tommy" ? SWAPS_TOMMY : okey === "raka" ? SWAPS_RAKA : SWAPS_TANI;
  const talk = okey === "tommy" && tommyTalking(f) ? talkQ(f) : okey === "raka" && rakaTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 1.11;
  const fo: FrontOpts = { mode: "sit", expr, blink: lidAt(t, i, swaps), phase, talk, ...(prop ? { prop } : {}) };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "sit", expr, blink: lidAt(t, i, swaps), phase, talk, look: 0 };
  const key = okey === "worker" ? `${okey}${k % 6}-sit` : `${okey}-sit`;
  out.places.push(person(cam, { i, o, okey: key }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, okey === "raka" ? 0.97 : okey === "manager" ? 1.05 : 1));
  blob(out, x, yOff, z, 1);
};

// ---------------- fx cards ----------------
/** Gulungan magnetic tape di tangan TANI (S2): reel hitam + hub perak. */
const tapeReelFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "tapereel", cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.fillStyle = "#1a1a22";
      g.beginPath(); g.arc(100, 100, 78, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#3a3a44"; g.lineWidth = 5;
      g.beginPath(); g.arc(100, 100, 78, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "#8d949c";
      g.beginPath(); g.arc(100, 100, 22, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#5a4a3a"; g.lineWidth = 4;
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        g.beginPath(); g.moveTo(100 + Math.cos(a) * 26, 100 + Math.sin(a) * 26);
        g.lineTo(100 + Math.cos(a) * 70, 100 + Math.sin(a) * 70); g.stroke();
      }
      g.fillStyle = "#c9a86a";
      g.beginPath(); g.arc(100, 100, 8, 0, Math.PI * 2); g.fill();
    },
    x: x + 0.35, y: yOff + 0.95, z: z + 0.25, w: 0.3, h: 0.3,
  });
};
/** Tumpukan kerja yang DIBAWA PERGI holdout S10 (di dada, tegak — bukan
 *  di meja): 3 lembar bertumpuk + garis teks. Spek S10: "tumpukan kerja
 *  diangkat" — v2 tidak ada prop ini sama sekali, aksi tidak terlihat. */
const carriedStackFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "carriedstack", cw: 160, ch: 200,
    draw: (p) => {
      const g = p.g;
      for (let k = 0; k < 3; k++) {
        g.fillStyle = ["#f4f1ea", "#ece7db", "#e2dccc"][k];
        g.beginPath(); g.roundRect(30 + k * 4, 40 + k * 26, 100, 110, 4); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 3;
        g.beginPath(); g.roundRect(30 + k * 4, 40 + k * 26, 100, 110, 4); g.stroke();
        g.strokeStyle = "#78909C"; g.lineWidth = 3;
        for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(42 + k * 4, 62 + k * 26 + i * 24); g.lineTo(118 + k * 4, 62 + k * 26 + i * 24); g.stroke(); }
      }
    },
    x, y: yOff + 0.95, z: z + 0.25, w: 0.3, h: 0.38,
  });
};
/** Laporan harian di meja TANI (S7): lembar putih + garis teks + pena. */
const reportFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "report", cw: 160, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.fillStyle = "#FFFDE7";
      g.beginPath(); g.roundRect(20, 20, 120, 160, 6); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4;
      g.beginPath(); g.roundRect(20, 20, 120, 160, 6); g.stroke();
      g.strokeStyle = "#78909C"; g.lineWidth = 3;
      for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(34, 52 + i * 22); g.lineTo(126, 52 + i * 22); g.stroke(); }
    },
    x, y: yOff + 0.82, z: z + 0.3, w: 0.32, h: 0.4, flat: true, rot: 0.1,
  });
};
/** Slip gaji di tangan TANI (S11): kertas kecil krem + garis + stempel merah. */
const payslipFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "payslip", cw: 160, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.fillStyle = "#FFF8E1";
      g.beginPath(); g.roundRect(30, 20, 100, 150, 6); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4;
      g.beginPath(); g.roundRect(30, 20, 100, 150, 6); g.stroke();
      g.strokeStyle = "#78909C"; g.lineWidth = 3;
      for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(42, 56 + i * 20); g.lineTo(118, 56 + i * 20); g.stroke(); }
      g.fillStyle = "#C62828";
      g.beginPath(); g.arc(80, 140, 16, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#FFF8E1";
      g.font = "bold 20px sans-serif"; g.textAlign = "center"; g.fillText("¥", 80, 147);
    },
    x: x + 0.3, y: yOff + 0.95, z: z + 0.25, w: 0.24, h: 0.36,
  });
};
/** Tumpukan koran di meja ruangan (S4): 3 lembar koran bertumpuk. */
const newspaperStackFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "newsstack", cw: 200, ch: 160,
    draw: (p) => {
      const g = p.g;
      for (let k = 0; k < 3; k++) {
        g.fillStyle = ["#f4f1ea", "#ece7db", "#e2dccc"][k];
        g.beginPath(); g.roundRect(20 + k * 6, 40 + k * 18, 150, 100, 4); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 3;
        g.beginPath(); g.roundRect(20 + k * 6, 40 + k * 18, 150, 100, 4); g.stroke();
        g.strokeStyle = "#78909C"; g.lineWidth = 3;
        for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(34 + k * 6, 62 + k * 18 + i * 22); g.lineTo(156 + k * 6, 62 + k * 18 + i * 22); g.stroke(); }
      }
    },
    x: x - 0.35, y: yOff + 0.82, z: z + 0.25, w: 0.4, h: 0.32, flat: true, rot: -0.15,
  });
};

// NOTE (mode "sit" di toon.ts): lengan duduk diam di pangkuan kecuali prop
// "write"/"magnifier" — koran/buku yang dibaca HARUS kartu Fx sendiri,
// bukan prop (prop paper/notebook tidak digambar saat duduk).
/** Koran / buku teknik di tangan pembaca duduk (S7): lembar tegak di dada. */
const readFx = (f: number, out: Stage, x: number, yOff: number, z: number, book: boolean) => {
  void f;
  out.fx.push({
    key: book ? "readbook" : "readpaper", cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      if (book) {
        g.fillStyle = "#3f6fb5";
        g.beginPath(); g.roundRect(20, 40, 160, 120, 6); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 4;
        g.beginPath(); g.roundRect(20, 40, 160, 120, 6); g.stroke();
        g.fillStyle = "#f7f2e8";
        g.beginPath(); g.roundRect(30, 50, 65, 100, 4); g.fill();
        g.beginPath(); g.roundRect(105, 50, 65, 100, 4); g.fill();
        g.strokeStyle = "#78909C"; g.lineWidth = 3;
        for (let i = 0; i < 4; i++) {
          g.beginPath(); g.moveTo(38, 70 + i * 20); g.lineTo(87, 70 + i * 20); g.stroke();
          g.beginPath(); g.moveTo(113, 70 + i * 20); g.lineTo(162, 70 + i * 20); g.stroke();
        }
      } else {
        g.fillStyle = "#f4f1ea";
        g.beginPath(); g.roundRect(25, 30, 150, 130, 4); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 4;
        g.beginPath(); g.roundRect(25, 30, 150, 130, 4); g.stroke();
        g.fillStyle = "#37474F";
        g.beginPath(); g.roundRect(40, 48, 120, 34, 3); g.fill();
        g.strokeStyle = "#78909C"; g.lineWidth = 3;
        for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(40, 100 + i * 14); g.lineTo(160, 100 + i * 14); g.stroke(); }
      }
    },
    x, y: yOff + 1.0, z: z + 0.28, w: 0.42, h: 0.42,
  });
};

// ---------------- stage ----------------
export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  const tom = tommyAt(f), rak = rakaAt(f), tan = taniAt(f), man = managerAt(f);
  const tomHere = tommyVisible(f), rakHere = rakaVisible(f), tanHere = taniVisible(f), manHere = managerVisible(f);
  const tomExpr = tommyExpr(f) as Expr, rakExpr = rakaExpr(f) as Expr, tanExpr = taniExpr(f) as Expr, manExpr = managerExpr(f) as Expr;
  const cast = castFor(id);
  switch (id) {
    case 1: { // HOOK: LOW CU — RAKA BESAR (60-70%) menunjuk pintu ruangan
      // ("In" f0); TOMMY skeptis di samping; koridor terang + tanaman di latar.
      if (rakHere) raka(cam, t, f, out, rakExpr, rak.x, rak.z, rak.y, false, "point", 0.97);
      if (tomHere) tommy(cam, t, f, out, tomExpr, tom.x, tom.z, tom.y, false, "idle", 1);
      for (let k = 0; k < 2; k++) {
        const [x, z] = corridorWalkers_pos(k);
        workerCrowd(cam, f, out, k + 40, x, z, "neutral", 0, 0.95);
      }
      break;
    }
    case 2: { // MEDIUM 3/4 pabrik — TANI memeriksa gulungan magnetic tape
      // + 5 pekerja pabrik + mesin + rak kaset di latar (HARUS BANYAK).
      if (tanHere) tani(cam, t, f, out, tanExpr, tan.x, tan.z, tan.y, false, "inspect", 1);
      if (tanHere) tapeReelFx(f, out, tan.x, tan.y, tan.z);
      for (let k = 0; k < 5; k++) {
        const [x, z] = factoryWorkers_pos(k);
        workerCrowd(cam, f, out, k, x, z, "neutral", 0, 0.95);
      }
      break;
    }
    case 3: { // HIGH ANGLE pabrik — shutter MENUTUP (shutterAt, world.ts) +
      // 4 pekerja berjalan keluar ke timur + TANI berdiri diam menatap.
      if (tanHere) tani(cam, t, f, out, tanExpr, tan.x, tan.z, tan.y, false, "idle", 1);
      {
        const u = smooth((f - SHUTTER_W) / 142);
        for (let k = 0; k < 4; k++) {
          const [x0, z] = factoryExit_pos(k);
          const x = x0 + u * 7; // berjalan ke timur menuju pintu shutter (v2: +9 mendorong pekerja keluar frame kanan di still S3)
          walker(cam, t, f, out, WORKER_VARIANTS[k % 6], `exit${k}`, 3000 + k, "neutral", x, z, 0, 0.95, SHUTTER_W, false);
        }
      }
      break;
    }
    case 4: { // MEDIUM WIDE ruangan KOSONG — TANI duduk MEMBELAKANGI kamera
      // (menatap jendela kecil); jam dinding + tumpukan koran di meja saja.
      if (tanHere) sitter(cam, t, f, out, "tani", tanExpr, tan.x, tan.z, tan.y, true);
      if (tanHere) newspaperStackFx(f, out, tan.x, tan.y, tan.z);
      break;
    }
    case 5: { // ORBIT debat — RAKA menunjuk pintu (lip-sync f557-675) +
      // TOMMY lengan terlipat skeptis; koridor + tanaman di latar.
      if (rakHere) raka(cam, t, f, out, rakExpr, rak.x, rak.z, rak.y, false, "point", 0.97);
      if (tomHere) tommy(cam, t, f, out, tomExpr, tom.x, tom.z, tom.y, false, "idle", 1);
      for (let k = 0; k < 2; k++) {
        const [x, z] = corridorWalkers_pos(k + 2);
        workerCrowd(cam, f, out, k + 44, x, z, "neutral", 0, 0.95);
      }
      break;
    }
    case 6: { // MEDIUM CU TOMMY — "Rubbish!" (lip-sync f678-785): TOMMY
      // mengangkat koran + menepis; RAKA di tepi frame mendengarkan.
      if (tomHere) tommy(cam, t, f, out, tomExpr, tom.x, tom.z, tom.y, false, "wave", 1);
      if (rakHere) raka(cam, t, f, out, rakExpr, rak.x, rak.z, rak.y, false, "listen", 0.97);
      break;
    }
    case 7: { // MEDIUM WIDE ruangan — TANI menulis laporan harian (pena
      // menyentuh kertas) + 6 holdout membaca koran/buku teknik + RAKA +
      // TOMMY mengintip dari pintu (foreground kecil di tepi pintu).
      if (tanHere) sitter(cam, t, f, out, "tani", tanExpr, tan.x, tan.z, tan.y, false, "write");
      if (tanHere) reportFx(f, out, tan.x, tan.y, tan.z);
      for (let k = 0; k < 6; k++) {
        const [x, z] = holdouts_pos(k);
        sitter(cam, t, f, out, "worker", "neutral", x, z, 0, false, undefined, k);
        readFx(f, out, x, 0, z, k % 2 === 1);
      }
      if (rakHere) raka(cam, t, f, out, rakExpr, rak.x, rak.z, rak.y, false, "peek", 0.97);
      if (tomHere) tommy(cam, t, f, out, tomExpr, tom.x, tom.z, tom.y, false, "peek", 1);
      break;
    }
    case 8: { // MEDIUM 3/4 tawaran — MANAJER menggeser AMPLOP (envelopeAt,
      // world.ts) ke arah TANI; TANI menggeleng, tangan menolak.
      if (tanHere) tani(cam, t, f, out, tanExpr, tan.x, tan.z, tan.y, false, "refuse", 1);
      if (manHere) manager(cam, t, f, out, manExpr, man.x, man.z, man.y, "slide", 1.05);
      break;
    }
    case 9: { // MACRO buku hukum -> MEDIUM TANI bosan. TANI baru muncul
      // di kunci ke-2 (f>=1170) supaya macro buku (f1086-1169) bersih.
      if (f >= 1170 && tanHere) sitter(cam, t, f, out, "tani", tanExpr, tan.x, tan.z, tan.y, true);
      break;
    }
    case 10: { // HIGH ANGLE ruangan — kursi kedua DISERET (chairDragAt,
      // world.ts) + 1 holdout berjalan pergi MEMBAWA tumpukan kerja
      // (holdoutExitAt + carriedStackFx — v3 F5: "tumpukan kerja diangkat"
      // tidak terlihat di v2 karena tidak ada prop-nya) + TANI tetap
      // duduk + RAKA menunjuk dari pintu.
      if (tanHere) sitter(cam, t, f, out, "tani", tanExpr, tan.x, tan.z, tan.y, false);
      {
        const u = holdoutExitAt(f);
        // Jalur TENGAH (-0,8,15,5) -> pintu (-0,5,12,9) — jalur barat
        // (x -1,5..-1) di luar half-width kamera high di kedalaman itu
        // (px ~790, di luar frame kanan).
        const x = -0.8 + 0.3 * u, z = 15.5 - 2.6 * u;
        walker(cam, t, f, out, WORKER_VARIANTS[1], "exithold", 3040, "neutral", x, z, 0, 0.95, 1262, false);
        carriedStackFx(f, out, x, 0, z);
      }
      if (rakHere) raka(cam, t, f, out, rakExpr, rak.x, rak.z, rak.y, false, "point", 0.97);
      break;
    }
    case 11: { // MEDIUM TANI terima slip gaji -> HIGH skyline TIGA MENARA.
      // Kunci ke-2 (f>=1483) kamera di menara — cast di luar frustum, terbuang.
      if (tanHere) tani(cam, t, f, out, tanExpr, tan.x, tan.z, tan.y, false, "hold", 1);
      if (tanHere) payslipFx(f, out, tan.x, tan.y, tan.z);
      for (let k = 0; k < 6; k++) {
        const [x, z] = officeWorkers_pos(k);
        workerCrowd(cam, f, out, k + 10, x, z, "neutral", 0, 0.95);
      }
      break;
    }
    case 12: { // SIDE TRACKING window-seat — 7 pekerja duduk sepanjang
      // JENDELA BESAR, MEMBELAKANGI kamera, koran/buku di pangkuan.
      for (let k = 0; k < 7; k++) {
        const [x, z] = windowSeat_pos(k);
        sitter(cam, t, f, out, "worker", "neutral", x, z, 0, true, undefined, k + 20);
      }
      break;
    }
    case 13: { // MEDIUM GOLDEN ruangan — TANI membaca buku teknik dengan
      // tenang; kalender halaman JATUH 2x (calendarAt, world.ts).
      if (tanHere) sitter(cam, t, f, out, "tani", tanExpr, tan.x, tan.z, tan.y, false);
      if (tanHere) readFx(f, out, tan.x, tan.y, tan.z, true);
      break;
    }
    case 14: { // CRANE UP finale — RAKA + TOMMY two-shot golden menghadap
      // kamera + TANI BERJALAN di latar kantor (gerak jelas, kaki menapak).
      if (rakHere) raka(cam, t, f, out, rakExpr, rak.x, rak.z, rak.y, false, "point", 0.97);
      if (tomHere) tommy(cam, t, f, out, tomExpr, tom.x, tom.z, tom.y, false, "idle", 1);
      if (tanHere) walker(cam, t, f, out, TANI_O, "tani", 2902, tanExpr, tan.x, tan.z, tan.y, 1, 1912, false);
      break;
    }
    default: break;
  }
  void cast; // castFor() sudah divalidasi (throw bila id tidak dikenal) —
  // pemanggilan di atas memakai posisi yang sama dengan CAST story.ts.
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
