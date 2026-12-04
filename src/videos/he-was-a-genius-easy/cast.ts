// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for
// He Was A Genius (Video 76, Global, Ricks Clips #2, True Toon Tales).
// The MAN (grey suit + white shirt + black sunglasses, S1-S2), the WAITER
// (black jacket + bow tie + tray), the HEAD CHEF (tall BLACK toque + black
// jacket + BLUE scarf), 5 GUESTS at the tables, 2 KITCHEN STAFF (white
// jackets + white toques). Cards live on the NOINK layer so the world ink
// pass never outlines their quads.
// KUALITAS REFERENSI — VIDEO ES PUTER + MENARA AIR: characters are BIG in
// frame (medium/close-up dominant, 60-70% of frame height); kostum = profesi
// dalam 1 detik (toque hitam tinggi + syal biru = koki kepala, jas hitam +
// dasi kupu = pelayan, jas abu-abu + kacamata hitam = pria misterius);
// genggaman BENAR (jari menekan daging, tangan memegang nampan, kuas di
// tangan); bentuk SEMPURNA kayak asli + bertekstur; aksi realistis kayak
// orang beneran (cara melepas kacamata, cara menekan daging, cara membawa
// nampan, cara mengoles egg wash, cara menabur cabai).
// Walk cycle (skill): kaki +/-15 derajat berlawanan fase, bob 2x frekuensi,
// lengan berlawanan — dan yang berjalan HARUS MAJU (translate), bukan
// treadmill (waiter S5 1.96 m/s, koki S8 2.25 m/s, koki S14 1.74 m/s).
// NARASI BENAR (voice Miles 130 + Briggs, 285 kata, 72.84 dtk, TOTAL 2186 f, end card
// dari f2093). Shot boundaries di story.ts adalah word-END dari words.json
// (ground truth); cast mengikuti SHOTS story.ts karena itulah yang
// men-dispatch stage(id). Semua posisi + state animasi diimpor dari ./story
// (manAt/waiterAt/chefAt/guestAt/staffAt, waiterPhase/chefPhase,
// sunglassesAt/pressAt/shakeAt/nodAt/waveAt/steamAt/flameAt/wellingtonAt/
// tasteAt, MAN_TABLE/MAN_AT/KITCHEN_DOOR/STOVE/MACRO_AT/GUESTS/STAFF/
// ONLOOKERS_S8/TASTERS_S14).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, townsfolk, fxShadow, fxContact,
  Outfit, Expr, FrontOpts, SideOpts,
} from "./toon";
import {
  FPS, SHOTS, smooth, clamp01,
  sunglassesAt, pressAt, shakeAt, nodAt, waveAt, steamAt, flameAt, wellingtonAt, tasteAt, talkAt,
  manAt, waiterAt, chefAt, guestAt, waiterPhase, chefPhase,
  MAN_TABLE, STAFF, ONLOOKERS_S8, TASTERS_S14,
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
/** PRIA: jas abu-abu + kemeja putih + rambut hitam pendek + kacamata hitam
 *  (S1-S2 f<266). Jas abu-abu #7a7f8a seperti ref f-01/f-05; kemeja putih
 *  lewat vest; rambut lewat hat "hair". */
const MAN_O: Outfit = { jacket: "#7a7f8a", pants: "#565a64", boots: "#23232a", hat: "hair", hair: "#1a1210", vest: "#f5f2ea", buttons: "#d8d8d8", skin: "#f5c9a0", sunglasses: true };
/** PRIA tanpa kacamata (mulai f266, setelah "slipped off his sunglasses"). */
const MAN_NO_GLASSES_O: Outfit = { ...MAN_O, sunglasses: false };
/** PRIA di finale (S15): jas abu-abu + toque koki kepala HITAM baru. */
const MAN_TOQUE_O: Outfit = { ...MAN_NO_GLASSES_O, hat: "toque", cap: "#14141a" };
/** PELAYAN: jas hitam + rompi putih + dasi kupu-kupu (dasi = kancing putih di
 *  leher — tidak ada field dasi di Outfit; identitas dibawa jas hitam +
 *  rompi putih + nampan). */
const WAITER_O: Outfit = { jacket: "#1f1f26", pants: "#1f1f26", boots: "#14141a", hat: "hair", hair: "#2a2018", vest: "#f5f2ea", buttons: "#d8d8d8", skin: "#ecd0b6" };
/** KOKI KEPALA: toque HITAM tinggi + jas hitam + SYAL BIRU (ref f-09) +
 *  build stout (berbadan besar, berwibawa). */
const CHEF_O: Outfit = { jacket: "#1a1a1e", pants: "#23232a", boots: "#14141a", hat: "toque", cap: "#14141a", scarf: "#3a6ab5", skin: "#f5c9a0", build: "stout" };
/** STAF DAPUR: jas putih + toque putih (ref f-13, staf di belakang). */
const STAFF_O: Outfit = { jacket: "#f5f2ea", pants: "#3a3f52", boots: "#2a2a30", hat: "toque", cap: "#f5f2ea", skin: "#ecd0b6" };

/** satu orang berdiri menghadap kamera (front), + bayangan kontak.
 *  Posisi SELALU dari story.ts (*At) — jangan hardcode koordinat di sini
 *  (pengecualian: override per-shot yang didokumentasikan di story.ts). */
const stand = (cam: CamInfo, t: number, f: number, out: Stage, i: number, o: Outfit, okey: string, x: number, z: number, expr: Expr, opts: { prop?: FrontOpts["prop"]; headTilt?: number; look?: number; shake?: number; wave?: number; mouth?: FrontOpts["mouth"]; mouthK?: number } = {}) => {
  void f;
  out.places.push(person(cam, { i, o, okey }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, []), prop: opts.prop ?? null, headTilt: opts.headTilt ?? 0, look: opts.look ?? 0, shake: opts.shake ?? 0, wave: opts.wave, mouth: opts.mouth, mouthK: opts.mouthK, phase: (t / 2.22 + i * 0.37) % 1 }, // MOVING HOLD 5 Des v2: phase napas 0.45 Hz (skill stickman 2.5D §6: 2.22 dtk/siklus, offset per karakter via seed i) — bukan 0 lagi, tokoh berdiri bernapas
    { mode: "march", phase: 0, stride: 1 }));
  blob(out, x, 0, z);
};
/** satu orang berjalan (side view, march) ke arah (dx, dz) — HARUS MAJU:
 *  posisi dari story.ts (lerpKeys) + phase dari jarak tempuh / 1,6 m. */
