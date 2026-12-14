// Video 310 shadow-late-town — ORISINAL. Bean-head kartu, bayangan terlambat 1 jam.
// 41 komposisi, 10 sub-lokasi, camera flight kontinu, TANPA MUSIK, caption Anton 0,00dtk.
export const FPS = 30, TOTAL = 2760;
export const SETPOS = { street: [0, 0], school: [-30, -8], market: [-21, -23], rally: [2, -31],
  home: [24, -22], office: [31, -6], clinic: [29, 13], clinicout: [13, 29], mansion: [-9, 31], sky: [-27, 15] };
export const SETX = Object.fromEntries(Object.entries(SETPOS).map(([k, v]) => [k, v[0]]));
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
export const WORDS = [["neighbor",0.0,0.213],["neighbor",0.213,0.426],["neighbor",0.426,0.852],["neighbor",0.852,0.959],["neighbor",0.959,1.331],["hero",1.38,1.495],["hero",1.495,1.609],["hero",1.609,1.838],["hero",1.838,2.125],["hero",2.125,2.468],["hero",2.468,2.869],["hero",2.869,3.041],["hero",3.041,3.27],["hero",3.27,3.499],["hero",3.56,3.788],["hero",3.788,4.016],["hero",4.016,4.244],["hero",4.244,4.358],["hero",4.358,4.529],["hero",4.529,4.643],["hero",4.643,4.757],["hero",4.757,5.157],["hero",5.157,5.67],["hero",5.73,6.072],["hero",6.072,6.414],["hero",6.414,6.609],["hero",6.609,6.854],["hero",6.854,7.196],["hero",7.196,7.489],["hero",7.489,7.586],["student",7.64,7.92],["student",7.92,8.001],["student",8.001,8.241],["student",8.241,8.321],["student",8.321,8.521],["student",8.521,8.722],["student",8.722,9.162],["student",9.162,9.483],["hero",9.55,9.673],["hero",9.673,9.858],["hero",9.858,9.981],["hero",9.981,10.166],["hero",10.166,10.412],["hero",10.412,10.843],["hero",10.843,11.274],["hero",11.274,11.644],["hero",11.644,11.952],["hero",11.952,12.198],["seller",12.26,12.58],["seller",12.58,12.836],["seller",12.836,12.964],["seller",12.964,13.348],["seller",13.348,13.604],["seller",13.604,13.796],["seller",13.796,13.924],["seller",13.924,14.18],["seller",14.18,14.372],["hero",14.43,14.771],["hero",14.771,15.113],["hero",15.113,15.341],["hero",15.341,15.454],["hero",15.454,15.682],["hero",15.682,15.91],["hero",15.91,16.024],["hero",16.024,16.536],["politician",16.6,16.706],["politician",16.706,17.076],["politician",17.076,17.34],["politician",17.34,17.657],["politician",17.657,17.921],["politician",17.921,18.027],["politician",18.027,18.344],["politician",18.344,18.713],["hero",18.78,18.989],["hero",18.989,19.146],["hero",19.146,19.459],["hero",19.459,19.825],["hero",19.825,19.982],["hero",19.982,20.087],["hero",20.087,20.348],["hero",20.348,20.452],["hero",20.452,20.871],["hero",20.95,21.051],["hero",21.051,21.506],["hero",21.506,21.809],["hero",21.809,21.96],["hero",21.96,22.263],["hero",22.263,22.566],["hero",22.566,22.97],["hero",22.97,23.324],["neighbor",23.39,23.643],["neighbor",23.643,23.896],["neighbor",23.896,24.023],["neighbor",24.023,24.276],["neighbor",24.276,24.971],["neighbor",24.971,25.224],["hero",25.3,25.469],["hero",25.469,25.693],["hero",25.693,25.862],["hero",25.862,25.974],["hero",25.974,26.368],["hero",26.368,26.873],["hero",26.873,27.211],["hero",27.211,27.66],["hero",27.73,27.947],["hero",27.947,28.38],["hero",28.38,28.741],["hero",28.741,29.03],["hero",29.03,29.535],["hero",29.535,29.824],["neighbor",29.91,30.154],["neighbor",30.154,30.459],["neighbor",30.459,30.642],["neighbor",30.642,30.947],["neighbor",30.947,31.13],["neighbor",31.13,31.435],["neighbor",31.435,31.739],["hero",31.82,32.044],["hero",32.044,32.417],["hero",32.417,32.864],["hero",32.864,33.013],["hero",33.013,33.311],["hero",33.311,33.535],["neighbor",33.73,34.305],["neighbor",34.305,34.521],["neighbor",34.521,34.737],["neighbor",34.737,35.025],["neighbor",35.025,35.456],["neighbor",35.456,36.104],["hero",36.16,36.381],["hero",36.381,36.602],["hero",36.602,36.956],["hero",36.956,37.221],["hero",37.221,37.398],["hero",37.398,37.84],["hero",37.84,37.929],["hero",37.929,38.283],["boss",38.34,38.612],["boss",38.612,38.951],["boss",38.951,39.155],["boss",39.155,39.562],["boss",39.562,39.834],["boss",39.834,40.241],["boss",40.241,40.445],["hero",40.51,40.671],["hero",40.671,40.779],["hero",40.779,41.209],["hero",41.209,41.371],["hero",41.371,41.694],["hero",41.694,42.07],["hero",42.07,42.178],["hero",42.178,42.285],["hero",42.285,42.608],["boss",42.69,42.826],["boss",42.826,43.097],["boss",43.097,43.369],["boss",43.369,43.844],["boss",43.844,44.047],["boss",44.047,44.59],["boss",44.59,44.794],["hero",44.86,44.973],["hero",44.973,45.086],["hero",45.086,45.255],["hero",45.255,45.594],["hero",45.594,45.764],["hero",45.764,46.159],["hero",46.159,46.554],["hero",46.554,46.667],["hero",46.667,47.232],["hero",47.29,47.443],["hero",47.443,48.055],["hero",48.055,48.437],["hero",48.437,48.896],["hero",48.896,49.049],["hero",49.049,49.354],["hero",49.354,49.737],["hero",49.737,49.89],["hero",49.99,50.212],["hero",50.212,50.433],["hero",50.433,50.599],["hero",50.599,50.932],["hero",50.932,51.264],["hero",51.264,51.43],["hero",51.43,51.707],["hero",51.707,51.984],["hero",52.17,52.328],["hero",52.328,52.539],["hero",52.539,52.856],["hero",52.856,53.014],["hero",53.014,53.173],["hero",53.173,53.542],["hero",53.542,53.648],["hero",53.648,53.859],["hero",53.859,54.017],["hero",54.017,54.281],["hero",54.34,54.51],["hero",54.51,54.906],["hero",54.906,55.02],["hero",55.02,55.303],["hero",55.303,55.473],["hero",55.473,55.643],["hero",55.643,55.813],["hero",55.813,56.266],["hero",56.266,56.719],["seller",56.78,56.96],["seller",56.96,57.14],["seller",57.14,57.319],["seller",57.319,57.799],["seller",57.799,57.919],["seller",57.919,58.098],["seller",58.098,58.278],["seller",58.278,58.697],["hero",59.22,59.491],["hero",59.491,59.762],["hero",59.762,59.925],["hero",59.925,60.196],["hero",60.196,60.359],["hero",60.359,60.576],["hero",60.576,60.847],["hero",60.847,61.335],["hero",61.39,61.599],["hero",61.599,62.085],["hero",62.085,62.224],["hero",62.224,62.711],["hero",62.711,63.059],["hero",63.059,63.267],["hero",63.267,63.476],["hero",63.476,63.754],["hero",63.83,64.016],["hero",64.016,64.201],["hero",64.201,64.573],["hero",64.573,64.758],["hero",64.758,64.944],["hero",64.944,65.068],["hero",65.068,65.377],["hero",65.377,65.934],["hero",66.0,66.193],["hero",66.193,66.578],["hero",66.578,66.9],["hero",66.9,67.285],["hero",67.285,67.607],["hero",67.607,67.928],["hero",67.928,68.313],["hero",68.313,68.506],["hero",68.506,68.635],["hero",68.635,68.892],["seller",68.97,69.286],["seller",69.286,69.392],["seller",69.392,69.55],["seller",69.55,69.708],["seller",69.708,69.813],["seller",69.813,70.182],["seller",70.182,70.498],["seller",70.498,70.709],["seller",70.709,70.814],["hero",70.88,71.015],["hero",71.015,71.15],["hero",71.15,71.554],["hero",71.554,71.689],["hero",71.689,72.094],["hero",72.094,72.229],["hero",72.229,72.566],["hero",72.566,72.701],["hero",72.701,73.24],["hero",73.32,73.574],["hero",73.574,74.02],["hero",74.02,74.528],["hero",74.528,74.719],["hero",74.719,74.974],["hero",74.974,75.101],["hero",75.101,75.482],["hero",75.482,75.673],["neighbor",75.75,76.005],["neighbor",76.005,76.196],["neighbor",76.196,76.323],["neighbor",76.323,76.578],["neighbor",76.578,76.961],["neighbor",76.961,77.407],["neighbor",77.407,77.853],["hero",77.93,78.107],["hero",78.107,78.548],["hero",78.548,78.901],["hero",79.59,79.77],["hero",79.77,79.889],["hero",79.889,80.248],["hero",80.248,80.667],["hero",80.667,80.966],["hero",80.966,81.385],["hero",81.385,81.624],["hero",81.624,82.223],["hero",82.28,82.452],["hero",82.452,82.795],["hero",82.795,83.138],["hero",83.138,83.367],["hero",83.367,83.768],["hero",83.768,84.226],["hero",84.226,84.512],["hero",84.512,84.912],["hero",84.98,85.172],["hero",85.172,85.429],["hero",85.429,85.749],["hero",85.749,86.134],["hero",86.134,86.518],["hero",86.518,86.646],["hero",86.646,86.903],["hero",86.903,87.159],["hero",87.159,87.287],["hero",87.42,87.798],["hero",87.798,87.907],["hero",87.907,88.015],["hero",88.015,88.231],["hero",88.231,88.501],["hero",88.501,88.826],["hero",88.826,89.204],["hero",89.204,89.366],["hero",89.366,89.583],["hero",89.583,89.799],["hero",89.86,90.433],["hero",90.433,90.687],["hero",90.687,91.005],["hero",91.005,91.196],["hero",91.196,91.451],["hero",91.451,91.705]];
const talkAt = (who, f) => { const t = f / FPS;
  for (const w of WORDS) { if (w[0] !== who) continue; if (t >= w[1] && t <= w[2]) return ((t - w[1]) * 9) % 1 < 0.55 ? 1 : 0.25; if (w[1] > t) break; }
  return 0; };
