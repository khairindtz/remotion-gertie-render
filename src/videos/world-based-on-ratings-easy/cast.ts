// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for
// World Based On Ratings (Video 78, Global, True Toon Tales).
// Mia (young woman: yellow blouse / red wedding dress / grey prison uniform),
// the waiter (white shirt + black apron + tray), the boyfriend (blue shirt),
// the driver (dark jacket + cap), the bride (white dress), the 5-star guest
// (suit + top hat), two police officers (navy + caps + handcuffs), and wedding
// guests / street onlookers. Cards live on the NOINK layer so the world ink
// pass never outlines their quads.
// KUALITAS REFERENSI — VIDEO MENARA AIR: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height); kostum = profesi dalam
// 1 detik; genggaman BENAR (HP digenggam, nampan dipegang, borgol di tangan);
// bentuk SEMPURNA kayak asli + bertekstur; aksi realistis kayak orang beneran
// (cara memotret kue, cara menumpahkan kopi, cara mengetuk HP, cara memborgol).
// RATING BADGE: tiap karakter punya kartu bintang + angka di atas kepala
// (Fx billboard). Angka Mia SELALU dari story.ts miaRatingAt(f) — cast TIDAK
// hardcode angka. Bintang emas = terisi, abu-abu = kosong, merah = bintang
// satu yang jatuh.
// Walk cycle (skill): kaki +/-15 derajat berlawanan fase, bob 2x frekuensi,
// lengan berlawanan — dan yang berjalan HARUS MAJU (translate), bukan treadmill.
// Perpindahan karakter di video ini terjadi LEWAT HARD CUT (posisi *At
// story.ts melompat di batas shot) — tidak ada jalan di dalam shot, jadi
// tidak ada walker di sini.
// NARASI BENAR (voice Miles, 281 kata, 70,15 dtk, TOTAL 2105 f, end card
// dari f2026) — Mia 4.9 bintang -> kue mahal -> tukar review -> pelayan
// tumpah kopi -> satu bintang -> rating jatuh -> pernikahan -> pacar/sopir/
// orang asing satu bintang -> ditertawakan -> nol -> polisi -> penjara ->
// CTA. Shot boundaries di story.ts adalah word-END dari words.json
// (ground truth); cast mengikuti SHOTS story.ts karena itulah yang
// men-dispatch stage(id). Semua posisi + state animasi diimpor dari ./story
// (miaAt/waiterAt/boyfriendAt/driverAt/policeAt/brideAt/guestSeatAt,
// miaRatingAt/starsFallAt/redStarAt/spillAt/arrestAt, CAFE/WAITER_AT/STREET/
// WEDDING_ARCH/MIA_BEG/BOYFRIEND_AT/DRIVER_AT/GUEST_TABLE/POLICE_AT/
// PRISON_CELL/BARS_X/BRIDE_AT).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, townsfolk, fxShadow, fxContact,
  Outfit, Expr, FrontOpts, SideOpts,
} from "./toon";
import {
  FPS, SHOTS, smooth, clamp01,
  miaRatingAt, starsFallAt, redStarAt, spillAt, arrestAt,
  miaAt, waiterAt, boyfriendAt, driverAt, brideAt,
  CAFE,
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
  scale?: number; mirror?: boolean; yaw?: number; roll?: number; size?: [number, number, number];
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
    s += Math.round(15 + 54 * hh(i * 31 + n, 13));
  }
  return 0;
};
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? q(v) : v));

