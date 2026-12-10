// Light presets per time of day. The sun is CAMERA-RELATIVE and frozen per shot (world.ts update()):
// az = degrees from the shot camera's forward axis (0 = sun straight ahead = backlight, +90 = screen right,
// 180 = behind camera), el = elevation. lit/shade/lift are LINEAR RGB multipliers for shade.ts (may exceed 1).
// Field names follow lighting.md 9.1 exactly (the CHAR and POST agents read them); values are tuned on renders.
type C3 = [number, number, number];
export type LightPreset = {
  az: number; el: number;
  lit: C3; shade: C3; lift: C3; lambert: number; sideK: number; term: number;      // world two-tone (shade.ts)
  charTint: C3; charShade: number; charGrad: number; bodyGrad: number; sideTint: C3; // character cards (cast.ts)
  blob: C3; actorShadow: boolean;                                                    // contact blobs / card shadows
  top: string; hor: string; skyCurve: C3; fog: string; fogNear: number; fogFar: number; sunDisc: string; // depth.md 6.5
  sunCol: string; sunI: number; sky: string; ground: string; hemiI: number;         // three lights (unpatched mats only)
  bias: number; normalBias: number;
};
export const LIGHTS: Record<"day" | "golden" | "night" | "silver" | "rain" | "storm" | "calm", LightPreset> = {
  day: {
    az: 75, el: 48,
    lit: [1.58, 1.5, 1.33], shade: [0.36, 0.31, 0.28], lift: [0.07, 0.06, 0.05], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [1.0, 0.94, 0.92], charShade: 0.86, charGrad: 0.07, bodyGrad: 0.2, sideTint: [0.92, 0.90, 0.96],
    blob: [0.62, 0.58, 0.58], actorShadow: false,
    top: "#3e7fd2", hor: "#b8d0ec", skyCurve: [0.0, 0.5, 0.6], fog: "#b8d0ec", fogNear: 25, fogFar: 420, sunDisc: "#ffcf9e",
    sunCol: "#fff0d6", sunI: 2.6, sky: "#9cc0e8", ground: "#6a7a5a", hemiI: 1.1,
    bias: -0.00025, normalBias: 0.015,
  },
  golden: {
    // FIX (still review 2026-12-02): az was 6 (sun straight ahead = backlight) so every
    // golden shot showed the subjects' SHADOW side — dark blue-purple, like night. az 135
    // puts the warm sun behind-left of the camera, lighting the fronts; hemiI up so the
    // shadow side is never black; shade/lift warmed (was blue [0.15,0.15,0.3]).
    az: 135, el: 12,
    lit: [1.5, 0.68, 0.24], shade: [0.24, 0.17, 0.2], lift: [0.06, 0.05, 0.08], lambert: 0.35, sideK: 0.82, term: 0.07,
    charTint: [1.0, 0.78, 0.56], charShade: 0.88, charGrad: 0.1, bodyGrad: 0.25, sideTint: [0.85, 0.80, 0.95],
    blob: [0.75, 0.74, 0.9], actorShadow: true,
    top: "#6a4f8c", hor: "#ffd08a", skyCurve: [0.05, 0.6, 1.0], fog: "#efb489", fogNear: 50, fogFar: 380, sunDisc: "#ffcf9e",
    sunCol: "#ffab5e", sunI: 4.5, sky: "#e8b890", ground: "#9a7a60", hemiI: 0.85,
    bias: -0.0006, normalBias: 0.03,
  },
  night: {
    // VIDEO 92 — CASINO LIGHT (bukan moonlight): lantai kasino malam yang
    // HANGAT — neon merah/emas + lampu gantung kuning. Harus tetap TERBACA:
    // hemi 1.0 + lit hangat terang, bayangan cokelat dalam (bukan hitam).
    // Dipakai semua shot kasino (lightAt "night" = kasino).
    az: 60, el: 30,
    lit: [1.3, 1.0, 0.7], shade: [0.16, 0.12, 0.14], lift: [0.05, 0.04, 0.03], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [1.0, 0.92, 0.82], charShade: 0.8, charGrad: 0.08, bodyGrad: 0.22, sideTint: [0.9, 0.85, 0.95],
    blob: [0.16, 0.12, 0.14], actorShadow: false,
    top: "#3a2418", hor: "#8a5a3a", skyCurve: [0.0, 0.5, 0.6], fog: "#2a1a12", fogNear: 12, fogFar: 120, sunDisc: "#ffcf9e",
    sunCol: "#ffb066", sunI: 1.2, sky: "#4a3226", ground: "#241812", hemiI: 1.0,
    bias: -0.00025, normalBias: 0.015,
  },
  silver: {
    // Video 118 — LUAR ANGKASA (S7b orbit): langit NYARIS HITAM, bintang,
    // Bumi + Micius diterangi matahari dingin. Bukan "light nights" terang:
    // sky nyaris hitam, fog jauh (60->500 m, Bumi di ~67 m dari kamera),
    // hemi cukup supaya Micius/foil emas tetap terbaca.
    az: 75, el: 35,
    lit: [1.05, 1.1, 1.28], shade: [0.34, 0.37, 0.5], lift: [0.09, 0.1, 0.16], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [0.95, 0.97, 1.05], charShade: 0.85, charGrad: 0.07, bodyGrad: 0.2, sideTint: [0.9, 0.92, 1.0],
    blob: [0.5, 0.5, 0.6], actorShadow: false,
    top: "#02030a", hor: "#05070f", skyCurve: [0.0, 0.5, 0.6], fog: "#05070f", fogNear: 60, fogFar: 500, sunDisc: "#e8ecff",
    sunCol: "#c8d4ff", sunI: 1.6, sky: "#0a0f1e", ground: "#05070f", hemiI: 1.3,
    bias: -0.00025, normalBias: 0.015,
  },
  storm: {
    // Video 108 — laut badai Atlantik 1757: langit mendung kelabu, matahari
    // lemah menembus celah awan (cahaya keemasan dari samping, az 100),
    // hemi cukup supaya wajah tetap terbaca, bayangan abu-abu dingin.
    az: 100, el: 25,
    lit: [1.15, 1.05, 0.95], shade: [0.32, 0.34, 0.42], lift: [0.08, 0.09, 0.12], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [1.0, 0.97, 0.92], charShade: 0.85, charGrad: 0.07, bodyGrad: 0.2, sideTint: [0.92, 0.93, 1.0],
    blob: [0.45, 0.45, 0.55], actorShadow: false,
    top: "#4a5a70", hor: "#9aa4b4", skyCurve: [0.0, 0.5, 0.6], fog: "#8a94a4", fogNear: 30, fogFar: 380, sunDisc: "#ffd9a0",
    sunCol: "#f2d8a8", sunI: 1.1, sky: "#7a8698", ground: "#4a4a44", hemiI: 1.05,
    bias: -0.00025, normalBias: 0.015,
  },
  calm: {
    // Video 118 — LAB OPTIK KUANTUM (gelap biru + laser merah): interior lab,
    // key hangat dari lampu langit-langit + laser, bayangan biru gelap dalam
    // (bukan hitam), fog dekat (12->120 m, ruangan — bukan 420 m).
    // Az 135: matahari hangat dari belakang-kiri kamera, menyinari depan subjek.
    az: 135, el: 18,
    lit: [1.35, 1.3, 1.35], shade: [0.32, 0.34, 0.44], lift: [0.08, 0.09, 0.13], lambert: 0.35, sideK: 0.82, term: 0.12,
    charTint: [1.0, 0.95, 0.88], charShade: 0.87, charGrad: 0.08, bodyGrad: 0.22, sideTint: [0.88, 0.84, 0.95],
    blob: [0.2, 0.19, 0.28], actorShadow: true,
    top: "#1a2340", hor: "#2a3550", skyCurve: [0.0, 0.5, 0.6], fog: "#1a2340", fogNear: 12, fogFar: 120, sunDisc: "#ffcf9e",
    sunCol: "#ffcf9e", sunI: 2.6, sky: "#2a3550", ground: "#1a2030", hemiI: 1.15,
    bias: -0.0006, normalBias: 0.03,
  },
  rain: {
    // Drain Part 1 — hari hujan mendung: langit abu-abu, cahaya menyebar (matahari
    // lemah di balik awan), hemi tinggi supaya wajah tetap terbaca, bayangan
    // abu-abu dingin (bukan hitam). Tetap TERANG dan hangat di karakter.
    az: 75, el: 60,
    lit: [1.0, 1.05, 1.18], shade: [0.4, 0.42, 0.5], lift: [0.1, 0.11, 0.15], lambert: 0.35, sideK: 0.84, term: 0.2,
    charTint: [1.0, 0.98, 0.94], charShade: 0.86, charGrad: 0.07, bodyGrad: 0.2, sideTint: [0.92, 0.93, 1.0],
    blob: [0.5, 0.5, 0.58], actorShadow: false,
    top: "#6e829e", hor: "#c8ccd4", skyCurve: [0.0, 0.5, 0.6], fog: "#c8ccd4", fogNear: 25, fogFar: 380, sunDisc: "#e8ecf2",
    sunCol: "#e2dcd0", sunI: 0.8, sky: "#a8b0c0", ground: "#5a5a50", hemiI: 1.15,
    bias: -0.00025, normalBias: 0.015,
  },
};

