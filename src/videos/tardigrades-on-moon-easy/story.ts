// Tardigrades on the Moon — Beresheet 2019 (Video 127, True Toon Tales).
// 1080x1920 30fps TOTAL 2105f = 70.17s (segments.json). 20 shots, median ~3.3s.
// Duo Tommy+Raka 2.98D kostum astronot putih; tardigrada hero 3D volumetrik
// (segmen + 8 kaki berkuku, ref tardigrade-white.jpg); Beresheet ref model
// Habima (segitiga putih, cakram hitam, panel surya biru, 4 kaki strut, 2 bell).
// Onetake carry: tardigrada/duo/library/lander jadi carrier tiap batas shot.
// Kamera smooth parah: semua gerak easing smooth(), creeping hold, tanpa linear.
export const FPS = 30;
export const TOTAL = 2105;
export const D0 = 0;
export const SIGN_X = 0;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

export type CharDef = { name: string; body: string; legs: string; shoes: string; skin: string;
  hat: "fedora" | "hair-short" | "hair-long" | "captain" | "quiff" | "cap" | "hair" | "none"; hatColor: string;
  hair?: string; mustache?: string; brow: string; browThick: number; buttons?: string; pocket?: string; scale: number };
export const CHARACTERS: Record<string, CharDef> = {
  raka: { name: "Raka (astronot, pemeran utama)", body: "#f2f2ee", legs: "#d8d8d2", shoes: "#555a60", skin: "#FFE0BD", hat: "quiff", hatColor: "#241a12", hair: "#241a12", brow: "#241a12", browThick: 0.04, buttons: "#0e7c86", pocket: "#0e7c86", scale: 0.97 },
  tommy: { name: "Tommy (astronot, host)", body: "#ece9e0", legs: "#cfccc2", shoes: "#4a4a4a", skin: "#FFE0BD", hat: "cap", hatColor: "#f2f2ee", brow: "#17121a", browThick: 0.04, buttons: "#c0392b", pocket: "#c0392b", scale: 1.0 },
  ueno: { name: "Insinyur (tidak dipakai)", body: "#f2f2ee", legs: "#d8d8d2", shoes: "#555a60", skin: "#f2c69c", hat: "cap", hatColor: "#f2f2ee", brow: "#3a2a1a", browThick: 0.04, scale: 1.0 },
  warga: { name: "Astronot latar", body: "#f2f2ee", legs: "#d8d8d2", shoes: "#555a60", skin: "#FFE0BD", hat: "cap", hatColor: "#f2f2ee", brow: "#241a12", browThick: 0.03, scale: 0.95 },
};
export const charDef = (id: string): CharDef => { const c = CHARACTERS[id]; if (!c) throw new Error(`CharDef tidak dikenal: "${id}"`); return c; };

export const SLOTS: { pos: V3; rotY: number }[] = [
  { pos: [-0.85, 0, -0.4], rotY: 0.2 }, { pos: [0.95, 0, -0.4], rotY: -0.2 },
  { pos: [-1.8, 0, 1.0], rotY: 0.4 }, { pos: [1.8, 0, 1.0], rotY: -0.4 },
];
export type CastMember = { who: string; action: string; pos?: V3; rotY?: number; scale?: number };
const R = (action: string, x = -0.85, z = -0.4): CastMember => ({ who: "raka", action, pos: [x, 0, z], rotY: 0 });
const T = (action: string, x = 0.95, z = -0.4): CastMember => ({ who: "tommy", action, pos: [x, 0, z], rotY: 0 });
export const CAST: Record<number, CastMember[]> = {
  1: [R("point"), T("cross")],
  2: [R("point", -1.6, 0.6), T("idle", 1.8, 0.6)],
  3: [R("idle", -1.2, 0.2), T("idle", 1.4, 0.2)],
  4: [R("point", -0.7, -0.2), T("idle", 1.1, -0.6)],
  5: [R("point"), T("cross")],
  6: [R("idle", -1.15), T("cross", 0.75)],
  7: [R("point", -1.3, 0.1), T("idle", 1.5, 0.1)],
  8: [R("point"), T("idle")],
  9: [R("idle", -1.4, 0.4), T("idle", 1.6, 0.4)],
  10: [R("idle", -1.0, 0.8), T("idle", 1.2, 0.8)],
  11: [R("point", -1.25, 0), T("idle", 1.45, 0)],
  12: [R("idle"), T("idle")],
  13: [R("idle", -0.95), T("point", 0.85)],
  14: [R("point"), T("cross")],
  15: [R("idle", -1.1, 0.3), T("idle", 1.3, 0.3)],
  16: [R("idle", -1.0, 0.8), T("idle", 1.2, 0.8)],
  17: [R("idle"), T("idle")],
  18: [R("point", -0.8, -0.1), T("idle", 1.05, -0.3)],
  19: [R("point"), T("idle")],
  20: [R("grin", -0.8, 0.2), T("grin", 0.9, 0.2)],
};
export const castFor = (id: number): (CastMember & { pos: V3; rotY: number })[] =>
  (CAST[id] ?? []).map((m, i) => ({ ...m, pos: m.pos ?? SLOTS[i % SLOTS.length].pos, rotY: m.rotY ?? 0 }));

