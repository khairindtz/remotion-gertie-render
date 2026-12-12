// Christmas Truce 1914 — cast sebagai sprite 2D ber-cahaya di dunia 3D.
// TOMMY (khaki Inggris #7C7050 + topi peaked khaki, suara Weary Suitcase) +
// RAKA (khaki Inggris + rambut quiff #241a12 TANPA topi, suara Absorbed
// Paintbox) + FRITZ (feldgrau Jerman #6B7168 + Pickelhaube, suara Avid
// Chimney) + GENERAL (seragam gelap + kumis putih) + crowd Inggris/Jerman.
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (lead visual: S4 keluar parit duluan, S6 kickabout,
// S8 debat); TOMMY = karakter utama channel.
// DIALOG (lip-sync 4,2 Hz via talkAt(), mulut "O" hanya saat bicara,
// TERTUTUP bila tidak bicara — toon.ts talk opt): FRITZ S2 (f307-366),
// TOMMY S3 (f549-600) + S6 (f1128-1154), DEBAT S8: RAKA-1 (f1325-1404),
// TOMMY (f1407-1444), RAKA-2 (f1447-1513).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): setiap draw karakter
// dibungkus apply298 v2 (toon.ts) dan pool key membawa `|298`.
// GAYA DUDUK (Kondo 6 Des 2026 ~17:54 WIB): yang duduk menghadap BELAKANG
// (punggung ke kamera) kecuali shot yang butuh wajah; S8 TOMMY + RAKA duduk
// menghadap FRITZ (wajah ke kamera di awal orbit), FRITZ duduk membelakangi
// kamera (punggung ke kamera, sesuai aturan).
// JABAT TANGAN S5 (kontak, f850): TOMMY + FRITZ front, prop "write"
// (lengan kanan terulur ke samping) — Tommy tanpa mirror (lengan ke +x),
// Fritz mirror (lengan ke -x); posisi ±0,28 m supaya tangan BERTEMU.
// KOREKSI SEJARAH WAJIB: Inggris 1914 = topi peaked khaki, BUKAN helm Brodie
// (jangan ada Brodie di frame mana pun). Jerman 1914 = Pickelhaube.
// CharDef (pola template §1a): TOMMY_O / FRITZ_O / BRITISH_O / GERMAN_O /
// GENERAL_O / RAKA_O dipetakan dari CHARACTERS di story.ts.
// Tanpa teks/label di kartu mana pun. Tanpa watermark.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts,
} from "./toon";
import {
  FPS, smooth, clamp01,
  FRITZ_W, FRITZ_END, TOMMY_S3_W, TOMMY_S3_END, TOMMY_S6_W, TOMMY_S6_END,
  RAKA1_W, RAKA1_END, TOMMY_S8_W, TOMMY_S8_END, RAKA2_W, RAKA2_END,
  SLIP_W, SLAM_W, SUBSCRIBE,
  tommyAt, rakaAt, fritzAt, generalAt,
  tommyVisible, rakaVisible, fritzVisible, generalVisible,
  tommyExpr, rakaExpr, fritzExpr, generalExpr,
  baseOf, talkAt, tommyTalking, rakaTalking, fritzTalking,
  shovelAt, ballAt,
  crowdAt_pos, parapetBrit_pos, parapetGer_pos, singersGer_pos,
  giftBrit_pos, giftGer_pos, diggers_pos, kickBrit_pos, kickGer_pos,
  cheer_pos, aides_pos, sitters_pos, guardsBrit_pos, guardsGer_pos,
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

// ---------------- outfits (dari CharDef story.ts) ----------------
/** TOMMY: seragam khaki Inggris 1914 + topi peaked khaki (BUKAN Brodie) +
 *  kancing kuningan. Kulit #FFE0BD. */
const TOMMY_O: Outfit = { jacket: "#0E7C86", pants: "#26355D", boots: "#3B2F2F", hat: "cap", cap: "#26355D", skin: "#FFE0BD", glasses: true };
/** RAKA: seragam khaki Inggris 1914 (sama seperti Tommy) + rambut quiff
 *  cokelat gelap #241a12 TANPA topi (quiff = identitasnya). */
const RAKA_O: Outfit = { jacket: "#E4572E", pants: "#33415C", boots: "#3B2F2F", hat: "quiff", cap: "#241a12", hair: "#241a12", skin: "#FFD9B0" };
/** FRITZ: feldgrau Jerman 1914 + Pickelhaube hitam + kumis. */
const FRITZ_O: Outfit = { jacket: "#F4F1E8", pants: "#5A5E55", boots: "#2A2320", hat: "hair", cap: "#8D8D8D", hair: "#8D8D8D", skin: "#FFE0BD", moustache: "#8D8D8D", buttons: "#B08D3E" };
/** Tentara Inggris crowd: sama seperti Tommy (skala 0,95). */
const BRITISH_O: Outfit = { ...TOMMY_O };
/** Tentara Jerman crowd: sama seperti Fritz (skala 0,95). */
const GERMAN_O: Outfit = { ...FRITZ_O };
/** GENERAL: seragam gelap biru-abu + topi peaked gelap + kumis putih +
 *  kancing emas. */
const GENERAL_O: Outfit = { jacket: "#3A3F4A", pants: "#2A2E35", boots: "#1A1A1A", hat: "peaked", cap: "#2A2E35", skin: "#FFE0BD", moustache: "#EEEEEE", buttons: "#FFD54F" };
const BRITISH_VARIANTS: Outfit[] = [
  { jacket: "#4A7FB5", pants: "#33415C", boots: "#3B2F2F", hat: "cap", cap: "#7A4A2B", skin: "#FFE0BD" },
  { jacket: "#E8A93D", pants: "#5A4632", boots: "#3B2F2F", hat: "quiff", cap: "#241a12", hair: "#241a12", skin: "#FFD9B0" },
  { jacket: "#57B25E", pants: "#2F4A3A", boots: "#2A2320", hat: "hair", cap: "#4E342E", hair: "#4E342E", skin: "#F2C49B" },
  { jacket: "#C2185B", pants: "#3E3A50", boots: "#2A2320", hat: "hair", cap: "#1A1A1A", hair: "#1A1A1A", skin: "#FFE0BD", dress: "#C2185B" },
];
const GERMAN_VARIANTS: Outfit[] = [
  { jacket: "#7A5C9E", pants: "#3E3A50", boots: "#2A2320", hat: "hair", cap: "#4E342E", hair: "#4E342E", skin: "#FFD9B0", dress: "#7A5C9E" },
  { jacket: "#2E7D6B", pants: "#33415C", boots: "#3B2F2F", hat: "cap", cap: "#26355D", skin: "#FFE0BD" },
  { jacket: "#B84A39", pants: "#4A3B2A", boots: "#3B2F2F", hat: "quiff", cap: "#3B2A1A", hair: "#3B2A1A", skin: "#F2C49B" },
  { jacket: "#4A6FA5", pants: "#2E3A4A", boots: "#2A2320", hat: "hair", cap: "#8D8D8D", hair: "#8D8D8D", skin: "#FFE0BD" },
];

const SWAPS_TOMMY = [FRITZ_W / FPS, TOMMY_S3_W / FPS, TOMMY_S3_END / FPS, RAKA1_W / FPS, TOMMY_S8_W / FPS, TOMMY_S8_END / FPS, RAKA2_END / FPS, SUBSCRIBE / FPS];
const SWAPS_RAKA = [RAKA1_W / FPS, TOMMY_S8_W / FPS, RAKA2_W / FPS, RAKA2_END / FPS, SUBSCRIBE / FPS];
const SWAPS_FRITZ = [FRITZ_W / FPS, FRITZ_END / FPS, TOMMY_S3_W / FPS, TOMMY_S6_W / FPS];

/** TOMMY — depan (front) / punggung (back, S3 OTS foreground) / samping (S4 march).
 *  talk = lip-sync 4,2 Hz hanya saat dialog S3 + S6 + debat S8. */
const tommy = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1, mirrorFront = false) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 1.11; // napas 0,45 Hz (stand breathes)
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2900, SWAPS_TOMMY), phase, talk,
    // wave = lengan terangkat melambai; "shake" = jabat tangan S5 (prop baru,
    // lengan dalam ke arah lawan, tangan bertemu di dada — BUKAN "write" yang
    // lengannya menunjuk ke luar; lihat toon.ts).
    ...(action === "shake" ? { prop: "shake" as const } : {}),
    ...(action === "wave" ? { wave: 0.4 + 0.4 * Math.sin(f * 0.35) } : {}),
  };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2900, SWAPS_TOMMY), phase, talk, look: 0 };
  const pl = person(cam, { i: 2900, o: TOMMY_O, okey: "tommy" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale);
  // jabat tangan: Fritz mirror — Tommy TIDAK mirror (lengannya ke +x).
  out.places.push(mirrorFront ? { ...pl, mirror: true } : pl);
  blob(out, x, yOff, z, scale);
};
/** RAKA — depan / punggung (S3 OTS) / samping (S4 march, LEAD).
 *  talk = lip-sync 4,2 Hz hanya saat debat S8 (RAKA-1 + RAKA-2). */
