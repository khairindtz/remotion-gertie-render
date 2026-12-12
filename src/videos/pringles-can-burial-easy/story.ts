// Video 133 Pringles Can Burial — "Buried in His Own Chip Can" (Fredric Baur).
// 1080x1920, 30fps, TOTAL 1721 frame (57,343 dtk, segments.json).
// 20 shot, median 86f = 2,87 dtk (gaya Ricks), carry duo+kaleng merah tiap
// batas, smooth smootherstep/sineInOut, hold creeping, rest akhir.
// Zona: STORE (0,0) lorong snack | LAB (-30,0) | HOME (-30,25) |
// STORE-EXT (0,25) fasad+ mobil | CEMETERY (30,0). Kaleng merah generik
// (ORIGINAL, tanpa logo merek besar) = prop hero 3D di semua zona kunci.
// Duo Tommy+Raka 2.98D selalu; Baur = fritz slot (jas lab putih).
// Dialog lip-sync: Raka S1/S4/S7/S10/S13, Tommy S3/S6/S9/S12.
import { lowAngle, pushIn3d, orbit3d, craneUp, anglePlan } from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 1721;
export const D0 = 0;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export type CharDef = { name: string; body: string; legs: string; shoes: string; skin: string;
  hat: "peaked" | "pickelhaube" | "quiff" | "cap" | "hair" | "none"; hatColor: string;
  hair?: string; mustache?: string; brow: string; browThick: number; buttons?: string;
  pocket?: string; scale: number };
export const CHARACTERS: Record<string, CharDef> = {
  tommy: { name: "Tommy", body: "#0E7C86", legs: "#26355D", shoes: "#3B2F2F", skin: "#FFE0BD",
    hat: "cap", hatColor: "#26355D", brow: "#4E342E", browThick: 0.03, scale: 1.0 },
  raka: { name: "Raka (lead)", body: "#E4572E", legs: "#33415C", shoes: "#3B2F2F", skin: "#FFD9B0",
    hat: "quiff", hatColor: "#241a12", hair: "#241a12", brow: "#241a12", browThick: 0.04, scale: 0.97 },
  fritz: { name: "Fredric Baur", body: "#F4F1E8", legs: "#5A5E55", shoes: "#2A2320", skin: "#FFE0BD",
    hat: "hair", hatColor: "#8D8D8D", hair: "#8D8D8D", mustache: "#8D8D8D",
    brow: "#6E6E6E", browThick: 0.03, buttons: "#B08D3E", scale: 1.0 },
  british: { name: "Shopper crowd", body: "#4A7FB5", legs: "#33415C", shoes: "#3B2F2F", skin: "#FFE0BD",
    hat: "cap", hatColor: "#7A4A2B", brow: "#4E342E", browThick: 0.03, scale: 0.95 },
  german: { name: "Family crowd", body: "#7A5C9E", legs: "#3E3A50", shoes: "#2A2320", skin: "#FFD9B0",
    hat: "hair", hatColor: "#4E342E", hair: "#4E342E", brow: "#4E342E", browThick: 0.03, scale: 0.95 },
  general: { name: "Unused", body: "#3A3F4A", legs: "#2A2E35", shoes: "#1A1A1A", skin: "#FFE0BD",
    hat: "cap", hatColor: "#2A2E35", brow: "#EEEEEE", browThick: 0.05, scale: 1.05 },
};
export const charDef = (id: string): CharDef => {
  const c = CHARACTERS[id];
  if (!c) throw new Error(`CharDef tidak dikenal: "${id}"`);
  return c;
};
export const SLOTS: { pos: V3; rotY: number }[] = [
  { pos: [-0.6, 0, 0], rotY: 0.2 }, { pos: [0.6, 0, 0], rotY: -0.2 },
  { pos: [-2, 0, -1], rotY: 0.3 }, { pos: [2, 0, -1], rotY: -0.3 },
];
export type CastMember = { who: string; action: string; pos?: V3; rotY?: number; scale?: number };
export const CAST: Record<number, CastMember[]> = Object.fromEntries(
  Array.from({ length: 14 }, (_, i) => [i + 1, [
    { who: "raka", action: "talk" }, { who: "tommy", action: "listen" },
  ]]));
