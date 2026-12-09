// Our cast as lit flat sprites in the 3D world — EASY-RENDER version for Video 114.
// RAKA (the young geologist, protagonist — yellow hard hat + khaki field vest +
// round glasses, voice Twenty, dialog S3 + S11) + TOMMY (sceptical investor,
// lead host — fedora khaki + field jacket olive + rust scarf, voice briggs,
// dialog S4 + S7 + S14) + THE MINER (fires the shotgun, S5) + DE GUZMAN (head
// geologist, white shirt + white hard hat, no dialog) + 3 FREEPORT INSPECTORS
// (orange vests + white hard hats, S12) + 6+ INVESTORS (S8/S9/S15) + 6 HELIPAD
// ONLOOKERS (S13). ALL people — leads, miners, inspectors, crowds — are the
// SAME 2.98D stickman cards (Kondo 8 Des 2026 ~06:11 WIB: no exceptions, not
// even background). The DRILL CORE, SHOTGUN, GOLD NUGGET, HELICOPTER, HAMMER
// and SOUP SPOON are 3D volumetric (world.ts/buildMine.ts).
// Fx cards: gold glints (S1/S3/S10/S11), tunnel dust (S5/S12), the sprinkling
// hand (S6 insert a). Cards live on the NOINK layer so the world ink pass
// never outlines their quads.
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB): RAKA + TOMMY speak with their own
// voices (Twenty / briggs); lip-sync 4.2 Hz via talkAt() — the mouth is OPEN
// only while they talk, CLOSED otherwise (toon.ts talk opt).
// DUO WAJIB (Kondo 7 Des 2026 ~22:22/22:23/22:25 WIB): TOMMY + RAKA appear in
// EVERY video, their names are SPOKEN, they DEBATE the fact (3 exchanges).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): every character draw is
// wrapped in apply298 v2 (toon.ts) and the pool key carries `|298`.
// TOMMY v3 (fedora + field jacket, DISETUJUI Kondo 7 Des ~23:07 WIB) + RAKA v2
// (quiff) vendored into toon.ts; the geologist outfit is a costume swap on
// the SAME Raka face (skin/quiff/brows unchanged) + the new "helmet" branch.
// KUALITAS REFERENSI — VIDEO ES PUTER: characters are BIG in frame
// (medium/close-up dominant, 60-70% of frame height) — the cameras in story.ts
// sit close for that; the cast here keeps everyone whole and readable at
// those distances. Wajah besar, ekspresi JELAS (tegas/kaget/panik/senyum).
// SKILL stickman-aksi-benda: benda tidak pernah melayang tanpa tangan —
// titik kontak kelihatan (Raka's hand on the core; the miner's hands on the
// shotgun; the sprinkling hand over the core). S18 RAKA + TOMMY stand with
// their BACKS to the camera (full back, heads not turned).
// No text on screen anywhere (the chart numbers are painted world detail;
// the words are VOICE).
import * as THREE from "three";
import {
  Pen, bodyFront, bodySide, bodyBack, fxShadow, fxContact, apply298,
  Outfit, Expr, FrontOpts, SideOpts, BackOpts, mix, TOMMY_MAIN, RAKA, townsfolk,
  fxBurst,
} from "./toon";
import {
  FPS, D0, SHOTS, smooth, clamp01,
  HOOK_END, TODAY, CTA,
  TABLE_POS, CHAIR_POS, OFFICE_POS, CHART_POS, SOUP_POS, HELIPAD,
  RAKA_HOME, TOMMY_HOME,
  rakaAt, tommyAt, minerAt, deguzmanAt, freeportAt,
  rakaVisible, tommyVisible, minerVisible, deguzmanVisible, freeportVisible,
  investorsVisible, heliCrowdVisible,
  INVESTORS, INVESTORS_S9, HELI_CROWD, TUNNEL_MINERS,
  talkAt, rakaTalking, tommyTalking,
  crowdAt_pos, crowdCard, crowdSide, crowdPirate, CROWD_N, CROWD_JOCKEYS,
  HE_W, DOLLARS_W, EVERY_W, ALL_W, RAKA1_W, RAKA1_END, TOMMY1_W, TOMMY1_END,
  IT_W, MINE_W, THEY_W, NEEDLE_W, TOMMY2_W, TOMMY2_END, IN_W, EXPLODED_W,
  THIRTY_W, SEVENTY_W, GEOLOGIST_W, GOLD2_W, RAKA2_W, RAKA2_END, THEN_W,
  ALL2_W, NINE_W, EVERYTHING_W, TOMMY3_W, TOMMY3_END, LUCKILY_W, GONE_W,
  CORES_W, RING_W, LIKE_W, RESTAURANT_W, NEXT_W, SUBSCRIBE, SHARE_LAST,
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
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; } // UPGRADE 1080p: /1280 -> /1920 (uPx = height/1920)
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
/** RAKA (geologist, protagonist) + TOMMY (sceptical investor, lead host) —
 *  the APPROVED character defs, vendored into toon.ts (TOMMY_MAIN v3 +
 *  RAKA v2) + the "helmet" hard-hat branch added for this video (Video 114).
 *  Raka here is the GEOLOGIST: yellow hard hat + khaki field vest + round
 *  glasses, on the SAME Raka face (skin/quiff/brows unchanged). */
