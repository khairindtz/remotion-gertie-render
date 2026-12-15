// Video 407 spinning-street-ride — ORISINAL. Bean-head kartu, gasing kayu memutar jalan terdekat seperti korsel; Theo pembuat mainan takut pusing membuka Spinning Street Ride.
// 41 komposisi, 10 sub-lokasi, camera flight kontinu, TANPA MUSIK, caption Anton 0,00dtk.
export const FPS = 30, TOTAL = 2841;
export const SETX = { street: 0, school: 60, market: 120, rally: 180, home: 240, office: 300,
  clinic: 360, clinicout: 420, mansion: 480, sky: 540 };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
export const WORDS = [["neighbor", 0.0, 0.223], ["neighbor", 0.223, 0.67], ["neighbor", 0.67, 0.893], ["neighbor", 0.893, 1.191], ["neighbor", 1.191, 1.414], ["neighbor", 1.414, 1.638], ["neighbor", 1.638, 2.085], ["neighbor", 2.085, 2.531], ["hero", 2.61, 2.764], ["hero", 2.764, 2.919], ["hero", 2.919, 3.227], ["hero", 3.227, 3.845], ["hero", 3.845, 4.154], ["hero", 4.154, 4.617], ["hero", 4.617, 4.848], ["hero", 4.848, 5.389], ["hero", 5.389, 5.852], ["neighbor", 5.94, 6.216], ["neighbor", 6.216, 6.491], ["neighbor", 6.491, 6.698], ["neighbor", 6.698, 7.042], ["neighbor", 7.042, 7.869], ["neighbor", 7.869, 8.282], ["hero", 8.36, 8.841], ["hero", 8.841, 9.185], ["hero", 9.185, 9.392], ["hero", 9.392, 9.873], ["hero", 9.873, 10.354], ["hero", 10.354, 10.492], ["hero", 10.492, 10.698], ["hero", 10.698, 11.042], ["hero", 11.042, 11.248], ["student", 11.33, 11.532], ["student", 11.532, 11.936], ["student", 11.936, 12.474], ["student", 12.474, 12.743], ["student", 12.743, 13.012], ["student", 13.012, 13.147], ["student", 13.147, 13.685], ["seller", 13.93, 14.478], ["seller", 14.478, 14.752], ["seller", 14.752, 14.889], ["seller", 14.889, 15.3], ["seller", 15.3, 15.711], ["seller", 15.711, 15.848], ["seller", 15.848, 16.465], ["politician", 16.54, 17.086], ["politician", 17.086, 17.495], ["politician", 17.495, 17.768], ["politician", 17.768, 17.972], ["politician", 17.972, 18.518], ["politician", 18.518, 18.723], ["politician", 18.723, 19.064], ["hero", 19.14, 19.569], ["hero", 19.569, 19.891], ["hero", 19.891, 20.321], ["hero", 20.321, 20.75], ["hero", 20.75, 20.965], ["hero", 20.965, 21.394], ["hero", 21.394, 21.77], ["hero", 21.77, 22.038], ["seller", 22.11, 22.31], ["seller", 22.31, 22.643], ["seller", 22.643, 23.175], ["seller", 23.175, 23.442], ["seller", 23.442, 23.908], ["seller", 23.908, 24.041], ["seller", 24.041, 24.374], ["hero", 24.72, 24.95], ["hero", 24.95, 25.256], ["hero", 25.256, 25.409], ["hero", 25.409, 25.638], ["hero", 25.638, 26.021], ["hero", 26.021, 26.251], ["hero", 26.251, 26.633], ["hero", 26.633, 27.246], ["neighbor", 27.33, 27.602], ["neighbor", 27.602, 27.806], ["neighbor", 27.806, 28.146], ["neighbor", 28.146, 28.418], ["neighbor", 28.418, 28.69], ["neighbor", 28.69, 28.826], ["neighbor", 28.826, 29.845], ["neighbor", 29.93, 30.153], ["neighbor", 30.153, 30.45], ["neighbor", 30.45, 30.672], ["neighbor", 30.672, 31.043], ["neighbor", 31.043, 31.34], ["neighbor", 31.34, 31.86], ["neighbor", 31.86, 32.157], ["neighbor", 32.157, 32.454], ["neighbor", 32.54, 32.805], ["neighbor", 32.805, 33.004], ["neighbor", 33.004, 33.269], ["neighbor", 33.269, 33.667], ["neighbor", 33.667, 33.933], ["neighbor", 33.933, 34.132], ["neighbor", 34.132, 34.662], ["neighbor", 34.662, 35.126], ["hero", 35.14, 35.371], ["hero", 35.371, 35.603], ["hero", 35.603, 36.065], ["hero", 36.065, 36.412], ["hero", 36.412, 36.759], ["hero", 36.759, 37.221], ["hero", 37.221, 37.568], ["boss", 37.75, 38.041], ["boss", 38.041, 38.259], ["boss", 38.259, 38.478], ["boss", 38.478, 38.769], ["boss", 38.769, 39.133], ["boss", 39.133, 39.569], ["boss", 39.569, 39.933], ["boss", 39.933, 40.297], ["hero", 40.36, 40.64], ["hero", 40.64, 41.059], ["hero", 41.059, 41.409], ["hero", 41.409, 41.618], ["hero", 41.618, 41.828], ["hero", 41.828, 42.387], ["hero", 42.387, 42.877], ["hero", 42.96, 43.439], ["hero", 43.439, 43.576], ["hero", 43.576, 43.986], ["hero", 43.986, 44.534], ["hero", 44.534, 44.944], ["hero", 44.944, 45.218], ["hero", 45.57, 45.931], ["hero", 45.931, 46.382], ["hero", 46.382, 46.653], ["hero", 46.653, 46.923], ["hero", 46.923, 47.194], ["hero", 47.194, 47.735], ["hero", 47.735, 48.096], ["hero", 48.18, 48.587], ["hero", 48.587, 48.912], ["hero", 48.912, 49.238], ["hero", 49.238, 49.726], ["hero", 49.726, 50.051], ["hero", 50.051, 50.539], ["hero", 50.6, 50.806], ["hero", 50.806, 51.219], ["hero", 51.219, 51.562], ["hero", 51.562, 51.837], ["hero", 51.837, 52.181], ["hero", 52.181, 52.593], ["hero", 52.593, 53.143], ["neighbor", 53.2, 53.348], ["neighbor", 53.348, 53.793], ["neighbor", 53.793, 54.164], ["neighbor", 54.164, 54.387], ["neighbor", 54.387, 54.758], ["neighbor", 54.758, 55.203], ["neighbor", 55.203, 55.574], ["neighbor", 55.81, 56.124], ["neighbor", 56.124, 56.439], ["neighbor", 56.439, 56.753], ["neighbor", 56.753, 56.989], ["neighbor", 56.989, 57.461], ["neighbor", 57.461, 57.697], ["neighbor", 57.697, 58.326], ["hero", 58.41, 58.706], ["hero", 58.706, 58.928], ["hero", 58.928, 59.297], ["hero", 59.297, 59.593], ["hero", 59.593, 60.037], ["hero", 60.037, 60.333], ["hero", 60.333, 60.629], ["hero", 61.02, 61.428], ["hero", 61.428, 61.786], ["hero", 61.786, 62.143], ["hero", 62.143, 62.347], ["hero", 62.347, 62.755], ["hero", 62.755, 63.112], ["hero", 63.112, 63.368], ["hero", 63.368, 63.572], ["student", 63.63, 63.89], ["student", 63.89, 64.324], ["student", 64.324, 64.671], ["student", 64.671, 64.845], ["student", 64.845, 65.626], ["student", 65.626, 65.886], ["student", 65.886, 66.147], ["hero", 66.23, 66.363], ["hero", 66.363, 66.563], ["hero", 66.563, 66.829], ["hero", 66.829, 67.362], ["hero", 67.362, 67.694], ["hero", 67.694, 68.16], ["hero", 68.16, 68.759], ["boss", 68.84, 69.14], ["boss", 69.14, 69.364], ["boss", 69.364, 69.739], ["boss", 69.739, 70.113], ["boss", 70.113, 70.338], ["boss", 70.338, 70.712], ["boss", 70.712, 70.937], ["boss", 70.937, 71.086], ["boss", 71.086, 71.386], ["hero", 71.45, 71.747], ["hero", 71.747, 72.118], ["hero", 72.118, 72.489], ["hero", 72.489, 72.786], ["hero", 72.786, 72.935], ["hero", 72.935, 73.158], ["hero", 73.158, 73.752], ["hero", 74.05, 74.408], ["hero", 74.408, 75.268], ["hero", 75.268, 75.411], ["hero", 75.411, 75.698], ["hero", 75.698, 76.056], ["hero", 76.056, 76.558], ["neighbor", 76.66, 76.99], ["neighbor", 76.99, 77.238], ["neighbor", 77.238, 77.65], ["neighbor", 77.65, 77.815], ["neighbor", 77.815, 78.476], ["neighbor", 78.476, 78.806], ["neighbor", 78.806, 79.136], ["hero", 79.26, 79.414], ["hero", 79.414, 79.568], ["hero", 79.568, 80.03], ["hero", 80.03, 80.26], ["hero", 80.26, 80.491], ["hero", 80.491, 80.876], ["hero", 80.876, 81.107], ["hero", 81.87, 82.39], ["hero", 82.39, 82.612], ["hero", 82.612, 82.983], ["hero", 82.983, 83.206], ["hero", 83.206, 83.503], ["hero", 83.503, 83.8], ["hero", 83.8, 83.948], ["hero", 83.948, 84.097], ["hero", 84.097, 84.393], ["hero", 84.48, 84.782], ["hero", 84.782, 85.008], ["hero", 85.008, 85.309], ["hero", 85.309, 85.535], ["hero", 85.535, 86.063], ["hero", 86.063, 86.365], ["hero", 86.365, 86.817], ["neighbor", 86.9, 87.05], ["neighbor", 87.05, 87.576], ["neighbor", 87.576, 88.102], ["neighbor", 88.102, 88.553], ["neighbor", 88.553, 88.854], ["neighbor", 88.854, 89.23], ["hero", 89.32, 89.524], ["hero", 89.524, 89.728], ["hero", 89.728, 90.203], ["hero", 90.203, 90.407], ["hero", 90.407, 90.611], ["hero", 90.611, 91.019], ["hero", 91.019, 91.834], ["hero", 91.92, 92.575], ["hero", 92.575, 92.866], ["hero", 92.866, 93.084], ["hero", 93.084, 93.448], ["hero", 93.448, 93.739], ["hero", 93.739, 94.03], ["hero", 94.03, 94.467]];
const talkAt = (who, f) => { const t = f / FPS;
  for (const w of WORDS) { if (w[0] !== who) continue; if (t >= w[1] && t <= w[2]) return ((t - w[1]) * 9) % 1 < 0.55 ? 1 : 0.25; if (w[1] > t) break; }
  return 0; };
