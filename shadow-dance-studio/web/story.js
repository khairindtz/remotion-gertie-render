// Video 317 shadow-dance-studio — ORISINAL. Bean-head kartu, bayangan menari semalam, Felix kaku buka studio.
// 36 komposisi, 10 sub-lokasi, camera flight kontinu, TANPA MUSIK, caption Anton 0,00dtk.
export const FPS = 30, TOTAL = 3207;
export const SETPOS = { street: [0, 0], school: [-30, -8], market: [-21, -23], rally: [2, -31],
  home: [24, -22], office: [31, -6], clinic: [29, 13], clinicout: [13, 29], mansion: [-9, 31], sky: [-27, 15] };
export const SETX = Object.fromEntries(Object.entries(SETPOS).map(([k, v]) => [k, v[0]]));
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
export const WORDS = [["neighbor",0.0,0.373],["neighbor",0.373,0.671],["neighbor",0.671,1.118],["neighbor",1.118,1.267],["neighbor",1.267,1.64],["neighbor",1.64,2.161],["hero",2.24,2.389],["hero",2.389,2.537],["hero",2.537,2.835],["hero",2.835,3.058],["hero",3.058,3.43],["hero",3.43,3.801],["hero",3.801,4.099],["hero",4.099,4.545],["hero",4.545,4.917],["hero",4.917,5.14],["hero",5.14,5.511],["hero",5.97,6.122],["hero",6.122,6.577],["hero",6.577,6.88],["hero",6.88,7.032],["hero",7.032,7.715],["hero",7.715,7.867],["hero",7.867,8.094],["hero",8.094,8.322],["hero",8.322,8.853],["hero",8.853,9.232],["hero",9.41,9.919],["hero",9.919,10.429],["hero",10.429,10.72],["hero",10.72,11.011],["hero",11.011,11.302],["hero",11.302,11.593],["hero",11.593,11.885],["hero",11.885,12.321],["hero",12.321,12.467],["hero",12.467,12.758],["student",12.84,13.287],["student",13.287,13.415],["student",13.415,13.799],["student",13.799,14.118],["student",14.118,14.63],["student",14.63,14.949],["student",14.949,15.077],["student",15.077,15.333],["hero",15.68,15.827],["hero",15.827,16.267],["hero",16.267,16.707],["hero",16.707,17.0],["hero",17.0,17.44],["hero",17.44,17.733],["hero",17.733,17.88],["hero",17.88,18.393],["hero",18.393,18.76],["seller",18.82,19.186],["seller",19.186,19.552],["seller",19.552,19.698],["seller",19.698,20.138],["seller",20.138,20.65],["seller",20.65,21.016],["seller",21.016,21.236],["seller",21.236,21.602],["politician",21.66,21.789],["politician",21.789,22.241],["politician",22.241,22.693],["politician",22.693,23.144],["politician",23.144,23.274],["politician",23.274,23.661],["politician",23.661,24.113],["hero",24.2,24.451],["hero",24.451,24.639],["hero",24.639,25.016],["hero",25.016,25.455],["hero",25.455,25.643],["hero",25.643,25.894],["hero",25.894,26.082],["hero",26.082,26.584],["neighbor",27.04,27.362],["neighbor",27.362,27.684],["neighbor",27.684,28.07],["neighbor",28.07,28.199],["neighbor",28.199,28.328],["neighbor",28.328,28.907],["neighbor",28.907,29.486],["hero",29.57,29.861],["hero",29.861,30.007],["hero",30.007,30.153],["hero",30.153,30.298],["hero",30.298,31.027],["hero",31.027,31.172],["hero",31.172,31.609],["hero",31.609,31.973],["hero",31.973,32.629],["hero",32.71,32.909],["hero",32.909,33.24],["hero",33.24,33.638],["hero",33.638,33.904],["hero",33.904,34.434],["hero",34.434,34.567],["hero",34.567,34.699],["hero",34.699,34.965],["hero",34.965,35.097],["hero",35.097,35.628],["neighbor",36.15,36.543],["neighbor",36.543,36.739],["neighbor",36.739,36.87],["neighbor",36.87,37.263],["neighbor",37.263,37.59],["neighbor",37.59,38.179],["neighbor",38.179,38.441],["neighbor",38.441,38.899],["hero",38.98,39.117],["hero",39.117,39.255],["hero",39.255,39.667],["hero",39.667,39.873],["hero",39.873,40.353],["hero",40.353,40.697],["hero",40.697,41.109],["hero",41.109,41.452],["hero",41.452,41.864],["hero",42.12,42.496],["hero",42.496,42.722],["hero",42.722,43.249],["hero",43.249,43.399],["hero",43.399,43.7],["hero",43.7,44.077],["hero",44.077,44.378],["hero",44.378,44.829],["hero",44.829,45.206],["boss",45.26,45.5],["boss",45.5,45.98],["boss",45.98,46.139],["boss",46.139,46.619],["boss",46.619,46.939],["boss",46.939,47.179],["boss",47.179,47.738],["hero",47.8,47.939],["hero",47.939,48.424],["hero",48.424,48.91],["hero",48.91,49.187],["hero",49.187,49.603],["hero",49.603,49.811],["hero",49.811,50.228],["hero",50.228,50.505],["hero",50.505,50.852],["student",50.93,51.048],["student",51.048,51.402],["student",51.402,51.816],["student",51.816,52.17],["student",52.17,52.406],["student",52.406,52.584],["student",52.584,52.997],["student",52.997,53.351],["hero",53.77,53.898],["hero",53.898,54.282],["hero",54.282,54.602],["hero",54.602,54.986],["hero",54.986,55.242],["hero",55.242,55.818],["hero",55.818,56.202],["hero",56.202,56.522],["hero",56.61,56.817],["hero",56.817,57.163],["hero",57.163,57.786],["hero",57.786,58.062],["hero",58.062,58.27],["hero",58.27,58.685],["hero",58.685,58.892],["hero",58.892,59.169],["hero",59.169,59.377],["hero",59.377,59.792],["neighbor",60.04,60.511],["neighbor",60.511,60.793],["neighbor",60.793,61.076],["neighbor",61.076,61.453],["neighbor",61.453,61.923],["neighbor",61.923,62.3],["neighbor",62.3,62.488],["hero",62.58,63.211],["hero",63.211,63.4],["hero",63.4,63.526],["hero",63.526,64.094],["hero",64.094,64.535],["hero",64.535,64.661],["hero",64.661,64.85],["hero",64.85,65.355],["hero",65.42,65.699],["hero",65.699,65.839],["hero",65.839,66.398],["hero",66.398,66.607],["hero",66.607,67.026],["hero",67.026,67.305],["hero",67.305,67.794],["hero",67.794,68.073],["hero",68.073,68.213],["hero",68.213,68.632],["seller",68.86,69.045],["seller",69.045,69.478],["seller",69.478,69.91],["seller",69.91,70.157],["seller",70.157,70.342],["seller",70.342,71.084],["seller",71.084,71.331],["hero",71.4,71.869],["hero",71.869,71.986],["hero",71.986,72.396],["hero",72.396,72.747],["hero",72.747,73.04],["hero",73.04,73.333],["hero",73.333,73.801],["hero",73.801,74.153],["neighbor",74.24,74.577],["neighbor",74.577,75.25],["neighbor",75.25,75.418],["neighbor",75.418,75.587],["neighbor",75.587,75.755],["neighbor",75.755,76.344],["neighbor",76.344,76.681],["hero",76.77,77.058],["hero",77.058,77.273],["hero",77.273,77.633],["hero",77.633,77.848],["hero",77.848,78.136],["hero",78.136,78.28],["hero",78.28,78.711],["hero",78.711,78.855],["hero",78.855,79.358],["hero",79.358,80.005],["student",80.21,80.451],["student",80.451,80.852],["student",80.852,81.092],["student",81.092,81.413],["student",81.413,81.814],["student",81.814,82.296],["student",82.296,82.617],["hero",82.75,82.894],["hero",82.894,83.328],["hero",83.328,83.472],["hero",83.472,83.617],["hero",83.617,84.05],["hero",84.05,84.194],["hero",84.194,84.628],["hero",84.628,84.989],["hero",85.59,85.744],["hero",85.744,85.899],["hero",85.899,86.439],["hero",86.439,86.748],["hero",86.748,87.288],["hero",87.288,87.597],["hero",87.597,88.06],["hero",88.06,88.369],["hero",88.43,88.569],["hero",88.569,88.987],["hero",88.987,89.545],["hero",89.545,89.823],["hero",89.823,90.033],["hero",90.033,90.59],["hero",90.59,90.938],["hero",90.938,91.078],["hero",91.078,91.356],["hero",91.56,91.691],["hero",91.691,91.889],["hero",91.889,92.217],["hero",92.217,92.678],["hero",92.678,93.072],["hero",93.072,93.598],["hero",93.598,93.861],["hero",93.861,94.124],["hero",94.124,94.321],["hero",94.321,94.716],["neighbor",95.0,95.372],["neighbor",95.372,95.669],["neighbor",95.669,96.116],["neighbor",96.116,96.264],["neighbor",96.264,96.636],["neighbor",96.636,97.157],["hero",97.24,97.554],["hero",97.554,97.79],["hero",97.79,97.947],["hero",97.947,98.497],["hero",98.497,98.732],["hero",98.732,99.125],["hero",99.125,99.282],["hero",99.282,99.596],["hero",99.596,99.91],["hero",99.91,100.46],["hero",100.67,101.167],["hero",101.167,101.451],["hero",101.451,101.664],["hero",101.664,102.019],["hero",102.019,102.374],["hero",102.374,102.658],["hero",102.658,103.084],["hero",103.084,103.438],["hero",103.438,103.651],["hero",103.651,104.006],["hero",104.11,104.766],["hero",104.766,105.058],["hero",105.058,105.423],["hero",105.423,105.642],["hero",105.642,106.006],["hero",106.006,106.225],["hero",106.225,106.59]];
const talkAt = (who, f) => { const t = f / FPS;
  for (const w of WORDS) { if (w[0] !== who) continue; if (t >= w[1] && t <= w[2]) return ((t - w[1]) * 9) % 1 < 0.55 ? 1 : 0.25; if (w[1] > t) break; }
  return 0; };