export const TARDI_POS: V3 = [0, 0, -1.35];
export const LANDER_POS: V3 = [3.4, 0, -6.2];
export const LIBRARY_POS: V3 = [1.7, 0.32, -3.1];
export const EARTH_POS: V3 = [-16, 13, -58];
export const HACHI_SPOT = TARDI_POS; export const STATUE_POS = LANDER_POS;
export const BENCH_POS: V3 = [1.7, 0, -3.1]; export const TRAIN_Z = -6.2;

export const RAKA_S1_W = 12; export const RAKA_S1_END = 119;
export const RAKA_S3A_W = 322; export const RAKA_S3A_END = 494;
export const TOMMY_S3_W = 499; export const TOMMY_S3_END = 625;
export const RAKA_S3B_W = 630; export const RAKA_S3B_END = 825;
export const TOMMY_S5_W = 1229; export const TOMMY_S5_END = 1316;
export const RAKA_S5_W = 1320; export const RAKA_S5_END = 1436;
export const TOMMY_S7_W = 1781; export const TOMMY_S7_END = 1869;
export const RAKA_S7_W = 1873; export const RAKA_S7_END = 2011;
export const UNLUCKILY_F = 1684; export const MUSIC_STOP = 1607;
export const CTA_W = 2015; export const SUBSCRIBE = 2015; export const SHARE_LAST = TOTAL;
const TALK_RAKA: [number, number][] = [[12,119],[322,494],[630,825],[1320,1436],[1873,2011]];
const TALK_TOMMY: [number, number][] = [[499,625],[1229,1316],[1781,1869]];
export const talkAt = (f: number): number => (TALK_RAKA.concat(TALK_TOMMY).some(([a,b]) => f >= a && f < b) ? 1 : 0);
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a,b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a,b]) => f >= a && f < b);
export const uenoTalking = (_f: number): boolean => false;

export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const rainAt = (_f: number): number => 0;
export const snowAt = (_f: number): number => 0;
export const steamAt = (f: number): number => (f >= 122 && f < 430 ? 0.5 : 0.15);
export const fadeAt = (f: number): number => smooth((f - (TOTAL - 18)) / 18);
export const shakeAt = (f: number): number => (f >= 240 && f < 262 ? Math.sin((f - 240) * 1.4) * (1 - (f - 240) / 22) * 2.2 : 0);
export const floatEnv = (_f: number): number => 0;
export const swayAt = (f: number): number => Math.sin(f * 0.05);