const TOMMY_O = TOMMY_MAIN;
/** RAKA GEOLOGIST (Busang field geologist): yellow hard hat, khaki field
 *  vest, round glasses, same face as channel Raka. */
const RAKA_GEO_O: Outfit = {
  jacket: "#b08d4a", pants: "#4a4238", boots: "#3B2F2F",
  hat: "helmet", cap: "#f2c200", skin: "#ffe2c2",
  shirt: "#f7f5ef", buttons: "#d9b45a", shine: true, glasses: true, hair: "#241a12",
};
const RAKA_O = RAKA_GEO_O;
/** DE GUZMAN (head geologist, no dialog — named only by the narration):
 *  white shirt + white hard hat. */
const DEGUZMAN_O: Outfit = {
  jacket: "#f7f5ef", pants: "#3b3f52", boots: "#2a2018",
  hat: "helmet", cap: "#f7f5ee", skin: "#f5c9a0", shirt: "#f7f5ef",
};
/** MINERS (tunnel crew, yellow hard hats, varied work shirts). */
const MINER_O: Outfit[] = [
  { jacket: "#c47f2a", pants: "#3b3f52", boots: "#2a2018", hat: "helmet", cap: "#f2c200", skin: "#ffe2c2", shirt: "#f7f5ef" },
  { jacket: "#5a7a3a", pants: "#3b3f52", boots: "#2a2018", hat: "helmet", cap: "#f2c200", skin: "#f5c9a0", shirt: "#f7f5ef" },
  { jacket: "#7a4a3a", pants: "#3b3f52", boots: "#2a2018", hat: "helmet", cap: "#f2c200", skin: "#ecd0b6", shirt: "#f7f5ef" },
];
/** FREEPORT TEAM (inspectors, orange vests + white hard hats, no dialog). */
const FREEPORT_O: Outfit = {
  jacket: "#e86a2a", pants: "#3b3f52", boots: "#2a2018",
  hat: "helmet", cap: "#f7f5ee", skin: "#ffe2c2", shirt: "#f7f5ef",
};
/** INVESTORS (suits, townsfolk variants from toon.ts). */
const investorOutfit = (v = 0): Outfit => townsfolk(v);
const investorLady = (v = 0): Outfit => {
  const o = townsfolk(v);
  return v % 2 ? { ...o, hat: "bonnet", dress: ["#d9a441", "#c25a7a", "#5a8fc2"][v % 3] } : o;
};