const blinkAt = (f, seed) => { const per = 41 + (seed * 17) % 29, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
export const LIGHTS = {
  day:    { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.98, sun: '#fff1dc', sunI: 2.2, fog: '#cadcf0', fogNear: 0.32, fogFar: 420, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.27, shadowExt: 15, rimI: 1.15, bounceI: 0.4 },
  golden: { az: 25, el: 20, sky: '#b8a8d8', ground: '#7a5c48', hemi: 0.92, sun: '#ffb46c', sunI: 2.45, fog: '#f0c49c', fogNear: 0.32, fogFar: 400, skyTop: '#6f7fc0', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, vig: 0.3, shadowExt: 15, rimI: 1.25, bounceI: 0.45 },
  indoor: { az: 120, el: 55, sky: '#ffe6c4', ground: '#8a6a4e', hemi: 1.02, sun: '#ffe2b8', sunI: 1.95, fog: '#e8d8bc', fogNear: 0.32, fogFar: 220, skyTop: '#8a6a4e', skyHor: '#e8d0a8', sat: 1.08, vig: 0.32, shadowExt: 11, rimI: 0.95, bounceI: 0.55 },
  clinic: { az: 120, el: 55, sky: '#e8f4ff', ground: '#9ab8c8', hemi: 1.08, sun: '#ffffff', sunI: 1.9, fog: '#dceef8', fogNear: 0.32, fogFar: 220, skyTop: '#7ab8d8', skyHor: '#e8f4fa', sat: 1.08, vig: 0.26, shadowExt: 11, rimI: 1.0, bounceI: 0.5 },
  night:  { az: 200, el: 38, sky: '#5a6aa8', ground: '#3c3450', hemi: 1.08, sun: '#b8c8ff', sunI: 1.85, fog: '#3a4470', fogNear: 0.32, fogFar: 300, skyTop: '#1c2450', skyHor: '#5a5a94', sat: 1.14, vig: 0.3, shadowExt: 14, rimI: 1.3, rim: '#ff9ad5', bounceI: 0.35, bounce: '#ff8a5c' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const SH = (id, a, b, set, light, focus, cam, extra = {}) => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS) - 1, set, light, focus, cam, ...extra });