type Key = { f: number; p: V3 };
const lerpKeys = (keys: Key[]) => (f: number): V3 => {
  if (f <= keys[0].f) return keys[0].p;
  for (let i = 1; i < keys.length; i++) {
    if (f <= keys[i].f) {
      const g = smooth((f - keys[i-1].f) / Math.max(1, keys[i].f - keys[i-1].f));
      const a = keys[i-1].p, b = keys[i].p;
      return [a[0]+(b[0]-a[0])*g, a[1]+(b[1]-a[1])*g, a[2]+(b[2]-a[2])*g];
    }
  }
  return keys[keys.length-1].p;
};
const RAKA_KEYS: Key[] = [{f:0,p:[-0.85,0,-0.4]},{f:TOTAL,p:[-0.8,0,0.2]}];
const TOMMY_KEYS: Key[] = [{f:0,p:[0.95,0,-0.4]},{f:TOTAL,p:[0.9,0,0.2]}];
export const rakaAt = (f: number): V3 => lerpKeys(RAKA_KEYS)(f);
export const tommyAt = (f: number): V3 => lerpKeys(TOMMY_KEYS)(f);
export const uenoAt = (_f: number): V3 => [6, 0, -8];
export const hachiAt = (_f: number): V3 => TARDI_POS;
export const hachiYawAt = (f: number): number => 0.5 + 0.18 * Math.sin(f * 0.008);
export const hachiLieAt = (f: number): number => smooth((f - 1044) / 90) * (1 - smooth((f - 1441) / 60)) * 0.85;
export const rakaExpr = (f: number): string => (f >= 1873 ? "grin" : f >= 1320 && f < 1436 ? "stern" : "neutral");
export const tommyExpr = (f: number): string => (f >= 499 && f < 625 ? "stern" : f >= 1781 ? "grin" : "neutral");
export const uenoExpr = (_f: number): string => "neutral";
export const newspaperAt = (f: number): { visible: boolean } => ({ visible: f >= 319 && f < 1043 });
export const uenoBagAt = (_f: number): { visible: boolean } => ({ visible: false });
export const passengersAt = (_f: number): V3[] => [];
export const DECK_CREW: [number, number][] = [];
export const PIER_CREW: [number, number][] = [];
export const CELL_CREW: [number, number][] = [];
export const CROWD_N = 0;

export type ShotDef = { n: number; a: number; b: number; light: "day" | "calm" | "silver" | "golden";
  crowd?: string; onetake?: { carry: string; inFrame: string; concept: string }; sunAz?: number; sunEl?: number };
const S = (n: number, a: number, b: number, carry: string, concept: string): ShotDef =>
  ({ n, a, b, light: "day", onetake: { carry, inFrame: concept, concept } });
export const SHOTS: ShotDef[] = [
  S(1, 0, 121, "Raka besar + tardigrada raksasa + lander/Bumi BG", "HOOK low CU duo 60-70% + tardigrada"),
  S(2, 122, 225, "lander Beresheet miring + duo", "wide lander crash site"),
  S(3, 226, 318, "duo + lander + puing", "tracking duo mendekat lander"),
  S(4, 319, 430, "library cakram nikel di tangan Raka", "push-in library"),
  S(5, 431, 527, "duo + library + tardigrada", "debat two-shot orbit"),
  S(6, 528, 627, "Tommy ragu + Raka", "CU Tommy doubt"),
  S(7, 628, 730, "tardigrada 8 kaki CU", "CU tardigrada segmen+kaki"),
  S(8, 731, 830, "tardigrada orbit + duo", "orbit tardigrada"),
  S(9, 831, 940, "library + puing lander", "library layers + puing"),
  S(10, 941, 1043, "kawah + duo + Bumi", "high angle kawah"),
  S(11, 1044, 1140, "tardigrada tun mengkerut", "mekanisme tun CU"),
  S(12, 1141, 1227, "duo + tardigrada tidur", "duo + tun"),
  S(13, 1228, 1320, "Tommy tanya + Raka", "two-shot alive?"),
  S(14, 1321, 1440, "Raka jawab + puing", "probably not, impact"),
  S(15, 1441, 1525, "Bumi + duo + tardigrada", "Moon harsh"),
  S(16, 1526, 1603, "kawah wide + Earthrise", "wide Earthrise"),
  S(17, 1604, 1680, "duo + tardigrada diam", "luckily cannot wake"),
  S(18, 1681, 1780, "library/fosil CU", "unluckily accidental fossils"),
  S(19, 1781, 1930, "duo + tardigrada", "fossil? colonists"),
  S(20, 1931, 2105, "duo+tardigrada+Bumi crane", "crane pull-back CTA suara"),
];
export const XFADE: Record<number, number> = {};
export const shotAt = (f: number): number => { for (let i = SHOTS.length-1; i >= 0; i--) if (f >= SHOTS[i].a) return SHOTS[i].n; return 1; };
export const lightAt = (_f: number): "day" => "day";
export const SHOT_DURATIONS = SHOTS.map((s) => s.b - s.a + 1);
export const CARRY = SHOTS.map((s) => s.onetake?.carry ?? "");
export const CAMERA_CONCEPT = "Satu kamera terus di permukaan Bulan: hook duo+tardigrada, lander, library, tun, Earthrise.";

