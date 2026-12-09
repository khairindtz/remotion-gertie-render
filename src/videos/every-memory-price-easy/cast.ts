// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 105.
// RAKA (teen in a navy suit + burgundy tie, quiff hair — the story's lead
// demonstrator, voice Absorbed Paintbox) + TOMMY (the channel's main host:
// khaki fedora + olive field jacket + rust scarf, voice Weary Suitcase) +
// 12 LOS ANGELES PEDESTRIANS (whole people, walking the sidewalks in S15).
// RAKA + TOMMY are drawn from their own self-contained files
// (toon-raka.ts / toon-tommy.ts, imported as namespaces — both files export
// the SAME names, so they must never be merged into one file).
// Fx cards: the held GIANT CALENDAR (S1/S3/S4, with the gold date glow baked
// in via drawCalendarFace), the PEN (S9, pointing at the crossed-out line),
// the UC IRVINE ENVELOPE + letter (S10, held up), the SENT stamp (S7, over
// the CRT email), the FINGERTIP (S12, pressing the phone's dead delete
// button), the gold glint (S1). Cards live on the NOINK layer so the world
// ink pass never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): RAKA + TOMMY speak with their own
// voices (Absorbed Paintbox / Weary Suitcase); lip-sync 4.2 Hz via talkAt()
// — the mouth is OPEN only while the speaker talks, CLOSED otherwise (talk
// opt). The listener's mouth is always closed.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): every character draw is
// wrapped in apply298 v2 (toon-tommy.ts / toon-raka.ts / toon.ts) and the
// pool key carries `|298`. Seed 7 for Tommy + Raka (approved-still faces).
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (grin/smile/stern/sly/shock).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan (Raka holds the calendar / points with the pen /
// holds the letter up; the finger presses the phone button). Raka SITS on
// the sofa in S2 (mode "sit", seat y=0.45) and WALKS in S15 (bodySide
// "march", stride matched to the 1.2 m/s ground speed — translate + walk
// cycle, NOT a treadmill). No text on screen anywhere except DIEGETIC prop
// content (the calendar's own dates, the CRT email, the book, the UC Irvine
// letter, the phone screen — the story objects).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, townsfolk, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts,
} from "./toon";
import * as Tommy from "./toon-tommy";
import * as Raka from "./toon-raka";
import {
  FPS, clamp01, smooth,
  HOOK_END, LOS_W, RAKA_W, FOURTEEN_W, TOMMY_W, AGO_W, BUT_W, COUNT_W, ORDER_W,
  IN_W, HERE_W, IT_W, SO_W, CHEATING_W, LUCKILY_W, SO2_W, SHE2_W, ONLY_W, SUBSCRIBE,
  rakaAt, tommyAt,
  rakaVisible, tommyVisible,
  pedestrianAt, pedestrianPhase, CROWD_N,
  talkAt, rakaTalking, tommyTalking,
  calendarGlowAt, envelopeAt, emailAt,
  lightAt, drawCalendarFace,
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

// ---------------- person() — three kits, one placement logic ----------------
// The three toon files share the same Pen API (structurally identical), but
// each exports its own Pen/Outfit/FrontOpts types. The pool hands us the
// template Pen; the Tommy/Raka draw calls cast it to their own Pen type
// (safe: same methods, same canvas). Seed 7 for Tommy + Raka (approved faces).
type View = { side: boolean; mirror: boolean; back?: boolean };
const place = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, scale: number, mirror: boolean, sy: number, roll: number, w: number, h: number, k: number): Place & { tierKey: string } => ({
  key, x, y, z, scale, mirror, tierKey: `${w}`, sy, ...(roll ? { roll } : {}), draw, size: [w, h, k],
});
type Who = { i: number; o: Outfit; okey: string };
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: View, fo: FrontOpts, so: SideOpts, bo?: BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = ((who.i * 5 + 3) % 7) + 1;
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const b2: BackOpts = { ...(bo ?? {}), light, seed };
  // 2.98D REMAKE: the pool key carries `|298` (never the old 2.8D key).
  const key = (view.back ? `B|${who.okey}|${fkey(b2)}` : view.side ? `S|${who.okey}|${fkey(s2)}` : `F|${who.okey}|${fkey(f2)}`) + "|298";
  const ph = view.back ? (bo?.phase ?? 0) : view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.back ? bo?.mode : view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  return place(key, (p) => { if (view.back) bodyBack(p, who.o, b2); else if (view.side) bodySide(p, who.o, s2); else bodyFront(p, who.o, f2); apply298(p); },
    x, y, z, scale, mirror, sy, roll, w, h, k);
};
/** TOMMY — fedora khaki + olive field jacket + rust scarf (TOMMY_MAIN, seed 7). */
const personTommy = (cam: CamInfo, x: number, y: number, z: number, view: View, fo: Tommy.FrontOpts, so: Tommy.SideOpts, bo?: Tommy.BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror);
  const f2: Tommy.FrontOpts = { ...fo, light, seed: 7 }, s2: Tommy.SideOpts = { ...so, light, seed: 7 };
  const b2: Tommy.BackOpts = { ...(bo ?? {}), light, seed: 7 };
  const key = (view.back ? `B|tommy|${fkey(b2)}` : view.side ? `S|tommy|${fkey(s2)}` : `F|tommy|${fkey(f2)}`) + "|298";
  const ph = view.back ? (bo?.phase ?? 0) : view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.back ? bo?.mode : view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  const o = Tommy.TOMMY_MAIN;
  return place(key, (p) => {
    const tp = p as unknown as Tommy.Pen;
    if (view.back) Tommy.bodyBack(tp, o, b2); else if (view.side) Tommy.bodySide(tp, o, s2); else Tommy.bodyFront(tp, o, f2);
    Tommy.apply298(tp);
  }, x, y, z, scale, mirror, sy, roll, w, h, k);
};
/** RAKA — navy suit + burgundy tie + quiff (RAKA, seed 7). */
const personRaka = (cam: CamInfo, x: number, y: number, z: number, view: View, fo: Raka.FrontOpts, so: Raka.SideOpts, bo?: Raka.BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror);
  const f2: Raka.FrontOpts = { ...fo, light, seed: 7 }, s2: Raka.SideOpts = { ...so, light, seed: 7 };
  const b2: Raka.BackOpts = { ...(bo ?? {}), light, seed: 7 };
  const key = (view.back ? `B|raka|${fkey(b2)}` : view.side ? `S|raka|${fkey(s2)}` : `F|raka|${fkey(f2)}`) + "|298";
  const ph = view.back ? (bo?.phase ?? 0) : view.side ? (so.phase ?? 0) : (fo.phase ?? 0);
  const md = view.back ? bo?.mode : view.side ? so.mode : fo.mode;
  const sy = md === "march" ? 1 + 0.03 * Math.cos(4 * Math.PI * ph) : 1;
  const o = Raka.RAKA;
  return place(key, (p) => {
    const rp = p as unknown as Raka.Pen;
    if (view.back) Raka.bodyBack(rp, o, b2); else if (view.side) Raka.bodySide(rp, o, s2); else Raka.bodyFront(rp, o, f2);
    Raka.apply298(rp);
  }, x, y, z, scale, mirror, sy, roll, w, h, k);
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
// ---------------- outfits (crowd only — Tommy/Raka come from their own files) ----------------

