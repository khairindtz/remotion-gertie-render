// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 95.
// SELLER (fictional weapons seller, middle-aged: dark blue Han robe + cloth
// headband + red sash) + CHALLENGER (grey robe, hair in a topknot) + HAN FEI
// (philosopher's robe, grey hair + moustache, writing brush) + a CROWD of 12
// market watchers (whole people, backs to the camera, facing the seller) +
// 8 marching SOLDIERS (spear + shield, profile) + 6 CHILDREN listening (S13).
// Fx cards: the mao SPEAR (bronze leaf head + wooden shaft + red tassel) and
// the dun SHIELD (square curved wood + leather + lacquer + bronze boss) —
// crossed above the seller's head (S1), raised (S3/S4), leaning crossed on
// the stall (S7/S8/S13/S14); a big PADLOCK + KEY (S11, the contradiction as
// objects); a bamboo SCROLL (S10); pointing hands (S5/S6); packing cloth +
// crate (S9); a spear rack close-up (S12).
// Cards live on the NOINK layer so the world ink pass never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): SELLER + CHALLENGER speak with their
// own voices (Briggs / Aria); lip-sync 4.2 Hz via talkAt() — the mouth is OPEN
// only while that character talks, CLOSED otherwise (toon.ts talk opt).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): every character draw is
// wrapped in apply298 v2 (toon.ts, copied unchanged from Video 91/92) and the
// pool key carries `|298`.
// GAYA DUDUK (Kondo 6 Des 2026 ~17:54 WIB): the only seated character is HAN
// FEI (S10) — he sits BACK to the camera on a visible low stool (seat top
// 0.50, contact), facing his desk/scroll; no dialog, so full back, no head
// turn. SELLER stands in every shot (no sitting). The crowd STANDS facing
// the seller (backs to camera).
// SHIELD HONESTY: the dun shield is built from the text description + the
// round rattan/tiger shields in refs 05-08 — a square curved Han dun with
// lacquer + bronze boss, ~60-90 cm PERKIRAAN (see REFERENCES.md / PROGRESS.md).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts,
} from "./toon";
import {
  FPS, SHOTS, smooth, clamp01,
  SELLER_HOME, STALL_POS, CHALLENGER_HOME, HANFEI_HOME, LOCK_TABLE, RACK_POS, DESK_POS,
  sellerAt, challengerAt, hanfeiAt,
  sellerVisible, challengerVisible, hanfeiVisible,
  jakeAt, lenaAt, feyAt,
  jakeVisible, lenaVisible, feyVisible,
  reelOff, chipAt, bellAt, leverAt, peckAt, monitorAt, needleAt, brainGlowAt,
  coinRainAt, neonAt,
  talkAt, jakeTalking, lenaTalking, sellerTalking, challengerTalking,
  crowdAt_pos, crowdCard, CROWD_N, SOLDIER_N, soldierAt_pos, soldierMarch,
  HOOK_END, JAKE_W, ELEVEN_W, PLAYING_W, IN1895_W, SEEMED_W, DECIDES_W,
  THEATER_W, RIGGED_W, MILLION_W, ALMOST_W, DIFF_W, IN2009_W, KEPT_W,
  ONE_MORE_W, THE_ONE_W, TRICK_W, FOREVER_W, WORST_W, HIGH_W, LOSING_W,
  COINS_W, LENA_W, WINNING_W, KEEPS_W, PLAYING2_W, NEXT_W, SUBSCRIBE, SHARE_LAST,
  SELLER_D1_A, SELLER_D1_B, SELLER_D2_A, SELLER_D2_B, CHALL_D_A, CHALL_D_B,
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
/** SELLER (fictional weapons seller, middle-aged): DARK BLUE Han robe
 *  (cross-collar, wide sleeves) + red sash + cloth headband (hair) + dark
 *  trousers. Refs 13-14 (hanfu group, cross-collar + sash). */
const SELLER_O: Outfit = { jacket: "#24365e", pants: "#2a2a3a", boots: "#2a2018", hat: "hair", hair: "#2a1a10", skin: "#f5c9a0", sash: "#c0353a", belt: "#8a6a42", moustache: "#3a2a1a" };
/** CHALLENGER (fictional, from the crowd): GREY robe + hair in a topknot
 *  (bunFx card) + dark trousers. */
const CHALLENGER_O: Outfit = { jacket: "#6a6a72", pants: "#3a3f4a", boots: "#5a3b2a", hat: "hair", hair: "#3a2a1a", skin: "#ecd0b6" };
/** HAN FEI (philosopher, 3rd c. BCE): GREY-BLUE philosopher's robe + grey
 *  hair + moustache, writing with a brush (prop "write"). */
const HANFEI_O: Outfit = { jacket: "#4a5568", pants: "#3a3f4a", boots: "#2a2018", hat: "hair", hair: "#8a8a8a", skin: "#f5c9a0", moustache: "#6a6a6a" };
/** SOLDIER (Warring States infantry): LEATHER-BROWN armour robe + red sash
 *  + dark trousers, spear + shield carried (Fx cards in S12). */
const SOLDIER_O: Outfit = { jacket: "#6a4a30", pants: "#3a3f4a", boots: "#2a2018", hat: "hair", hair: "#1a1a10", skin: "#e8c8a0", sash: "#a03028" };
/** market crowd (Han robes, varied plain colours — refs 13-14): no western
 *  caps/bonnets; hair topknot or cloth headband, robes in muted market tones. */
const CROWD_ROBES = ["#7a3a2a", "#3a6a4a", "#8a6a2a", "#5a4a7a", "#6a5a3a", "#2a5a6a", "#8a4a3a", "#4a6a2a", "#7a5a6a", "#3a4a5a", "#9a6a3a", "#5a3a4a"];
const CROWD_HAIR = ["#1a1a10", "#2a1a10", "#3a2a1a", "#4a4a4a", "#1a1a10", "#5a3b2a"];
const crowdOutfit = (k: number): Outfit => ({
  jacket: CROWD_ROBES[k % CROWD_ROBES.length], pants: "#3a3f4a", boots: "#2a2018",
  hat: "hair", hair: CROWD_HAIR[k % CROWD_HAIR.length], skin: k % 2 ? "#f5c9a0" : "#ecd0b6",
});
/** CHILDREN (S13): smaller robes, bright colours. */
const KID_O: Outfit = { jacket: "#c05a2a", pants: "#3b5b9a", boots: "#5a3b2a", hat: "hair", hair: "#1a1a10", skin: "#f5c9a0", build: "kid" };

const SWAPS_SELLER = [HOOK_END / FPS, JAKE_W / FPS, IN1895_W / FPS, DECIDES_W / FPS, RIGGED_W / FPS, ALMOST_W / FPS, IN2009_W / FPS, TRICK_W / FPS, WORST_W / FPS, LOSING_W / FPS, KEEPS_W / FPS, NEXT_W / FPS, SUBSCRIBE / FPS];
const SWAPS_CHALLENGER = [ALMOST_W / FPS, DIFF_W / FPS];
const SWAPS_HANFEI = [LOSING_W / FPS, COINS_W / FPS];

/** SELLER, front-facing (he stands behind his stall facing his customers =
 *  facing the camera — a seller pitching wares; he does NOT sit, so the
 *  sit/back rule does not apply). `talk` = quantized lip-sync amount. */
const seller = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, yOff = 0) => {
  const talk = sellerTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_SELLER), phase: fq(f) / 66.7 + 1.11, talk };
  const so: SideOpts = { mode: "stand", talk };
  out.places.push(person(cam, { i, o: SELLER_O, okey: "seller" }, x, yOff, z, { side: false, mirror: false }, fo, so));
  blob(out, x, yOff, z);
};
/** CHALLENGER, front-facing, topknot bun. `talk` = quantized lip-sync amount. */
const challenger = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, yOff = 0) => {
  const talk = challengerTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_CHALLENGER), phase: fq(f) / 66.7 + 2.22, talk };
  const so: SideOpts = { mode: "stand", talk };
  out.places.push(person(cam, { i, o: CHALLENGER_O, okey: "challenger" }, x, yOff, z, { side: false, mirror: false }, fo, so));
  blob(out, x, yOff, z);
  bunFx(f, out, x, yOff, z);
};
/** HAN FEI, seated BACK to camera on his low stool (v2 sit rule: he faces
 *  his desk/scroll, punggung ke kamera; no dialog — full back, look 0).
 *  The brush is his "write" prop — drawn by bodyFront "sit" only when facing
 *  the camera, so here the brush is an Fx card on the desk (brushFx). */
