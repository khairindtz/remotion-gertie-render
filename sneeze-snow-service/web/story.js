// Video 326 sneeze-snow-service — ORISINAL. Bean-head kartu, tiap bersin salju kecil turun, Soren alergi buka Sneeze Snow Service.
// 36 komposisi, 10 sub-lokasi, camera flight kontinu, TANPA MUSIK, caption Anton 0,00dtk.
export const FPS = 30, TOTAL = 3082;
export const SETPOS = { street: [0, 0], school: [-30, -8], market: [-21, -23], rally: [2, -31],
  home: [24, -22], office: [31, -6], clinic: [29, 13], clinicout: [13, 29], mansion: [-9, 31], sky: [-27, 15] };
export const SETX = Object.fromEntries(Object.entries(SETPOS).map(([k, v]) => [k, v[0]]));
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
export const WORDS = [["neighbor",0.0,0.38],["neighbor",0.38,0.69],["neighbor",0.69,0.84],["neighbor",0.84,1.38],["neighbor",1.38,1.69],["neighbor",1.69,1.99],["neighbor",1.99,2.45],["hero",2.54,2.69],["hero",2.69,2.85],["hero",2.85,3.15],["hero",3.15,3.54],["hero",3.54,4.0],["hero",4.0,4.38],["hero",4.38,4.53],["hero",4.53,4.99],["hero",4.99,5.3],["hero",5.68,5.84],["hero",5.84,6.39],["hero",6.39,6.54],["hero",6.54,7.25],["hero",7.25,7.41],["hero",7.41,7.8],["hero",7.8,7.96],["hero",7.96,8.43],["hero",8.51,8.93],["hero",8.93,9.22],["hero",9.22,9.46],["hero",9.46,9.7],["hero",9.7,9.99],["hero",9.99,10.17],["hero",10.17,10.53],["hero",10.53,10.94],["student",11.35,11.81],["student",11.81,11.94],["student",11.94,12.41],["student",12.41,12.67],["student",12.67,13.13],["student",13.13,13.26],["student",13.26,13.79],["hero",13.89,14.03],["hero",14.03,14.46],["hero",14.46,14.96],["hero",14.96,15.25],["hero",15.25,15.54],["hero",15.54,16.04],["hero",16.04,16.18],["hero",16.18,16.68],["hero",16.68,16.97],["seller",17.03,17.34],["seller",17.34,17.76],["seller",17.76,18.13],["seller",18.13,18.5],["seller",18.5,18.86],["seller",18.86,19.41],["politician",19.27,19.42],["politician",19.42,19.96],["politician",19.96,20.27],["politician",20.27,20.57],["politician",20.57,20.73],["politician",20.73,21.19],["politician",21.19,21.73],["hero",21.81,22.09],["hero",22.09,22.3],["hero",22.3,22.73],["hero",22.73,23.15],["hero",23.15,23.36],["hero",23.36,23.5],["hero",23.5,23.64],["hero",23.64,23.86],["hero",23.86,24.07],["neighbor",24.95,25.3],["neighbor",25.3,25.44],["neighbor",25.44,26.01],["neighbor",26.01,26.15],["neighbor",26.15,26.64],["neighbor",26.64,27.06],["neighbor",27.06,27.28],["neighbor",27.28,27.7],["hero",27.78,28.12],["hero",28.12,28.38],["hero",28.38,28.71],["hero",28.71,29.22],["hero",29.22,29.65],["hero",29.65,29.82],["hero",29.82,30.33],["hero",30.33,30.58],["hero",30.58,30.84],["hero",30.92,31.2],["hero",31.2,31.34],["hero",31.34,31.91],["hero",31.91,32.33],["hero",32.33,32.68],["hero",32.68,32.9],["hero",32.9,33.25],["hero",33.25,33.39],["hero",33.39,33.67],["neighbor",34.06,34.47],["neighbor",34.47,34.67],["neighbor",34.67,34.94],["neighbor",34.94,35.21],["neighbor",35.21,35.48],["neighbor",35.48,35.68],["neighbor",35.68,36.09],["neighbor",36.09,36.36],["hero",36.89,37.03],["hero",37.03,37.17],["hero",37.17,37.6],["hero",37.6,37.82],["hero",37.82,38.32],["hero",38.32,38.67],["hero",38.67,39.1],["hero",39.1,39.39],["hero",39.39,39.89],["hero",40.03,40.37],["hero",40.37,40.57],["hero",40.57,40.98],["hero",40.98,41.25],["hero",41.25,41.58],["hero",41.58,42.06],["hero",42.06,42.4],["hero",42.4,42.8],["boss",42.87,43.1],["boss",43.1,43.33],["boss",43.33,43.95],["boss",43.95,44.1],["boss",44.1,44.34],["boss",44.34,44.64],["boss",44.64,45.03],["boss",45.03,45.65],["hero",45.71,45.87],["hero",45.87,46.19],["hero",46.19,46.51],["hero",46.51,46.91],["hero",46.91,47.15],["hero",47.15,47.63],["hero",47.63,47.88],["hero",47.88,48.44],["hero",48.44,48.76],["student",48.84,48.98],["student",48.98,49.48],["student",49.48,49.77],["student",49.77,50.12],["student",50.12,50.41],["student",50.41,50.55],["student",50.55,50.69],["hero",51.38,51.52],["hero",51.52,51.96],["hero",51.96,52.18],["hero",52.18,52.76],["hero",52.76,53.05],["hero",53.05,53.56],["hero",53.56,53.85],["hero",53.85,54.14],["hero",54.14,54.43],["hero",54.52,54.72],["hero",54.72,55.04],["hero",55.04,55.63],["hero",55.63,55.89],["hero",55.89,56.08],["hero",56.08,56.47],["hero",56.47,56.87],["hero",56.87,57.06],["hero",57.06,57.58],["neighbor",57.66,58.05],["neighbor",58.05,58.29],["neighbor",58.29,58.52],["neighbor",58.52,58.84],["neighbor",58.84,59.31],["neighbor",59.31,59.62],["neighbor",59.62,59.94],["neighbor",59.94,60.41],["hero",60.49,61.23],["hero",61.23,61.46],["hero",61.46,61.61],["hero",61.61,61.91],["hero",61.91,62.28],["hero",62.28,62.43],["hero",62.43,62.95],["hero",63.03,63.3],["hero",63.3,63.44],["hero",63.44,63.71],["hero",63.71,64.05],["hero",64.05,64.32],["hero",64.32,64.53],["hero",64.53,65.0],["hero",65.0,65.55],["hero",65.55,66.09],["seller",66.17,66.4],["seller",66.4,66.71],["seller",66.71,66.87],["seller",66.87,67.48],["seller",67.48,67.64],["seller",67.64,68.34],["seller",68.34,68.65],["seller",68.65,68.95],["hero",69.01,69.61],["hero",69.61,69.75],["hero",69.75,70.41],["hero",70.41,70.68],["hero",70.68,70.95],["hero",70.95,71.35],["hero",71.35,71.48],["hero",71.48,71.75],["neighbor",71.85,72.17],["neighbor",72.17,72.8],["neighbor",72.8,72.96],["neighbor",72.96,73.27],["neighbor",73.27,73.51],["neighbor",73.51,73.98],["neighbor",73.98,74.3],["hero",74.39,74.63],["hero",74.63,74.81],["hero",74.81,75.23],["hero",75.23,75.59],["hero",75.59,75.77],["hero",75.77,76.13],["hero",76.13,76.38],["hero",76.38,76.74],["student",77.22,77.44],["student",77.44,77.79],["student",77.79,78.08],["student",78.08,78.36],["student",78.36,78.51],["student",78.51,79.01],["student",79.01,79.65],["hero",79.76,79.89],["hero",79.89,80.27],["hero",80.27,80.4],["hero",80.4,80.59],["hero",80.59,80.98],["hero",80.98,81.11],["hero",81.11,81.49],["hero",81.49,82.0],["hero",82.6,82.75],["hero",82.75,82.91],["hero",82.91,83.44],["hero",83.44,83.59],["hero",83.59,83.82],["hero",83.82,84.36],["hero",84.36,84.89],["hero",84.89,85.35],["hero",85.35,85.66],["hero",85.74,85.88],["hero",85.88,86.29],["hero",86.29,86.85],["hero",86.85,87.33],["hero",87.33,87.54],["hero",87.54,87.88],["hero",87.88,88.09],["hero",88.09,88.37],["hero",88.58,88.71],["hero",88.71,89.12],["hero",89.12,89.45],["hero",89.45,89.72],["hero",89.72,89.92],["hero",89.92,90.46],["hero",90.46,90.93],["hero",90.93,91.33],["neighbor",91.41,91.79],["neighbor",91.79,92.1],["neighbor",92.1,92.25],["neighbor",92.25,92.79],["neighbor",92.79,93.09],["neighbor",93.09,93.4],["neighbor",93.4,93.86],["hero",93.95,94.32],["hero",94.32,94.6],["hero",94.6,94.97],["hero",94.97,95.15],["hero",95.15,95.52],["hero",95.52,95.8],["hero",95.8,96.26],["hero",96.26,96.63],["hero",96.63,97.0],["hero",97.09,97.58],["hero",97.58,97.87],["hero",97.87,98.22],["hero",98.22,98.65],["hero",98.65,99.0],["hero",99.0,99.14],["hero",99.14,99.57],["hero",99.57,99.85],["hero",99.93,100.45],["hero",100.45,100.68],["hero",100.68,100.97],["hero",100.97,101.14],["hero",101.14,101.49],["hero",101.49,102.01],["hero",102.01,102.41]];
const talkAt = (who, f) => { const t = f / FPS;
  for (const w of WORDS) { if (w[0] !== who) continue; if (t >= w[1] && t <= w[2]) return ((t - w[1]) * 9) % 1 < 0.55 ? 1 : 0.25; if (w[1] > t) break; }
  return 0; };
