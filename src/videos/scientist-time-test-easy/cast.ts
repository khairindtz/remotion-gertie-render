// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 91.
// SIFFRE (Michel Siffre, 23, French geologist 1962: field jacket + round
// glasses + headlamp + thin moustache) + TIM (surface team member: jacket +
// headset + field phone) + a CROWD OF 12 journalists (S8, whole people,
// cameras + microphones + notepads).
// Fx cards: thrown wristwatch (+ the same watch lying on the ground in S9),
// headlamp glow, stopwatch, field phone handset, calendar (AUGUST 20 /
// SEPTEMBER 14), 48-hour dial, sleeping SIFFRE + electrodes, goggles,
// green heartbeat, breath fog.
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): SIFFRE + TIM speak with their own
// voices (History / NoSugar); lip-sync 4.2 Hz via talkAt() — the mouth is
// OPEN only while that character talks, CLOSED otherwise (toon.ts talk opt).
// 2.98D REMAKE (Kondo 6 Des 2026 ~14:49 WIB): every character draw is wrapped
// in apply298 v2 (toon.ts) and the pool key carries `|298`.
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (tegas/kaget/panik/senyum).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan; kursi selalu kelihatan saat ada yang duduk.
// NUMBERS IN FRAME ARE INTENTIONAL (story is about numbers): "AUGUST 20" /
// "SEPTEMBER 14", "24" / "48" — recorded like the road signs of Videos
// 82/83, NOT an OCR defect.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, townsfolk, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, mix,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01, V3,
  HOOK_END, TODAY, CTA,
  CAMP, TABLE_POS, CHAIR_POS, TENT_POS, CALENDAR_POS, SURFACE, TEXAS, MOUTH,
  siffreAt, timAt, siffreVisible, timVisible,
  watchAt, countAt, ringAt, crossAt, circleCalAt, dialAt, heartAt, lampAt,
  talkAt, siffreTalking, timTalking,
  crowdAt_pos, crowdCard, CROWD_N,
  IN_W, CLOCK_END, NO_W, ITSELF, NAME_W, CLIMBED, FIELD_PHONE, DATE_W,
  EVERY_W, COUNT_W, TWO_MIN, ONE_W, FIVE_COUNT, TOOK_W, PHONE_RANG,
  MICHEL_TIM, TEST_OVER, THATS_W, AUG20_W, LOST_W, HALF_W, TEN_W, TEXAS_W,
  ROCKS_W, LIVES_W, SUBSCRIBE, DAY_LAST,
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
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean }, fo: FrontOpts, so: SideOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  // 2.98D REMAKE: the pool key carries `|298` (never the old 2.8D key).
  const key = (view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`) + "|298";
  const ph = view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  return {
    key, x, y, z, scale, mirror, tierKey: `${w}`, sy, ...(roll ? { roll } : {}),
    // 2.98D: wrap the body draw in apply298 v2 (volumetric shading + rim + AO).
    draw: (p) => { if (view.side) bodySide(p, who.o, s2); else bodyFront(p, who.o, f2); apply298(p); },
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
/** SIFFRE (the scientist, 23, 1962): YELLOW field jacket (ref
 *  siffre-portrait-helmet.jpg: yellow jacket + helmet + lamp) + dark trousers
 *  + ROUND GLASSES + thin moustache + dark hair. The headlamp is a small Fx
 *  card at his forehead (headlampFx) so it stays glued to his head in every
 *  shot; the goggles in S8 are another Fx card (goggleFx). */
const SIFFRE_O: Outfit = { jacket: "#d9a41a", pants: "#4a3a28", boots: "#2a2018", hat: "hair", hair: "#2a1a10", skin: "#f5c9a0", buttons: "#e8e8e8", glasses: true, moustache: "#2a1a10" };

/** TIM (surface team member): BLUE-grey jacket + headset + field phone.
 *  The headset is drawn as an Fx card (headsetFx) at his head. */
const TIM_O: Outfit = { jacket: "#4a6a8a", pants: "#3a3f4a", boots: "#2a2018", hat: "hair", hair: "#4a3426", skin: "#ecd0b6", buttons: "#e8e8e8" };

const SWAPS_SIFFRE = [HOOK_END / FPS, NO_W / FPS, CLIMBED / FPS, EVERY_W / FPS, ONE_W / FPS, TOOK_W / FPS, PHONE_RANG / FPS, THATS_W / FPS, LOST_W / FPS, TEN_W / FPS, ROCKS_W / FPS, SUBSCRIBE / FPS];
const SWAPS_TIM = [MICHEL_TIM / FPS, TEST_OVER / FPS];

/** SIFFRE, front-facing unless side=true (S2 descent side view, S8 walk).
 *  `talk` = quantized lip-sync amount (0 = mouth closed). */
const siffre = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, side = false, yOff = 0, walk = false, prop: "write" | "notebook" | null = null, noBlob = false) => {
  const at = siffreAt(f);
  const sitting = at.mode === "sit";
  const talk = siffreTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, SWAPS_SIFFRE), phase: fq(f) / 66.7 + 1.11, talk, ...(prop ? { prop } : {}) };
  const so: SideOpts = { mode: walk ? "march" : "stand", phase: fq(f) / 33.3, stride: 0.9, talk };
  out.places.push(person(cam, { i, o: SIFFRE_O, okey: "siffre" }, x, yOff, z, { side, mirror: false }, fo, so));
  // NO contact blob while he hangs on the rope mid-air (S2) — a shadow card
  // floating 6 m above the floor would read as a dark stain in the air.
  if (!noBlob) blob(out, x, yOff, z);
  headlampFx(f, out, x, yOff, z);
};
/** TIM, front-facing. `talk` = quantized lip-sync amount (0 = mouth closed). */
const tim = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, side = false, yOff = 0) => {
  const talk = timTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TIM), phase: fq(f) / 66.7 + 2.22, talk };
  const so: SideOpts = { mode: "stand", talk };
  out.places.push(person(cam, { i, o: TIM_O, okey: "tim" }, x, yOff, z, { side, mirror: false }, fo, so));
  blob(out, x, yOff, z);
  headsetFx(f, out, x, yOff, z);
};
/** one crowd member (S8): fixed blink 0 + fixed phase so the 12-person
 *  texture pool stays stable across frames (no per-frame redraw churn). */
const crowdMember = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 3000 + k;
  out.places.push(person(cam, { i, o: townsfolk(k % 12), okey: `crowd${k % 12}` }, x, 0, z, { side: false, mirror: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0 }, {}, 0.95 + (k % 3) * 0.03));
  blob(out, x, 0, z, 0.95);
};

// ---------------- fx cards ----------------
/** headlamp on SIFFRE's forehead (ref carbide-lamp-helmet.jpg + portrait):
 *  small dark lamp + bright warm lens + glow halo. Sits at his forehead
 *  (head centre y 1.13 + 0.18 up, z +0.14 toward the camera). */
const headlampFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "headlamp", cw: 120, ch: 120,
    draw: (p) => {
      const g = p.g;
      g.save();
      // glow halo (soft, behind the lamp)
      const gr = g.createRadialGradient(60, 60, 4, 60, 60, 58);
      gr.addColorStop(0, "rgba(255,220,140,0.85)"); gr.addColorStop(0.5, "rgba(255,220,140,0.25)"); gr.addColorStop(1, "rgba(255,220,140,0)");
      g.fillStyle = gr; g.fillRect(0, 0, 120, 120);
      // lamp body + bright lens
      g.fillStyle = "#2a2a30"; g.fillRect(38, 42, 44, 34);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(38, 42, 44, 34);
      g.fillStyle = "#ffe9a8"; g.beginPath(); g.arc(60, 59, 12, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#c8a24a"; g.lineWidth = 3; g.beginPath(); g.arc(60, 59, 12, 0, Math.PI * 2); g.stroke();
      // strap across the forehead
      g.fillStyle = "#3a3a42"; g.fillRect(8, 46, 30, 10); g.fillRect(82, 46, 30, 10);
      g.restore();
    },
    x, y: yOff + 1.31, z: z + 0.15, w: 0.22, h: 0.22, soft: true,
  });
};
/** Tim's telephone headset: band + ear cup + mic boom to his mouth. */
const headsetFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "headset", cw: 200, ch: 140,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.strokeStyle = "#241726"; g.lineWidth = 7; g.lineCap = "round";
      g.beginPath(); g.arc(100, 62, 52, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
      g.fillStyle = "#2a2a30"; g.beginPath(); g.arc(52, 78, 16, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(52, 78, 16, 0, Math.PI * 2); g.stroke();
      // mic boom to the mouth
      g.strokeStyle = "#2a2a30"; g.lineWidth = 6;
      g.beginPath(); g.moveTo(52, 90); g.lineTo(88, 118); g.stroke();
      g.fillStyle = "#c0353a"; g.beginPath(); g.arc(90, 120, 7, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    x, y: yOff + 1.13, z: z + 0.15, w: 0.5, h: 0.35, soft: false,
  });
};
/** the wristwatch SIFFRE throws (S1): round analog watch + leather strap.
 *  Held UP BESIDE HIS FACE f0-110 (watchAt = 0), flies right f110-140
 *  (watchAt), gone after. FIX stills-v1 6 Des: the old code parked the watch
 *  at (x+0.35, 1.55) from frame 0 — head height, 0.9 m from his hand — and
 *  it read as a floating wall clock in the hook still. It now sits at
 *  cheek height right beside his face (x+0.30, 1.30, z+0.2 — close to his
 *  face plane, not 0.5 m in front of him: at z+0.5 it was 1.7 m from the
 *  S1 lens and sat on the frame's right edge, half cut, stills-v2), then
 *  arcs up-right off-frame. The SAME watch lies on the ground in S9
 *  (watchGroundFx). */
const watchFx = (f: number, out: Stage, x: number, z: number) => {
  const w = watchAt(f);
  if (w >= 1) return;
  const flyX = x + 0.30 + w * 2.4, flyY = 1.30 + w * 1.0 + Math.sin(w * Math.PI) * 0.4, spin = w * Math.PI * 3;
  out.fx.push({
    key: `watch|${Math.round(w * 12)}`, cw: 160, ch: 160,
    draw: (p) => drawWatch(p),
    x: flyX, y: flyY, z: z + 0.2, w: 0.24, h: 0.24, rot: spin, soft: false,
  });
};
const drawWatch = (p: Pen) => {
  const g = p.g;
  g.save();
  // leather strap
  g.fillStyle = "#5a3a1a"; g.fillRect(62, 2, 36, 44); g.fillRect(62, 114, 36, 44);
  g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(62, 2, 36, 44); g.strokeRect(62, 114, 36, 44);
  // round case + white dial + hands at 10:10
  g.fillStyle = "#c8a24a"; g.beginPath(); g.arc(80, 80, 40, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#fdf8ec"; g.beginPath(); g.arc(80, 80, 33, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(80, 80, 33, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    p.dot(80 + Math.cos(a) * 26, 80 + Math.sin(a) * 26, 2.5, "#1a1a22");
  }
  g.strokeStyle = "#1a1a22"; g.lineWidth = 4; g.lineCap = "round";
  g.beginPath(); g.moveTo(80, 80); g.lineTo(80 - 12, 80 - 14); g.stroke();
  g.beginPath(); g.moveTo(80, 80); g.lineTo(80 + 14, 80 - 12); g.stroke();
  g.restore();
};
/** the same watch lying on a rock (S9 callback, foreground). On a rock
 *  (y 0.45) beside SIFFRE — flat on the ground it falls below the frame
 *  with a level camera (brute-force lesson). The rock is built in
 *  buildRandom.ts at (-0.8, 4.9). */
const watchGroundFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "watch|ground", cw: 160, ch: 160,
    draw: (p) => drawWatch(p),
    x: -0.8, y: 0.45, z: 4.9, w: 0.3, h: 0.3, flat: true, rot: 0.5, soft: false,
  });
};
/** breath fog (S1 + S3, cold cave): a soft white puff in front of SIFFRE's
 *  mouth, fading in/out with his breathing (0.45 Hz). */
const breathFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  const ph = (f / 30) * 0.45 * Math.PI * 2;
  const a = 0.25 + 0.2 * Math.sin(ph);
  if (a <= 0.05) return;
  out.fx.push({
    key: `breath|${Math.round(a * 8)}`, cw: 120, ch: 100,
    draw: (p) => {
      const g = p.g;
      g.save(); g.globalAlpha = a;
      const gr = g.createRadialGradient(60, 50, 4, 60, 50, 52);
      gr.addColorStop(0, "rgba(220,238,251,0.9)"); gr.addColorStop(1, "rgba(220,238,251,0)");
      g.fillStyle = gr; g.fillRect(0, 0, 120, 100);
      g.restore();
    },
    x: x + 0.1, y: yOff + 1.05, z: z + 0.35, w: 0.28, h: 0.23, soft: true,
  });
};
/** stopwatch on the table (S4 foreground, ref stopwatch-westclox-1960s.jpg):
 *  round analog stopwatch, 3 buttons on top, hand sweeping. The hand moves
 *  with the count (countAt): 5 min = 5/12 of a turn, felt like 2. */
const stopwatchFx = (f: number, out: Stage) => {
  const c = countAt(f);
  out.fx.push({
    key: `stopwatch|${c}`, cw: 220, ch: 260,
    draw: (p) => {
      const g = p.g;
      g.save();
      // 3 buttons on top
      g.fillStyle = "#8a8a92";
      g.fillRect(88, 2, 14, 18); g.fillRect(118, 2, 14, 18); g.fillRect(103, 0, 14, 16);
      // round case + white dial
      g.fillStyle = "#c8ccd2"; g.beginPath(); g.arc(110, 140, 96, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#fdf8ec"; g.beginPath(); g.arc(110, 140, 86, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.beginPath(); g.arc(110, 140, 86, 0, Math.PI * 2); g.stroke();
      // minute ticks + numbers 5/10/15... (felt 2 min vs real 5)
      g.fillStyle = "#1a1a22"; g.font = "bold 26px sans-serif"; g.textAlign = "center";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        p.dot(110 + Math.cos(a) * 70, 140 + Math.sin(a) * 70, 3, "#1a1a22");
      }
      g.fillText("5", 110, 84); g.fillText("15", 168, 140); g.fillText("30", 110, 208); g.fillText("45", 52, 140);
      // the hand: real time 5 min (5/60 of the dial) — already past "2"
      const ha = -Math.PI / 2 + (c / 5) * (5 / 60) * Math.PI * 2;
      g.strokeStyle = "#c0353a"; g.lineWidth = 6; g.lineCap = "round";
      g.beginPath(); g.moveTo(110, 140); g.lineTo(110 + Math.cos(ha) * 62, 140 + Math.sin(ha) * 62); g.stroke();
      g.fillStyle = "#c0353a"; g.beginPath(); g.arc(110, 140, 8, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    x: 0.55, y: 0.82, z: 1.6, w: 0.34, h: 0.4, flat: true, rot: 0.1, tilt: 0.35, soft: false,
  });
};
/** field phone handset at SIFFRE's ear (S5): the EE-8 handset, held up.
 *  The phone box itself is 3D on the table (buildRandom.ts). */
const handsetFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  const shake = ringAt(f) ? Math.sin(f * 1.2) * 0.02 : 0;
  out.fx.push({
    key: `handset|${ringAt(f) ? Math.floor(f / 2) % 2 : 0}`, cw: 120, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // handset: two ear/mouth cups + handle
      g.fillStyle = "#5a4226";
      g.beginPath(); g.ellipse(60, 40, 26, 20, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(60, 160, 26, 20, 0, 0, Math.PI * 2); g.fill();
      g.fillRect(42, 50, 36, 100);
      g.strokeStyle = "#241726"; g.lineWidth = 3;
      g.beginPath(); g.ellipse(60, 40, 26, 20, 0, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.ellipse(60, 160, 26, 20, 0, 0, Math.PI * 2); g.stroke();
      g.strokeRect(42, 50, 36, 100);
      // coiled cord dropping from the mouth cup
      g.strokeStyle = "#3a2a1a"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(60, 180);
      for (let i = 0; i < 4; i++) g.arc(60 + (i % 2 ? 8 : -8), 190 + i * 6, 6, 0, Math.PI);
      g.stroke();
      g.restore();
    },
    x: x + 0.22 + shake, y: yOff + 1.0, z: z + 0.18, w: 0.2, h: 0.33, soft: false,
  });
};
/** the calendar (S6, ref calendar-september-1962.jpg): wall calendar page,
 *  "AUGUST 20" crossed out in red (crossAt), "SEPTEMBER 14" circled red
 *  (circleCalAt). Dates are the story's numbers — intentional, not OCR. */
const calendarFx = (f: number, out: Stage) => {
  const cross = crossAt(f), circ = circleCalAt(f);
  out.fx.push({
    key: `calendar|${Math.round(cross * 6)}|${Math.round(circ * 6)}`, cw: 500, ch: 360,
    draw: (p) => {
      const g = p.g;
      g.save();
      // page + header
      g.fillStyle = "#f4efe2"; g.fillRect(6, 6, 488, 348);
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(6, 6, 488, 348);
      g.fillStyle = "#1a2a44"; g.font = "bold 52px sans-serif"; g.textAlign = "center";
      g.fillText("1962", 250, 64);
      // "AUGUST 20" — the date he THOUGHT it was
      g.fillStyle = "#3a3a44"; g.font = "bold 56px sans-serif";
      g.fillText("AUGUST 20", 250, 150);
      if (cross > 0.03) {
        g.save(); g.globalAlpha = cross;
        g.strokeStyle = "#d21f26"; g.lineWidth = 10; g.lineCap = "round";
        g.beginPath(); g.moveTo(70, 118); g.lineTo(430, 158); g.stroke();
        g.beginPath(); g.moveTo(430, 118); g.lineTo(70, 158); g.stroke();
        g.restore();
      }
      // "SEPTEMBER 14" — the date it REALLY was
      g.fillStyle = "#1a2a44"; g.font = "bold 56px sans-serif";
      g.fillText("SEPTEMBER 14", 250, 250);
      if (circ > 0.03) {
        g.save(); g.globalAlpha = circ;
        g.strokeStyle = "#d21f26"; g.lineWidth = 10; g.lineCap = "round";
        g.beginPath(); g.ellipse(250, 232, 190, 44, 0, 0.3, Math.PI * 2 + 0.2); g.stroke();
        g.restore();
      }
      // day grid hints (small squares, no readable text)
      g.fillStyle = "#c8c0a8";
      for (let row = 0; row < 2; row++) for (let col = 0; col < 7; col++) {
        g.fillRect(40 + col * 60, 290 + row * 26, 48, 18);
      }
      g.restore();
    },
    x: 0, y: 2.05, z: -7.85, w: 1.7, h: 1.22, soft: false,
  });
};
/** the 48-hour dial (S7, top-down): big round dial, "24" and "48" marks,
 *  needle spinning 2 full turns (dialAt). Numbers are the story — intentional. */
const dialFx = (f: number, out: Stage) => {
  const turns = dialAt(f);
  out.fx.push({
    key: `dial|${Math.round(turns * 12)}`, cw: 400, ch: 400,
    draw: (p) => {
      const g = p.g;
      g.save();
      // dial face + rim
      g.fillStyle = "#fdf8ec"; g.beginPath(); g.arc(200, 200, 188, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 6; g.beginPath(); g.arc(200, 200, 188, 0, Math.PI * 2); g.stroke();
      // hour ticks (24 marks) + the 24h / 48h labels
      g.fillStyle = "#1a1a22"; g.font = "bold 44px sans-serif"; g.textAlign = "center";
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
        const r0 = i % 6 === 0 ? 150 : 168;
        g.strokeStyle = "#1a1a22"; g.lineWidth = i % 6 === 0 ? 6 : 3;
        g.beginPath();
        g.moveTo(200 + Math.cos(a) * r0, 200 + Math.sin(a) * r0);
        g.lineTo(200 + Math.cos(a) * 178, 200 + Math.sin(a) * 178);
        g.stroke();
      }
      g.fillText("24", 200, 120);
      g.fillStyle = "#c0353a"; g.fillText("48", 200, 300);
      // the needle: spins 2 full turns over the shot
      const na = -Math.PI / 2 + turns * Math.PI * 2;
      g.strokeStyle = "#c0353a"; g.lineWidth = 10; g.lineCap = "round";
      g.beginPath(); g.moveTo(200, 200); g.lineTo(200 + Math.cos(na) * 140, 200 + Math.sin(na) * 140); g.stroke();
      g.fillStyle = "#241726"; g.beginPath(); g.arc(200, 200, 16, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    x: 20, y: 0.35, z: -2.0, w: 2.6, h: 2.6, flat: true, rot: 0, soft: false,
  });
};
/** SIFFRE asleep in Texas (S7b): lying figure under a blanket, eyes closed,
 *  electrodes on his head + cable to the rig (ref electrodes photo). Drawn
 *  as a STANDING side-profile card on the sleeping mat — a lying Actor
 *  billboard would stand upright, and a FLAT card is an invisible sliver
 *  from this shot's low camera (stills-v1 6 Des: the sleeper was a sliver
 *  on the mat's edge). The card faces the camera (world.ts billboards
 *  standing Fx cards), its bottom edge touches the mat, and the drawing
 *  shows him lying — so it reads as a sleeper seen from the side. */
const sleepingFx = (f: number, out: Stage) => {
  void f;
  const breathe = 0.5 + 0.5 * Math.sin((f / 30) * 0.45 * Math.PI * 2);
  out.fx.push({
    key: `sleep|${Math.round(breathe * 4)}`, cw: 500, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // pillow
      g.fillStyle = "#f4efe2"; g.fillRect(20, 70, 90, 60);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(20, 70, 90, 60);
      // head (round, eyes closed = two dashes) + hair + moustache hint
      g.fillStyle = "#f5c9a0"; g.beginPath(); g.arc(88, 100, 34, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(88, 100, 34, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "#2a1a10"; g.beginPath(); g.arc(88, 74, 34, Math.PI, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(66, 100); g.lineTo(80, 100); g.stroke();
      g.beginPath(); g.moveTo(96, 100); g.lineTo(110, 100); g.stroke();
      // electrodes: 3 dots on the head + cable snaking to the rig (right)
      g.fillStyle = "#c8ccd2";
      for (const [ex, ey] of [[70, 72], [88, 62], [106, 72]] as const) {
        g.beginPath(); g.arc(ex, ey, 7, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 2; g.beginPath(); g.arc(ex, ey, 7, 0, Math.PI * 2); g.stroke();
      }
      g.strokeStyle = "#3a3a42"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(106, 72); g.bezierCurveTo(160, 40, 260, 60, 420, 90); g.stroke();
      g.beginPath(); g.moveTo(88, 62); g.bezierCurveTo(150, 30, 280, 44, 420, 90); g.stroke();
      // blanket over the body (breathing: rises 0-6 px with `breathe`)
      const lift = breathe * 6;
      g.fillStyle = "#2a6a8a";
      g.beginPath();
      g.moveTo(120, 130 - lift); g.lineTo(470, 130 - lift); g.lineTo(470, 178); g.lineTo(120, 178);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      // blanket folds
      g.strokeStyle = "#1a4a62"; g.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        g.beginPath(); g.moveTo(170 + i * 70, 132 - lift); g.lineTo(170 + i * 70, 176); g.stroke();
      }
      g.restore();
    },
    x: 20, y: 0.6, z: -2.0, w: 2.2, h: 0.88, flat: false, rot: 0, soft: false,
  });
};
/** dark goggles (S8, ref siffre-goggles-closeup.jpg): BIG black lenses +
 *  white frame, over SIFFRE's eyes — the 1962 emergence look. */
const goggleFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "goggles", cw: 220, ch: 110,
    draw: (p) => {
      const g = p.g;
      g.save();
      // white frame
      g.fillStyle = "#f4f1ea";
      g.beginPath(); g.ellipse(62, 55, 48, 42, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(158, 55, 48, 42, 0, 0, Math.PI * 2); g.fill();
      g.fillRect(100, 40, 20, 30);
      g.strokeStyle = "#241726"; g.lineWidth = 4;
      g.beginPath(); g.ellipse(62, 55, 48, 42, 0, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.ellipse(158, 55, 48, 42, 0, 0, Math.PI * 2); g.stroke();
      // black lenses + glint
      g.fillStyle = "#0e0e14";
      g.beginPath(); g.ellipse(62, 55, 38, 33, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(158, 55, 38, 33, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 5; g.lineCap = "round";
      g.beginPath(); g.moveTo(40, 38); g.lineTo(58, 52); g.stroke();
      g.beginPath(); g.moveTo(136, 38); g.lineTo(154, 52); g.stroke();
      // strap
      g.fillStyle = "#2a2a30"; g.fillRect(6, 48, 14, 14); g.fillRect(200, 48, 14, 14);
      g.restore();
    },
    x, y: yOff + 1.13, z: z + 0.16, w: 0.52, h: 0.26, soft: false,
  });
};
/** green heartbeat (S9): the biological clock — a glowing green heart +
 *  pulse rings, beating at 1 Hz (heartAt). Green = the story's "living clock". */
const heartFx = (f: number, out: Stage, x: number, z: number) => {
  const h = heartAt(f);
  const sc = 1 + 0.18 * h;
  out.fx.push({
    key: `heart|${Math.round(h * 6)}`, cw: 220, ch: 220,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.globalAlpha = 0.35 + 0.65 * h;
      // pulse rings
      g.strokeStyle = "#39d353"; g.lineWidth = 5;
      for (let i = 0; i < 2; i++) {
        g.globalAlpha = (0.35 + 0.65 * h) * (0.7 - i * 0.3);
        g.beginPath(); g.arc(110, 110, 52 + i * 26 + h * 14, 0, Math.PI * 2); g.stroke();
      }
      g.globalAlpha = 0.35 + 0.65 * h;
      // the heart (two lobes + point)
      g.fillStyle = "#2fbf4a";
      g.beginPath();
      g.moveTo(110, 168);
      g.bezierCurveTo(52, 128, 48, 84, 78, 66);
      g.bezierCurveTo(96, 56, 110, 70, 110, 82);
      g.bezierCurveTo(110, 70, 124, 56, 142, 66);
      g.bezierCurveTo(172, 84, 168, 128, 110, 168);
      g.closePath(); g.fill();
      g.strokeStyle = "#1a7a2e"; g.lineWidth = 4; g.stroke();
      // ECG line through the heart
      g.strokeStyle = "#e8ffe8"; g.lineWidth = 5; g.lineCap = "round"; g.lineJoin = "round";
      g.beginPath();
      g.moveTo(58, 116); g.lineTo(88, 116); g.lineTo(100, 92); g.lineTo(118, 138); g.lineTo(130, 116); g.lineTo(162, 116);
      g.stroke();
      g.restore();
    },
    x, y: 1.6, z, w: 0.42 * sc, h: 0.42 * sc, soft: true,
  });
};
/** journalist props (S8): a press camera (front row) / microphone / notepad,
 *  held up by the crowd member at (x, z). Small camera-facing cards at
 *  chest/hand height so the crowd reads as WORKING press, not standing dolls. */
const pressPropFx = (f: number, out: Stage, k: number, x: number, z: number) => {
  void f;
  const kind = crowdCard(k);
  if (kind === "CAM") {
    out.fx.push({
      key: `press|cam|${k % 2}`, cw: 160, ch: 120,
      draw: (p) => {
        const g = p.g;
        g.save();
        g.fillStyle = "#1a1a22"; g.fillRect(20, 30, 120, 70);
        g.strokeStyle = "#c8a24a"; g.lineWidth = 3; g.strokeRect(20, 30, 120, 70);
        g.fillStyle = "#3a5a7a"; g.beginPath(); g.arc(80, 65, 22, 0, Math.PI * 2); g.fill();
        g.fillStyle = "#9fd4ff"; g.beginPath(); g.arc(80, 65, 12, 0, Math.PI * 2); g.fill();
        g.fillStyle = "#e8e8e8"; g.fillRect(30, 12, 40, 16);
        g.restore();
      },
      x: x + 0.15, y: 1.15, z: z + 0.2, w: 0.42, h: 0.32, soft: false,
    });
  } else if (kind === "MIC") {
    out.fx.push({
      key: `press|mic|${k % 2}`, cw: 100, ch: 200,
      draw: (p) => {
        const g = p.g;
        g.save();
        g.fillStyle = "#2a2a30"; g.beginPath(); g.arc(50, 45, 26, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#8a8a92"; g.lineWidth = 3;
        for (let i = -1; i <= 1; i++) {
          g.beginPath(); g.moveTo(50 + i * 12, 22); g.lineTo(50 + i * 12, 68); g.stroke();
        }
        g.fillStyle = "#5a4226"; g.fillRect(42, 68, 16, 110);
        g.restore();
      },
      x: x + 0.18, y: 1.0, z: z + 0.2, w: 0.2, h: 0.4, soft: false,
    });
  } else {
    out.fx.push({
      key: `press|pad|${k % 2}`, cw: 140, ch: 180,
      draw: (p) => {
        const g = p.g;
        g.save();
        g.fillStyle = "#fdf8ec"; g.fillRect(14, 10, 112, 160);
        g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(14, 10, 112, 160);
        g.strokeStyle = "#8a8578"; g.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
          g.beginPath(); g.moveTo(28, 40 + i * 20); g.lineTo(112, 40 + i * 20); g.stroke();
        }
        g.restore();
      },
      x: x - 0.1, y: 0.95, z: z + 0.2, w: 0.3, h: 0.38, soft: false,
    });
  }
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void mix; void D0; void SHOTS; void viewOf; void easeOutBack;
  void IN_W; void CLOCK_END; void NO_W; void ITSELF; void NAME_W; void CLIMBED;
  void FIELD_PHONE; void DATE_W; void EVERY_W; void COUNT_W; void TWO_MIN;
  void ONE_W; void FIVE_COUNT; void TOOK_W; void PHONE_RANG; void MICHEL_TIM;
  void TEST_OVER; void THATS_W; void AUG20_W; void LOST_W; void HALF_W;
  void TEN_W; void TEXAS_W; void ROCKS_W; void LIVES_W; void SUBSCRIBE; void DAY_LAST;
  void CAMP; void TABLE_POS; void CHAIR_POS; void TENT_POS; void CALENDAR_POS;
  void SURFACE; void TEXAS; void MOUTH;
  void lampAt; void ringAt;
  const sf = siffreAt(f), tm = timAt(f);
  const siffreHere = siffreVisible(f), timHere = timVisible(f);
  switch (id) {
    case 1: { // HOOK: LOW CU — SIFFRE BIG throws his watch; dialog "No clock…"
      if (siffreHere) siffre(cam, t, f, out, f < NO_W ? "stern" : "grin", sf.x, sf.z, 2900, false, sf.y);
      watchFx(f, out, sf.x, sf.z);
      breathFx(f, out, sf.x, sf.y, sf.z);
      break;
    }
    case 2: { // CRANE DOWN: SIFFRE slides down the rope, headlamp sweeping ice
      if (siffreHere) siffre(cam, t, f, out, "neutral", sf.x, sf.z, 2900, true, sf.y, false, null, true);
      break;
    }
    case 3: { // WIDE/MEDIUM camp: SIFFRE SITS IN THE CHAIR writing the log
      if (siffreHere) siffre(cam, t, f, out, "neutral", sf.x, sf.z, 2900, false, sf.y, false, "notebook");
      breathFx(f, out, sf.x, sf.y, sf.z);
      break;
    }
    case 4: { // CLOSE-UP 3/4: SIFFRE counts on his fingers (lip-sync) + stopwatch
      if (siffreHere) siffre(cam, t, f, out, f < ONE_W ? "neutral" : f < FIVE_COUNT ? "grin" : "nervous", sf.x, sf.z, 2900, false, sf.y);
      stopwatchFx(f, out);
      break;
    }
    case 5: { // OTS phone: SIFFRE answers (shock) -> hard cut to TIM (dialog)
      if (f < MICHEL_TIM) {
        if (siffreHere) siffre(cam, t, f, out, f < PHONE_RANG ? "neutral" : "shock", sf.x, sf.z, 2900, false, sf.y);
        handsetFx(f, out, sf.x, sf.y, sf.z);
      } else {
        if (timHere) tim(cam, t, f, out, "neutral", tm.x, tm.z, 2950, false, tm.y);
        handsetFx(f, out, tm.x, tm.y, tm.z);
      }
      break;
    }
    case 6: { // MACRO calendar -> CU shocked face (calendar stays on the
      // wall behind him in the CU — the old code dropped the Fx card at
      // f1380 and the shock still showed a blank grey board, stills-v1)
      if (f < 1380) {
        calendarFx(f, out);
      } else {
        calendarFx(f, out);
        if (siffreHere) siffre(cam, t, f, out, "shock", sf.x, sf.z, 2900, false, sf.y);
      }
      break;
    }
    case 7: { // TOP-DOWN 48h dial -> SIFFRE asleep with electrodes
      if (f < 1561) {
        dialFx(f, out);
      } else {
        sleepingFx(f, out);
      }
      break;
    }
    case 8: { // LOW WIDE exit: SIFFRE walks out, goggles on, crowd of 12
      if (siffreHere) siffre(cam, t, f, out, f < 1740 ? "relief" : "smile", sf.x, sf.z, 2900, true, sf.y, true);
      goggleFx(f, out, sf.x, sf.y, sf.z);
      const exprs: Expr[] = ["neutral", "smile", "grin", "neutral", "smile"];
      for (let k = 0; k < CROWD_N; k++) {
        const [x, z] = crowdAt_pos(k);
        crowdMember(cam, f, out, k, x, z, exprs[k % 5]);
        pressPropFx(f, out, k, x, z);
      }
      break;
    }
    case 9: { // CALLBACK push-in: calm face + green heartbeat + watch on ground
      if (siffreHere) siffre(cam, t, f, out, "smile", sf.x, sf.z, 2900, false, sf.y);
      // heartbeat at x -0.65 (WEST of him — was +0.65 east, where the
      // descent rope (0, 6) hangs right next to the S9 camera and crossed
      // the heart, stills-v2). West side is clear of the rope.
      heartFx(f, out, sf.x - 0.65, sf.z + 0.15);
      watchGroundFx(f, out);
      break;
    }
    case 10: { // FINALE golden: SIFFRE faces the camera, smiles + CTA VOICE (no UI)
      if (siffreHere) siffre(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", sf.x, sf.z, 2900, false, sf.y);
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