type CamKey = { pos: V3; look: V3; fov: number };
const K = (p: V3, l: V3, fov = 46): CamKey => ({ pos: p, look: l, fov });
const CAMKEYS: [CamKey, CamKey][] = [
  [K([-0.2,1.25,3.55],[0,1.02,-0.9],46), K([0.25,1.35,3.15],[0,1.0,-0.9],46)],
  [K([-3.4,2.2,3.8],[2.2,1.1,-4.5],50), K([-2.2,1.9,3.2],[2.6,1.2,-5.0],50)],
  [K([3.8,1.6,2.6],[0.4,1.0,-1.6],48), K([3.1,1.5,1.9],[0.2,1.0,-1.8],48)],
  [K([-0.4,1.5,2.9],[-0.3,1.05,-0.6],44), K([-0.15,1.42,2.35],[-0.35,1.0,-0.6],44)],
  [K([-2.6,1.7,2.7],[0,1.05,-0.7],48), K([2.4,1.7,2.7],[0,1.05,-0.7],48)],
  [K([1.9,1.55,2.2],[0.55,1.15,-0.5],42), K([1.65,1.5,1.85],[0.6,1.12,-0.5],42)],
  [K([-1.7,0.85,0.9],[0,0.45,-1.35],44), K([-1.35,0.75,0.45],[0,0.42,-1.35],44)],
  [K([2.5,1.15,0.7],[0,0.55,-1.2],46), K([1.4,1.35,2.3],[0,0.7,-1.0],46)],
  [K([3.4,1.3,-0.4],[1.2,0.7,-3.4],46), K([2.9,1.2,-1.1],[1.3,0.65,-3.6],46)],
  [K([0,6.5,5.5],[0.6,0,-2.6],50), K([1.2,5.6,4.6],[0.7,0,-2.8],50)],
  [K([1.6,0.8,0.8],[0,0.4,-1.35],44), K([1.25,0.7,0.35],[0,0.38,-1.35],44)],
  [K([-0.3,1.4,3.4],[0,0.95,-0.9],46), K([0.3,1.45,3.0],[0,0.95,-0.9],46)],
  [K([2.3,1.6,2.5],[0,1.08,-0.6],46), K([1.9,1.55,2.1],[0,1.05,-0.6],46)],
  [K([-2.4,1.65,2.6],[0,1.05,-0.7],46), K([-1.9,1.55,2.15],[0,1.02,-0.7],46)],
  [K([-3.2,2.4,3.6],[-0.6,1.3,-2.2],50), K([-2.5,2.2,3.1],[-0.7,1.35,-2.4],50)],
  [K([4.6,4.2,6.2],[0,0.8,-3.2],50), K([3.8,3.7,5.4],[0,0.9,-3.4],50)],
  [K([-0.25,1.35,3.3],[0,0.95,-0.9],46), K([0.2,1.4,2.95],[0,0.95,-0.9],46)],
  [K([0.6,1.25,2.2],[-0.2,0.85,-0.9],42), K([0.35,1.18,1.8],[-0.25,0.82,-0.9],42)],
  [K([-2.2,1.6,2.9],[0,1.05,-0.7],48), K([1.8,1.6,2.9],[0,1.05,-0.7],48)],
  [K([0,1.7,4.2],[0,1.0,-1.2],48), K([0,4.8,8.6],[0,0.9,-2.4],48)],
];
const lerp3 = (a: V3, b: V3, g: number): V3 => [a[0]+(b[0]-a[0])*g, a[1]+(b[1]-a[1])*g, a[2]+(b[2]-a[2])*g];
export const camAt = (f: number): CamKey => {
  const id = shotAt(f); const s = SHOTS[id-1];
  const u = smooth((f - s.a) / Math.max(1, s.b - s.a));
  const [a, b] = CAMKEYS[id-1];
  return { pos: lerp3(a.pos, b.pos, u), look: lerp3(a.look, b.look, u), fov: a.fov + (b.fov-a.fov)*u };
};
export const CAMS = SHOTS.map((s) => ({ a: s.a, b: s.b, cam: camAt }));