const raka = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 0.97) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 2.22;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2901, SWAPS_RAKA), phase, talk,
    ...(action === "gift" ? { prop: "write" as const } : {}),
    ...(action === "can" ? { prop: "can" as const } : {}),
    ...(action === "wave" ? { wave: 0.4 + 0.4 * Math.sin(f * 0.35 + 1) } : {}),
  };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2901, SWAPS_RAKA), phase, talk, look: 0 };
  out.places.push(person(cam, { i: 2901, o: RAKA_O, okey: "raka" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** FRITZ — depan / samping / punggung (S8 duduk, punggung ke kamera).
 *  talk = lip-sync 4,2 Hz hanya saat dialog S2. */
const fritz = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1, mirrorFront = false) => {
  const talk = fritzTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 3.33;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2902, SWAPS_FRITZ), phase, talk,
    ...(action === "shake" ? { prop: "shake" as const } : {}),
    ...(action === "wave" ? { wave: 0.4 + 0.4 * Math.sin(f * 0.35 + 2) } : {}),
  };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2902, SWAPS_FRITZ), phase, talk, look: 0 };
  const pl = person(cam, { i: 2902, o: FRITZ_O, okey: "fritz" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale);
  // jabat tangan: Fritz mirror (lengannya ke -x, ke arah Tommy).
  out.places.push(mirrorFront ? { ...pl, mirror: true } : pl);
  blob(out, x, yOff, z, scale);
};
/** GENERAL — depan, membanting meja (tilt ke depan + kertas beterbangan). */
const general = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, action = "idle", scale = 1.05) => {
  const phase = fq(f) / 66.7 + 4.44;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2903, [SLAM_W / FPS]), phase, talk: 0,
    ...(action === "slam" ? { tilt: 0.1 } : {}),
  };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i: 2903, o: GENERAL_O, okey: "general" }, x, yOff, z, { side: false, mirror: false }, fo, so, undefined, scale));
  blob(out, x, yOff, z, scale);
};
/** satu tentara crowd: depan/samping/punggung bergantian (seeded, stabil). */
const soldierCrowd = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, side: "brit" | "ger", yOff = 0, scale = 0.95, sing = false) => {
  const i = (side === "brit" ? 3000 : 3100) + k;
  const variants = side === "brit" ? BRITISH_VARIANTS : GERMAN_VARIANTS;
  const o = variants[k % variants.length];
  const isSide = k % 3 === 1;
  const back = k % 4 === 3;
  const mirror = isSide && x < 0;
  // menyanyi (S3): mulut buka-tutup berirama, terkuantisasi 3 langkah.
  const talk = sing ? Math.round((0.5 + 0.5 * Math.sin(f * 0.3 + k * 1.3)) * 2) / 2 : 0;
  out.places.push(person(cam, { i, o, okey: `${side}${k % 4}` }, x, yOff, z, { side: isSide, mirror, back },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk }, { mode: "stand", talk },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, scale));
  blob(out, x, yOff, z, scale);
};
/** TOMMY / RAKA / FRITZ + crowd berjalan S4 (side view, march, posisi
 *  berpindah — lihat story.tommyAt/rakaAt/fritzAt; di sini hanya pose jalan). */
