// Olympic Marathon 1904 — Video 131. 1080x1920 30fps TOTAL 1650 (55,0 dtk;
// voice 53,57 dtk + outro rest). 21 shot median 80f=2,67dtk (Ricks), setup<=4
// (jalan tanah / stadion / kebun apel / finis), carry duo+mobil+medali.
// S1 12-105 S2 112-237 S3 245-371 S4 378-544 S5 552-692 S6 699-842
// S7 850-907 S8 915-1042 S9 1049-1184 S10 1191-1284 S11 1291-1490 S12 1497-1607.
import { lowAngle, highAngle, pushIn3d, toCamFn, trackingSide, orbit3d, craneUp, anglePlan } from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";
export const FPS = 30;
export const TOTAL = 1650;
export const D0 = 0;
export const SIGN_X = -70;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const RAKA_TALK: [number, number][] = [[12, 105], [378, 544], [699, 842], [915, 1042], [1291, 1490]];
const TOMMY_TALK: [number, number][] = [[245, 371], [850, 907], [1191, 1284]];
export const rakaTalking = (f: number) => RAKA_TALK.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number) => TOMMY_TALK.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS))) : 0;
export const fadeAt = (f: number): number => f < 1626 ? 0 : smooth((f - 1626) / 24);
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const fogAt = (_f: number): number => 0;
export const candleAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.35);
export const smokeAt = (_f: number): number => 1;
export const snowAt = (_f: number): number => 1;
export const artyAt = (_f: number, _i: number): number => 0;
export const BALL_HOME: V3 = [0, 0.12, 0];
export const ballAt = (_f: number) => ({ x: 0, y: 0.12, z: 0 });
export const BOOM1 = 9999, BOOM2 = 9999, BOOM3 = 9999;
export const SHAKES: { f: number; ampPx: number; dur: number; seed: number }[] = [{ f: 800, ampPx: 4, dur: 10, seed: 7 }];
const hash01 = (n: number, seed: number) => { const x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); };
export const shakeAt = (f: number): { x: number; y: number } => {
  for (const s of SHAKES) { const d = f - s.f; if (d < 0 || d >= s.dur) continue; const decay = Math.pow(0.55, d);
    return { x: (hash01(d, s.seed) * 2 - 1) * s.ampPx * decay, y: (hash01(d, s.seed + 13) * 2 - 1) * s.ampPx * decay }; }
  return { x: 0, y: 0 };
};
export const REST = { a: 1610, b: 1650 };
export const floatEnv = (f: number): number => f >= REST.a ? 0 : f >= REST.a - 12 ? 1 - smooth((f - (REST.a - 12)) / 12) : 1;
export const BASE_START = [0, 0, 140, 290, 525, 765, 1005, 1165, 1420];
export const baseAtFrame = (f: number): number => { let b = 1; for (let i = 1; i <= 8; i++) if (f >= BASE_START[i]) b = i; return b; };
const lerpKeys = (keys: [number, number][], f: number): number => {
  let x = keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [f0, x0] = keys[i - 1], [f1, x1] = keys[i];
    if (f >= f0 && f <= f1) return x0 + (x1 - x0) * smooth((f - f0) / Math.max(1, f1 - f0)); x = x1; }
  return x;
};
export type CharState = { x: number; y: number; z: number; mode: string };
const TOMMY_X: [number, number][] = [[0, -0.5], [139, -0.5], [140, -1.25], [289, -1.25], [290, -1.35], [524, -1.35], [525, -1.5], [764, -1.5], [765, -1.35], [1004, -1.35], [1005, -1.45], [1164, -1.45], [1165, -1.3], [1419, -1.3], [1420, -0.55], [1649, -0.55]];
const RAKA_X: [number, number][] = [[0, 0.18], [139, 0.18], [140, -0.45], [289, -0.45], [290, -0.55], [524, -0.55], [525, -0.7], [764, -0.7], [765, -0.55], [1004, -0.55], [1005, -0.65], [1164, -0.65], [1165, -0.5], [1419, -0.5], [1420, 0.35], [1649, 0.35]];
export const tommyAt = (f: number): CharState => ({ x: lerpKeys(TOMMY_X, f), y: 0, z: 1.55, mode: "stand" });
export const rakaAt = (f: number): CharState => ({ x: lerpKeys(RAKA_X, f), y: 0, z: 1.65, mode: "stand" });
export const carAt = (f: number): { x: number; z: number; moving: number } => {
  const b = baseAtFrame(f);
  if (b === 1) return { x: 1.6, z: -0.55, moving: 0 };
  if (b === 4) { const u = clamp01((f - 560) / 190); return { x: -5 + 9.0 * glide(u), z: -0.35, moving: u > 0 && u < 1 ? 1 : 0 }; }
  if (b === 8) return { x: -2.6, z: -0.5, moving: 0 };
  return { x: 4.0, z: -0.35, moving: 0 };
};
export const lorzAt = (f: number): CharState => {
  const b = baseAtFrame(f), c = carAt(f);
  if (b === 1 || b === 4) return { x: c.x - 0.15, y: 0.78, z: c.z + 0.1, mode: "sitcar" };
  if (b === 5) { const u = clamp01((f - 765) / 110); return { x: -2.2 + 3.1 * glide(u), y: 0, z: -0.2, mode: u < 1 ? "run" : "stand" }; }
  return { x: 0.9, y: 0, z: -0.2, mode: "stand" };
};
export const hicksAt = (f: number): CharState => {
  const b = baseAtFrame(f);
  if (b === 2) return { x: 0.95, y: 0, z: -0.25, mode: "stand" };
  if (b === 6) { const u = clamp01((f - 1005) / 130); return { x: -0.6 + 1.5 * glide(u), y: 0, z: -0.25, mode: "held" }; }
  if (b === 3) return { x: 0.4, y: 0, z: -0.7, mode: "run" };
  return { x: 1.9, y: 0, z: -0.4, mode: "stand" };
};
export const carvajalAt = (f: number): CharState => {
  const b = baseAtFrame(f);
  if (b === 7) {
    if (f < 1291) return { x: 0.7, y: 0, z: -0.3, mode: "eat" };
    if (f < 1380) return { x: 1.35, y: 0, z: 0.15, mode: "nap" };
    const u = clamp01((f - 1380) / 40); return { x: 0.7 + 1.6 * glide(u), y: 0, z: -0.1, mode: "run" };
  }
  if (b === 8) return { x: 2.3, y: 0, z: 0.1, mode: "nap" };
  return { x: -1.6, y: 0, z: -0.7, mode: "run" };
};
export const aliceAt = (_f: number): CharState => ({ x: 1.75, y: 0, z: -0.15, mode: "stand" });
export const sullivanAt = (_f: number): CharState => ({ x: 2.6, y: 0, z: -0.9, mode: "stand" });
export const tommyExpr = (f: number): string => f < 245 ? "shock" : f < 378 ? "stern" : f < 850 ? "nervous" : f < 1191 ? "shock" : f < 1291 ? "stern" : "laugh";
export const rakaExpr = (f: number): string => f < 915 ? "grin" : f < 1291 ? "relief" : "laugh";
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = string;
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
const BOUNDS = [0, 70, 140, 215, 290, 365, 445, 525, 605, 685, 765, 845, 925, 1005, 1085, 1165, 1245, 1330, 1420, 1510, 1585, 1650];
const BASES = [1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8];
export const SHOTS: ShotDef[] = BOUNDS.slice(0, -1).map((a, i) => ({
  id: i + 1, a, b: BOUNDS[i + 1], light: (i >= 19 ? "golden" : "day") as Light, crowd: "marathon", tau: (t: number) => t,
}));
export const BASE: Record<number, number> = Object.fromEntries(BASES.map((b, i) => [i + 1, b]));
export const baseOf = (id: number): number => BASE[id] ?? 1;
export const XFADE: Record<number, number> = {};
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? [...SHOTS].reverse().find((s) => s.a <= f) ?? SHOTS[0];
export const lightAt = (f: number): Light => f < 1420 ? "day" : "golden";
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  const cur = shotAt(f); const prev = SHOTS[cur.id - 2];
  if (prev && f - cur.a < 6 && cur.a > 0) return [{ id: prev.id, alpha: 1 }, { id: cur.id, alpha: (f - cur.a + 1) / 6 }];
  return [{ id: cur.id, alpha: 1 }];
};
export const SHOT_DURATIONS = SHOTS.map((s) => s.b - s.a);
export const CAMERA_CONCEPT = "Satu kamera menunggangi duo di tepi jalan tanah: mobil Lorz lewat, finis stadion, kebun apel, lalu crane naik di atas medali+mobil+Carvajal tidur.";
export const CARRY = SHOTS.slice(1).map((sh, i) => ({ boundary: `S${i + 1} -> S${i + 2}`, carry: "duo/mobil/medali/jalan berlanjut (onetake)", kind: "carried", score: 1 }));
export const BEATS: Beat[] = SHOTS.map((sh, i) => ({ id: sh.id, kind: (i === 0 ? "hook" : i === 20 ? "penutup" : i % 3 === 0 ? "emosi" : "aksi") as Beat["kind"] }));
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN = SHOTS.map((sh) => ({ id: sh.id, angle: "varied", move: "smooth glide/push/orbit/tracking", note: "carry onetake", curve: "smootherstep/sineInOut", inFrame: "duo + jalan/stadion" }));
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
const mix = (a: Cam, b: Cam, k: number): Cam => ({ pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3, fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k });
const full = (c: Shot): Cam => ({ fov: 38, roll: 0, ...c });
const run = (keys: Key[], f: number) => { let cur = full(keys[0].s(f)); for (let i = 1; i < keys.length; i++) { const k = keys[i]; if (f < k.f) break; cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24))); } return cur; };
const A = BOUNDS;
const C1 = toCamFn(lowAngle([-0.1, 0, 1.1], 3.05, 1.0, { azDeg: -6, lookY: 0.9, fov: 50, creep: 0.08 }), A[0], 70);
const C2 = toCamFn(pushIn3d([0.1, 0, 0.3], 4.7, 3.9, 2.33, { azDeg: 14, elevDeg: 7, lookY: 0.9, fov: 50 }), A[1], 70);
const C3 = toCamFn(orbit3d([-0.1, 0, 0.3], 4.9, 1.5, 26, 2.5, { startAzDeg: -16, lookY: 0.9, fov: 50 }), A[2], 75);
const C4 = toCamFn(pushIn3d([0.3, 0, 0.1], 4.5, 3.7, 2.5, { azDeg: 10, elevDeg: 8, lookY: 0.9, fov: 50 }), A[3], 75);
const C5 = toCamFn(pushIn3d([0, 0, -0.3], 8.4, 7.0, 2.5, { azDeg: -18, elevDeg: 9, lookY: 0.95, fov: 50 }), A[4], 75);
const C6 = toCamFn(orbit3d([0, 0, -0.3], 7.3, 2.2, 24, 2.67, { startAzDeg: -12, lookY: 0.95, fov: 50 }), A[5], 80);
const C7 = toCamFn(highAngle([0.4, 0, -0.5], 9.2, 3.2, { azDeg: 8, lookY: 0.8, fov: 50, creep: 0.1 }), A[6], 80);
const carCam = (a: number, d: number, dist: number, eye: number) => toCamFn(trackingSide((t: number) => { const c = carAt(a + t * FPS); return [c.x, 0, c.z] as V3; }, 1.3, d / 30, { dir: "x", sideDist: dist, side: "right", eyeH: eye, lookY: 0.85, fov: 50, lookAhead: 0.1 }), a, d);
const C8 = carCam(A[7], 80, 4.7, 1.65);
const C9 = carCam(A[8], 80, 4.3, 1.55);
const C10 = toCamFn(pushIn3d([1.6, 0, 0.1], 5.5, 4.5, 2.67, { azDeg: -14, elevDeg: 7, lookY: 0.9, fov: 50 }), A[9], 80);
const C11 = toCamFn(trackingSide((t: number) => { const p = lorzAt(A[10] + t * FPS); return [p.x, 0, p.z] as V3; }, 1.3, 80 / 30, { dir: "x", sideDist: 4.5, side: "right", eyeH: 1.6, lookY: 0.85, fov: 50, lookAhead: 0.1 }), A[10], 80);
const C12 = toCamFn(orbit3d([1.0, 0, 0.1], 4.9, 1.6, 28, 2.67, { startAzDeg: -14, lookY: 0.92, fov: 50 }), A[11], 80);
const C13 = toCamFn(pushIn3d([1.0, 0, 0.1], 4.6, 3.8, 2.67, { azDeg: 12, elevDeg: 7, lookY: 0.92, fov: 50 }), A[12], 80);
const C14 = toCamFn(trackingSide((t: number) => { const p = hicksAt(A[13] + t * FPS); return [p.x, 0, p.z] as V3; }, 1.3, 80 / 30, { dir: "x", sideDist: 4.4, side: "right", eyeH: 1.55, lookY: 0.85, fov: 50, lookAhead: 0.1 }), A[13], 80);
const C15 = toCamFn(orbit3d([0.4, 0, 0.2], 5.1, 1.7, 26, 2.67, { startAzDeg: 14, lookY: 0.9, fov: 50 }), A[14], 80);
const C16 = toCamFn(pushIn3d([0.3, 0, 0.2], 4.9, 4.1, 2.67, { azDeg: -10, elevDeg: 8, lookY: 0.9, fov: 50 }), A[15], 80);
const C17 = toCamFn(pushIn3d([0.4, 0, 0.1], 5.3, 4.5, 2.67, { azDeg: -16, elevDeg: 9, lookY: 0.9, fov: 50 }), A[16], 80);
const C18 = toCamFn(orbit3d([0.2, 0, 0.2], 5.0, 1.6, 28, 3.0, { startAzDeg: -12, lookY: 0.88, fov: 50 }), A[17], 85);
const C19 = toCamFn(trackingSide((t: number) => { const p = carvajalAt(A[18] + t * FPS); return [p.x, 0, p.z] as V3; }, 1.3, 90 / 30, { dir: "x", sideDist: 4.6, side: "right", eyeH: 1.65, lookY: 0.85, fov: 50, lookAhead: 0.1 }), A[18], 90);
const crane = craneUp([0, 0, 0.2], 1.6, 4.2, 5.2, { dist: 7.2, azDeg: 8, lookY: 0.85, fov: 50 });
const C20 = toCamFn((u: number) => crane(u * 0.62), A[19], 75);
const C21 = toCamFn((u: number) => crane(0.62 + u * 0.38), A[20], 65);
const CAMS: Record<number, Key[]> = Object.fromEntries([C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17, C18, C19, C20, C21].map((c, i) => [i + 1, [{ f: A[i], s: c }]]));
export const camAt = (id: number, f: number): Cam => run(CAMS[id], f);
export const keyEnd = (id: number, f: number) => { let e = 0; for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24); return Math.max(f, e); };
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [{ f: 0, cInf: 0 }];
export const dofAt = (_f: number) => ({ cInf: 0, focus: undefined as ((f: number) => V3) | undefined });
export const focusAt = (id: number, f: number): V3 => camAt(id, f).look;
export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
