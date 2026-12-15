// Video 331 wave-hat-service — ORISINAL. Bean-head kartu, tiap melambai angin kecil meniup topi, Bram pemalu buka Wave Hat Service.
// 36 komposisi, 10 sub-lokasi, camera flight kontinu, TANPA MUSIK, caption Anton 0,00dtk.
export const FPS = 30, TOTAL = 2965;
export const SETPOS = { street: [0, 0], school: [-30, -8], market: [-21, -23], rally: [2, -31],
  home: [24, -22], office: [31, -6], clinic: [29, 13], clinicout: [13, 29], mansion: [-9, 31], sky: [-27, 15] };
export const SETX = Object.fromEntries(Object.entries(SETPOS).map(([k, v]) => [k, v[0]]));
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
export const WORDS = [["neighbor", 0.0, 0.372], ["neighbor", 0.372, 0.744], ["neighbor", 0.744, 1.116], ["neighbor", 1.116, 1.488], ["neighbor", 1.488, 1.674], ["neighbor", 1.674, 1.953], ["neighbor", 1.953, 2.325], ["hero", 2.54, 2.71], ["hero", 2.71, 2.881], ["hero", 2.881, 3.221], ["hero", 3.221, 3.732], ["hero", 3.732, 4.158], ["hero", 4.158, 4.329], ["hero", 4.329, 4.669], ["hero", 4.669, 5.01], ["hero", 5.38, 5.898], ["hero", 5.898, 6.071], ["hero", 6.071, 6.301], ["hero", 6.301, 6.761], ["hero", 6.761, 7.279], ["hero", 7.279, 7.452], ["hero", 7.452, 7.855], ["hero", 7.92, 8.425], ["hero", 8.425, 8.641], ["hero", 8.641, 8.93], ["hero", 8.93, 9.218], ["hero", 9.218, 9.651], ["hero", 9.651, 9.939], ["hero", 9.939, 10.372], ["student", 10.46, 10.996], ["student", 10.996, 11.15], ["student", 11.15, 11.456], ["student", 11.456, 11.763], ["student", 11.763, 12.069], ["student", 12.069, 12.299], ["student", 12.299, 12.912], ["hero", 13.0, 13.135], ["hero", 13.135, 13.542], ["hero", 13.542, 13.88], ["hero", 13.88, 14.151], ["hero", 14.151, 14.693], ["hero", 14.693, 15.167], ["hero", 15.167, 15.302], ["hero", 15.302, 15.776], ["seller", 15.83, 16.075], ["seller", 16.075, 16.483], ["seller", 16.483, 16.727], ["seller", 16.727, 17.054], ["seller", 17.054, 17.38], ["seller", 17.38, 17.87], ["seller", 17.87, 18.196], ["seller", 18.196, 18.604], ["politician", 18.67, 18.823], ["politician", 18.823, 19.356], ["politician", 19.356, 19.661], ["politician", 19.661, 19.966], ["politician", 19.966, 20.195], ["politician", 20.195, 20.805], ["politician", 20.805, 20.958], ["politician", 20.958, 21.415], ["hero", 21.51, 21.793], ["hero", 21.793, 22.006], ["hero", 22.006, 22.289], ["hero", 22.289, 22.572], ["hero", 22.572, 22.785], ["hero", 22.785, 22.997], ["hero", 22.997, 23.21], ["hero", 23.21, 23.493], ["neighbor", 24.35, 24.719], ["neighbor", 24.719, 24.903], ["neighbor", 24.903, 25.179], ["neighbor", 25.179, 25.364], ["neighbor", 25.364, 25.825], ["neighbor", 25.825, 26.193], ["neighbor", 26.193, 26.654], ["neighbor", 26.654, 27.115], ["hero", 27.19, 27.533], ["hero", 27.533, 27.704], ["hero", 27.704, 28.047], ["hero", 28.047, 28.219], ["hero", 28.219, 28.733], ["hero", 28.733, 28.99], ["hero", 28.99, 29.333], ["hero", 29.333, 29.934], ["hero", 30.02, 30.289], ["hero", 30.289, 30.491], ["hero", 30.491, 30.761], ["hero", 30.761, 30.963], ["hero", 30.963, 31.501], ["hero", 31.501, 32.04], ["hero", 32.04, 32.511], ["hero", 32.511, 32.781], ["neighbor", 32.86, 33.269], ["neighbor", 33.269, 33.473], ["neighbor", 33.473, 33.745], ["neighbor", 33.745, 34.086], ["neighbor", 34.086, 34.358], ["neighbor", 34.358, 34.563], ["neighbor", 34.563, 35.108], ["neighbor", 35.108, 35.448], ["hero", 35.7, 35.84], ["hero", 35.84, 35.981], ["hero", 35.981, 36.402], ["hero", 36.402, 36.612], ["hero", 36.612, 37.104], ["hero", 37.104, 37.455], ["hero", 37.455, 37.735], ["hero", 37.735, 37.946], ["hero", 37.946, 38.437], ["hero", 38.84, 39.103], ["hero", 39.103, 39.455], ["hero", 39.455, 39.718], ["hero", 39.718, 40.245], ["hero", 40.245, 40.596], ["hero", 40.596, 40.947], ["hero", 40.947, 41.298], ["boss", 41.38, 41.582], ["boss", 41.582, 42.054], ["boss", 42.054, 42.391], ["boss", 42.391, 42.525], ["boss", 42.525, 42.728], ["boss", 42.728, 43.132], ["boss", 43.132, 43.604], ["boss", 43.604, 44.143], ["hero", 44.21, 44.359], ["hero", 44.359, 44.732], ["hero", 44.732, 44.956], ["hero", 44.956, 45.403], ["hero", 45.403, 45.925], ["hero", 45.925, 46.149], ["hero", 46.149, 46.373], ["hero", 46.373, 46.895], ["hero", 46.895, 47.268], ["student", 47.35, 47.497], ["student", 47.497, 47.718], ["student", 47.718, 48.159], ["student", 48.159, 48.307], ["student", 48.307, 48.748], ["student", 48.748, 49.263], ["student", 49.263, 49.631], ["hero", 49.89, 50.016], ["hero", 50.016, 50.395], ["hero", 50.395, 50.774], ["hero", 50.774, 51.216], ["hero", 51.216, 51.658], ["hero", 51.658, 51.973], ["hero", 51.973, 52.352], ["hero", 52.43, 52.614], ["hero", 52.614, 52.922], ["hero", 52.922, 53.475], ["hero", 53.475, 53.721], ["hero", 53.721, 54.09], ["hero", 54.09, 54.582], ["hero", 54.582, 54.766], ["hero", 54.766, 55.197], ["neighbor", 55.27, 55.594], ["neighbor", 55.594, 55.838], ["neighbor", 55.838, 56.081], ["neighbor", 56.081, 56.568], ["neighbor", 56.568, 56.892], ["neighbor", 56.892, 57.217], ["neighbor", 57.217, 57.541], ["neighbor", 57.541, 58.028], ["hero", 58.11, 58.254], ["hero", 58.254, 58.615], ["hero", 58.615, 58.831], ["hero", 58.831, 59.264], ["hero", 59.264, 59.625], ["hero", 59.625, 60.129], ["hero", 60.129, 60.562], ["hero", 60.65, 60.932], ["hero", 60.932, 61.073], ["hero", 61.073, 61.355], ["hero", 61.355, 61.708], ["hero", 61.708, 61.92], ["hero", 61.92, 62.413], ["hero", 62.413, 62.977], ["hero", 62.977, 63.401], ["seller", 63.48, 63.699], ["seller", 63.699, 63.992], ["seller", 63.992, 64.211], ["seller", 64.211, 64.796], ["seller", 64.796, 65.089], ["seller", 65.089, 65.674], ["seller", 65.674, 65.967], ["seller", 65.967, 66.259], ["hero", 66.32, 66.816], ["hero", 66.816, 66.94], ["hero", 66.94, 67.436], ["hero", 67.436, 67.683], ["hero", 67.683, 68.117], ["hero", 68.117, 68.365], ["hero", 68.365, 68.737], ["hero", 68.737, 68.861], ["neighbor", 69.16, 69.495], ["neighbor", 69.495, 69.746], ["neighbor", 69.746, 70.415], ["neighbor", 70.415, 70.582], ["neighbor", 70.582, 71.084], ["neighbor", 71.084, 71.419], ["neighbor", 71.419, 71.586], ["neighbor", 71.586, 71.921], ["hero", 72.0, 72.287], ["hero", 72.287, 72.502], ["hero", 72.502, 72.86], ["hero", 72.86, 73.146], ["hero", 73.146, 73.361], ["hero", 73.361, 73.791], ["hero", 73.791, 74.078], ["hero", 74.078, 74.508], ["student", 74.84, 75.035], ["student", 75.035, 75.295], ["student", 75.295, 75.49], ["student", 75.49, 75.75], ["student", 75.75, 76.075], ["student", 76.075, 76.4], ["student", 76.4, 76.53], ["student", 76.53, 77.05], ["hero", 77.67, 77.811], ["hero", 77.811, 78.305], ["hero", 78.305, 78.516], ["hero", 78.516, 78.869], ["hero", 78.869, 79.221], ["hero", 79.221, 79.362], ["hero", 79.362, 79.715], ["hero", 79.715, 80.279], ["hero", 80.51, 80.815], ["hero", 80.815, 80.968], ["hero", 80.968, 81.35], ["hero", 81.35, 81.655], ["hero", 81.655, 81.961], ["hero", 81.961, 82.343], ["hero", 82.343, 82.801], ["hero", 83.05, 83.195], ["hero", 83.195, 83.628], ["hero", 83.628, 84.062], ["hero", 84.062, 84.568], ["hero", 84.568, 84.929], ["hero", 84.929, 85.146], ["hero", 85.146, 85.435], ["hero", 85.59, 85.903], ["hero", 85.903, 86.091], ["hero", 86.091, 86.467], ["hero", 86.467, 86.843], ["hero", 86.843, 87.031], ["hero", 87.031, 87.532], ["hero", 87.532, 87.971], ["hero", 87.971, 88.347], ["neighbor", 88.43, 88.814], ["neighbor", 88.814, 89.198], ["neighbor", 89.198, 89.582], ["neighbor", 89.582, 89.966], ["neighbor", 89.966, 90.158], ["neighbor", 90.158, 90.446], ["neighbor", 90.446, 90.831], ["hero", 90.97, 91.272], ["hero", 91.272, 91.498], ["hero", 91.498, 91.724], ["hero", 91.724, 92.101], ["hero", 92.101, 92.327], ["hero", 92.327, 92.628], ["hero", 92.628, 93.232], ["hero", 93.51, 94.047], ["hero", 94.047, 94.355], ["hero", 94.355, 94.815], ["hero", 94.815, 95.199], ["hero", 95.199, 95.353], ["hero", 95.353, 95.66], ["hero", 95.66, 95.967], ["hero", 96.05, 96.721], ["hero", 96.721, 97.019], ["hero", 97.019, 97.391], ["hero", 97.391, 97.615], ["hero", 97.615, 97.913], ["hero", 97.913, 98.211], ["hero", 98.211, 98.509]];
const talkAt = (who, f) => { const t = f / FPS;
  for (const w of WORDS) { if (w[0] !== who) continue; if (t >= w[1] && t <= w[2]) return ((t - w[1]) * 9) % 1 < 0.55 ? 1 : 0.25; if (w[1] > t) break; }
  return 0; };