const walker = (cam: CamInfo, t: number, f: number, out: Stage, o: Outfit, okey: string, i: number, expr: Expr, x: number, z: number, yOff = 0, scale = 1) => {
  const talk = okey === "tommy" && tommyTalking(f) ? talkQ(f) : okey === "raka" && rakaTalking(f) ? talkQ(f) : okey === "fritz" && fritzTalking(f) ? talkQ(f) : 0;
  const phase = ((f - 609) / 30) * 1.0; // 2 langkah/detik
  const fo: FrontOpts = { mode: "march", expr, blink: lidAt(t, i), phase, talk };
  const so: SideOpts = { mode: "march", expr, blink: lidAt(t, i), phase, talk, stride: 1 };
  out.places.push(person(cam, { i, o, okey }, x, yOff, z, { side: true, mirror: false }, fo, so, undefined, scale));
  blob(out, x, yOff, z, 1);
};
/** pemain kickabout S6: berlari (march) hanya saat bola dekat, diam saat
 *  bola jauh — kaki bergerak hanya bila posisi berpindah (pelajaran Video 88). */
const kicker = (cam: CamInfo, t: number, f: number, out: Stage, o: Outfit, okey: string, i: number, expr: Expr, x: number, z: number, ballX: number, yOff = 0, scale = 0.95) => {
  const near = Math.abs(ballX - x) < 1.2;
  const phase = ((f - 959) / 30) * 1.0;
  const fo: FrontOpts = { mode: near ? "march" : "stand", expr, blink: lidAt(t, i), phase, talk: 0 };
  const so: SideOpts = { mode: near ? "march" : "stand", expr, blink: lidAt(t, i), phase, talk: 0, stride: 1 };
  out.places.push(person(cam, { i, o, okey }, x, yOff, z, { side: true, mirror: ballX < x }, fo, so, undefined, scale));
  blob(out, x, yOff, z, scale);
};
/** duduk debat S8: TOMMY + RAKA front (wajah ke kamera), FRITZ back
 *  (punggung ke kamera, sesuai aturan duduk). */
