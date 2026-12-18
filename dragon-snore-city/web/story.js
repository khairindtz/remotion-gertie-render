// Video 491 dragon-snore-city UJI formula Gremozy + kamera/dunia referensi kecuali karakter
// 36 shot hard-cut slow-push, kota kapsul toy-like, TANPA MUSIK, caption Anton 0,00dtk.
export const FPS = 30, TOTAL = 3221;
export const SETX = { valley: 0, plaza: 90, overlook: 180, laundry: 270, bakery: 360,
  school: 450, weather: 540, archive: 630, home: 720 };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
export const WORDS = [["hero", 0.0, 0.149], ["hero", 0.149, 0.448], ["hero", 0.448, 0.597], ["hero", 0.597, 1.12], ["hero", 1.12, 1.269], ["hero", 1.269, 1.418], ["hero", 1.418, 2.015], ["hero", 2.015, 2.612], ["hero", 2.612, 2.986], ["neighbor", 3.31, 3.601], ["neighbor", 3.601, 3.891], ["neighbor", 3.891, 4.472], ["neighbor", 4.472, 4.763], ["neighbor", 4.763, 5.344], ["neighbor", 5.344, 5.707], ["hero", 6.23, 6.76], ["hero", 6.76, 6.987], ["hero", 6.987, 7.365], ["hero", 7.365, 7.743], ["hero", 7.743, 8.121], ["hero", 8.121, 8.651], ["hero", 8.651, 8.802], ["hero", 8.802, 9.105], ["hero", 9.18, 9.478], ["hero", 9.478, 9.999], ["hero", 9.999, 10.371], ["hero", 10.371, 10.594], ["hero", 10.594, 10.743], ["hero", 10.743, 11.413], ["hero", 11.413, 11.785], ["hero", 11.785, 12.008], ["hero", 12.12, 12.441], ["hero", 12.441, 12.841], ["hero", 12.841, 13.082], ["hero", 13.082, 13.403], ["hero", 13.403, 13.883], ["hero", 13.883, 14.124], ["hero", 14.124, 14.445], ["hero", 14.445, 14.845], ["hero", 14.845, 15.166], ["hero", 15.43, 15.688], ["hero", 15.688, 16.031], ["hero", 16.031, 16.374], ["hero", 16.374, 16.546], ["hero", 16.546, 16.889], ["hero", 16.889, 17.147], ["hero", 17.147, 17.748], ["hero", 18.35, 18.544], ["hero", 18.544, 18.673], ["hero", 18.673, 18.931], ["hero", 18.931, 19.254], ["hero", 19.254, 19.577], ["hero", 19.577, 19.835], ["hero", 19.835, 20.287], ["hero", 21.27, 21.686], ["hero", 21.686, 22.018], ["hero", 22.018, 22.6], ["hero", 22.6, 23.016], ["hero", 23.016, 23.182], ["hero", 23.182, 23.515], ["hero", 23.515, 24.097], ["neighbor", 24.19, 24.327], ["neighbor", 24.327, 24.668], ["neighbor", 24.668, 24.873], ["neighbor", 24.873, 25.283], ["neighbor", 25.283, 25.419], ["neighbor", 25.419, 25.829], ["hero", 27.11, 27.643], ["hero", 27.643, 27.998], ["hero", 27.998, 28.443], ["hero", 28.443, 28.798], ["hero", 28.798, 29.242], ["hero", 29.242, 29.509], ["hero", 29.509, 29.953], ["hero", 30.03, 30.33], ["hero", 30.33, 30.704], ["hero", 30.704, 31.079], ["hero", 31.079, 31.528], ["hero", 31.528, 32.203], ["hero", 32.203, 32.577], ["hero", 32.577, 32.802], ["hero", 32.95, 33.267], ["hero", 33.267, 33.425], ["hero", 33.425, 33.742], ["hero", 33.742, 33.9], ["hero", 33.9, 34.375], ["hero", 34.375, 34.771], ["hero", 34.771, 35.167], ["hero", 35.167, 35.563], ["hero", 35.563, 36.117], ["neighbor", 36.26, 36.431], ["neighbor", 36.431, 36.944], ["neighbor", 36.944, 37.286], ["neighbor", 37.286, 37.714], ["neighbor", 37.714, 38.056], ["neighbor", 38.056, 38.398], ["hero", 39.18, 39.707], ["hero", 39.707, 40.235], ["hero", 40.235, 40.696], ["hero", 40.696, 41.158], ["hero", 41.158, 41.554], ["hero", 41.554, 42.015], ["student", 42.1, 42.25], ["student", 42.25, 42.851], ["student", 42.851, 43.226], ["student", 43.226, 43.376], ["student", 43.376, 43.526], ["student", 43.526, 43.826], ["boss", 45.02, 45.736], ["boss", 45.736, 46.184], ["boss", 46.184, 46.631], ["boss", 46.631, 46.989], ["boss", 46.989, 47.526], ["boss", 47.526, 47.884], ["hero", 47.94, 48.144], ["hero", 48.144, 48.757], ["hero", 48.757, 48.961], ["hero", 48.961, 49.438], ["hero", 49.438, 49.982], ["hero", 49.982, 50.459], ["neighbor", 50.86, 51.182], ["neighbor", 51.182, 51.424], ["neighbor", 51.424, 51.827], ["neighbor", 51.827, 52.069], ["neighbor", 52.069, 52.23], ["neighbor", 52.23, 52.794], ["boss", 53.78, 54.177], ["boss", 54.177, 54.415], ["boss", 54.415, 54.971], ["boss", 54.971, 55.447], ["boss", 55.447, 56.002], ["boss", 56.002, 56.637], ["hero", 56.7, 56.84], ["hero", 56.84, 57.12], ["hero", 57.12, 57.611], ["hero", 57.611, 57.821], ["hero", 57.821, 58.381], ["hero", 58.381, 58.661], ["hero", 59.62, 59.873], ["hero", 59.873, 60.0], ["hero", 60.0, 60.443], ["hero", 60.443, 60.632], ["hero", 60.632, 61.012], ["hero", 61.012, 61.265], ["hero", 61.265, 61.455], ["hero", 61.455, 61.708], ["hero", 62.57, 62.706], ["hero", 62.706, 63.114], ["hero", 63.114, 63.319], ["hero", 63.319, 63.727], ["hero", 63.727, 63.999], ["hero", 63.999, 64.475], ["hero", 65.49, 65.629], ["hero", 65.629, 65.907], ["hero", 65.907, 66.325], ["hero", 66.325, 66.742], ["hero", 66.742, 67.647], ["neighbor", 68.41, 68.682], ["neighbor", 68.682, 69.046], ["neighbor", 69.046, 69.681], ["neighbor", 69.681, 70.135], ["neighbor", 70.135, 70.498], ["hero", 71.33, 71.547], ["hero", 71.547, 71.982], ["hero", 71.982, 72.126], ["hero", 72.126, 72.489], ["hero", 72.489, 73.068], ["hero", 73.068, 73.502], ["hero", 73.502, 73.792], ["hero", 73.792, 74.081], ["hero", 74.27, 74.434], ["hero", 74.434, 74.597], ["hero", 74.597, 75.006], ["hero", 75.006, 75.169], ["hero", 75.169, 75.578], ["hero", 75.578, 76.15], ["hero", 76.15, 76.723], ["hero", 77.19, 77.396], ["hero", 77.396, 77.601], ["hero", 77.601, 77.944], ["hero", 77.944, 78.218], ["hero", 78.218, 78.424], ["hero", 78.424, 78.904], ["hero", 80.11, 80.57], ["hero", 80.57, 80.899], ["hero", 80.899, 81.03], ["hero", 81.03, 81.162], ["hero", 81.162, 81.359], ["hero", 81.359, 81.556], ["hero", 83.03, 83.546], ["hero", 83.546, 83.933], ["hero", 83.933, 84.126], ["hero", 84.126, 84.384], ["hero", 84.384, 84.9], ["hero", 84.9, 85.158], ["hero", 85.95, 86.159], ["hero", 86.159, 86.646], ["hero", 86.646, 87.132], ["hero", 87.132, 87.341], ["hero", 87.341, 87.619], ["hero", 87.619, 87.759], ["hero", 87.759, 88.037], ["hero", 88.87, 89.083], ["hero", 89.083, 89.295], ["hero", 89.295, 89.65], ["hero", 89.65, 89.934], ["hero", 89.934, 90.075], ["hero", 90.075, 90.43], ["hero", 90.43, 90.926], ["neighbor", 91.79, 91.986], ["neighbor", 91.986, 92.28], ["neighbor", 92.28, 92.77], ["neighbor", 92.77, 92.966], ["neighbor", 92.966, 93.652], ["neighbor", 93.652, 94.044], ["boss", 94.71, 95.443], ["boss", 95.443, 95.902], ["boss", 95.902, 96.177], ["boss", 96.177, 96.818], ["boss", 96.818, 97.552], ["hero", 97.63, 98.029], ["hero", 98.029, 98.188], ["hero", 98.188, 98.507], ["hero", 98.507, 98.666], ["hero", 98.666, 99.224], ["hero", 99.224, 99.384], ["hero", 99.384, 99.543], ["hero", 99.543, 100.181], ["hero", 100.181, 100.819], ["hero", 100.819, 101.217], ["hero", 101.3, 101.547], ["hero", 101.547, 101.795], ["hero", 101.795, 102.29], ["hero", 102.29, 102.537], ["hero", 102.537, 102.867], ["hero", 102.867, 103.032], ["hero", 103.032, 103.197], ["hero", 103.197, 103.444], ["hero", 104.25, 104.878], ["hero", 104.878, 105.158], ["hero", 105.158, 105.367], ["hero", 105.367, 105.716], ["hero", 105.716, 105.926], ["hero", 105.926, 106.205], ["hero", 106.205, 106.694], ["hero", 106.694, 107.113]];
const talkAt = (who, f) => { const t = f / FPS;
  for (const w of WORDS) { if (w[0] !== who) continue; if (t >= w[1] && t <= w[2]) return ((t - w[1]) * 9) % 1 < 0.55 ? 1 : 0.25; if (w[1] > t) break; }
  return 0; };
