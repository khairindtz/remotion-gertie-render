// Olympic Marathon 1904 — cast 2.98D di dunia 3D.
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
  FPS, smooth, clamp01, baseOf, talkAt, tommyTalking, rakaTalking, lightAt,
  tommyAt, rakaAt, lorzAt, hicksAt, carvajalAt, aliceAt, sullivanAt,
  tommyExpr, rakaExpr, baseAtFrame,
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

// ---------------- outfits 1904 ----------------
const TOMMY_O: Outfit = { jacket: "#1F8A8A", pants: "#2F3E50", boots: "#3B2F2F", hat: "hair", hair: "#3A2A1A", skin: "#FFE0BD", glasses: true };
const RAKA_O: Outfit = { jacket: "#E8A33D", pants: "#4A3B2A", boots: "#3B2F2F", hat: "quiff", cap: "#241a12", hair: "#241a12", skin: "#F5C9A0" };
const RUNNER_O: Outfit = { jacket: "#F5F0E0", pants: "#E8E0C8", boots: "#5A4632", hat: "hair", hair: "#3A2A1A", skin: "#FFE0BD" };
const LORZ_O: Outfit = { ...RUNNER_O, jacket: "#FFFFFF", pants: "#3A4A6B" };
const HICKS_O: Outfit = { ...RUNNER_O, jacket: "#EFE6D0", moustache: "#4A3426" };
const CARVAJAL_O: Outfit = { jacket: "#D8CDB4", pants: "#4A4238", boots: "#2A2320", hat: "cap", cap: "#6B5A44", skin: "#C99067" };
const ALICE_O: Outfit = { jacket: "#F2E4EC", pants: "#E8D4E0", boots: "#5A3B4A", hat: "bonnet", dress: "#E8B4C8", skin: "#FFE0BD", hair: "#5A3B2A" };
const SUIT_O: Outfit = { jacket: "#2E3440", pants: "#232830", boots: "#1A1A1A", hat: "bowler", cap: "#1A1A1A", skin: "#FFE0BD", moustache: "#3A2A1A", buttons: "#C0C0C0" };
const TRAINER_O: Outfit = { jacket: "#6B5A44", pants: "#4A4238", boots: "#3B2F2F", hat: "straw", cap: "#E8D8A8", skin: "#FFE0BD" };
const CROWD_M: Outfit[] = [
  { jacket: "#3A3F4A", pants: "#2A2E35", boots: "#1A1A1A", hat: "straw", cap: "#E8D8A8", skin: "#FFE0BD" },
  { jacket: "#6B4A3A", pants: "#4A3B2A", boots: "#2A2320", hat: "bowler", cap: "#241a12", skin: "#F5C9A0" },
  { jacket: "#E8E0D0", pants: "#8A7A68", boots: "#3B2F2F", hat: "straw", cap: "#E8D8A8", skin: "#FFE0BD" },
  { jacket: "#4A5A6B", pants: "#333E4A", boots: "#1A1A1A", hat: "cap", cap: "#3A4A5A", skin: "#C99067" },
];
const CROWD_F: Outfit[] = [
  { jacket: "#F2E4EC", pants: "#E8D4E0", boots: "#5A3B4A", hat: "bonnet", dress: "#C25A7A", skin: "#FFE0BD" },
  { jacket: "#E4ECF2", pants: "#D4E0E8", boots: "#3B4A5A", hat: "bonnet", dress: "#5A8FC2", skin: "#F5C9A0" },
];

type P = { o: Outfit; okey: string; i: number; x: number; y?: number; z: number; expr: Expr;
  mode?: "stand" | "march" | "sit" | "fall"; side?: boolean; mirror?: boolean; back?: boolean;
  talk?: number; wave?: number; prop?: FrontOpts["prop"]; scale?: number; roll?: number; phase?: number; tilt?: number };