const hanfei = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2960, yOff = 0) => {
  const bo: BackOpts = { mode: "sit", expr, blink: lidAt(t, i, SWAPS_HANFEI), phase: fq(f) / 66.7 + 3.33, look: 0 };
  const fo: FrontOpts = { mode: "sit", expr, blink: lidAt(t, i, SWAPS_HANFEI), phase: fq(f) / 66.7 + 3.33, talk: 0 };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: HANFEI_O, okey: "hanfei" }, x, yOff, z, { side: false, mirror: false, back: true }, fo, so, bo));
  blob(out, x, yOff, z);
};
/** one crowd member: fixed blink 0 + fixed phase so the texture pool stays
 *  stable across frames. BACK view (faces the seller, north) — bodyBack
 *  stand, look 0 (v2: watchers face the action, not the camera). */
const crowdMember = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, scale = 1, kid = false) => {
  const i = 3000 + k;
  out.places.push(person(cam, { i, o: kid ? KID_O : crowdOutfit(k), okey: kid ? `kid${k % 3}` : `crowd${k % 12}` }, x, 0, z, { side: false, mirror: false, back: true },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0 }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, scale));
  blob(out, x, 0, z, scale);
};
/** one marching soldier (S12): profile, bodySide "march", moving west->east
 *  along the street (faces +x, the direction of march). */