const SWAPS_RAKA = [HOOK_END / FPS, LOS_W / FPS, RAKA_W / FPS, FOURTEEN_W / FPS, BUT_W / FPS, COUNT_W / FPS, ORDER_W / FPS, IN_W / FPS, HERE_W / FPS, IT_W / FPS, SHE2_W / FPS, ONLY_W / FPS, SUBSCRIBE / FPS];
const SWAPS_TOMMY = [RAKA_W / FPS, TOMMY_W / FPS, AGO_W / FPS, SO_W / FPS, CHEATING_W / FPS, LUCKILY_W / FPS, SO2_W / FPS, SUBSCRIBE / FPS];

/** RAKA, front-facing unless bo is given (back view for the listener in a
 *  reverse two-shot). `prop` = "write" (pointing at the calendar / book),
 *  "paper" (holding the calendar up, S1), "notebook" (diary in his lap, S2),
 *  "chest" never (that's Tommy). `talk` = quantized lip-sync amount
 *  (0 = mouth closed). `wave` = right arm raised (S11: presenting the brain).
 *  `mode` via opts: "sit" (S2 sofa) — the spread overrides the default. */
const raka = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, yOff = 0, opts: Partial<Raka.FrontOpts> = {}, bo?: Partial<Raka.BackOpts>) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const fo: Raka.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk, ...opts };
  const so: Raka.SideOpts = { mode: "stand", talk };
  const bOpts: Raka.BackOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk: 0, ...bo };
  out.places.push(personRaka(cam, x, yOff, z, { side: false, mirror: false, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** RAKA in profile (debate face-to-face: bodySide + mirror). `mirror` = faces
 *  screen-left (toward Tommy when Tommy stands screen-left of him). */
const rakaSide = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, mirror: boolean, i = 2900, yOff = 0) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const fo: Raka.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk };
  const so: Raka.SideOpts = { mode: "stand", talk, phase: fq(f) / 66.7 + 1.11 };
  out.places.push(personRaka(cam, x, yOff, z, { side: true, mirror }, fo, so));
  blob(out, x, yOff, z);
};
/** TOMMY, front-facing unless bo is given. `prop` = "write" (challenging,
 *  pointing back at the calendar), "chest" (demanding proof, S8). `talk` =
 *  quantized lip-sync amount. `wave` = right arm raised. */
