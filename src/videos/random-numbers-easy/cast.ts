// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 90.
// NELSON (grey suit + white shirt + RED tie + round glasses, the check thief)
// + AUDITOR (brown suit + BLUE tie + round glasses + magnifier, the forensic
// accountant) + a CROWD OF 100 (S8, whole people, varied townsfolk outfits).
// Fx cards: fake check (+ red-circled 9), envelope, threshold checks, 23 audit
// checks + magnifier, Benford % labels, arrow labels, fingerprint stamp, "37"/"50"
// cards, spinning quarter + HHHHHH board, geared brain.
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// Every crowd is 4-12 people, never one lonely figure (Kondo 1 Des 2026) —
// except the ONE lonely "50" person in S8, which is the joke (scripted).
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (licik/kaget/panik/yakin).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan; kursi selalu kelihatan saat ada yang duduk.
// NUMBERS IN FRAME ARE INTENTIONAL (story is about numbers): digits 1-9, 37,
// 50, HHHHHH, $100,000, 99,847 etc. — recorded like the road signs of Videos
// 82/83, NOT an OCR defect.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, townsfolk, fxShadow, fxContact,
  Outfit, Expr, FrontOpts, SideOpts, mix,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01, V3,
  HOOK_END, TODAY, CTA,
  DESK, CHAIR_POS, STAGE, CHART_Z, STREET,
  BENFORD, FAKE_PCT, CHECK_AMOUNTS,
  nelsonAt, auditorAt, nelsonVisible, auditorVisible,
  checkAt, circleAt, auditAt, chartAt, arrowAt, stampAt, crowdAt, coinAt,
  coinCaughtAt, brainAt, fadeAt,
  crowdAt_pos, crowdCard, CROWD_N,
  WHAT, MATH_W, WAYNE, EXIST, CLEVER, PERFECT, BETRAYED, SEVEN, EIGHT, NINE_W,
  THAT, HERES, THIRTY, EIGHTEEN, FIVE_PCT, BENFORD_W, REASON, DOUBLE_W, ELEVEN,
  SMALL, HUMANS, FINGERPRINT_W, UP, AND_W, THIRTYSEVEN, FIFTY_W, FAKE_W,
  SIXHEADS, TIME_W, YOUR, SUBSCRIBE, DAY_LAST,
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
  // DASHES (v1 f100: dashed line below NOVA's hand). LinearFilter keeps the
  // strokes continuous at distance (same fix as Fx blob textures in bind()).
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
    s += Math.round(70 + 54 * hh(i * 31 + n, 13)); // kit stickman 2.5D: blink every ±96 f (avg ~97 f), offset per character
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
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean }, fo: FrontOpts, so: SideOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const key = view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`;
  // SQUASH & STRETCH (kit stickman 2.5D): the body stretches at the top of a
  // step and squashes on landing, ±3% on the walk phase; stand = 1 (no squash).
  // The walk phase is already pose-to-pose quantized by the caller, so the
  // squash steps at 12 fps too. Roll is a mesh transform (a falling body tips
  // over), NOT part of the draw key — the texture is shared across the tip-over.
  const ph = view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  return {
    key, x, y, z, scale, mirror, tierKey: `${w}`, sy, ...(roll ? { roll } : {}),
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
// ---------------- outfits ----------------
/** NELSON (the thief): GREY suit + white shirt + RED tie + ROUND GLASSES +
 *  neat 1990s hair (character sheet tokoh_utama, ref nelson-suit.jpg: grey
 *  suit + red tie + white shirt — the photo's charcoal jacket is dark grey,
 *  matched here). The red tie is a small Fx card (toon.ts has no tie field)
 *  drawn at his chest; see tieFx below. */
const NELSON_O: Outfit = { jacket: "#6b6b73", pants: "#55555e", boots: "#22222a", hat: "hair", hair: "#3a2a1a", skin: "#f5c9a0", buttons: "#e8e8e8", glasses: true };

/** AUDITOR (the forensic accountant): BROWN suit + BLUE tie + ROUND GLASSES
 *  (ref auditor-magnifier.jpg: the magnifier + documents; the brown suit +
 *  blue tie follow the character sheet in SCRIPT.md). */
const AUDITOR_O: Outfit = { jacket: "#7a5a38", pants: "#5a4228", boots: "#2a2018", hat: "hair", hair: "#4a3426", skin: "#ecd0b6", buttons: "#e8e8e8", glasses: true };

const SWAPS_NELSON = [HOOK_END / FPS, MATH_W / FPS, WAYNE / FPS, EXIST / FPS, CLEVER / FPS, PERFECT / FPS, BETRAYED / FPS, DOUBLE_W / FPS, SIXHEADS / FPS, CTA / FPS];
const SWAPS_AUDITOR = [BETRAYED / FPS, SEVEN / FPS, EIGHT / FPS, NINE_W / FPS, THIRTY / FPS, EIGHTEEN / FPS, FIVE_PCT / FPS, BENFORD_W / FPS, FINGERPRINT_W / FPS, THIRTYSEVEN / FPS, SIXHEADS / FPS, YOUR / FPS, CTA / FPS];

/** NELSON, front-facing unless side=true (S6 walk). `walk` selects the march
 *  leg cycle — standing shots use mode "stand" so his legs never walk in place. */
const nelson = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, side = false, yOff = 0, walk = false, prop: "write" | "magnifier" | null = null) => {
  const at = nelsonAt(f);
  const sitting = at.mode === "sit";
  const fo: FrontOpts = { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, SWAPS_NELSON), phase: fq(f) / 66.7 + 1.11, ...(prop ? { prop } : {}) };
  const so: SideOpts = { mode: walk ? "march" : "stand", phase: fq(f) / 33.3, stride: 0.9 };
  out.places.push(person(cam, { i, o: NELSON_O, okey: "nelson" }, x, yOff, z, { side, mirror: false }, fo, so));
  blob(out, x, 0, z);
  tieFx(f, out, x, sitting ? 0.66 : 0.72, z, "#c0353a");
};
/** AUDITOR, front-facing unless side=true. */
const auditor = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, side = false, yOff = 0, waveArm = false, prop: "write" | "magnifier" | null = null) => {
  const at = auditorAt(f);
  const sitting = at.mode === "sit";
  const fo: FrontOpts = { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, SWAPS_AUDITOR), phase: fq(f) / 66.7 + 2.22, ...(prop ? { prop } : {}) };
  const so: SideOpts = { mode: "stand" };
  if (waveArm) fo.wave = 1;
  out.places.push(person(cam, { i, o: AUDITOR_O, okey: "auditor" }, x, yOff, z, { side, mirror: false }, fo, so));
  blob(out, x, 0, z);
  tieFx(f, out, x, sitting ? 0.66 : 0.72, z, "#2f5f9e");
};
/** one crowd member (S8): fixed blink 0 + fixed phase so the 100-person
 *  texture pool stays stable across frames (no per-frame redraw churn). */
const crowdMember = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 3000 + k;
  out.places.push(person(cam, { i, o: townsfolk(k % 12), okey: `crowd${k % 12}` }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37 }, {}, 0.95 + (k % 3) * 0.03));
  blob(out, x, 0, z, 0.95);
};

// ---------------- fx cards ----------------
/** the red/blue tie: toon.ts has no tie field, so the tie is a small
 *  camera-facing card at the chest — ABSOLUTE y (chest ~0.72 standing,
 *  ~0.66 sitting with the v2 taller sit pose; the v1 code used 0.45, which
 *  put the tie at the belly, and the ORIGINAL code added 1.28 = forehead). */
const tieFx = (f: number, out: Stage, x: number, y: number, z: number, col: string) => {
  void f;
  out.fx.push({
    key: `tie|${col}`, cw: 60, ch: 140,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(22, 6); g.lineTo(38, 6); g.lineTo(42, 96); g.lineTo(30, 134); g.lineTo(18, 96); g.closePath();
      g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      g.restore();
    },
    x, y, z: z + 0.14, w: 0.11, h: 0.26, soft: false,
  });
};
/** draw one US check on a canvas (ref check-signing.png: orange edge line,
 *  "$" amount box top-right, amount-in-words line, signature line). The big
 *  first digit of the amount is drawn large at the left of the amount box. */
const drawCheck = (p: Pen, amount: string, firstDigit: string, redCircle: number) => {
  const g = p.g;
  // paper
  g.save();
  g.fillStyle = "#fdf8ec"; g.fillRect(6, 6, 388, 188);
  g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(6, 6, 388, 188);
  // orange edge line (ref: orange border stripe on US checks)
  g.strokeStyle = "#e8703a"; g.lineWidth = 5;
  g.beginPath(); g.moveTo(10, 26); g.lineTo(390, 26); g.stroke();
  // "PAY TO THE ORDER OF" + payee line
  g.fillStyle = "#3a3a44"; g.font = "bold 20px sans-serif";
  g.fillText("PAY TO THE ORDER OF", 22, 62);
  g.strokeStyle = "#8a857c"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(22, 78); g.lineTo(250, 78); g.stroke();
  g.fillStyle = "#3a3a44"; g.font = "20px sans-serif";
  g.fillText("CASH", 24, 72);
  // amount box top-right with the big first digit
  // v2c ROOT FIX: at bold 38px "$99,847" is ~140 px wide, starting at x=276 it
  // ran past the paper's right edge (394) — the last digit ("7" in S1, "0" in
  // S2/S4) was cut by the canvas edge. Box widened + font 30 px so the full
  // amount fits inside the paper (text 252..~361, box 246..390).
  g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(246, 36, 144, 44);
  g.fillStyle = "#1a1a22"; g.font = "bold 30px sans-serif"; // v2: 34 -> 38 px, bolder print so the S4 grid checks read as written, not blank; v2c: 38 -> 30 px (see above)
  g.fillText("$" + amount, 252, 68);
  // amount in words
  g.fillStyle = "#3a3a44"; g.font = "18px sans-serif";
  g.fillText("Ninety-nine thousand, eight hundred", 22, 118);
  g.beginPath(); g.moveTo(22, 128); g.lineTo(378, 128); g.stroke();
  // signature squiggle
  g.strokeStyle = "#1f2a44"; g.lineWidth = 3; g.lineCap = "round";
  g.beginPath(); g.moveTo(250, 168);
  g.bezierCurveTo(270, 150, 285, 178, 305, 160);
  g.bezierCurveTo(320, 146, 335, 172, 355, 158); g.stroke();
  // BIG red circle around the first digit (the "9" that betrays him)
  // v2c: re-centred on the "9" at its new 30px position (text starts 252, "$"
  // ~17 px, "9" spans ~269..286, centre ~277).
  if (redCircle > 0.03) {
    g.save(); g.globalAlpha = redCircle;
    g.strokeStyle = "#d21f26"; g.lineWidth = 9; g.lineCap = "round";
    g.beginPath(); g.ellipse(277, 58, 23, 23, 0, 0.3, Math.PI * 2 + 0.2); g.stroke();
    g.restore();
  }
  void firstDigit;
  g.restore();
};
/** the hook check in NELSON's hand (S1): held at his chest, tilted 15°.
 *  Small (0.5 x 0.28 m) and BELOW his chin (chin ~0.89 m) — the v1 check was
 *  0.72 m wide at y 1.12 and covered his face + ran off the right edge.
 *  v2: shifted 0.10 m left (x +0.18 -> +0.08) — in v1 the final "7" of
 *  $99,847 was cut by the right frame edge. */
const checkFx = (f: number, out: Stage, x: number, y: number, z: number, rot = 0.26) => {
  const c = circleAt(f);
  out.fx.push({
    key: `check|hook|${Math.round(c * 8)}`, cw: 400, ch: 200,
    draw: (p) => drawCheck(p, CHECK_AMOUNTS[0], "9", c),
    x, y, z, w: 0.5, h: 0.28, rot, soft: false,
  });
};
/** the desk check (S2): on a CLIPBOARD tilted 20° toward the camera, its
 *  raised north edge resting on the red ledger (buildRandom.ts) — a flat check
 *  at 16° camera elevation is a foreshortened sliver, a tilted one reads.
 *  v2 root fix: the check sits at the desk's north edge (-0.1, 0.87, 1.55),
 *  right in front of NELSON, and NELSON's right hand (prop "write", toon.ts)
 *  lands on the camera ray through the check centre, so in the frame the pen
 *  tip touches the paper. The flat pen drawn ON the check in v1 is GONE —
 *  the hand holds the only pen now (two pens read as a mistake). */
const deskCheckFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "check|desk", cw: 400, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // clipboard board (brown, slightly larger than the paper) + top clip
      g.fillStyle = "#7a5a34"; g.fillRect(0, 0, 400, 200);
      g.strokeStyle = "#4a3220"; g.lineWidth = 4; g.strokeRect(2, 2, 396, 196);
      g.fillStyle = "#8a8a92"; g.fillRect(178, 0, 44, 18);
      // the check paper, inset so the board edge shows all round
      g.translate(14, 12); g.scale(0.93, 0.88);
      drawCheck(p, CHECK_AMOUNTS[1], "8", 0);
      g.restore();
    },
    x: -0.1, y: 0.87, z: 1.55, w: 0.85, h: 0.42, flat: true, rot: 0.1, tilt: 0.35, soft: false,
  });
};
/** the red threshold line (S3 ONLY): a flat red bar on the desk, x -1.6..1.6,
 *  z 1.7..1.8 — the same strip that used to be a static 3D box in
 *  buildRandom.ts and leaked into S1/S2/S4. As an Fx it is emitted only by
 *  the S3 case in stage(), so no other shot can ever see it. */
const thresholdLineFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "threshold|line", cw: 320, ch: 12,
    draw: (p) => {
      const g = p.g;
      g.fillStyle = "#d21f26"; g.fillRect(0, 0, 320, 12);
    },
    x: 0, y: 0.82, z: 1.75, w: 2.9, h: 0.12, flat: true, rot: 0, soft: false, // v2b: w 3.2 -> 2.9 (x -1.45..1.45) so the line ends fit the S3 top-down frame (v1 ends were 20 px out on both sides)
  });
};
/** envelope on the desk (S2): the finished check slides into it after f230. */
const envelopeFx = (f: number, out: Stage) => {
  const slide = f < 230 ? 0 : f >= 250 ? 1 : smooth((f - 230) / 20);
  out.fx.push({
    key: `env|${Math.round(slide * 6)}`, cw: 300, ch: 200,
    draw: (p) => {
      const g = p.g;
      // check peeking out of the envelope (slides in with `slide`)
      g.save();
      g.fillStyle = "#fdf8ec"; g.fillRect(30, 20 - slide * 34, 240, 80);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(30, 20 - slide * 34, 240, 80);
      g.fillStyle = "#1a1a22"; g.font = "bold 22px sans-serif";
      g.fillText("$" + CHECK_AMOUNTS[1], 44, 62 - slide * 34);
      // envelope body + V flap
      g.fillStyle = "#e8dcc0"; g.fillRect(20, 60, 260, 120);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(20, 60, 260, 120);
      g.fillStyle = "#d9c49a";
      g.beginPath(); g.moveTo(20, 60); g.lineTo(150, 140); g.lineTo(280, 60); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.stroke();
      g.restore();
    },
    x: -0.55, y: 0.82, z: 2.35, w: 0.62, h: 0.42, flat: true, rot: -0.08, soft: false,
  });
};
/** threshold line label "$100,000" (S3): flat red text on the desk, above the
 *  checks. The red LINE itself is 3D in buildRandom.ts. */
const thresholdLabelFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "threshold|label", cw: 500, ch: 120,
    draw: (p) => {
      const g = p.g;
      g.fillStyle = "#d21f26"; g.font = "bold 72px sans-serif";
      g.textAlign = "center";
      g.fillText("$100,000", 250, 88);
      g.strokeStyle = "#d21f26"; g.lineWidth = 6;
      g.beginPath(); g.moveTo(20, 104); g.lineTo(480, 104); g.stroke();
    },
    // v2d: z 1.42 -> 1.95. The label sat at the desk's north edge (z 1.42),
    // exactly where the v2 red ledger (clipboard support, x -0.5..-0.15,
    // z 1.32..1.5) stands — the ledger hid "$10", leaving only "0,000"
    // visible (v2 regression; v1 showed the full label). At z 1.95 the label
    // sits just south of the red line (1.75), clear of the ledger and of the
    // clipboard's south edge (1.75), and north of the checks (2.30).
    x: 0, y: 0.82, z: 1.95, w: 1.5, h: 0.36, flat: true, rot: 0, soft: false,
  });
};
/** the 5 threshold checks (S3): flat on the desk JUST BELOW the red line,
 *  dropping in one by one (stagger 8 f, checkAt). */
const thresholdChecksFx = (f: number, out: Stage) => {
  const xs = [-1.2, -0.6, 0, 0.6, 1.2];
  for (let i = 0; i < 5; i++) {
    const a = checkAt(i, f);
    if (a <= 0) continue;
    const drop = (1 - a) * 0.6;
    out.fx.push({
      key: `check|thr${i}|${Math.round(a * 6)}`, cw: 400, ch: 200,
      draw: (p) => drawCheck(p, CHECK_AMOUNTS[i], CHECK_AMOUNTS[i][0], 0),
      x: xs[i], y: 0.82 + drop, z: 2.45, w: 0.55, h: 0.28, flat: true, rot: (i - 2) * 0.05, soft: false,
    });
  }
};
/** the 23 audit checks (S4): flat grid 5x5 on the desk (last row 3), each with
 *  its amount; first digits follow the real pattern (too many 7/8/9). */
const AUDIT_AMOUNTS = [
  "78,940", "87,320", "91,205", "96,110", "99,847",
  "82,410", "74,620", "93,180", "88,050", "79,330",
  "95,720", "86,490", "71,850", "98,260", "83,970",
  "77,410", "92,680", "89,540", "76,230", "94,810",
  "81,290", "97,640", "85,170",
];
const auditChecksFx = (f: number, out: Stage) => {
  void f;
  for (let i = 0; i < 23; i++) {
    const row = Math.floor(i / 5), col = i % 5;
    const x = -1.2 + col * 0.6, z = 1.40 + row * 0.28; // v2: grid z 1.40..2.52 (v1 row 4 at 2.73 hung off the desk)
    out.fx.push({
      key: `check|audit${i}`, cw: 400, ch: 200,
      draw: (p) => drawCheck(p, AUDIT_AMOUNTS[i], AUDIT_AMOUNTS[i][0], 0),
      x, y: 0.82, z, w: 0.58, h: 0.29, flat: true, rot: ((i * 7) % 5 - 2) * 0.02, soft: false, // v2: checks 0.52->0.58 m so the print reads
    });
  }
};
/** red circles on the audited digits 7/8/9 (S4): flat rings over checks
 *  #2 ("91,205" -> 9), #7 ("74,620" -> 7), #1 ("87,320" -> 8). Grid v2:
 *  check #2 = (col 2, row 0) x 0.0 z 1.40; #7 = (col 2, row 1) x 0.0 z 1.68;
 *  #1 = (col 1, row 0) x -0.6 z 1.40. */
const auditCirclesFx = (f: number, out: Stage) => {
  const circ: [number, number, number][] = [[0.0, 1.40, 2], [0.0, 1.68, 0], [-0.6, 1.40, 1]];
  for (const [x, z, i] of circ) {
    const a = auditAt(i, f);
    if (a <= 0) continue;
    out.fx.push({
      key: `auditcirc|${i}|${Math.round(a * 8)}`, cw: 120, ch: 120,
      draw: (p) => {
        const g = p.g;
        g.save(); g.globalAlpha = a;
        g.strokeStyle = "#d21f26"; g.lineWidth = 10; g.lineCap = "round";
        g.beginPath(); g.ellipse(60, 60, 44, 44, 0, 0.3, Math.PI * 2 + 0.2); g.stroke();
        g.restore();
      },
      x: x + 0.12, y: 0.84, z, w: 0.22, h: 0.22, flat: true, rot: 0, soft: false,
    });
  }
};
/** magnifier in the AUDITOR's hand (S4): round lens + handle, held over the
 *  checks at his right hand.
 *  v2 root fix (6 Des 2026): the v1 card sat at (0.1, 0.85, 2.2) with the
 *  lens at the TOP of the card — it read as a yellow ring FLOATING above the
 *  checks, its handle dipping into the desk, nowhere near a hand. Now the
 *  card is FLIPPED 180° (rot PI: lens at the BOTTOM, handle at the TOP) and
 *  centred at (0.54, 1.045, 1.79) so the lens (radius 0.15 m) rests ON the
 *  check at (0.6, 1.68) with its bottom at the desk top, and the handle rises
 *  toward the AUDITOR's right hand (prop "magnifier", toon.ts) — the hand
 *  lands on the camera ray through the handle, so in the frame the hand
 *  grips the handle and the lens sits on the check. */
const magnifierFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "magnifier", cw: 200, ch: 260,
    draw: (p) => {
      const g = p.g;
      g.save();
      // handle — v2d: WIDER (24 -> 32 px) + LIGHT wood (#c89858) + grip knob.
      // The v2 handle was thin dark brown (#5a3a1a) and vanished against the
      // AUDITOR's dark-brown jacket, so the ring read as floating (v1 defect
      // 3, still half-present). Light wood + dark outline reads on both the
      // jacket and the white checks.
      g.fillStyle = "#c89858"; g.fillRect(84, 150, 32, 100);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(84, 150, 32, 100);
      g.fillStyle = "#8a5a22"; g.beginPath(); g.arc(100, 162, 12, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 2.5; g.beginPath(); g.arc(100, 162, 12, 0, Math.PI * 2); g.stroke();
      // lens ring + glass (semi-transparent so the check shows through)
      g.strokeStyle = "#c8a24a"; g.lineWidth = 10;
      g.beginPath(); g.arc(100, 85, 72, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "rgba(200,220,255,0.25)";
      g.beginPath(); g.arc(100, 85, 66, 0, Math.PI * 2); g.fill();
      // glint
      g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 6; g.lineCap = "round";
      g.beginPath(); g.moveTo(55, 50); g.lineTo(80, 75); g.stroke();
      g.restore();
    },
    x: 0.54, y: 1.045, z: 1.79, w: 0.42, h: 0.55, rot: Math.PI, soft: false,
  });
};
/** Benford % labels above the stage bars (S5): "30%" over bar 1 down to "5%"
 *  over bar 9, plus the digit under each bar. Bar x: -2.8 + i*0.7, heights
 *  pct*0.12 (see buildRandom.ts). */
const chartLabelsFx = (f: number, out: Stage) => {
  for (let i = 0; i < 9; i++) {
    const a = chartAt(i, f);
    if (a <= 0) continue;
    const bx = -2.8 + i * 0.7, bh = BENFORD[i] * 0.12;
    out.fx.push({
      key: `chartpct|${i}|${Math.round(a * 6)}`, cw: 200, ch: 100,
      draw: (p) => {
        const g = p.g;
        g.save(); g.globalAlpha = a;
        g.fillStyle = "#ffffff"; g.font = "bold 58px sans-serif"; g.textAlign = "center";
        g.strokeStyle = "#1a2a44"; g.lineWidth = 8; g.strokeText(BENFORD[i] + "%", 100, 68);
        g.fillText(BENFORD[i] + "%", 100, 68);
        g.restore();
      },
      x: bx, y: bh + 0.45, z: CHART_Z + 0.45, w: 0.62, h: 0.31, soft: false,
    });
    out.fx.push({
      key: `chartdig|${i}`, cw: 120, ch: 120,
      draw: (p) => {
        const g = p.g;
        g.fillStyle = "#ffffff"; g.font = "bold 64px sans-serif"; g.textAlign = "center";
        g.strokeStyle = "#1a2a44"; g.lineWidth = 8; g.strokeText(String(i + 1), 60, 82);
        g.fillText(String(i + 1), 60, 82);
      },
      x: bx, y: 0.35, z: CHART_Z + 0.45, w: 0.4, h: 0.4, soft: false,
    });
  }
};
/** arrow labels (S6): "DOUBLE" over the long arrow, "11%" over the short one,
 *  plus digits 1 / 2 / 9 on the number line. */
const arrowLabelsFx = (f: number, out: Stage) => {
  const long = arrowAt(0, f), short = arrowAt(1, f);
  if (long > 0) {
    out.fx.push({
      key: `arrowlab|long|${Math.round(long * 6)}`, cw: 400, ch: 120,
      draw: (p) => {
        const g = p.g;
        g.save(); g.globalAlpha = long;
        g.fillStyle = "#2e7d32"; g.font = "bold 64px sans-serif"; g.textAlign = "center";
        g.strokeStyle = "#ffffff"; g.lineWidth = 10; g.strokeText("DOUBLE", 200, 82);
        g.fillText("DOUBLE", 200, 82);
        g.restore();
      },
      // y 1.75 stays ABOVE NELSON's head (1.37) — he walks the long arrow
      // under it; v2 widens it (w 1.5 -> 1.7) so it reads at the new camera.
      x: -1.75, y: 1.75, z: -19.0, w: 1.7, h: 0.5, soft: false,
    });
  }
  if (short > 0) {
    out.fx.push({
      key: `arrowlab|short|${Math.round(short * 6)}`, cw: 300, ch: 120,
      draw: (p) => {
        const g = p.g;
        g.save(); g.globalAlpha = short;
        g.fillStyle = "#c62828"; g.font = "bold 64px sans-serif"; g.textAlign = "center";
        g.strokeStyle = "#ffffff"; g.lineWidth = 10; g.strokeText("11%", 150, 82);
        g.fillText("11%", 150, 82);
        g.restore();
      },
      // v2: lowered to y 1.0 (was 1.75, floating far above the arrow) + bigger
      // (w 1.0 -> 1.3) so it sits right above the short arrow, next to it;
      // x 2.6 clears the AUDITOR (right edge ~1.8) and NELSON (x <= -0.5).
      x: 2.6, y: 1.0, z: -19.0, w: 1.3, h: 0.45, soft: false,
    });
  }
  for (const [d, x] of [[1, -3.0], [2, -0.5], [9, 2.8]] as const) {
    out.fx.push({
      key: `numline|${d}`, cw: 120, ch: 120,
      draw: (p) => {
        const g = p.g;
        g.fillStyle = "#ffffff"; g.font = "bold 64px sans-serif"; g.textAlign = "center";
        g.strokeStyle = "#1a2a44"; g.lineWidth = 8; g.strokeText(String(d), 60, 82);
        g.fillText(String(d), 60, 82);
      },
      x, y: 0.4, z: -18.4, w: 0.42, h: 0.42, soft: false,
    });
  }
};
/** REAL / FAKE chart cards (S7): two clean presentation charts as billboards
 *  (vertical video is too narrow for two 3D bar groups side by side).
 *  REAL = Benford slope, green; FAKE = flat ~11% bars, red. */
const realFakeFx = (f: number, out: Stage) => {
  void f;
  const drawChart = (real: boolean) => (p: Pen) => {
    const g = p.g;
    g.save();
    g.fillStyle = real ? "#e8f5e9" : "#fdecea";
    g.fillRect(4, 4, 392, 292);
    g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(4, 4, 392, 292);
    g.fillStyle = real ? "#1b5e20" : "#b71c1c";
    g.font = "bold 44px sans-serif"; g.textAlign = "center";
    g.fillText(real ? "REAL" : "FAKE", 200, 56);
    // 9 bars
    for (let i = 0; i < 9; i++) {
      const pct = real ? BENFORD[i] : FAKE_PCT;
      const bh = pct * 5.2;
      const bx = 34 + i * 38;
      g.fillStyle = real ? ["#2e7d32", "#388e3c", "#43a047", "#66bb6a", "#81c784", "#a5d6a7", "#c8e6c9", "#dcedc8", "#e8f5e9"][i] : "#e57373";
      g.fillRect(bx, 268 - bh, 28, bh);
      g.strokeStyle = "#241726"; g.lineWidth = 2; g.strokeRect(bx, 268 - bh, 28, bh);
    }
    g.strokeStyle = "#241726"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(24, 268); g.lineTo(380, 268); g.stroke();
    g.restore();
  };
  out.fx.push({
    key: "chart|real", cw: 400, ch: 300, draw: drawChart(true),
    x: -1.35, y: 1.9, z: -21.0, w: 2.3, h: 1.73, soft: false,
  });
  out.fx.push({
    key: "chart|fake", cw: 400, ch: 300, draw: drawChart(false),
    x: 1.35, y: 1.9, z: -21.0, w: 2.3, h: 1.73, soft: false,
  });
};
/** the red fingerprint stamp (S7): concentric fingerprint arcs, falls onto the
 *  FAKE chart at FINGERPRINT_W (stampAt) with a little squash on landing. */
const fingerprintFx = (f: number, out: Stage) => {
  const s = stampAt(f);
  if (s <= 0) return;
  const drop = (1 - s) * 1.6;
  const squash = s < 1 ? 1 : 1 + 0.08 * Math.sin((f - FINGERPRINT_W) * 0.5);
  out.fx.push({
    key: `fingerprint|${Math.round(s * 8)}`, cw: 300, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.strokeStyle = "#c62828"; g.lineWidth = 7; g.lineCap = "round";
      for (let r = 12; r <= 120; r += 16) {
        g.beginPath();
        g.arc(150, 150, r, -0.4 + r * 0.01, Math.PI * 1.35 - r * 0.005);
        g.stroke();
      }
      // whorl centre
      g.beginPath(); g.arc(150, 150, 8, 0, Math.PI * 2); g.stroke();
      g.restore();
    },
    x: 2.0, y: 1.4 + drop, z: -20.4, w: 1.1 * squash, h: 1.1 / squash, soft: true,
  });
};
/** the red fingerprint stamp (S7): concentric fingerprint arcs, falls onto the
 *  FAKE chart at FINGERPRINT_W (stampAt) with a little squash on landing.
 *  v2: lands at the FAKE chart's lower-right (2.0, 1.4), shrunk to 1.1 —
 *  in v1 it landed at (1.35, 2.55) right over the "FAKE" title and hid the
 *  word from f1429 on; the first v2 try (1.8, 1.65) still grazed the title's
 *  lower-right corner (calib: 124 px < 130 px). Now the title stays readable
 *  and the stamp marks the bars. */
/** "37" / "50" cards (S8): held above the crowd's heads, raised in a wave
 *  (crowdAt). The ONE "50" card (person 87, back-right corner) stays low —
 *  the lonely one who didn't pick 37. */
const crowdCardsFx = (f: number, out: Stage) => {
  // front 3 rows raise cards; back rows hold them lower (still visible)
  for (let i = 0; i < CROWD_N; i++) {
    const [x, z] = crowdAt_pos(i);
    const row = Math.floor(i / 10);
    if (row > 2 && i !== 87) continue; // only front rows + the lonely 50 get cards
    const raise = i === 87 ? 0 : crowdAt(i, f) * 0.35;
    const label = crowdCard(i);
    out.fx.push({
      key: `card|${label}|${i === 87 ? "lonely" : "wave" + Math.round(crowdAt(i, f) * 4)}`, cw: 200, ch: 140,
      draw: (p) => {
        const g = p.g;
        g.save();
        g.fillStyle = label === "50" ? "#fff3e0" : "#ffffff";
        g.fillRect(6, 6, 188, 128);
        g.strokeStyle = "#1a2a44"; g.lineWidth = 5; g.strokeRect(6, 6, 188, 128);
        g.fillStyle = label === "50" ? "#e65100" : "#1a3a6a";
        g.font = "bold 72px sans-serif"; g.textAlign = "center";
        g.fillText(label, 100, 96);
        g.restore();
      },
      x, y: 2.45 + raise, z, w: 0.62, h: 0.43, soft: false,
    });
  }
};
/** the spinning US quarter (S9): silver disc + "25" + stars; spins by
 *  squashing its width with |cos| of the spin phase, then lands in the
 *  AUDITOR's palm (coinCaughtAt). Ref quarter-heads.jpg: round silver coin,
 *  Washington relief, reeded edge. */
const coinFx = (f: number, out: Stage) => {
  const caught = coinCaughtAt(f);
  const at = auditorAt(f);
  if (caught > 0) {
    out.fx.push({
      key: `coin|caught|${Math.round(caught * 6)}`, cw: 200, ch: 200,
      draw: (p) => drawCoin(p),
      x: at.x + 0.35, y: 0.7, z: at.z + 0.3, w: 0.26 * caught + 0.08, h: 0.26 * caught + 0.08, soft: false,
    });
    return;
  }
  const ph = coinAt(f);
  if (ph <= 0) return;
  const spin = Math.abs(Math.cos(ph * Math.PI * 8));
  const bob = Math.sin(ph * Math.PI * 2) * 0.25;
  out.fx.push({
    key: `coin|spin|${Math.floor(f / 2)}`, cw: 200, ch: 200,
    draw: (p) => drawCoin(p),
    x: 0, y: 2.3 + bob, z: 25.5, w: 0.25 + 0.75 * spin, h: 1.0, soft: false,
  });
};
const drawCoin = (p: Pen) => {
  const g = p.g;
  g.save();
  // reeded edge + silver disc
  g.fillStyle = "#9aa4ae"; g.beginPath(); g.arc(100, 100, 96, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#c8d0d8"; g.beginPath(); g.arc(100, 100, 88, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#6a7480"; g.lineWidth = 3;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    g.beginPath();
    g.moveTo(100 + Math.cos(a) * 90, 100 + Math.sin(a) * 90);
    g.lineTo(100 + Math.cos(a) * 96, 100 + Math.sin(a) * 96);
    g.stroke();
  }
  // Washington profile, stylised: head blob + hair sweep (ref: quarter-heads.jpg)
  g.fillStyle = "#8a949e";
  g.beginPath(); g.ellipse(100, 92, 34, 42, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(112, 78, 30, 20, -0.3, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#c8d0d8";
  g.beginPath(); g.ellipse(96, 96, 26, 34, 0, 0, Math.PI * 2); g.fill();
  // "25" + stars
  g.fillStyle = "#4a545e"; g.font = "bold 34px sans-serif"; g.textAlign = "center";
  g.fillText("25", 100, 168);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.35;
    p.dot(100 + Math.cos(a) * 72, 100 + Math.sin(a) * 72 - 18, 4, "#4a545e");
  }
  g.restore();
};
/** HHHHHH board (S9): dark board behind the coin with the six-heads run. */
const boardFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "board|hhhhhh", cw: 500, ch: 160,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#2a2a30"; g.fillRect(6, 6, 488, 148);
      g.strokeStyle = "#c8a24a"; g.lineWidth = 5; g.strokeRect(6, 6, 488, 148);
      g.fillStyle = "#ffffff"; g.font = "bold 64px sans-serif"; g.textAlign = "center";
      g.fillText("H H H H H H", 250, 104);
      g.restore();
    },
    x: 0, y: 3.1, z: 24.0, w: 2.4, h: 0.77, soft: false,
  });
};
/** the geared brain (S10): pink brain + two brass gears, rotating slowly
 *  (brainAt) beside the AUDITOR. Ref brain-gears.jpg (concept illustration). */
const brainFx = (f: number, out: Stage) => {
  const rot = brainAt(f) * Math.PI * 2;
  const at = auditorAt(f);
  out.fx.push({
    key: `brain|${Math.floor(f / 6)}`, cw: 300, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.translate(150, 150); g.rotate(rot * 0.15);
      // brass gear 1 (bottom right)
      g.fillStyle = "#c8a24a";
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + rot;
        g.save(); g.translate(62 + Math.cos(a) * 34, 62 + Math.sin(a) * 34); g.rotate(a); g.fillRect(-7, -7, 14, 14); g.restore();
      }
      g.beginPath(); g.arc(62, 62, 34, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#8a6a20"; g.beginPath(); g.arc(62, 62, 12, 0, Math.PI * 2); g.fill();
      // brass gear 2 (top left, smaller)
      g.fillStyle = "#d9b45a";
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 - rot;
        g.save(); g.translate(-58 + Math.cos(a) * 26, -58 + Math.sin(a) * 26); g.rotate(a); g.fillRect(-6, -6, 12, 12); g.restore();
      }
      g.beginPath(); g.arc(-58, -58, 26, 0, Math.PI * 2); g.fill();
      // the brain (pink, gyri squiggles)
      g.fillStyle = "#f2a0b5";
      g.beginPath(); g.ellipse(0, -10, 78, 58, -0.15, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#c25a7a"; g.lineWidth = 5; g.lineCap = "round";
      for (let i = 0; i < 4; i++) {
        const y = -42 + i * 20;
        g.beginPath();
        g.moveTo(-58, y);
        g.bezierCurveTo(-30, y - 12, 10, y + 12, 58, y - 4);
        g.stroke();
      }
      g.strokeStyle = "#241726"; g.lineWidth = 4;
      g.beginPath(); g.ellipse(0, -10, 78, 58, -0.15, 0, Math.PI * 2); g.stroke();
      g.restore();
    },
    x: at.x + 0.42, y: 2.15, z: at.z - 0.3, w: 0.5, h: 0.5, soft: false,
  });
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void mix; void D0; void SHOTS; void viewOf; void easeOutBack;
  void WHAT; void MATH_W; void WAYNE; void EXIST; void CLEVER; void PERFECT;
  void BETRAYED; void SEVEN; void EIGHT; void NINE_W; void THAT; void HERES;
  void THIRTY; void EIGHTEEN; void FIVE_PCT; void BENFORD_W; void REASON;
  void DOUBLE_W; void ELEVEN; void SMALL; void HUMANS; void FINGERPRINT_W;
  void UP; void AND_W; void THIRTYSEVEN; void FIFTY_W; void FAKE_W;
  void SIXHEADS; void TIME_W; void YOUR; void SUBSCRIBE; void DAY_LAST;
  void DESK; void CHAIR_POS; void STAGE; void CHART_Z; void STREET;
  void fadeAt;
  const nl = nelsonAt(f), au = auditorAt(f);
  const nelsonHere = nelsonVisible(f), auditorHere = auditorVisible(f);
  switch (id) {
    case 1: { // HOOK: LOW CU — NELSON BIG + check + red-circled 9 + money bags behind
      nelson(cam, t, f, out, "sly", nl.x, nl.z, 2900, false, 0);
      checkFx(f, out, nl.x + 0.08, 0.95, nl.z + 0.7, 0.3); // v2: +0.08 (was +0.18) — the "7" of $99,847 was cut by the right edge
      break;
    }
    case 2: { // WIDE office: NELSON SITS IN THE CHAIR, writes a check, envelope
      nelson(cam, t, f, out, f < 230 ? "sly" : "smile", nl.x, nl.z, 2900, false, 0, false, "write");
      deskCheckFx(f, out);
      envelopeFx(f, out);
      break;
    }
    case 3: { // TOP-DOWN: threshold line + 5 checks below it, NELSON points
      nelson(cam, t, f, out, "grin", nl.x, nl.z, 2900, true, 0);
      thresholdLineFx(f, out); // the red $100,000 line — S3 ONLY (was a static 3D box leaking into S1/S2/S4)
      thresholdLabelFx(f, out);
      thresholdChecksFx(f, out);
      break;
    }
    case 4: { // EYE-LEVEL desk: AUDITOR + magnifier + 23 checks, NELSON panics behind
      auditor(cam, t, f, out, f < SEVEN ? "neutral" : f < NINE_W ? "shock" : "stern", au.x, au.z, 2950, false, 0, false, "magnifier");
      auditChecksFx(f, out);
      auditCirclesFx(f, out);
      magnifierFx(f, out);
      if (nelsonHere) nelson(cam, t, f, out, "nervous", nl.x, nl.z, 2900, false, 0);
      break;
    }
    case 5: { // FRONTAL stage: giant Benford chart, AUDITOR points at bar 1
      if (auditorHere) auditor(cam, t, f, out, f < THIRTY ? "neutral" : "grin", au.x, au.z, 2950, false, 0, true);
      chartLabelsFx(f, out);
      break;
    }
    case 6: { // LOW THREE-QUARTER: number line, long vs short arrow, NELSON walks
      if (nelsonHere) nelson(cam, t, f, out, f < DOUBLE_W ? "neutral" : "smile", nl.x, nl.z, 2900, true, 0, true);
      if (auditorHere) auditor(cam, t, f, out, "neutral", au.x, au.z, 2950, false, 0, true);
      arrowLabelsFx(f, out);
      break;
    }
    case 7: { // SPLIT-FRONTAL: REAL vs FAKE + fingerprint stamp on FAKE
      if (auditorHere) auditor(cam, t, f, out, f < FINGERPRINT_W ? "stern" : "grin", au.x, au.z, 2950, false, 0, true);
      realFakeFx(f, out);
      fingerprintFx(f, out);
      break;
    }
    case 8: { // HIGH ANGLE WIDE: crowd of 100 with 37 cards + one lonely 50
      if (auditorHere) auditor(cam, t, f, out, "smile", au.x, au.z, 2950, false, 0, true);
      const exprs: Expr[] = ["neutral", "smile", "grin", "neutral", "smile"];
      for (let k = 0; k < CROWD_N; k++) {
        const [x, z] = crowdAt_pos(k);
        crowdMember(cam, f, out, k, x, z, k === 87 ? "nervous" : exprs[k % 5]);
      }
      crowdCardsFx(f, out);
      break;
    }
    case 9: { // MACRO: spinning quarter + HHHHHH board, AUDITOR catches it
      if (nelsonHere) nelson(cam, t, f, out, f < SIXHEADS ? "nervous" : "shock", nl.x, nl.z, 2900, false, 0);
      if (auditorHere) auditor(cam, t, f, out, f < SIXHEADS ? "neutral" : "smile", au.x, au.z, 2950, false, 0);
      boardFx(f, out);
      coinFx(f, out);
      break;
    }
    case 10: { // FINALE golden: AUDITOR faces the camera + geared brain + CTA VOICE (no UI)
      if (auditorHere) auditor(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", au.x, au.z, 2950, false, 0);
      brainFx(f, out);
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