const soldier = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number) => {
  const i = 3100 + k;
  const fo: FrontOpts = { mode: "stand", expr: "neutral", blink: 0, phase: 1.11 + k * 0.37, talk: 0 };
  const so: SideOpts = { mode: "march", phase: soldierMarch(f) + k * 0.5, stride: 0.9, talk: 0 };
  out.places.push(person(cam, { i, o: SOLDIER_O, okey: `soldier${k % 2}` }, x, 0, z, { side: true, mirror: false }, fo, so));
  blob(out, x, 0, z);
};

// ---------------- fx cards ----------------
/** CHALLENGER's hair topknot (sanggul): small dark bun on top of his head. */
const bunFx = (f: number, out: Stage, x: number, yOff: number, z: number) => {
  void f;
  out.fx.push({
    key: "bun", cw: 100, ch: 100,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#3a2a1a";
      g.beginPath(); g.arc(50, 50, 26, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.beginPath(); g.arc(50, 50, 26, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = "#1a1a10"; g.lineWidth = 3;
      g.beginPath(); g.arc(50, 50, 16, 0.3, 2.4); g.stroke();
      g.beginPath(); g.arc(50, 50, 16, 3.4, 5.6); g.stroke();
      g.restore();
    },
    x, y: yOff + 1.44, z: z + 0.02, w: 0.16, h: 0.16, soft: false,
  });
};
/** draw a mao spear centred at (cx, cy), length `len`, angle `ang` (0 =
 *  vertical, tip up), in canvas units. Bronze leaf head (refs 01-03: leaf
 *  shape, 16-25 cm) + wooden shaft + red tassel under the head (ref 04). */
const drawSpearAt = (g: CanvasRenderingContext2D, cx: number, cy: number, len: number, ang: number) => {
  g.save();
  g.translate(cx, cy); g.rotate(ang);
  const shaftW = Math.max(6, len * 0.022);
  // shaft (wood, warm brown with a darker edge)
  g.fillStyle = "#8a6a42"; g.fillRect(-shaftW / 2, -len * 0.32, shaftW, len * 0.82);
  g.fillStyle = "#6a4a2a"; g.fillRect(0, -len * 0.32, shaftW / 2, len * 0.82);
  // bronze leaf head (two curves meeting at a point, socket at the base)
  const hw = len * 0.055, hh = len * 0.17;
  g.fillStyle = "#c8a24a";
  g.beginPath();
  g.moveTo(0, -len / 2);
  g.bezierCurveTo(hw, -len * 0.42, hw * 0.9, -len * 0.34, hw * 0.45, -len * 0.3);
  g.lineTo(hw * 0.3, -len * 0.28); g.lineTo(-hw * 0.3, -len * 0.28); g.lineTo(-hw * 0.45, -len * 0.3);
  g.bezierCurveTo(-hw * 0.9, -len * 0.34, -hw, -len * 0.42, 0, -len / 2);
  g.closePath(); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = Math.max(2, len * 0.008); g.stroke();
  // centre ridge of the leaf
  g.strokeStyle = "#8a6a10"; g.lineWidth = Math.max(2, len * 0.006);
  g.beginPath(); g.moveTo(0, -len / 2 + 4); g.lineTo(0, -len * 0.29); g.stroke();
  // red tassel (horsetail) just under the head
  g.fillStyle = "#c02020";
  g.beginPath();
  g.moveTo(-hw * 0.5, -len * 0.27);
  g.quadraticCurveTo(0, -len * 0.16, -hw * 0.35, -len * 0.12);
  g.quadraticCurveTo(0, -len * 0.2, hw * 0.35, -len * 0.12);
  g.quadraticCurveTo(0, -len * 0.16, hw * 0.5, -len * 0.27);
  g.closePath(); g.fill();
  g.strokeStyle = "#8a1010"; g.lineWidth = Math.max(2, len * 0.005); g.stroke();
  // butt cap
  g.fillStyle = "#6a4a2a"; g.fillRect(-shaftW / 2 - 1, len * 0.48, shaftW + 2, len * 0.02);
  g.restore();
};
/** draw a dun shield centred at (cx, cy), size `s`, angle `ang`. Square,
 *  slightly curved look (shading gradient), lacquered red-brown wood +
 *  leather, gold rim, bronze boss in the middle (refs 05-08 round rattan +
 *  tiger shield inform the boss + lacquer; the SQUARE Han shape is
 *  PERKIRAAN — see REFERENCES.md). */
const drawShieldAt = (g: CanvasRenderingContext2D, cx: number, cy: number, s: number, ang: number) => {
  g.save();
  g.translate(cx, cy); g.rotate(ang);
  const w = s, h = s * 1.2, r = s * 0.12;
  // curved look: left side lighter, right side darker
  const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0);
  gr.addColorStop(0, "#9a3a22"); gr.addColorStop(0.5, "#7a2a1a"); gr.addColorStop(1, "#4a1a10");
  g.fillStyle = gr;
  g.beginPath();
  g.moveTo(-w / 2 + r, -h / 2); g.lineTo(w / 2 - r, -h / 2); g.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  g.lineTo(w / 2, h / 2 - r); g.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  g.lineTo(-w / 2 + r, h / 2); g.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  g.lineTo(-w / 2, -h / 2 + r); g.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  g.closePath(); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = Math.max(3, s * 0.02); g.stroke();
  // plank seams (vertical) + centre rib — the shield is WOOD planks, not a flat board
  g.strokeStyle = "rgba(36,23,38,0.55)"; g.lineWidth = Math.max(2, s * 0.012);
  for (const px of [-w * 0.22, 0, w * 0.22]) {
    g.beginPath(); g.moveTo(px, -h / 2 + s * 0.06); g.lineTo(px, h / 2 - s * 0.06); g.stroke();
  }
  // gold rim (inner frame) + corner studs
  g.strokeStyle = "#c8a24a"; g.lineWidth = Math.max(3, s * 0.025);
  g.strokeRect(-w / 2 + s * 0.08, -h / 2 + s * 0.08, w - s * 0.16, h - s * 0.16);
  g.fillStyle = "#c8a24a";
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) {
    g.beginPath(); g.arc(sx * w * 0.36, sy * h * 0.4, s * 0.045, 0, Math.PI * 2); g.fill();
  }
  // bronze boss (dome) in the middle + ring
  const bg = g.createRadialGradient(-s * 0.04, -s * 0.04, 2, 0, 0, s * 0.15);
  bg.addColorStop(0, "#e8c45a"); bg.addColorStop(1, "#8a6a10");
  g.fillStyle = bg; g.beginPath(); g.arc(0, 0, s * 0.14, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = Math.max(2, s * 0.015); g.beginPath(); g.arc(0, 0, s * 0.14, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = "rgba(200,162,74,0.7)"; g.lineWidth = Math.max(2, s * 0.012);
  g.beginPath(); g.arc(0, 0, s * 0.22, 0, Math.PI * 2); g.stroke();
  g.restore();
};
/** a single spear card (vertical, tip up). */
const spearFx = (f: number, out: Stage, x: number, y: number, z: number, rot = 0, w = 0.5, h = 2.0) => {
  void f;
  out.fx.push({
    key: `spear|${Math.round(rot * 20)}`, cw: 200, ch: 640,
    draw: (p) => { drawSpearAt(p.g, 100, 320, 600, 0); },
    x, y, z, w, h, rot, soft: false,
  });
};
/** a single shield card. */
const shieldFx = (f: number, out: Stage, x: number, y: number, z: number, rot = 0, w = 0.7, h = 0.85, tilt = 0) => {
  void f;
  out.fx.push({
    key: `shield|${Math.round(rot * 20)}|${Math.round(tilt * 10)}`, cw: 300, ch: 360,
    draw: (p) => { drawShieldAt(p.g, 150, 180, 240, 0); },
    x, y, z, w, h, rot: rot + tilt, soft: false,
  });
};
/** spear + shield CROSSED (the "maodun" symbol as objects): one card, the
 *  spear leaning one way, the shield the other, crossing at the centre. */
const crossFx = (f: number, out: Stage, x: number, y: number, z: number, w = 1.5, h = 1.5, sway = 0) => {
  void f;
  out.fx.push({
    key: `cross|${Math.round(sway * 100)}`, cw: 500, ch: 500,
    draw: (p) => {
      const g = p.g;
      g.save();
      // FIX (stills v1): was shield 300 + spear 470 in a 500 canvas — the
      // shield filled the whole card and the spear tip left the frame, so
      // the cross read as one giant red board. Now both fit inside the card.
      drawShieldAt(g, 250, 250, 230, 0.5);
      drawSpearAt(g, 250, 250, 400, -0.5);
      g.restore();
    },
    x, y, z, w, h, soft: false,
  });
};
/** a pointing hand + forearm (crowd / challenger pointing at the weapons).
 *  The arm comes from the bottom of the card, finger toward the top-right
 *  (toward the seller/stall on screen). */
const pointFx = (f: number, out: Stage, x: number, y: number, z: number, rot = 0) => {
  void f;
  out.fx.push({
    key: `point|${Math.round(rot * 10)}`, cw: 200, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // sleeve (robe colour, neutral) + forearm
      g.fillStyle = "#3a4a5a";
      g.beginPath(); g.moveTo(60, 200); g.lineTo(110, 200); g.lineTo(128, 110); g.lineTo(84, 96); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      // hand: fist + extended index finger pointing up-right
      g.fillStyle = "#f5c9a0";
      g.beginPath(); g.arc(112, 88, 26, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.beginPath(); g.arc(112, 88, 26, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "#f5c9a0";
      g.beginPath();
      g.moveTo(128, 70); g.lineTo(168, 30); g.lineTo(178, 40); g.lineTo(146, 82);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.stroke();
      g.restore();
    },
    x, y, z, w: 0.42, h: 0.42, rot, soft: false,
  });
};
/** the bamboo scroll on Han Fei's desk (S10): unrolled, flat on the desk. */
const scrollFx = (f: number, out: Stage) => {
  const dip = peckAt(f);
  out.fx.push({
    key: `scroll|${Math.round(dip * 4)}`, cw: 400, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      // paper + bamboo slat lines
      g.fillStyle = "#f4e8c8"; g.fillRect(10, 20, 380, 160);
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(10, 20, 380, 160);
      g.strokeStyle = "#8a7a5a"; g.lineWidth = 3;
      for (let i = 1; i < 8; i++) {
        g.beginPath(); g.moveTo(10 + i * 48, 20); g.lineTo(10 + i * 48, 180); g.stroke();
      }
      // brush strokes (black, vertical — Han Feizi characters as strokes, no text)
      g.strokeStyle = "#1a1a22"; g.lineWidth = 7; g.lineCap = "round";
      for (let i = 0; i < 5; i++) {
        const bx = 50 + i * 62;
        g.beginPath(); g.moveTo(bx, 50); g.lineTo(bx + 8, 90); g.stroke();
        g.beginPath(); g.moveTo(bx + 18, 55); g.lineTo(bx + 6, 100); g.stroke();
        g.beginPath(); g.moveTo(bx - 6, 120); g.lineTo(bx + 22, 120); g.stroke();
        g.beginPath(); g.moveTo(bx + 10, 125); g.lineTo(bx + 10, 158); g.stroke();
      }
      // the brush tip touching the paper (dips with peckAt)
      g.fillStyle = "#2a2018";
      g.beginPath(); g.ellipse(330, 60 + dip * 8, 8, 14 + dip * 6, 0.4, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    x: 20, y: 0.52, z: -2, w: 1.0, h: 0.5, flat: true, rot: 0, soft: false,
  });
};
/** Han Fei's writing brush (S10): bamboo handle + black bristle, leaning on
 *  the desk edge near his hand. */
const brushFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "brush", cw: 120, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.strokeStyle = "#c8b060"; g.lineWidth = 12; g.lineCap = "round";
      g.beginPath(); g.moveTo(60, 10); g.lineTo(60, 130); g.stroke();
      g.fillStyle = "#1a1a22";
      g.beginPath(); g.moveTo(48, 130); g.quadraticCurveTo(60, 190, 72, 130); g.closePath(); g.fill();
      g.restore();
    },
    x: 20.45, y: 0.62, z: -1.75, w: 0.14, h: 0.24, rot: 0.4, soft: false,
  });
};
/** the big PADLOCK (S11): brass body + steel shackle, on the table. */
const lockFx = (f: number, out: Stage) => {
  const rattle = needleAt(f);
  out.fx.push({
    key: `lock|${Math.round(rattle * 100)}`, cw: 300, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save();
      // shackle
      g.strokeStyle = "#8a8a92"; g.lineWidth = 22; g.lineCap = "round";
      g.beginPath(); g.moveTo(95, 130); g.lineTo(95, 85); g.arc(150, 85, 55, Math.PI, 0); g.lineTo(205, 130); g.stroke();
      g.strokeStyle = "#241726"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(95, 130); g.lineTo(95, 85); g.arc(150, 85, 55, Math.PI, 0); g.lineTo(205, 130); g.stroke();
      // brass body
      const gr = g.createLinearGradient(60, 130, 240, 130);
      gr.addColorStop(0, "#e8c45a"); gr.addColorStop(0.5, "#c89a1a"); gr.addColorStop(1, "#8a6a10");
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(60, 150); g.lineTo(240, 150); g.lineTo(240, 260); g.quadraticCurveTo(240, 280, 220, 280);
      g.lineTo(80, 280); g.quadraticCurveTo(60, 280, 60, 260); g.lineTo(60, 150);
      g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      // keyhole + rivets
      g.fillStyle = "#241726";
      g.beginPath(); g.arc(150, 200, 12, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(144, 208); g.lineTo(156, 208); g.lineTo(152, 240); g.lineTo(148, 240); g.closePath(); g.fill();
      g.fillStyle = "#8a6a10";
      for (const [rx, ry] of [[80, 165], [220, 165], [80, 265], [220, 265]] as const) {
        g.beginPath(); g.arc(rx, ry, 6, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    },
    x: 3.3, y: 1.0, z: -2.5, w: 0.55, h: 0.55, rot: rattle, soft: false,
  });
};
/** the big KEY (S11): slides into the lock (monitorAt = insertion 0..0.7),
 *  then jams — the teeth stop short of the keyhole. */
const keyFx = (f: number, out: Stage) => {
  const ins = monitorAt(f);
  out.fx.push({
    key: `key|${Math.round(ins * 20)}`, cw: 360, ch: 160,
    draw: (p) => {
      const g = p.g;
      g.save();
      // bow (ring handle)
      g.strokeStyle = "#c8a24a"; g.lineWidth = 14;
      g.beginPath(); g.arc(60, 80, 42, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.beginPath(); g.arc(60, 80, 42, 0, Math.PI * 2); g.stroke();
      // shaft
      g.fillStyle = "#c8a24a"; g.fillRect(100, 68, 220, 24);
      g.strokeStyle = "#241726"; g.lineWidth = 3; g.strokeRect(100, 68, 220, 24);
      // teeth (too tall to fit the keyhole — that is the point)
      g.fillStyle = "#c8a24a";
      g.fillRect(250, 92, 18, 34); g.fillRect(290, 92, 18, 26);
      g.strokeStyle = "#241726"; g.lineWidth = 3;
      g.strokeRect(250, 92, 18, 34); g.strokeRect(290, 92, 18, 26);
      g.restore();
    },
    x: 3.75 - ins * 0.22, y: 0.98, z: -2.5, w: 0.55, h: 0.27, soft: false,
  });
};
/** packing props (S9): folded cloth stack + a wooden crate on the stall. */
const packFx = (f: number, out: Stage) => {
  void f;
  out.fx.push({
    key: "packcloth", cw: 240, ch: 160,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#2a4a6a";
      g.beginPath(); g.moveTo(20, 60); g.lineTo(220, 60); g.lineTo(210, 110); g.lineTo(30, 110); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      g.fillStyle = "#3a5a7a";
      g.beginPath(); g.moveTo(30, 110); g.lineTo(210, 110); g.lineTo(200, 145); g.lineTo(40, 145); g.closePath(); g.fill();
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.stroke();
      g.restore();
    },
    x: -0.3, y: 0.95, z: -0.5, w: 0.5, h: 0.33, soft: false,
  });
  out.fx.push({
    key: "packcrate", cw: 200, ch: 180,
    draw: (p) => {
      const g = p.g;
      g.save();
      g.fillStyle = "#8a6a42"; g.fillRect(20, 30, 160, 130);
      g.strokeStyle = "#241726"; g.lineWidth = 4; g.strokeRect(20, 30, 160, 130);
      g.strokeStyle = "#6a4a2a"; g.lineWidth = 6;
      g.beginPath(); g.moveTo(20, 30); g.lineTo(180, 160); g.stroke();
      g.beginPath(); g.moveTo(180, 30); g.lineTo(20, 160); g.stroke();
      g.restore();
    },
    x: 0.55, y: 0.95, z: -0.5, w: 0.4, h: 0.36, soft: false,
  });
};
/** S12b cutaway: a big dun shield + a leaning spear against the rack. */
const rackCloseFx = (f: number, out: Stage) => {
  void f;
  // FIX (stills v1): the rack read as two bare posts with one shield cropped
  // at the frame edge — now two shields + two spears, camera pulled back.
  shieldFx(f, out, -5.35, 1.0, -5.85, 0.1, 0.85, 1.0);
  shieldFx(f, out, -4.7, 0.95, -5.95, -0.12, 0.7, 0.85);
  spearFx(f, out, -4.55, 1.15, -5.9, -0.18, 0.45, 1.9);
  spearFx(f, out, -5.9, 1.1, -5.9, 0.2, 0.4, 1.7);
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void SHOTS; void easeOutBack;
  void ELEVEN_W; void PLAYING_W; void SEEMED_W; void THEATER_W; void MILLION_W;
  void DIFF_W; void KEPT_W; void ONE_MORE_W; void THE_ONE_W; void FOREVER_W;
  void HIGH_W; void COINS_W; void LENA_W; void WINNING_W; void PLAYING2_W;
  void SELLER_HOME; void STALL_POS; void CHALLENGER_HOME; void HANFEI_HOME;
  void LOCK_TABLE; void RACK_POS; void DESK_POS;
  void jakeAt; void lenaAt; void feyAt; void jakeVisible; void lenaVisible; void feyVisible;
  void SELLER_D1_A; void SELLER_D1_B; void SELLER_D2_A; void SELLER_D2_B; void CHALL_D_A; void CHALL_D_B;
  void neonAt; void chipAt; void brainGlowAt; void jakeTalking; void lenaTalking;
  const sl = sellerAt(f), ch = challengerAt(f), hf = hanfeiAt(f);
  const sellerHere = sellerVisible(f), challHere = challengerVisible(f), hanfeiHere = hanfeiVisible(f);
  // skip: crowd members to leave out (a member standing <1 m from the
  // camera reads as a dark smudge, not a person — S7 v2b).
  const crowd = (n: number, exprs: Expr[], kids = false, scale = 1, skip: number[] = []) => {
    for (let k = 0; k < n; k++) {
      if (skip.includes(k)) continue;
      const [x, z] = crowdAt_pos(k);
      crowdMember(cam, f, out, k, x, z, exprs[k % exprs.length], scale, kids);
      if (crowdCard(k) === "POINT" && !kids) pointFx(f, out, x, 1.35, z - 0.25, 0.15);
    }
  };
  switch (id) {
    case 1: { // HOOK: LOW CU — SELLER BIG, spear + shield CROSSED above his
      // head (the hook image: two impossible claims in one frame); crowd
      // behind him. First word "A" at f0.
      if (sellerHere) seller(cam, t, f, out, f < 40 ? "grin" : "laugh", sl.x, sl.z, 2900, sl.y);
      crossFx(f, out, 0, 2.1, -0.05, 1.35, 1.35, reelOff(f, 0));
      crowd(6, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 2: { // WIDE -> MEDIUM — the Chu market: stalls + lanterns +
      // baskets + houses; SELLER at his weapon stall; the crowd (MANY,
      // whole) draws closer.
      if (sellerHere) seller(cam, t, f, out, "neutral", sl.x, sl.z, 2900, sl.y);
      spearFx(f, out, -0.95, 1.15, -1.0, 0.22, 0.4, 1.8);
      spearFx(f, out, 0.95, 1.15, -1.0, -0.2, 0.4, 1.8);
      shieldFx(f, out, -0.55, 1.15, -0.9, 0.15, 0.6, 0.72);
      shieldFx(f, out, 0.55, 1.15, -0.9, -0.15, 0.6, 0.72);
      crowd(8, ["neutral", "grin", "neutral", "smile"]);
      break;
    }
    case 3: { // MEDIUM 3/4 — SELLER dialog 1 (lip-sync): the SHIELD raised
      // high, knocked with his knuckles on the stressed word (bellAt tilt).
      if (sellerHere) seller(cam, t, f, out, "grin", sl.x, sl.z, 2900, sl.y);
      shieldFx(f, out, 0.45, 1.5, 0.15, 0.12, 0.55, 0.68, bellAt(f));
      crowd(4, ["neutral", "grin"]);
      break;
    }
    case 4: { // MEDIUM 3/4 — SELLER dialog 2 (lip-sync): the SPEAR
      // brandished, bronze head gleaming, red tassel (leverAt = tip flash).
      if (sellerHere) seller(cam, t, f, out, "grin", sl.x, sl.z, 2900, sl.y);
      spearFx(f, out, 0.45, 1.5, 0.15, 0.3 + leverAt(f) * 0.1, 0.5, 2.0);
      crowd(4, ["neutral", "grin"]);
      break;
    }
    case 5: { // MEDIUM — the crowd (MANY, whole) leans in, pointing at the
      // spear + shield (coinRainAt = lean amount, drives the point cards);
      // SELLER smiles wide in the middle.
      void coinRainAt;
      if (sellerHere) seller(cam, t, f, out, f < 460 ? "smile" : "laugh", sl.x, sl.z, 2900, sl.y);
      crossFx(f, out, 0, 1.35, -0.7, 1.1, 1.1);
      crowd(8, ["grin", "laugh", "grin", "smile"]);
      break;
    }
    case 6: { // CLOSE-UP — CHALLENGER dialog (lip-sync): one challenger
      // steps forward, points at the spear then the shield.
      if (challHere) challenger(cam, t, f, out, "stern", ch.x, ch.z, 2950, ch.y);
      pointFx(f, out, 1.55, 1.3, 0.5, f < 577 ? 0.1 : -0.15);
      crowd(4, ["neutral", "neutral"]);
      break;
    }
    case 7: { // MEDIUM — SELLER freezes: mouth opens (shock f640-700) then
      // closes; eyes flick spear <-> shield; crowd holds its breath.
      // Spear + shield now lean crossed on the stall.
      const expr: Expr = f < 640 ? "neutral" : f < 700 ? "shock" : f < 730 ? "dazed" : "neutral";
      if (sellerHere) seller(cam, t, f, out, expr, sl.x, sl.z, 2900, sl.y);
      // FIX (stills v1 + brute STRICT): a side cross cannot fit in a 9:16
      // medium at this distance (frame is ~1.2 m wide at the stall) — the
      // seller now steps in FRONT of the stall and the cross stands centred
      // BEHIND him, wings out left/right of his head (same language as S1/S13).
      crossFx(f, out, 0, 1.3, -0.7, 1.0, 1.0);
      // FIX (stills v2b): member k=4 (1.2,2.4) stands 0.9 m dead-ahead of
      // the S7 camera and read as a dark smudge over the frame's corner.
      crowd(10, ["neutral", "neutral", "nervous"], false, 1, [4]);
      break;
    }
    case 8: { // CLOSE-UP (objects) — spear + shield lean crossed, still;
      // SELLER bowed in the background (deadpan beat — the picture is
      // still, the narration talks).
      // FIX (stills v1): centred cross hid the bowed seller — now the
      // weapons lean on the stall's left, seller peeks right of them.
      // x -0.45 (was -0.65): the cross was half-cropped at the left edge.
      crossFx(f, out, -0.45, 1.3, -0.7, 1.0, 1.0);
      if (sellerHere) seller(cam, t, f, out, "dazed", sl.x, sl.z, 2900, sl.y);
      break;
    }
    case 9: { // WIDE — SELLER packs his stall (folding cloth + crate);
      // the crowd drifts away (only 6 stay); afternoon sun (golden).
      if (sellerHere) seller(cam, t, f, out, "neutral", sl.x, sl.z, 2900, sl.y);
      packFx(f, out);
      crowd(6, ["neutral", "neutral"]);
      break;
    }
    case 10: { // MEDIUM — HAN FEI writes Han Feizi at his low desk:
      // seated BACK to camera on his visible stool, bamboo scroll open,
      // brush dipping, warm lantern.
      if (hanfeiHere) hanfei(cam, t, f, out, "neutral", hf.x, hf.z, 2960, hf.y);
      scrollFx(f, out);
      brushFx(f, out);
      break;
    }
    case 11: { // MACRO — the analogy as OBJECTS: big padlock + big key on
      // the table; the key slides in (monitorAt) and jams (needleAt rattle).
      lockFx(f, out);
      keyFx(f, out);
      break;
    }
    case 12: { // MEDIUM + CUTAWAY — soldiers march with spear + shield;
      // hard cut at f1520 to the rack + dun shield close-up.
      if (f < 1520) {
        for (let k = 0; k < SOLDIER_N; k++) {
          const [x, z] = soldierAt_pos(k, f);
          soldier(cam, f, out, k, x, z);
          if (k < 4) spearFx(f, out, x + 0.35, 1.15, z - 0.1, 0.15, 0.35, 1.6);
        }
      } else {
        rackCloseFx(f, out);
      }
      break;
    }
    case 13: { // MEDIUM — old SELLER tells the story to CHILDREN (small,
      // backs to camera, facing him); spear + shield crossed above the stall.
      if (sellerHere) seller(cam, t, f, out, f < 1700 ? "smile" : "smile_closed", sl.x, sl.z, 2900, sl.y);
      crossFx(f, out, 0, 1.85, -0.7, 1.1, 1.1);
      crowd(6, ["smile", "grin", "smile"], true, 0.72);
      break;
    }
    case 14: { // FINALE slow push-in CU — spear + shield crossed under the
      // evening sky, crowd far behind; CTA VOICE (no UI); fade out f1944-1956.
      // FIX (stills v1): w 1.7 filled the frame and cropped the shield on
      // all sides; the front-row crowd members stood ~1 m from the camera
      // and one head read as a giant grey disc at the frame edge. Now the
      // cross is a clean hero shot and the crowd is NOT drawn — they stand
      // behind this camera (the CTA is Miles narration, no character here).
      crossFx(f, out, 0, 1.45, -0.7, 1.1, 1.1);
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