/** world-only look per light (sky stops by elevation in degrees, river colours, cloud palette). All colours are
 *  ON-SCREEN targets under the current PBR-Neutral tone map; world.ts pre-inverts the tone map (shade.ts untone). */
export type WorldLook = {
  sky: { c: string[]; e: number[] };                         // 5 stops: c[i] at elevation e[i] (deg), smoothstep between
  water: { near: string; mid: string; far: string; crest: string; trough: string; glint: string; shade: C3 };
  bounce: C3;                                                 // shade.ts uBounce: albedo x bounce on shaded faces turned to the lens
  sat: number;                                                // shade.ts uSat: world albedo saturation (1 = as painted)
  cloud: { lit: string; mid: string; shade: string };
};
export const LOOK: Record<"day" | "golden" | "night" | "silver" | "rain" | "storm" | "calm", WorldLook> = {
  day: {
    // depth.md 2.2: horizon #b8d0ec just above the skyline, upper sky #5e93d9 at ~20 deg, top #3e7fd2
    sky: { c: ["#b8d0ec", "#a8c4e8", "#7ba7dd", "#5e93d9", "#3e7fd2"], e: [0, 3, 8, 16, 40] },
    water: { near: "#22a7b6", mid: "#167fb2", far: "#1a5596", crest: "#7ddfe8", trough: "#0e4a80", glint: "#ffffff", shade: [0.5, 0.56, 0.72] },
    cloud: { lit: "#fbf8f1", mid: "#e1e5f3", shade: "#c3cbe9" }, // clouds only show over the ocean (shots 7-8)
    bounce: [0, 0, 0],
    sat: 1.08,
  },
  golden: {
    // sunset, not dusk: #ffd08a horizon, peach/orange through ~10 deg, warm rose at 20, muted warm mauve only near the top
    // (the golden grade adds ~+11/255 blue to shadows/mids, so these lean warm)
    sky: { c: ["#ffc47c", "#f7ae78", "#e8967c", "#c4848e", "#8a6f8a"], e: [0, 4, 10, 20, 40] },
    water: { near: "#1e3a6e", mid: "#355f96", far: "#d4a48e", crest: "#d9a088", trough: "#16294f", glint: "#ffe2b0", shade: [0.42, 0.46, 0.72] },
    cloud: { lit: "#ffd2a8", mid: "#f2a08f", shade: "#a98fc4" },
    bounce: [0.04, 0.02, 0.0],
    sat: 1.1,
  },
  night: {
    // VIDEO 92 — kasino malam hangat: langit-langit gelap cokelat, horizon
    // oranye neon, kabut hangat dekat (fog 12->120 m, ruangan — bukan 380 m).
    sky: { c: ["#4a2a1a", "#3a2016", "#2a1810", "#1e120c", "#120a06"], e: [0, 3, 8, 16, 40] },
    water: { near: "#7a4a2a", mid: "#5a3420", far: "#3a2016", crest: "#ffb52a", trough: "#1e120c", glint: "#ffcf7a", shade: [0.42, 0.36, 0.4] },
    cloud: { lit: "#8a7a68", mid: "#5a4a3a", shade: "#3a2a22" },
    bounce: [0.03, 0.02, 0.01],
    sat: 1.05,
  },
  silver: {
    // Video 118 — luar angkasa S7b: langit NYARIS HITAM (bukan silvery terang),
    // bintang putih, Bumi biru di bawah. Sky stops nyaris hitam semua.
    sky: { c: ["#05070f", "#04060d", "#03050c", "#02030a", "#010208"], e: [0, 3, 8, 16, 40] },
    water: { near: "#1a4a8a", mid: "#16384e", far: "#0e2438", crest: "#dfe8f8", trough: "#0a1a28", glint: "#ffffff", shade: [0.5, 0.56, 0.72] },
    cloud: { lit: "#3a3f4a", mid: "#2a2f3a", shade: "#1a1f2a" },
    bounce: [0, 0, 0],
    sat: 0.95,
  },
  rain: {
    // Drain Part 1 — langit mendung abu-abu, air banjir KERUH cokelat (bukan biru
    // jernih: ini air got + lumpur), awan gelap. Langit tetap terang (bukan malam).
    sky: { c: ["#c8ccd4", "#b0b8c8", "#8fa0b8", "#6e829e", "#4e6282"], e: [0, 3, 8, 16, 40] },
    water: { near: "#7a6a4a", mid: "#6a5a3e", far: "#4a3e2e", crest: "#a89a7a", trough: "#3a3226", glint: "#e8e0c8", shade: [0.5, 0.48, 0.42] },
    cloud: { lit: "#d8d8d8", mid: "#a8a8b0", shade: "#6a6a78" },
    bounce: [0, 0, 0],
    sat: 0.9,
  },
  storm: {
    // Video 108 — badai: langit kelabu gelap, air biru-abu gelap berombak,
    // buih putih, kilau keemasan celah awan di horizon.
    sky: { c: ["#8a94a4", "#6e7a8c", "#525e70", "#3e4a5c", "#2e3844"], e: [0, 3, 8, 16, 40] },
    water: { near: "#1e4a5a", mid: "#16384e", far: "#0e2438", crest: "#c8d8e0", trough: "#0a1a28", glint: "#ffe8b0", shade: [0.42, 0.46, 0.55] },
    cloud: { lit: "#c8c8d0", mid: "#8a8a96", shade: "#4a4a58" },
    bounce: [0.02, 0.015, 0.01],
    sat: 0.95,
  },
  calm: {
    // Video 118 — lab optik kuantum: langit-langit/dinding biru gelap, tidak
    // ada langit terlihat (interior) — sky stops gelap biru supaya PMREM
    // environment tidak memutihkan ruangan.
    sky: { c: ["#1a2340", "#1a2340", "#141c30", "#101828", "#0c1220"], e: [0, 4, 10, 20, 40] },
    water: { near: "#2a3a5a", mid: "#1e2a44", far: "#141c30", crest: "#6a8ab0", trough: "#0c1220", glint: "#ffe2b0", shade: [0.45, 0.5, 0.65] },
    cloud: { lit: "#3a4a68", mid: "#2a3550", shade: "#1a2340" },
    bounce: [0.04, 0.02, 0.0],
    sat: 1.08,
  },
};