const blinkAt = (f, seed) => { const per = 41 + (seed * 17) % 29, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
export const LIGHTS = {
  day:    { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.98, sun: '#fff1dc', sunI: 2.2, fog: '#cadcf0', fogNear: 75, fogFar: 540, skyTop: '#2f7fe0', skyHor: '#c3daf2', sat: 1.1, vig: 0.27, shadowExt: 30, rimI: 1.15, bounceI: 0.4 },
  golden: { az: 25, el: 20, sky: '#b8a8d8', ground: '#7a5c48', hemi: 0.92, sun: '#ffb46c', sunI: 2.45, fog: '#f0c49c', fogNear: 70, fogFar: 520, skyTop: '#6f7fc0', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, vig: 0.3, shadowExt: 30, rimI: 1.25, bounceI: 0.45 },
  indoor: { az: 120, el: 55, sky: '#ffe6c4', ground: '#8a6a4e', hemi: 1.02, sun: '#ffe2b8', sunI: 1.95, fog: '#e8d8bc', fogNear: 30, fogFar: 220, skyTop: '#8a6a4e', skyHor: '#e8d0a8', sat: 1.08, vig: 0.32, shadowExt: 16, rimI: 0.95, bounceI: 0.55 },
  clinic: { az: 120, el: 55, sky: '#e8f4ff', ground: '#9ab8c8', hemi: 0.8, sun: '#ffffff', sunI: 1.5, fog: '#dceef8', fogNear: 30, fogFar: 220, skyTop: '#7ab8d8', skyHor: '#e8f4fa', sat: 1.08, vig: 0.26, shadowExt: 16, rimI: 1.0, bounceI: 0.5 },
  night:  { az: 200, el: 38, sky: '#5a6aa8', ground: '#3c3450', hemi: 1.08, sun: '#b8c8ff', sunI: 1.85, fog: '#3a4470', fogNear: 35, fogFar: 300, skyTop: '#1c2450', skyHor: '#5a5a94', sat: 1.14, vig: 0.3, shadowExt: 26, rimI: 1.3, rim: '#ff9ad5', bounceI: 0.35, bounce: '#ff8a5c' },
};
const _hexLerp = (a, b, t) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (sh) => Math.round(((pa >> sh) & 255) + (((pb >> sh) & 255) - ((pa >> sh) & 255)) * t);
  return '#' + [16, 8, 0].map((sh) => ch(sh).toString(16).padStart(2, '0')).join(''); };