const walk = (cam: CamInfo, t: number, f: number, out: Stage, i: number, o: Outfit, okey: string, x: number, z: number, dx: number, dz: number, phase: number, expr: Expr) => {
  void f;
  const view = viewOf(cam, x, z, dx, dz);
  out.places.push(person(cam, { i, o, okey }, x, 0, z, view,
    { mode: "stand", expr, blink: lidAt(t, i, []), phase: 0 },
    { mode: "march", phase, stride: 1 }));
  blob(out, x, 0, z);
};
/** satu orang berdiri profil (side view, stand) menghadap (dx, dz) — misal
 *  koki di kompor menghadap -z. */
const standSide = (cam: CamInfo, t: number, f: number, out: Stage, i: number, o: Outfit, okey: string, x: number, z: number, dx: number, dz: number, expr: Expr) => {
  void f;
  const view = viewOf(cam, x, z, dx, dz);
  out.places.push(person(cam, { i, o, okey }, x, 0, z, view,
    { mode: "stand", expr, blink: lidAt(t, i, []), phase: 0 },
    { mode: "stand", phase: 0, stride: 1 }));
  blob(out, x, 0, z);
};
const man = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, opts: { prop?: FrontOpts["prop"]; headTilt?: number; look?: number; shake?: number; wave?: number; toque?: boolean } = {}) => {
  const o = opts.toque ? MAN_TOQUE_O : sunglassesAt(f) > 0.5 ? MAN_O : MAN_NO_GLASSES_O;
  const okey = opts.toque ? "manToque" : sunglassesAt(f) > 0.5 ? "man" : "manNoGlasses";
  // LIP-SYNC 5 Des: saat dialog ("Ice cold." / "I'm a chef myself..."), mulut "O"
  // terbuka mengikuti talkAt(f); di luar dialog mulut ikut ekspresi.
  const talk = talkAt(f);
  stand(cam, t, f, out, 7600, o, okey, x, z, expr, { ...opts, mouth: talk > 0.05 ? "O" : undefined, mouthK: talk > 0.05 ? 0.5 + 0.5 * talk : undefined });
};
const waiter = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, opts: { prop?: FrontOpts["prop"]; headTilt?: number; look?: number; wave?: number } = {}) => stand(cam, t, f, out, 7610, WAITER_O, "waiter", x, z, expr, opts);
const chef = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, opts: { prop?: FrontOpts["prop"]; headTilt?: number; look?: number } = {}) => stand(cam, t, f, out, 7620, CHEF_O, "chef", x, z, expr, opts);
const staff = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number) => stand(cam, t, f, out, 7630, STAFF_O, "staff", x, z, expr);
/** satu tamu latar, front-facing */
const onlooker = (cam: CamInfo, t: number, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, headTilt = 0) => {
  const i = 7640 + k;
  // GATE FIX 5 Des v2: townsfolk(10) = jaket biru + tophat dibaca sebagai koki kedua di still S8.
  // Onlooker pakai townsfolk(13/15) + hat "hair": jaket merah/cokelat, tanpa topi tinggi, tanpa biru.
  out.places.push(person(cam, { i, o: { ...townsfolk(13 + 2 * k), hat: "hair" }, okey: `town${k}` }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: lidAt(t, i, []), headTilt, phase: 0 }, { mode: "march", phase: 0, stride: 1 }));
  blob(out, x, 0, z);
};

// ---------------- Fx drawings: props with more detail than the flat characters ----------------
/** drawSteak: piring putih + steak $200 — steak ASLI, bukan geometri ber-facet
 *  (aturan Video 15): bentuk tidak beraturan seperti daging sungguhan,
 *  cokelat keemasan gosong di luar + merah muda di potongan, garis panggangan,
 *  garnish hijau + tomat. press 0..1 = lekukan jari di tengah daging.
 *  uap: 3 garis uap putih berombak (alpha ikut steamAt). Kanvas 500x420. */
const drawSteak = (press: number, steam: number) => (p: Pen) => {
  // piring putih: elips + cincin tepi + bayangan dalam
  p.ell(250, 250, 210, 110, "#f7f2e8", 6);
  p.ell(250, 250, 196, 100, "#ffffff", 3);
  p.ell(250, 250, 150, 72, "#efe8da", 0); // cekungan piring
  // steak: gumpalan berdaging tidak beraturan (bukan elips sempurna)
  const pts: [number, number][] = [
    [150, 220], [190, 185], [260, 178], [330, 190], [365, 225], [355, 268],
    [300, 292], [220, 290], [165, 268],
  ];
  p.poly(pts, "#7a4526", 5);
  p.shadedFill(pts, "#8a5a2e", "#5a3418", -0.6, 100);
  // kerak gosong keemasan + garis panggangan diagonal
  p.poly([[180, 205], [240, 192], [320, 200], [340, 230], [300, 250], [200, 245]], "#a06a35", 0);
  for (const [x0, y0, x1, y1] of [[200, 200, 240, 280], [250, 192, 290, 282], [300, 196, 335, 270]] as const)
    p.stroke([[x0, y0], [x1, y1]], 7, "#5a3418");
  // kilau lemak + jus daging di tepi
  p.stroke([[170, 240], [220, 260]], 5, "#d8a05a");
  p.ell(330, 262, 26, 10, "rgba(160,90,40,0.5)", 0);
  // garnish: daun hijau + tomat ceri merah di sisi piring
  p.ell(390, 300, 22, 10, "#4c9a37", 2);
  p.ell(388, 296, 8, 5, "#69b545", 0);
  p.ell(405, 210, 14, 14, "#c8352c", 3);
  p.dot(405, 206, 4, "#e8706a");
  // lekukan jari (press): cekungan gelap + tepi terangkat di tengah daging
  if (press > 0.05) {
    p.ell(255, 238, 26 * press, 14 * press, "rgba(60,30,12,0.55)", 0);
    p.arc(255, 238, 30 * press, 16 * press, 200, 340, 4, "#c98a4a");
  }
  // uap: 3 garis berombak naik dari steak (alpha ikut steam)
  if (steam > 0.02) {
    const a = 0.55 * (1 - steam * 0.5);
    for (const [sx, ph] of [[210, 0], [255, 2.1], [300, 4.2]] as const) {
      const pts2: [number, number][] = [];
      for (let i = 0; i <= 8; i++) pts2.push([sx + 8 * Math.sin(i * 0.9 + ph + steam * 6), 175 - i * 16]);
      p.stroke(pts2, 6, `rgba(255,255,255,${a.toFixed(2)})`);
    }
  }
};
/** drawHandPress: tangan + jari telunjuk menekan ke bawah (dari atas frame).
 *  press 0..1 = jari turun + sedikit menekuk. Kanvas 300x560 (GATE FIX 5 Des:
 *  kanvas lama 300x420 membuat ujung jari melayang ~31 cm di atas daging —
 *  kartu harus lebih tinggi supaya lengan tetap masuk frame DAN ujung jari
 *  menyentuh daging; semua y digeser +140, lengan diperpanjang ke atas). */