const tommy = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, yOff = 0, opts: Partial<Tommy.FrontOpts> = {}, bo?: Partial<Tommy.BackOpts>) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const fo: Tommy.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk, ...opts };
  const so: Tommy.SideOpts = { mode: "stand", talk };
  const bOpts: Tommy.BackOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk: 0, ...bo };
  out.places.push(personTommy(cam, x, yOff, z, { side: false, mirror: false, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** TOMMY in profile (debate face-to-face). */
const tommySide = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, mirror: boolean, i = 2950, yOff = 0) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const fo: Tommy.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk };
  const so: Tommy.SideOpts = { mode: "stand", talk, phase: fq(f) / 66.7 + 2.22 };
  out.places.push(personTommy(cam, x, yOff, z, { side: true, mirror }, fo, so));
  blob(out, x, yOff, z);
};
/** RAKA WALKING (S15): profile march — the walk cycle is bodySide "march"
 *  (cycloid feet: the stance foot plants at zero ground speed), stride
 *  matched to the 1.2 m/s ground speed (0.75 m step = stride 0.94), phase
 *  advancing 1.6 steps/s, quantized to 2.5 f pose steps. He walks EAST
 *  (+x, screen-right from the north camera) — mirror=false. */
const rakaWalk = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, yOff = 0) => {
  const phase = (fq(f - 1859) / FPS) * 1.6;
  const fo: Raka.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk: 0 };
  const so: Raka.SideOpts = { mode: "march", talk: 0, phase, stride: 0.94 };
  out.places.push(personRaka(cam, x, yOff, z, { side: true, mirror: false }, fo, so));
  blob(out, x, yOff, z);
};
/** TOMMY WALKING (S15): same march, half a step out of phase with Raka. */
const tommyWalk = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, yOff = 0) => {
  const phase = (fq(f - 1859) / FPS) * 1.6 + 0.5;
  const fo: Tommy.FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk: 0 };
  const so: Tommy.SideOpts = { mode: "march", talk: 0, phase, stride: 0.94 };
  out.places.push(personTommy(cam, x, yOff, z, { side: true, mirror: false }, fo, so));
  blob(out, x, yOff, z);
};
/** one pedestrian WALKING (S15): profile march, 0.5 m/s, 0.65 m step
 *  (stride 0.81), 0.77 steps/s. Before S15 they stand still (crowdMember). */