export const lightFor = (S, f = 99999) => { const cur = { ...LIGHTS[S.light] };
  const i = SHOTS.indexOf(S); if (i <= 0 || f - S.a >= 5) return cur;
  const prev = LIGHTS[SHOTS[i - 1].light], t = smooth((f - S.a + 1) / 5), out = { ...cur };
  for (const k of Object.keys(cur)) { if (typeof cur[k] === 'number' && typeof prev[k] === 'number') out[k] = lerp(prev[k], cur[k], t);
    else if (typeof cur[k] === 'string' && cur[k][0] === '#' && prev[k] && prev[k][0] === '#') out[k] = _hexLerp(prev[k], cur[k], t); }
  return out; };
// ===== SHOT PLAN REFERENSI (perbaikan 19 Des 2026) =====
// Kamera DIAM / push-orbit SANGAT pelan, hard cut tiap gag 3-5 dtk.
// TIDAK ada flight, dutch/miring, goyang, zoom agresif, whip transition.
// Framing baku: extreme-wide skala / medium frontal trio plaza / rear-view overlook /
// interior simetris tableau. Gerak dari karakter/mesin/lanskap, bukan kamera.
const SH = (id, a, b, set, light, focus, cam, extra = {}) => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS) - 1, set, light, focus, cam, ...extra });
export const SHOTS = [
  SH('hook',     0.00, 3.24, 'valley',   'day',    [0, 3.4, -2.5], { r: [24.5, 24], ang: [0, -1.5], h: [7.4, 7.3], fov: [47, 47] }),
  SH('hook2',    3.31, 6.16, 'valley',   'day',    [1.2, 2.5, -3.0], { r: [19, 18.6], ang: [-7, -8], h: [5.2, 5.1], fov: [45, 45] }),
  SH('twist',    6.23, 9.11, 'valley',   'day',    [0, 3.2, -2.5], { r: [22.5, 22], ang: [6, 5], h: [7.2, 7.1], fov: [46, 46] }),
  SH('hats',     9.18, 12.05, 'valley',  'golden', [0, 3.0, -2.0], { r: [24, 23.5], ang: [-4, -5], h: [6.4, 6.3], fov: [46, 46] }),
  SH('library',  12.12, 15.36, 'valley', 'golden', [0.6, 2.7, -2.5], { r: [20.5, 20], ang: [8, 7], h: [5.6, 5.5], fov: [45, 45] }),
  SH('milo',     15.43, 18.28, 'plaza',  'day',    [0, 1.55, 0.6], { r: [7.8, 7.55], ang: [0, 0], h: [2.7, 2.65], fov: [44, 44] }),
  SH('tiny',     18.35, 21.20, 'overlook', 'day',  [0, 2.3, -1.0], { r: [10.6, 10.4], ang: [0, 1.5], h: [3.6, 3.55], fov: [45, 45] }),
  SH('market',   21.27, 24.12, 'laundry', 'indoor', [0, 2.75, -1.2], { r: [11.2, 10.95], ang: [0, 0], h: [3.5, 3.45], fov: [44, 44] }),
  SH('market2',  24.19, 27.04, 'laundry', 'indoor', [0.3, 2.5, -0.8], { r: [10.6, 10.4], ang: [-5, -6], h: [3.1, 3.05], fov: [44, 44] }),
  SH('soup',     27.11, 29.96, 'bakery', 'indoor', [0, 2.75, -1.2], { r: [11.2, 10.95], ang: [0, 0], h: [3.5, 3.45], fov: [44, 44] }),
  SH('soup2',    30.03, 32.88, 'bakery', 'indoor', [-0.3, 2.5, -0.8], { r: [10.6, 10.4], ang: [5, 6], h: [3.1, 3.05], fov: [44, 44] }),
  SH('queue',    32.95, 36.19, 'plaza',  'day',    [0, 2.9, -1.5], { r: [16.5, 16.1], ang: [-3, -4], h: [6.2, 6.1], fov: [46, 46] }),
  SH('queue2',   36.26, 39.11, 'plaza',  'day',    [0.4, 1.6, 0.4], { r: [8.2, 8.0], ang: [4, 3.5], h: [2.8, 2.75], fov: [44, 44] }),
  SH('school',   39.18, 42.03, 'school', 'indoor', [0, 2.75, -1.2], { r: [11.2, 10.95], ang: [0, 0], h: [3.5, 3.45], fov: [44, 44] }),
  SH('school2',  42.10, 44.95, 'school', 'indoor', [0.5, 2.5, -0.8], { r: [10.6, 10.4], ang: [-5, -6], h: [3.1, 3.05], fov: [44, 44] }),
  SH('rally',    45.02, 47.87, 'weather', 'indoor', [0, 2.8, -1.4], { r: [11.4, 11.15], ang: [0, 0], h: [3.55, 3.5], fov: [44, 44] }),
  SH('library2', 47.94, 50.79, 'valley', 'golden', [1.7, 2.7, -3.0], { r: [16.5, 16.1], ang: [-6, -7], h: [4.9, 4.85], fov: [45, 45] }),
  SH('broke',    50.86, 53.71, 'plaza',  'golden', [0, 1.6, 0.4], { r: [8.6, 8.4], ang: [-4, -3.5], h: [2.9, 2.85], fov: [44, 44] }),
  SH('office',   53.78, 56.63, 'valley', 'day',    [-0.6, 2.9, -1.5], { r: [20.5, 20.1], ang: [5, 4], h: [6.0, 5.9], fov: [46, 46] }),
  SH('fired',    56.70, 59.55, 'valley', 'day',    [1.2, 2.6, -3.0], { r: [18, 17.6], ang: [-8, -9], h: [5.0, 4.95], fov: [45, 45] }),
  SH('idea',     59.62, 62.50, 'valley', 'day',    [1.2, 3.0, -1.0], { r: [24.5, 24], ang: [3, 2], h: [7.4, 7.3], fov: [46, 46] }),
  SH('clinic',   62.57, 65.42, 'archive', 'indoor', [0, 2.75, -1.2], { r: [11.2, 10.95], ang: [0, 0], h: [3.5, 3.45], fov: [44, 44] }),
  SH('machine',  65.49, 68.34, 'archive', 'indoor', [-0.3, 2.5, -0.8], { r: [10.6, 10.4], ang: [5, 6], h: [3.1, 3.05], fov: [44, 44] }),
  SH('patient',  68.41, 71.26, 'archive', 'indoor', [0.3, 2.3, -0.4], { r: [9.8, 9.6], ang: [-4, -5], h: [3.1, 3.05], fov: [44, 44] }),
  SH('result',   71.33, 74.20, 'valley', 'day',    [2.2, 2.5, 0], { r: [16.5, 16.1], ang: [6, 5], h: [5.4, 5.3], fov: [45, 45] }),
  SH('rich',     74.27, 77.12, 'valley', 'golden', [-1.2, 3.0, -2.0], { r: [21.5, 21], ang: [-5, -6], h: [6.6, 6.5], fov: [46, 46] }),
  SH('lonely',   77.19, 80.04, 'valley', 'golden', [-3.6, 2.6, -0.6], { r: [13.5, 13.2], ang: [7, 6], h: [4.2, 4.15], fov: [45, 45] }),
  SH('rich2',    80.11, 82.96, 'home',   'indoor', [0.8, 2.4, -0.8], { r: [10.4, 10.15], ang: [-4, -5], h: [3.3, 3.25], fov: [44, 44] }),
  SH('rich3',    83.03, 85.88, 'valley', 'golden', [-1.0, 2.9, -1.5], { r: [20.5, 20], ang: [4, 3], h: [6.2, 6.1], fov: [46, 46] }),
  SH('wings',    85.95, 88.80, 'valley', 'golden', [0, 3.2, -2.5], { r: [24.5, 24], ang: [-3, -4], h: [7.2, 7.1], fov: [46, 46] }),
  SH('fine',     88.87, 91.72, 'plaza',  'day',    [0, 1.55, 0.6], { r: [8.0, 7.8], ang: [0, 1], h: [2.75, 2.7], fov: [44, 44] }),
  SH('soup3',    91.79, 94.64, 'home',   'indoor', [-0.6, 2.5, -0.8], { r: [10.6, 10.35], ang: [4, 5], h: [3.35, 3.3], fov: [44, 44] }),
  SH('laugh',    94.71, 97.56, 'plaza',  'day',    [0, 2.2, -0.8], { r: [13.5, 13.2], ang: [0, -1.5], h: [4.6, 4.55], fov: [45, 45] }),
  SH('callback', 97.63, 101.23, 'valley', 'golden', [0, 3.4, -2.5], { r: [24.5, 24], ang: [0, 1.5], h: [7.4, 7.3], fov: [47, 47] }),
  SH('fan',      101.30, 104.18, 'home', 'indoor', [-0.8, 2.4, -0.8], { r: [10.2, 10.0], ang: [-5, -6], h: [3.25, 3.2], fov: [44, 44] }),
  SH('cta',      104.25, 107.13, 'plaza', 'day',   [0, 1.55, 0.6], { r: [7.8, 7.55], ang: [0, 0], h: [2.7, 2.65], fov: [44, 44] }),
];
export const shotAt = (f) => { let prev = SHOTS[0]; for (const s of SHOTS) { if (f >= s.a && f <= s.b) return s; if (s.b < f) prev = s; } return prev; };
const focusOf = (S) => [SETX[S.set] + S.focus[0], S.focus[1], S.focus[2]];
export const camAt = (f) => {
  // Kamera referensi: diam total / push-orbit sangat pelan. Tanpa drift, bob, roll, whip.
  const S = shotAt(f), t = smooth(clamp((f - S.a) / Math.max(1, S.b - S.a)));
  const F = focusOf(S), c = S.cam;
  const r = lerp(c.r[0], c.r[1], t), ang = lerp(c.ang[0], c.ang[1], t) * Math.PI / 180, h = lerp(c.h[0], c.h[1], t);
  return { pos: [F[0] + Math.sin(ang) * r, h, F[2] + Math.cos(ang) * r],
    look: F, fov: lerp(c.fov[0], c.fov[1], t), roll: 0, shadowAt: F };
};
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f), F = focusOf(S);
  return { focus: Math.hypot(C.pos[0] - F[0], C.pos[1] - F[1], C.pos[2] - F[2]), cinf: S.dof ?? 5, near: 1 }; };