const blinkAt = (f, seed) => { const per = 41 + (seed * 17) % 29, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
export const LIGHTS = {
  day:    { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.98, sun: '#fff1dc', sunI: 2.2, fog: '#cadcf0', fogNear: 55, fogFar: 420, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.27, shadowExt: 15, rimI: 1.15, bounceI: 0.4 },
  golden: { az: 25, el: 20, sky: '#b8a8d8', ground: '#7a5c48', hemi: 0.92, sun: '#ffb46c', sunI: 2.45, fog: '#f0c49c', fogNear: 50, fogFar: 400, skyTop: '#6f7fc0', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, vig: 0.3, shadowExt: 15, rimI: 1.25, bounceI: 0.45 },
  indoor: { az: 120, el: 55, sky: '#ffe6c4', ground: '#8a6a4e', hemi: 1.02, sun: '#ffe2b8', sunI: 1.95, fog: '#e8d8bc', fogNear: 30, fogFar: 220, skyTop: '#8a6a4e', skyHor: '#e8d0a8', sat: 1.08, vig: 0.32, shadowExt: 11, rimI: 0.95, bounceI: 0.55 },
  clinic: { az: 120, el: 55, sky: '#e8f4ff', ground: '#9ab8c8', hemi: 0.8, sun: '#ffffff', sunI: 1.42, fog: '#dceef8', fogNear: 30, fogFar: 220, skyTop: '#7ab8d8', skyHor: '#dff0f8', sat: 1.08, vig: 0.26, shadowExt: 11, rimI: 1.0, bounceI: 0.5 },
  night:  { az: 200, el: 38, sky: '#6a7ab8', ground: '#4a4260', hemi: 1.16, sun: '#b8c8ff', sunI: 1.9, fog: '#4a5484', fogNear: 35, fogFar: 300, skyTop: '#303e74', skyHor: '#8484ba', sat: 1.14, vig: 0.3, shadowExt: 14, rimI: 1.3, rim: '#ff9ad5', bounceI: 0.35, bounce: '#ff8a5c' },
};
// Repair luma jump 41,5 (15 Des): blend preset cahaya antar-shot selaras camera flight
// TRANS=16 frame di camAt, bukan hard-switch. Endpoint night/clinic diharmoniskan di atas.
const hexLerp = (a, b, t) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  return '#' + [16, 8, 0].map((s) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, t)).toString(16).padStart(2, '0')).join(''); };
export const lightFor = (S, f) => {
  const i = SHOTS.indexOf(S), TRANS = 16;
  if (i <= 0 || f === undefined || f - S.a >= TRANS) return { ...LIGHTS[S.light] };
  const A = LIGHTS[SHOTS[i - 1].light], B = LIGHTS[S.light];
  if (A === B) return { ...B };
  const t = smooth((f - S.a + 1) / TRANS), out = { ...B };
  for (const k of ['az', 'el', 'hemi', 'sunI', 'fogNear', 'fogFar', 'sat', 'vig', 'shadowExt', 'rimI', 'bounceI', 'sunSize'])
    out[k] = lerp(A[k] ?? B[k] ?? 0, B[k] ?? A[k] ?? 0, t);
  const DEF = { sunDisc: '#000000', rim: '#cfe4ff', bounce: '#ffd9b0' };
  for (const k of ['sky', 'ground', 'sun', 'fog', 'skyTop', 'skyHor', 'sunDisc', 'rim', 'bounce'])
    out[k] = hexLerp(A[k] || DEF[k] || B[k], B[k] || DEF[k] || A[k], t);
  return out;
};
const SH = (id, a, b, set, light, focus, cam, extra = {}) => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS) - 1, set, light, focus, cam, ...extra });
export const SHOTS = [
  SH('hook',0.00,2.54,'street','day',[0,1.3,0.8],{r:[4.35,3.95],ang:[-15,7],h:[1.65,1.5],fov:[42,41]},{dof:8}),
  SH('hook2',2.61,5.87,'street','day',[0,1.35,0.7],{r:[5.2,4.5],ang:[16,-8],h:[1.9,1.6],fov:[44,42]},{dof:6}),
  SH('twist',5.94,8.29,'street','day',[0.35,1.45,0.5],{r:[4.4,3.4],ang:[-20,10],h:[1.5,1.75],fov:[45,38]},{dof:9}),
  SH('because',8.36,11.26,'street','golden',[0,1.4,0.4],{r:[7.4,6.4],ang:[22,-12],h:[2.5,1.9],fov:[46,44]},{dof:4}),
  SH('school',11.33,13.86,'school','indoor',[0,1.3,0],{r:[5.6,4.7],ang:[-18,8],h:[1.9,1.65],fov:[44,42]},{dof:6}),
  SH('market',13.93,16.47,'market','day',[0,1.35,-0.3],{r:[6.2,5.2],ang:[-22,10],h:[2.0,1.7],fov:[45,43]},{dof:5}),
  SH('rally',16.54,19.07,'rally','day',[0,1.55,-0.6],{r:[7.8,6.6],ang:[-16,12],h:[2.4,1.95],fov:[46,44]},{dof:4}),
  SH('hats',19.14,22.04,'street','day',[0,1.4,0.3],{r:[9.6,8.4],ang:[-26,14],h:[3.0,2.3],fov:[47,45]},{dof:3}),
  SH('market2',22.11,24.65,'market','day',[0.3,1.4,0],{r:[4.6,3.8],ang:[18,-6],h:[1.7,1.85],fov:[43,40]},{dof:8}),
  SH('milo',24.72,27.26,'street','golden',[-0.2,1.35,0.5],{r:[4.8,4.0],ang:[-14,9],h:[1.6,1.8],fov:[43,41]},{dof:7}),
  SH('tiny',27.33,29.86,'street','golden',[-0.2,1.5,0.5],{r:[3.3,2.75],ang:[12,-5],h:[1.7,1.62],fov:[44,37]},{dof:10}),
  SH('soup',29.93,32.47,'home','indoor',[0,1.3,0],{r:[5.8,4.9],ang:[-18,8],h:[1.95,1.7],fov:[44,42]},{dof:6}),
  SH('library',32.54,35.07,'street','day',[0,1.4,0.2],{r:[6.6,5.6],ang:[-20,10],h:[2.2,1.8],fov:[45,43]},{dof:5}),
  SH('library2',35.14,37.68,'street','day',[0.1,1.4,0.5],{r:[5.0,4.2],ang:[18,-9],h:[1.8,1.65],fov:[43,41]},{dof:7}),
  SH('office',37.75,40.29,'office','indoor',[0,1.35,-0.3],{r:[6.4,5.4],ang:[-18,9],h:[2.1,1.75],fov:[45,43]},{dof:5}),
  SH('fired',40.36,42.89,'office','indoor',[0.45,1.5,-0.2],{r:[4.8,3.6],ang:[-14,6],h:[1.6,1.9],fov:[45,38],roll:[0,-3]},{dof:9}),
  SH('broke',42.96,45.50,'street','golden',[0,1.25,0.6],{r:[7.6,6.5],ang:[24,-12],h:[2.7,2.0],fov:[46,44]},{dof:4}),
  SH('idea',45.57,48.11,'street','day',[0,1.45,0.3],{r:[9.0,7.6],ang:[-24,12],h:[3.4,2.4],fov:[47,45]},{dof:3}),
  SH('clinic',48.18,50.53,'clinic','clinic',[0,1.45,-0.5],{r:[7.8,6.6],ang:[-20,10],h:[2.5,1.95],fov:[46,44]},{dof:4}),
  SH('machine',50.60,53.13,'clinic','clinic',[0.15,1.35,-0.4],{r:[6.0,5.0],ang:[20,-10],h:[2.1,1.75],fov:[45,43]},{dof:6}),
  SH('patient',53.20,55.74,'clinic','clinic',[0.5,1.4,0],{r:[4.7,4.0],ang:[-15,8],h:[1.75,1.6],fov:[43,41]},{dof:7}),
  SH('result',55.81,58.34,'clinic','clinic',[0.4,1.45,0],{r:[4.3,3.6],ang:[14,-7],h:[1.7,1.85],fov:[43,39]},{dof:9}),
  SH('queue',58.41,60.95,'clinicout','day',[0,1.4,0.2],{r:[9.8,8.6],ang:[-26,12],h:[3.6,2.6],fov:[47,45]},{dof:3}),
  SH('queue2',61.02,63.56,'clinicout','golden',[0,1.5,0],{r:[11.5,10.0],ang:[22,-14],h:[4.8,3.4],fov:[48,46]},{dof:2}),
  SH('school2',63.63,66.16,'school','indoor',[0.2,1.25,0],{r:[8.2,7.0],ang:[24,-14],h:[2.6,2.0],fov:[47,45]},{dof:4}),
  SH('rich',66.23,68.77,'mansion','golden',[0,1.6,-0.6],{r:[10.5,9.0],ang:[-22,10],h:[3.4,2.5],fov:[47,45]},{dof:3}),
  SH('rich2',68.84,71.38,'clinic','clinic',[0.5,1.4,0],{r:[4.8,4.1],ang:[15,-7],h:[1.75,1.6],fov:[43,41]},{dof:7}),
  SH('rich3',71.45,73.98,'clinic','clinic',[0,1.45,-0.2],{r:[6.8,5.8],ang:[-18,10],h:[2.2,1.85],fov:[45,43]},{dof:5}),
  SH('lonely',74.05,76.59,'mansion','night',[0,1.35,0.4],{r:[8.6,7.4],ang:[20,-12],h:[2.8,2.1],fov:[46,44]},{dof:4}),
  SH('lonely2',76.66,79.19,'clinic','clinic',[0,1.4,0],{r:[5.4,4.6],ang:[-16,8],h:[1.9,1.7],fov:[44,42]},{dof:6}),
  SH('fine',79.26,81.80,'clinic','clinic',[-0.3,1.5,0.3],{r:[3.6,3.0],ang:[10,-4],h:[1.68,1.62],fov:[42,38]},{dof:10}),
  SH('wings',81.87,84.41,'clinic','clinic',[0,2.3,0],{r:[6.8,8.6],ang:[-18,10],h:[2.2,4.0],fov:[44,47],roll:[0,3]},{dof:5}),
  SH('fly',84.48,86.83,'home','golden',[0,1.5,0],{r:[5.2,4.4],ang:[-24,16],h:[2.2,1.9],fov:[46,48]},{dof:3}),
  SH('laugh',86.90,89.25,'home','indoor',[0,1.5,0],{r:[5.0,4.3],ang:[18,-10],h:[2.1,1.9],fov:[45,42]},{dof:5}),
  SH('callback',89.32,91.85,'street','golden',[0,2.2,0.6],{r:[6.2,4.6],ang:[-14,8],h:[3.4,2.2],fov:[45,42]},{dof:6}),
  SH('cta',91.92,94.46,'street','golden',[0,1.45,0.7],{r:[4.4,3.7],ang:[12,-9],h:[1.9,1.65],fov:[43,41]},{dof:8}),
];
// Gap 1-2 frame antar-shot: TAHAN shot sebelumnya (dulu jatuh ke shot terakhir/cta = flash frame).
export const shotAt = (f) => { let cur = SHOTS[0]; for (const s of SHOTS) { if (f >= s.a) cur = s; else break; } return cur; };
const focusOf = (S) => [SETX[S.set] + S.focus[0], S.focus[1], S.focus[2]];
function camRaw(S, f) {
  const t = smooth(clamp((f - S.a) / Math.max(1, S.b - S.a)));
  const F = focusOf(S), c = S.cam;
  const r = lerp(c.r[0], c.r[1], t), ang = lerp(c.ang[0], c.ang[1], t) * Math.PI / 180, h = lerp(c.h[0], c.h[1], t);
  const drift = Math.sin(f * 0.021) * 0.05, bob = Math.sin(f * 0.017 + 1.3) * 0.035;
  return { pos: [F[0] + Math.sin(ang) * r + drift, h + bob, F[2] + Math.cos(ang) * r],
    look: [F[0] + Math.sin(f * 0.013) * 0.04, F[1] + Math.sin(f * 0.019) * 0.02, F[2]],
    fov: lerp(c.fov[0], c.fov[1], t), roll: lerp((c.roll || [0, 0])[0], (c.roll || [0, 0])[1], t) + Math.sin(f * 0.015) * 0.7,
    shadowAt: F };
}
export const camAt = (f) => {
  const S = shotAt(f), i = SHOTS.indexOf(S), c = camRaw(S, f);
  const TRANS = 16; // QA perketat 15Des: whip-orbit pelan di tempat set baru, tanpa terbang ruang kosong/nembus dinding
  if (i > 0 && f - S.a < TRANS) {
    const prev = SHOTS[i - 1], p = camRaw(prev, prev.b), pF = focusOf(prev), F = focusOf(S), t = smooth((f - S.a + 1) / TRANS);
    const relPrev = p.pos.map((v, j) => v - pF[j]), relCur = c.pos.map((v, j) => v - F[j]);
    const pos = lerp3(relPrev, relCur, t).map((v, j) => v + F[j]);
    return { pos, look: c.look, fov: lerp(p.fov, c.fov, t) + Math.sin(t * Math.PI) * 6,
      roll: lerp(p.roll, c.roll, t) + Math.sin(t * Math.PI) * 3, shadowAt: F, whip: Math.sin(t * Math.PI) };
  }
  return c;
};
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f), F = focusOf(S);
  return { focus: Math.hypot(C.pos[0] - F[0], C.pos[1] - F[1], C.pos[2] - F[2]), cinf: C.whip ? 0 : (S.dof ?? 5), near: 1 }; };