const sitter = (cam: CamInfo, t: number, f: number, out: Stage, okey: "tommy" | "raka" | "fritz", expr: Expr, x: number, z: number, yOff = 0) => {
  const o = okey === "tommy" ? TOMMY_O : okey === "raka" ? RAKA_O : FRITZ_O;
  const i = okey === "tommy" ? 2900 : okey === "raka" ? 2901 : 2902;
  const swaps = okey === "tommy" ? SWAPS_TOMMY : okey === "raka" ? SWAPS_RAKA : SWAPS_FRITZ;
  const talk = okey === "tommy" && tommyTalking(f) ? talkQ(f) : okey === "raka" && rakaTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 1.11;
  const back = okey === "fritz";
  const fo: FrontOpts = { mode: "sit", expr, blink: lidAt(t, i, swaps), phase, talk };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "sit", expr, blink: lidAt(t, i, swaps), phase, talk, look: 0 };
  out.places.push(person(cam, { i, o, okey: `${okey}-sit` }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, okey === "raka" ? 0.97 : 1));
  blob(out, x, yOff, z, 1);
};

// ---------------- fx cards ----------------
/** Napas dingin keluar dari mulut (S1 Tommy, S2 Fritz): 2 puff putih naik
 *  pelan, membesar + memudar — malam Natal yang dingin. */
const breathFx = (f: number, out: Stage, x: number, yOff: number, z: number, seed: number) => {
  for (let k = 0; k < 2; k++) {
    const ph = ((f * 0.02 + seed + k * 0.5) % 1);
    out.fx.push({
      key: `breath|${seed}|${k}|${Math.floor(ph * 4)}`, cw: 120, ch: 120,
      draw: (p) => {
        const g = p.g;
        g.fillStyle = "rgba(255,255,255,0.40)";
        g.beginPath(); g.arc(60, 60, 30, 0, Math.PI * 2); g.fill();
        g.fillStyle = "rgba(255,255,255,0.25)";
        g.beginPath(); g.arc(40, 74, 18, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(82, 72, 16, 0, Math.PI * 2); g.fill();
      },
      x: x + 0.15 + ph * 0.15, y: yOff + 1.55 + ph * 0.2, z: z + 0.1, w: 0.12 + ph * 0.08, h: 0.12 + ph * 0.08, soft: true,
    });
  }
};
/** Sekop di tangan saat menggali kubur (S5): gagang kayu + bilah besi, posisi
 *  mengikuti siklus sekop (masuk tanah -> angkat -> tuang). */
const shovelFx = (f: number, out: Stage, x: number, yOff: number, z: number, pose: number) => {
  void f;
  const lift = pose < 0.5 ? pose * 2 : 2 - pose * 2; // 0 -> 1 -> 0
  out.fx.push({
    key: `shovel|${Math.floor(pose * 6)}`, cw: 160, ch: 240,
    draw: (p) => {
      const g = p.g;
      g.strokeStyle = "#8D6E63"; g.lineWidth = 10; g.lineCap = "round";
      g.beginPath(); g.moveTo(80, 20); g.lineTo(80, 170); g.stroke();
      g.fillStyle = "#78909C";
      g.beginPath(); g.moveTo(58, 170); g.lineTo(102, 170); g.lineTo(92, 220); g.lineTo(68, 220); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(58, 170); g.lineTo(102, 170); g.lineTo(92, 220); g.lineTo(68, 220); g.closePath(); g.stroke();
    },
    x: x + 0.35, y: yOff + 0.55 + lift * 0.35, z: z + 0.25, w: 0.28, h: 0.42, rot: -0.3 + lift * 0.5,
  });
};
/** Bingkisan hadiah di tangan Raka (S5, tukar hadiah): kotak cokelat + pita. */
const giftFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "gift", cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.fillStyle = "#8D6E63";
      g.beginPath(); g.roundRect(50, 70, 100, 80, 8); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 5;
      g.beginPath(); g.roundRect(50, 70, 100, 80, 8); g.stroke();
      g.fillStyle = "#C62828";
      g.fillRect(92, 70, 16, 80);
      g.fillRect(50, 102, 100, 16);
      g.strokeStyle = "#C62828"; g.lineWidth = 6;
      g.beginPath(); g.arc(88, 58, 14, Math.PI, 0); g.stroke();
      g.beginPath(); g.arc(112, 58, 14, Math.PI, 0); g.stroke();
    },
    x, y: yOff + 0.95, z: z + 0.25, w: 0.32, h: 0.32,
  });
};