type Who = { i: number; o: Outfit; okey: string };
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean }, fo: FrontOpts, so: SideOpts, scale = 1): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const key = view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`;
  return {
    key, x, y, z, scale, mirror, tierKey: `${w}`,
    draw: (p) => (view.side ? bodySide(p, who.o, s2) : bodyFront(p, who.o, f2)),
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

// ---------------- outfits (warna = identitas, SAMA dengan referensi) ----------------
/** MIA — KAFE: blus kuning + rok biru + rambut coklat panjang (hat "hair").
 *  Tokoh utama: wajah besar, senyum palsu di S4, kaget di S5, putus asa di S7. */
const MIA_CAFE_O: Outfit = { jacket: "#e8b93a", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#5a3b2a", dress: "#3f6fb5", skin: "#ffe2c2", buttons: "#d8a03a" };
/** MIA — PERNIKAHAN: gaun merah + rambut coklat (gaun = dress merah). */
const MIA_WEDDING_O: Outfit = { jacket: "#c8352c", pants: "#3b3f52", boots: "#4a3426", hat: "hair", hair: "#5a3b2a", dress: "#c8352c", skin: "#ffe2c2", buttons: "#e8c45a" };
/** MIA — PENJARA: seragam abu-abu polos + rambut coklat. */
const MIA_PRISON_O: Outfit = { jacket: "#8a8a8a", pants: "#6a6a6a", boots: "#3a3a3a", hat: "hair", hair: "#5a3b2a", skin: "#ffe2c2", buttons: "#5a5a5a" };
/** PELAYAN: kemeja putih + celana hitam + apron putih (vest) + topi kecil. */
const WAITER_O: Outfit = { jacket: "#f1efe6", pants: "#2a2f45", boots: "#1a1a1a", hat: "cap", cap: "#2a2f45", vest: "#ffffff", skin: "#ecd0b6", buttons: "#2a2f45" };
/** PACAR: kemeja biru + celana gelap + rambut hitam. */
const BOYFRIEND_O: Outfit = { jacket: "#3f6fb5", pants: "#2a2f45", boots: "#4a3426", hat: "hair", hair: "#2a2018", skin: "#f5c9a0", buttons: "#e8e2d2" };
/** SOPIR: jaket gelap + topi sopir biru + kulit sawo matang. */
const DRIVER_O: Outfit = { jacket: "#3a3a40", pants: "#2a2f45", boots: "#1a1a1a", hat: "cap", cap: "#2f5f9e", skin: "#c99067", buttons: "#d8d8d8" };
/** POLISI: seragam biru tua + topi + kancing emas. */
const POLICE_O: Outfit = { jacket: "#2f4a8a", pants: "#2a2f45", boots: "#1a1a1a", hat: "cap", cap: "#1a2a4a", buttons: "#e8c45a", skin: "#ffe2c2", vest: "#f1efe6" };
/** PENGANTIN: gaun putih + rambut pirang. */
const BRIDE_O: Outfit = { jacket: "#f8f4ec", pants: "#f8f4ec", boots: "#f8f4ec", hat: "hair", hair: "#e8c45a", dress: "#f8f4ec", skin: "#ffe2c2" };
/** TAMU 5 BINTANG: jas hijau tua + topi tinggi + kancing emas. */
const GUEST5_O: Outfit = { jacket: "#2f4a3a", pants: "#2a2f45", boots: "#1a1a1a", hat: "tophat", buttons: "#e8c45a", skin: "#ecd0b6", vest: "#f1efe6" };

/** satu orang berdiri menghadap kamera (front), + bayangan kontak.
 *  Posisi SELALU dari story.ts (*At) — jangan hardcode koordinat di sini. */
const stand = (cam: CamInfo, t: number, f: number, out: Stage, i: number, o: Outfit, okey: string, x: number, z: number, expr: Expr, opts: { prop?: FrontOpts["prop"]; headTilt?: number; look?: number; wave?: number } = {}) => {
  void f;
  out.places.push(person(cam, { i, o, okey }, x, 0, z, { side: false, mirror: false },
    // MOVING HOLD (Kondo 5 Des ~03:11 WIB): phase SELALU digerakkan waktu —
    // laugh = siklus 1 dtk (bob 2 Hz), lainnya = siklus 4 dtk (napas + sway).
    // Sebelumnya stand non-laugh phase 0 = pose beku kecuali kedip (stiker).
    { mode: "stand", expr, blink: lidAt(t, i, []), prop: opts.prop ?? null, headTilt: opts.headTilt ?? 0, look: opts.look ?? 0, phase: expr === "laugh" ? (t % 1) : ((t % 4) / 4), wave: opts.wave ?? 0 },
    { mode: "march", phase: 0, stride: 1 }));
  blob(out, x, 0, z);
};
const mia = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, o: Outfit, okey: string, opts: { headTilt?: number; wave?: number } = {}) => stand(cam, t, f, out, 7800, o, okey, x, z, expr, opts);
const waiter = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, opts: { headTilt?: number } = {}) => stand(cam, t, f, out, 7810, WAITER_O, "waiter", x, z, expr, opts);
const boyfriend = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number) => stand(cam, t, f, out, 7820, BOYFRIEND_O, "boyfriend", x, z, expr);
const driver = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number) => stand(cam, t, f, out, 7830, DRIVER_O, "driver", x, z, expr);
const police = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, k: number) => stand(cam, t, f, out, 7840 + k, POLICE_O, `police${k}`, x, z, expr);
const bride = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number) => stand(cam, t, f, out, 7850, BRIDE_O, "bride", x, z, expr);
const guest5 = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number) => stand(cam, t, f, out, 7860, GUEST5_O, "guest5", x, z, expr);
/** satu penonton latar, front-facing */
const onlooker = (cam: CamInfo, t: number, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, wave = 0, headTilt = 0) => {
  const i = 7870 + k;
  out.places.push(person(cam, { i, o: townsfolk(10 + k), okey: `town${k}` }, x, 0, z, { side: false, mirror: false },
    // MOVING HOLD (Kondo 5 Des ~03:11 WIB): sama seperti stand() — phase
    // selalu digerakkan waktu (laugh 1 dtk, lainnya napas 4 dtk).
    { mode: "stand", expr, blink: lidAt(t, i, []), wave, headTilt, phase: expr === "laugh" ? (t % 1) : ((t % 4) / 4) }, {}));
  blob(out, x, 0, z);
};

/** progres 0..1 di dalam satu shot (dari batas SHOTS story.ts) */
const shotU = (f: number, id: number) => {
  const s = SHOTS[id - 1];
  if (!s || s.b <= s.a) return 0;
  return clamp01((f - s.a) / (s.b - s.a));
};

// ---------------- Fx drawings: props with more detail than the flat characters ----------------
/** teks kecil di atas kanvas Pen (Pen tidak punya method teks — pakai g mentah).
 *  Koordinat dalam unit desain kanvas, ikut skala Pool. */
const label = (p: Pen, x: number, y: number, txt: string, px: number, col: string) => {
  const g = p.g;
  g.save();
  g.font = `bold ${px}px Arial, sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col;
  g.fillText(txt, x, y);
  g.restore();
};

