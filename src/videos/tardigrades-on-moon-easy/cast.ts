// The Dog Who Waited Nine Years — cast sebagai sprite 2D ber-cahaya di dunia 3D.
// TOMMY (fedora khaki + jaket olive, suara Weary Suitcase) + RAKA
// (jas navy + dasi burgundy + quiff, suara Absorbed Paintbox)
// + UENO (Profesor Hidesaburo Ueno — jas gelap + dasi + kacamata bulat +
// fedora era Taisho + tas kulit, TIDAK bicara) + ORANG LATAR STASIUN
// (kimono / jas era 1920-an / seragam stasiun, 8+4+4 orang).
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (lead visual, kamera mengikutinya); TOMMY = karakter
// utama channel. DEBAT: Raka menyatakan fakta -> Tommy meragukan ->
// bukti memutuskan (rutinitas 9 tahun + artikel koran 1932 + patung 1934).
// DIALOG (lip-sync 4,2 Hz via talkAt(), mulut "O" hanya saat bicara,
// TERTUTUP bila tidak bicara): RAKA S1 f12-132, S3 f323-455 + f559-652,
// S5 f1126-1232, S7 f1748-1882; TOMMY S3 f460-554, S5 f1031-1122,
// S7 f1672-1744. UENO tidak bicara.
// 2.98D TETAP — SEMUA orang (termasuk orang latar) stickman 2.98D; figur 3D
// manusia DILARANG. Kartu 600x1000, sol y=975, tinggi ±2,25 m, billboard
// yaw-only, contact blob di tiap titik kontak, idle (napas/kedip/head bob),
// kaki menapak saat jalan (fase dari JARAK TEMPUH, bukan waktu).
// HACHIKŌ = hewan 3D volumetrik (BUKAN kartu) — dianimasikan di world.ts.
// JANGAN JALAN MUNDUR (Kondo 8 Des ~06:13 WIB): kamera S2 di sisi SELATAN
// (trackingSide side "right" -> z target+3, menghadap utara):
// kanan-layar = +x = arah jalan Ueno -> walker mirror = FALSE.
// Tanpa teks/label di kartu mana pun. Tanpa watermark.
import * as THREE from "three";
import {
  Pen, TOMMY_MAIN, apply298, fxShadow, fxContact,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts,
} from "./toon-tommy";
import {
  bodyFront as bodyFrontRaka, bodySide as bodySideRaka, bodyBack as bodyBackRaka,
  RAKA, Pen as PenRaka,
} from "./toon-raka";
import {
  bodyFront as bodyFrontUeno, bodySide as bodySideUeno, bodyBack as bodyBackUeno,
  UENO_MAIN, Pen as PenUeno,
} from "./toon-ueno";
import { bodyFront, bodySide, bodyBack } from "./toon-tommy";
import {
  FPS, clamp01,
  RAKA_S1_END, RAKA_S3A_W, TOMMY_S3_W, TOMMY_S3_END,
  RAKA_S3B_W, RAKA_S3B_END, TOMMY_S5_W, RAKA_S5_W, RAKA_S5_END,
  TOMMY_S7_W, RAKA_S7_W, RAKA_S7_END, SUBSCRIBE, DECK_CREW, CELL_CREW, PIER_CREW,
  tommyAt, rakaAt, uenoAt,
  tommyExpr, rakaExpr, uenoExpr,
  talkAt, tommyTalking, rakaTalking,
  castFor, lightAt, passengersAt, rainAt, snowAt,
} from "./story";
import { NOINK } from "./ink";
import { cardShade, blobMaterial, CARD_K } from "./cardshade";

// ---------------- canvas pool ----------------
type Entry = { cv: HTMLCanvasElement; tex: THREE.CanvasTexture; w: number; h: number };
export type Req = { key: string; w: number; h: number; k: number; draw: (p: Pen) => void; tex?: THREE.CanvasTexture; pen?: PenCtor };
/** Konstruktor Pen — keempat file toon punya konstruktor identik
 *  (g: CanvasRenderingContext2D), tapi method rimLight BERBEDA:
 *  tommy/franklin/kapten butuh arg ke-6 `fill`, raka punya default `col`.
 *  Karena itu tiap karakter HARUS digambar dengan Pen file-nya sendiri
 *  (bug 8 Des ~03:05 WIB: Pen Tommy + bodyFront Raka → fill undefined →
 *  mix() crash "Cannot read properties of undefined (reading 'slice')"). */