export const worldAt = (f) => { const S = shotAt(f);
  return { shot: S.id, set: S.set, t: f / FPS, lt: (f - S.a) / FPS, k: clamp((f - S.a) / Math.max(1, S.b - S.a)) }; };
const MILO = { hat: 'cap', hatCol: '#c22e2e', outfit: 'overalls', top: '#f2b733', pants: '#5d86b8', shoes: '#24222a' };
const MILO_DOC = { hat: 'cap', hatCol: '#c22e2e', outfit: 'overalls', top: '#f2b733', pants: '#5d86b8', shoes: '#24222a' };
const NEIGH = { hat: 'beanie', hatCol: '#e8762b', outfit: 'tee', top: '#7a5fd0', pants: '#333a4a', glasses: 'round', shoes: '#333' };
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
  const bob = o.blinkact ? Math.abs(Math.sin(f * 0.16 + seed)) * 0.035 : (o.bob ?? Math.abs(Math.sin(f * 0.09 + seed * 2.1)) * 0.018);
  const opts = { expr: o.blinkact ? (Math.sin(f * 0.14 + seed) > 0 ? 'shock' : 'grin') : (o.expr || 'neutral'), look: o.look ?? 0, L: o.L || 'hang', R: o.blinkact ? 'point' : (o.R || 'hang'),
    headTilt: q(o.blinkact ? -6 + Math.sin(f * 0.16 + seed) * 4 : (o.tilt ?? Math.sin(f * 0.05 + seed) * 2.2), 1), blink: o.blink ?? blinkAt(f, seed),
    talk, pose: o.pose || 'stand', walk: o.walk, squash: o.squash || 0, weight: 1.38,
    ear: 0.35, earFlap: 0 };
  const key = JSON.stringify([outfit, opts, o.flip || 0]);
  return { key, x: SETX[set] + dx, y: (o.ground ?? 0) + bob + (o.yOff || 0), z: dz, s: o.s || 1,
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
  const milo = (dx, dz, o = {}) => A.push(['milo', dx, dz, { ear: 0.35, ...o }]);
  const doc = (dx, dz, o = {}) => A.push(['doc', dx, dz, { ear: 0.35, ...o }]);
  const neigh = (dx, dz, o = {}) => A.push(['neigh', dx, dz, { ear: 0.35, ...o }]);
  const boss = (dx, dz, o = {}) => A.push(['boss', dx, dz, { ear: 0.35, ...o }]);
  const ex = (i, dx, dz, o = {}) => A.push(['ex' + i, dx, dz, { ear: 0.35, ...o }]);
  const crowd = (n, z0 = -0.6, spread = 5.6, ear = 0.35) => {
    for (let i = 0; i < n; i++) ex(i % 10, -spread / 2 + i * (spread / Math.max(1, n - 1)), z0 - (i % 3) * 0.55,
      { expr: i % 3 ? 'smile' : 'shock', ear: 0.35, s: 0.92 + (i % 3) * 0.05,
        R: i % 2 ? 'wave' : 'hang', L: i % 3 ? 'hang' : 'mouth', bob: Math.abs(Math.sin(f * 0.16 + i * 1.7)) * 0.045 });
  };
  switch (S.id) {
    case 'hook': milo(-0.38, 1.05, { expr: 'shock', s: 1.12, R: 'point', L: 'hip', blinkact: true, blink: 0 });
      neigh(0.68, 0.45, { expr: 'nervous', ear: 0.35, L: 'mouth', R: 'holdUp', look: -0.4 }); break;
    case 'hook2': milo(-0.75, 0.7, { expr: 'grin', R: gest(f, 'point', 'up', 0.14), L: 'hip', blinkact: true });
      neigh(0.85, 0.3, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'mouth', blink: 0 }); ex(2, 2.1, -0.7, { ear: 0.35 }); break;
    case 'twist': neigh(0.45, 0.5, { expr: 'shock', ear: 0.35, L: 'up', R: 'up', blink: 0, bob: Math.abs(Math.sin(f * 0.3)) * 0.06 });
      milo(-1.15, 0.1, { expr: 'laugh', R: 'point', L: 'hip', look: 0.6 }); break;
    case 'because': milo(-0.7, 0.5, { expr: 'smirk', R: 'point', L: 'hip', look: 0.3 });
      neigh(0.8, 0.25, { expr: 'nervous', ear: 0.35, L: 'mouth', R: 'hang' }); crowd(4, -1.5, 6.4, 1.7); break;
    case 'school': A.push(['student', -0.35, 0.25, { expr: 'nervous', ear: 0.35, s: 1.18, R: 'holdUp', L: 'hang', look: 0.4 }]);
      ex(1, 1.05, -0.35, { expr: 'stern', ear: 0.35, L: 'cross', R: 'point', look: -0.5 });
      ex(8, -1.75, -0.6, { expr: 'shock', ear: 0.35, s: 1.1, L: 'mouth', roll: -1.25, yOff: -0.55, bob: 0 }); ex(9, 2.15, -0.8, { expr: 'laugh', ear: 0.35, s: 1.1, R: 'point', roll: 1.25, yOff: -0.55, bob: 0 }); break;
    case 'school2': A.push(['student', 0, 0.35, { expr: 'shock', ear: 0.35, earFlap: 0, s: 1.32, L: 'up', R: 'up', blink: 0 }]);
      milo(-1.9, -0.2, { expr: 'laugh', R: 'point', look: 0.6 }); ex(1, 1.85, -0.5, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'mouth' });
      ex(8, -3.1, -1.1, { expr: 'shock', ear: 0.35, s: 1.1, roll: -1.25, yOff: -0.55, bob: 0 }); ex(9, 3.15, -1.15, { expr: 'laugh', ear: 0.35, s: 1.1, R: 'up', roll: 1.25, yOff: -0.55, bob: 0 }); break;
    case 'market': A.push(['seller', -0.55, -0.5, { expr: 'grin', ear: 0.35, R: 'holdUp', L: 'wave', look: 0.3 }]);
      milo(0.95, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: -0.5 }); ex(2, 2.25, -0.5, { ear: 0.35, roll: -1.25, yOff: -0.55, bob: 0 }); ex(5, -2.35, -0.4, { ear: 0.35, roll: 1.25, yOff: -0.55, bob: 0 }); break;
    case 'market2': A.push(['seller', 0.25, 0, { expr: 'shock', ear: 0.35, earFlap: 0, L: 'up', R: 'up', blink: 0 }]);
      milo(-1.35, 0.35, { expr: 'laugh', R: 'point', look: 0.6 }); ex(2, 1.85, -0.6, { expr: 'laugh', ear: 0.35, R: 'wave' }); break;
    case 'rally': A.push(['poli', -0.4, -0.85, { expr: 'grin', ear: 0.35, ground: 0.72, R: 'up', L: 'point', s: 1.05 }]);
      milo(1.25, 0.55, { expr: 'shock', L: 'mouth', look: -0.5 }); crowd(5, 1.15, 6.8, 1.6); break;
    case 'rally2': A.push(['poli', -0.4, -0.85, { expr: 'shock', ear: 0.35, earFlap: 0, ground: 0.72, L: 'up', R: 'up', blink: 0, s: 1.05 }]);
      milo(1.45, 0.6, { expr: 'laugh', R: 'point', look: -0.6 }); crowd(6, 1.2, 7.6, 1.8); break;
    case 'hats': milo(-0.4, 0.7, { expr: 'grin', R: gest(f, 'wave', 'point', 0.15), L: 'hip' }); crowd(7, -0.7, 8.6, 2.0); break;
    case 'hats2': neigh(0.5, 0.4, { expr: 'nervous', ear: 0.35, L: 'mouth', R: 'hip', tilt: -5 });
      milo(-0.95, 0.55, { expr: 'smirk', R: 'point', L: 'hip', look: 0.6 }); break;
    case 'milo': milo(-0.35, 0.55, { expr: 'grin', s: 1.06, R: 'thumb', L: 'hip', look: 0.15 });
      neigh(1.15, -0.1, { expr: 'shock', ear: 0.35, L: 'mouth', s: 0.94 }); ex(3, -2.2, -0.7, { ear: 0.35 }); break;
    case 'tiny': milo(-0.3, 0.55, { expr: 'nervous', ear: 0.35, L: 'mouth', R: 'hang', tilt: 5, s: 1.08 });
      neigh(1.0, 0, { expr: 'laugh', ear: 0.35, R: 'point', look: -0.6, s: 0.95 }); break;
    case 'soup': neigh(0.95, -0.2, { expr: 'smirk', ear: 0.35, R: gest(f, 'point', 'hold', 0.18), look: -0.5 });
      milo(-0.75, 0.35, { expr: 'nervous', L: 'hold', R: 'hold', look: 0.4 }); ex(0, -2.15, -0.7, { expr: 'smile', ear: 0.35, R: 'wave' }); break;
    case 'soup2': milo(-0.45, 0.4, { expr: 'nervous', R: 'holdUp', L: 'hang', look: -0.5 });
      ex(0, -1.95, -0.55, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'mouth', blink: 0 });
      neigh(1.15, -0.15, { expr: 'shock', ear: 0.35, L: 'mouth' }); break;
    case 'library': neigh(0.65, 0.25, { expr: 'nervous', ear: 0.35, R: 'point', L: 'mouth', look: -0.5 });
      milo(-0.95, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: 0.5 }); ex(4, 2.3, -0.8, { ear: 0.35 }); break;
    case 'library2': milo(-0.55, 0.55, { expr: 'smirk', R: 'point', L: 'hip', blinkact: true });
      neigh(0.95, 0.15, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'holdUp', blink: 0 }); break;
    case 'office': boss(0.75, -0.55, { expr: 'stern', ear: 0.35, R: 'point', L: 'hip', look: -0.5 });
      milo(-0.95, 0.3, { expr: 'nervous', L: 'hold', R: 'hold', look: 0.5 }); ex(7, 2.4, -1.0, { ear: 0.35 }); break;
    case 'office2': milo(-0.5, 0.4, { expr: 'nervous', R: 'holdUp', L: 'hang', look: 0.5 });
      boss(1.05, -0.35, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'fired': boss(0.55, -0.2, { expr: 'angry', ear: 0.35, earFlap: 0, R: 'point', L: 'hip', look: -0.6, s: 1.06 });
      milo(-1.05, 0.45, { expr: 'shock', L: 'mouth', R: 'hang', blink: 0, yOff: -smooth(clamp((lt - 0.9) / 0.7)) * 0.12 }); break;
    case 'broke': milo(-0.3, 0.65, { expr: 'bored', ear: 0.35, L: 'hang', R: 'hang', tilt: 6, walk: (f % 60) / 60, bob: 0.01 });
      neigh(1.7, -0.4, { expr: 'smile', ear: 0.35, R: 'wave', s: 0.94 }); crowd(3, -1.7, 7.5, 1.9); break;
    case 'idea': milo(-0.4, 0.75, { expr: 'think', L: 'chin', R: 'point', look: 0.3 }); crowd(7, -0.8, 9.2, 2.1); break;
    case 'idea2': milo(-0.35, 0.55, { expr: 'grin', ear: 0.35, R: 'up', L: 'point', bob: Math.abs(Math.sin(f * 0.26)) * 0.07, blink: 0 });
      neigh(1.15, 0, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'mouth' }); break;
    case 'clinic': doc(-0.5, 0.35, { expr: 'grin', R: gest(f, 'wave', 'point', 0.16), L: 'hip', blinkact: true });
      neigh(0.95, -0.15, { expr: 'nervous', ear: 0.35, L: 'mouth' }); ex(2, 2.35, -0.8, { ear: 0.35 }); ex(6, -2.5, -0.8, { ear: 0.35 }); break;
    case 'machine': doc(-0.8, 0.3, { expr: 'grin', R: 'point', L: 'holdUp', look: 0.5 });
      neigh(0.85, -0.1, { expr: 'nervous', ear: 0.35, pose: 'sit', ground: 0.78, L: 'hang', R: 'hang', bob: 0 }); break;
    case 'patient': neigh(0.55, 0.3, { expr: 'nervous', ear: 0.35, L: 'mouth', R: 'point', look: -0.5 });
      doc(-0.8, 0.45, { expr: 'smile', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'result': neigh(0.45, 0.35, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'mouth', blink: 0,
        bob: Math.abs(Math.sin(f * 0.28)) * 0.06 });
      doc(-0.85, 0.4, { expr: 'grin', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'queue': doc(-0.5, 0.9, { expr: 'grin', R: 'wave', L: 'hip' }); crowd(8, -0.5, 10.5, 2.1); break;
    case 'queue2': doc(0, 1.0, { expr: 'laugh', R: 'up', L: 'up', bob: Math.abs(Math.sin(f * 0.24)) * 0.06 }); crowd(9, -0.7, 12.5, 2.2); break;
    case 'rich': milo(-0.6, 0.75, { expr: 'grin', R: 'up', L: 'point', bob: Math.abs(Math.sin(f * 0.22)) * 0.05 });
      neigh(1.35, 0.1, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'wave' }); ex(2, -2.7, -0.6, { ear: 0.35 }); ex(5, 3.1, -0.7, { ear: 0.35 }); break;
    case 'rich2': boss(0.6, 0.25, { expr: 'nervous', ear: 0.35, L: 'mouth', R: 'hang', tilt: 5, look: -0.5 });
      doc(-1.05, 0.45, { expr: 'smirk', L: 'cross', R: 'cross', look: 0.5 }); break;
    case 'rich3': doc(-0.7, 0.4, { expr: 'grin', R: 'holdUp', L: 'hip', look: 0.4 });
      boss(0.95, -0.1, { expr: 'shock', ear: 0.35, L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'lonely': milo(-0.25, 0.7, { expr: 'bored', ear: 0.35, L: 'hang', R: 'hang', tilt: 7, s: 1.02 }); break;
    case 'lonely2': neigh(0.85, 0.1, { expr: 'smile', ear: 0.35, R: 'point', L: 'hip', look: -0.5 });
      doc(-0.85, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: 0.4 }); break;
    case 'fine': doc(-0.4, 0.5, { expr: 'nervous', ear: 0.35, L: 'mouth', R: 'hang', s: 1.07, blink: 0 });
      neigh(1.0, -0.05, { expr: 'smile', ear: 0.35, look: -0.5, s: 0.95 }); break;
    case 'wings': { doc(-0.4, 0.45, { expr: 'shock', L: 'up', R: 'up', blink: 0, s: 1.08 });
      neigh(0.95, 0.35, { expr: 'shock', L: 'mouth', R: 'mouth', blink: 0 }); break; }
    case 'fly': doc(lerp(-1.3, 0.2, smooth(k)), 0.45, { expr: 'laugh', L: 'up', R: 'wave', s: 1.12 });
      neigh(1.35, 0.25, { expr: 'shock', L: 'mouth', R: 'point', look: -0.5 }); break;
    case 'laugh': neigh(0.72, 0.35, { expr: 'smile', R: 'point', L: 'hip', look: -0.5 }); doc(-0.55, 0.3, { expr: 'laugh', L: 'up', R: 'wave', s: 1.15 }); break;
    case 'callback': { doc(-0.55, 0.7, { expr: 'laugh', L: 'up', R: 'point', s: 1.1 });
      neigh(0.95, 0.4, { expr: 'shock', L: 'mouth', R: 'holdUp', blink: 0 }); break; }
    case 'cta': doc(-0.55, 0.8, { expr: 'wink', R: 'wave', L: 'thumb', s: 1.1 });
      neigh(0.72, 0.35, { expr: 'laugh', ear: 0.35, L: 'up', R: 'up', bob: Math.abs(Math.sin(f * 0.26)) * 0.06 }); break;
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
const HELD = { hook: ['top','neigh','R','holdUp'], twist: ['top','neigh','R','up'], school: ['top','student','R','holdUp'], market: ['top','seller','R','holdUp'], clinic: ['top','doc','R','holdUp'], machine: ['top','doc','R','point'], queue2: ['top','doc','R','holdUp'], rich3: ['money','doc','R','holdUp'], fine: ['top','doc','R','holdUp'], callback: ['top','doc','R','point'], cta: ['top','doc','R','holdUp'] };
const HAND = { holdUp: [0.30, 1.28], hold: [0.11, 1.08], point: [0.55, 1.32], up: [0.30, 1.78], hang: [0.34, 0.92] };
export const heldAt = (f) => { const S = shotAt(f), h = HELD[S.id]; if (!h) return null;
  const cast = castAt(S, f).find(([kind]) => kind === h[1]); if (!cast) return null;
  const [, dx, dz, o] = cast, [hx, hy] = HAND[h[3]] || HAND.holdUp;
  return { prop: h[0], x: SETX[S.set] + dx, z: dz, ground: o.ground ?? 0, s: o.s || 1,
    side: h[2] === 'R' ? 1 : -1, hx, hy }; };
const FX = (key, draw, pos, s, extra = {}) => ({ key, draw, x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5, ...extra });
export const fxAt = (f, T) => {
  const S = shotAt(f), X = SETX[S.set], out = [], lt = (f - S.a) / FPS;
  const sparkle = (n, cx, cy, cz, spread = 1.6) => { for (let i = 0; i < n; i++) {
    const t = ((f * 0.02 + i / n) % 1), a = i * 2.4 + f * 0.01;
    out.push(FX('star' + q(t, 1), (p) => T.fxStars(p, t), [X + cx + Math.cos(a) * spread, cy + Math.sin(t * 6.28) * 0.5, cz + Math.sin(a) * 0.7], 0.34)); } };
  if (['idea2', 'result', 'rich', 'wings', 'laugh', 'cta'].includes(S.id)) sparkle(6, 0, 2.3, 0);
  if (['queue', 'queue2', 'rich', 'cta'].includes(S.id)) {
    for (let i = 0; i < 14; i++) { const t = ((f * 0.008 + i / 14) % 1), cols = ['#e2453c', '#f2c14e', '#3fa8d8', '#4f9a5c'];
      out.push(FX('conf' + (i % 4), (p) => { p.poly([[260, 420], [340, 420], [340, 470], [260, 470]], cols[i % 4], 8); },
        [X - 3.2 + (i % 7) * 1.05, 4.0 - t * 3.7, -0.4 + (i % 3) * 0.8], 0.16, { roll: q(t * 9 + i, 1) })); } }
  if (S.id === 'school2' && lt > 0.4 && lt < 1.6) { const t = q((lt - 0.4) / 1.2, 2);
    out.push(FX('puff' + t, (p) => T.fxPuff(p, t), [X - 1.4, 0.35, 0.7], 0.7));
    out.push(FX('puff2' + t, (p) => T.fxPuff(p, t), [X + 1.5, 0.35, 0.6], 0.65)); }
  if (S.id === 'rally2' && lt > 0.5 && lt < 1.7) { const t = q((lt - 0.5) / 1.2, 2);
    out.push(FX('burst' + t, (p) => T.fxBurst(p, t), [X - 0.4, 3.3, -0.6], 0.8)); }
  if (S.id === 'patient') sparkle(4, 0.55, 2.15, 0.3, 0.9);
  return out;
};