const drawHandPress = (press: number) => (p: Pen) => {
  const drop = press * 26;
  // lengan (jas abu-abu) dari atas — RAMPING + lebih vertikal (GATE FIX 5 Des v2:
  // lengan lama lebar 44 diagonal curam dibaca sebagai balok kayu; baru lebar 36,
  // telapak LEBIH BESAR + LEBIH RENDAH (dekat daging), jari menekuk PENDEK)
  p.stroke([[235, 0], [200, 270]], 36, "#7a7f8a");
  p.stroke([[235, 0], [200, 270]], 36 - 8, "#5a5e68");
  // manset kemeja putih di pergelangan (ramping 24, menyambung ke telapak)
  p.stroke([[197, 270], [193, 330]], 24, "#f5f2ea");
  // telapak tangan (kulit) — menghadap bawah, besar + rendah (dekat daging)
  p.ell(180, 380, 58, 50, "#f5c9a0", 5);
  // jari-jari menekuk (3 jari, PENDEK melengkung di bawah telapak — bukan tetesan)
  for (let i = 0; i < 3; i++) {
    const jx = 140 + i * 26;
    p.stroke([[jx, 405], [jx + 4, 430], [jx + 8, 442]], 14, "#f5c9a0");
  }
  // jari telunjuk TERULUR ke bawah (menekan) — ujung di y 450 + drop (di daging saat press=1)
  p.stroke([[200, 405], [202, 430 + drop], [204, 448 + drop]], 15, "#f5c9a0");
  p.stroke([[200, 405], [202, 430 + drop]], 15 - 5, "#e8b88a");
  p.ell(204, 450 + drop, 12, 10, "#f5c9a0", 3); // ujung jari
  // jempol di sisi telapak
  p.stroke([[128, 375], [108, 405], [112, 428]], 13, "#f5c9a0");
};

/** drawBill: uang kertas $10 di atas meja (HOOK 5 Des v2 — kontras "$10 vs steak
 *  $200" harus terbaca dalam 1 detik, tanpa teks). Kanvas 200x120, hijau uang. */
const drawBill = (p: Pen) => {
  p.poly([[10, 15], [190, 15], [190, 105], [10, 105]], "#3f7a4a", 3);
  p.poly([[20, 25], [180, 25], [180, 95], [20, 95]], "#5a9a63", 2);
  p.ell(100, 60, 26, 18, "#7ab87a", 2);
  p.ell(32, 60, 7, 7, "#2f5f3a", 0);
  p.ell(168, 60, 7, 7, "#2f5f3a", 0);
};

/** drawSunglasses: kacamata hitam (dua lensa + jembatan + tangkai) — untuk
 *  animasi lepas (244-266) + tergeletak di meja. Kanvas 300x160. */
const drawSunglasses = (p: Pen) => {
  for (const side of [-1, 1]) {
    const cx = 150 + side * 52;
    p.poly([[cx - 46, 45], [cx + 46, 45], [cx + 42, 115], [cx - 42, 115]], "#14141a", 5);
    p.stroke([[cx - 30, 60], [cx + 30, 60]], 5, "rgba(255,255,255,0.35)"); // kilau
  }
  p.stroke([[98, 78], [202, 78]], 10); // jembatan
  p.stroke([[104, 70], [60, 50]], 8); // tangkai kiri
  p.stroke([[196, 70], [240, 50]], 8); // tangkai kanan
};
/** drawTray: nampan perak + piring steak kecil + gelas — dibawa pelayan.
 *  Kanvas 420x220: nampan elips perak + piring + steak mini + gelas anggur. */
const drawTray = (p: Pen) => {
  // nampan perak
  p.ell(210, 150, 190, 52, "#c9ccd2", 5);
  p.ell(210, 148, 176, 44, "#e8eaee", 3);
  // piring + steak mini di atas nampan
  p.ell(170, 138, 78, 30, "#ffffff", 4);
  p.ell(170, 136, 58, 20, "#8a5a2e", 3);
  p.stroke([[140, 128], [160, 148]], 4, "#5a3418");
  p.stroke([[170, 124], [190, 146]], 4, "#5a3418");
  // gelas anggur kecil
  p.ell(300, 108, 26, 12, "#cfe4f2", 3);
  p.stroke([[300, 118], [300, 148]], 4, "#cfe4f2");
  p.ell(300, 150, 18, 5, "#cfe4f2", 2);
  // kain putih di bawah piring
  p.poly([[100, 150], [240, 150], [230, 178], [110, 178]], "#f5f2ea", 2);
};
/** drawPan: wajan baja + steak di dalamnya + gagang ke arah koki (kanan).
 *  Kanvas 520x360: wajan hitam + steak cokelat + gagang panjang. */