const blinkAt = (f, seed) => { const per = 41 + (seed * 17) % 29, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
export const LIGHTS = {
  day:    { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.98, sun: '#fff1dc', sunI: 2.32, fog: '#cadcf0', fogNear: 55, fogFar: 420, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.13, vig: 0.31, shadowExt: 15, rimI: 1.32, bounceI: 0.48 },
  golden: { az: 25, el: 20, sky: '#b8a8d8', ground: '#7a5c48', hemi: 0.92, sun: '#ffb46c', sunI: 2.58, fog: '#f0c49c', fogNear: 50, fogFar: 400, skyTop: '#6f7fc0', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.15, vig: 0.34, shadowExt: 15, rimI: 1.42, bounceI: 0.52 },
  indoor: { az: 120, el: 55, sky: '#ffe6c4', ground: '#8a6a4e', hemi: 1.02, sun: '#ffe2b8', sunI: 1.95, fog: '#e8d8bc', fogNear: 30, fogFar: 220, skyTop: '#8a6a4e', skyHor: '#e8d0a8', sat: 1.11, vig: 0.36, shadowExt: 11, rimI: 1.1, bounceI: 0.62 },
  clinic: { az: 120, el: 55, sky: '#e8f4ff', ground: '#9ab8c8', hemi: 1.08, sun: '#ffffff', sunI: 1.9, fog: '#dceef8', fogNear: 30, fogFar: 220, skyTop: '#7ab8d8', skyHor: '#e8f4fa', sat: 1.11, vig: 0.30, shadowExt: 11, rimI: 1.15, bounceI: 0.58 },
  night:  { az: 200, el: 38, sky: '#5a6aa8', ground: '#3c3450', hemi: 1.08, sun: '#b8c8ff', sunI: 1.85, fog: '#3a4470', fogNear: 35, fogFar: 300, skyTop: '#1c2450', skyHor: '#5a5a94', sat: 1.17, vig: 0.34, shadowExt: 14, rimI: 1.3, rim: '#ff9ad5', bounceI: 0.35, bounce: '#ff8a5c' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const SH = (id, a, b, set, light, focus, cam, extra = {}) => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS) - 1, set, light, focus, cam, ...extra });
