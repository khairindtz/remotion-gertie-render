// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 92.
// JAKE (fictional gambler, 30s: red baseball cap + navy jacket + white tee +
// jeans) + LENA (his friend, 30s: purple sweater + brown bun hair + jeans) +
// CHARLES FEY (1895: apron + moustache + bowler) + LUKE CLARK (lab coat) +
// B.F. SKINNER (grey suit + notebook) + a WHITE PIGEON + a CROWD of 10 casino
// players (whole people, coin cups + button presses + cheers).
// Fx cards: SPIN button (+ pressing finger), reel window (7 / cherry / lemon /
// BAR / bell / diamond — symbols move with reelOff), RNG chip (green blink),
// virtual reel strip (one gold jackpot among dozens), fMRI monitor (orange
// reward glow), patient lying in the scanner, pigeon pecking, dopamine gauge
// (trembling needle) + blue pulsing brain, LDW coin rain, empty wallet + three
// coins, coin cup (thinning / nearly empty), machine lever, apron, hair bun.
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): JAKE + LENA speak with their own
// voices (Briggs / Aria); lip-sync 4.2 Hz via talkAt() — the mouth is OPEN
// only while that character talks, CLOSED otherwise (toon.ts talk opt).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): every character draw is
// wrapped in apply298 v2 (toon.ts, copied unchanged from Video 91) and the
// pool key carries `|298`.
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (tegas/kaget/panik/senyum).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan; kursi selalu kelihatan saat ada yang duduk (JAKE
// sits on a VISIBLE chrome stool, butt contact — the stool is 3D in
// buildRandom.ts, the sit pose in bodyBack matches its seat height, same
// geometry as bodyFront). GAYA DUDUK v2 (Kondo 6 Des 2026 ~17:54 WIB): JAKE
// duduk MENGHADAP MESIN (punggung ke kamera), kepala menoleh 3/4 hanya di
// shot yang butuh wajah (S1/S6b/S8) — bodyBack di toon.ts.
// NUMBERS / LABELS IN FRAME ARE THE OBJECTS' OWN (story content, like Video
// 91's calendar numbers): the reel symbols (7, BAR) and the credit display
// belong to the machine itself — NOT video captions. No other text on screen.
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, townsfolk, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts, mix,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01, V3,
  HOOK_END, TODAY, CTA,
  CAMP, TABLE_POS, CHAIR_POS, TENT_POS, CALENDAR_POS, SURFACE, TEXAS, MOUTH,
  JAKE_HOME, MACHINE_POS, STOOL_POS, FEY_HOME, BELL_POS, CLARK_HOME, MRI_POS,
  MONITOR_POS, SKINNER_HOME, SKINNER_BOX, STRIP_POS, SCALE_POS, VAULT_POS, LENA_POS,
  jakeAt, lenaAt, feyAt, clarkAt, skinnerAt,
  jakeVisible, lenaVisible, feyVisible, clarkVisible, skinnerVisible,
  reelOff, chipAt, bellAt, leverAt, peckAt, monitorAt, needleAt, brainGlowAt,
  coinRainAt, neonAt,
  talkAt, jakeTalking, lenaTalking,
  crowdAt_pos, crowdCard, crowdSide, CROWD_N,
  HE_W, STOPPED, JAKE_W, ELEVEN_W, PLAYING_W, IN1895_W, SEEMED_W, DECIDES_W,
  THEATER_W, RIGGED_W, MILLION_W, ALMOST_W, DIFF_W, IN2009_W, KEPT_W,
  ONE_MORE_W, THE_ONE_W, TRICK_W, FOREVER_W, WORST_W, HIGH_W, LOSING_W,
  COINS_W, LENA_W, WINNING_W, KEEPS_W, PLAYING2_W, NEXT_W, SUBSCRIBE, SHARE_LAST,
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
const person = (cam: CamInfo, who: Who, x: number, y: number, z: number, view: { side: boolean; mirror: boolean; back?: boolean }, fo: FrontOpts, so: SideOpts, bo?: BackOpts, scale = 1, roll = 0): Place & { tierKey: string } => {
  const d = cam.pos.distanceTo(tmp.set(x, y + 1.2, z)) / scale;
  const [w, h, k] = tier(d);
  const mirror = view.side && view.mirror, light = light2D(cam, mirror), seed = seedOf(who.i);
  const f2: FrontOpts = { ...fo, light, seed }, s2: SideOpts = { ...so, light, seed };
  const b2: BackOpts = { ...(bo ?? {}), light, seed };
  // 2.98D REMAKE: the pool key carries `|298` (never the old 2.8D key).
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
// ---------------- outfits ----------------
/** JAKE (fictional gambler, 30s): RED baseball cap + NAVY jacket + white tee
 *  (the jacket reads navy; the tee shows at the collar) + jeans. */
const JAKE_O: Outfit = { jacket: "#1f3a6e", pants: "#3b5b9a", boots: "#2a2018", hat: "cap", cap: "#e2453c", hair: "#2a1a10", skin: "#f5c9a0", buttons: "#e8e8e8" };
/** LENA (his friend, 30s): PURPLE sweater + brown hair in a bun (bunFx card)
 *  + jeans. */
const LENA_O: Outfit = { jacket: "#7b5ac9", pants: "#3b5b9a", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", skin: "#ecd0b6" };
/** CHARLES FEY (1895): brown work jacket + apron (apronFx card) + moustache +
 *  BOWLER hat (toon.ts "bowler" — low round dome + brim, added for Video 92). */
const FEY_O: Outfit = { jacket: "#4a3a28", pants: "#3a2a1a", boots: "#2a2018", hat: "bowler", hair: "#6a6a6a", skin: "#f5c9a0", moustache: "#4a3426" };
/** LUKE CLARK (2009 lab): WHITE lab coat + dark trousers. */
const CLARK_O: Outfit = { jacket: "#f4f1ea", pants: "#3a3f4a", boots: "#2a2018", hat: "hair", hair: "#3a2a1a", skin: "#ecd0b6", buttons: "#c8c8c8" };
/** B.F. SKINNER (1950s lab): grey suit + grey hair + moustache + notebook. */
const SKINNER_O: Outfit = { jacket: "#5a5a62", pants: "#3a3f4a", boots: "#2a2018", hat: "hair", hair: "#8a8a8a", skin: "#f5c9a0", moustache: "#6a6a6a" };

const SWAPS_JAKE = [HOOK_END / FPS, JAKE_W / FPS, ELEVEN_W / FPS, DECIDES_W / FPS, RIGGED_W / FPS, ALMOST_W / FPS, ONE_MORE_W / FPS, TRICK_W / FPS, WORST_W / FPS, LOSING_W / FPS, LENA_W / FPS, KEEPS_W / FPS, NEXT_W / FPS, SUBSCRIBE / FPS];
const SWAPS_LENA = [LENA_W / FPS, WINNING_W / FPS];
const SWAPS_FEY = [IN1895_W / FPS, SEEMED_W / FPS];
const SWAPS_CLARK = [IN2009_W / FPS, KEPT_W / FPS];
const SWAPS_SKINNER = [TRICK_W / FPS, FOREVER_W / FPS];

/** REACH HAND targets (design units, probe /tmp/probe-reach.mjs dan
 *  /tmp/probe-reach2.mjs): titik tangan JAKE saat lengannya terulur ke
 *  tombol SPIN — sinar kamera -> tombol (0.15, 0.95, -0.16) memotong bidang
 *  kartu JAKE. Tangan HARUS mendarat di tengah tombol di layar, kalau tidak
 *  press terbaca seperti melambai ke udara. S1 (az 15): f0 (410,567),
 *  f30 (409,568), f60 (407,570), f86 (406,570) — drift ~4 unit, pakai
 *  (408,569) konstan; tombol di layar (523,800) f30. S8 (az 20):
 *  f1124 (451,500), f1150 (449,499), f1170 (447,498), f1182 (447,498) —
 *  drift ~4 unit, pakai (448,498) konstan; tombol di layar (548,736) f1170.
 *  CATATAN: az 30 DITOLAK 6 Des 2026 — di az 30 meja samping (0.9, 0.72,
 *  1.6) memotong pinggang JAKE sebagai band gelap di S1 + tiang stool kanan
 *  memotong wajah/dada (stills v3 hook vs hook-az0 vs hook-az15). */
const REACH_S1: [number, number] = [408, 569];
const REACH_S8: [number, number] = [448, 498];

/** JAKE, front-facing unless side=true (S5 at the strip: profile, facing
 *  west along the strip) or bo is given (v2: BACK view — badan menghadap
 *  mesin, kepala menoleh 3/4 bila bo.look > 0). `talk` = quantized lip-sync
 *  amount (0 = mouth closed). */
const jake = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, side = false, yOff = 0, mirror = false, bo?: Partial<BackOpts>) => {
  const at = jakeAt(f);
  const sitting = at.mode === "sit";
  const talk = jakeTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, SWAPS_JAKE), phase: fq(f) / 66.7 + 1.11, talk };
  const so: SideOpts = { mode: "stand", phase: fq(f) / 33.3, stride: 0.9, talk };
  const bOpts: BackOpts = { mode: sitting ? "sit" : "stand", expr, blink: lidAt(t, i, SWAPS_JAKE), phase: fq(f) / 66.7 + 1.11, talk, ...bo };
  out.places.push(person(cam, { i, o: JAKE_O, okey: "jake" }, x, yOff, z, { side, mirror, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** LENA, front-facing. `talk` = quantized lip-sync amount (0 = mouth closed). */
const lena = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, yOff = 0) => {
  const talk = lenaTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_LENA), phase: fq(f) / 66.7 + 2.22, talk };
  const so: SideOpts = { mode: "stand", talk };
  out.places.push(person(cam, { i, o: LENA_O, okey: "lena" }, x, yOff, z, { side: false, mirror: false }, fo, so));
  blob(out, x, yOff, z);
  bunFx(f, out, x, yOff, z);
};
/** FEY, front-facing, apron on. */
const fey = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2960, yOff = 0) => {
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_FEY), phase: fq(f) / 66.7 + 3.33, talk: 0 };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: FEY_O, okey: "fey" }, x, yOff, z, { side: false, mirror: false }, fo, so));
  blob(out, x, yOff, z);
  apronFx(f, out, x, yOff, z);
};
/** CLARK, profile (OTS: he stands between the camera and the monitor, so
 *  the profile reads as a shoulder in the frame edge). */
