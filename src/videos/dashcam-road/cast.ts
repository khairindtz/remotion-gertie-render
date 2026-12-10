// Dashcam Road — cast sebagai sprite 2D ber-cahaya di dunia 3D.
// TOMMY (fedora khaki + jaket lapangan olive + syal rust, identitas v3,
// suara Weary Suitcase) + RAKA (jaket puffer biru gelap + syal merah,
// pengemudi musim dingin, suara Absorbed Paintbox) +
// DRIVER RUSIA (jaket tebal abu + topi ushanka cokelat, TIDAK bicara) +
// SCAMMER (mantel abu panjang + topi hitam, TIDAK bicara) + POLISI
// (seragam biru gelap + topi polisi, TIDAK bicara) + PEJALAN KAKI LATAR
// (10 orang musim dingin di trotoar, semua 2.98D).
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (lead visual, kamera mengikutinya); TOMMY = karakter
// utama channel. DEBAT: Raka menyatakan fakta -> Tommy meragukan ->
// bukti memutuskan (alur halus, kolam Franklin, tuang minyak).
// DIALOG (lip-sync 4,2 Hz via talkAt(), mulut "O" hanya saat bicara,
// TERTUTUP bila tidak bicara): RAKA S1 f0-113, S3 f355-462 + f604-697,
// S5 f1173-1224, S7 f2042-2088; TOMMY S3 f467-600, S5 f1107-1169,
// S7 f1973-2037. FRANKLIN + KAPTEN tidak bicara.
// 2.98D TETAP — SEMUA orang (termasuk awak latar) stickman 2.98D; figur 3D
// manusia DILARANG. Kartu 600x1000, sol y=975, tinggi ±2,25 m, billboard
// yaw-only, contact blob di tiap titik kontak, idle (napas/kedip/head bob),
// kaki menapak saat jalan (fase dari JARAK TEMPUH, bukan waktu).
// JANGAN JALAN MUNDUR (Kondo 8 Des ~06:13 WIB): kamera S5 di sisi SELATAN
// (trackingSide side "right" -> z target+5,5, menghadap utara):
// kanan-layar = +x = arah jalan Raka -> walker mirror = FALSE.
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
  bodyFront as bodyFrontFranklin, bodySide as bodySideFranklin, bodyBack as bodyBackFranklin,
  FRANKLIN_MAIN, Pen as PenFranklin,
} from "./toon-franklin";
import {
  bodyFront as bodyFrontKapten, bodySide as bodySideKapten, bodyBack as bodyBackKapten,
  KAPTEN_MAIN, Pen as PenKapten,
} from "./toon-kapten";
import { bodyFront, bodySide, bodyBack } from "./toon-tommy";
import {
  FPS, clamp01,
  RAKA_S1_END, RAKA_S3A_W, TOMMY_S3_W, TOMMY_S3_END,
  RAKA_S3B_W, RAKA_S3B_END, TOMMY_S5_W, RAKA_S5_W, RAKA_S5_END,
  TOMMY_S7_W, RAKA_S7_W, RAKA_S7_END, SUBSCRIBE, DECK_CREW,
  tommyAt, rakaAt, driverAt, policeAt, scammerAt,
  tommyExpr, rakaExpr, driverExpr, policeExpr, scammerExpr,
  scammerFallen,
  talkAt, tommyTalking, rakaTalking,
  castFor, lightAt, oilCanAt, spoonAt,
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
let LNAME: "storm" | "calm" = "storm";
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

type Who = { i: number; o: Outfit; okey: string; toon: "tommy" | "raka" | "franklin" | "kapten" };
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
    pen: who.toon === "raka" ? PenRaka : who.toon === "franklin" ? PenFranklin : who.toon === "kapten" ? PenKapten : Pen,
    // 2.98D: wrap the body draw in apply298 v2 (volumetric shading + rim + AO).
    // Tiap toon file punya bodyFront/Side/Back sendiri (struktur sama).
    draw: (p) => {
      if (who.toon === "raka") {
        if (view.back) bodyBackRaka(p, who.o, b2); else if (view.side) bodySideRaka(p, who.o, s2); else bodyFrontRaka(p, who.o, f2);
      } else if (who.toon === "franklin") {
        if (view.back) bodyBackFranklin(p, who.o, b2); else if (view.side) bodySideFranklin(p, who.o, s2); else bodyFrontFranklin(p, who.o, f2);
      } else if (who.toon === "kapten") {
        if (view.back) bodyBackKapten(p, who.o, b2); else if (view.side) bodySideKapten(p, who.o, s2); else bodyFrontKapten(p, who.o, f2);
      } else {
        if (view.back) bodyBack(p, who.o, b2); else if (view.side) bodySide(p, who.o, s2); else bodyFront(p, who.o, f2);
      }
      apply298(p);
    },
    size: [w, h, k],
  };
};