const put = (cam: CamInfo, t: number, f: number, out: Stage, p: P) => {
  const phase = p.phase ?? (p.mode === "march" ? (f / 30) * 1.35 : fq(f) / 66.7 + (p.i % 7) * 0.31);
  const fo: FrontOpts = { mode: p.mode ?? "stand", expr: p.expr, blink: lidAt(t, p.i), phase, talk: p.talk ?? 0,
    ...(p.wave !== undefined ? { wave: p.wave } : {}), ...(p.prop ? { prop: p.prop } : {}),
    ...(p.tilt ? { tilt: p.tilt } : {}) };
  const so: SideOpts = { mode: p.mode === "march" ? "march" : "stand", expr: p.expr, blink: lidAt(t, p.i), phase, talk: p.talk ?? 0, stride: 1.15 };
  const bo: BackOpts = { mode: p.mode === "sit" ? "sit" : "stand", expr: p.expr, blink: lidAt(t, p.i), phase, talk: 0, look: 0 };
  out.places.push(person(cam, { i: p.i, o: p.o, okey: p.okey }, p.x, p.y ?? 0, p.z,
    { side: !!p.side, mirror: !!p.mirror, back: !!p.back }, fo, so, bo, p.scale ?? 1, p.roll ?? 0));
  if (!p.roll) blob(out, p.x, p.y ?? 0, p.z, p.scale ?? 1);
};
const duo = (cam: CamInfo, t: number, f: number, out: Stage) => {
  const tom = tommyAt(f), rak = rakaAt(f);
  put(cam, t, f, out, { o: TOMMY_O, okey: "tommy", i: 2900, x: tom.x, z: tom.z, expr: tommyExpr(f) as Expr,
    talk: tommyTalking(f) ? talkQ(f) : 0, ...(tommyTalking(f) ? { prop: "write" as const } : {}) });
  put(cam, t, f, out, { o: RAKA_O, okey: "raka", i: 2901, x: rak.x, z: rak.z, expr: rakaExpr(f) as Expr, scale: 0.97,
    talk: rakaTalking(f) ? talkQ(f) : 0, ...(rakaTalking(f) ? { wave: 0.45 + 0.35 * Math.sin(f * 0.3) } : {}) });
};
const crowdRow = (cam: CamInfo, t: number, f: number, out: Stage, n: number, y: number, z: number, expr: Expr, seed: number) => {
  for (let k = 0; k < n; k++) {
    const x = -7.2 + k * (14.4 / Math.max(1, n - 1)) + ((k * 37 + seed) % 5 - 2) * 0.09;
    const fem = (k + seed) % 3 === 2;
    put(cam, t, f, out, { o: fem ? CROWD_F[k % 2] : CROWD_M[k % 4], okey: `crowd${seed}-${k % 6}`, i: 3200 + seed * 40 + k,
      x, y, z, expr, scale: 0.92, ...(expr === "laugh" && k % 2 ? { wave: 0.5 + 0.4 * Math.sin(f * 0.4 + k) } : {}) });
  }
};
const spectators = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr) => {
  for (let k = 0; k < 6; k++) {
    const x = (k % 2 ? 1 : -1) * (3.4 + Math.floor(k / 2) * 1.1), fem = k % 3 === 2;
    put(cam, t, f, out, { o: fem ? CROWD_F[k % 2] : CROWD_M[k % 4], okey: `spec${k % 6}`, i: 3100 + k,
      x, z: 2.9, expr, scale: 0.86, back: true });
  }
};
const runners = (cam: CamInfo, t: number, f: number, out: Stage, n: number, x0: number, z: number, expr: Expr, moving = true) => {
  for (let k = 0; k < n; k++) {
    const off = moving ? ((f * 0.055 + k * 1.7) % 11) - 5.5 : k * 1.15;
    put(cam, t, f, out, { o: k % 4 === 3 ? { ...RUNNER_O, jacket: "#D8E2EC" } : RUNNER_O, okey: `runner${k % 4}`,
      i: 3000 + k, x: x0 + off, z: z + (k % 3) * 0.55, expr, mode: moving ? "march" : "stand", side: true, scale: 0.95 });
  }
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  const base = baseOf(id);
  const lorz = lorzAt(f), hicks = hicksAt(f), carv = carvajalAt(f), alice = aliceAt(f), sul = sullivanAt(f);
  switch (base) {
    case 1: { // HOOK duo besar + Lorz melambai di mobil + penonton
      spectators(cam, t, f, out, "shock");
      put(cam, t, f, out, { o: LORZ_O, okey: "lorz", i: 2910, x: lorz.x, y: lorz.y, z: lorz.z, expr: "grin", mode: "sit", wave: 0.5 + 0.45 * Math.sin(f * 0.35) });
      put(cam, t, f, out, { o: SUIT_O, okey: "driver", i: 2911, x: lorz.x + 0.05, y: lorz.y, z: lorz.z - 0.55, expr: "neutral", mode: "sit" });
      duo(cam, t, f, out);
      break;
    }
    case 2: { // Hicks + 2 pelatih (nampan di world) + duo debat
      put(cam, t, f, out, { o: HICKS_O, okey: "hicks", i: 2912, x: hicks.x, z: hicks.z, expr: "dazed", tilt: 0.06 });
      put(cam, t, f, out, { o: TRAINER_O, okey: "trainer0", i: 2913, x: hicks.x - 0.75, z: hicks.z + 0.15, expr: "stern", prop: "write" });
      put(cam, t, f, out, { o: { ...TRAINER_O, jacket: "#4A5A4A" }, okey: "trainer1", i: 2914, x: hicks.x + 0.78, z: hicks.z + 0.1, expr: "nervous", prop: "shake" });
      runners(cam, t, f, out, 4, -1.5, -1.9, "pained");
      duo(cam, t, f, out);
      break;
    }
    case 3: { // start: 10 pelari + Sullivan + kerumunan bleachers + duo
      crowdRow(cam, t, f, out, 12, 0.7, -6.4, "grin", 1);
      crowdRow(cam, t, f, out, 10, 1.95, -8.3, "laugh", 2);
      runners(cam, t, f, out, 9, 0, -1.5, f < 445 ? "stern" : "pained");
      put(cam, t, f, out, { o: SUIT_O, okey: "sullivan", i: 2915, x: sul.x, z: sul.z, expr: "stern", prop: "write" });
      put(cam, t, f, out, { o: HICKS_O, okey: "hicks", i: 2912, x: hicks.x, z: hicks.z, expr: "pained", mode: "march", side: true });
      duo(cam, t, f, out);
      break;
    }
    case 4: { // Lorz naik mobil melambai, pelari tertinggal, penonton
      spectators(cam, t, f, out, "shock");
      runners(cam, t, f, out, 6, -2, -1.8, "pained");
      put(cam, t, f, out, { o: LORZ_O, okey: "lorz", i: 2910, x: lorz.x, y: lorz.y, z: lorz.z, expr: "laugh", mode: "sit", wave: 0.5 + 0.45 * Math.sin(f * 0.4) });
      put(cam, t, f, out, { o: SUIT_O, okey: "driver", i: 2911, x: lorz.x + 0.05, y: lorz.y, z: lorz.z - 0.55, expr: "neutral", mode: "sit" });
      duo(cam, t, f, out);
      break;
    }
    case 5: { // finis: Lorz joging masuk, Alice + wreath, kerumunan
      crowdRow(cam, t, f, out, 12, 0.7, -6.4, "laugh", 3);
      crowdRow(cam, t, f, out, 10, 1.95, -8.3, "grin", 4);
      put(cam, t, f, out, { o: LORZ_O, okey: "lorz", i: 2910, x: lorz.x, z: lorz.z, expr: lorz.mode === "run" ? "grin" : "shock",
        mode: lorz.mode === "run" ? "march" : "stand", side: lorz.mode === "run", ...(lorz.mode !== "run" ? { wave: 0.6 } : {}) });
      put(cam, t, f, out, { o: ALICE_O, okey: "alice", i: 2916, x: alice.x, z: alice.z, expr: "smile", prop: "write" });
      put(cam, t, f, out, { o: SUIT_O, okey: "official", i: 2917, x: 2.7, z: -0.7, expr: f < 960 ? "grin" : "angry", prop: "write" });
      runners(cam, t, f, out, 3, -3.5, -1.7, "pained");
      duo(cam, t, f, out);
      break;
    }
    case 6: { // Hicks halusinasi ditopang 2 pelatih finis
      crowdRow(cam, t, f, out, 12, 0.7, -6.4, "shock", 5);
      put(cam, t, f, out, { o: HICKS_O, okey: "hicks", i: 2912, x: hicks.x, z: hicks.z, expr: "dazed", tilt: 0.1, mode: "march", phase: (f / 30) * 0.7 });
      put(cam, t, f, out, { o: TRAINER_O, okey: "trainer0", i: 2913, x: hicks.x - 0.62, z: hicks.z + 0.12, expr: "stern", prop: "shake", mode: "march", phase: (f / 30) * 0.7 });
      put(cam, t, f, out, { o: { ...TRAINER_O, jacket: "#4A5A4A" }, okey: "trainer1", i: 2914, x: hicks.x + 0.62, z: hicks.z + 0.12, expr: "nervous", prop: "shake", mode: "march", phase: (f / 30) * 0.7 + 0.5 });
      put(cam, t, f, out, { o: ALICE_O, okey: "alice", i: 2916, x: alice.x + 0.6, z: alice.z, expr: "shock" });
      duo(cam, t, f, out);
      break;
    }
    case 7: { // kebun apel: Carvajal makan -> kram tidur -> lari lagi
      const mode = carv.mode;
      if (mode === "nap") {
        put(cam, t, f, out, { o: CARVAJAL_O, okey: "carvajal", i: 2918, x: carv.x, y: 0.12, z: carv.z, expr: "smile_closed" as Expr, mode: "fall", roll: 1.45 });
        // Zzz
        for (let k = 0; k < 3; k++) {
          const ph = ((f * 0.02 + k / 3) % 1);
          out.fx.push({ key: `zzz|${k}|${Math.floor(ph * 4)}`, cw: 100, ch: 100,
            draw: (p) => { const g = p.g; g.fillStyle = "#2E4A7A"; g.font = `900 ${44 + k * 14}px Georgia, serif`;
              g.textAlign = "center"; g.fillText("Z", 50, 68); },
            x: carv.x + 0.55 + ph * 0.25, y: 0.75 + ph * 0.55, z: carv.z + 0.2, w: 0.22 + ph * 0.16, h: 0.22 + ph * 0.16, soft: true });
        }
      } else {
        put(cam, t, f, out, { o: CARVAJAL_O, okey: "carvajal", i: 2918, x: carv.x, z: carv.z,
          expr: mode === "eat" ? "lick" : "grin", mode: mode === "run" ? "march" : "stand", side: mode === "run",
          ...(mode === "eat" ? { prop: "write" as const } : {}) });
      }
      runners(cam, t, f, out, 4, -2.5, -1.9, "pained");
      duo(cam, t, f, out);
      break;
    }
    default: { // 8 callback CTA: duo + mobil + medali + Carvajal tidur + kerumunan
      crowdRow(cam, t, f, out, 12, 0.7, -6.4, "laugh", 6);
      put(cam, t, f, out, { o: LORZ_O, okey: "lorz", i: 2910, x: -2.75, y: 0.78, z: -0.4, expr: "grin", mode: "sit", wave: 0.5 + 0.4 * Math.sin(f * 0.35) });
      put(cam, t, f, out, { o: HICKS_O, okey: "hicks", i: 2912, x: 1.55, z: -0.5, expr: "dazed", tilt: 0.08 });
      put(cam, t, f, out, { o: CARVAJAL_O, okey: "carvajal", i: 2918, x: carv.x, y: 0.12, z: carv.z, expr: "smile_closed" as Expr, mode: "fall", roll: 1.45 });
      duo(cam, t, f, out);
      break;
    }
  }
  void baseAtFrame; void clamp01; void smooth;
  return out;
};
export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