export const castFor = (id: number): (CastMember & { pos: V3; rotY: number })[] =>
  (CAST[id] ?? []).map((m, i) => { charDef(m.who); const s = SLOTS[i % 4];
    return { ...m, pos: m.pos ?? s.pos, rotY: m.rotY ?? s.rotY }; });

// Zona dunia
export const STORE: V3 = [0, 0, 0];
export const LAB: V3 = [-30, 0, 0];
export const HOME: V3 = [-30, 0, 25];
export const EXT: V3 = [0, 0, 25];
export const CEM: V3 = [30, 0, 0];
export const SIGN_X = -70; export const GATE_X = -30; export const FLAG_X = 30; export const FLAG_Z = 10;
export const ARSENAL_X = 28; export const CAMP: [number, number] = [0, 0];
export const TABLE_POS: [number, number] = [-30, 0];
export const BALL_HOME: V3 = [30, 0, 0.8];

// Beat frames (segments.json)
export const SILENT_W = 12;
export const FRITZ_W = 357; export const FRITZ_END = 523;
export const TOMMY_S3_W = 250; export const TOMMY_S3_END = 350;
export const TOMMY_S6_W = 655; export const TOMMY_S6_END = 748;
export const RAKA1_W = 1525; export const RAKA1_END = 1625;
export const TOMMY_S8_W = 1420; export const TOMMY_S8_END = 1517;
export const RAKA2_W = 1137; export const RAKA2_END = 1268;
export const SHAKE_W = 1205; export const SLIP_W = 9999; export const SLAM_W = 9999;
export const BOOM1 = 9999; export const BOOM2 = 9999; export const BOOM3 = 9999;
export const STING_S8 = 1525; export const SUBSCRIBE = 1633; export const SHARE_LAST = 1710;
export const BULB_W = 0; export const PURPLE_W = FRITZ_W; export const CAPTAIN_END = FRITZ_END;
export const WAKE_W = RAKA1_W; export const WELDER_END = RAKA2_END;
export const SECRET_W = 1525; export const CANCEL_W = 1633;
export const CTA = SUBSCRIBE; export const TODAY = SHARE_LAST; export const DAY_LAST = SHARE_LAST;

export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const rainAt = (_f: number): number => 0;
export const candleAt = (f: number): number => 0.9 + 0.1 * Math.sin(f * 0.2);
export const fireAt = candleAt; export const furnaceAt = candleAt; export const emberAt = candleAt;
export const snowAt = (_f: number): number => 0;
export const artyAt = (_f: number, _i: number): number => 0;
export const ballAt = (_f: number) => ({ x: 30, y: 0, z: 0.8 });
// Lip-sync windows persis segmen dialog
const RAKA_TALK: [number, number][] = [[12, 110], [357, 523], [755, 887], [1137, 1268], [1525, 1625]];
const TOMMY_TALK: [number, number][] = [[250, 350], [655, 748], [1037, 1129], [1420, 1517]];
export const rakaTalking = (f: number) => RAKA_TALK.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number) => TOMMY_TALK.some(([a, b]) => f >= a && f < b);
export const fritzTalking = (_f: number) => false;
export const talkAt = (f: number): number =>
  (rakaTalking(f) || tommyTalking(f)) ? 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS))) : 0;