const blinkAt = (f, seed) => { const per = 41 + (seed * 17) % 29, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
export const LIGHTS = {
  day:    { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.98, sun: '#fff1dc', sunI: 2.2, fog: '#cadcf0', fogNear: 0.32, fogFar: 420, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.27, shadowExt: 15, rimI: 1.15, bounceI: 0.4 },
  golden: { az: 25, el: 20, sky: '#b8a8d8', ground: '#7a5c48', hemi: 0.92, sun: '#ffb46c', sunI: 2.45, fog: '#f0c49c', fogNear: 0.32, fogFar: 400, skyTop: '#6f7fc0', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, vig: 0.3, shadowExt: 15, rimI: 1.25, bounceI: 0.45 },
  indoor: { az: 120, el: 55, sky: '#ffe6c4', ground: '#8a6a4e', hemi: 1.02, sun: '#ffe2b8', sunI: 1.95, fog: '#e8d8bc', fogNear: 0.32, fogFar: 220, skyTop: '#b08a64', skyHor: '#eedcb8', sat: 1.08, vig: 0.32, shadowExt: 11, rimI: 0.95, bounceI: 0.55 },
  clinic: { az: 120, el: 55, sky: '#e8f4ff', ground: '#9ab8c8', hemi: 1.0, sun: '#ffffff', sunI: 1.8, fog: '#dceef8', fogNear: 0.32, fogFar: 220, skyTop: '#7ab8d8', skyHor: '#e8f4fa', sat: 1.08, vig: 0.26, shadowExt: 11, rimI: 1.0, bounceI: 0.5 },
  night:  { az: 200, el: 38, sky: '#93a4d8', ground: '#5c5474', hemi: 1.45, sun: '#c8d8ff', sunI: 2.25, fog: '#5a628e', fogNear: 0.32, fogFar: 300, skyTop: '#333f74', skyHor: '#7d79b2', sat: 1.14, vig: 0.3, shadowExt: 14, rimI: 1.3, rim: '#ff9ad5', bounceI: 0.35, bounce: '#ff8a5c' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
// REPAIR 326 (luma jump 66,2): cahaya TIDAK snap di batas shot. Blend penuh
// (warna+angka+arah matahari) selama 72 frame mengelilingi batas, jadi
// exposure/sky/fog berubah gradual seperti senja/fajar, bukan lompat.
const hexRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const mixHex = (a, b, t) => '#' + hexRgb(a).map((v, i) => Math.round(lerp(v, hexRgb(b)[i], t)).toString(16).padStart(2, '0')).join('');
const LIGHT_DEFAULTS = { sunDisc: '#000000', sunSize: 0, rim: '#cfe4ff', bounce: '#ffd9b0', gain: '#ffffff', lift: '#000000' };
export const lightAt=(f)=>{ // v9 blend antar titik-tengah shot, lintas flight/cut terang
  const mix=(A0,B0,t)=>{const A={...LIGHT_DEFAULTS,...A0},B={...LIGHT_DEFAULTS,...B0},o={};
    for(const k of Object.keys(B))o[k]=typeof B[k]==='number'?lerp(A[k],B[k],t):mixHex(A[k],B[k],t);return o;};
  let i=SHOTS.findIndex(sh=>f>=sh.a&&f<=sh.b);if(i<0)i=SHOTS.length-1;
  const mid=j=>(SHOTS[j].a+SHOTS[j].b)/2;
  if(f<mid(i)&&i>0)return mix(LIGHTS[SHOTS[i-1].light],LIGHTS[SHOTS[i].light],smooth(clamp((f-mid(i-1))/Math.max(1,mid(i)-mid(i-1)))));
  if(f>=mid(i)&&i<SHOTS.length-1)return mix(LIGHTS[SHOTS[i].light],LIGHTS[SHOTS[i+1].light],smooth(clamp((f-mid(i))/Math.max(1,mid(i+1)-mid(i)))));
  return {...LIGHT_DEFAULTS,...LIGHTS[SHOTS[i].light]};};
const SH = (id, a, b, set, light, focus, cam, extra = {}) => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS) - 1, set, light, focus, cam, ...extra });
export const SHOTS = [
  SH('hook',0.00,2.54,'street','day',[0, 1.3, 0.8],{r:[4.35, 3.95],ang:[-15, 7],h:[1.65, 1.5],fov:[42, 41]},{dof:8}),
  SH('hook2',2.54,5.68,'street','day',[0, 1.35, 0.7],{r:[5.2, 4.5],ang:[16, -8],h:[1.9, 1.6],fov:[44, 42]},{dof:6}),
  SH('twist',5.68,8.51,'street','day',[0.35, 1.45, 0.5],{r:[4.4, 3.4],ang:[-20, 10],h:[1.5, 1.75],fov:[45, 38]},{dof:9}),
  SH('because',8.51,11.35,'street','golden',[0, 1.4, 0.4],{r:[7.4, 6.4],ang:[22, -12],h:[2.5, 1.9],fov:[46, 44]},{dof:4}),
  SH('school',11.35,13.89,'school','indoor',[0, 1.3, 0],{r:[5.6, 4.7],ang:[-18, 8],h:[1.9, 1.65],fov:[44, 42]},{dof:6}),
  SH('school2',13.89,17.03,'school','indoor',[0.2, 1.25, 0],{r:[8.2, 7.0],ang:[24, -14],h:[2.6, 2.0],fov:[47, 45]},{dof:4}),
  SH('market',17.03,19.27,'market','day',[0, 1.35, -0.3],{r:[6.2, 5.2],ang:[-22, 10],h:[2.0, 1.7],fov:[45, 43]},{dof:5}),
  SH('rally',19.27,21.81,'rally','day',[0, 1.55, -0.6],{r:[7.8, 6.6],ang:[-16, 12],h:[2.4, 1.95],fov:[46, 44]},{dof:4}),
  SH('rally2',21.81,24.95,'rally','day',[0, 1.7, -0.5],{r:[9.2, 7.8],ang:[20, -10],h:[3.2, 2.5],fov:[47, 45]},{dof:3}),
  SH('hats2',24.95,27.78,'street','day',[0.45, 1.45, 0.4],{r:[4.2, 3.5],ang:[14, -8],h:[1.75, 1.6],fov:[42, 39]},{dof:9}),
  SH('milo',27.78,30.92,'street','golden',[-0.2, 1.35, 0.5],{r:[4.8, 4.0],ang:[-14, 9],h:[1.6, 1.8],fov:[43, 41]},{dof:7}),
  SH('soup',30.92,34.06,'home','indoor',[0, 1.3, 0],{r:[5.8, 4.9],ang:[-18, 8],h:[1.95, 1.7],fov:[44, 42]},{dof:6}),
  SH('soup2',34.06,36.89,'home','indoor',[-0.3, 1.35, 0.2],{r:[4.4, 3.7],ang:[16, -7],h:[1.7, 1.6],fov:[43, 40]},{dof:8}),
  SH('idea',36.89,40.03,'clinicout','day',[0, 1.45, 0.3],{r:[9.0, 7.6],ang:[-24, 12],h:[3.4, 2.4],fov:[47, 45]},{dof:3}),
  SH('clinic',40.03,42.87,'clinic','clinic',[0, 1.45, -0.5],{r:[7.8, 6.6],ang:[-20, 10],h:[2.5, 1.95],fov:[46, 44]},{dof:4}),
  SH('patient',42.87,45.71,'clinic','clinic',[0.5, 1.4, 0],{r:[4.7, 4.0],ang:[-15, 8],h:[1.75, 1.6],fov:[43, 41]},{dof:7}),
  SH('machine',45.71,48.84,'clinic','clinic',[0.15, 1.35, -0.4],{r:[6.0, 5.0],ang:[20, -10],h:[2.1, 1.75],fov:[45, 43]},{dof:6}),
  SH('result',48.84,51.38,'clinic','clinic',[0.4, 1.45, 0],{r:[4.3, 3.6],ang:[14, -7],h:[1.7, 1.85],fov:[43, 39]},{dof:9}),
  SH('queue',51.38,54.52,'clinicout','day',[0, 1.4, 0.2],{r:[9.8, 8.6],ang:[-26, 12],h:[3.6, 2.6],fov:[47, 45]},{dof:3}),
  SH('queue2',54.52,57.66,'clinicout','golden',[0, 1.5, 0],{r:[11.5, 10.0],ang:[22, -14],h:[4.8, 3.4],fov:[48, 46]},{dof:2}),
  SH('rich',57.66,60.49,'mansion','golden',[0, 1.6, -0.6],{r:[10.5, 9.0],ang:[-22, 10],h:[3.4, 2.5],fov:[47, 45]},{dof:3}),
  SH('rich2',60.49,63.03,'clinic','clinic',[0.5, 1.4, 0],{r:[4.8, 4.1],ang:[15, -7],h:[1.75, 1.6],fov:[43, 41]},{dof:7}),
  SH('lonely',63.03,66.17,'mansion','night',[0, 1.35, 0.4],{r:[8.6, 7.4],ang:[20, -12],h:[2.8, 2.1],fov:[46, 44]},{dof:4}),
  SH('market2',66.17,69.01,'market','night',[0.3, 1.4, 0],{r:[4.6, 3.8],ang:[18, -6],h:[1.7, 1.85],fov:[43, 40]},{dof:8}),
  SH('hats',69.01,71.85,'sky','night',[0, 1.4, 0.3],{r:[9.6, 8.4],ang:[-26, 14],h:[3.0, 2.3],fov:[47, 45]},{dof:3}),
  SH('broke',71.85,74.39,'street','night',[0, 1.25, 0.6],{r:[7.6, 6.5],ang:[24, -12],h:[2.7, 2.0],fov:[46, 44]},{dof:4}),
  SH('library',74.39,77.22,'office','indoor',[0, 1.4, 0.2],{r:[6.6, 5.6],ang:[-20, 10],h:[2.2, 1.8],fov:[45, 43]},{dof:5}),
  SH('school3',77.22,79.76,'school','indoor',[0.1, 1.4, 0.5],{r:[5.0, 4.2],ang:[18, -9],h:[1.8, 1.65],fov:[43, 41]},{dof:7}),
  SH('tiny',79.76,82.60,'street','golden',[-0.2, 1.5, 0.5],{r:[3.3, 2.75],ang:[12, -5],h:[1.7, 1.62],fov:[44, 37]},{dof:10}),
  SH('idea2',82.60,85.74,'street','golden',[-0.2, 1.45, 0.5],{r:[4.6, 3.9],ang:[16, -8],h:[1.75, 1.95],fov:[43, 40]},{dof:8}),
  SH('wings',85.74,88.58,'clinic','clinic',[0, 2.0, 0],{r:[6.8, 8.6],ang:[-18, 10],h:[2.2, 4.0],fov:[44, 47]},{dof:5}),
  SH('fly',88.58,91.41,'street','golden',[0, 1.4, 0.5],{r:[7.2, 5.8],ang:[-24, 16],h:[3.0, 2.2],fov:[46, 48]},{dof:3}),
  SH('callback',91.41,93.95,'street','golden',[0, 1.8, 0.6],{r:[6.2, 4.6],ang:[-14, 8],h:[3.4, 2.2],fov:[45, 42]},{dof:6}),
  SH('laugh',93.95,97.09,'street','golden',[0, 1.45, 0.6],{r:[5.6, 4.6],ang:[18, -10],h:[2.2, 1.8],fov:[45, 42]},{dof:5}),
  SH('callback2',97.09,99.93,'street','day',[0, 1.4, 0.6],{r:[5.2, 4.4],ang:[-16, 9],h:[2.0, 1.7],fov:[44, 42]},{dof:6}),
  SH('cta',99.93,102.72,'street','day',[0, 1.45, 0.7],{r:[4.4, 3.7],ang:[12, -9],h:[1.9, 1.65],fov:[43, 41]},{dof:8}),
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
// REPAIR 326 koridor flight: antar-set lewat GERBANG SELATAN terbuka tiap set
// (naik di atas atap/dinding 6,4-9,8 di z+7,2, cruise tinggi menyorot kota,
// turun masuk gerbang selatan set tujuan). Tidak menembus dinding/atap,
// tidak menyapu backdrop tetangga, jendela 54 frame lebih gentler dari 36.
// Satu set: lengkung kecil saja, tidak mundur ke backdrop tetangga.
const catmull = (pts, t) => {
  const P = [pts[0], ...pts, pts[pts.length - 1]], seg = [];
  let total = 0;
  for (let i = 0; i < P.length - 3; i++) {
    const l = Math.hypot(P[i + 2][0] - P[i + 1][0], P[i + 2][1] - P[i + 1][1], P[i + 2][2] - P[i + 1][2]);
    seg.push(l); total += l;
  }
  let d = t * total, i = 0;
  while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
  const u = seg[i] ? clamp(d / seg[i]) : 0;
  return [0, 1, 2].map((j) => { const p0 = P[i][j], p1 = P[i + 1][j], p2 = P[i + 2][j], p3 = P[i + 3][j];
    return 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u
      + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u); });
};
export const camAt = (f) => {
  for (let i = 0; i < SHOTS.length - 1; i++) {
    const A = SHOTS[i], B = SHOTS[i + 1], b = A.b;
    const pEnd = camRaw(A, b), cStart = camRaw(B, Math.min(B.b, B.a + 26));
    const dist = Math.hypot(cStart.pos[0] - pEnd.pos[0], cStart.pos[2] - pEnd.pos[2]);
    if (dist < 0.01) continue;
    const inter = dist >= 8;
    const T0 = inter ? b - 24 : b - 10, T1 = inter ? b + 50 : b + 26;
    if (f < T0 || f > T1) continue;
    const p = camRaw(A, Math.max(A.a, T0)), c = camRaw(B, Math.min(B.b, T1));
    const t = smooth((f - T0) / (T1 - T0)), u = 1 - t;
    let pos;
    if (inter) {
      const o = SETPOS[A.set], d = SETPOS[B.set];
      const gateOut = [p.pos[0], 8.6, o[1] + 7.6], exitHi = [p.pos[0], 9.2, o[1] + 11.0];
      const entryHi = [c.pos[0], 9.2, d[1] + 11.0], gateIn = [c.pos[0], 8.6, d[1] + 7.6];
      const cmx = (gateOut[0] + gateIn[0]) / 2, cmz = (gateOut[2] + gateIn[2]) / 2 + 3;
      const cr = Math.max(12, Math.hypot(cmx, cmz)), cs = 1 + 12 / cr; // v9.4 cruise radial keluar, hindari gedung set antara
      const cruise = [cmx * cs, 10.0, cmz * cs];
      pos = catmull([p.pos, gateOut, exitHi, cruise, entryHi, gateIn, c.pos], t);
      // v9.1 profil Y halus (catmull menumpuk turun di akhir = dip luma 25,5/51,5/86)
      pos[1] = Math.max(1.35, lerp(p.pos[1], c.pos[1], t) + Math.pow(Math.sin(t * Math.PI), 0.6) * 9.0); // v9.3 di atas atap, dinding set antara tidak mengisi frame
    } else {
      const ctrl = [(p.pos[0] + c.pos[0]) / 2, Math.max(p.pos[1], c.pos[1]) + 1.2 + dist * 0.3,
                    Math.max(p.pos[2], c.pos[2]) + 1.2];
      pos = [0, 1, 2].map((j) => u * u * p.pos[j] + 2 * u * t * ctrl[j] + t * t * c.pos[j]);
    }
    // Pandangan flight diangkat ke horizon kota tujuan (bukan menunduk ke
    // tanah/atap): frame berisi langit+bangunan+karakter tujuan, luma stabil,
    // tidak ada frame kosong dinding/tanah.
    let look;
    if (inter) { // v9 look selalu ke karakter tujuan, bukan atap/horizon kosong
      look = lerp3(p.look, c.look, smooth(t)); look[1] += Math.sin(t * Math.PI) * 2.6;
    } else {
      const midLook = [c.look[0], 2.4, c.look[2]];
      look = [0, 1, 2].map((j) => u * u * p.look[j] + 2 * u * t * midLook[j] + t * t * c.look[j]);
      look[1] += Math.sin(t * Math.PI) * 1.5;
    }
    return { pos, look, fov: lerp(p.fov, c.fov, t) + Math.sin(t * Math.PI) * (inter ? 4 : 5),
      roll: lerp(p.roll, c.roll, t) + Math.sin(t * Math.PI) * 1.6,
      shadowAt: lerp3(p.shadowAt, c.shadowAt, t), whip: Math.sin(t * Math.PI) };
  }
  return camRaw(shotAt(f), f);
};
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f), F = focusOf(S);
  return { focus: Math.hypot(C.pos[0] - F[0], C.pos[1] - F[1], C.pos[2] - F[2]), cinf: C.whip ? 0 : (S.dof ?? 5), near: 0.32 }; };