/** titik-titik bintang 5 (10 titik: luar/dalam bergantian). */
const starPts = (cx: number, cy: number, R: number, r: number, rot = -90): [number, number][] => {
  const pts: [number, number][] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((rot + i * 36) * Math.PI) / 180, rad = i % 2 === 0 ? R : r;
    pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
  }
  return pts;
};
/** drawRatingBadge: 5 bintang + angka besar di bawahnya. filled = jumlah bintang
 *  emas (0-5); sisanya abu-abu. Angka merah bila 0.0, emas gelap bila >= 4.
 *  Kanvas 500x300: bintang y=105 (R=40), angka y=235 (84px). */
const drawRatingBadge = (rating: number) => (p: Pen) => {
  const filled = Math.round(rating);
  for (let i = 0; i < 5; i++) {
    const cx = 70 + i * 90, col = i < filled ? "#f2c230" : "#9a9a9a";
    p.poly(starPts(cx, 105, 40, 17), col, 5);
    if (i < filled) p.poly(starPts(cx - 6, 98, 14, 6), "#ffe9a8", 0); // kilau bintang emas
  }
  const numCol = rating <= 0.05 ? "#c8352c" : rating >= 4 ? "#8a6a10" : "#1f2a44";
  label(p, 250, 238, rating.toFixed(1), 84, numCol);
};
/** drawRedStar: SATU bintang merah besar jatuh (u 0..1 = dari atas ke bawah)
 *  + burst saat mendarat. Kanvas 400x500. */
const drawRedStar = (u: number) => (p: Pen) => {
  const y = 80 + u * 300;
  p.poly(starPts(200, y, 95, 40), "#c8352c", 6);
  p.poly(starPts(188, y - 12, 34, 14), "#ff8a7a", 0); // kilau
  if (u > 0.85) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      p.dot(200 + 120 * Math.cos(a), y + 120 * Math.sin(a) * 0.6, 7, "#f2c230");
    }
    p.ell(200, y + 90, 70, 14, "rgba(200,53,44,0.25)", 0); // bayangan benturan
  }
};
/** drawFallingStars: 5 bintang emas jatuh beruntun (u 0..1 = progres jatuh).
 *  Kanvas 400x500: bintang mulai di atas, jatuh dengan stagger 0.12. */