const drawPan = (p: Pen) => {
  // gagang wajan (ke kanan, ke arah tangan koki)
  p.stroke([[330, 180], [500, 150]], 22, "#2e2a36");
  p.stroke([[330, 180], [500, 150]], 14, "#4a4450");
  p.ell(492, 148, 10, 10, "#8a8a96", 2); // lubang gagang
  // badan wajan: elips hitam + tepi baja
  p.ell(180, 190, 165, 105, "#2e2a36", 6);
  p.ell(180, 188, 148, 92, "#4a4450", 3);
  p.ell(180, 188, 132, 80, "#1d1b22", 0); // permukaan masak
  // steak di dalam wajan (gosong keemasan + garis panggangan)
  p.ell(180, 188, 88, 48, "#8a5a2e", 4);
  p.stroke([[130, 168], [160, 212]], 6, "#5a3418");
  p.stroke([[170, 160], [200, 208]], 6, "#5a3418");
  p.stroke([[210, 166], [235, 204]], 6, "#5a3418");
  p.ell(180, 180, 30, 12, "#a06a35", 0); // kilau lemak
  // mentega meleleh di sisi steak
  p.ell(250, 210, 18, 8, "#f2d06a", 2);
};
/** drawFlame: lidah api oranye-kuning di bawah wajan. k 0.75..1 = tinggi api.
 *  Kanvas 400x240: 5 lidah api + dasar biru. */
const drawFlame = (k: number) => (p: Pen) => {
  // dasar api biru (kompor gas)
  p.ell(200, 210, 150, 18, "#3a6ab5", 0);
  for (let i = 0; i < 5; i++) {
    const fx = 70 + i * 65, fh = (90 + (i % 2) * 40) * k, w = 34 - Math.abs(i - 2) * 4;
    // lidah api: segitiga melengkung oranye + inti kuning
    p.poly([[fx - w, 210], [fx, 210 - fh], [fx + w, 210]], "#e8702c", 0);
    p.poly([[fx - w * 0.55, 210], [fx, 210 - fh * 0.62], [fx + w * 0.55, 210]], "#f2c230", 0);
    p.poly([[fx - w * 0.25, 210], [fx, 210 - fh * 0.32], [fx + w * 0.25, 210]], "#fff3b0", 0);
  }
};
/** drawSteam: uap putih berombak naik (soft card). u 0..1 = fase siklus. */
const drawSteam = (u: number) => (p: Pen) => {
  for (const [sx, ph] of [[60, 0], [110, 2.1], [160, 4.2]] as const) {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 10; i++) pts.push([sx + 10 * Math.sin(i * 0.8 + ph + u * 6), 200 - i * 18]);
    p.stroke(pts, 10, `rgba(255,255,255,${(0.5 * (1 - u * 0.4)).toFixed(2)})`);
  }
};
/** drawWellington: Beef Wellington TOP VIEW (kartu FLAT di atas island) —
 *  pastry emas + egg wash mengilap + daging + 3 iris keju American kuning +
 *  pola goresan di kerak + saus barbecue + cabai merah. w = wellingtonAt(f).
 *  Kanvas 600x420 (x = lebar island, y = dalam island). */
const drawWellington = (w: ReturnType<typeof wellingtonAt>) => (p: Pen) => {
  // alas piring putih besar (di bawah pastry)
  p.ell(300, 210, 280, 185, "#f7f2e8", 5);
  p.ell(300, 210, 262, 170, "#ffffff", 3);
  if (w.pastry <= 0) return;
  // PASTRY: persegi panjang emas dengan sudut membulat + lipatan tepi
  const px = 130, py = 110, pw = 340, ph = 200;
  p.poly([[px + 30, py], [px + pw - 30, py], [px + pw, py + 30], [px + pw, py + ph - 30], [px + pw - 30, py + ph], [px + 30, py + ph], [px, py + ph - 30], [px, py + 30]], "#d8a04a", 5);
  p.shadedFill([[px + 30, py], [px + pw - 30, py], [px + pw, py + 30], [px + pw, py + ph - 30], [px + pw - 30, py + ph], [px + 30, py + ph], [px, py + ph - 30], [px, py + 30]], "#d8a04a", "#a06a2e", -0.6, 120);
  // tepi pastry: lipatan (garis-garis halus di pinggir)
  for (let i = 0; i < 8; i++) {
    const lx = px + 20 + i * 42;
    p.stroke([[lx, py + 6], [lx + 8, py + 22]], 3, "#b8823a");
    p.stroke([[lx, py + ph - 6], [lx + 8, py + ph - 22]], 3, "#b8823a");
  }
  // EGG WASH: kilau mengilap di atas pastry (alpha ikut w.eggWash)
  if (w.eggWash > 0.02) {
    p.ell(300, 160, 130, 34, `rgba(255,225,150,${(0.45 * w.eggWash).toFixed(2)})`, 0);
    p.stroke([[180, 140], [420, 140]], 6, `rgba(255,240,190,${(0.6 * w.eggWash).toFixed(2)})`);
  }
  // BEEF: oval cokelat kemerahan di tengah pastry (muncul setelah 1768)
  if (w.beef > 0.02) {
    const bs = 0.6 + 0.4 * w.beef;
    p.ell(300, 215, 110 * bs, 62 * bs, "#7a4526", 4);
    p.ell(300, 212, 96 * bs, 52 * bs, "#8a5a2e", 0);
    p.stroke([[240, 190], [270, 240]], 6, "#5a3418");
    p.stroke([[290, 182], [320, 238]], 6, "#5a3418");
    p.ell(300, 200, 34, 12, "#a06a35", 0);
  }
  // KEJU AMERICAN: 3 iris kuning, satu per satu (1811/1827/1843), sedikit
  // miring seperti ditumpuk tangan, tepi meleleh.
  const cheeseXY: [number, number, number][] = [[300, 210, -6], [300, 206, 4], [300, 202, -2]];
  for (let i = 0; i < w.cheeseN; i++) {
    const [cx, cy, rot] = cheeseXY[i];
    const s = 92, c = Math.cos((rot * Math.PI) / 180), si = Math.sin((rot * Math.PI) / 180);
    const corner = (dx: number, dy: number): [number, number] => [cx + dx * c - dy * si, cy + dx * si + dy * c];
    p.poly([corner(-s, -s * 0.82), corner(s, -s * 0.82), corner(s, s * 0.82), corner(-s, s * 0.82)], "#f2c230", 4);
    p.poly([corner(-s + 8, -s * 0.82 + 8), corner(s - 8, -s * 0.82 + 8), corner(s - 8, s * 0.82 - 8), corner(-s + 8, s * 0.82 - 8)], "#ffd24a", 0);
    // tepi meleleh (tetesan keju di sisi bawah)
    p.ell(cx - 40, cy + s * 0.82 + 4, 14, 6, "#f2c230", 0);
    p.ell(cx + 50, cy + s * 0.82 + 2, 10, 5, "#f2c230", 0);
  }
  // POLA GORESAN: garis diagonal bersilangan di kerak (muncul 1898-1923)
  if (w.score > 0.02) {
    const a = w.score;
    p.stroke([[170, 130], [430, 290]], 5, `rgba(90,50,20,${(0.8 * a).toFixed(2)})`);
    p.stroke([[430, 130], [170, 290]], 5, `rgba(90,50,20,${(0.8 * a).toFixed(2)})`);
    p.stroke([[200, 110], [400, 310]], 4, `rgba(90,50,20,${(0.6 * a).toFixed(2)})`);
    p.stroke([[400, 110], [200, 310]], 4, `rgba(90,50,20,${(0.6 * a).toFixed(2)})`);
  }
  // SAUS BARBECUE: pusaran merah-cokelat di atas keju (muncul 1940-1969)
  if (w.sauce > 0.02) {
    const a = w.sauce;
    for (let i = 0; i < 3; i++) {
      const r = 18 + i * 20;
      p.arc(300, 208, r, r * 0.6, 0 + i * 40, 270 + i * 40, 9, `rgba(120,40,20,${(0.85 * a).toFixed(2)})`);
    }
    p.dot(300, 208, 10, `rgba(120,40,20,${(0.9 * a).toFixed(2)})`);
  }
  // CABAI: potongan cabai merah kecil ditabur (muncul 1969-1986)
  if (w.chili > 0.02) {
    const n = Math.round(w.chili * 10);
    const spots: [number, number][] = [[220, 160], [260, 250], [330, 150], [370, 240], [300, 280], [200, 210], [390, 190], [240, 130], [350, 280], [280, 170]];
    for (let i = 0; i < n; i++) {
      const [cx, cy] = spots[i];
      p.poly([[cx - 10, cy - 4], [cx + 10, cy - 6], [cx + 12, cy + 5], [cx - 8, cy + 7]], "#c8352c", 2);
      p.dot(cx, cy, 3, "#e8706a");
    }
  }
};
/** drawBrush: kuas pastry + tangan memegang gagang (egg wash). Kanvas 360x240:
 *  gagang kayu + bulu kuas kuning telur. */