export const worldAt = (f) => { const S = shotAt(f);
  return { shot: S.id, set: S.set, t: f / FPS, lt: (f - S.a) / FPS, k: clamp((f - S.a) / Math.max(1, S.b - S.a)) }; };

// Karakter bean-head BERBADAN kita (pengecualian referensi): kepala putih besar,
// badan pear, lengan/kaki noodle berisi, tangan mitten, sepatu menapak.
const EZRA = { hat: 'cap', hatCol: '#e8762b', outfit: 'hoodie', top: '#159a8c', pants: '#24365e', shoes: '#e8762b' };
const WREN = { hat: 'cap', hatCol: '#e86a9a', outfit: 'tee', top: '#ffd94e', pants: '#7a5fd0', shoes: '#333333' };
const MAYOR = { hat: 'fedora', hatCol: '#24222a', band: '#b8282b', outfit: 'suit', top: '#2b2f3d', shirt: '#f6f3ee', tie: '#b8282b', moustache: '#3a2a22', shoes: '#2b2118' };
const STUDENT = { kid: true, hat: 'cap', hatCol: '#2e9a5c', outfit: 'school', top: '#ffffff', pants: '#3b5b9a', backpack: '#e8762b', shoes: '#222222' };
const EXTRAS = [
  { hairStyle: 'long', hair: '#c8c2b8', outfit: 'tee', top: '#e86a9a', pants: '#7a3a6a', shoes: '#333333' },
  { hairStyle: 'bun', hair: '#1e1714', outfit: 'suit', top: '#3f7a8c', shirt: '#ffffff', tie: '#e0a81c', shoes: '#222222' },
  { hat: 'straw', outfit: 'tee', top: '#e2453c', pants: '#3b5b9a', shoes: '#333333' },
  { hat: 'straw', outfit: 'hoodie', top: '#3fa8d8', pants: '#333a4a', shoes: '#222222' },
  { hat: 'fedora', hatCol: '#7a5230', band: '#159a8c', outfit: 'tee', top: '#f2f0ea', pants: '#24222a', shoes: '#333333' },
  { hairStyle: 'pigtails', hair: '#8a4a22', outfit: 'tee', top: '#4f9a5c', pants: '#e86a9a', shoes: '#333333' },
  { hat: 'straw', outfit: 'overalls', top: '#f2b733', pants: '#5d86b8', shoes: '#333333' },
  { hairStyle: 'curly', hair: '#241a14', outfit: 'hoodie', top: '#c0453e', pants: '#2e3a5c', shoes: '#222222' },
  { kid: true, hairStyle: 'pigtails', hair: '#2b211c', outfit: 'school', top: '#ffffff', pants: '#7a3a6a', backpack: '#3fa8d8', shoes: '#222222' },
  { kid: true, hat: 'cap', hatCol: '#d92b2b', outfit: 'school', top: '#ffffff', pants: '#3b5b9a', backpack: '#2e9a5c', shoes: '#222222' },
];
function actor(T, f, outfit, who, set, dx, dz, o = {}) {
  const seed = o.seed ?? 3;
  const talk = who ? talkAt(who, f) : 0;
  const bob = o.bob ?? Math.abs(Math.sin(f * 0.07 + seed * 2.1)) * 0.014;
  const opts = { expr: o.expr || 'neutral', look: o.look ?? 0, L: o.L || 'hang', R: o.R || 'hang',
    headTilt: q(o.tilt ?? Math.sin(f * 0.04 + seed) * 1.6, 1), blink: o.blink ?? blinkAt(f, seed),
    talk, pose: o.pose || 'stand', walk: o.walk, squash: o.squash || 0, weight: 1.12,
    ear: 0.32, earFlap: 0, back: !!o.back };
  const key = JSON.stringify([outfit, opts, o.flip || 0]);
  return { key, x: SETX[set] + dx, y: (o.ground ?? 0) + bob + (o.yOff || 0), z: dz, s: o.s || 1,
    ground: o.ground ?? 0, roll: o.roll || 0, order: o.order || 2, tint: o.tint,
    draw: (p) => { const g = p.g; g.translate(300, 978); g.scale((o.flip ? -1 : 1) * 1.5, 1.6); T.rick(g, outfit, opts); } };
}
const gest = (f, a, b, speed = 0.13, ph = 0) => ({ a, b, t: q(0.5 + 0.5 * Math.sin(f * speed + ph), 1) });