const drawFallingStars = (u: number) => (p: Pen) => {
  for (let i = 0; i < 5; i++) {
    const ui = clamp01((u - i * 0.12) / 0.6);
    const y = 50 + ui * 360, x = 60 + i * 70 + Math.sin(ui * 6 + i) * 12;
    const R = 34 - ui * 8;
    p.poly(starPts(x, y, R, R * 0.42), ui > 0.9 ? "#c8352c" : "#f2c230", 4);
  }
};
/** drawCookie: piring putih + kue kecil coklat + remah. Kanvas 400x300. */
const drawCookie = (p: Pen) => {
  p.ell(200, 190, 150, 42, "#f1efe6", 5); // piring
  p.ell(200, 182, 128, 34, "#ffffff", 3);
  // kue kecil: bulat coklat + chocochip + kilau gula
  p.ell(200, 165, 62, 34, "#8a5a34", 5);
  p.ell(200, 158, 62, 26, "#a8724a", 0);
  for (const [cx, cy, r] of [[175, 158, 7], [205, 150, 6], [225, 165, 7], [190, 170, 5], [215, 172, 5]] as const) p.dot(cx, cy, r, "#3a2416");
  p.dot(185, 148, 4, "#f2e6c8"); p.dot(220, 152, 3, "#f2e6c8");
  // remah di piring
  p.dot(120, 185, 4, "#8a5a34"); p.dot(285, 180, 3, "#8a5a34"); p.dot(260, 195, 4, "#a8724a");
};
/** drawPhone: HP hitam + layar biru menyala + bintang di layar.
 *  Kanvas 200x360. Emas + "5.0" = memberi 5 bintang (Mia, S3/S4); MERAH +
 *  "1.0" = memberi SATU bintang (pelayan S5, pacar/sopir/tamu S8) — layar HP
 *  harus cocok dengan cerita. */
const drawPhone = (red: boolean) => (p: Pen) => {
  p.poly([[40, 10], [160, 10], [160, 350], [40, 350]], "#1a1a22", 5); // bodi
  p.poly([[52, 30], [148, 30], [148, 300], [52, 300]], "#7ab8e8", 3); // layar
  p.poly(starPts(100, 130, 42, 18), red ? "#c8352c" : "#f2c230", 4); // bintang di layar
  label(p, 100, 230, red ? "1.0" : "5.0", 44, "#1f2a44");
  p.dot(100, 330, 6, "#3a3a40"); // tombol home
  p.ell(76, 60, 12, 20, "rgba(255,255,255,0.5)", 0); // kilau layar
};
/** drawTray: nampan perak + cangkir kopi + sendok. Kanvas 400x300. */
const drawTray = (p: Pen) => {
  p.ell(200, 210, 160, 36, "#c9ccd2", 5); // nampan
  p.ell(200, 200, 140, 28, "#e8eaee", 3);
  // cangkir putih + kopi + gagang
  p.poly([[140, 110], [240, 110], [230, 190], [150, 190]], "#f1efe6", 5);
  p.ell(190, 110, 50, 12, "#3a2416", 4); // kopi
  p.arc(248, 150, 26, 22, 300, 60, 6, "#f1efe6"); // gagang
  // sendok
  p.stroke([[280, 120], [320, 180]], 8, "#c9ccd2");
  p.ell(322, 186, 14, 10, "#c9ccd2", 3);
};
/** drawCoffeeSpill: cipratan kopi coklat (u 0..1 = mekar) + cangkir terbalik.
 *  Kanvas 400x400. */