export type PenCtor = new (g: CanvasRenderingContext2D) => Pen;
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
  req(key: string, w: number, h: number, k: number, draw: (p: Pen) => void, pen?: PenCtor) {
    const r: Req = { key: `${w}x${h}|${key}`, w, h, k, draw, pen };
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
        r.draw(new (r.pen ?? Pen)(g));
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
  pen?: PenCtor; // Pen file toon karakter ini (wajib cocok — lihat PenCtor)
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
let LNAME: "day" | "calm" | "silver" | "golden" | "rain" = "calm";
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

type Who = { i: number; o: Outfit; okey: string; toon: "tommy" | "raka" | "ueno" };
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean; back?: boolean }, fo: FrontOpts, so: SideOpts, bo?: BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  // FIX 10 Des (still gate S5 — lengan Raka menunjuk ke ARAH SALAH):
  // mirror dulu hanya berlaku untuk side view (view.side && view.mirror),
  // jadi kartu depan Raka S5 (mirror=true, armout harus menunjuk ke KIRI
  // ke arah Ueno) TIDAK terbalik — lengannya terulur ke KANAN, menjauhi
  // Ueno, dan press tidak pernah terlihat. Sekarang mirror berlaku juga
  // untuk front view (membalik mesh di world.ts + light2D menyesuaikan);
  // hanya S5 Raka yang memakai mirror=true untuk front view di video ini.
  const mirror = view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const b2: BackOpts = { ...(bo ?? {}), light, seed };
  // 2.98D: the pool key carries `|298`.
  const key = (view.back ? `B|${who.okey}|${fkey(b2)}` : view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`) + "|298";
  const ph = view.back ? (bo?.phase ?? 0) : view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.back ? bo?.mode : view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  return {
    key, x, y, z, scale, mirror, tierKey: `${w}`, sy, ...(roll ? { roll } : {}),
    pen: who.toon === "raka" ? PenRaka : who.toon === "ueno" ? PenUeno : Pen,
    // 2.98D: wrap the body draw in apply298 v2 (volumetric shading + rim + AO).
    // Tiap toon file punya bodyFront/Side/Back sendiri (struktur sama).
    draw: (p) => {
      if (who.toon === "raka") {
        if (view.back) bodyBackRaka(p, who.o, b2); else if (view.side) bodySideRaka(p, who.o, s2); else bodyFrontRaka(p, who.o, f2);
      } else if (who.toon === "ueno") {
        if (view.back) bodyBackUeno(p, who.o, b2); else if (view.side) bodySideUeno(p, who.o, s2); else bodyFrontUeno(p, who.o, f2);
      } else {
        if (view.back) bodyBack(p, who.o, b2); else if (view.side) bodySide(p, who.o, s2); else bodyFront(p, who.o, f2);
      }
      apply298(p);
    },
    size: [w, h, k],
  };
};

const CONTACT: Record<"day" | "calm" | "silver" | "golden" | "rain", [number, number, number]> = {
  day: [0.18, 0.18, 0.2], // ruang tes terang: blob kontak abu-abu netral
  calm: [0.2, 0.19, 0.28], // sel pink hangat: blob hangat
  silver: [0.16, 0.16, 0.2], // sel abu dingin: blob abu-abu dingin
  golden: [0.22, 0.18, 0.14], // golden hour semak: blob cokelat hangat
  rain: [0.16, 0.16, 0.2], // hujan mendung: blob abu-abu dingin
};
const TAIL: [number, number, number] = [0.42, 0.44, 0.62];
const toSrgb = (v: number) => { const c = clamp01(v); return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055; };
const hexOf = (c: [number, number, number], k: number) => "#" + c.map((v) => Math.round(255 * toSrgb(1 - (1 - v) * k)).toString(16).padStart(2, "0")).join("");
const blob = (out: Stage, x: number, y: number, z: number, sc = 1, k = 1) => {
  const hl = Math.hypot(SUN.x, SUN.z) || 1, ox = -SUN.x / hl, oz = -SUN.z / hl, rot = Math.atan2(-ox, -oz);
  if (LNAME === "calm") {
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


// ---------------- outfits (dari CharDef story.ts + toon files) ----------------
/** TOMMY HOST (Video 123, SCRIPT.md): fedora khaki + jaket olive +
 *  kemeja krem + syal burgundy. Wajah tetap Tommy v3. Kulit #FFE0BD. */
const TOMMY_O: Outfit = {
  ...TOMMY_MAIN, jacket: "#ece9e0", pants: "#cfccc2", boots: "#4a4a4a",
  hat: "cap", cap: "#ece9e0", shirt: "#c0392b", scarf: "#c0392b",
  buttons: "#c0392b",
};
/** RAKA PENCERITA (Video 123, SCRIPT.md): jas navy #22304f + dasi
 *  burgundy #7a1f2b + kemeja putih + celana gelap + sepatu hitam.
 *  Quiff #241a12 tetap. */
const RAKA_O: Outfit = {
  ...RAKA, jacket: "#f2f2ee", shirt: "#0e7c86", tie: "#0e7c86",
  pocketSquare: "#0e7c86", pants: "#d8d8d2", boots: "#555a60",
  buttons: "#0e7c86", shine: false,
};
/** UENO: jas gelap #2a2a30 + dasi burgundy + kacamata bulat +
 *  fedora era Taisho + rambut pendek rapi #3a2a1a (toon-ueno.ts). */
const UENO_O: Outfit = UENO_MAIN;
/** ORANG LATAR STASIUN era 1920-an (2.98D, pakai Pen Tommy): varian
 *  kimono (dress) / jas gelap + fedora / seragam stasiun navy + cap. */
const CREW_VARIANTS: Outfit[] = [
  { jacket: "#8c3b4a", dress: "#8c3b4a", pants: "#3b3f52", boots: "#4a3426", skin: "#FFE0BD", hat: "hair", hair: "#1f1a16", scarf: "#8c3b4a" },
  { jacket: "#2a2a30", pants: "#2a2a30", boots: "#1e1e22", skin: "#E8B88A", hat: "fedora", cap: "#3a2f28", scarf: "#7a1f2b" },
  { jacket: "#22304f", pants: "#22304f", boots: "#1e1e22", skin: "#E8B88A", hat: "cap", cap: "#22304f", scarf: "#22304f" },
  { jacket: "#3f6fb5", dress: "#3f6fb5", pants: "#3b3f52", boots: "#4a3426", skin: "#FFE0BD", hat: "hair", hair: "#241a12", scarf: "#3f6fb5" },
  { jacket: "#6a4a2a", pants: "#4a3a2a", boots: "#5a3b2a", skin: "#FFE0BD", hat: "cap", cap: "#5a4a3a", scarf: "#6a4a2a" },
  { jacket: "#5d7a3a", dress: "#5d7a3a", pants: "#3b3f52", boots: "#4a3426", skin: "#E8B88A", hat: "hair", hair: "#3a2a22", scarf: "#5d7a3a" },
];

const SWAPS_TOMMY = [RAKA_S3A_W / FPS, TOMMY_S3_W / FPS, TOMMY_S3_END / FPS, RAKA_S3B_END / FPS, TOMMY_S5_W / FPS, RAKA_S5_END / FPS, TOMMY_S7_W / FPS, RAKA_S7_END / FPS, SUBSCRIBE / FPS];
const SWAPS_RAKA = [RAKA_S1_END / FPS, RAKA_S3A_W / FPS, TOMMY_S3_W / FPS, RAKA_S3B_W / FPS, RAKA_S3B_END / FPS, TOMMY_S5_W / FPS, RAKA_S5_W / FPS, RAKA_S5_END / FPS, TOMMY_S7_W / FPS, RAKA_S7_W / FPS, SUBSCRIBE / FPS];
const SWAPS_UENO = [RAKA_S3A_W / FPS, RAKA_S3B_END / FPS, SUBSCRIBE / FPS];

/** TOMMY — depan / punggung. talk = lip-sync 4,2 Hz saat dialog S3 + S5 + S7. */
const tommy = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 1.11; // napas 0,45 Hz (stand breathes)
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2900, SWAPS_TOMMY), phase, talk,
    ...(action === "point" ? { prop: "write" as const } : {}),
    ...(action === "wave" ? { wave: 0.4 + 0.4 * Math.sin(f * 0.35) } : {}),
    ...(action === "cross" ? { prop: "chest" as const } : {}),
    ...(action === "shock" ? { prop: "write" as const } : {}),
    ...(action === "paint" ? { prop: "write" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2900, SWAPS_TOMMY), phase, talk, look: 0 };
  out.places.push(person(cam, { i: 2900, o: TOMMY_O, okey: "tommy", toon: "tommy" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** RAKA — depan / punggung. talk = lip-sync 4,2 Hz saat dialog S1 + S3 + S5 + S7.
 *  action "sit" = duduk-berlutut di tanah (mode "sit" toon-raka: pinggul
 *  ~0,46 m, kepala ~1,10-1,34 m — dipakai S1 hook: Raka berlutut di
 *  samping Hachi). */
const raka = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 0.97, mirror = false) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 2.22;
  const fo: FrontOpts = {
    mode: action === "sit" ? "sit" : "stand", expr, blink: lidAt(t, 2901, SWAPS_RAKA), phase, talk,
    ...(action === "point" || action === "paint" || action === "armout" ? { prop: "write" as const } : {}),
    ...(action === "wave" ? { wave: 0.4 + 0.4 * Math.sin(f * 0.35 + 1) } : {}),
  };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2901, SWAPS_RAKA), phase, talk, look: 0 };
  out.places.push(person(cam, { i: 2901, o: RAKA_O, okey: "raka", toon: "raka" }, x, yOff, z, { side: false, mirror, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** UENO — depan / punggung. TIDAK bicara (talk selalu 0); action
 *  "walk" = berjalan bersama Hachi (S2, posisi dari uenoAt).
 *  Tas kulit diposisikan world.ts di sisi Ueno. */
const ueno = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1) => {
  const phase = fq(f) / 66.7 + 3.33;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2902, SWAPS_UENO), phase, talk: 0,
    ...(action === "point" || action === "press" ? { prop: "write" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk: 0 };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2902, SWAPS_UENO), phase, talk: 0, look: 0 };
  out.places.push(person(cam, { i: 2902, o: UENO_O, okey: "ueno", toon: "ueno" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** satu orang latar stasiun (v2: SEMUA orang harus stickman 2.98D;
 *  figur 3D DIHAPUS): varian kimono/jas/seragam, skala 0,95, sol di lantai
 *  (yOff 0). Dipanggil stage() untuk semua shot; frustum culling di
 *  world.ts menyembunyikan yang di luar frame. */
const wargaCrowd = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, yOff = 0, scale = 0.95) => {
  const i = 3000 + k;
  const o = CREW_VARIANTS[k % CREW_VARIANTS.length];
  const isSide = k % 3 === 1;
  out.places.push(person(cam, { i, o, okey: `warga${k % 4}`, toon: "tommy" }, x, yOff, z, { side: isSide, mirror: isSide && x < 0, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0 }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, scale));
  blob(out, x, yOff, z, scale);
};

// ---------------- stage ----------------
export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  // DY: tanah semak / stasiun lapangan y = 0 — sol karakter di 0.
  const DY = 0;
  const tom = tommyAt(f), rak = rakaAt(f), uen = uenoAt(f);
  const tomExpr = tommyExpr(f) as Expr, rakExpr = rakaExpr(f) as Expr, uenExpr = uenoExpr(f) as Expr;
  const cast = castFor(id);
  for (const m of cast) {
    const x = m.pos[0], z = m.pos[2], yOff = m.pos[1] + DY;
    if (m.who === "raka" && id === 999) {
      // S7c: duo berjalan menjauh ke utara (posisi dari rakaAt — lerp
      // z 2,0 -> -2,0 selama shot; wide, kaki tidak terbaca detail).
      raka(cam, t, f, out, rakExpr, rak[0], rak[2], rak[1] + DY, false, m.action, 0.97);
    } else if (m.who === "raka") {
      raka(cam, t, f, out, rakExpr, x, z, yOff, false, m.action, 0.97, false);
    } else if (m.who === "tommy" && id === 999) {
      tommy(cam, t, f, out, tomExpr, tom[0], tom[2], tom[1] + DY, false, m.action, 1);
    } else if (m.who === "tommy") {
      tommy(cam, t, f, out, tomExpr, x, z, yOff, false, m.action, 1);
    } else if (m.who === "ueno" && id === 999) {
      // S2: Ueno BERJALAN dari pintu kereta ke plaza (posisi dari uenoAt).
      ueno(cam, t, f, out, uenExpr, uen[0], uen[2], uen[1] + DY, false, m.action, 1);
    } else if (m.who === "ueno") {
      ueno(cam, t, f, out, uenExpr, x, z, yOff, false, m.action, 1);
    }
  }
  // ORANG LATAR STASIUN 2.98D (Kondo 8 Des ~06:11 WIB "kok orang lain
  // bukan 2,98d stickman"): SEMUA orang harus stickman 2.98D — figur 3D
  // silinder/bola DIHAPUS. 8 orang di plaza + 4 di peron + 4 di alun-alun
  // patung; frustum culling di world.ts menyembunyikan yang di luar frame.
  for (let k = 0; k < DECK_CREW.length; k++) {
    wargaCrowd(cam, f, out, k, DECK_CREW[k][0], DECK_CREW[k][1], "neutral", DY);
  }
  for (let k = 0; k < PIER_CREW.length; k++) {
    wargaCrowd(cam, f, out, 10 + k, PIER_CREW[k][0], PIER_CREW[k][1], "neutral", DY);
  }
  for (let k = 0; k < CELL_CREW.length; k++) {
    wargaCrowd(cam, f, out, 20 + k, CELL_CREW[k][0], CELL_CREW[k][1], "neutral", DY);
  }
  // S3b KILAS-BALIK: penumpang turun dari kereta (pintu -11,0 -> plaza),
  // Ueno TIDAK ada di antara mereka — Hachi menatap pintu kosong.
  if (id === 999) {
    const ps = passengersAt(f);
    for (let k = 0; k < ps.length; k++) {
      wargaCrowd(cam, f, out, 40 + k, ps[k][0], ps[k][2], "neutral", DY);
    }
  }
  // S4 MUSIM: hujan (f660-719) lalu salju (f720-779) di atas gerbang tiket
  // — kartu billboard tipis di depan kamera (soft, depthWrite false).
  if (id === 999 && rainAt(f)) {
    out.fx.push({ key: "rain|streaks", cw: 512, ch: 256,
      draw: (p) => {
        for (let i = 0; i < 42; i++) {
          const x = hh(i, 3) * 512, y = hh(i, 5) * 256;
          // TANPA outline tinta (argumen ke-4 false): p.line default menggambar
          // outline INK tebal di sekeliling garis -> di still r1 hujan jadi
          // "ulat hitam" raksasa. Garis tipis semi-transparan saja.
          p.line([[x, y], [x - 16, y + 42]], "rgba(200,212,232,0.7)", 2, false);
        }
      },
      x: 0, y: 1.7, z: -1.2, w: 7, h: 3.4, soft: true });
  }
  if (id === 999 && snowAt(f)) {
    out.fx.push({ key: "snow|flakes", cw: 512, ch: 256,
      draw: (p) => {
        // r7: salju = titik KECIL lembut (v1: r 1,5-4,0 di kanvas 512 =
        // lingkaran putih besar seperti polkadot di still s4-snow).
        for (let i = 0; i < 110; i++) {
          const x = hh(i, 7) * 512, y = hh(i, 11) * 256, r = 0.8 + hh(i, 13) * 0.9;
          p.dot(x, y, r, "rgba(244,248,255,0.85)");
        }
      },
      x: 0, y: 1.7, z: -1.2, w: 7, h: 3.4, soft: true });
  }
  void cast; // castFor() sudah divalidasi (throw bila id tidak dikenal).
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