export const fadeAt = (f: number): number => f < 1697 ? 0 : smooth((f - 1697) / 24);
export const scanAt = (_f: number): number => 0;
export const scanOn = (_f: number): boolean => false;
export const vanishAt = (_f: number): number => 0;
export const matU = (_f: number): number => -1;
export const wipeLy = (_f: number): number => 0;
export const neuronFadeAt = (_f: number): number => 0;
export const oxygenAt = (_f: number): number => 0;
export const memoryAt = (_f: number): number => 0;
export const flowAt = (_f: number): number => 0;
export const sliceAt = (_f: number): number => 0;
export const BURST_FRAMES: number[] = [];
export const helmetAt = (_f: number): number => 0;
export const copyWakeAt = (_f: number): number => 0;
export const swayAt = (f: number): number => Math.sin(f * 0.05);
export const neonAt = (f: number): number => 0.9 + 0.1 * Math.sin(f * 0.05);
export const coalAt = (_f: number): number => 1;
export const smokeAt = (_f: number): number => 0;
export const steamAt = (_f: number): number => 0;
export const shovelAt = (f: number, start: number): number => ((f - start) % 40) / 40;
export const chairBurnAt = (_f: number): number => 0;
export const chairFallAt = (_f: number, _k: number): number => 0;
export const duckAt = (_i: number, _f: number) => ({ x: 0, z: 0, bob: 0 });
export const gullAt = (_i: number, _f: number) => ({ x: 0, y: 0, z: 0, sit: false });
export const waveHeightAt = (_f: number): number => 0;
export const crestAt = (_f: number) => ({ h: 0, x: 0 });
export const troughAt = (_f: number) => ({ d: 0, x: 0 });
export const waveMeetAt = (_f: number): number => 0;
export const oceanPhaseAt = (f: number): number => f / FPS;
export const DUCK_N = 0; export const GULL_N = 0;
export const CROWD_N = 10; export const DECK_CREW_N = 9; export const PIER_CREW_N = 5;