const SWAPS_RAKA = [HE_W / FPS, DOLLARS_W / FPS, EVERY_W / FPS, RAKA1_W / FPS, RAKA1_END / FPS, GEOLOGIST_W / FPS, RAKA2_W / FPS, RAKA2_END / FPS, THEN_W / FPS, LUCKILY_W / FPS, CORES_W / FPS, LIKE_W / FPS, NEXT_W / FPS, SUBSCRIBE / FPS];
const SWAPS_TOMMY = [IT_W / FPS, MINE_W / FPS, THEY_W / FPS, NEEDLE_W / FPS, TOMMY1_W / FPS, TOMMY1_END / FPS, TOMMY2_W / FPS, TOMMY2_END / FPS, TOMMY3_W / FPS, TOMMY3_END / FPS, LUCKILY_W / FPS, NEXT_W / FPS, SUBSCRIBE / FPS];
const SWAPS_MINER = [IT_W / FPS, MINE_W / FPS, THEY_W / FPS, NEEDLE_W / FPS];
const SWAPS_CROWD = [IN_W / FPS, EXPLODED_W / FPS, THIRTY_W / FPS, SEVENTY_W / FPS, NINE_W / FPS, LUCKILY_W / FPS, GONE_W / FPS];

/** RAKA, front-facing unless bo is given (S18: BACK view — full back, head not
 *  turned, gazing at the mine mouth + sunset). `wave` = right arm raised
 *  (S3: holds the core up; S11: core raised to the sky). `talk` = quantized
 *  lip-sync amount (RAKA talks in S3 + S11, Twenty — mouth "O" only while
 *  he talks). */
const raka = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2900, yOff = 0, wave?: number, run = false, bo?: Partial<BackOpts>) => {
  const talk = rakaTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: run ? "march" : "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: run ? f / 6 : fq(f) / 66.7 + 1.11, talk, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: run ? "march" : "stand", talk };
  const bOpts: BackOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_RAKA), phase: fq(f) / 66.7 + 1.11, talk: 0, ...bo };
  out.places.push(person(cam, { i, o: RAKA_O, okey: "rakaGeo" }, x, yOff, z, { side: false, mirror: false, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** TOMMY, front-facing unless bo is given (S18: BACK view beside Raka).
 *  `talk` = quantized lip-sync amount (TOMMY talks in S4 + S7 + S14, briggs). */
const tommy = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2950, yOff = 0, wave?: number, run = false, bo?: Partial<BackOpts>) => {
  const talk = tommyTalking(f) ? talkQ(f) : 0;
  const fo: FrontOpts = { mode: run ? "march" : "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: run ? f / 6 : fq(f) / 66.7 + 2.22, talk, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: run ? "march" : "stand", talk };
  const bOpts: BackOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_TOMMY), phase: fq(f) / 66.7 + 2.22, talk: 0, ...bo };
  out.places.push(person(cam, { i, o: TOMMY_O, okey: "tommy" }, x, yOff, z, { side: false, mirror: false, back: bo !== undefined }, fo, so, bOpts));
  blob(out, x, yOff, z);
};
/** THE MINER (S5, no dialog): fires the shotgun at the tunnel wall (wave=1
 *  = both arms up on the gun); tunnel miners stand deeper in the tunnel. */
const miner = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, k = 0, wave?: number) => {
  const i = 2980 + k;
  const o = MINER_O[k % MINER_O.length];
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_MINER), phase: fq(f) / 66.7 + 3.33, talk: 0, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o, okey: `miner${k % MINER_O.length}` }, x, 0, z, { side: false, mirror: false }, fo, so));
  blob(out, x, 0, z);
};
/** DE GUZMAN (S10-S12, no dialog): head geologist, white shirt + white hard
 *  hat; receives the core from Raka (wave 0.6 = reaching arms). */
const deguzman = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, i = 2990, wave?: number) => {
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_CROWD), phase: fq(f) / 66.7 + 4.44, talk: 0, ...(wave !== undefined ? { wave } : {}) };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: DEGUZMAN_O, okey: "deguzman" }, x, 0, z, { side: false, mirror: false }, fo, so));
  blob(out, x, 0, z);
};
/** FREEPORT INSPECTOR (S12, no dialog): orange vest + white hard hat,
 *  carrying a test case (wave 0.4 = arm down holding the case). */