function castAt(S, f) {
  const lt = (f - S.a) / FPS, k = clamp((f - S.a) / Math.max(1, S.b - S.a));
  const A = [];
  const ezra = (dx, dz, o = {}) => A.push(['ezra', dx, dz, o]);
  const wren = (dx, dz, o = {}) => A.push(['wren', dx, dz, o]);
  const mayor = (dx, dz, o = {}) => A.push(['mayor', dx, dz, o]);
  const ex = (i, dx, dz, o = {}) => A.push(['ex' + i, dx, dz, o]);
  const line = (n, z, spread, o = {}) => { for (let i = 0; i < n; i++)
    ex(i % 10, -spread / 2 + i * (spread / Math.max(1, n - 1)), z - (i % 2) * 0.7,
      { expr: i % 3 ? 'smile' : 'shock', s: 0.96, R: i % 2 ? 'wave' : 'hang', L: i % 3 ? 'hang' : 'mouth',
        bob: Math.abs(Math.sin(f * 0.13 + i * 1.7)) * 0.035, ...o }); };
  switch (S.id) {
    case 'hook': ezra(-0.9, 5.2, { expr: 'grin', s: 1.05, R: 'point', L: 'hip' });
      wren(0.55, 5.0, { expr: 'shock', L: 'mouth', R: 'holdUp', look: -0.4, blink: 0 }); break;
    case 'hook2': wren(2.6, 3.4, { expr: 'shock', s: 1.1, L: 'mouth', R: 'point', blink: 0 });
      ezra(0.9, 3.8, { expr: 'grin', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'twist': ezra(-1.3, 4.6, { expr: 'grin', s: 1.05, R: gest(f, 'point', 'up'), L: 'hip' });
      wren(0.3, 4.9, { expr: 'shock', L: 'up', R: 'up', blink: 0, bob: Math.abs(Math.sin(f * 0.22)) * 0.05 }); break;
    case 'hats': line(5, 4.2, 9.5, { expr: 'shock' });
      ezra(0, 5.6, { expr: 'grin', s: 1.05, R: 'wave', L: 'hip' }); break;
    case 'library': ezra(-1.1, 4.4, { expr: 'smile', s: 1.05, R: 'point', L: 'hip', look: 0.4 });
      wren(0.6, 4.7, { expr: 'smile', R: 'wave' }); break;
    case 'milo': ezra(-1.35, 0.7, { expr: 'grin', s: 1.08, R: 'thumb', L: 'hip' });
      wren(1.35, 0.7, { expr: 'smile', s: 1.05, R: 'wave', look: -0.3 }); break;
    case 'tiny': ezra(-1.25, 2.15, { back: true, s: 1.12, ground: 0.19, L: 'hang', R: 'hang', bob: 0.004 });
      wren(1.25, 2.15, { back: true, s: 1.08, ground: 0.19, L: 'hang', R: 'hang', bob: 0.004 }); break;
    case 'market': ezra(-1.25, 0.6, { expr: 'grin', s: 1.05, R: 'point', L: 'hip', look: 0.4 });
      wren(1.05, 0.9, { expr: 'smile', R: 'wave' }); break;
    case 'market2': wren(0.2, 0.7, { expr: 'shock', s: 1.1, L: 'up', R: 'up', blink: 0, bob: Math.abs(Math.sin(f * 0.24)) * 0.05 });
      ezra(-1.7, 0.4, { expr: 'laugh', R: 'point', look: 0.6 }); break;
    case 'soup': ezra(-1.25, 0.6, { expr: 'grin', s: 1.05, R: gest(f, 'point', 'hold'), L: 'hip', look: 0.4 });
      wren(1.05, 0.9, { expr: 'smile', L: 'hold', R: 'hold' }); break;
    case 'soup2': ezra(0.9, 0.7, { expr: 'smile', s: 1.08, R: 'holdUp', L: 'hip' });
      wren(-1.2, 0.5, { expr: 'shock', L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'queue': ezra(-1.6, 2.6, { expr: 'grin', s: 1.05, R: 'up', L: 'point' });
      wren(0.2, 3.0, { expr: 'shock', L: 'up', R: 'up', blink: 0 }); line(6, 0.4, 9); break;
    case 'queue2': wren(1.15, 0.8, { expr: 'laugh', s: 1.1, R: 'holdUp', L: 'up', bob: Math.abs(Math.sin(f * 0.22)) * 0.05 });
      ezra(-0.9, 0.6, { expr: 'grin', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'school': A.push(['student', -0.9, 0.7, { expr: 'nervous', s: 1.15, R: 'holdUp', look: 0.4 }]);
      ex(1, 1.35, 0.3, { expr: 'stern', L: 'cross', R: 'point', look: -0.5 });
      ex(8, -2.6, -0.4, { expr: 'shock', s: 1.05, L: 'mouth' }); ex(9, 3.0, -0.5, { expr: 'laugh', s: 1.05, R: 'point' }); break;
    case 'school2': A.push(['student', 0.1, 0.8, { expr: 'shock', s: 1.25, L: 'up', R: 'up', blink: 0 }]);
      ezra(-2.1, 0.3, { expr: 'laugh', R: 'point', look: 0.6 });
      ex(1, 2.2, 0.1, { expr: 'shock', L: 'mouth', R: 'mouth' }); break;
    case 'rally': mayor(0, 0.15, { expr: 'grin', s: 1.12, R: 'up', L: 'point' });
      ezra(-1.95, 0.9, { expr: 'shock', L: 'mouth', look: 0.5 });
      wren(1.95, 0.9, { expr: 'shock', R: 'mouth', look: -0.5, blink: 0 }); break;
    case 'library2': ezra(-0.6, 4.2, { expr: 'shock', s: 1.08, L: 'mouth', R: 'point', blink: 0 });
      wren(1.1, 4.5, { expr: 'shock', L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'broke': wren(1.15, 0.8, { expr: 'shock', s: 1.1, L: 'mouth', R: 'point', blink: 0 });
      ezra(-1.0, 0.6, { expr: 'nervous', L: 'mouth', look: 0.5 }); break;
    case 'office': mayor(-1.9, 4.9, { expr: 'stern', s: 1.1, R: 'point', L: 'hip', look: 0.5 });
      ezra(0.2, 5.3, { expr: 'nervous', L: 'hold', R: 'hold' }); line(4, 2.2, 10); break;
    case 'fired': ezra(-0.8, 3.9, { expr: 'shock', s: 1.08, L: 'mouth', R: 'point', blink: 0 });
      wren(0.9, 4.2, { expr: 'shock', L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'idea': ezra(-1.5, 5.2, { expr: 'shock', s: 1.05, L: 'up', R: 'up', blink: 0 });
      wren(0.1, 5.5, { expr: 'shock', L: 'mouth', R: 'mouth', blink: 0 }); line(5, 2.6, 11); break;
    case 'clinic': ezra(-1.25, 0.6, { expr: 'think', s: 1.05, L: 'chin', R: 'point', look: 0.4 });
      wren(0.95, 0.9, { expr: 'nervous', L: 'mouth' }); break;
    case 'machine': ezra(-0.9, 0.7, { expr: 'smile', s: 1.08, R: 'point', L: 'hip', look: 0.4 });
      wren(1.25, 0.5, { expr: 'shock', L: 'mouth', blink: 0 }); break;
    case 'patient': wren(1.05, 0.8, { expr: 'shock', s: 1.1, L: 'mouth', R: 'mouth', blink: 0 });
      ezra(-1.05, 0.6, { expr: 'grin', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'result': ezra(-1.6, 4.3, { expr: 'grin', s: 1.05, R: 'point', L: 'hip', look: 0.6 });
      ex(7, 5.9, 2.1, { expr: 'neutral', s: 1.05, L: 'mouth', R: 'holdUp' });
      wren(0.1, 4.6, { expr: 'laugh', L: 'mouth' }); break;
    case 'rich': ezra(-1.4, 4.7, { expr: 'grin', s: 1.05, R: 'up', L: 'point' });
      wren(0.3, 5.0, { expr: 'shock', L: 'mouth', R: 'wave' }); line(5, 2.0, 11); break;
    case 'lonely': ezra(-1.5, 2.6, { expr: 'nervous', s: 1.12, L: 'mouth', R: 'point', tilt: 4 });
      wren(0.6, 3.0, { expr: 'think', L: 'chin', R: 'cross', look: -0.5 }); break;
    case 'rich2': ezra(0.55, 0.8, { expr: 'grin', s: 1.1, R: 'point', L: 'hip', look: 0.6 });
      wren(-1.55, 0.5, { expr: 'shock', L: 'mouth', R: 'up', blink: 0 }); break;
    case 'rich3': line(6, 3.1, 11.5, { expr: 'grin', L: 'hold', R: 'hold', tilt: -4,
        bob: Math.abs(Math.sin(f * 0.18)) * 0.03 });
      ezra(0, 4.9, { expr: 'grin', s: 1.08, L: 'hold', R: 'hold', tilt: -5 }); break;
    case 'wings': ezra(-1.2, 5.0, { expr: 'smile', s: 1.05, R: 'wave', L: 'hip' });
      wren(0.5, 5.3, { expr: 'smile', R: 'wave' }); line(5, 2.4, 11); break;
    case 'fine': ezra(-0.95, 0.7, { expr: 'smile', s: 1.1, L: 'hang', R: 'hang', blink: 0, bob: 0.004 });
      wren(1.15, 0.7, { expr: 'smile', s: 1.05, bob: 0.004 }); break;
    case 'soup3': wren(0.75, 0.8, { expr: 'nervous', s: 1.1, L: 'hold', R: 'hold', look: -0.4 });
      ezra(-1.5, 0.5, { expr: 'shock', L: 'mouth', blink: 0 }); break;
    case 'laugh': mayor(0, 0.9, { expr: 'grin', s: 1.15, L: 'up', R: 'wave' }); line(6, -1.3, 11.5);
      ezra(-3.4, 1.6, { expr: 'smile', R: 'wave' }); wren(3.4, 1.6, { expr: 'smile', L: 'wave' }); break;
    case 'callback': ezra(-0.9, 5.2, { expr: 'bored', s: 1.05, L: 'hang', R: 'hang', tilt: 5 });
      wren(0.55, 5.0, { expr: 'smile', R: 'wave' }); break;
    case 'fan': ezra(-0.7, 0.8, { expr: 'bored', s: 1.12, L: 'hang', R: 'point', tilt: 6, look: -0.5 });
      wren(1.35, 0.5, { expr: 'smile', L: 'wave' }); break;
    case 'cta': ezra(-1.35, 0.7, { expr: 'wink', s: 1.1, R: 'wave', L: 'thumb' });
      wren(1.35, 0.7, { expr: 'laugh', s: 1.05, L: 'up', R: 'up', bob: Math.abs(Math.sin(f * 0.22)) * 0.05 }); break;
    default: ezra(0, 0, { expr: 'grin', R: 'up' });
  }
  return A;
}
const OUTFIT_OF = (kind) => kind === 'ezra' ? EZRA : kind === 'wren' ? WREN
  : kind === 'mayor' ? MAYOR : kind === 'student' ? STUDENT
  : EXTRAS[+kind.slice(2) % EXTRAS.length];
const WHO_OF = (kind) => kind === 'ezra' ? 'hero' : kind === 'wren' ? 'neighbor'
  : kind === 'mayor' ? 'boss' : kind === 'student' ? 'student' : null;
export const actorsAt = (f, T) => { const S = shotAt(f);
  return castAt(S, f).map(([kind, dx, dz, o], i) =>
    actor(T, f, OUTFIT_OF(kind), WHO_OF(kind), S.set, dx, dz, { seed: 3 + i * 7, ...o })); };
const HELD = { queue2: ['money', 'wren', 'R', 'holdUp'], school: ['homework', 'student', 'R', 'holdUp'] };
const HAND = { holdUp: [0.43, 1.12], hold: [0.21, 0.88], point: [0.72, 1.17], up: [0.43, 1.38], hang: [0.40, 0.72] };
export const heldAt = (f) => { const S = shotAt(f), h = HELD[S.id]; if (!h) return null;
  const cast = castAt(S, f).find(([kind]) => kind === h[1]); if (!cast) return null;
  const [, dx, dz, o] = cast, [hx, hy] = HAND[h[3]] || HAND.holdUp;
  return { prop: h[0], x: SETX[S.set] + dx, z: dz, ground: o.ground ?? 0, s: o.s || 1,
    side: h[2] === 'R' ? 1 : -1, hx, hy }; };
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const S = shotAt(f), X = SETX[S.set], out = [];
  if (['queue', 'queue2', 'cta', 'wings'].includes(S.id)) {
    for (let i = 0; i < 5; i++) { const t = ((f * 0.02 + i / 5) % 1), a = i * 2.4 + f * 0.008;
      out.push(FX('star' + q(t, 1), (p) => T.fxStars(p, t),
        [X + Math.cos(a) * 2.4, 3.1 + Math.sin(t * 6.28) * 0.45, 0.6 + Math.sin(a) * 0.8], 0.30)); }
  }
  return out;
};