export const SHOTS = [
  SH('hook',0.00,1.38,'street','day',[0,1.3,0.8],{r:[4.35,3.95],ang:[-15,7],h:[1.65,1.5],fov:[42,41]},{dof:8}),
  SH('hook2',1.38,3.56,'street','day',[0,1.35,0.7],{r:[5.2,4.5],ang:[16,-8],h:[1.9,1.6],fov:[44,42]},{dof:6}),
  SH('twist',3.56,5.73,'street','day',[0.35,1.45,0.5],{r:[4.4,3.4],ang:[-20,10],h:[1.5,1.75],fov:[45,38]},{dof:9}),
  SH('because',5.73,7.64,'street','golden',[0,1.4,0.4],{r:[7.4,6.4],ang:[22,-12],h:[2.5,1.9],fov:[46,44]},{dof:4}),
  SH('school',7.64,9.55,'school','indoor',[0,1.3,0],{r:[5.6,4.7],ang:[-18,8],h:[1.9,1.65],fov:[44,42]},{dof:6}),
  SH('school2',9.55,12.26,'school','indoor',[0.2,1.25,0],{r:[8.2,7.0],ang:[24,-14],h:[2.6,2.0],fov:[47,45]},{dof:4}),
  SH('market',12.26,14.43,'market','day',[0,1.35,-0.3],{r:[6.2,5.2],ang:[-22,10],h:[2.0,1.7],fov:[45,43]},{dof:5}),
  SH('market2',14.43,16.60,'market','day',[0.3,1.4,0],{r:[4.6,3.8],ang:[18,-6],h:[1.7,1.85],fov:[43,40]},{dof:8}),
  SH('rally',16.60,18.78,'rally','day',[0,1.55,-0.6],{r:[7.8,6.6],ang:[-16,12],h:[2.4,1.95],fov:[46,44]},{dof:4}),
  SH('rally2',18.78,20.95,'rally','day',[0,1.7,-0.5],{r:[9.2,7.8],ang:[20,-10],h:[3.2,2.5],fov:[47,45]},{dof:3}),
  SH('hats',20.95,23.39,'street','day',[0,1.4,0.3],{r:[8.2,7.0],ang:[34,10],h:[3.9,2.9],fov:[47,45]},{dof:3}),
  SH('hats2',23.39,25.30,'street','day',[0.45,1.45,0.4],{r:[4.2,3.5],ang:[14,-8],h:[1.75,1.6],fov:[42,39]},{dof:9}),
  SH('milo',25.30,27.73,'street','golden',[-0.2,1.35,0.5],{r:[4.8,4.0],ang:[-14,9],h:[1.6,1.8],fov:[43,41]},{dof:7}),
  SH('tiny',27.73,29.91,'street','golden',[-0.2,1.5,0.5],{r:[3.3,2.75],ang:[12,-5],h:[1.7,1.62],fov:[44,37]},{dof:10}),
  SH('soup',29.91,31.82,'home','indoor',[0,1.3,0],{r:[5.8,4.9],ang:[-18,8],h:[1.95,1.7],fov:[44,42]},{dof:6}),
  SH('soup2',31.82,33.73,'home','indoor',[-0.3,1.35,0.2],{r:[4.4,3.7],ang:[16,-7],h:[1.7,1.6],fov:[43,40]},{dof:8}),
  SH('library',33.73,36.16,'office','day',[0,1.4,0.2],{r:[6.6,5.6],ang:[-20,10],h:[2.2,1.8],fov:[45,43]},{dof:5}),
  SH('library2',36.16,38.34,'office','day',[0.1,1.4,0.5],{r:[5.0,4.2],ang:[18,-9],h:[1.8,1.65],fov:[43,41]},{dof:7}),
  SH('office',38.34,40.51,'office','indoor',[0,1.35,-0.3],{r:[6.4,5.4],ang:[-18,9],h:[2.1,1.75],fov:[45,43]},{dof:5}),
  SH('office2',40.51,42.69,'office','indoor',[-0.35,1.4,0],{r:[4.5,3.8],ang:[15,-6],h:[1.7,1.85],fov:[43,40]},{dof:8}),
  SH('fired',42.69,44.86,'office','indoor',[0.45,1.5,-0.2],{r:[4.8,3.6],ang:[-14,6],h:[1.6,1.9],fov:[45,38],roll:[0,-3]},{dof:9}),
  SH('broke',44.86,47.29,'street','golden',[0,1.25,0.6],{r:[7.6,6.5],ang:[24,-12],h:[2.7,2.0],fov:[46,44]},{dof:4}),
  SH('idea',47.29,49.99,'clinicout','day',[0,1.45,0.3],{r:[9.0,7.6],ang:[-24,12],h:[3.4,2.4],fov:[47,45]},{dof:3}),
  SH('idea2',49.99,52.17,'street','day',[-0.2,1.45,0.5],{r:[4.6,3.9],ang:[16,-8],h:[1.75,1.95],fov:[43,40]},{dof:8}),
  SH('clinic',52.17,54.34,'clinic','clinic',[0,1.45,-0.5],{r:[7.8,6.6],ang:[-20,10],h:[2.5,1.95],fov:[46,44]},{dof:4}),
  SH('machine',54.34,56.78,'clinic','clinic',[0.15,1.35,-0.4],{r:[6.0,5.0],ang:[20,-10],h:[2.1,1.75],fov:[45,43]},{dof:6}),
  SH('patient',56.78,59.22,'clinic','clinic',[0.5,1.4,0],{r:[4.7,4.0],ang:[-15,8],h:[1.75,1.6],fov:[43,41]},{dof:7}),
  SH('result',59.22,61.39,'clinic','clinic',[0.4,1.45,0],{r:[4.3,3.6],ang:[14,-7],h:[1.7,1.85],fov:[43,39]},{dof:9}),
  SH('queue',61.39,63.83,'clinicout','day',[0,1.4,0.2],{r:[9.8,8.6],ang:[-26,12],h:[3.6,2.6],fov:[47,45]},{dof:3}),
  SH('queue2',63.83,66.00,'clinicout','golden',[0,1.5,0],{r:[11.5,10.0],ang:[22,-14],h:[4.8,3.4],fov:[48,46]},{dof:2}),
  SH('rich',66.00,68.97,'mansion','golden',[0,1.6,-0.6],{r:[10.5,9.0],ang:[-22,10],h:[3.4,2.5],fov:[47,45]},{dof:3}),
  SH('rich2',68.97,70.88,'clinic','clinic',[0.5,1.4,0],{r:[4.8,4.1],ang:[15,-7],h:[1.75,1.6],fov:[43,41]},{dof:7}),
  SH('rich3',70.88,73.32,'clinic','clinic',[0,1.45,-0.2],{r:[6.8,5.8],ang:[-18,10],h:[2.2,1.85],fov:[45,43]},{dof:5}),
  SH('lonely',73.32,75.75,'mansion','night',[0,1.35,0.4],{r:[8.6,7.4],ang:[20,-12],h:[2.8,2.1],fov:[46,44]},{dof:4}),
  SH('lonely2',75.75,77.93,'clinic','clinic',[0,1.4,0],{r:[5.4,4.6],ang:[-16,8],h:[1.9,1.7],fov:[44,42]},{dof:6}),
  SH('fine',77.93,79.59,'clinic','clinic',[-0.3,1.5,0.3],{r:[3.6,3.0],ang:[10,-4],h:[1.68,1.62],fov:[42,38]},{dof:10}),
  SH('wings',79.59,82.28,'clinic','clinic',[0,2.3,0],{r:[6.8,8.6],ang:[-18,10],h:[2.2,4.0],fov:[44,47],roll:[0,3]},{dof:5}),
  SH('fly',82.28,84.98,'street','golden',[0,1.4,0.5],{r:[7.2,5.8],ang:[-24,16],h:[3.0,2.2],fov:[46,48]},{dof:3}),
  SH('laugh',84.98,87.42,'street','golden',[0,1.45,0.6],{r:[5.6,4.6],ang:[18,-10],h:[2.2,1.8],fov:[45,42]},{dof:5}),
  SH('callback',87.42,89.86,'street','golden',[0,2.2,0.6],{r:[6.2,4.6],ang:[-14,8],h:[3.4,2.2],fov:[45,42]},{dof:6}),
  SH('cta',89.86,92.00,'street','golden',[0,1.45,0.7],{r:[4.4,3.7],ang:[12,-9],h:[1.9,1.65],fov:[43,41]},{dof:8}),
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
export const transitionAt = (f) => {
  for (let i = 0; i < SHOTS.length - 1; i++) {
    const b = SHOTS[i].b;
    if (f >= b - 7 && f <= b + 17) return { prev: SHOTS[i], next: SHOTS[i + 1], b, t0: b - 7, t1: b + 17 };
  }
  return null;
};
export const camAt = (f) => {
  // Transisi 24 frame berpusat di batas shot. Set sama: orbit/push halus di dalam
  // set (JANGAN terbang tinggi menembus dinding/atap interior). Set beda: drone
  // film naik ke koridor langit sisi terbuka, menyorot rumah sepanjang jalan,
  // turun ke karakter tujuan. Set lain disembunyikan main.js selama transisi
  // supaya tidak ada dinding/atap set tetangga menutup frame.
  const tr = transitionAt(f);
  if (tr) {
    const p = camRaw(tr.prev, tr.b), c = camRaw(tr.next, Math.min(tr.next.b, tr.next.a + 17));
    const dist = Math.hypot(c.pos[0] - p.pos[0], c.pos[2] - p.pos[2]);
    const t = smooth((f - tr.t0) / (tr.t1 - tr.t0)), u = 1 - t;
    if (tr.prev.set === tr.next.set || dist < 3) {
      const pos = lerp3(p.pos, c.pos, t); pos[1] += Math.sin(t * Math.PI) * 0.55;
      return { pos, look: lerp3(p.look, c.look, t),
        fov: lerp(p.fov, c.fov, t) + Math.sin(t * Math.PI) * 2,
        roll: lerp(p.roll, c.roll, t), shadowAt: lerp3(p.shadowAt, c.shadowAt, t),
        whip: Math.sin(t * Math.PI) * 0.35 };
    }
    const ctrl = [(p.pos[0] + c.pos[0]) / 2, Math.max(p.pos[1], c.pos[1]) + 12 + dist * 0.70,
                  Math.max(p.pos[2], c.pos[2]) + 21];
    const pos = [0, 1, 2].map((j) => u * u * p.pos[j] + 2 * u * t * ctrl[j] + t * t * c.pos[j]);
    const midLook = [p.look[0] * 0.25 + c.look[0] * 0.75, 1.6, p.look[2] * 0.25 + c.look[2] * 0.75];
    const look = [0, 1, 2].map((j) => u * u * p.look[j] + 2 * u * t * midLook[j] + t * t * c.look[j]);
    return { pos, look, fov: lerp(p.fov, c.fov, t) + Math.sin(t * Math.PI) * 8,
      roll: lerp(p.roll, c.roll, t) + Math.sin(t * Math.PI) * 1.6,
      shadowAt: lerp3(p.shadowAt, c.shadowAt, t), whip: Math.sin(t * Math.PI) };
  }
  return camRaw(shotAt(f), f);
};
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f), F = focusOf(S);
  return { focus: Math.hypot(C.pos[0] - F[0], C.pos[1] - F[1], C.pos[2] - F[2]), cinf: C.whip ? 0 : (S.dof ?? 5), near: 1 }; };