// Posisi per segmen (teleport hanya di cut; jalan kecil di dalam segmen)
const SEG_A = [0, 117, 250, 350, 530, 655, 755, 894, 1037, 1137, 1276, 1420, 1525, 1633, 1721];
export const segAt = (f: number): number => {
  for (let i = 0; i < 14; i++) if (f < SEG_A[i + 1]) return i + 1;
  return 14;
};
// [tommy, raka, baur] xz per segmen
// FIX v6 (verifikasi 12 Des): duo mundur ke z zona+0,95 (dulu 1,7 = terlalu
// dekat kamera, badan kepotong tepi) dan melebar x +-0,58 supaya kaleng
// yang dipegang Raka di tengah tidak menutup Tommy.
const POS: [number, number][][] = [
  [[-0.38, 0.95], [0.38, 0.95], [0, -99]],
  [[-30.38, 0.95], [-29.42, 0.95], [-30, 0.15]],
  [[-0.38, 0.95], [0.38, 0.95], [0, -99]],
  [[-30.38, 0.95], [-29.42, 0.95], [-30, 0.15]],
  [[-30.38, 0.95], [-29.42, 0.95], [-30, 0.15]],
  [[29.42, 0.95], [30.38, 0.95], [0, -99]],
  [[-30.38, 25.95], [-29.42, 25.95], [-30, 25.15]],
  [[-0.38, 25.95], [0.38, 25.95], [0, -99]],
  [[-0.38, 0.95], [0.38, 0.95], [0, -99]],
  [[-0.38, 0.95], [0.38, 0.95], [0, -99]],
  [[29.42, 0.95], [30.38, 0.95], [0, -99]],
  [[29.42, 0.95], [30.38, 0.95], [0, -99]],
  [[29.42, 0.95], [30.38, 0.95], [0, -99]],
  [[29.42, 0.95], [30.38, 0.95], [0, -99]],
];
// Zona posisi mengikuti SHOT (kamera), bukan segmen suara: dulu kamera
// pindah zona di batas shot tapi karakter baru teleport di batas segmen
// -> frame kosong 0,5-1 dtk (t=3 lab kosong, t=8, t=24). Batas shot dan
// peta base sama dengan SHOT_A/BASES di bawah.
const SHOT_A_EARLY = [0, 85, 170, 255, 350, 445, 535, 620, 710, 800, 895, 980, 1065, 1150, 1240, 1325, 1415, 1505, 1590, 1660, 1721];
const BASES_EARLY = [1, 2, 2, 3, 4, 4, 5, 6, 7, 7, 8, 8, 9, 10, 11, 11, 12, 13, 13, 14];
export const baseAtFrame = (f: number): number => {
  for (let i = 0; i < 20; i++) if (f < SHOT_A_EARLY[i + 1]) return BASES_EARLY[i];
  return 14;
};
export type CharState = { x: number; y: number; z: number; mode: string };
const posOf = (who: number, f: number): CharState => {
  const s = baseAtFrame(f), p = POS[s - 1][who];
  const seg = segAt(f);
  // gerak kecil hidup: geser halus ±0,12 m di dalam segmen (bukan jalan mundur)
  const u = (f - SEG_A[seg - 1]) / Math.max(1, SEG_A[seg] - SEG_A[seg - 1]);
  const drift = who === 2 ? 0 : (who === 0 ? -1 : 1) * 0.1 * Math.sin(u * Math.PI);
  return { x: p[0] + drift, y: 0, z: p[1], mode: "stand" };
};
export const tommyAt = (f: number) => posOf(0, f);
export const rakaAt = (f: number) => posOf(1, f);
export const fritzAt = (f: number) => posOf(2, f);
export const generalAt = (_f: number): CharState => ({ x: 0, y: 0, z: -99, mode: "stand" });
export const tommyVisible = (_f: number) => true;
export const rakaVisible = (_f: number) => true;
export const fritzVisible = (f: number) => [2, 4, 5, 7].includes(baseAtFrame(f));
export const generalVisible = (_f: number) => false;
export const walkXAt = (f: number): number => rakaAt(f).x;
export const captainAt = tommyAt; export const welderAt = fritzAt;
export const marcusAt = tommyAt; export const amaraAt = rakaAt;
export const stoneAt = tommyAt; export const hoffmannAt = fritzAt;
export const jakeAt = tommyAt; export const lenaAt = rakaAt;
export const feyAt = tommyAt; export const clarkAt = fritzAt;
export const skinnerAt = tommyAt; export const siffreAt = tommyAt; export const timAt = rakaAt;
export const nelsonAt = tommyAt; export const auditorAt = fritzAt;
export const leoAt = rakaAt; export const alexAt = tommyAt; export const travelerAt = tommyAt;
export const captainVisible = tommyVisible; export const welderVisible = fritzVisible;
export const marcusVisible = tommyVisible; export const amaraVisible = rakaVisible;
export const stoneVisible = tommyVisible; export const hoffmannVisible = fritzVisible;
export const jakeVisible = tommyVisible; export const lenaVisible = rakaVisible;
export const feyVisible = tommyVisible; export const clarkVisible = fritzVisible;
export const skinnerVisible = tommyVisible; export const siffreVisible = tommyVisible;
export const timVisible = rakaVisible; export const nelsonVisible = tommyVisible;
export const auditorVisible = fritzVisible; export const leoVisible = rakaVisible;
export const alexVisible = tommyVisible; export const travelerVisible = tommyVisible;
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: -99, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: -99, mode: "stand" });
export const copyAt = (f: number): CharState => fritzAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: -99, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => fritzAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = 3.4;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;