const blinkAt = (f, seed) => { const per = 41 + (seed * 17) % 29, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
export const LIGHTS = {
  day:    { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.98, sun: '#fff1dc', sunI: 2.2, fog: '#cadcf0', fogNear: 0.32, fogFar: 420, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.27, shadowExt: 15, rimI: 1.15, bounceI: 0.4 },
  golden: { az: 25, el: 20, sky: '#b8a8d8', ground: '#7a5c48', hemi: 0.92, sun: '#ffb46c', sunI: 2.45, fog: '#f0c49c', fogNear: 0.32, fogFar: 400, skyTop: '#6f7fc0', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, vig: 0.3, shadowExt: 15, rimI: 1.25, bounceI: 0.45 },
  indoor: { az: 120, el: 55, sky: '#ffe6c4', ground: '#8a6a4e', hemi: 1.02, sun: '#ffe2b8', sunI: 1.95, fog: '#e8d8bc', fogNear: 0.32, fogFar: 220, skyTop: '#8a6a4e', skyHor: '#e8d0a8', sat: 1.08, vig: 0.32, shadowExt: 11, rimI: 0.95, bounceI: 0.55 },
  clinic: { az: 120, el: 55, sky: '#e8f4ff', ground: '#9ab8c8', hemi: 1.08, sun: '#ffffff', sunI: 1.9, fog: '#dceef8', fogNear: 0.32, fogFar: 220, skyTop: '#7ab8d8', skyHor: '#e8f4fa', sat: 1.08, vig: 0.26, shadowExt: 11, rimI: 1.0, bounceI: 0.5 },
  night:  { az: 200, el: 38, sky: '#7a8ac8', ground: '#4c4460', hemi: 1.38, sun: '#c8d8ff', sunI: 2.25, fog: '#3a4470', fogNear: 0.32, fogFar: 300, skyTop: '#1c2450', skyHor: '#5a5a94', sat: 1.14, vig: 0.3, shadowExt: 14, rimI: 1.3, rim: '#ff9ad5', bounceI: 0.35, bounce: '#ff8a5c' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
// REPAIR 15 Des 2026 — akar luma jump 42,4 @72dtk: preset cahaya ganti INSTAN
// night->indoor di frame 2160, di tengah camera flight 36 frame (b-10..b+26).
// Fix akar (tanpa blur/crop): blend preset cahaya/exposure selaras flight.
// Transisi kontras tinggi (night<->indoor/clinic/day) diblend 72 frame
// berpusat di batas shot (adaptasi mata), transisi lain selaras jendela flight.
const _hex = (h) => { h = String(h || '#000').replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const _mixHex = (a, b, t) => '#' + _hex(a).map((v, i) => Math.round(lerp(v, _hex(b)[i], t)).toString(16).padStart(2, '0')).join('');
const _NUM = ['az', 'el', 'hemi', 'sunI', 'fogNear', 'fogFar', 'sunSize', 'sat', 'vig', 'shadowExt', 'rimI', 'bounceI'];
const _COL = { sky: '#ffffff', ground: '#888888', sun: '#ffffff', fog: '#cccccc', skyTop: '#88aacc', skyHor: '#ddeeff',
  sunDisc: '#000000', rim: '#cfe4ff', bounce: '#ffd9b0', gain: '#ffffff', lift: '#000000' };
const _DEF = { sunSize: 0, sat: 1.08, vig: 0.22, shadowExt: 15, rimI: 0.9, bounceI: 0.4 };
function blendLight(A, B, t) {
  const out = { ...A };
  for (const k of _NUM) out[k] = lerp(A[k] ?? _DEF[k] ?? 0, B[k] ?? _DEF[k] ?? 0, t);
  for (const [k, d] of Object.entries(_COL)) out[k] = _mixHex(A[k] || d, B[k] || d, t);
  return out;
}
export const lightAt = (f) => {
  for (let i = 0; i < SHOTS.length - 1; i++) {
    const p = SHOTS[i], c = SHOTS[i + 1];
    if (p.light === c.light) continue;
    const hi = (p.light === 'night') !== (c.light === 'night') &&
      ['indoor', 'clinic', 'day'].includes(p.light === 'night' ? c.light : p.light);
    const T0 = hi ? p.b - 36 : p.b - 10, T1 = hi ? p.b + 36 : p.b + 26;
    if (f < T0 || f > T1) continue;
    return blendLight(LIGHTS[p.light], LIGHTS[c.light], smooth((f - T0) / (T1 - T0)));
  }
  return lightFor(shotAt(f));
};
const SH = (id, a, b, set, light, focus, cam, extra = {}) => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS) - 1, set, light, focus, cam, ...extra });
export const SHOTS = [
  SH('hook',0.00,2.54,'street','day',[0, 1.3, 0.8],{r:[4.35, 3.95],ang:[-15, 7],h:[1.65, 1.5],fov:[42, 41]},{dof:8}),
  SH('hook2',2.54,5.38,'street','day',[0, 1.35, 0.7],{r:[5.2, 4.5],ang:[16, -8],h:[1.9, 1.6],fov:[44, 42]},{dof:6}),
  SH('twist',5.38,7.92,'street','day',[0.35, 1.45, 0.5],{r:[4.4, 3.4],ang:[-20, 10],h:[1.5, 1.75],fov:[45, 38]},{dof:9}),
  SH('because',7.92,10.46,'street','golden',[0, 1.4, 0.4],{r:[7.4, 6.4],ang:[22, -12],h:[2.5, 1.9],fov:[46, 44]},{dof:4}),
  SH('school',10.46,13.00,'school','indoor',[0, 1.3, 0],{r:[5.6, 4.7],ang:[-18, 8],h:[1.9, 1.65],fov:[44, 42]},{dof:6}),
  SH('school2',13.00,15.83,'school','indoor',[0.2, 1.25, 0],{r:[8.2, 7.0],ang:[24, -14],h:[2.6, 2.0],fov:[47, 45]},{dof:4}),
  SH('market',15.83,18.67,'market','day',[0, 1.35, -0.3],{r:[6.2, 5.2],ang:[-22, 10],h:[2.0, 1.7],fov:[45, 43]},{dof:5}),
  SH('rally',18.67,21.51,'rally','day',[0, 1.55, -0.6],{r:[7.8, 6.6],ang:[-16, 12],h:[2.4, 1.95],fov:[46, 44]},{dof:4}),
  SH('rally2',21.51,24.35,'rally','day',[0, 1.7, -0.5],{r:[9.2, 7.8],ang:[20, -10],h:[3.2, 2.5],fov:[47, 45]},{dof:3}),
  SH('hats2',24.35,27.19,'street','day',[0.45, 1.45, 0.4],{r:[4.2, 3.5],ang:[14, -8],h:[1.75, 1.6],fov:[42, 39]},{dof:9}),
  SH('milo',27.19,30.02,'street','golden',[-0.2, 1.35, 0.5],{r:[4.8, 4.0],ang:[-14, 9],h:[1.6, 1.8],fov:[43, 41]},{dof:7}),
  SH('soup',30.02,32.86,'home','indoor',[0, 1.3, 0],{r:[5.8, 4.9],ang:[-18, 8],h:[1.95, 1.7],fov:[44, 42]},{dof:6}),
  SH('soup2',32.86,35.70,'home','indoor',[-0.3, 1.35, 0.2],{r:[4.4, 3.7],ang:[16, -7],h:[1.7, 1.6],fov:[43, 40]},{dof:8}),
  SH('idea',35.70,38.84,'clinicout','day',[0, 1.45, 0.3],{r:[9.0, 7.6],ang:[-24, 12],h:[3.4, 2.4],fov:[47, 45]},{dof:3}),
  SH('clinic',38.84,41.38,'clinic','clinic',[0, 1.45, -0.5],{r:[7.8, 6.6],ang:[-20, 10],h:[2.5, 1.95],fov:[46, 44]},{dof:4}),
  SH('patient',41.38,44.21,'clinic','clinic',[0.5, 1.4, 0],{r:[4.7, 4.0],ang:[-15, 8],h:[1.75, 1.6],fov:[43, 41]},{dof:7}),
  SH('machine',44.21,47.35,'clinic','clinic',[0.15, 1.35, -0.4],{r:[6.0, 5.0],ang:[20, -10],h:[2.1, 1.75],fov:[45, 43]},{dof:6}),
  SH('result',47.35,49.89,'clinic','clinic',[0.4, 1.45, 0],{r:[4.3, 3.6],ang:[14, -7],h:[1.7, 1.85],fov:[43, 39]},{dof:9}),
  SH('queue',49.89,52.43,'clinicout','day',[0, 1.4, 0.2],{r:[9.8, 8.6],ang:[-26, 12],h:[3.6, 2.6],fov:[47, 45]},{dof:3}),
  SH('queue2',52.43,55.27,'clinicout','golden',[0, 1.5, 0],{r:[11.5, 10.0],ang:[22, -14],h:[4.8, 3.4],fov:[48, 46]},{dof:2}),
  SH('rich',55.27,58.11,'mansion','golden',[0, 1.6, -0.6],{r:[10.5, 9.0],ang:[-22, 10],h:[3.4, 2.5],fov:[47, 45]},{dof:3}),
  SH('rich2',58.11,60.65,'clinic','clinic',[0.5, 1.4, 0],{r:[4.8, 4.1],ang:[15, -7],h:[1.75, 1.6],fov:[43, 41]},{dof:7}),
  SH('lonely',60.65,63.48,'mansion','night',[0, 1.35, 0.4],{r:[8.6, 7.4],ang:[20, -12],h:[2.8, 2.1],fov:[46, 44]},{dof:4}),
  SH('market2',63.48,66.32,'market','night',[0.3, 1.4, 0],{r:[4.6, 3.8],ang:[18, -6],h:[1.7, 1.85],fov:[43, 40]},{dof:8}),
  SH('hats',66.32,69.16,'sky','night',[0, 1.4, 0.3],{r:[9.6, 8.4],ang:[-26, 14],h:[3.0, 2.3],fov:[47, 45]},{dof:3}),
  SH('broke',69.16,72.00,'street','night',[0, 1.25, 0.6],{r:[7.6, 6.5],ang:[24, -12],h:[2.7, 2.0],fov:[46, 44]},{dof:4}),
  SH('library',72.00,74.84,'office','indoor',[0, 1.4, 0.2],{r:[6.6, 5.6],ang:[-20, 10],h:[2.2, 1.8],fov:[45, 43]},{dof:5}),
  SH('school3',74.84,77.67,'school','indoor',[0.1, 1.4, 0.5],{r:[5.0, 4.2],ang:[18, -9],h:[1.8, 1.65],fov:[43, 41]},{dof:7}),
  SH('tiny',77.67,80.51,'street','golden',[-0.2, 1.5, 0.5],{r:[3.3, 2.75],ang:[12, -5],h:[1.7, 1.62],fov:[44, 37]},{dof:10}),
  SH('idea2',80.51,83.05,'street','golden',[-0.2, 1.45, 0.5],{r:[4.6, 3.9],ang:[16, -8],h:[1.75, 1.95],fov:[43, 40]},{dof:8}),
  SH('wings',83.05,85.59,'clinic','night',[0, 2.0, 0],{r:[6.8, 8.6],ang:[-18, 10],h:[2.2, 4.0],fov:[44, 47]},{dof:5}),
  SH('fly',85.59,88.43,'street','golden',[0, 1.4, 0.5],{r:[7.2, 5.8],ang:[-24, 16],h:[3.0, 2.2],fov:[46, 48]},{dof:3}),
  SH('callback',88.43,90.97,'street','golden',[0, 1.8, 0.6],{r:[6.2, 4.6],ang:[-14, 8],h:[3.4, 2.2],fov:[45, 42]},{dof:6}),
  SH('laugh',90.97,93.51,'street','golden',[0, 1.45, 0.6],{r:[5.6, 4.6],ang:[18, -10],h:[2.2, 1.8],fov:[45, 42]},{dof:5}),
  SH('callback2',93.51,96.05,'street','day',[0, 1.4, 0.6],{r:[5.2, 4.4],ang:[-16, 9],h:[2.0, 1.7],fov:[44, 42]},{dof:6}),
  SH('cta',96.05,98.84,'street','day',[0, 1.45, 0.7],{r:[4.4, 3.7],ang:[12, -9],h:[1.9, 1.65],fov:[43, 41]},{dof:8}),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const focusOf = (S) => [SETPOS[S.set][0] + S.focus[0], S.focus[1], SETPOS[S.set][1] + S.focus[2]];
function camRaw(S, f) {
  const t = smooth(clamp((f - S.a) / Math.max(1, S.b - S.a)));
  const F = focusOf(S), c = S.cam;
  const r = lerp(c.r[0], c.r[1], t), ang = lerp(c.ang[0], c.ang[1], t) * Math.PI / 180, h = lerp(c.h[0], c.h[1], t);
  const drift = Math.sin(f * 0.021) * 0.025, bob = Math.sin(f * 0.017 + 1.3) * 0.018;
  return { pos: [F[0] + Math.sin(ang) * r + drift, h + bob, F[2] + Math.cos(ang) * r],
    look: [F[0] + Math.sin(f * 0.013) * 0.04, F[1] + Math.sin(f * 0.019) * 0.02, F[2]],
    fov: lerp(c.fov[0], c.fov[1], t), roll: lerp((c.roll || [0, 0])[0], (c.roll || [0, 0])[1], t) + Math.sin(f * 0.015) * 0.35,
    shadowAt: F };
}
export const camAt = (f) => {
  // Transisi 24 frame berpusat di batas shot: kamera mundur ke sisi terbuka set,
  // naik melengkung di atas atap menyorot rumah-rumah sepanjang jalan, lalu turun
  // masuk sisi terbuka set tujuan. Jalur benar: tidak menembus dinding/atap,
  // tidak teleport, tidak frame kosong (set tetangga dalam satu kota rapat).
  for (let i = 0; i < SHOTS.length - 1; i++) {
    const b = SHOTS[i].b, T0 = b - 10, T1 = b + 26;
    if (f < T0 || f > T1) continue;
    const p = camRaw(SHOTS[i], b), c = camRaw(SHOTS[i + 1], Math.min(SHOTS[i + 1].b, SHOTS[i + 1].a + 26));
    const dist = Math.hypot(c.pos[0] - p.pos[0], c.pos[2] - p.pos[2]);
    if (dist < 0.01) break;
    const t = smooth((f - T0) / (T1 - T0)), u = 1 - t;
    const ctrl = [(p.pos[0] + c.pos[0]) / 2, Math.max(p.pos[1], c.pos[1]) + 4.6 + dist * 0.48,
                  Math.max(p.pos[2], c.pos[2]) + 7.5];
    const pos = [0, 1, 2].map((j) => u * u * p.pos[j] + 2 * u * t * ctrl[j] + t * t * c.pos[j]);
    const midLook = [(p.look[0] + c.look[0]) / 2, 2.6, (p.look[2] + c.look[2]) / 2];
    const look = [0, 1, 2].map((j) => u * u * p.look[j] + 2 * u * t * midLook[j] + t * t * c.look[j]);
    return { pos, look, fov: lerp(p.fov, c.fov, t) + Math.sin(t * Math.PI) * 5,
      roll: lerp(p.roll, c.roll, t) + Math.sin(t * Math.PI) * 1.6,
      shadowAt: lerp3(p.shadowAt, c.shadowAt, t), whip: Math.sin(t * Math.PI) };
  }
  return camRaw(shotAt(f), f);
};
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f), F = focusOf(S);
  return { focus: Math.hypot(C.pos[0] - F[0], C.pos[1] - F[1], C.pos[2] - F[2]), cinf: C.whip ? 0 : (S.dof ?? 5), near: 0.32 }; };