const drawCoffeeSpill = (u: number) => (p: Pen) => {
  const R = 20 + u * 130;
  p.ell(200, 240, R, R * 0.45, "#5a3b22", 4); // genangan kopi
  p.ell(200, 230, R * 0.7, R * 0.3, "#7a4a28", 0);
  for (let i = 0; i < 8; i++) { // tetesan terpercik
    const a = (i / 8) * Math.PI * 2;
    p.dot(200 + (R + 20 + (i % 3) * 14) * Math.cos(a), 240 + (R * 0.5 + 10) * Math.sin(a), 6, "#5a3b22");
  }
  // cangkir terbalik di tepi genangan
  p.poly([[300, 180], [360, 180], [350, 230], [310, 230]], "#f1efe6", 4);
  p.ell(330, 180, 30, 8, "#3a2416", 3);
  // uap kopi
  if (u > 0.3) {
    p.stroke([[200, 200], [190, 160], [205, 120]], 5, "rgba(255,255,255,0.7)");
    p.stroke([[230, 200], [240, 165], [228, 130]], 5, "rgba(255,255,255,0.7)");
  }
};
/** drawHandcuffs: dua gelang baja + rantai pendek. Kanvas 400x200. */
const drawHandcuffs = (p: Pen) => {
  // rantai (3 mata)
  for (let i = 0; i < 3; i++) p.ell(200, 100, 18 + i * 2, 12, "#8a8a96", 4);
  p.stroke([[150, 100], [250, 100]], 6, "#8a8a96");
  // gelang kiri + kanan (cincin baja + kilau)
  for (const cx of [110, 290]) {
    p.ell(cx, 100, 62, 62, "#c9ccd2", 6);
    p.ell(cx, 100, 44, 44, "#1a1a22", 4);
    p.arc(cx, 100, 62, 62, 200, 320, 5, "#ffffff"); // kilau baja
    p.dot(cx, 38, 6, "#5a5a62"); // engsel
  }
};

/** kartu rating di atas kepala karakter (x, z): bintang + angka dari story.ts.
 *  y = 2.75 (di atas kepala 2,16 m), ukuran 1,2 x 0,72 m. */
const ratingBadge = (out: Stage, x: number, z: number, rating: number) => {
  const r = Math.round(rating * 10) / 10;
  out.fx.push({ key: `rating${r.toFixed(1)}`, cw: 500, ch: 300, draw: drawRatingBadge(r),
    x, y: 2.75, z, w: 1.2, h: 0.72 });
};
/** kartu HP di tangan karakter (tangan kanan, ~0,35 m ke samping, 1,15 m).
 *  red = layar bintang merah "1.0" (memberi satu bintang); default emas "5.0". */
const phoneAt = (out: Stage, x: number, z: number, key: string, red = false) => {
  out.fx.push({ key, cw: 200, ch: 360, draw: drawPhone(red),
    x: x + 0.38, y: 1.15, z: z + 0.2, w: 0.22, h: 0.4 });
};

/** everything with a face in shot `id` at time t (frame f).
 *  Switch per ID (bukan s.crowd — crowd hanya label). Semua posisi + state
 *  dari story.ts (word-timed, words.json). Ekspresi memakai Expr toon.ts:
 *  senang = "smile"/"grin", khawatir = "nervous", fokus = "stern",
 *  takjub = "shock", bangga = "grin", tenang = "relief", tertawa = "laugh". */