// Crowd positions per zona (semua 2.98D)
const cyc = (P: [number, number][], i: number) => P[i % P.length];
export const crowdAt_pos = (i: number) => cyc([[-2.3, -3.2], [2.3, -3.2], [-2.2, -5.2], [2.2, -5.2], [-2.1, 2.4], [2.1, 2.4]], i);
export const crowdSide = (i: number) => i % 3 === 1;
export const crowdCard = (i: number) => (i % 2 ? "CUP" : "BTN");
export const parapetBrit_pos = crowdAt_pos;
export const parapetGer_pos = (i: number) => cyc([[-32.6, 24.6], [-27.4, 24.6], [-31.8, 26.8], [-28.2, 26.8]], i);
export const singersGer_pos = (i: number) => cyc([[-2.2, 24.8], [2.2, 24.8], [-3.4, 26.2], [3.4, 26.2], [0, 23.6]], i);
export const giftBrit_pos = (i: number) => cyc([[-0.9, -1.8], [0.9, -1.8], [-2.6, 0.4], [2.6, 0.4]], i);
export const giftGer_pos = (i: number) => cyc([[27.6, -0.6], [32.4, -0.6], [28.4, 2.2], [31.6, 2.2]], i);
export const diggers_pos = giftGer_pos;
export const kickBrit_pos = crowdAt_pos;
export const kickGer_pos = parapetGer_pos;
export const cheer_pos = giftGer_pos;
export const aides_pos = (i: number) => cyc([[-32.8, -0.4], [-27.2, -0.4]], i);
export const sitters_pos = giftGer_pos;
export const guardsBrit_pos = crowdAt_pos;
export const guardsGer_pos = giftGer_pos;
export const deckCrewAt_pos = kickBrit_pos;
export const pierCrewAt_pos = cheer_pos;

export const tommyExpr = (f: number): string => {
  const s = segAt(f);
  return s === 1 ? "shock" : s === 3 || s === 6 || s === 9 ? "stern" : s >= 12 ? "relief" : "grin";
};
export const rakaExpr = (f: number): string => segAt(f) >= 11 ? "smile" : "grin";
export const fritzExpr = (_f: number): string => "smile";
export const generalExpr = (_f: number): string => "neutral";
export const captainExpr = tommyExpr; export const welderExpr = fritzExpr;

// Shots: 20, median 86f=2,87dtk
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "trenches" | "trees" | "climb" | "meet" | "kick" | "hq" | "debate" | "artillery" | "dawn";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
const SHOT_A = [0, 85, 170, 255, 350, 445, 535, 620, 710, 800, 895, 980, 1065, 1150, 1240, 1325, 1415, 1505, 1590, 1660, 1721];
const BASES = [1, 2, 2, 3, 4, 4, 5, 6, 7, 7, 8, 8, 9, 10, 11, 11, 12, 13, 13, 14];
export const SHOTS: ShotDef[] = SHOT_A.slice(0, 20).map((a, i) => ({
  id: i + 1, a, b: SHOT_A[i + 1], light: i >= 17 ? "golden" : "day",
  crowd: "hook", tau: (t: number) => t,
}));
export const BASE: Record<number, number> = Object.fromEntries(BASES.map((b, i) => [i + 1, b]));
export const baseOf = (id: number): number => BASE[id] ?? id;
export const XFADE: Record<number, number> = {};
export const shotAt = (f: number) =>
  SHOTS.find((s) => f >= s.a && f < s.b) ?? [...SHOTS].reverse().find((s) => s.a <= f) ?? SHOTS[0];
export const lightAt = (f: number): Light => f < 1505 ? "day" : "golden";
// FIX v6: TANPA dissolve. Dissolve 6 frame antar-zona = ghosting dobel
// terbukti di frame t=3/8/24/41/50 file 09:06. Hard cut bersih (carry
// duo+kaleng tetap sama di kedua sisi cut).
export const layersAt = (f: number): { id: number; alpha: number }[] =>
  [{ id: shotAt(f).id, alpha: 1 }];
export const BEATS: Beat[] = SHOTS.map((sh, i) => ({ id: sh.id, kind: (i === 0 ? "hook" : i === 19 ? "penutup" : i % 3 === 0 ? "emosi" : "aksi") as Beat["kind"] }));
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const CAMERA_CONCEPT =
  "Satu kamera mengikuti kaleng merah dari lorong snack ke lab, rumah keluarga, toko, dan berakhir diam di makam berbunga.";