const drawBrush = (p: Pen) => {
  // bulu kuas (kuning telur, basah)
  p.poly([[40, 100], [140, 80], [150, 160], [50, 180]], "#f2d06a", 4);
  p.stroke([[50, 110], [140, 95]], 4, "#e8b84a");
  p.stroke([[50, 130], [140, 115]], 4, "#e8b84a");
  p.stroke([[50, 150], [140, 135]], 4, "#e8b84a");
  // ferrule logam + gagang kayu
  p.poly([[140, 78], [185, 72], [188, 162], [145, 168]], "#8a8a96", 3);
  p.stroke([[185, 72], [330, 60]], 26, "#8a5a34");
  p.stroke([[185, 72], [330, 60]], 18, "#a8724a");
  // tangan menggenggam gagang (kanan atas)
  p.ell(300, 66, 34, 26, "#f5c9a0", 4);
  for (let i = 0; i < 3; i++) p.stroke([[282 + i * 6, 52 + i * 8], [306 + i * 4, 58 + i * 8]], 9, "#f5c9a0");
};
/** drawKnife: pisau dapur + tangan (menggores pola). Kanvas 360x240:
 *  bilah baja + gagang hitam. */
const drawKnife = (p: Pen) => {
  // bilah baja (ke kiri-bawah, menggores)
  p.poly([[40, 180], [200, 120], [210, 140], [60, 200]], "#c9ccd2", 3);
  p.stroke([[45, 182], [195, 126]], 4, "#ffffff");
  // gagang hitam + tangan
  p.stroke([[205, 128], [300, 100]], 24, "#2e2a36");
  p.ell(290, 100, 32, 24, "#f5c9a0", 4);
  for (let i = 0; i < 3; i++) p.stroke([[272 + i * 6, 86 + i * 8], [296 + i * 4, 92 + i * 8]], 9, "#f5c9a0");
};
/** drawFork: garpu kecil + potongan Wellington (untuk mencicipi, S14).
 *  Kanvas 200x300: garpu perak + gigitan cokelat di ujung. */
const drawFork = (p: Pen) => {
  // gagang garpu
  p.stroke([[100, 290], [100, 130]], 14, "#c9ccd2");
  p.stroke([[100, 290], [100, 130]], 8, "#e8eaee");
  // kepala garpu: 3 gigi
  for (const gx of [76, 100, 124]) p.stroke([[gx, 130], [gx, 70]], 8, "#c9ccd2");
  // gigitan Wellington di ujung gigi (cokelat + keju kuning)
  p.ell(100, 58, 26, 16, "#8a5a2e", 3);
  p.ell(100, 52, 20, 10, "#f2c230", 2);
};

/** everything with a face in shot `id` at time t (frame f).
 *  Switch per ID (bukan s.crowd — crowd hanya label). Semua posisi + state
 *  dari story.ts (word-timed, words.json). Ekspresi memakai Expr toon.ts:
 *  senang = "smile"/"grin", marah = "angry" (baru), kaget = "shock",
 *  khawatir = "nervous", fokus = "stern", bangga = "grin". */