const clark = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2970, yOff = 0) => {
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_CLARK), phase: fq(f) / 66.7 + 4.44, talk: 0 };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: CLARK_O, okey: "clark" }, x, yOff, z, { side: true, mirror: false }, fo, so));
  blob(out, x, yOff, z);
};
/** SKINNER, front-facing, notebook in hand. */
const skinner = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2980, yOff = 0) => {
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_SKINNER), phase: fq(f) / 66.7 + 5.55, talk: 0, prop: "notebook" };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: SKINNER_O, okey: "skinner" }, x, yOff, z, { side: false, mirror: false }, fo, so));
  blob(out, x, yOff, z);
};
/** one crowd member: fixed blink 0 + fixed phase so the texture pool stays
 *  stable across frames (no per-frame redraw churn). Side-row members are
 *  profile (facing their machines) and STAND at them — bodySide has no
 *  "sit" mode, and players standing at slots read fine; back-row members
 *  face their machines too (north) so their BACKS are to the camera —
 *  bodyBack stand, look 0 (v2: pemain menghadap mesin, bukan kamera). */
const crowdMember = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr) => {
  const i = 3000 + k;
  const side = crowdSide(k);
  // bodySide faces +x (east) by default; west-side players (x<0) need mirror.
  const mirror = side && x < 0;
  const back = !side;
  out.places.push(person(cam, { i, o: townsfolk(k % 12), okey: `crowd${k % 12}` }, x, 0, z, { side, mirror, back },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0 }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, 0.95 + (k % 3) * 0.03));
  blob(out, x, 0, z, 0.95);
};

// ---------------- fx cards ----------------
/** LENA's hair bun (sanggul): small brown bun on top of her head. */
const bunFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "bun", cw: 100, ch: 100,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#5a3b2a";
      g.beginPath(); g.arc(50, 50, 26, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.beginPath(); g.arc(50, 50, 26, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = "#3a2418"; g.lineWidth = 3;
      g.beginPath(); g.arc(50, 50, 16, 0.3, 2.4); g.stroke();
      g.beginPath(); g.arc(50, 50, 16, 3.4, 5.6); g.stroke();
      g.restore();
    },
    x, y: yOff + 1.44, z: z + 0.02, w: 0.16, h: 0.16, soft: false,
  });
};
/** FEY's apron: cream work apron with straps + a pocket, over his torso. */
const apronFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "apron", cw: 200, ch: 280,
    draw: (p) => {
      const g = p.g;
      g.save();
      // straps over the shoulders
      g.fillStyle = "#e8e0c8";
      g.fillRect(52, 6, 18, 60); g.fillRect(130, 6, 18, 60);
      // apron body (bib + skirt)
      g.fillStyle = "#efe8d2";
      g.beginPath();
      g.moveTo(60, 60); g.lineTo(140, 60); g.lineTo(168, 260); g.lineTo(32, 260); g.closePath();
      g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      // waist ties + pocket + a smudge of workshop grease
      g.strokeStyle = "#8a7a5a"; g.lineWidth = 4;
      g.beginPath(); g.moveTo(32, 150); g.lineTo(8, 140); g.stroke();
      g.beginPath(); g.moveTo(168, 150); g.lineTo(192, 140); g.stroke();
      g.fillStyle = "#e0d6b8"; g.fillRect(78, 180, 44, 44);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(78, 180, 44, 44);
      g.fillStyle = "rgba(90,70,40,0.25)"; g.beginPath(); g.ellipse(120, 120, 26, 14, 0.4, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    x, y: yOff + 0.82, z: z + 0.16, w: 0.5, h: 0.7, soft: false,
  });
};
/** one reel symbol, drawn into a 120x120 cell (ref slot-reels-closeup.webp:
 *  red 7 with gold trim, red cherry + green leaf, yellow lemon, BAR on a
 *  black strip, gold bell, cyan diamond). */