export const SHOT_DURATIONS = SHOT_A.slice(1).map((b, i) => b - SHOT_A[i]);
export const CARRY = SHOTS.slice(1).map((sh, i) => ({ boundary: `S${i + 1} -> S${i + 2}`, carry: "duo + kaleng merah berlanjut", kind: "carried", score: 1 }));
export const ANGLE_PLAN = SHOTS.map((sh) => ({ id: sh.id, angle: "varied", move: "smooth glide/push/orbit/tracking", note: "carry onetake", curve: "smootherstep/sineInOut", inFrame: "duo + kaleng merah" }));

export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3,
  look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 50, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
// Kamera per shot: pusat zona segmen, dist ~2,3-3,2 (karakter 60-70%),
// wide reveal sesekali 5-7. az 0 = dari +z.
import { toCamFn } from "./camera3d";
const ZC: Record<number, V3> = { 1: [0, 0, 0.2], 2: [-30, 0, 0.9], 3: [0, 0, 0.2], 4: [-30, 0, 0.9],
  5: [-30, 0, 0.9], 6: [30, 0, 0.4], 7: [-30, 0, 25.9], 8: [0, 0, 25.6], 9: [0, 0, 0.2],
  10: [0, 0, 0.6], 11: [30, 0, 0.8], 12: [30, 0, 0.4], 13: [30, 0, 0.4], 14: [30, 0, 0.4] };
const mk = (i: number) => {
  const a = SHOT_A[i], d = SHOT_A[i + 1] - a, c = ZC[BASES[i]];
  const kind = i % 4;
  if (i === 0) return toCamFn(lowAngle(c, 4.35, 1.05, { azDeg: 0, lookY: 0.9, fov: 50, creep: 0.1 }), a, d);
  if (i === 19) return toCamFn(craneUp(c, 1.6, 3.0, d / 30, { dist: 4.9, azDeg: 8, lookY: 0.8, fov: 50 }), a, d);
  if (kind === 0) return toCamFn(pushIn3d(c, 4.8, 4.2, d / 30, { azDeg: -14, elevDeg: 7, lookY: 0.9, fov: 50 }), a, d);
  if (kind === 1) return toCamFn(orbit3d(c, 4.5, 1.6, 20, d / 30, { startAzDeg: -16, lookY: 0.9, fov: 50 }), a, d);
  if (kind === 2) return toCamFn(lowAngle(c, 4.4, 1.05, { azDeg: 12, lookY: 0.9, fov: 50, creep: 0.12 }), a, d);
  return toCamFn(pushIn3d(c, 5.0, 4.5, d / 30, { azDeg: 10, elevDeg: 12, lookY: 0.95, fov: 50 }), a, d);
};
const CAMS: Record<number, Key[]> = Object.fromEntries(
  Array.from({ length: 20 }, (_, i) => [i + 1, [{ f: SHOT_A[i], s: mk(i) }]]));
export const SHAKES: { f: number; ampPx: number; dur: number; seed: number }[] = [];
export const shakeAt = (_f: number) => ({ x: 0, y: 0 });
export const REST = { a: 1690, b: 1721 };
export const floatEnv = (f: number): number => {
  if (f >= REST.a) return 0;
  if (f >= REST.a - 12) { const u = (f - (REST.a - 12)) / 12; return 1 - u * u * (3 - 2 * u); }
  return 1;
};
export const kickAt = (_t: number) => 0;
export const camAt = (id: number, f: number): Cam => run(CAMS[id], f);
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [{ f: 0, cInf: 0 }];
export const dofAt = (_f: number) => ({ cInf: 0, focus: undefined as ((f: number) => V3) | undefined });
export const focusAt = (id: number, f: number): V3 => camAt(id, f).look;
export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