// ---------------- stage ----------------
export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  const tom = tommyAt(f), rak = rakaAt(f), fri = fritzAt(f);
  const tomExpr = tommyExpr(f) as Expr, rakExpr = rakaExpr(f) as Expr, friExpr = fritzExpr(f) as Expr;
  const cast = castFor(baseOf(id));
  const seg = baseOf(id);
  // Duo selalu (Tommy kiri, Raka kanan lead), Baur di lab/rumah.
  tommy(cam, t, f, out, tomExpr, tom.x, tom.z, tom.y, false, seg === 3 || seg === 6 ? "wave" : "idle", 1.45); // FIX v6 skala: kartu 1,35m -> 1,96m, hook 60-70%
  raka(cam, t, f, out, rakExpr, rak.x, rak.z, rak.y, false, "can", 1.4); // FIX v6: Raka memegang kaleng hero di semua shot
  if (fritzVisible(f)) fritz(cam, t, f, out, friExpr, fri.x, fri.z, fri.y, false, "wave", 1.45);
  if (seg === 1 || seg === 3 || seg === 9) {
    for (let k = 0; k < 6; k++) { const [x, z] = crowdAt_pos(k);
      soldierCrowd(cam, f, out, k, x, z, k % 2 ? "grin" : "smile", "brit", 0, 1.32); }
  } else if (seg === 2 || seg === 4 || seg === 5) {
    for (let k = 0; k < 4; k++) { const [x, z] = aides_pos(k % 2);
      soldierCrowd(cam, f, out, k + 8, x + (k > 1 ? 1.4 : -0.4), z - 1.6, "smile", "brit", 0, 1.32); }
  } else if (seg === 7) {
    for (let k = 0; k < 4; k++) { const [x, z] = parapetGer_pos(k);
      soldierCrowd(cam, f, out, k + 12, x, z, "laugh", "ger", 0, 1.32); }
  } else if (seg === 8) {
    for (let k = 0; k < 5; k++) { const [x, z] = singersGer_pos(k);
      soldierCrowd(cam, f, out, k + 16, x, z, "smile", "ger", 0, 1.32); }
  } else if (seg === 10) {
    for (let k = 0; k < 4; k++) { const [x, z] = giftBrit_pos(k);
      soldierCrowd(cam, f, out, k + 21, x, z, k % 2 ? "grin" : "laugh", "ger", 0, 1.32); }
    for (let k = 0; k < 4; k++) { const [x, z] = crowdAt_pos(k);
      soldierCrowd(cam, f, out, k + 25, x, z - 1.5, "smile", "brit", 0, 1.3); }
  } else if (seg === 11) {
    for (let k = 0; k < 4; k++) { const [x, z] = giftGer_pos(k);
      soldierCrowd(cam, f, out, k + 29, x, z, "relief", "ger", 0, 1.32); }
  } else if (seg >= 12) {
    for (let k = 0; k < 4; k++) { const [x, z] = giftGer_pos(k);
      soldierCrowd(cam, f, out, k + 33, x, z - 1.2, "smile", "ger", 0, 1.3); }
  }
  void cast;
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