const crowdWalk = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, mirror: boolean) => {
  const i = 3000 + k;
  const phase = (fq(f - 1859) / FPS) * 0.77 + k * 0.37;
  out.places.push(person(cam, { i, o: townsfolk(k % 12), okey: `crowd${k % 12}` }, x, 0, z, { side: true, mirror, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0 },
    { mode: "march", talk: 0, phase, stride: 0.81 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, 0.95 + (k % 3) * 0.03));
  blob(out, x, 0, z, 0.95);
};
const crowdMember = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, side: boolean, mirror: boolean, mode: "stand" | "stroll" = "stand", phase = 0, yOff = 0) => {
  const i = 3000 + k;
  out.places.push(person(cam, { i, o: townsfolk(k % 12), okey: `crowd${k % 12}` }, x, yOff, z, { side, mirror, back: false },
    { mode, expr, blink: 0, phase: mode === "stroll" ? phase : 1.11 + (k % 7) * 0.37, talk: 0 }, { mode: "stand", talk: 0, phase },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, 0.95 + (k % 3) * 0.03));
  if (yOff === 0) blob(out, x, 0, z, 0.95);
};

// ---------------- fx cards ----------------
/** the GIANT CALENDAR held up (S1/S3/S4): the full calendar face
 *  (drawCalendarFace, shared with the 3D texture, so the date is always
 *  identical), with the gold date glow baked in. Landscape card 1.1 x 0.83 m. */
const calendarHeldFx = (f: number, out: Stage, x: number, y: number, z: number, w = 1.1) => {
  const glow = calendarGlowAt(f);
  const gq: [number, number, number] = [Math.round(glow[0] * 4) / 4, Math.round(glow[1] * 4) / 4, Math.round(glow[2] * 4) / 4];
  out.fx.push({
    key: `calendarheld|${gq.join(",")}`, cw: 1024, ch: 768,
    draw: (p) => { drawCalendarFace(p.g, 1024, 768, gq); },
    x, y, z, w, h: w * (768 / 1024), soft: false,
  });
};
/** the PEN (S9): a dark-blue pen with a gold tip, held at Raka's pointing
 *  hand over the open book — the crossed-out line is just below it. */
const penFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  void f;
  out.fx.push({
    key: "pen", cw: 60, ch: 220,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.translate(30, 110); g.rotate(0.5);
      const gr = g.createLinearGradient(-9, 0, 9, 0);
      gr.addColorStop(0, "#1a2a5a"); gr.addColorStop(0.5, "#3a5a9a"); gr.addColorStop(1, "#1a2a5a");
      g.fillStyle = gr;
      g.beginPath();
      if (typeof g.roundRect === "function") g.roundRect(-9, -95, 18, 170, 9); else g.rect(-9, -95, 18, 170);
      g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      // gold tip + nib
      g.fillStyle = "#d9a441";
      g.beginPath(); g.moveTo(-9, 75); g.lineTo(9, 75); g.lineTo(0, 100); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 2; g.stroke();
      g.restore();
    },
    x, y, z, w: 0.05, h: 0.18, soft: false,
  });
};
/** the UC IRVINE ENVELOPE + reply letter (S10): the letter peeks out of
 *  the white envelope (red stripe), "UC IRVINE" header on top. Raka lifts
 *  it by envelopeAt (f1260-1300). */
const envelopeHeldFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  const u = envelopeAt(f);
  out.fx.push({
    key: `envelope|${Math.round(u * 10)}`, cw: 240, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save();
      // letter peeking out (top)
      g.fillStyle = "#fbfaf5"; g.fillRect(28, 8, 184, 110);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(28, 8, 184, 110);
      g.fillStyle = "#1a2a5a"; g.font = "900 17px Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("UC IRVINE", 120, 30);
      g.fillStyle = "#c8352a"; g.fillRect(40, 44, 160, 3);
      g.strokeStyle = "rgba(90,100,120,0.6)"; g.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        g.beginPath(); g.moveTo(44, 66 + i * 14); g.lineTo(196, 66 + i * 14); g.stroke();
      }
      // envelope (front)
      g.fillStyle = "#f4f1e8"; g.fillRect(10, 92, 220, 196);
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(10, 92, 220, 196);
      g.strokeStyle = "#8a8a92"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(10, 92); g.lineTo(120, 190); g.lineTo(230, 92); g.stroke();
      g.fillStyle = "#c8352a"; g.fillRect(10, 252, 220, 14);
      g.restore();
    },
    x, y: y + 0.12 * u, z, w: 0.34, h: 0.42, rot: -0.06 + u * 0.1, soft: false,
  });
};
/** the SENT stamp (S7): a red "SENT" stamp over the CRT email window —
 *  fades in as emailAt ramps f950-980 (Raka pressed send). */
const sentStampFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  const u = emailAt(f);
  if (u <= 0) return;
  out.fx.push({
    key: `sent|${Math.round(u * 4)}`, cw: 200, ch: 90,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.globalAlpha = u;
      g.strokeStyle = "#c8352a"; g.lineWidth = 6;
      g.strokeRect(8, 8, 184, 74);
      g.fillStyle = "#c8352a"; g.font = "900 44px Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("SENT", 100, 48);
      g.restore();
    },
    x, y, z, w: 0.3, h: 0.14, rot: -0.12, soft: false,
  });
};
/** the FINGERTIP (S12): Raka's fingertip enters from the top of the frame
 *  and presses the phone's delete button — the button does not respond
 *  (the finger dips once, f1560-1600, then rests on the button). */
const fingerFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  const dip = f < 1560 ? 0 : f < 1600 ? smooth((f - 1560) / 40) : 1;
  out.fx.push({
    key: `finger|${Math.round(dip * 4)}`, cw: 120, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // finger: skin column from the top edge, fingertip rounded
      const gr = g.createLinearGradient(30, 0, 90, 0);
      gr.addColorStop(0, "#e8b98a"); gr.addColorStop(0.5, "#f2cba0"); gr.addColorStop(1, "#e8b98a");
      g.fillStyle = gr;
      g.beginPath();
      if (typeof g.roundRect === "function") g.roundRect(32, 0, 56, 168, 28); else g.rect(32, 0, 56, 168);
      g.fill();
      g.strokeStyle = "#8a5a3a"; g.lineWidth = 3; g.stroke();
      // nail
      g.fillStyle = "#f8e8d8";
      g.beginPath(); g.ellipse(60, 152, 20, 14, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#c8a888"; g.lineWidth = 2; g.stroke();
      g.restore();
    },
    x, y: y - 0.03 * dip, z, w: 0.11, h: 0.18, soft: false,
  });
};
/** the gold starburst glint over a held calendar (S1, small — the glow
 *  itself is baked into the calendar face; this is the sparkle on top). */
const goldGlintFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  const glow = calendarGlowAt(f);
  const m = Math.max(glow[0], glow[1], glow[2]);
  if (m <= 0) return;
  out.fx.push({
    key: `glint|${Math.round(m * 4)}`, cw: 120, ch: 120,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "rgba(255,233,138,0.95)";
      g.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2, r1 = 52, r2 = 14;
        g.lineTo(60 + Math.cos(a) * r1, 60 + Math.sin(a) * r1);
        g.lineTo(60 + Math.cos(a + Math.PI / 8) * r2, 60 + Math.sin(a + Math.PI / 8) * r2);
      }
      g.closePath(); g.fill();
      g.restore();
    },
    x, y, z, w: 0.16, h: 0.16, soft: true,
  });
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  const rk = rakaAt(f), tm = tommyAt(f);
  const rakaHere = rakaVisible(f), tommyHere = tommyVisible(f);
  const pedestrians = () => {
    for (let k = 0; k < CROWD_N; k++) {
      const p = pedestrianAt(k, f);
      const dirEast = k % 2 === 0; // eastbound walks face screen-right
      crowdWalk(cam, f, out, k, p.x, p.z, "neutral", !dirEast);
    }
  };
  switch (id) {
    case 1: { // HOOK: LOW CU — RAKA BIG, holding the GIANT CALENDAR at
      // WAIST height, to his screen-right side (prop "paper": his hand
      // grips the calendar's top edge; the card top stays BELOW his chin
      // AND clear of his torso, so his head + shoulders stay fully
      // visible — the QA still f30 had the big card at chest height
      // hiding his whole body, only eyes + quiff showing; date 5 glowing
      // gold); TOMMY sceptical behind his shoulder.
      if (rakaHere) raka(cam, t, f, out, f < 50 ? "grin" : "smile", rk.x, rk.z, 2900, rk.y, { prop: "paper" });
      calendarHeldFx(f, out, rk.x + 0.1, 0.66, rk.z + 0.12, 0.85);
      goldGlintFx(f, out, rk.x + 0.1, 0.98, rk.z + 0.14);
      if (tommyHere) tommy(cam, t, f, out, "stern", tm.x, tm.z, 2950, tm.y, {}, { look: 0.6 });
      break;
    }
    case 2: { // PROFILE TWO-SHOT (east camera) — RAKA dialog (lip-sync),
      // face-to-face debate: Raka (0.5,-2.7) faces south/screen-left
      // (mirror=true), Tommy (0.5,-1.9) faces north/screen-right. The
      // calendar hangs between them, facing the east camera.
      // RETENSI v2 (9 Des 2026): shot ini dulu case 3 — MAJU ke S2 supaya
      // bukti konkret "February fifth, nineteen eighty — a Tuesday"
      // mendarat ~5-7 dtk; kalender HARUS TERLIHAT di frame ini.
      if (rakaHere) rakaSide(cam, t, f, out, "grin", rk.x, rk.z, true, 2900, rk.y);
      calendarHeldFx(f, out, 0.5, 0.95, -2.3, 0.9);
      if (tommyHere) tommySide(cam, t, f, out, "stern", tm.x, tm.z, false, 2950, tm.y);
      break;
    }
    case 3: { // PROFILE TWO-SHOT REVERSE (west camera) — TOMMY dialog
      // (lip-sync): mirrors swap — Tommy faces north/screen-left
      // (mirror=true), Raka faces south/screen-right (mirror=false).
      // RETENSI v2: shot ini dulu case 4 — MAJU ke S3.
      if (tommyHere) tommySide(cam, t, f, out, "stern", tm.x, tm.z, true, 2950, tm.y);
      calendarHeldFx(f, out, 0.5, 0.95, -2.3, 0.9);
      if (rakaHere) rakaSide(cam, t, f, out, "smile", rk.x, rk.z, false, 2900, rk.y);
      break;
    }
    case 4: { // MEDIUM 3/4 — LIVING ROOM: Raka SITS on the sofa (mode
      // "sit", seat y=0.45), diary in his lap (prop "notebook"), tired
      // expression (the burden of memory); diary stacks + albums around him.
      // RETENSI v2: shot ini dulu case 2 — MUNDUR ke S4.
      if (rakaHere) raka(cam, t, f, out, "pained", rk.x, rk.z, 2900, rk.y, { mode: "sit", prop: "notebook" });
      break;
    }
    case 5: { // MACRO — the calendar + diary on the coffee table (3D +
      // gold glow plane in build.ts/world.ts); no characters in frame.
      break;
    }
    case 6: { // MEDIUM 3/4 — RAKA counts on the table calendar, pointing
      // one by one (prop "write"); dates 5/12/19 light up gold in sequence
      // (3D glow plane); TOMMY leans in from the east side in profile.
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, { prop: "write" });
      if (tommyHere) tommySide(cam, t, f, out, "nervous", tm.x, tm.z, true, 2950, tm.y);
      break;
    }
    case 7: { // MEDIUM OFFICE — LAB: Raka at the bench, the CRT glowing
      // with the EMAIL window (3D screen); he presses send (prop "write",
      // arm toward the keyboard) and the SENT stamp fades in f950+.
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y, { prop: "write" });
      sentStampFx(f, out, 29.4, 1.03, -1.2);
      break;
    }
    case 8: { // MEDIUM TWO-SHOT — TOMMY dialog (lip-sync), demanding proof
      // (prop "chest", hand on chest); RAKA grins.
      if (tommyHere) tommy(cam, t, f, out, "sly", tm.x, tm.z, 2950, tm.y, { prop: "chest" });
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 9: { // STEEP TABLE — Raka points at the crossed-out line in the
      // open book (prop "write" + pen Fx at his hand); the book is 3D with
      // the red strike-through in its texture. TOMMY's eyes go wide
      // (shock) after f1200. CAMERA RESTS f1147-1176 (story.ts S9cam).
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, { prop: "write" });
      penFx(f, out, rk.x + 0.15, 0.95, rk.z + 0.55);
      if (tommyHere) tommy(cam, t, f, out, f < 1200 ? "nervous" : "shock", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 10: { // MEDIUM TWO-SHOT — LUCKILY/UNLUCKILY: Raka holds the lab
      // reply letter up (envelope + UC Irvine letterhead, lifts by
      // envelopeAt); TOMMY nods in agreement.
      if (rakaHere) raka(cam, t, f, out, "smile", rk.x, rk.z, 2900, rk.y, { prop: "write" });
      envelopeHeldFx(f, out, rk.x + 0.25, 1.35, rk.z + 0.35);
      if (tommyHere) tommy(cam, t, f, out, "smile", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 11: { // MEDIUM — Raka presents the 3D BRAIN MODEL on its pedestal
      // (wave=1, right arm raised toward the brain); the split-screen
      // panels are 3D on the north wall (PRESENT + rolling reel).
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, { wave: 1 });
      break;
    }
    case 12: { // MACRO — the phone on the bench (3D): the screen full of
      // memory photos, the delete button crossed out in red; Raka's
      // fingertip presses the button and nothing happens.
      fingerFx(f, out, 30.9, 1.15, -1.05);
      break;
    }
    case 13: { // MEDIUM TWO-SHOT — Tommy asks (hands open, nervous),
      // Raka answers calmly, head bowed briefly (the burden — headTilt +
      // "pained"). Dialog TOMMY (lip-sync).
      if (tommyHere) tommy(cam, t, f, out, "nervous", tm.x, tm.z, 2950, tm.y);
      if (rakaHere) raka(cam, t, f, out, "pained", rk.x, rk.z, 2900, rk.y, { headTilt: 0.15 });
      break;
    }
    case 14: { // MEDIUM PULL-BACK — Raka stands before the GIANT CALENDAR
      // WALL (3D, dates glowing dim); calm-sorrowful, looks at the camera;
      // Tommy stands close beside him, hand on his shoulder (close
      // proximity, 0.55 m). Dialog RAKA (lip-sync).
      if (rakaHere) raka(cam, t, f, out, "pained", rk.x, rk.z, 2900, rk.y);
      if (tommyHere) tommy(cam, t, f, out, "smile", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 15: { // WIDE TRACKING — LA STREET golden hour: Raka + Tommy WALK
      // side by side along the south sidewalk (translate + bodySide
      // "march" walk cycle, camera tracks at the same speed); MANY
      // pedestrians walk the sidewalks; palms + parked cars; CTA voice.
      if (rakaHere) rakaWalk(cam, t, f, out, "smile", rk.x, rk.z, 2900, rk.y);
      if (tommyHere) tommyWalk(cam, t, f, out, "smile", tm.x, tm.z, 2950, tm.y);
      pedestrians();
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