export const worldAt = (f) => { const S = shotAt(f);
  return { shot: S.id, set: S.set, t: f / FPS, lt: (f - S.a) / FPS, k: clamp((f - S.a) / Math.max(1, S.b - S.a)) }; };
const MILO = { hat: 'cap', hatCol: '#d92b2b', outfit: 'hoodie', top: '#159a8c', pants: '#2e3a5c', shoes: '#2b2b33' };
const MILO_DOC = { hat: 'cap', hatCol: '#d92b2b', outfit: 'hoodie', top: '#159a8c', pants: '#2e3a5c', shoes: '#2b2b33' };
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
  const bob = o.bob ?? Math.abs(Math.sin(f * 0.09 + seed * 2.1)) * 0.018;
  const opts = { expr: o.expr || 'neutral', look: o.look ?? 0, L: o.L || 'hang', R: o.R || 'hang',
    headTilt: q(o.tilt ?? Math.sin(f * 0.05 + seed) * 2.2, 1), blink: o.blink ?? blinkAt(f, seed),
    talk, pose: o.pose || 'stand', walk: o.walk, squash: o.squash || 0, weight: 1.38,
    ear: 0.8, earFlap: 0 };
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
  const neigh = (dx, dz, o = {}) => A.push(['neigh', dx, dz, { ear: 1.7, ...o }]);
  const boss = (dx, dz, o = {}) => A.push(['boss', dx, dz, { ear: 1.9, ...o }]);
  const ex = (i, dx, dz, o = {}) => A.push(['ex' + i, dx, dz, { ear: 1.5, ...o }]);
  const crowd = (n, z0 = -0.6, spread = 5.6, ear = 1.8) => {
    for (let i = 0; i < n; i++) ex(i % 10, -spread / 2 + i * (spread / Math.max(1, n - 1)), z0 - (i % 3) * 0.55,
      { expr: i % 3 ? 'smile' : 'shock', ear: ear + (i % 3) * 0.35, s: 0.92 + (i % 3) * 0.05,
        R: i % 2 ? 'wave' : 'hang', L: i % 3 ? 'hang' : 'mouth', bob: Math.abs(Math.sin(f * 0.16 + i * 1.7)) * 0.045 });
  };
  switch (S.id) {
    case 'hook': milo(-0.38, 1.05, { expr: 'shock', s: 1.12, R: 'point', L: 'mouth', look: 0.55, blink: 0 });
      neigh(0.68, 0.45, { expr: 'nervous', ear: grow(lt, 0.55, 2.35, 0.35, 0.9), L: 'mouth', R: 'holdUp', look: -0.4 }); break;
    case 'hook2': milo(-0.75, 0.7, { expr: 'grin', R: gest(f, 'point', 'up', 0.14), L: 'hip', look: 0.4 });
      neigh(0.85, 0.3, { expr: 'shock', ear: 2.45, L: 'mouth', R: 'mouth', blink: 0 }); ex(2, 2.1, -0.7, { ear: 1.6 }); break;
    case 'twist': neigh(0.45, 0.5, { expr: 'shock', ear: grow(lt, 2.45, 2.95, 0.7, 0.8), L: 'up', R: 'up', blink: 0, bob: Math.abs(Math.sin(f * 0.3)) * 0.06 });
      milo(-1.15, 0.1, { expr: 'laugh', R: 'point', L: 'hip', look: 0.6 }); break;
    case 'because': milo(-0.7, 0.5, { expr: 'smirk', R: 'point', L: 'hip', look: 0.3 });
      neigh(0.8, 0.25, { expr: 'nervous', ear: 2.6, L: 'mouth', R: 'hang' }); crowd(4, -1.5, 6.4, 1.7); break;
    case 'school': A.push(['student', -0.35, 0.25, { expr: 'nervous', ear: grow(lt, 0.5, 2.5, 0.55, 0.95), s: 1.18, R: 'holdUp', L: 'hang', look: 0.4 }]);
      ex(1, 1.05, -0.35, { expr: 'stern', ear: 0.9, L: 'cross', R: 'point', look: -0.5 });
      ex(8, -1.75, -0.6, { expr: 'shock', ear: 1.2, s: 1.1, L: 'mouth' }); ex(9, 2.15, -0.8, { expr: 'laugh', ear: 1.4, s: 1.1, R: 'point' }); break;
    case 'school2': A.push(['student', 0, 0.35, { expr: 'shock', ear: 2.9, earFlap: Math.sin(f * 0.22) * 0.25, s: 1.32, L: 'up', R: 'up', blink: 0 }]);
      milo(-1.9, -0.2, { expr: 'laugh', R: 'point', look: 0.6 }); ex(1, 1.85, -0.5, { expr: 'shock', ear: 0.9, L: 'mouth', R: 'mouth' });
      ex(8, -3.1, -1.1, { expr: 'shock', ear: 1.3, s: 1.1 }); ex(9, 3.15, -1.15, { expr: 'laugh', ear: 1.5, s: 1.1, R: 'up' }); break;
    case 'market': A.push(['seller', -0.55, -0.5, { expr: 'grin', ear: grow(lt, 0.7, 2.5, 0.6, 1.0), R: 'holdUp', L: 'wave', look: 0.3 }]);
      milo(0.95, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: -0.5 }); ex(2, 2.25, -0.5, { ear: 1.8 }); ex(5, -2.35, -0.4, { ear: 1.4 }); break;
    case 'market2': A.push(['seller', 0.25, 0, { expr: 'shock', ear: 2.7, earFlap: Math.sin(f * 0.3) * 0.55, L: 'up', R: 'up', blink: 0 }]);
      milo(-1.35, 0.35, { expr: 'laugh', R: 'point', look: 0.6 }); ex(2, 1.85, -0.6, { expr: 'laugh', ear: 1.9, R: 'wave' }); break;
    case 'rally': A.push(['poli', -0.4, -0.85, { expr: 'grin', ear: grow(lt, 0.8, 2.6, 0.65, 1.1), ground: 0.72, R: 'up', L: 'point', s: 1.05 }]);
      milo(1.25, 0.55, { expr: 'shock', L: 'mouth', look: -0.5 }); crowd(5, 1.15, 6.8, 1.6); break;
    case 'rally2': A.push(['poli', -0.4, -0.85, { expr: 'shock', ear: 3.05, earFlap: Math.sin(f * 0.2) * 0.2, ground: 0.72, L: 'up', R: 'up', blink: 0, s: 1.05 }]);
      milo(1.45, 0.6, { expr: 'laugh', R: 'point', look: -0.6 }); crowd(6, 1.2, 7.6, 1.8); break;
    case 'hats': milo(-0.4, 0.7, { expr: 'grin', R: gest(f, 'wave', 'point', 0.15), L: 'hip' }); crowd(7, -0.7, 8.6, 2.0); break;
    case 'hats2': neigh(0.5, 0.4, { expr: 'nervous', ear: grow(lt, 1.9, 2.7, 0.8, 0.8), L: 'mouth', R: 'hip', tilt: -5 });
      milo(-0.95, 0.55, { expr: 'smirk', R: 'point', L: 'hip', look: 0.6 }); break;
    case 'milo': milo(-0.35, 0.55, { expr: 'grin', s: 1.06, R: 'thumb', L: 'hip', look: 0.15 });
      neigh(1.15, -0.1, { expr: 'shock', ear: 2.5, L: 'mouth', s: 0.94 }); ex(3, -2.2, -0.7, { ear: 1.9 }); break;
    case 'tiny': milo(-0.3, 0.55, { expr: 'nervous', ear: 0.24, L: 'mouth', R: 'hang', tilt: 5, s: 1.08 });
      neigh(1.0, 0, { expr: 'laugh', ear: 2.7, R: 'point', look: -0.6, s: 0.95 }); break;
    case 'soup': neigh(0.95, -0.2, { expr: 'smirk', ear: 2.0, R: gest(f, 'point', 'hold', 0.18), look: -0.5 });
      milo(-0.75, 0.35, { expr: 'nervous', L: 'hold', R: 'hold', look: 0.4 }); ex(0, -2.15, -0.7, { expr: 'smile', ear: 1.1, R: 'wave' }); break;
    case 'soup2': milo(-0.45, 0.4, { expr: 'nervous', R: 'holdUp', L: 'hang', look: -0.5 });
      ex(0, -1.95, -0.55, { expr: 'shock', ear: 1.15, L: 'mouth', R: 'mouth', blink: 0 });
      neigh(1.15, -0.15, { expr: 'shock', ear: grow(lt, 2.0, 2.55, 0.5, 0.8), L: 'mouth' }); break;
    case 'library': neigh(0.65, 0.25, { expr: 'nervous', ear: grow(lt, 1.8, 2.6, 0.7, 0.9), R: 'point', L: 'mouth', look: -0.5 });
      milo(-0.95, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: 0.5 }); ex(4, 2.3, -0.8, { ear: 1.7 }); break;
    case 'library2': milo(-0.55, 0.55, { expr: 'smirk', R: 'point', L: 'hip', look: 0.6 });
      neigh(0.95, 0.15, { expr: 'shock', ear: 2.85, L: 'mouth', R: 'holdUp', blink: 0 }); break;
    case 'office': boss(0.75, -0.55, { expr: 'stern', ear: grow(lt, 1.6, 2.35, 0.6, 0.95), R: 'point', L: 'hip', look: -0.5 });
      milo(-0.95, 0.3, { expr: 'nervous', L: 'hold', R: 'hold', look: 0.5 }); ex(7, 2.4, -1.0, { ear: 1.6 }); break;
    case 'office2': milo(-0.5, 0.4, { expr: 'nervous', R: 'holdUp', L: 'hang', look: 0.5 });
      boss(1.05, -0.35, { expr: 'shock', ear: 2.5, L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'fired': boss(0.55, -0.2, { expr: 'angry', ear: 2.75, earFlap: Math.sin(f * 0.35) * 0.3, R: 'point', L: 'hip', look: -0.6, s: 1.06 });
      milo(-1.05, 0.45, { expr: 'shock', L: 'mouth', R: 'hang', blink: 0, yOff: -smooth(clamp((lt - 0.9) / 0.7)) * 0.12 }); break;
    case 'broke': milo(-0.3, 0.65, { expr: 'bored', ear: 0.28, L: 'hang', R: 'hang', tilt: 6, walk: (f % 60) / 60, bob: 0.01 });
      neigh(1.7, -0.4, { expr: 'smile', ear: 2.2, R: 'wave', s: 0.94 }); crowd(3, -1.7, 7.5, 1.9); break;
    case 'idea': milo(-0.4, 0.75, { expr: 'think', L: 'chin', R: 'point', look: 0.3 }); crowd(7, -0.8, 9.2, 2.1); break;
    case 'idea2': milo(-0.35, 0.55, { expr: 'grin', ear: 0.32, R: 'up', L: 'point', bob: Math.abs(Math.sin(f * 0.26)) * 0.07, blink: 0 });
      neigh(1.15, 0, { expr: 'shock', ear: 2.6, L: 'mouth', R: 'mouth' }); break;
    case 'clinic': doc(-0.85, 0.35, { expr: 'grin', R: gest(f, 'wave', 'point', 0.16), L: 'hip' });
      neigh(0.95, -0.15, { expr: 'nervous', ear: 2.55, L: 'mouth' }); ex(2, 2.35, -0.8, { ear: 2.0 }); ex(6, -2.5, -0.8, { ear: 1.8 }); break;
    case 'machine': doc(-1.15, 0.3, { expr: 'grin', R: 'point', L: 'holdUp', look: 0.5 });
      neigh(0.85, -0.1, { expr: 'nervous', ear: grow(lt, 2.55, 1.55, 0.9, 1.3), pose: 'sit', ground: 0.78, L: 'hang', R: 'hang', bob: 0 }); break;
    case 'patient': neigh(0.55, 0.3, { expr: 'nervous', ear: 2.35, L: 'mouth', R: 'point', look: -0.5 });
      doc(-1.0, 0.45, { expr: 'smile', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'result': neigh(0.45, 0.35, { expr: 'shock', ear: grow(lt, 2.35, 0.55, 0.55, 1.25), L: 'mouth', R: 'mouth', blink: 0,
        bob: Math.abs(Math.sin(f * 0.28)) * 0.06 });
      doc(-1.1, 0.4, { expr: 'grin', R: 'thumb', L: 'hip', look: 0.5 }); break;
    case 'queue': doc(-0.5, 0.9, { expr: 'grin', R: 'wave', L: 'hip' }); crowd(8, -0.5, 10.5, 2.1); break;
    case 'queue2': doc(0, 1.0, { expr: 'laugh', R: 'up', L: 'up', bob: Math.abs(Math.sin(f * 0.24)) * 0.06 }); crowd(9, -0.7, 12.5, 2.2); break;
    case 'rich': milo(-0.6, 0.75, { expr: 'grin', R: 'up', L: 'point', bob: Math.abs(Math.sin(f * 0.22)) * 0.05 });
      neigh(1.35, 0.1, { expr: 'shock', ear: 0.6, L: 'mouth', R: 'wave' }); ex(2, -2.7, -0.6, { ear: 0.8 }); ex(5, 3.1, -0.7, { ear: 0.9 }); break;
    case 'rich2': boss(0.6, 0.25, { expr: 'nervous', ear: 2.9, L: 'mouth', R: 'hang', tilt: 5, look: -0.5 });
      doc(-1.05, 0.45, { expr: 'smirk', L: 'cross', R: 'cross', look: 0.5 }); break;
    case 'rich3': doc(-0.7, 0.4, { expr: 'grin', R: 'holdUp', L: 'hip', look: 0.4 });
      boss(0.95, -0.1, { expr: 'shock', ear: grow(lt, 2.9, 0.7, 0.7, 1.3), L: 'mouth', R: 'mouth', blink: 0 }); break;
    case 'lonely': milo(-0.25, 0.7, { expr: 'bored', ear: 0.3, L: 'hang', R: 'hang', tilt: 7, s: 1.02 }); break;
    case 'lonely2': neigh(0.85, 0.1, { expr: 'smile', ear: 0.62, R: 'point', L: 'hip', look: -0.5 });
      doc(-0.85, 0.45, { expr: 'think', L: 'chin', R: 'cross', look: 0.4 }); break;
    case 'fine': doc(-0.4, 0.5, { expr: 'nervous', ear: grow(lt, 0.32, 1.15, 1.05, 0.65), L: 'mouth', R: 'hang', s: 1.07, blink: 0 });
      neigh(1.0, -0.05, { expr: 'smile', ear: 0.62, look: -0.5, s: 0.95 }); break;
    case 'wings': { const lift = smooth(clamp((lt - 0.75) / 1.7));
      doc(0, 0.25, { expr: 'shock', ear: grow(lt, 1.15, 3.15, 0.35, 1.15), earFlap: Math.sin(f * 0.42) * 0.65,
        ground: 0, L: 'up', R: 'up', blink: 0, bob: Math.sin(f * 0.42) * 0.05, s: 1.05 });
      neigh(1.75, 0.55, { expr: 'shock', ear: 0.62, L: 'mouth', R: 'mouth', blink: 0 }); break; }
    case 'fly': doc(lerp(-2.4, 2.2, smooth(k)), 0, { expr: 'laugh', ear: 3.2, earFlap: Math.sin(f * 0.38) * 0.8,
        ground: 0, L: 'up', R: 'up', bob: 0, roll: Math.sin(f * 0.08) * 0.08, s: 1.12 }); break;
    case 'laugh': doc(0, 0, { expr: 'laugh', ear: 3.2, earFlap: Math.sin(f * 0.34) * 0.75, ground: 0,
        L: 'up', R: 'wave', bob: 0, s: 1.22 }); break;
    case 'callback': { const down = smooth(clamp(k / 0.85));
      doc(-0.55, 0.85, { expr: 'laugh', ear: 3.05, earFlap: Math.sin(f * 0.3) * 0.55, ground: 0,
        L: 'up', R: 'point', bob: 0, s: 1.1 });
      neigh(0.95, 0.4, { expr: 'shock', ear: grow(lt, 0.62, 2.3, 1.35, 0.85), L: 'mouth', R: 'holdUp', blink: 0 }); break; }
    case 'cta': doc(-0.55, 0.8, { expr: 'wink', ear: 2.9, earFlap: Math.sin(f * 0.18) * 0.3, ground: 0, R: 'wave', L: 'thumb', s: 1.1 });
      neigh(0.72, 0.35, { expr: 'laugh', ear: 2.45, L: 'up', R: 'up', bob: Math.abs(Math.sin(f * 0.26)) * 0.06 }); break;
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
export const actorsAt = (f, T) => {
  const tr = transitionAt(f);
  // Selama flight antar-set, karakter asal DAN tujuan sama-sama hidup di frame
  // (tidak ada frame tanpa karakter/aksi). Set sama: satu cast saja.
  const parts = tr && tr.prev.set !== tr.next.set
    ? [[tr.prev, Math.min(f, tr.prev.b)], [tr.next, Math.max(f, tr.next.a)]]
    : [[shotAt(f), f]];
  const out = [];
  for (const [S, cf] of parts)
    castAt(S, cf).forEach(([kind, dx, dz, o], i) =>
      out.push(actor(T, f, OUTFIT_OF(kind), WHO_OF(kind), S.set, dx, dz, { seed: 3 + out.length * 7, ...o })));
  return out;
};
const HELD = { hook: ['cake', 'neigh', 'R', 'holdUp'], library2: ['cake', 'neigh', 'R', 'holdUp'],
  callback: ['cake', 'neigh', 'R', 'holdUp'], soup2: ['soup', 'milo', 'R', 'holdUp'],
  office2: ['phone', 'milo', 'R', 'holdUp'], machine: ['icepack', 'doc', 'L', 'holdUp'],
  rich3: ['money', 'doc', 'R', 'holdUp'], school: ['homework', 'student', 'R', 'holdUp'],
  market: ['apple', 'seller', 'R', 'holdUp'] };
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