export const SHOTS = [
  SH('hook',0.00,2.24,'street','day',[0, 1.3, 0.8],{r:[4.35, 3.95],ang:[-15, 7],h:[1.65, 1.5],fov:[42, 41]},{dof:8}),
  SH('hook2',2.24,5.97,'street','day',[0, 1.35, 0.7],{r:[5.2, 4.5],ang:[16, -8],h:[1.9, 1.6],fov:[44, 42]},{dof:6}),
  SH('twist',5.97,9.41,'street','day',[0.35, 1.45, 0.5],{r:[4.4, 3.4],ang:[-20, 10],h:[1.5, 1.75],fov:[45, 38]},{dof:9}),
  SH('because',9.41,12.84,'street','golden',[0, 1.4, 0.4],{r:[7.4, 6.4],ang:[22, -12],h:[2.5, 1.9],fov:[46, 44]},{dof:4}),
  SH('school',12.84,15.68,'school','indoor',[0, 1.3, 0],{r:[5.6, 4.7],ang:[-18, 8],h:[1.9, 1.65],fov:[44, 42]},{dof:6}),
  SH('school2',15.68,18.82,'school','indoor',[0.2, 1.25, 0],{r:[8.2, 7.0],ang:[24, -14],h:[2.6, 2.0],fov:[47, 45]},{dof:4}),
  SH('market',18.82,21.66,'market','day',[0, 1.35, -0.3],{r:[6.2, 5.2],ang:[-22, 10],h:[2.0, 1.7],fov:[45, 43]},{dof:5}),
  SH('rally',21.66,24.20,'rally','day',[0, 1.55, -0.6],{r:[7.8, 6.6],ang:[-16, 12],h:[2.4, 1.95],fov:[46, 44]},{dof:4}),
  SH('rally2',24.20,27.04,'rally','day',[0, 1.7, -0.5],{r:[9.2, 7.8],ang:[20, -10],h:[3.2, 2.5],fov:[47, 45]},{dof:3}),
  SH('hats2',27.04,29.57,'street','day',[0.45, 1.45, 0.4],{r:[4.2, 3.5],ang:[14, -8],h:[1.75, 1.6],fov:[42, 39]},{dof:9}),
  SH('milo',29.57,32.71,'street','golden',[-0.2, 1.35, 0.5],{r:[4.8, 4.0],ang:[-14, 9],h:[1.6, 1.8],fov:[43, 41]},{dof:7}),
  SH('soup',32.71,36.15,'home','indoor',[0, 1.3, 0],{r:[5.8, 4.9],ang:[-18, 8],h:[1.95, 1.7],fov:[44, 42]},{dof:6}),
  SH('soup2',36.15,38.98,'home','indoor',[-0.3, 1.35, 0.2],{r:[4.4, 3.7],ang:[16, -7],h:[1.7, 1.6],fov:[43, 40]},{dof:8}),
  SH('idea',38.98,42.12,'clinicout','day',[0, 1.45, 0.3],{r:[9.0, 7.6],ang:[-24, 12],h:[3.4, 2.4],fov:[47, 45]},{dof:3}),
  SH('clinic',42.12,45.26,'clinic','clinic',[0, 1.45, -0.5],{r:[7.8, 6.6],ang:[-20, 10],h:[2.5, 1.95],fov:[46, 44]},{dof:4}),
  SH('patient',45.26,47.80,'clinic','clinic',[0.5, 1.4, 0],{r:[4.7, 4.0],ang:[-15, 8],h:[1.75, 1.6],fov:[43, 41]},{dof:7}),
  SH('machine',47.80,50.93,'clinic','clinic',[0.15, 1.35, -0.4],{r:[6.0, 5.0],ang:[20, -10],h:[2.1, 1.75],fov:[45, 43]},{dof:6}),
  SH('result',50.93,53.77,'clinic','clinic',[0.4, 1.45, 0],{r:[4.3, 3.6],ang:[14, -7],h:[1.7, 1.85],fov:[43, 39]},{dof:9}),
  SH('queue',53.77,56.61,'clinicout','day',[0, 1.4, 0.2],{r:[9.8, 8.6],ang:[-26, 12],h:[3.6, 2.6],fov:[47, 45]},{dof:3}),
  SH('queue2',56.61,60.04,'clinicout','golden',[0, 1.5, 0],{r:[11.5, 10.0],ang:[22, -14],h:[4.8, 3.4],fov:[48, 46]},{dof:2}),
  SH('rich',60.04,62.58,'mansion','golden',[0, 1.6, -0.6],{r:[10.5, 9.0],ang:[-22, 10],h:[3.4, 2.5],fov:[47, 45]},{dof:3}),
  SH('rich2',62.58,65.42,'clinic','clinic',[0.5, 1.4, 0],{r:[4.8, 4.1],ang:[15, -7],h:[1.75, 1.6],fov:[43, 41]},{dof:7}),
  SH('lonely',65.42,68.86,'mansion','night',[0, 1.35, 0.4],{r:[8.6, 7.4],ang:[20, -12],h:[2.8, 2.1],fov:[46, 44]},{dof:4}),
  SH('market2',68.86,71.40,'market','night',[0.3, 1.4, 0],{r:[4.6, 3.8],ang:[18, -6],h:[1.7, 1.85],fov:[43, 40]},{dof:8}),
  SH('hats',71.40,74.24,'sky','night',[0, 1.4, 0.3],{r:[9.6, 8.4],ang:[-26, 14],h:[3.0, 2.3],fov:[47, 45]},{dof:3}),
  SH('broke',74.24,76.77,'street','night',[0, 1.25, 0.6],{r:[7.6, 6.5],ang:[24, -12],h:[2.7, 2.0],fov:[46, 44]},{dof:4}),
  SH('library',76.77,80.21,'office','indoor',[0, 1.4, 0.2],{r:[6.6, 5.6],ang:[-20, 10],h:[2.2, 1.8],fov:[45, 43]},{dof:5}),
  SH('school3',80.21,82.75,'school','indoor',[0.1, 1.4, 0.5],{r:[5.0, 4.2],ang:[18, -9],h:[1.8, 1.65],fov:[43, 41]},{dof:7}),
  SH('tiny',82.75,85.59,'street','golden',[-0.2, 1.5, 0.5],{r:[3.3, 2.75],ang:[12, -5],h:[1.7, 1.62],fov:[44, 37]},{dof:10}),
  SH('idea2',85.59,88.43,'street','golden',[-0.2, 1.45, 0.5],{r:[4.6, 3.9],ang:[16, -8],h:[1.75, 1.95],fov:[43, 40]},{dof:8}),
  SH('wings',88.43,91.56,'clinic','night',[0, 2.0, 0],{r:[6.8, 8.6],ang:[-18, 10],h:[2.2, 4.0],fov:[44, 47]},{dof:5}),
  SH('fly',91.56,95.00,'street','golden',[0, 1.4, 0.5],{r:[7.2, 5.8],ang:[-24, 16],h:[3.0, 2.2],fov:[46, 48]},{dof:3}),
  SH('callback',95.00,97.24,'street','golden',[0, 1.8, 0.6],{r:[6.2, 4.6],ang:[-14, 8],h:[3.4, 2.2],fov:[45, 42]},{dof:6}),
  SH('laugh',97.24,100.67,'street','golden',[0, 1.45, 0.6],{r:[5.6, 4.6],ang:[18, -10],h:[2.2, 1.8],fov:[45, 42]},{dof:5}),
  SH('callback2',100.67,104.11,'street','day',[0, 1.4, 0.6],{r:[5.2, 4.4],ang:[-16, 9],h:[2.0, 1.7],fov:[44, 42]},{dof:6}),
  SH('cta',104.11,106.90,'street','day',[0, 1.45, 0.7],{r:[4.4, 3.7],ang:[12, -9],h:[1.9, 1.65],fov:[43, 41]},{dof:8}),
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
    const b = SHOTS[i].b, T0 = b - 7, T1 = b + 17;
    if (f < T0 || f > T1) continue;
    const p = camRaw(SHOTS[i], b), c = camRaw(SHOTS[i + 1], Math.min(SHOTS[i + 1].b, SHOTS[i + 1].a + 17));
    const dist = Math.hypot(c.pos[0] - p.pos[0], c.pos[2] - p.pos[2]);
    if (dist < 0.01) break;
    const t = smooth((f - T0) / (T1 - T0)), u = 1 - t;
    const ctrl = [(p.pos[0] + c.pos[0]) / 2, Math.max(p.pos[1], c.pos[1]) + 2.2 + dist * 0.30,
                  Math.max(p.pos[2], c.pos[2]) + 4.5];
    const pos = [0, 1, 2].map((j) => u * u * p.pos[j] + 2 * u * t * ctrl[j] + t * t * c.pos[j]);
    const midLook = [(p.look[0] + c.look[0]) / 2, 1.1, (p.look[2] + c.look[2]) / 2];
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
const MILO = { hat: 'fedora', hatCol: '#24222a', band: '#159a8c', outfit: 'suit', top: '#2b3a55', shirt: '#f6f3ee', tie: '#159a8c', glasses: 'round', shoes: '#2b2118' };
const MILO_DOC = { hat: 'fedora', hatCol: '#24222a', band: '#e86a9a', outfit: 'suit', top: '#2b3a55', shirt: '#f6f3ee', tie: '#e86a9a', glasses: 'round', shoes: '#e86a9a' };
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
    case 'hook': milo(-0.38, 1.05, { expr: 'bored', s: 1.18, R: 'cross', L: 'cross', look: 0.55, blink: 0, bob: 0 });
      neigh(0.68, 0.45, { expr: 'nervous', ear: 0.32, L: 'mouth', R: 'holdUp', look: -0.4 }); break;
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