export const worldAt = (f) => { const S = shotAt(f);
  return { shot: S.id, set: S.set, t: f / FPS, lt: (f - S.a) / FPS, k: clamp((f - S.a) / Math.max(1, S.b - S.a)) }; };
const MILO = { hat: 'beanie', hatCol: '#7a3a6a', outfit: 'hoodie', top: '#159a8c', pants: '#3a3a5a', glasses: 'round', shoes: '#7a2b3a' };
const MILO_DOC = { hat: 'beanie', hatCol: '#7a3a6a', outfit: 'suit', top: '#0c5a50', shirt: '#fdf6ec', tie: '#f2b733', glasses: 'round', shoes: '#7a2b3a' };
const NEIGH = { hat: 'beanie', hatCol: '#e86a9a', outfit: 'tee', top: '#f2b733', pants: '#7a3a6a', shoes: '#e86a9a' };
const BOSS = { hat: 'fedora', hatCol: '#24222a', band: '#b8282b', outfit: 'suit', top: '#2b2f3d', shirt: '#f6f3ee', tie: '#b8282b', moustache: '#3a2a22', shoes: '#2b2118' };
const STUDENT = { kid: true, hat: 'cap', hatCol: '#2e9a5c', outfit: 'school', top: '#ffffff', pants: '#3b5b9a', backpack: '#e8762b', shoes: '#222' };
const SELLER = { hat: 'straw', outfit: 'overalls', top: '#4f9a5c', pants: '#5d86b8', shoes: '#333' };
const POLI = { hairStyle: 'hair', hair: '#c8c2b8', outfit: 'suit', top: '#1c3a6e', shirt: '#f6f3ee', tie: '#d92b2b', shoes: '#222' };
const EXTRAS = [
  { hairStyle: 'long', hair: '#c8c2b8', outfit: 'tee', top: '#e86a9a', pants: '#7a3a6a' },
  { hairStyle: 'bun', hair: '#1e1714', outfit: 'suit', top: '#3f7a8c', shirt: '#fff', tie: '#e0a81c' },
  { hat: 'straw', outfit: 'tee', top: '#e2453c', pants: '#3b5b9a' },
  { hat: 'straw', outfit: 'hoodie', top: '#3fa8d8', pants: '#333a4a' },
  { hat: 'fedora', hatCol: '#7a5230', band: '#159a8c', outfit: 'tee', top: '#f2f0ea', pants: '#24222a' },
  { hairStyle: 'pigtails', hair: '#8a4a22', outfit: 'tee', top: '#4f9a5c', pants: '#e86a9a' },
  { hat: 'straw', outfit: 'overalls', top: '#f2b733', pants: '#5d86b8' },
  { hairStyle: 'curly', hair: '#241a14', outfit: 'hoodie', top: '#c0453e', pants: '#2e3a5c' },
  { kid: true, hairStyle: 'pigtails', hair: '#2b211c', outfit: 'school', top: '#ffffff', pants: '#7a3a6a', backpack: '#3fa8d8' },
  { kid: true, hat: 'cap', hatCol: '#d92b2b', outfit: 'school', top: '#ffffff', pants: '#3b5b9a', backpack: '#2e9a5c' },
];
function actor(T, f, outfit, who, set, dx, dz, o = {}) {
  const seed = o.seed ?? 3;
  const talk = who ? talkAt(who, f) : 0;
  const bob = o.bob ?? Math.abs(Math.sin(f * 0.09 + seed * 2.1)) * 0.018;
  const opts = { expr: o.expr || 'neutral', look: o.look ?? 0, L: o.L || 'hang', R: o.R || 'hang',
    headTilt: q(o.tilt ?? Math.sin(f * 0.05 + seed) * 2.2, 1), blink: o.blink ?? blinkAt(f, seed),
    talk, pose: o.pose || 'stand', walk: o.walk, squash: o.squash || 0, weight: 1.38,
    ear: 0.32, earFlap: 0 };
  const key = JSON.stringify([outfit, opts, o.flip || 0]);
  return { key, x: SETPOS[set][0] + dx, y: (o.ground ?? 0) + bob + (o.yOff || 0), z: SETPOS[set][1] + dz, s: o.s || 1,
    ground: o.ground ?? 0, roll: o.roll || 0, order: o.order || 2, tint: o.tint,
    draw: (p) => { const g = p.g; g.translate(300, 978); g.scale((o.flip ? -1 : 1) * 1.32, 1.32); T.rick(g, outfit, opts); } };
}
const gest = (f, a, b, speed = 0.16, ph = 0) => ({ a, b, t: q(0.5 + 0.5 * Math.sin(f * speed + ph), 1) });
const grow = (lt, from, to, delay = 0.3, dur = 0.95) => {
  const t = smooth(clamp((lt - delay) / dur));
  return lerp(from, to, t) + Math.sin(t * Math.PI) * 0.22 * Math.sign(to - from || 1);
};
function castAt(S, f) {
  const lt = (f - S.a) / FPS, k = clamp((f - S.a) / Math.max(1, S.b - S.a));
  const A = [];
  const milo = (dx, dz, o = {}) => A.push(['milo', dx, dz, { ear: 0.32, ...o }]);
  const doc = (dx, dz, o = {}) => A.push(['doc', dx, dz, { ear: 0.32, ...o }]);
  const neigh = (dx, dz, o = {}) => A.push(['neigh', dx, dz, { ear: 0.32, ...o }]);
  const boss = (dx, dz, o = {}) => A.push(['boss', dx, dz, { ear: 0.32, ...o }]);
  const ex = (i, dx, dz, o = {}) => A.push(['ex' + i, dx, dz, { ear: 0.32, ...o }]);
  const crowd = (n, z0 = -0.6, spread = 5.6, ear = 1.8) => {
    for (let i = 0; i < n; i++) ex(i % 10, -spread / 2 + i * (spread / Math.max(1, n - 1)), z0 - (i % 3) * 0.55,
      { expr: i % 3 ? 'smile' : 'shock', ear: 0.32, s: 0.92 + (i % 3) * 0.05,
        R: i % 2 ? 'wave' : 'hang', L: i % 3 ? 'hang' : 'mouth', bob: Math.abs(Math.sin(f * 0.16 + i * 1.7)) * 0.045 });
  };
  switch (S.id) {
    case 'hook': milo(-0.38, 1.05, { expr: 'shock', s: 1.18, R: 'mouth', L: 'point', look: 0.55, blink: 0, bob: 0 });
      neigh(0.78, 0.45, { expr: 'shock', L: 'mouth', R: 'point', look: -0.4, blink: 0 }); break;
    case 'hook2': milo(-0.75, 0.7, { expr: 'grin', R: gest(f, 'point', 'up', 0.14), L: 'hip', look: 0.4 });
      neigh(0.85, 0.3, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'mouth', blink: 0 }); ex(2, 2.1, -0.7, { ear: 0.32 }); break;
    case 'twist': neigh(0.45, 0.5, { expr: 'shock', ear: 0.32, L: 'up', R: 'up', blink: 0, bob: Math.abs(Math.sin(f * 0.3)) * 0.06 });
      milo(-1.15, 0.1, { expr: 'laugh', R: 'point', L: 'hip', look: 0.6 }); break;
    case 'because': milo(-0.7, 0.5, { expr: 'smirk', R: 'point', L: 'hip', look: 0.3 });
      neigh(0.8, 0.25, { expr: 'nervous', ear: 0.32, L: 'mouth', R: 'hang' }); crowd(4, -1.5, 6.4, 0.32); break;
    case 'school': A.push(['student', -0.35, 0.25, { expr: 'nervous', ear: 0.32, s: 1.18, R: 'holdUp', L: 'hang', look: 0.4 }]);
      ex(1, 1.05, -0.35, { expr: 'stern', ear: 0.32, L: 'cross', R: 'point', look: -0.5 });
      ex(8, -1.75, -0.6, { expr: 'shock', ear: 0.32, s: 1.1, L: 'mouth' }); ex(9, 2.15, -0.8, { expr: 'laugh', ear: 0.32, s: 1.1, R: 'point' }); break;
    case 'school2': A.push(['student', 0, 0.35, { expr: 'shock', ear: 0.32, earFlap: 0, s: 1.32, L: 'up', R: 'up', blink: 0 }]);
      milo(-1.9, -0.2, { expr: 'laugh', R: 'point', look: 0.6 }); ex(1, 1.85, -0.5, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'mouth' });
      ex(8, -3.1, -1.1, { expr: 'shock', ear: 0.32, s: 1.1 }); ex(9, 3.15, -1.15, { expr: 'laugh', ear: 0.32, s: 1.1, R: 'up' }); break;
    case 'market': A.push(['seller', -0.55, -0.5, { expr: 'grin', ear: 0.32, R: 'holdUp', L: 'wave', look: 0.3 }]);
      milo(0.95, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: -0.5 }); ex(2, 2.25, -0.5, { ear: 0.32 }); ex(5, -2.35, -0.4, { ear: 0.32 }); break;
    case 'market2': A.push(['seller', 0.25, 0, { expr: 'shock', ear: 0.32, earFlap: 0, L: 'up', R: 'up', blink: 0 }]);
      milo(-1.35, 0.35, { expr: 'laugh', R: 'point', look: 0.6 }); ex(2, 1.85, -0.6, { expr: 'laugh', ear: 0.32, R: 'wave' }); break;
    case 'rally': A.push(['poli', -0.4, -0.85, { expr: 'grin', ear: 0.32, ground: 0.72, R: 'up', L: 'point', s: 1.05 }]);
      milo(1.25, 0.55, { expr: 'shock', L: 'mouth', look: -0.5 }); crowd(5, 1.15, 6.8, 0.32); break;
    case 'rally2': A.push(['poli', -0.4, -0.85, { expr: 'shock', ear: 0.32, earFlap: 0, ground: 0.72, L: 'up', R: 'up', blink: 0, s: 1.05 }]);
      milo(1.45, 0.6, { expr: 'laugh', R: 'point', look: -0.6 }); crowd(6, 1.2, 7.6, 0.32); break;
    case 'hats': milo(-0.4, 0.7, { expr: 'grin', R: gest(f, 'wave', 'point', 0.15), L: 'hip' }); crowd(7, -0.7, 8.6, 0.32); break;
    case 'hats2': neigh(0.5, 0.4, { expr: 'nervous', ear: 0.32, L: 'mouth', R: 'hip', tilt: -5 });
      milo(-0.95, 0.55, { expr: 'smirk', R: 'point', L: 'hip', look: 0.6 }); break;
    case 'milo': milo(-0.35, 0.55, { expr: 'grin', s: 1.06, R: 'thumb', L: 'hip', look: 0.15 });
      neigh(1.15, -0.1, { expr: 'shock', ear: 0.32, L: 'mouth', s: 0.94 }); ex(3, -2.2, -0.7, { ear: 0.32 }); break;
    case 'tiny': milo(-0.3, 0.55, { expr: 'nervous', ear: 0.32, L: 'mouth', R: 'hang', tilt: 5, s: 1.08 });
      neigh(1.0, 0, { expr: 'laugh', ear: 0.32, R: 'point', look: -0.6, s: 0.95 }); break;
    case 'soup': neigh(0.95, -0.2, { expr: 'smirk', ear: 0.32, R: gest(f, 'point', 'hold', 0.18), look: -0.5 });
      milo(-0.75, 0.35, { expr: 'nervous', L: 'hold', R: 'hold', look: 0.4 }); ex(0, -2.15, -0.7, { expr: 'smile', ear: 0.32, R: 'wave' }); break;
    case 'soup2': milo(-0.45, 0.4, { expr: 'nervous', R: 'holdUp', L: 'hang', look: -0.5 });
      ex(0, -1.95, -0.55, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'mouth', blink: 0 });
      neigh(1.15, -0.15, { expr: 'shock', ear: 0.32, L: 'mouth' }); break;
    case 'library': neigh(0.65, 0.25, { expr: 'nervous', ear: 0.32, R: 'point', L: 'mouth', look: -0.5 });
      milo(-0.95, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: 0.5 }); ex(4, 2.3, -0.8, { ear: 0.32 }); break;
    case 'library2': milo(-0.55, 0.55, { expr: 'smirk', R: 'point', L: 'hip', look: 0.6 });
      neigh(0.95, 0.15, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'holdUp', blink: 0 }); break;
    case 'office': boss(0.75, -0.55, { expr: 'stern', ear: 0.32, R: 'point', L: 'hip', look: -0.5 });
      milo(-0.95, 0.3, { expr: 'nervous', L: 'hold', R: 'hold', look: 0.5 }); ex(7, 2.4, -1.0, { ear: 0.32 }); break;
    case 'office2': milo(-0.5, 0.4, { expr: 'nervous', R: 'holdUp', L: 'hang', look: 0.5 });
      boss(1.05, -0.35, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'fired': boss(0.55, -0.2, { expr: 'angry', ear: 0.32, earFlap: 0, R: 'point', L: 'hip', look: -0.6, s: 1.06 });
      milo(-1.05, 0.45, { expr: 'shock', L: 'mouth', R: 'hang', blink: 0, yOff: -smooth(clamp((lt - 0.9) / 0.7)) * 0.12 }); break;
    case 'broke': milo(-0.3, 0.65, { expr: 'bored', ear: 0.32, L: 'hang', R: 'hang', tilt: 6, walk: (f % 60) / 60, bob: 0.01 });
      neigh(1.7, -0.4, { expr: 'smile', ear: 0.32, R: 'wave', s: 0.94 }); crowd(3, -1.7, 7.5, 0.32); break;
    case 'idea': milo(-0.4, 0.75, { expr: 'think', L: 'chin', R: 'point', look: 0.3 }); crowd(7, -0.8, 9.2, 0.32); break;
    case 'idea2': milo(-0.35, 0.55, { expr: 'grin', ear: 0.32, R: 'up', L: 'point', bob: Math.abs(Math.sin(f * 0.26)) * 0.07, blink: 0 });
      neigh(1.15, 0, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'mouth' }); break;
    case 'clinic': doc(-0.85, 0.35, { expr: 'grin', R: gest(f, 'wave', 'point', 0.16), L: 'hip' });
      neigh(0.95, -0.15, { expr: 'nervous', ear: 0.32, L: 'mouth' }); ex(2, 2.35, -0.8, { ear: 0.32 }); ex(6, -2.5, -0.8, { ear: 0.32 }); break;
    case 'machine': doc(-1.15, 0.3, { expr: 'grin', R: 'point', L: 'holdUp', look: 0.5 });
      neigh(0.85, -0.1, { expr: 'nervous', ear: 0.32, pose: 'sit', ground: 0.78, L: 'hang', R: 'hang', bob: 0 }); break;
    case 'patient': boss(0.55, 0.3, { expr: 'nervous', ear: 0.32, L: 'mouth', R: 'point', look: -0.5 });
      doc(-1.0, 0.45, { expr: 'smile', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'result': A.push(['student', 0.45, 0.35, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'mouth', blink: 0,
        bob: Math.abs(Math.sin(f * 0.28)) * 0.06 }]);
      doc(-1.1, 0.4, { expr: 'grin', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'queue': doc(-0.5, 0.9, { expr: 'grin', R: 'wave', L: 'hip' }); crowd(8, -0.5, 10.5, 0.32); break;
    case 'queue2': doc(0, 1.0, { expr: 'laugh', R: 'up', L: 'up', bob: Math.abs(Math.sin(f * 0.24)) * 0.06 }); crowd(9, -0.7, 12.5, 0.32); break;
    case 'rich': milo(-0.6, 0.75, { expr: 'grin', R: 'up', L: 'point', bob: Math.abs(Math.sin(f * 0.22)) * 0.05 });
      neigh(1.35, 0.1, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'wave' }); ex(2, -2.7, -0.6, { ear: 0.32 }); ex(5, 3.1, -0.7, { ear: 0.32 }); break;
    case 'rich2': neigh(0.6, 0.25, { expr: 'grin', L: 'up', R: 'wave', look: -0.5, bob: Math.abs(Math.sin(f * 0.26)) * 0.06 });
      doc(-1.05, 0.45, { expr: 'smirk', L: 'cross', R: 'cross', look: 0.5 }); break;
    case 'rich3': doc(-0.7, 0.4, { expr: 'grin', R: 'holdUp', L: 'hip', look: 0.4 });
      boss(0.95, -0.1, { expr: 'shock', ear: 0.32, L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'lonely': milo(-0.25, 0.7, { expr: 'bored', ear: 0.32, L: 'hang', R: 'hang', tilt: 7, s: 1.02 }); break;
    case 'lonely2': neigh(0.85, 0.1, { expr: 'smile', ear: 0.32, R: 'point', L: 'hip', look: -0.5 });
      doc(-0.85, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: 0.4 }); break;
    case 'fine': doc(-0.4, 0.5, { expr: 'nervous', ear: 0.32, L: 'mouth', R: 'hang', s: 1.07, blink: 0 });
      neigh(1.0, -0.05, { expr: 'smile', ear: 0.32, look: -0.5, s: 0.95 }); break;
    case 'wings': milo(-0.5, 0.6, { expr: 'shock', L: 'mouth', R: 'point', look: 0.6, blink: 0, s: 1.12, bob: 0 });
      neigh(1.35, 0.2, { expr: 'shock', L: 'mouth', R: 'mouth', blink: 0 }); crowd(4, -1.2, 6.4, 0.32); break;
    case 'fly': milo(-0.6, 0.7, { expr: 'grin', R: 'point', L: 'hip', look: 0.6, s: 1.1 }); crowd(6, -0.6, 8.6, 0.32); break;
    case 'laugh': milo(-0.5, 0.75, { expr: 'grin', R: 'holdUp', L: 'hip', s: 1.14 }); neigh(0.9, 0.3, { expr: 'laugh', L: 'up', R: 'wave', bob: Math.abs(Math.sin(f * 0.26)) * 0.06 }); break;
    case 'callback': milo(-0.55, 0.85, { expr: 'bored', R: 'cross', L: 'cross', look: 0.55, s: 1.14, bob: 0 });
      neigh(0.85, 0.4, { expr: 'shock', L: 'mouth', R: 'point', blink: 0 }); break;
    case 'cta': milo(-0.55, 0.8, { expr: 'wink', R: 'wave', L: 'thumb', s: 1.12 });
      neigh(0.78, 0.35, { expr: 'laugh', L: 'up', R: 'up', bob: Math.abs(Math.sin(f * 0.26)) * 0.06 }); break;
    case 'school3': A.push(['student', -0.35, 0.35, { expr: 'shock', s: 1.2, R: 'point', L: 'mouth', look: 0.5, blink: 0 }]);
      milo(0.95, 0.1, { expr: 'nervous', L: 'cross', R: 'cross', look: -0.5, bob: 0 }); break;
    case 'callback2': milo(-0.55, 0.8, { expr: 'smirk', R: 'holdUp', L: 'hip', look: 0.3, s: 1.1 });
      neigh(0.85, 0.3, { expr: 'laugh', L: 'up', R: 'up', bob: Math.abs(Math.sin(f * 0.26)) * 0.06 }); break;
    case 'school3': A.push(['student', -0.35, 0.35, { expr: 'shock', s: 1.2, R: 'point', L: 'mouth', look: 0.5, blink: 0 }]);
      milo(0.95, 0.1, { expr: 'nervous', L: 'cross', R: 'cross', look: -0.5, bob: 0 }); break;
    case 'callback2': milo(-0.55, 0.8, { expr: 'smirk', R: 'holdUp', L: 'hip', look: 0.3, s: 1.1 });
      neigh(0.85, 0.3, { expr: 'laugh', L: 'up', R: 'up', bob: Math.abs(Math.sin(f * 0.26)) * 0.06 }); break;
    default: milo(0, 0, { expr: 'grin', R: 'up' });
  }
  return A;
}
const OUTFIT_OF = (kind) => kind === 'milo' ? MILO : kind === 'doc' ? MILO_DOC : kind === 'neigh' ? NEIGH
  : kind === 'boss' ? BOSS : kind === 'student' ? STUDENT : kind === 'seller' ? SELLER : kind === 'poli' ? POLI
  : EXTRAS[+kind.slice(2) % EXTRAS.length];
const WHO_OF = (kind) => kind === 'milo' || kind === 'doc' ? 'hero' : kind === 'neigh' ? 'neighbor'
  : kind === 'boss' ? 'boss' : kind === 'student' ? 'student' : kind === 'seller' ? 'seller'
  : kind === 'poli' ? 'politician' : null;
export const actorsAt = (f, T) => { const S = shotAt(f);
  return castAt(S, f).map(([kind, dx, dz, o], i) =>
    actor(T, f, OUTFIT_OF(kind), WHO_OF(kind), S.set, dx, dz, { seed: 3 + i * 7, ...o })); };
const HELD = { hook: ['homework', 'neigh', 'R', 'holdUp'], patient: ['homework', 'boss', 'R', 'holdUp'],
  machine: ['icepack', 'doc', 'L', 'holdUp'], laugh: ['homework', 'milo', 'R', 'holdUp'],
  callback2: ['homework', 'milo', 'R', 'holdUp'], soup2: ['soup', 'milo', 'R', 'holdUp'],
  school: ['homework', 'student', 'R', 'holdUp'], market: ['apple', 'seller', 'R', 'holdUp'] };
const HAND = { holdUp: [0.30, 1.28], hold: [0.11, 1.08], point: [0.55, 1.32], up: [0.30, 1.78], hang: [0.34, 0.92] };
export const heldAt = (f) => { const S = shotAt(f), h = HELD[S.id]; if (!h) return null;
  const cast = castAt(S, f).find(([kind]) => kind === h[1]); if (!cast) return null;
  const [, dx, dz, o] = cast, [hx, hy] = HAND[h[3]] || HAND.holdUp;
  return { prop: h[0], x: SETPOS[S.set][0] + dx, z: SETPOS[S.set][1] + dz, ground: o.ground ?? 0, s: o.s || 1,
    side: h[2] === 'R' ? 1 : -1, hx, hy }; };
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const S = shotAt(f), X = SETPOS[S.set][0], Z0 = SETPOS[S.set][1], out = [], lt = (f - S.a) / FPS;
  const sparkle = (n, cx, cy, cz, spread = 1.6) => { for (let i = 0; i < n; i++) {
    const t = ((f * 0.02 + i / n) % 1), a = i * 2.4 + f * 0.01;
    out.push(FX('star' + q(t, 1), (p) => T.fxStars(p, t), [X + cx + Math.cos(a) * spread, cy + Math.sin(t * 6.28) * 0.5, Z0 + cz + Math.sin(a) * 0.7], 0.34)); } };
  if (['idea2', 'result', 'rich', 'wings', 'laugh', 'cta'].includes(S.id)) sparkle(6, 0, S.id === 'laugh' ? 6.4 : 2.3, 0);
  if (['queue', 'queue2', 'rich', 'cta'].includes(S.id)) {
    for (let i = 0; i < 14; i++) { const t = ((f * 0.008 + i / 14) % 1), cols = ['#e2453c', '#f2c14e', '#3fa8d8', '#4f9a5c'];
      out.push(FX('conf' + (i % 4), (p) => { p.poly([[260, 420], [340, 420], [340, 470], [260, 470]], cols[i % 4], 8); },
        [X - 3.2 + (i % 7) * 1.05, 4.0 - t * 3.7, Z0 - 0.4 + (i % 3) * 0.8], 0.16, { roll: q(t * 9 + i, 1) })); } }
  if (S.id === 'school2' && lt > 0.4 && lt < 1.6) { const t = q((lt - 0.4) / 1.2, 2);
    out.push(FX('puff' + t, (p) => T.fxPuff(p, t), [X - 1.4, 0.35, Z0 + 0.7], 0.7));
    out.push(FX('puff2' + t, (p) => T.fxPuff(p, t), [X + 1.5, 0.35, Z0 + 0.6], 0.65)); }
  if (S.id === 'rally2' && lt > 0.5 && lt < 1.7) { const t = q((lt - 0.5) / 1.2, 2);
    out.push(FX('burst' + t, (p) => T.fxBurst(p, t), [X - 0.4, 3.3, Z0 - 0.6], 0.8)); }
  if (S.id === 'patient') sparkle(4, 0.55, 2.15, 0.3, 0.9);
  return out;
};