export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  const s = SHOTS[id - 1];
  if (!s) return out;
  LNAME = s.light;
  findSun(cam, SUN);
  switch (id) {
    case 1: {
      // S1 HOOK (1-227): CU pria BESAR + kacamata hitam di meja, steak $200
      // di depannya, low angle. S1b (f>=174): CU piring steak saja.
      const m = manAt(f);
      if (f < 174) {
        man(cam, t, f, out, "smile", m.x, m.z);
        out.fx.push({ key: "steakHook", cw: 500, ch: 420, draw: drawSteak(0, 0),
          x: MAN_TABLE[0], y: 0.85, z: 0.1, w: 0.62, h: 0.52 });
        out.fx.push({ key: "bill10", cw: 200, ch: 120, draw: drawBill,
          x: 0.42, y: 0.87, z: 0.32, w: 0.24, h: 0.14, flat: true, rot: 0.25 }); // GATE FIX v3: x -0.32->0.42 — uang lama tersembunyi di balik botol di S1a; kini di kanan steak, kelihatan di S1a + S1b
      } else {
        out.fx.push({ key: "steakHookCU", cw: 500, ch: 420, draw: drawSteak(0, 0),
          x: MAN_TABLE[0], y: 0.85, z: 0.1, w: 0.62, h: 0.52 });
        out.fx.push({ key: "bill10", cw: 200, ch: 120, draw: drawBill,
          x: 0.42, y: 0.87, z: 0.32, w: 0.24, h: 0.14, flat: true, rot: 0.25 });
      }
      break;
    }
    case 2: {
      // S2 SCAN (227-326): pria melepas kacamata (262-283) + memindai ruangan
      // (281-300, kepala menoleh). Kacamata: kartu Fx bergerak dari wajah ke
      // meja 244-266, lalu tergeletak di meja.
      const m = manAt(f);
      const scan = f >= 292 && f < 308 ? (f < 301 ? -6 : 6) : 0;
      man(cam, t, f, out, "neutral", m.x, m.z, { headTilt: scan, look: f >= 292 ? -1 : 0 });
      // pelayan baru saja mencatat pesanan, di sisi meja pria (story.ts: S2)
      // AKSI NASKAH 5 Des: "ordered" kelihatan — pelayan memegang buku catatan pesanan.
      waiter(cam, t, f, out, "neutral", -1.5, 0.8, { prop: "notebook" });
      if (f >= 262 && f < 283) {
        // kacamata bergerak dari wajah (0,1.8,-0.85) ke meja (0.35,0.86,-0.1)
        const k = smooth((f - 262) / 21);
        out.fx.push({ key: `glassesMove${Math.round(k * 10)}`, cw: 300, ch: 160, draw: drawSunglasses,
          x: 0 + 0.35 * k, y: 1.8 - 0.94 * k, z: -0.85 + 0.75 * k, w: 0.24, h: 0.13 });
      } else if (f >= 283) {
        out.fx.push({ key: "glassesTable", cw: 300, ch: 160, draw: drawSunglasses,
          x: 0.35, y: 0.86, z: -0.1, w: 0.24, h: 0.13, rot: 0.4 });
      }
      break;
    }
    case 3: {
      // S3 PRESS (326-503): CU steak + uap (S3a) lalu tangan + jari menekan
      // daging (S3b, 408-497, pressAt). Tanpa karakter (CU piring).
      const press = pressAt(f);
      out.fx.push({ key: `steakPress${Math.round(press * 10)}`, cw: 500, ch: 420, draw: drawSteak(press, steamAt(f)),
        x: MAN_TABLE[0], y: 0.85, z: 0.1, w: 0.62, h: 0.52 });
      if (f >= 420) {
        out.fx.push({ key: `handPress${Math.round(press * 10)}`, cw: 300, ch: 560, draw: drawHandPress(press),
          x: -0.02, y: 1.05 - press * 0.06, z: 0.1, w: 0.3, h: 0.56 }); // GATE FIX 5 Des: y 1.28->1.05, ujung jari (450/560) menyentuh daging 0.81 saat press=1
      }
      break;
    }
    case 4: {
      // S4 COLD (503-604): CU wajah pria menatap pelayan + menggeleng
      // (540-553) — "Ice cold." (566-581). Pelayan di kanan, khawatir.
      const m = manAt(f), w = waiterAt(f);
      man(cam, t, f, out, "stern", m.x, m.z, { shake: shakeAt(f), look: 1 });
      waiter(cam, t, f, out, "nervous", w.x, w.z, { look: -1 });
      out.fx.push({ key: "steakCold", cw: 500, ch: 420, draw: drawSteak(0, 0),
        x: MAN_TABLE[0], y: 0.85, z: 0.1, w: 0.62, h: 0.52 });
      break;
    }
    case 5: {
      // S5 CARRY (604-655): tracking side — pelayan jalan MAJU membawa
      // nampan + piring kembali (7.2 -> 10.5, 1.65 m/s). Nampan di depan
      // pelayan (sisi +x, arah jalan).
      const w = waiterAt(f);
      const dx = 10.5 - 7.2, dz = -1.9 + 1.4, dl = Math.hypot(dx, dz) || 1;
      walk(cam, t, f, out, 7610, WAITER_O, "waiter", w.x, w.z, dx / dl, dz / dl, waiterPhase(f), "nervous");
      // AKSI NASKAH 5 Des: "carried the plate back, shaking" — nampan bergoyang
      // (tangan gemetar): goyangan cepat kecil di x/y, bukan nampan diam.
      out.fx.push({ key: "trayCarry", cw: 420, ch: 220, draw: drawTray,
        x: w.x + 0.45 + Math.sin(f * 2.3) * 0.008, y: 1.05 + Math.sin(f * 1.8) * 0.012, z: w.z + 0.05, w: 0.5, h: 0.26 });
      break;
    }
    case 6: {
      // S6 WAVE (655-737): medium — steak kedua di nampan pelayan, pria
      // melambaikan tangan menolak TANPA MELIHAT (kepala menoleh ke samping,
      // wave 725-756). Piring pertama sudah dibawa kembali: TIDAK ada steak
      // di meja pria.
      const m = manAt(f), w = waiterAt(f);
      const wv = waveAt(f);
      man(cam, t, f, out, "neutral", m.x, m.z, { headTilt: -10, look: -1, wave: wv > 0 ? wv : undefined });
      waiter(cam, t, f, out, "nervous", w.x, w.z);
      out.fx.push({ key: "traySecond", cw: 420, ch: 220, draw: drawTray,
        x: w.x + 0.1, y: 1.05, z: w.z - 0.15, w: 0.5, h: 0.26 });
      break;
    }
    case 7: {
      // S7 DEADPAN (737-832): medium pria smug di meja, frontal, push-in
      // pelan. Meja kosong (steak sudah dibawa kembali semua).
      const m = manAt(f);
      man(cam, t, f, out, "smile", m.x, m.z, { headTilt: 4 });
      break;
    }
    case 8: {
      // S8 STORM (832-940): wide — koki kepala menyerbu keluar dapur
      // (toque hitam + syal biru, wajah MERAH marah), pria menunggu di meja,
      // pelayan + 2 tamu menonton kaget.
      const m = manAt(f), w = waiterAt(f), c = chefAt(f);
      // arah jalan = posisi sekarang minus posisi 6 f sebelumnya (sepanjang
      // segmen lerp chefAt, jadi selalu searah gerak)
      const prev = chefAt(Math.max(832, f - 6));
      const ddx = c.x - prev.x, ddz = c.z - prev.z, ddl = Math.hypot(ddx, ddz) || 1;
      walk(cam, t, f, out, 7620, CHEF_O, "chef", c.x, c.z, ddx / ddl, ddz / ddl, chefPhase(f), "angry");
      man(cam, t, f, out, "stern", m.x, m.z);
      waiter(cam, t, f, out, "shock", w.x, w.z);
      ONLOOKERS_S8.forEach(([ox, oz], k) => onlooker(cam, t, f, out, 50 + k, ox, oz, "shock"));
      break;
    }
    case 9: {
      // S9 COOK (940-1060): kitchen CU — koki di kompor (profil, menghadap
      // -z ke kompor), wajan + steak + api + uap; 2 staf dapur di latar.
      const c = chefAt(f);
      standSide(cam, t, f, out, 7620, CHEF_O, "chef", c.x, c.z, 0, -1, "stern");
      // AKSI NASKAH 5 Des: "the chef cooked" — wajan digoyang (toss/stir) selagi
      // api berkedip (flameAt) + uap naik (steamAt); bukan wajan diam.
      out.fx.push({ key: "panCook", cw: 520, ch: 360, draw: drawPan,
        x: 15.5 + Math.sin(f * 0.45) * 0.03, y: 1.02, z: -7.1, w: 0.7, h: 0.48, rot: Math.sin(f * 0.45) * 0.04 });
      out.fx.push({ key: `flameCook${Math.round(flameAt(f) * 10)}`, cw: 400, ch: 240, draw: drawFlame(flameAt(f)),
        x: 15.5, y: 0.95, z: -7.16, w: 0.5, h: 0.3, soft: true });
      out.fx.push({ key: `steamCook${Math.round(steamAt(f) * 10)}`, cw: 200, ch: 220, draw: drawSteam(steamAt(f)),
        x: 15.5, y: 1.35, z: -7.05, w: 0.32, h: 0.36, soft: true });
      staff(cam, t, f, out, "neutral", STAFF[0][0], STAFF[0][1]);
      staff(cam, t, f, out, "neutral", STAFF[1][0], STAFF[1][1]);
      break;
    }
    case 10: {
      // S10 TWO-SHOT (1060-1259), 4 sub-cut:
      // S10a (1060-1101): pria geleng (1070-1082) + koki mendengar.
      // S10b (1101-1149): pelayan memanggil koki (melambai) + pria.
      // S10c (1149-1201): pria MENUNJUK cacat demi cacat (point prop).
      // S10d (1201-1259): CU koki terhina, merah marah.
      const m = manAt(f), c = chefAt(f), w = waiterAt(f);
      const steak = { key: "steakTwoShot", cw: 500, ch: 420, draw: drawSteak(0, 0),
        x: MAN_TABLE[0], y: 0.85, z: 0.1, w: 0.62, h: 0.52 };
      if (f < 1101) {
        man(cam, t, f, out, "stern", -0.35, -0.9, { shake: shakeAt(f) });
        chef(cam, t, f, out, "stern", 0.55, -0.9);
        out.fx.push(steak);
      } else if (f < 1149) {
        waiter(cam, t, f, out, "neutral", w.x, w.z, { wave: f < 1130 ? 1 : undefined });
        man(cam, t, f, out, "neutral", -0.35, -0.9);
        out.fx.push(steak);
      } else if (f < 1201) {
        // menunjuk bergantian: ANTISIPASI 6 frame (skill stickman 2.5D §6: 4-6 f) —
        // lengan mulai tertekuk (k 0.4) lalu terulur, baru berosilasi 0.5..1 mengikuti
        // "flaw after flaw".
        const k = f < 1155 ? 0.4 + 0.3 * smooth((f - 1149) / 6) : 0.7 + 0.3 * Math.sin((f - 1149) * 0.35);
        man(cam, t, f, out, "stern", -0.35, -0.9, { prop: ["point", k] });
        chef(cam, t, f, out, "stern", 0.55, -0.9);
        out.fx.push(steak);
      } else {
        // S10d CU koki terhina — ARC EKSPRESI (rumus hidup 5 Des v2): kaget dulu
        // mendengar cacatnya (shock, f1201-1225) lalu merah marah siap mengusir (angry).
        chef(cam, t, f, out, f < 1225 ? "shock" : "angry", 0.55, -0.9);
        man(cam, t, f, out, "stern", -0.35, -0.9);
        out.fx.push(steak);
      }
      void c;
      break;
    }
    case 11: {
      // S11 CHEF MYSELF (1259-1435): pria tersenyum (1274), "I'm a chef
      // myself" (1300-1384), koki mengangguk setuju (1523-1539, nodAt).
      const m = manAt(f), c = chefAt(f);
      void m; void c;
      man(cam, t, f, out, f >= 1274 ? "grin" : "neutral", -0.35, -0.9);
      chef(cam, t, f, out, "neutral", 0.55, -0.9, { headTilt: nodAt(f) });
      out.fx.push({ key: "steakChef", cw: 500, ch: 420, draw: drawSteak(0, 0),
        x: MAN_TABLE[0], y: 0.85, z: 0.1, w: 0.62, h: 0.52 });
      break;
    }
    case 12: {
      // S12 TWIST (1435-1614): OTS — koki di kanan foreground (override ke
      // (0.3,-0.9)), pria di tengah-kiri; koki kaget mendengar twist
      // ("never been a chef" f1485-1614, "McDonald's" f1539).
      const chefExpr: Expr = f >= 1485 && f < 1555 ? "shock" : f >= 1555 ? "nervous" : "neutral";
      man(cam, t, f, out, f >= 1485 ? "nervous" : "neutral", -0.35, -0.9);
      chef(cam, t, f, out, chefExpr, 0.3, -0.9);
      break;
    }
    case 13: {
      // S13 MACRO (1614-1890): CUTAWAY BERSIH — Wellington di island dapur,
      // tanpa karakter. Kuas egg wash (1614-1667) + pisau gores (1790-1815)
      // bergerak mengikuti progres; kartu Wellington FLAT di atas island.
      const w = wellingtonAt(f);
      out.fx.push({ key: `wellington${Math.round(w.pastry * 4)}${w.cheeseN}${Math.round(w.score * 4)}${Math.round(w.sauce * 4)}${Math.round(w.chili * 4)}${Math.round(w.beef * 4)}${Math.round(w.eggWash * 4)}`,
        cw: 600, ch: 420, draw: drawWellington(w),
        x: 15, y: 0.98, z: -4, w: 0.8, h: 0.56, flat: true });
      if (f >= 1614 && f < 1646) {
        // kuas menyapu pastry kiri -> kanan
        const bk = smooth((f - 1614) / 32);
        out.fx.push({ key: `brush${Math.round(bk * 12)}`, cw: 360, ch: 240, draw: drawBrush,
          x: 15 - 0.2 + 0.4 * bk, y: 1.18, z: -4, w: 0.36, h: 0.24, rot: -0.15 });
      }
      if (f >= 1790 && f < 1815) {
        // pisau menggores zigzag di atas kerak
        const nk = smooth((f - 1790) / 25);
        out.fx.push({ key: `knife${Math.round(nk * 12)}`, cw: 360, ch: 240, draw: drawKnife,
          x: 15 - 0.15 + 0.3 * nk, y: 1.18, z: -4 + 0.1 * Math.sin(nk * Math.PI * 4), w: 0.36, h: 0.24, rot: 0.2 });
      }
      break;
    }
    case 14: {
      // S14 TASTE (1890-2031): medium-wide — semua mencicipi (2000-2019,
      // garpu ke mulut), koki dipecat (1922-1952) + jalan keluar ke arah
      // dapur (1952-2031), pria dipekerjakan (2099-2147, grin).
      const m = manAt(f), c = chefAt(f), w = waiterAt(f);
      const taste = tasteAt(f);
      const chew = taste > 0.5 ? Math.sin(f * 0.5) * 3 : 0;
      const fork = (x: number, z: number, key: string) => {
        if (taste > 0) {
          // garpu 0,12 m DI DEPAN karakter (ke arah kamera) supaya tidak
          // sebidang/z-fight dengan kartu badan karakter
          const dx = cam.pos.x - x, dz = cam.pos.z - z, dl = Math.hypot(dx, dz) || 1;
          out.fx.push({ key: `${key}${Math.round(taste * 8)}`, cw: 200, ch: 300, draw: drawFork,
            x: x + (dx / dl) * 0.12, y: 1.35 + taste * 0.2, z: z + (dz / dl) * 0.12, w: 0.18, h: 0.27 });
        }
      };
      man(cam, t, f, out, f >= 1975 ? "grin" : "neutral", m.x, m.z, { headTilt: chew });
      if (f < 1952) {
        // koki masih di meja: mencicipi lalu marah (dipecat)
        chef(cam, t, f, out, f >= 1922 ? "angry" : "neutral", c.x, c.z, { headTilt: chew });
        fork(c.x, c.z, "forkChef");
      } else {
        // koki jalan keluar (MAJU ke arah pintu dapur); arah dari posisi
        // 6 f sebelumnya, seperti S8
        const prev = chefAt(Math.max(1952, f - 6));
        const dx = c.x - prev.x, dz = c.z - prev.z, dl = Math.hypot(dx, dz) || 1;
        walk(cam, t, f, out, 7620, CHEF_O, "chef", c.x, c.z, dx / dl, dz / dl, chefPhase(f), "angry");
      }
      waiter(cam, t, f, out, "grin", w.x, w.z, { headTilt: chew });
      fork(m.x, m.z, "forkMan");
      fork(w.x, w.z, "forkWaiter");
      // tamu yang berkumpul di meja pria + tamu jauh di mejanya
      TASTERS_S14.forEach(([tx, tz], k) => {
        onlooker(cam, t, f, out, 60 + k, tx, tz, "grin", chew);
        fork(tx, tz, `forkGuest${k}`);
      });
      const g2 = guestAt(1);
      onlooker(cam, t, f, out, 62, g2.x, g2.z, "grin", chew);
      fork(g2.x, g2.z, "forkGuestFar");
      break;
    }
    case 15: {
      // S15 FINALE (2031-2186): golden — pria memakai TOQUE koki kepala baru,
      // tersenyum bangga di meja; koki lama sudah pergi; end card overlay
      // dari f2093 (ditangani .tsx, bukan cast).
      const m = manAt(f);
      man(cam, t, f, out, "grin", m.x, m.z, { toque: true });
      waiter(cam, t, f, out, "grin", -1.2, 0.5);
      onlooker(cam, t, f, out, 70, -2, 0.5, "laugh");
      onlooker(cam, t, f, out, 71, 2.5, 0.8, "laugh");
      break;
    }
    default: break;
  }
  return out;
};
export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