const CONTACT: Record<"storm" | "calm", [number, number, number]> = {
  storm: [0.14, 0.15, 0.2], // langit badai: blob kontak abu-abu dingin
  calm: [0.2, 0.19, 0.28], // laut tenang golden hour: blob hangat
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
/** TOMMY: identitas v3 (disetujui Kondo 7 Des ~23:07 WIB) — fedora khaki
 *  #6B6046 + jaket lapangan olive #9c8a58 + syal rust #9c4a2f + kemeja krem
 *  #f2e8d5 + kancing kuningan #B08D3E. Kulit #FFE0BD. */
const TOMMY_O: Outfit = TOMMY_MAIN;
/** RAKA PENGEMUDI MUSIM DINGIN (Video 112, SCRIPT.md): jaket puffer biru
 *  gelap #1f3a5f + kemeja putih #f7f5ef + SYAL MERAH #a83232 di leher
 *  + celana gelap #3a3630 + bot cokelat #2a2018 + kancing kuningan #c9a227.
 *  `tie` + `pocketSquare` bawaan RAKA dibuang. Quiff #241a12 tetap. */
const { pocketSquare: _ps, tie: _tie, ...RAKA_BASE } = RAKA;
const RAKA_O: Outfit = {
  ...RAKA_BASE, jacket: "#1f3a5f", shirt: "#f7f5ef", scarf: "#a83232",
  pants: "#3a3630", boots: "#2a2018", buttons: "#c9a227", shine: false,
};
/** DRIVER RUSIA: jaket tebal abu #6a6f75 + topi ushanka cokelat #6d4c2f. */
const DRIVER_O: Outfit = {
  ...FRANKLIN_MAIN, jacket: "#6a6f75", pants: "#3a3630", boots: "#2a2320",
  skin: "#FFE0BD", hat: "cap", cap: "#6d4c2f", scarf: "#8a7a6a",
};
/** POLISI: seragam biru gelap #1f2a4a + topi polisi. */
const POLICE_O: Outfit = {
  ...KAPTEN_MAIN, jacket: "#1f2a4a", pants: "#1f2a30", boots: "#2a2018",
  skin: "#FFE0BD", hat: "captain", cap: "#1f2a4a", scarf: "#f7f2e8",
};
/** SCAMMER: mantel abu panjang #5a5a60 + topi hitam #1f1a16. */
const SCAMMER_O: Outfit = {
  jacket: "#5a5a60", pants: "#3a3630", boots: "#2a2320", skin: "#E8B88A",
  hat: "cap", cap: "#1f1a16", scarf: "#3a3630",
};
/** PEJALAN KAKI MUSIM DINGIN (latar di trotoar, 2.98D, pakai Pen Tommy):
 *  varian mantel musim dingin + topi/syal warna-warni. */
const CREW_VARIANTS: Outfit[] = [
  { jacket: "#2a3a5f", pants: "#3a3630", boots: "#2a2320", skin: "#FFE0BD", hat: "cap", cap: "#6d4c2f", scarf: "#a83232" },
  { jacket: "#7a2a2a", pants: "#3a3630", boots: "#2a2320", skin: "#E8B88A", hat: "hair", hair: "#241a12", scarf: "#f7f5ef" },
  { jacket: "#3a5a3a", pants: "#3a3630", boots: "#2a2320", skin: "#FFE0BD", hat: "cap", cap: "#1f1a16", scarf: "#c9a227" },
  { jacket: "#6d4c2f", pants: "#3a3630", boots: "#2a2320", skin: "#E8B88A", hat: "hair", hair: "#5a3b2a", scarf: "#2a3a5f" },
  { jacket: "#5a5a60", pants: "#3a3630", boots: "#2a2320", skin: "#FFE0BD", hat: "cap", cap: "#f2ede4", scarf: "#a83232" },
  { jacket: "#8a7a3a", pants: "#3a3630", boots: "#2a2320", skin: "#E8B88A", hat: "hair", hair: "#1f1a16", scarf: "#f7f5ef" },
];

const SWAPS_TOMMY = [RAKA_S3A_W / FPS, TOMMY_S3_W / FPS, TOMMY_S3_END / FPS, RAKA_S3B_END / FPS, TOMMY_S5_W / FPS, RAKA_S5_END / FPS, TOMMY_S7_W / FPS, RAKA_S7_END / FPS, SUBSCRIBE / FPS];
const SWAPS_RAKA = [RAKA_S1_END / FPS, RAKA_S3A_W / FPS, TOMMY_S3_W / FPS, RAKA_S3B_W / FPS, RAKA_S3B_END / FPS, TOMMY_S5_W / FPS, RAKA_S5_W / FPS, RAKA_S5_END / FPS, TOMMY_S7_W / FPS, RAKA_S7_W / FPS, SUBSCRIBE / FPS];
const SWAPS_FRANKLIN = [RAKA_S3A_W / FPS, RAKA_S3B_END / FPS, SUBSCRIBE / FPS];
const SWAPS_KAPTEN = [TOMMY_S5_W / FPS, RAKA_S5_END / FPS, SUBSCRIBE / FPS];

/** TOMMY — depan / punggung. talk = lip-sync 4,2 Hz saat dialog S3 + S5 + S7. */
const tommy = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const phase = fq(f) / 66.7 + 1.11; // napas 0,45 Hz (stand breathes)
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2900, SWAPS_TOMMY), phase, talk,
    ...(action === "point" ? { prop: "write" as const } : {}),
    ...(action === "wave" ? { wave: 0.4 + 0.4 * Math.sin(f * 0.35) } : {}),
    ...(action === "cross" ? { prop: "chest" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2900, SWAPS_TOMMY), phase, talk, look: 0 };
  out.places.push(person(cam, { i: 2900, o: TOMMY_O, okey: "tommy", toon: "tommy" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** RAKA — depan / punggung. talk = lip-sync 4,2 Hz saat dialog
 *  S1 + S3 + S5 + S7. action "point" = prop "write" (lengan kanan terulur
 *  ke samping, menunjuk). "carry" / "idle" = lengan menggantung — kaleng
 *  minyak 3D diposisikan world.ts di tangan yang menggantung (pinggul),
 *  BUKAN di tangan terulur setinggi bahu (v1: kaleng menutupi wajah,
 *  terbukti still S1 f15 + S5 f1100). */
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
  out.places.push(person(cam, { i: 2901, o: RAKA_O, okey: "raka", toon: "raka" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** DRIVER RUSIA — depan / punggung. TIDAK bicara (talk selalu 0). */
const driver = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1) => {
  const phase = fq(f) / 66.7 + 3.33;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2902, SWAPS_FRANKLIN), phase, talk: 0,
    ...(action === "point" ? { prop: "write" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk: 0 };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2902, SWAPS_FRANKLIN), phase, talk: 0, look: 0 };
  out.places.push(person(cam, { i: 2902, o: DRIVER_O, okey: "driver", toon: "franklin" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** POLISI — depan / punggung. TIDAK bicara (talk selalu 0); action
 *  "order" = lengan menunjuk (prop "write"). */
const police = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1) => {
  const phase = fq(f) / 66.7 + 4.44;
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2903, SWAPS_KAPTEN), phase, talk: 0,
    ...(action === "order" ? { prop: "write" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk: 0 };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2903, SWAPS_KAPTEN), phase, talk: 0, look: 0 };
  out.places.push(person(cam, { i: 2903, o: POLICE_O, okey: "police", toon: "kapten" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale));
  blob(out, x, yOff, z, scale);
};
/** SCAMMER — depan / punggung. TIDAK bicara. Saat jatuh (f660-1359) kartu
 *  di-roll 90° (terbaring di aspal); saat melompat (f599-660) mode march. */
const scammer = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, yOff = 0, back = false, action = "idle", scale = 1) => {
  const phase = fq(f) / 66.7 + 5.55;
  const fallen = scammerFallen(f);
  const fo: FrontOpts = {
    mode: "stand", expr, blink: lidAt(t, 2904, SWAPS_KAPTEN), phase, talk: 0,
    ...(action === "point" ? { prop: "write" as const } : {}),
  };
  const so: SideOpts = { mode: "stand", talk: 0 };
  const bo: BackOpts = { mode: "stand", expr, blink: lidAt(t, 2904, SWAPS_KAPTEN), phase, talk: 0, look: 0 };
  out.places.push(person(cam, { i: 2904, o: SCAMMER_O, okey: "scammer", toon: "tommy" }, x, yOff, z, { side: false, mirror: false, back }, fo, so, bo, scale, fallen ? 1.35 : 0));
  if (!fallen) blob(out, x, yOff, z, scale);
};
/** satu pejalan kaki di trotoar (v2: SEMUA orang harus stickman 2.98D; figur 3D
 *  di buildRandom.ts DIHAPUS): varian baju pelaut, skala 0,95, sol di dek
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
  // DY: permukaan jalan y = 0 — sol karakter di 0 (trotoar 0,12).
  const DY = 0;
  const tom = tommyAt(f), rak = rakaAt(f), drv = driverAt(f), pol = policeAt(f), scm = scammerAt(f);
  const tomExpr = tommyExpr(f) as Expr, rakExpr = rakaExpr(f) as Expr, drvExpr = driverExpr(f) as Expr, polExpr = policeExpr(f) as Expr, scmExpr = scammerExpr(f) as Expr;
  const cast = castFor(id);
  switch (id) {
    case 1: { // HOOK: LOW CU — RAKA BESAR (60-70%) di depan mobil Lada,
      // menunjuk dashcam di kaca depan; mata deadpan TERBUKA.
      raka(cam, t, f, out, rakExpr, rak[0], rak[2], rak[1] + DY, false, "point", 0.97);
      break;
    }
    case 2: { // METEOR — duo menengadah ke langit (bola api + asap ganda).
      raka(cam, t, f, out, rakExpr, rak[0], rak[2], rak[1] + DY, false, "idle", 0.97);
      tommy(cam, t, f, out, tomExpr, tom[0], tom[2], tom[1] + DY, false, "idle", 1);
      break;
    }
    case 3: { // ORBIT debat ronde 1 — RAKA menunjuk dashcam (lip-sync
      // f301-392 + f489-553) vs TOMMY menyilang tangan (f396-484).
      raka(cam, t, f, out, rakExpr, rak[0], rak[2], rak[1] + DY, false, "point", 0.97);
      tommy(cam, t, f, out, tomExpr, tom[0], tom[2], tom[1] + DY, false, "cross", 1);
      break;
    }
    case 4: { // PENIPUAN — SCAMMER melompat ke depan mobil lalu jatuh
      // berbaring (roll 90°); DRIVER keluar dari mobil maroon; POLISI mendekat.
      scammer(cam, t, f, out, scmExpr, scm[0], scm[2], scm[1] + DY, false, "idle", 1);
      driver(cam, t, f, out, drvExpr, drv[0], drv[2], drv[1] + DY, false, "idle", 1);
      police(cam, t, f, out, polExpr, pol[0], pol[2], pol[1] + DY, false, "idle", 1);
      break;
    }
    case 5: { // AKSI — RAKA menunjuk dashcam (lip-sync f1006-1083);
      // TOMMY kaget (lip-sync f931-1001).
      raka(cam, t, f, out, rakExpr, rak[0], rak[2], rak[1] + DY, false, "point", 0.97);
      tommy(cam, t, f, out, tomExpr, tom[0], tom[2], tom[1] + DY, false, "shock", 1);
      break;
    }
    case 6: { // MEKANISME — POLISI menonton rekaman; SCAMMER berjalan pergi.
      police(cam, t, f, out, polExpr, pol[0], pol[2], pol[1] + DY, false, "idle", 1);
      scammer(cam, t, f, out, scmExpr, scm[0], scm[2], scm[1] + DY, false, "walk", 1);
      break;
    }
    case 7: { // DEADPAN — RAKA + TOMMY idle di jalan tenang (musik berhenti).
      raka(cam, t, f, out, rakExpr, rak[0], rak[2], rak[1] + DY, false, "idle", 0.97);
      tommy(cam, t, f, out, tomExpr, tom[0], tom[2], tom[1] + DY, false, "idle", 1);
      break;
    }
    case 8: { // FLY-OVER kota senja: tidak ada karakter utama (hanya kerumunan).
      break;
    }
    case 9: { // CALLBACK — duo tersenyum (grin).
      raka(cam, t, f, out, rakExpr, rak[0], rak[2], rak[1] + DY, false, "idle", 0.97);
      tommy(cam, t, f, out, tomExpr, tom[0], tom[2], tom[1] + DY, false, "idle", 1);
      break;
    }
    case 10: { // CTA — duo idle, lalu fade hitam (fadeAt di Easy).
      raka(cam, t, f, out, rakExpr, rak[0], rak[2], rak[1] + DY, false, "idle", 0.97);
      tommy(cam, t, f, out, tomExpr, tom[0], tom[2], tom[1] + DY, false, "idle", 1);
      break;
    }
    default: break;
  }
  // PEJALAN KAKI 2.98D (Kondo 8 Des ~06:11 WIB "kok orang lain bukan 2,98d
  // stickman"): SEMUA orang harus stickman 2.98D. Kerumunan kartu di
  // SEMUA shot (10 posisi DECK_CREW di trotoar, yOff 0,12); frustum
  // culling di world.ts menyembunyikan yang di luar frame.
  for (let k = 0; k < DECK_CREW.length; k++) {
    wargaCrowd(cam, f, out, k, DECK_CREW[k][0], DECK_CREW[k][1], "neutral", 0.12);
  }
  void cast;
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