const freeport = (cam: CamInfo, t: number, f: number, out: Stage, expr: Expr, x: number, z: number, k = 0) => {
  const i = 2995 + k;
  const fo: FrontOpts = { mode: "stand", expr, blink: lidAt(t, i, SWAPS_CROWD), phase: fq(f) / 66.7 + 5.55, talk: 0 };
  const so: SideOpts = { mode: "stand", talk: 0 };
  out.places.push(person(cam, { i, o: FREEPORT_O, okey: `freeport${k}` }, x, 0, z, { side: k % 2 === 0, mirror: false }, fo, so));
  blob(out, x, 0, z);
};
/** one INVESTOR (S8/S9/S15, no dialog): suit + hat, fixed blink 0 + fixed
 *  phase so the texture pool stays stable across frames. */
const investor = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, wave?: number) => {
  const i = 3000 + k;
  const side = k % 4 === 1;
  const mirror = side && x < 0;
  out.places.push(person(cam, { i, o: investorLady(k), okey: `inv${k % 6}` }, x, 0, z, { side, mirror, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, talk: 0, ...(wave !== undefined ? { wave } : {}) }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 7) * 0.37, look: 0 }, 0.95 + (k % 3) * 0.03));
  blob(out, x, 0, z, 0.95);
};
/** one HELIPAD ONLOOKER (S13, no dialog): looks UP at the helicopter
 *  (wave=1 = pointing up at it). */
const heliOnlooker = (cam: CamInfo, f: number, out: Stage, k: number, x: number, z: number, expr: Expr, wave?: number) => {
  const i = 3100 + k;
  out.places.push(person(cam, { i, o: investorOutfit(k + 2), okey: `heli${k % 6}` }, x, 0, z, { side: k % 2 === 0, mirror: false, back: false },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 5) * 0.4, talk: 0, ...(wave !== undefined ? { wave } : {}) }, { mode: "stand", talk: 0 },
    { mode: "stand", expr, blink: 0, phase: 1.11 + (k % 5) * 0.4, look: 0 }, 0.95));
  blob(out, x, 0, z, 0.95);
};

// ---------------- fx cards ----------------
/** gold glint (S1 muzzle + S3/S11 core): a white-gold star flash — the
 *  "aha" sparkle that sells the gold. */
const glintFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  out.fx.push({
    key: `glint|${f % 8}`, cw: 200, ch: 200,
    draw: (p) => fxBurst(p, (f % 24) / 24, "#ffe14d", 4, 20, 90),
    x, y, z, w: 0.35, h: 0.35, soft: false,
  });
};
/** tunnel dust (S5 blast + S12 entry): soft tan puffs, billboarded. */
const dustFx = (f: number, out: Stage, x: number, y: number, z: number, big = false) => {
  out.fx.push({
    key: `dust|${Math.round(f / 6)}|${big ? "big" : "small"}`, cw: 300, ch: 200,
    draw: (p) => {
      const g = p.g;
      g.save();
      for (let i = 0; i < 6; i++) {
        const t = hh(i, 5), bx = 60 + t * 180, by = 120 + (hh(i, 9) - 0.5) * 60;
        const gr = g.createRadialGradient(bx, by, 2, bx, by, 24 + t * 14);
        gr.addColorStop(0, "rgba(200,184,152,0.35)"); gr.addColorStop(1, "rgba(200,184,152,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(bx, by, 24 + t * 14, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    },
    x, y, z, w: big ? 6 : 1.6, h: big ? 4 : 1.0, soft: true,
  });
};
/** the geologist's hand sprinkling gold dust onto the core (S6 insert a):
 *  a sleeve + open hand entering from the top of the frame, gold specks
 *  falling from the fingertips onto the core below. */
const handSprinkleFx = (f: number, out: Stage, x: number, y: number, z: number) => {
  out.fx.push({
    key: `handSprinkle|${Math.round(f / 6)}`, cw: 300, ch: 300,
    draw: (p) => {
      const g = p.g;
      g.save();
      // sleeve (khaki field vest) from the top edge
      g.fillStyle = "#b08d4a";
      g.fillRect(112, 0, 76, 108);
      g.fillStyle = "#8a6a34";
      g.fillRect(112, 100, 76, 10);
      // palm (skin) + ink outline
      g.fillStyle = "#ffe2c2";
      g.beginPath(); g.ellipse(150, 152, 42, 48, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#17121a"; g.lineWidth = 5;
      g.beginPath(); g.ellipse(150, 152, 42, 48, 0, 0, Math.PI * 2); g.stroke();
      // fingers curled in a sprinkling pinch: FILLED skin capsules (v1 drew
      // them as bare strokes, which read as black threads at macro scale)
      g.fillStyle = "#ffe2c2"; g.strokeStyle = "#17121a"; g.lineWidth = 4; g.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        const fx = 128 + i * 22;
        g.beginPath();
        g.moveTo(fx - 6, 190); g.quadraticCurveTo(fx - 7, 214, fx - 5, 230);
        g.lineTo(fx + 5, 230); g.quadraticCurveTo(fx + 7, 214, fx + 6, 190);
        g.closePath(); g.fill(); g.stroke();
      }
      // thumb (filled capsule)
      g.beginPath();
      g.moveTo(110, 160); g.quadraticCurveTo(94, 180, 102, 202);
      g.lineTo(112, 200); g.quadraticCurveTo(106, 180, 118, 168);
      g.closePath(); g.fill(); g.stroke();
      // gold specks falling below the fingertips
      for (let i = 0; i < 8; i++) {
        const sx = 118 + hh(i, 7) * 64, sy = 238 + hh(i, 11) * 48;
        g.fillStyle = "#e8b820";
        g.beginPath(); g.arc(sx, sy, 4, 0, Math.PI * 2); g.fill();
      }
      g.restore();
    },
    // v1 card was 0.5 m — at the S6 macro distance (1.1 m) the palm filled
    // half the frame; 0.28 m is a real hand's scale, centred lower so the
    // specks land just above the core (0.95 m).
    x, y, z, w: 0.28, h: 0.28, soft: false,
  });
};

export const stage = (id: number, t: number, f: number, cam: CamInfo): Stage => {
  const out: Stage = { places: [], fx: [] };
  LNAME = lightAt(f);
  findSun(cam, SUN);
  void smooth; void mix; void D0; void SHOTS; void easeOutBack;
  void HOOK_END; void TODAY; void CTA;
  void TABLE_POS; void CHAIR_POS; void OFFICE_POS; void CHART_POS; void SOUP_POS;
  void HELIPAD; void RAKA_HOME; void TOMMY_HOME;
  void HE_W; void DOLLARS_W; void EVERY_W; void ALL_W; void RAKA1_W;
  void RAKA1_END; void TOMMY1_W; void TOMMY1_END; void IT_W; void MINE_W;
  void THEY_W; void NEEDLE_W; void TOMMY2_W; void TOMMY2_END; void IN_W;
  void EXPLODED_W; void THIRTY_W; void SEVENTY_W; void GEOLOGIST_W; void GOLD2_W;
  void RAKA2_W; void RAKA2_END; void THEN_W; void ALL2_W; void NINE_W;
  void EVERYTHING_W; void TOMMY3_W; void TOMMY3_END; void LUCKILY_W; void GONE_W;
  void CORES_W; void RING_W; void LIKE_W; void RESTAURANT_W; void NEXT_W;
  void SUBSCRIBE; void SHARE_LAST;
  void crowdPirate; void crowdCard; void crowdSide; void CROWD_N;
  const rk = rakaAt(f), tm = tommyAt(f);
  const rakaHere = rakaVisible(f), tommyHere = tommyVisible(f);
  /** the office investors: 6 around the table (S8/S15) or cheering under
   *  the chart (S9). */
  const investors = (spots: [number, number][], exprs: Expr[], waveK = -1) => {
    for (let k = 0; k < spots.length; k++) {
      const [x, z] = spots[k];
      investor(cam, f, out, k, x, z, exprs[k % exprs.length], k === waveK ? 1 : undefined);
    }
  };
  switch (id) {
    case 1: { // HOOK: LOW CU — RAKA BIG (60-70%), eyes wide, aiming the old
      // shotgun at the tunnel wall; gold dust bursts from the muzzle
      // (3D burst in world.ts) + glint star at the muzzle.
      if (rakaHere) raka(cam, t, f, out, "shock", rk.x, rk.z, 2900, rk.y, 0.7);
      glintFx(f, out, rk.x + 0.55, 1.35, rk.z + 0.15);
      break;
    }
    case 2: { // MEDIUM 3/4 — the SAMPLE TABLE; Raka sets the glowing core
      // down (3D core in world.ts); TOMMY behind the table, arms crossed,
      // sceptical; the gold nugget glints beside the core.
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y, 0.5);
      if (tommyHere) tommy(cam, t, f, out, "stern", tm.x, tm.z, 2950, tm.y);
      break;
    }
    case 3: { // MEDIUM TWO-SHOT — DEBATE 1: RAKA dialog (lip-sync, Twenty)
      // holds the core high (wave=1, 3D core at his raised hand), proud;
      // TOMMY arms crossed, sceptical. Gold glint on the core.
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, 1);
      if (tommyHere) tommy(cam, t, f, out, "stern", tm.x, tm.z, 2950, tm.y);
      glintFx(f, out, rk.x + 0.35, 1.55, rk.z + 0.2);
      break;
    }
    case 4: { // MEDIUM — TOMMY dialog (lip-sync, briggs): points at the
      // core (wave=1), shakes his head; RAKA bows his head briefly
      // (nervous).
      if (tommyHere) tommy(cam, t, f, out, "stern", tm.x, tm.z, 2950, tm.y, 1);
      if (rakaHere) raka(cam, t, f, out, "nervous", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 5: { // WIDE TUNNEL — DEFINITION: the miner fires the shotgun at
      // the west wall (wave=1, 3D gun + burst in world.ts); two more
      // miners deeper in the tunnel; Raka + Tommy watch from the mouth.
      if (minerVisible(f)) {
        const mn = minerAt(f);
        miner(cam, t, f, out, "stern", mn.x, mn.z, 0, 1);
        for (let k = 0; k < TUNNEL_MINERS.length; k++) {
          const [mx, mz] = TUNNEL_MINERS[k];
          miner(cam, t, f, out, "neutral", mx, mz, k + 1);
        }
      }
      if (rakaHere) raka(cam, t, f, out, "shock", rk.x, rk.z, 2900, rk.y);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y);
      dustFx(f, out, -2.2, 0.6, -7.5, true);
      break;
    }
    case 6: { // MACRO — THREE TECHNIQUES: (a) the geologist's hand
      // sprinkles gold dust onto the core (hand card + dust), (b) the
      // syringe injects the core (3D prop in world.ts), (c) gold hidden in
      // a cigarette falls into a sample (3D prop in world.ts).
      if (f >= 578 && f < 620) handSprinkleFx(f, out, 5.5, 1.22, 7.0);
      break;
    }
    case 7: { // MEDIUM — TOMMY dialog (lip-sync, briggs) at the mine mouth:
      // laughs + waves dismissively (wave=1); RAKA stands beside him,
      // nervous; layered jungle behind.
      if (tommyHere) tommy(cam, t, f, out, "laugh", tm.x, tm.z, 2950, tm.y, 1);
      if (rakaHere) raka(cam, t, f, out, "nervous", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 8: { // WIDE OFFICE — BRE-X BUYS THE LAND: 6+ investors (all
      // 2.98D) crowd the big table signing the 1993 papers; the rising
      // chart stands behind them (world.ts).
      investors(INVESTORS, ["smile", "grin", "smile", "grin", "smile", "grin"], 2);
      break;
    }
    case 9: { // TRACKING — THE CHART EXPLODES: 3 investors cheer below
      // the rising chart (world.ts tracking camera follows the line).
      investors(INVESTORS_S9, ["grin", "smile", "grin"], 1);
      break;
    }
    case 10: { // LOW TRACKING — HANDOFF: Raka hands the glowing core to
      // de Guzman (white shirt + white hard hat, reaching arms); a stack
      // of other cores behind (world.ts core box).
      if (rakaHere) raka(cam, t, f, out, "neutral", rk.x, rk.z, 2900, rk.y, 0.6);
      if (deguzmanVisible(f)) {
        const dg = deguzmanAt(f);
        deguzman(cam, t, f, out, "neutral", dg.x, dg.z, 2990, 0.6);
      }
      glintFx(f, out, rk.x + 0.3, 1.2, rk.z + 0.2);
      break;
    }
    case 11: { // CLOSE-UP — THE SHOUT: RAKA dialog (lip-sync, Twenty)
      // "They'll name a mountain after me!" — chest out, core raised high
      // (wave=1, 3D core at his raised hand); gold glint on his face.
      if (rakaHere) raka(cam, t, f, out, "grin", rk.x, rk.z, 2900, rk.y, 1);
      glintFx(f, out, rk.x + 0.35, 1.6, rk.z + 0.2);
      break;
    }
    case 12: { // WIDE — FREEPORT ARRIVES: 3 inspectors (white helmets,
      // orange vests) enter the tunnel with test cases; Raka + de Guzman
      // step aside, nervous; the new test core on the table is PLAIN stone
      // (no glint — world.ts swaps the core).
      if (freeportVisible(f)) {
        for (let k = 0; k < 3; k++) {
          const fp = freeportAt(k);
          freeport(cam, t, f, out, k === 0 ? "stern" : "neutral", fp.x, fp.z, k);
        }
      }
      if (rakaHere) raka(cam, t, f, out, "nervous", rk.x, rk.z, 2900, rk.y);
      if (deguzmanVisible(f)) {
        const dg = deguzmanAt(f);
        deguzman(cam, t, f, out, "nervous", dg.x, dg.z, 2990);
      }
      dustFx(f, out, 0, 0.6, -2.5, false);
      break;
    }
    case 13: { // HIGH ANGLE — HELICOPTER: 6 onlookers below the pad look
      // UP (some pointing); the Bell 206 spins its rotor above them
      // (world.ts); the small figure falls from the door (far, no detail).
      if (heliCrowdVisible(f)) {
        for (let k = 0; k < HELI_CROWD.length; k++) {
          const [x, z] = HELI_CROWD[k];
          heliOnlooker(cam, f, out, k, x, z, "shock", k % 2 ? 1 : undefined);
        }
      }
      break;
    }
    case 14: { // MEDIUM TWO-SHOT — DEBATE 3: TOMMY dialog (lip-sync,
      // briggs) admits it (doubt -> understanding, wave 0.6); Raka holds
      // the PLAIN core, head bowed; the empty office behind (tipped chair
      // + scattered papers + fallen chart, world.ts).
      if (tommyHere) tommy(cam, t, f, out, "shock", tm.x, tm.z, 2950, tm.y, 0.6);
      if (rakaHere) raka(cam, t, f, out, "nervous", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 15: { // MEDIUM — LUCKILY/UNLUCKY: 6+ investors crowd the empty
      // table, hands reaching for the falling chart (wave=1); Tommy
      // shrugs beside them (wave 0.5); Raka holds the plain core.
      investors(INVESTORS, ["shock", "shock", "shock", "shock", "shock", "shock"], 0);
      if (tommyHere) tommy(cam, t, f, out, "neutral", tm.x, tm.z, 2950, tm.y, 0.5);
      if (rakaHere) raka(cam, t, f, out, "nervous", rk.x, rk.z, 2900, rk.y);
      break;
    }
    case 16: { // MACRO — MECHANISM: the BIG drill core on the field table
      // (world.ts macro core + hammer smash + fragments + wedding ring).
      // No characters — the smashing hammer IS the action.
      break;
    }
    case 17: { // MACRO — ANALOGY: the steaming soup bowl + golden spoon
      // (world.ts). No characters — the sprinkling hand + steam carry it.
      break;
    }
    case 18: { // FINALE golden CU — RAKA from BEHIND (full back, yellow
      // hard hat, head not turned) gazing at the mine mouth + sunset;
      // TOMMY beside him, also from behind, holding the plain core;
      // CTA VOICE (no UI).
      if (rakaHere) raka(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", rk.x, rk.z, 2900, rk.y, undefined, false, { look: 0 });
      if (tommyHere) tommy(cam, t, f, out, f < SUBSCRIBE ? "neutral" : "smile", tm.x, tm.z, 2950, tm.y, undefined, false, { look: 0 });
      break;
    }
    default: break;
  }
  return out;
};

export type Stage = { places: Place[]; fx: FxPlace[] };
export { FPS };