export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  const s = SHOTS[id - 1];
  if (!s) return out;
  LNAME = s.light;
  findSun(cam, SUN);
  const u = shotU(f, id);
  void u;
  switch (id) {
    case 1: {
      // S1 HOOK (0-49): close-up Mia BESAR di balik jeruji penjara, rating 0.0
      // + 5 bintang abu-abu di atas kepala, wajah kaget, low angle. Jeruji 3D
      // (build.ts) jadi foreground — bukan Fx.
      const m = miaAt(f);
      mia(cam, t, f, out, "shock", m.x, m.z, MIA_PRISON_O, "mia-prison");
      ratingBadge(out, m.x, m.z, 0);
      break;
    }
    case 2: {
      // S2 JALAN LEBAR (49-344): Mia 4.9 di tengah keramaian — semua orang
      // punya bintang emas di atas kepala. HARUS BANYAK (kerumunan, bukan 1-2 orang).
      const m = miaAt(f);
      mia(cam, t, f, out, "smile", m.x, m.z, MIA_CAFE_O, "mia-cafe");
      ratingBadge(out, m.x, m.z, 4.9);
      if (f < 179) {
        // S2a wide: 3 penonton + badge masing-masing
        [[-2, 6, 5.0], [3, 7, 4.5], [5, 2, 4.0]].forEach(([x, z, r], k) => {
          onlooker(cam, t, f, out, k, x, z, "smile");
          ratingBadge(out, x, z, r);
        });
      } else {
        // S2b medium: 2 penonton di samping Mia
        [[-1.5, 5.5, 5.0], [2.5, 5, 4.5]].forEach(([x, z, r], k) => {
          onlooker(cam, t, f, out, 10 + k, x, z, "smile");
          ratingBadge(out, x, z, r);
        });
      }
      break;
    }
    case 3: {
      // S3 KAFE (344-553): Mia di meja kafe memegang kue kecil mahal + HP;
      // pelayan tersenyum di samping. Kue TIDAK dimakan — hanya difoto.
      const m = miaAt(f), w = waiterAt(f);
      mia(cam, t, f, out, "smile", m.x, m.z, MIA_CAFE_O, "mia-cafe");
      waiter(cam, t, f, out, "smile", w.x, w.z);
      ratingBadge(out, m.x, m.z, 4.9);
      ratingBadge(out, w.x, w.z, 4.8);
      out.fx.push({ key: "cookie", cw: 400, ch: 300, draw: drawCookie,
        x: CAFE[0] + 0.2, y: 0.95, z: CAFE[1] - 0.3, w: 0.5, h: 0.38 });
      phoneAt(out, m.x, m.z, "phoneMia3");
      if (f >= 458) {
        // S3b close-up: kue + HP BESAR di frame
        out.fx.push({ key: "cookieBig", cw: 400, ch: 300, draw: drawCookie,
          x: CAFE[0] + 0.1, y: 1.0, z: CAFE[1] - 0.2, w: 0.85, h: 0.64 });
      }
      break;
    }
    case 4: {
      // S4 TUKAR REVIEW (553-716): Mia + orang asing, dua HP, jempol ke atas,
      // senyum (palsu — ekspresi grin, mata tetap waspada). Badge 4.9 + 4.7.
      const m = miaAt(f);
      mia(cam, t, f, out, "grin", m.x, m.z, MIA_CAFE_O, "mia-cafe", { wave: 1 });
      onlooker(cam, t, f, out, 20, 1.8, 8.5, "grin", 1);
      ratingBadge(out, m.x, m.z, 4.9);
      ratingBadge(out, 1.8, 8.5, 4.7);
      phoneAt(out, m.x, m.z, "phoneMia4");
      phoneAt(out, 1.8, 8.5, "phoneStranger4");
      break;
    }
    case 5: {
      // S5 INSIDEN KOPI (716-930): S5a pelayan menumpahkan kopi ke gaun Mia
      // (spillAt 771-800), Mia membentak; S5b pelayan mengetuk HP (f885),
      // SATU bintang merah jatuh ke kepala Mia + kick f885 (story.ts).
      const m = miaAt(f), w = waiterAt(f);
      mia(cam, t, f, out, f < 866 ? "shock" : "nervous", m.x, m.z, MIA_CAFE_O, "mia-cafe");
      waiter(cam, t, f, out, f < 866 ? "nervous" : "stern", w.x, w.z);
      ratingBadge(out, m.x, m.z, 4.9);
      out.fx.push({ key: "tray", cw: 400, ch: 300, draw: drawTray,
        x: w.x + 0.3, y: 1.05, z: w.z + 0.3, w: 0.5, h: 0.38 });
      const sp = spillAt(f);
      if (sp > 0.02) {
        // Kartu cipratan BESAR dan MENEMPEL di depan gaun Mia (stills v2: genangan
        // 0,8 m di z=4,2 terbaca sebagai nampan cokelat di tepi meja, bukan kopi
        // di gaun). 1,0 m, z=4,35 = tepat di depan gaun (pusat Mia z=4,5).
        out.fx.push({ key: `spill${Math.round(sp * 12)}`, cw: 400, ch: 400, draw: drawCoffeeSpill(sp),
          x: 4.7, y: 1.0, z: 4.35, w: 1.0, h: 1.0 });
      }
      if (f >= 866) {
        phoneAt(out, w.x, w.z, "phoneWaiter5", true);
        const rs = redStarAt(f);
        if (rs > 0.02) {
          out.fx.push({ key: `redStar${Math.round(rs * 12)}`, cw: 400, ch: 500, draw: drawRedStar(rs),
            x: m.x, y: 2.2, z: m.z, w: 0.7, h: 0.88 });
        }
      }
      break;
    }
    case 6: {
      // S6 RATING JATUH (930-1147): S6a low angle — angka di atas kepala Mia
      // jatuh 4.9 -> 3.1 -> 1.2 (miaRatingAt), bintang-bintang jatuh satu per
      // satu (starsFallAt); S6b orang asing menatap + menjauh.
      const m = miaAt(f);
      mia(cam, t, f, out, "shock", m.x, m.z, MIA_CAFE_O, "mia-cafe");
      ratingBadge(out, m.x, m.z, miaRatingAt(f));
      const sf = starsFallAt(f);
      if (sf > 0.02 && f < 1062) {
        out.fx.push({ key: `fallStars${Math.round(sf * 12)}`, cw: 400, ch: 500, draw: drawFallingStars(sf),
          x: m.x, y: 2.4, z: m.z, w: 0.8, h: 1.0 });
      }
      if (f >= 1062) {
        // S6b onlookers flank Mia inside the frame (old [2.5,9] was 3.5 m off
        // the look axis — outside the narrow 9:16 frame).
        [[-2.2, 9.3], [-0.2, 9.6]].forEach(([x, z], k) => onlooker(cam, t, f, out, 30 + k, x, z, "shock"));
      }
      break;
    }
    case 7: {
      // S7 PERNIKAHAN (1147-1320): S7a OTS — Mia memohon (tangan ke atas) ke
      // tamu 5 bintang; S7b high angle — aula pernikahan + lengkung bunga 3D +
      // pengantin + tamu-tamu.
      const m = miaAt(f);
      mia(cam, t, f, out, "nervous", m.x, m.z, MIA_WEDDING_O, "mia-wedding", { wave: 1 });
      ratingBadge(out, m.x, m.z, 1.2);
      // guest5 stands CLOSE to Mia (Kondo 5 Des gate: S7b high angle showed an
      // empty hall — the old guest at [15,-12] + onlookers at x 0-4 were all
      // outside the narrow 9:16 frame). S7a OTS target = guest5's new spot.
      guest5(cam, t, f, out, "stern", 13.8, -12.5);
      ratingBadge(out, 13.8, -12.5, 5.0);
      if (f >= 1267) {
        const bf = boyfriendAt(f), br = brideAt(f);
        boyfriend(cam, t, f, out, "smile", bf.x, bf.z);
        ratingBadge(out, bf.x, bf.z, 4.8);
        bride(cam, t, f, out, "smile", br.x, br.z);
        ratingBadge(out, br.x, br.z, 5.0);
        // laughing guests CLUSTERED around the S7b look target [14,-11] — all
        // inside the frame, none out in the empty hall.
        [[12.2, -11.8], [13.4, -12.9], [15.8, -10.3], [17.2, -11.8]].forEach(([x, z], k) =>
          onlooker(cam, t, f, out, 40 + k, x, z, "laugh"));
      }
      break;
    }
    case 8: {
      // S8 TIGA BINTANG SATU (1320-1478): S8a pacar mengetuk HP -> bintang merah;
      // S8b sopir mengetuk HP -> bintang merah; S8c orang asing di meja sebelah
      // mengetuk HP -> bintang merah. Mia kaget di tiap cut.
      const m = miaAt(f);
      mia(cam, t, f, out, "shock", m.x, m.z, MIA_WEDDING_O, "mia-wedding");
      ratingBadge(out, m.x, m.z, 1.2);
      if (f < 1371) {
        const bf = boyfriendAt(f);
        boyfriend(cam, t, f, out, "stern", bf.x, bf.z);
        phoneAt(out, bf.x, bf.z, "phoneBf8", true);
        ratingBadge(out, bf.x, bf.z, 4.8);
        out.fx.push({ key: "redStarBf", cw: 400, ch: 500, draw: drawRedStar(1),
          x: m.x, y: 2.2, z: m.z, w: 0.55, h: 0.69 });
      } else if (f < 1414) {
        const dr = driverAt(f);
        driver(cam, t, f, out, "stern", dr.x, dr.z);
        phoneAt(out, dr.x, dr.z, "phoneDr8", true);
        ratingBadge(out, dr.x, dr.z, 4.6);
        out.fx.push({ key: "redStarDr", cw: 400, ch: 500, draw: drawRedStar(1),
          x: m.x, y: 2.2, z: m.z, w: 0.55, h: 0.69 });
      } else {
        onlooker(cam, t, f, out, 50, 11, -13, "stern");
        onlooker(cam, t, f, out, 51, 12.5, -13.5, "stern");
        phoneAt(out, 11, -13, "phoneGuest8", true);
        ratingBadge(out, 11, -13, 4.4);
        out.fx.push({ key: "redStarGuest", cw: 400, ch: 500, draw: drawRedStar(1),
          x: m.x, y: 2.2, z: m.z, w: 0.55, h: 0.69 });
      }
      break;
    }
    case 9: {
      // S9 DITERTAWAKAN + NOL (1478-1677): S9a high angle — tamu menertawakan
      // gaun + pidato Mia (menunjuk + laugh); S9b bintang jatuh beruntun,
      // angka di atas kepala Mia mencapai 0.0 (miaRatingAt -> 0).
      const m = miaAt(f);
      mia(cam, t, f, out, f < 1560 ? "nervous" : "shock", m.x, m.z, MIA_WEDDING_O, "mia-wedding");
      ratingBadge(out, m.x, m.z, miaRatingAt(f));
      if (f < 1560) {
        // laughers CLUSTERED around the S9a look target [13.5,-10.5] (old spots
        // at x 11-18.5 were outside the narrow 9:16 frame — empty hall).
        [[12.5, -11.5], [14.5, -12], [15.5, -10.8]].forEach(([x, z], k) =>
          onlooker(cam, t, f, out, 60 + k, x, z, "laugh", 0, 0.15));
      } else {
        const sf = starsFallAt(f);
        out.fx.push({ key: `fallStars9_${Math.round(sf * 12)}`, cw: 400, ch: 500, draw: drawFallingStars(sf),
          x: m.x, y: 2.4, z: m.z, w: 0.8, h: 1.0 });
        [[12.3, -11.2], [14.4, -11.4]].forEach(([x, z], k) =>
          onlooker(cam, t, f, out, 60 + k, x, z, "laugh"));
      }
      break;
    }
    case 10: {
      // S10 POLISI (1677-1860): S10a dua polisi datang (low angle, menjulang);
      // S10b borgol diklik di tangan Mia (arrestAt 1806-1830) + penangkapan.
      const m = miaAt(f);
      mia(cam, t, f, out, "shock", m.x, m.z, MIA_WEDDING_O, "mia-wedding");
      ratingBadge(out, m.x, m.z, 0);
      police(cam, t, f, out, "stern", 16, -7, 0);
      // second officer moved in (old [17.2,-6.2] was outside the S10a frame).
      police(cam, t, f, out, "stern", 16.2, -6.9, 1);
      if (f >= 1747) {
        const ar = arrestAt(f);
        if (ar > 0.02) {
          out.fx.push({ key: `cuffs${Math.round(ar * 10)}`, cw: 400, ch: 200, draw: drawHandcuffs,
            x: m.x, y: 1.05, z: m.z + 0.25, w: 0.6, h: 0.3 });
        }
      }
      break;
    }
    case 11: {
      // S11 SEL TENANG (1860-2010): close-up Mia di sel, wajah tenang (relief),
      // rating 0.0 abu-abu di atas kepala; cahaya hangat dari jendela kecil
      // (3D, build.ts); jeruji foreground.
      const m = miaAt(f);
      mia(cam, t, f, out, "relief", m.x, m.z, MIA_PRISON_O, "mia-prison");
      ratingBadge(out, m.x, m.z, 0);
      break;
    }
    case 12: {
      // S12 FINALE (2010-2105): close-up Mia tersenyum + kota golden hour di
      // belakang; end card overlay dari f2026 (ditangani .tsx, bukan cast).
      const m = miaAt(f);
      mia(cam, t, f, out, "smile", m.x, m.z, MIA_PRISON_O, "mia-prison");
      ratingBadge(out, m.x, m.z, 0);
      break;
    }
    default: break;
  }
  return out;
};
export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