export const worldAt = (f) => { const S = shotAt(f);
  return { shot: S.id, set: S.set, t: f / FPS, lt: (f - S.a) / FPS, k: clamp((f - S.a) / Math.max(1, S.b - S.a)) }; };
const MILO = { hat: 'beanie', hatCol: '#d92b2b', outfit: 'hoodie', top: '#159a8c', pants: '#2b3a5c', glasses: 'round', shoes: '#5a3a22' };
const MILO_DOC = { hat: 'beanie', hatCol: '#d92b2b', outfit: 'suit', top: '#0c5a6e', shirt: '#eef6ff', tie: '#d92b2b', glasses: 'round', shoes: '#5a3a22' };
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
export const actorsAt=(f,T)=>{const S=shotAt(f); // v9 kedua cast saat flight antar-set
  const one=(Sh,off)=>castAt(Sh,f).map(([kind,dx,dz,o],i)=>actor(T,f,OUTFIT_OF(kind),WHO_OF(kind),Sh.set,dx,dz,{seed:3+(i+off)*7,...o}));
  for(let i=0;i<SHOTS.length-1;i++){const A=SHOTS[i],B=SHOTS[i+1];
    if(A.set!==B.set&&f>=A.b-24&&f<=A.b+50)return[...one(A,0),...one(B,20)];}
  return one(S,0);};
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