const drawSymbol = (g: CanvasRenderingContext2D, sym: string, cx: number, cy: number, s: number) => {
  g.save();
  g.translate(cx, cy);
  if (sym === "7") {
    g.fillStyle = "#d21f26";
    g.font = `bold ${Math.round(84 * s)}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = 6 * s; g.strokeStyle = "#e8c45a";
    g.strokeText("7", 0, 0); g.fillText("7", 0, 0);
  } else if (sym === "cherry") {
    g.fillStyle = "#d21f26";
    g.beginPath(); g.arc(-16 * s, 12 * s, 20 * s, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(16 * s, 14 * s, 20 * s, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 3 * s;
    g.beginPath(); g.arc(-16 * s, 12 * s, 20 * s, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(16 * s, 14 * s, 20 * s, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "#3a7a3a"; g.lineWidth = 4 * s;
    g.beginPath(); g.moveTo(-16 * s, -4 * s); g.quadraticCurveTo(0, -34 * s, 20 * s, -26 * s); g.stroke();
    g.beginPath(); g.moveTo(16 * s, -2 * s); g.quadraticCurveTo(24 * s, -30 * s, 20 * s, -26 * s); g.stroke();
    g.fillStyle = "#4a9a3a";
    g.beginPath(); g.ellipse(22 * s, -28 * s, 14 * s, 7 * s, -0.5, 0, Math.PI * 2); g.fill();
  } else if (sym === "lemon") {
    g.fillStyle = "#f2d24a";
    g.beginPath(); g.ellipse(0, 0, 26 * s, 18 * s, 0.3, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 3 * s; g.stroke();
    g.fillStyle = "#c8a24a";
    g.beginPath(); g.arc(-26 * s, -8 * s, 5 * s, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(26 * s, 8 * s, 5 * s, 0, Math.PI * 2); g.fill();
  } else if (sym === "BAR") {
    g.fillStyle = "#1a1a22"; g.fillRect(-34 * s, -20 * s, 68 * s, 40 * s);
    g.strokeStyle = "#e8c45a"; g.lineWidth = 3 * s; g.strokeRect(-34 * s, -20 * s, 68 * s, 40 * s);
    g.fillStyle = "#f4f1ea"; g.font = `bold ${Math.round(26 * s)}px sans-serif`;
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("BAR", 0, 1);
  } else if (sym === "bell") {
    g.fillStyle = "#e8c45a";
    g.beginPath();
    g.moveTo(0, -30 * s);
    g.bezierCurveTo(26 * s, -28 * s, 28 * s, 6 * s, 30 * s, 18 * s);
    g.lineTo(-30 * s, 18 * s);
    g.bezierCurveTo(-28 * s, 6 * s, -26 * s, -28 * s, 0, -30 * s);
    g.closePath(); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 3 * s; g.stroke();
    g.fillStyle = "#c8a24a"; g.beginPath(); g.arc(0, 26 * s, 8 * s, 0, Math.PI * 2); g.fill();
  } else { // diamond
    g.fillStyle = "#4ac8e8";
    g.beginPath(); g.moveTo(0, -32 * s); g.lineTo(24 * s, 0); g.lineTo(0, 32 * s); g.lineTo(-24 * s, 0); g.closePath(); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 3 * s; g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 3 * s;
    g.beginPath(); g.moveTo(-8 * s, -12 * s); g.lineTo(4 * s, -20 * s); g.stroke();
  }
  g.restore();
};
const SYMS = ["7", "cherry", "lemon", "BAR", "bell", "diamond"];
/** the reel window (S1/S2/S4c/S6/S11): three windows on the hero machine's
 *  face, symbols from reelOff(f, k) — spinning in S1, staggered stops in S2,
 *  7-7-cherry in S6. The machine cabinet itself is 3D (buildRandom.ts). */
const reelFx = (f: number, out: Stage) => {
  const o0 = Math.floor(reelOff(f, 0)) % 6, o1 = Math.floor(reelOff(f, 1)) % 6, o2 = Math.floor(reelOff(f, 2)) % 6;
  const blur = f < 87 || (f >= 425 && f < 582) ? 1 : 0;
  out.fx.push({
    key: `reels|${o0}|${o1}|${o2}|${blur}`, cw: 360, ch: 150,
    draw: (p) => {
      const g = p.g;
      g.save();
      // window frame (purple-gold, ref slot-reels-closeup.webp)
      g.fillStyle = "#5a3a8a"; g.fillRect(0, 0, 360, 150);
      g.strokeStyle = "#e8c45a"; g.lineWidth = 5; g.strokeRect(4, 4, 352, 142);
      for (let k = 0; k < 3; k++) {
        const cx = 60 + k * 120;
        g.fillStyle = "#fdf8ec"; g.fillRect(cx - 52, 14, 104, 122);
        g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(cx - 52, 14, 104, 122);
        if (blur) {
          // spinning: vertical motion streaks (the symbols blur past)
          g.fillStyle = "rgba(210,31,38,0.5)"; g.fillRect(cx - 40, 30, 80, 18);
          g.fillStyle = "rgba(242,210,74,0.55)"; g.fillRect(cx - 40, 66, 80, 18);
          g.fillStyle = "rgba(74,200,232,0.5)"; g.fillRect(cx - 40, 102, 80, 18);
        } else {
          drawSymbol(g, SYMS[[o0, o1, o2][k]], cx, 75, 0.62);
        }
      }
      g.restore();
    },
    x: 0, y: 1.35, z: -0.27, w: 0.56, h: 0.23, soft: false,
  });
};
/** the big red SPIN button (S1/S4a, ref slot-button-panel.png): round red
 *  button on the sloped panel + JAKE's finger pressing it (the finger is
 *  drawn ON the card so the press reads even in macro). */
const spinButtonFx = (f: number, out: Stage) => {
  const press = f < 87 ? Math.sin(f * 0.5) * 0.5 + 0.5 : 0;
  out.fx.push({
    key: `spin|${Math.round(press * 4)}`, cw: 220, ch: 220,
    draw: (p) => {
      const g = p.g;
      g.save();
      // button housing (dark) + red dome (lit when pressed)
      g.fillStyle = "#2a2a30"; g.beginPath(); g.arc(110, 130, 62, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.beginPath(); g.arc(110, 130, 62, 0, Math.PI * 2); g.stroke();
      const glow = 0.75 + 0.25 * press;
      const gr = g.createRadialGradient(110, 130, 6, 110, 130, 52);
      gr.addColorStop(0, `rgba(255,120,110,${glow})`); gr.addColorStop(1, "rgba(210,31,38,1)");
      g.fillStyle = gr; g.beginPath(); g.arc(110, 130, 50, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#8a1a20"; g.lineWidth = 3; g.beginPath(); g.arc(110, 130, 50, 0, Math.PI * 2); g.stroke();
      // the pressing finger (from above, fingertip on the dome)
      g.fillStyle = "#f5c9a0";
      g.beginPath();
      g.moveTo(88, 8); g.lineTo(132, 8); g.lineTo(138, 96);
      g.quadraticCurveTo(140, 118, 110, 120);
      g.quadraticCurveTo(80, 118, 82, 96);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      g.fillStyle = "#f0b890";
      g.beginPath(); g.ellipse(110, 112, 22, 8, 0, 0, Math.PI); g.fill();
      g.restore();
    },
    x: 0.15, y: 0.95, z: -0.16, w: 0.3, h: 0.3, soft: false, // VIDEO 92 FIX (stills v1): z -0.26 sat INSIDE the button-deck box (z -0.32..-0.18) so the button + finger were occluded — now 2 cm in front of the deck face.
  });
};
/** the RNG chip cutaway (S4b, f485-530): a glowing green chip on a circuit
 *  board, LEDs chasing (chipAt) — the machine's hidden brain. */
const chipFx = (f: number, out: Stage) => {
  const blink = chipAt(f);
  out.fx.push({
    key: `chip|${Math.round(blink * 6)}`, cw: 300, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save();
      // board
      g.fillStyle = "#1a4a2a"; g.fillRect(6, 6, 288, 288);
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(6, 6, 288, 288);
      // copper traces
      g.strokeStyle = "#c8a24a"; g.lineWidth = 4;
      for (let i = 0; i < 6; i++) {
        g.beginPath(); g.moveTo(30, 50 + i * 40); g.lineTo(120, 50 + i * 40); g.stroke();
        g.beginPath(); g.moveTo(180, 50 + i * 40); g.lineTo(270, 50 + i * 40); g.stroke();
      }
      // the chip (black square + pins)
      g.fillStyle = "#1a1a22"; g.fillRect(105, 105, 90, 90);
      g.strokeStyle = "#c8ccd2"; g.lineWidth = 3; g.strokeRect(105, 105, 90, 90);
      g.fillStyle = "#c8ccd2";
      for (let i = 0; i < 5; i++) {
        g.fillRect(105 + i * 18, 92, 8, 13); g.fillRect(105 + i * 18, 195, 8, 13);
        g.fillRect(92, 105 + i * 18, 13, 8); g.fillRect(195, 105 + i * 18, 13, 8);
      }
      // green glow + chasing LEDs
      const gr = g.createRadialGradient(150, 150, 4, 150, 150, 130);
      gr.addColorStop(0, `rgba(60,255,120,${0.25 + 0.45 * blink})`);
      gr.addColorStop(1, "rgba(60,255,120,0)");
      g.fillStyle = gr; g.fillRect(6, 6, 288, 288);
      for (let i = 0; i < 6; i++) {
        const on = ((f + i * 5) % 12) < 6;
        g.fillStyle = on ? "#5aff7a" : "#1a5a2a";
        g.beginPath(); g.arc(40 + i * 44, 262, 9, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    },
    x: 0, y: 1.0, z: -0.16, w: 0.62, h: 0.62, soft: false, // VIDEO 92 FIX (stills v1): same occlusion as the button — the chip sat inside the button-deck box; now in front of the machine face (cutaway convention).
  });
};
/** the giant virtual reel strip (S5): a long strip lying flat on the casino
 *  floor RUNNING NORTH-SOUTH (x -3.7..-1.3, z 0..7) — ~10 ordinary symbols
 *  in a column, ONE gold 7 glowing at the far (north) end (the "1 in 50
 *  million" as OBJECTS, no on-screen text). Flat card: canvas top (y=0)
 *  maps to the north end (-z), so the gold 7 is drawn in the first cell. */
const stripFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "strip", cw: 360, ch: 1200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // strip background (dark felt with gold rails)
      g.fillStyle = "#2a2438"; g.fillRect(40, 0, 280, 1200);
      g.fillStyle = "#c8a24a"; g.fillRect(40, 0, 14, 1200); g.fillRect(306, 0, 14, 1200);
      // cells: ordinary symbols stacked north->south, one GOLD 7 at cell 0 (north end)
      const order = ["cherry", "lemon", "BAR", "bell", "diamond", "lemon", "cherry", "BAR", "bell", "lemon"];
      for (let k = 0; k < 10; k++) {
        const cy = 90 + k * 115;
        g.fillStyle = k % 2 ? "#fdf8ec" : "#f0e8d2";
        g.fillRect(70, cy - 50, 220, 100);
        g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(70, cy - 50, 220, 100);
        if (k === 0) {
          // the ONE gold jackpot symbol — bigger, glowing gold
          const gr = g.createRadialGradient(180, cy, 6, 180, cy, 90);
          gr.addColorStop(0, "rgba(255,220,120,0.9)"); gr.addColorStop(1, "rgba(255,220,120,0)");
          g.fillStyle = gr; g.fillRect(70, cy - 50, 220, 100);
          g.fillStyle = "#c89a1a";
          g.font = "bold 120px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
          g.lineWidth = 8; g.strokeStyle = "#8a6a10";
          g.strokeText("7", 180, cy); g.fillText("7", 180, cy);
          // sparkles
          g.fillStyle = "#fff2b0";
          for (const [sx, sy] of [[-70, -30], [70, -34], [-76, 30], [72, 36]] as const) {
            g.beginPath(); g.arc(180 + sx, cy + sy, 6, 0, Math.PI * 2); g.fill();
          }
        } else {
          drawSymbol(g, order[k], 180, cy, 0.62);
        }
      }
      g.restore();
    },
    x: -2.5, y: 0.06, z: 3.5, w: 2.4, h: 7.0, flat: true, rot: 0, soft: false,
  });
};
/** the fMRI monitor (S7a): brain scan on screen, the reward centre glowing
 *  orange as the near-miss is described (monitorAt). */
const monitorFx = (f: number, out: Stage) => {
  const glow = monitorAt(f);
  out.fx.push({
    key: `monitor|${Math.round(glow * 6)}`, cw: 360, ch: 260,
    draw: (p) => {
      const g = p.g;
      g.save();
      // monitor frame + dark screen
      g.fillStyle = "#2a2a30"; g.fillRect(0, 0, 360, 260);
      g.strokeStyle = "#c8ccd2"; g.lineWidth = 4; g.strokeRect(4, 4, 352, 252);
      g.fillStyle = "#0a1420"; g.fillRect(16, 16, 328, 228);
      // brain outline (side profile)
      g.strokeStyle = "#7ab8e8"; g.lineWidth = 5;
      g.beginPath();
      g.moveTo(80, 190);
      g.bezierCurveTo(60, 120, 110, 50, 180, 48);
      g.bezierCurveTo(260, 46, 300, 110, 280, 170);
      g.bezierCurveTo(268, 200, 220, 210, 180, 205);
      g.bezierCurveTo(130, 200, 92, 205, 80, 190);
      g.closePath(); g.stroke();
      // sulci hints
      g.strokeStyle = "#3a6a98"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(120, 90); g.quadraticCurveTo(160, 110, 150, 150); g.stroke();
      g.beginPath(); g.moveTo(200, 80); g.quadraticCurveTo(230, 110, 220, 150); g.stroke();
      // the reward centre (ventral striatum) — orange glow
      if (glow > 0.03) {
        const gr = g.createRadialGradient(150, 165, 4, 150, 165, 70);
        gr.addColorStop(0, `rgba(255,150,40,${0.35 + 0.65 * glow})`);
        gr.addColorStop(1, "rgba(255,150,40,0)");
        g.fillStyle = gr; g.fillRect(60, 80, 180, 170);
        g.fillStyle = "#ff9628";
        g.beginPath(); g.arc(150, 165, 16 + 8 * glow, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#ffd08a"; g.lineWidth = 3; g.beginPath(); g.arc(150, 165, 16 + 8 * glow, 0, Math.PI * 2); g.stroke();
      }
      g.restore();
    },
    x: -20, y: 1.5, z: -5.45, w: 1.6, h: 1.16, soft: false,
  });
};
/** the patient lying in the MRI tube (S7b): head in the coil, eyes open,
 *  blanket over the body — drawn as a standing side-profile card on the bed
 *  (lesson Video 91: a lying Actor billboard stands upright; a FLAT card is
 *  an invisible sliver from a low camera). */
const patientFx = (f: number, out: Stage) => {
  void f;
  const breathe = 0.5 + 0.5 * Math.sin((f / 30) * 0.45 * Math.PI * 2);
  out.fx.push({
    key: `patient|${Math.round(breathe * 4)}`, cw: 500, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // pillow
      g.fillStyle = "#f4efe2"; g.fillRect(20, 70, 90, 60);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(20, 70, 90, 60);
      // head (eyes OPEN, watching the screen) + hair
      g.fillStyle = "#f5c9a0"; g.beginPath(); g.arc(88, 100, 34, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(88, 100, 34, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "#2a1a10"; g.beginPath(); g.arc(88, 74, 34, Math.PI, Math.PI * 2); g.fill();
      g.fillStyle = "#1a1a22";
      g.beginPath(); g.arc(74, 98, 4, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(102, 98, 4, 0, Math.PI * 2); g.fill();
      // head coil (blue ring around the head)
      g.strokeStyle = "#3a6ab8"; g.lineWidth = 8;
      g.beginPath(); g.arc(88, 100, 44, 0, Math.PI * 2); g.stroke();
      // blanket over the body (breathing: rises with `breathe`)
      const lift = breathe * 6;
      g.fillStyle = "#e8e8e8";
      g.beginPath();
      g.moveTo(120, 130 - lift); g.lineTo(470, 130 - lift); g.lineTo(470, 178); g.lineTo(120, 178);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      g.strokeStyle = "#b8b8b8"; g.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        g.beginPath(); g.moveTo(170 + i * 70, 132 - lift); g.lineTo(170 + i * 70, 176); g.stroke();
      }
      g.restore();
    },
    x: -20, y: 0.62, z: 1.5, w: 2.2, h: 0.88, flat: false, rot: 0, soft: false,
  });
};
/** the white pigeon in the Skinner box (S9): pecking the lever — the head
 *  dips with peckAt (2 pecks/second). */
const pigeonFx = (f: number, out: Stage) => {
  const peck = peckAt(f);
  out.fx.push({
    key: `pigeon|${Math.round(peck * 4)}`, cw: 220, ch: 180,
    draw: (p) => {
      const g = p.g;
      g.save();
      const headDip = peck * 26;
      // tail + body (white, round — ref skinner-box-pigeon.jpg)
      g.fillStyle = "#f4f1ea";
      g.beginPath(); g.ellipse(60, 130, 34, 12, -0.5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(120, 118, 62, 48, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4;
      g.beginPath(); g.ellipse(120, 118, 62, 48, 0, 0, Math.PI * 2); g.stroke();
      // wing
      g.fillStyle = "#e0dcd2";
      g.beginPath(); g.ellipse(118, 122, 40, 26, -0.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#8a8578"; g.lineWidth = 3;
      g.beginPath(); g.ellipse(118, 122, 40, 26, -0.2, 0, Math.PI * 2); g.stroke();
      // neck + head (dips when pecking)
      g.fillStyle = "#f4f1ea";
      g.beginPath();
      g.moveTo(160, 100); g.quadraticCurveTo(185, 60 + headDip, 172, 42 + headDip);
      g.lineTo(196, 42 + headDip); g.quadraticCurveTo(205, 70 + headDip, 186, 104);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      g.beginPath(); g.arc(184, 38 + headDip, 20, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(184, 38 + headDip, 20, 0, Math.PI * 2); g.stroke();
      // beak + eye + iridescent neck patch
      g.fillStyle = "#e8a24a";
      g.beginPath(); g.moveTo(202, 34 + headDip); g.lineTo(218, 40 + headDip); g.lineTo(202, 46 + headDip); g.closePath(); g.fill();
      g.fillStyle = "#1a1a22"; g.beginPath(); g.arc(190, 34 + headDip, 4, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#3a8a5a"; g.beginPath(); g.ellipse(172, 66 + headDip, 12, 18, 0.3, 0, Math.PI * 2); g.fill();
      // legs + feet on the box floor
      g.strokeStyle = "#e8a24a"; g.lineWidth = 5; g.lineCap = "round";
      g.beginPath(); g.moveTo(104, 162); g.lineTo(104, 176); g.stroke();
      g.beginPath(); g.moveTo(138, 162); g.lineTo(138, 176); g.stroke();
      g.restore();
    },
    x: -20, y: 1.12, z: 18, w: 0.5, h: 0.41, soft: false,
  });
};
/** the dopamine gauge (S10): round dial, needle trembling at centre
 *  (needleAt) — fifty-fifty, the waiting itself is the high. */
const gaugeFx = (f: number, out: Stage) => {
  const n = needleAt(f);
  out.fx.push({
    key: `gauge|${Math.round(n * 20)}`, cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#fdf8ec"; g.beginPath(); g.arc(100, 100, 92, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 5; g.beginPath(); g.arc(100, 100, 92, 0, Math.PI * 2); g.stroke();
      // brass rim + ticks
      g.strokeStyle = "#c8a24a"; g.lineWidth = 8; g.beginPath(); g.arc(100, 100, 84, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = "#1a1a22"; g.lineWidth = 3;
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI + (i / 10) * Math.PI;
        g.beginPath();
        g.moveTo(100 + Math.cos(a) * 70, 100 + Math.sin(a) * 70);
        g.lineTo(100 + Math.cos(a) * 80, 100 + Math.sin(a) * 80);
        g.stroke();
      }
      // the needle: trembles around straight up (centre = fifty-fifty)
      const na = -Math.PI / 2 + n;
      g.strokeStyle = "#c0353a"; g.lineWidth = 7; g.lineCap = "round";
      g.beginPath(); g.moveTo(100, 100); g.lineTo(100 + Math.cos(na) * 62, 100 + Math.sin(na) * 62); g.stroke();
      g.fillStyle = "#241726"; g.beginPath(); g.arc(100, 100, 10, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    x: 4.05, y: 1.25, z: -2.5, w: 0.5, h: 0.5, soft: false, // VIDEO 92 FIX (stills v1): was x 4.3 — the gauge's right edge sat outside the 9:16 frame.
  });
};
/** the pulsing blue brain (S10): dopamine firing while waiting (brainGlowAt). */
const brainFx = (f: number, out: Stage) => {
  const glow = brainGlowAt(f);
  out.fx.push({
    key: `brain|${Math.round(glow * 6)}`, cw: 220, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      if (glow > 0.03) {
        const gr = g.createRadialGradient(110, 100, 4, 110, 100, 100);
        gr.addColorStop(0, `rgba(90,160,255,${0.2 + 0.5 * glow})`);
        gr.addColorStop(1, "rgba(90,160,255,0)");
        g.fillStyle = gr; g.fillRect(0, 0, 220, 200);
      }
      // brain (side profile, blue)
      g.fillStyle = "#7ab8e8";
      g.beginPath();
      g.moveTo(50, 150);
      g.bezierCurveTo(30, 90, 70, 30, 120, 28);
      g.bezierCurveTo(180, 26, 200, 80, 185, 130);
      g.bezierCurveTo(175, 160, 130, 168, 95, 164);
      g.bezierCurveTo(65, 162, 56, 158, 50, 150);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      g.strokeStyle = "#3a6a98"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(80, 60); g.quadraticCurveTo(110, 80, 100, 110); g.stroke();
      g.beginPath(); g.moveTo(140, 55); g.quadraticCurveTo(165, 80, 155, 115); g.stroke();
      // sparks of dopamine firing
      g.fillStyle = "#cfe6ff";
      for (const [sx, sy] of [[60, 40], [160, 30], [195, 90], [40, 110]] as const) {
        g.beginPath(); g.arc(sx, sy, 4 + 3 * glow, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    },
    x: 2.9, y: 1.45, z: -2.5, w: 0.55, h: 0.5, soft: true, // VIDEO 92 FIX (stills v1): was x 2.6 — the brain's left half sat outside the 9:16 frame.
  });
};
/** the LDW coin rain (S11): gold coins falling in front of the hero machine
 *  while it celebrates — few coins, nearly-empty cup below (the irony). */
const coinRainFx = (f: number, out: Stage) => {
  if (coinRainAt(f) <= 0) return;
  for (let i = 0; i < 16; i++) { // VIDEO 92 FIX (stills v1): was 8 coins at 0.14 m — read as 6 dots in the S11 wide; now 16 at 0.18 m, two rows.
    const fall = (((f - 1590) * 0.055 + i * 0.35) % 2.0);
    const y = 2.3 - fall;
    const x = -0.75 + (i % 8) * 0.21;
    const z = -0.1 + Math.floor(i / 8) * 0.3;
    out.fx.push({
      key: `coinrain|${i}|${Math.round(fall * 8)}`, cw: 80, ch: 80,
      draw: (p) => {
        const g = p.g;
        g.save();
        g.fillStyle = "#e8c45a"; g.beginPath(); g.arc(40, 40, 30, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#8a6a10"; g.lineWidth = 4; g.beginPath(); g.arc(40, 40, 30, 0, Math.PI * 2); g.stroke();
        g.fillStyle = "#c89a1a"; g.font = "bold 34px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText("$", 40, 42);
        g.restore();
      },
      x, y, z, w: 0.18, h: 0.18, rot: f * 0.05 + i, soft: false,
    });
  }
};
/** the coin cup (S2 thinning / S11 nearly empty): a red cup with a few gold
 *  coins, on the side table next to JAKE. */
const coinCupFx = (f: number, out: Stage, coins: number) => {
  void f;
  out.fx.push({
    key: `cup|${coins}`, cw: 160, ch: 180,
    draw: (p) => {
      const g = p.g;
      g.save();
      // cup (red plastic, flared)
      g.fillStyle = "#c0353a";
      g.beginPath();
      g.moveTo(30, 60); g.lineTo(130, 60); g.lineTo(118, 170); g.lineTo(42, 170); g.closePath();
      g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      g.fillStyle = "#e8e8e8"; g.fillRect(30, 60, 100, 12);
      // the coins left inside (few = thinning / nearly empty)
      for (let i = 0; i < coins; i++) {
        g.fillStyle = "#e8c45a";
        g.beginPath(); g.ellipse(58 + i * 22, 56 - i * 4, 16, 7, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#8a6a10"; g.lineWidth = 2; g.stroke();
      }
      g.restore();
    },
    x: 0.9, y: 0.98, z: 1.6, w: 0.26, h: 0.29, soft: false,
  });
};
/** JAKE's empty wallet + three coins (S12): the open wallet in LENA's hand,
 *  three gold coins in her palm — the proof of her line. */
const walletFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "wallet", cw: 300, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // open wallet (brown leather, empty inside)
      g.fillStyle = "#6a4a2a";
      g.beginPath(); g.moveTo(20, 60); g.lineTo(150, 60); g.lineTo(150, 150); g.lineTo(20, 150); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(150, 60); g.lineTo(280, 80); g.lineTo(280, 170); g.lineTo(150, 150); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      g.fillStyle = "#3a2a1a"; g.fillRect(30, 70, 110, 70);
      // three gold coins in the palm below the wallet
      for (let i = 0; i < 3; i++) {
        g.fillStyle = "#e8c45a";
        g.beginPath(); g.arc(90 + i * 46, 178, 18, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#8a6a10"; g.lineWidth = 3; g.beginPath(); g.arc(90 + i * 46, 178, 18, 0, Math.PI * 2); g.stroke();
        g.fillStyle = "#c89a1a"; g.font = "bold 20px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText("$", 90 + i * 46, 179);
      }
      g.restore();
    },
    x: 1.0, y: 1.0, z: 1.08, w: 0.5, h: 0.33, soft: false,
  });
};
/** the machine lever (S8): chrome rod + black ball grip on the hero machine's
 *  right side — JAKE pulls it at the end of his dialog (leverAt). */
const leverFx = (f: number, out: Stage) => {
  const pull = leverAt(f);
  out.fx.push({
    key: `lever|${Math.round(pull * 6)}`, cw: 120, ch: 220,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.translate(60, 110); g.rotate(-0.5 - pull * 0.7); g.translate(-60, -110);
      // chrome rod + black ball grip
      g.strokeStyle = "#c8ccd2"; g.lineWidth = 10; g.lineCap = "round";
      g.beginPath(); g.moveTo(60, 200); g.lineTo(60, 60); g.stroke();
      g.strokeStyle = "#241726"; g.lineWidth = 2;
      g.beginPath(); g.moveTo(60, 200); g.lineTo(60, 60); g.stroke();
      g.fillStyle = "#1a1a22"; g.beginPath(); g.arc(60, 44, 22, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(60, 44, 22, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(52, 36, 6, 0, Math.PI * 2); g.fill();
      // pivot plate
      g.fillStyle = "#8a8a92"; g.beginPath(); g.arc(60, 200, 16, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(60, 200, 16, 0, Math.PI * 2); g.stroke();
      g.restore();
    },
    x: 0.38, y: 1.15, z: -0.28, w: 0.2, h: 0.36, soft: false,
  });
};
/** crowd props: a coin cup (back row) / cheering hands (S11). Small
 *  camera-facing cards at chest/hand height so the crowd reads as PLAYING,
 *  not standing dolls. */
const crowdPropFx = (f: number, out: Stage, k: number, x: number, z: number, cheer: boolean) => {
  void f;
  const kind = crowdCard(k);
  if (cheer) {
    out.fx.push({
      key: `crowd|cheer|${k % 2}`, cw: 160, ch: 140,
      draw: (p) => {
        const g = p.g;
        g.save();
        // two raised hands, open palms
        for (const [hx, hy] of [[50, 60], [110, 60]] as const) {
          g.fillStyle = "#f5c9a0";
          g.beginPath(); g.arc(hx, hy, 22, 0, Math.PI * 2); g.fill();
          g.strokeStyle = "#241726"; g.lineWidth = 4; g.beginPath(); g.arc(hx, hy, 22, 0, Math.PI * 2); g.stroke();
          g.fillStyle = "#f5c9a0"; g.fillRect(hx - 8, 70, 16, 50);
          g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(hx - 8, 70, 16, 50);
        }
        g.restore();
      },
      x, y: 1.45, z: z + 0.2, w: 0.4, h: 0.35, soft: false,
    });
  } else if (kind === "CUP") {
    // v2: back-row players face NORTH (backs to camera) — a cup at z+0.2
    // would float in front of their backs; move it to the player's right
    // side, slightly toward the machine, so it reads as held at the side.
    const backRow = !crowdSide(k);
    out.fx.push({
      key: `crowd|cup|${k % 2}`, cw: 120, ch: 140,
      draw: (p) => {
        const g = p.g;
        g.save();
        g.fillStyle = "#c0353a";
        g.beginPath(); g.moveTo(25, 50); g.lineTo(95, 50); g.lineTo(88, 130); g.lineTo(32, 130); g.closePath(); g.fill();
        g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
        g.fillStyle = "#e8c45a";
        g.beginPath(); g.ellipse(60, 48, 22, 8, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = "#8a6a10"; g.lineWidth = 2; g.stroke();
        g.restore();
      },
      x: backRow ? x + 0.38 : x + 0.15, y: 0.95, z: backRow ? z - 0.05 : z + 0.2, w: 0.24, h: 0.28, soft: false,
    });
  }
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void mix; void D0; void SHOTS; void easeOutBack;
  void HE_W; void STOPPED; void JAKE_W; void ELEVEN_W; void PLAYING_W;
  void IN1895_W; void SEEMED_W; void DECIDES_W; void THEATER_W; void RIGGED_W;
  void MILLION_W; void ALMOST_W; void DIFF_W; void IN2009_W; void KEPT_W;
  void ONE_MORE_W; void THE_ONE_W; void TRICK_W; void FOREVER_W; void WORST_W;
  void HIGH_W; void LOSING_W; void COINS_W; void LENA_W; void WINNING_W;
  void KEEPS_W; void PLAYING2_W; void NEXT_W; void SUBSCRIBE; void SHARE_LAST;
  void CAMP; void TABLE_POS; void CHAIR_POS; void TENT_POS; void CALENDAR_POS;
  void SURFACE; void TEXAS; void MOUTH; void JAKE_HOME; void MACHINE_POS;
  void STOOL_POS; void FEY_HOME; void BELL_POS; void CLARK_HOME; void MRI_POS;
  void MONITOR_POS; void SKINNER_HOME; void SKINNER_BOX; void STRIP_POS;
  void SCALE_POS; void VAULT_POS; void LENA_POS;
  void neonAt; void bellAt;
  const jk = jakeAt(f), ln = lenaAt(f), fy = feyAt(f), ck = clarkAt(f), sk = skinnerAt(f);
  const jakeHere = jakeVisible(f), lenaHere = lenaVisible(f), feyHere = feyVisible(f);
  const clarkHere = clarkVisible(f), skinnerHere = skinnerVisible(f);
  const crowd = (n: number, cheer: boolean, exprs: Expr[]) => {
    for (let k = 0; k < n; k++) {
      const [x, z] = crowdAt_pos(k);
      crowdMember(cam, f, out, k, x, z, exprs[k % exprs.length]);
      crowdPropFx(f, out, k, x, z, cheer);
    }
  };
  switch (id) {
    case 1: { // HOOK: LOW CU — JAKE BIG, BACK to camera, head turned 3/4 so
      // the face still reads (hook gate: 60-70%+); his right arm REACHES to
      // the SPIN button (narasi "He pressed the button" — v1 tangannya
      // menggantung, itu cacat aksi); reels spin behind-left of him.
      if (jakeHere) jake(cam, t, f, out, f < 40 ? "neutral" : "grin", jk.x, jk.z, 2900, false, jk.y, false, { look: 0.85, reach: 1, reachHand: REACH_S1 });
      spinButtonFx(f, out);
      reelFx(f, out);
      break;
    }
    case 2: { // MEDIUM 3/4 — JAKE on the stool, BACK to camera (full back,
      // no dialog); reels stop losing; crowd behind faces their machines.
      if (jakeHere) jake(cam, t, f, out, f < 170 ? "neutral" : "nervous", jk.x, jk.z, 2900, false, jk.y, false, { look: 0 });
      reelFx(f, out);
      spinButtonFx(f, out); // the red SPIN button is an Fx card (no 3D double)
      coinCupFx(f, out, 3); // thinning stack: 3 coins left
      crowd(8, false, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 3: { // WIDE -> MEDIUM saloon: FEY assembles the Liberty Bell
      if (feyHere) fey(cam, t, f, out, f < 350 ? "neutral" : "grin", fy.x, fy.z, 2960, fy.y);
      break;
    }
    case 4: { // MACRO button -> RNG chip cutaway -> slow puppet reels
      if (f < 485) {
        spinButtonFx(f, out); // macro: the finger IS the action; JAKE's body stays out of the macro frame
      } else if (f < 530) {
        chipFx(f, out);
      } else {
        if (jakeHere) jake(cam, t, f, out, "neutral", jk.x, jk.z, 2900, false, jk.y, false, { look: 0 });
        reelFx(f, out);
        spinButtonFx(f, out);
      }
      break;
    }
    case 5: { // HIGH — giant virtual reel strip running north-south, JAKE small at its far end
      stripFx(f, out);
      if (jakeHere) jake(cam, t, f, out, "neutral", jk.x, jk.z, 2900, false, jk.y);
      break;
    }
    case 6: { // CU reel window 7-7-cherry -> CU JAKE's tense face
      if (f < 847) {
        reelFx(f, out);
        spinButtonFx(f, out);
      } else {
        reelFx(f, out); // the machine stays behind him in the CU
        if (jakeHere) jake(cam, t, f, out, "shock", jk.x, jk.z, 2900, false, jk.y, false, { look: 0.85 });
      }
      break;
    }
    case 7: { // OTS CLARK -> monitor glow -> patient in the tube
      if (f < 1029) {
        if (clarkHere) clark(cam, t, f, out, "neutral", ck.x, ck.z, 2970, ck.y);
        monitorFx(f, out);
      } else {
        patientFx(f, out);
      }
      break;
    }
    case 8: { // CLOSE-UP dialog JAKE (lip-sync) — head turned 3/4 so the
      // talking mouth still reads; body stays facing the machine. At the end
      // of the dialog (f1160-1183, leverAt) his right arm extends to press
      // SPIN again (the clunk SFX lands on this press). NO lever — modern
      // video slots have none (parent brief + REFERENCES.md) — only the
      // Liberty Bell (S3) has one. The SFX clunk at the end of S8 lands on
      // the SPIN press instead (noted minor in PROGRESS.md).
      if (jakeHere) jake(cam, t, f, out, "grin", jk.x, jk.z, 2900, false, jk.y, false, { look: 0.85, reach: leverAt(f), reachHand: REACH_S8 });
      spinButtonFx(f, out); // the button must exist for the press to land on
      break;
    }
    case 9: { // WIDE Skinner lab — pigeon pecks the lever, SKINNER notes it
      if (skinnerHere) skinner(cam, t, f, out, "neutral", sk.x, sk.z, 2980, sk.y);
      pigeonFx(f, out);
      break;
    }
    case 10: { // MEDIUM push-in — brass scale + trembling gauge + pulsing brain
      // JAKE is NOT placed here: the scale table fills this shot's frame
      // (he sits 4.6 m off-axis — out of frame, verified by brute-force).
      gaugeFx(f, out);
      brainFx(f, out);
      break;
    }
    case 11: { // WIDE casino — machine erupts (LDW), coin rain, cup nearly empty
      // JAKE, back to camera, raises his right arm half-cheering once the
      // coins start falling (f1590); the crowd behind cheers at their machines.
      const raiseK = f < 1590 ? 0 : 0.8 * smooth((f - 1590) / 20);
      if (jakeHere) jake(cam, t, f, out, f < 1650 ? "grin" : "nervous", jk.x, jk.z, 2900, false, jk.y, false, { look: 0, raise: raiseK });
      reelFx(f, out);
      spinButtonFx(f, out);
      coinRainFx(f, out);
      coinCupFx(f, out, 1); // nearly empty: 1 coin left (the irony)
      crowd(8, true, ["grin", "laugh", "grin", "smile"]);
      break;
    }
    case 12: { // MEDIUM TWO-SHOT — LENA dialog (lip-sync), wallet + 3 coins
      // JAKE seated beside her, BACK to camera, head BOWED (pained — he
      // looks down, no face needed); LENA faces the camera as in v1.
      if (jakeHere) jake(cam, t, f, out, "pained", jk.x, jk.z, 2900, false, jk.y, false, { look: 0, bow: 1 });
      if (lenaHere) lena(cam, t, f, out, "stern", ln.x, ln.z, 2950, ln.y);
      walletFx(f, out);
      break;
    }
    case 13: { // HIGH WIDE — casino floor from above, rows + players
      if (jakeHere) jake(cam, t, f, out, "neutral", jk.x, jk.z, 2900, false, jk.y, false, { look: 0 });
      crowd(10, false, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 14: { // FINALE golden CU — JAKE, BACK to camera (v2: punggung penuh,
      // tanpa dialog — senyum sadar S14 kini hanya lewat VOICE + cahaya
      // golden; lihat PROGRESS.md, trade-off yang dicatat) + CTA VOICE (no UI)
      if (jakeHere) jake(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", jk.x, jk.z, 2900, false, jk.y, false, { look: 0 });
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
