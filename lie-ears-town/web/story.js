// Video 252 lie-ears-town — ORISINAL. Bean-head kartu, telinga membesar tiap bohong.
// 41 komposisi, 10 sub-lokasi, camera flight kontinu, TANPA MUSIK, caption Anton 0,00dtk.
export const FPS = 30, TOTAL = 2950;
export const SETX = { street: 0, school: 60, market: 120, rally: 180, home: 240, office: 300,
  clinic: 360, clinicout: 420, mansion: 480, sky: 540 };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
export const WORDS = [["neighbor",0.0,0.12],["neighbor",0.12,0.5],["neighbor",0.5,0.69],["neighbor",0.69,0.88],["neighbor",0.88,1.13],["hero",1.48,1.64],["hero",1.64,1.79],["hero",1.79,2.1],["hero",2.1,2.48],["hero",2.48,2.72],["hero",2.72,3.1],["hero",3.1,3.41],["hero",3.41,3.72],["hero",3.8,4.01],["hero",4.01,4.3],["hero",4.3,4.51],["hero",4.51,4.72],["hero",4.72,5.01],["hero",5.01,5.22],["hero",5.22,5.79],["hero",5.79,6.08],["hero",6.13,6.49],["hero",6.49,6.7],["hero",6.7,6.91],["hero",6.91,7.22],["hero",7.22,7.53],["hero",7.53,7.74],["hero",7.74,8.1],["student",8.17,8.51],["student",8.51,8.61],["student",8.61,9.0],["student",9.0,9.1],["student",9.1,9.45],["student",9.45,9.94],["student",9.94,10.13],["hero",10.21,10.41],["hero",10.41,10.68],["hero",10.68,10.95],["hero",10.95,11.08],["hero",11.08,11.35],["hero",11.35,11.62],["hero",11.62,12.09],["hero",12.09,12.35],["hero",12.35,12.69],["hero",12.69,13.02],["seller",13.1,13.37],["seller",13.37,13.7],["seller",13.7,13.83],["seller",13.83,14.03],["seller",14.03,14.36],["seller",14.36,14.83],["seller",14.83,14.96],["seller",14.96,15.36],["hero",15.42,15.59],["hero",15.59,15.8],["hero",15.8,16.19],["hero",16.19,16.52],["hero",16.52,16.63],["hero",16.63,16.9],["hero",16.9,17.23],["hero",17.23,17.67],["politician",17.74,17.86],["politician",17.86,18.26],["politician",18.26,18.5],["politician",18.5,18.67],["politician",18.67,18.96],["politician",18.96,19.13],["politician",19.13,19.6],["politician",19.6,20.0],["hero",20.07,20.23],["hero",20.23,20.44],["hero",20.44,20.71],["hero",20.71,21.14],["hero",21.14,21.51],["hero",21.51,21.67],["hero",21.67,22.1],["hero",22.1,22.31],["hero",22.39,22.52],["hero",22.52,22.73],["hero",22.73,23.33],["hero",23.33,23.46],["hero",23.46,23.73],["hero",23.73,24.07],["hero",24.07,24.4],["hero",24.4,24.67],["hero",24.67,24.94],["neighbor",25.0,25.28],["neighbor",25.28,25.57],["neighbor",25.57,25.78],["neighbor",25.78,26.06],["neighbor",26.06,26.2],["neighbor",26.2,26.48],["neighbor",26.48,26.98],["hero",27.04,27.28],["hero",27.28,27.61],["hero",27.61,27.85],["hero",27.85,28.02],["hero",28.02,28.34],["hero",28.34,28.75],["hero",28.75,29.07],["hero",29.07,29.32],["hero",29.32,29.56],["hero",29.64,29.77],["hero",29.77,30.04],["hero",30.04,30.44],["hero",30.44,30.71],["hero",30.71,31.64],["hero",31.64,31.91],["neighbor",31.97,32.21],["neighbor",32.21,32.45],["neighbor",32.45,32.87],["neighbor",32.87,33.05],["neighbor",33.05,33.29],["neighbor",33.29,33.41],["neighbor",33.41,33.95],["hero",34.01,34.15],["hero",34.15,34.55],["hero",34.55,34.83],["hero",34.83,35.17],["hero",35.17,35.51],["hero",35.51,35.98],["neighbor",36.05,36.32],["neighbor",36.32,36.53],["neighbor",36.53,36.73],["neighbor",36.73,36.94],["neighbor",36.94,37.07],["neighbor",37.07,37.62],["neighbor",37.62,37.75],["neighbor",37.75,37.96],["neighbor",37.96,38.44],["hero",38.65,38.78],["hero",38.78,38.98],["hero",38.98,39.18],["hero",39.18,39.58],["hero",39.58,39.84],["hero",39.84,40.24],["hero",40.24,40.44],["hero",40.44,40.9],["boss",40.98,41.25],["boss",41.25,41.87],["boss",41.87,42.14],["boss",42.14,42.49],["boss",42.49,42.83],["boss",42.83,43.24],["hero",43.3,43.47],["hero",43.47,43.58],["hero",43.58,43.85],["hero",43.85,44.13],["hero",44.13,44.46],["hero",44.46,44.96],["hero",44.96,45.18],["hero",45.18,45.56],["boss",45.63,46.06],["boss",46.06,46.43],["boss",46.43,46.94],["boss",46.94,47.08],["boss",47.08,47.3],["boss",47.3,47.88],["hero",47.95,48.13],["hero",48.13,48.49],["hero",48.49,48.67],["hero",48.67,48.94],["hero",48.94,49.12],["hero",49.12,49.57],["hero",49.57,49.84],["hero",49.84,50.02],["hero",50.02,50.47],["hero",50.55,50.81],["hero",50.81,50.94],["hero",50.94,51.34],["hero",51.34,51.47],["hero",51.47,51.6],["hero",51.6,51.99],["hero",51.99,52.26],["hero",52.26,52.39],["hero",52.39,52.72],["hero",52.72,52.98],["hero",53.44,53.75],["hero",53.75,54.06],["hero",54.06,54.41],["hero",54.41,54.62],["hero",54.62,54.83],["hero",54.83,55.13],["hero",55.13,55.49],["hero",55.49,55.7],["hero",55.76,55.88],["hero",55.88,55.99],["hero",55.99,56.34],["hero",56.34,56.51],["hero",56.51,56.91],["hero",56.91,57.2],["hero",57.2,57.66],["hero",57.66,58.01],["hero",58.09,58.28],["hero",58.28,58.77],["hero",58.77,59.14],["hero",59.14,59.33],["hero",59.33,59.76],["hero",59.76,59.95],["hero",59.95,60.07],["hero",60.07,60.44],["hero",60.44,60.63],["neighbor",60.69,60.96],["neighbor",60.96,61.36],["neighbor",61.36,61.63],["neighbor",61.63,61.97],["neighbor",61.97,62.1],["neighbor",62.1,62.37],["neighbor",62.37,62.51],["neighbor",62.51,62.77],["neighbor",62.77,63.25],["hero",63.3,63.47],["hero",63.47,63.85],["hero",63.85,64.13],["hero",64.13,64.29],["hero",64.29,64.51],["hero",64.51,64.73],["hero",64.73,65.23],["hero",65.23,65.56],["hero",65.62,65.74],["hero",65.74,66.11],["hero",66.11,66.3],["hero",66.3,66.55],["hero",66.55,66.98],["hero",66.98,67.35],["hero",67.35,67.53],["hero",67.53,67.84],["hero",67.84,68.15],["hero",68.23,68.36],["hero",68.36,68.73],["hero",68.73,68.86],["hero",68.86,69.29],["hero",69.29,69.67],["hero",69.67,69.86],["hero",69.86,70.23],["hero",70.23,70.48],["hero",70.55,70.7],["hero",70.7,71.15],["hero",71.15,71.3],["hero",71.3,71.53],["hero",71.53,71.91],["hero",71.91,72.06],["hero",72.06,72.28],["hero",72.28,72.51],["hero",72.51,72.73],["hero",72.73,73.11],["hero",73.11,73.64],["boss",73.72,73.97],["boss",73.97,74.36],["boss",74.36,74.55],["boss",74.55,74.74],["boss",74.74,75.12],["boss",75.12,75.38],["boss",75.38,75.69],["hero",75.76,75.89],["hero",75.89,76.09],["hero",76.09,76.35],["hero",76.35,76.61],["hero",76.61,77.0],["hero",77.0,77.46],["hero",77.46,77.92],["hero",77.92,78.18],["hero",78.18,78.31],["hero",78.37,78.56],["hero",78.56,78.68],["hero",78.68,78.99],["hero",78.99,79.11],["hero",79.11,79.36],["hero",79.36,79.8],["hero",79.8,80.05],["hero",80.05,80.6],["hero",80.6,80.91],["neighbor",80.97,81.2],["neighbor",81.2,81.36],["neighbor",81.36,81.59],["neighbor",81.59,82.16],["neighbor",82.16,82.33],["neighbor",82.33,82.49],["neighbor",82.49,82.95],["neighbor",82.95,83.23],["hero",83.3,83.67],["hero",83.67,84.15],["hero",85.07,85.22],["hero",85.22,85.58],["hero",85.58,85.79],["hero",85.79,86.08],["hero",86.08,86.3],["hero",86.3,86.44],["hero",86.44,86.73],["hero",86.73,87.17],["hero",87.17,87.53],["hero",87.53,87.89],["hero",87.95,88.22],["hero",88.22,88.62],["hero",88.62,88.75],["hero",88.75,89.22],["hero",89.22,89.42],["hero",89.42,89.69],["hero",89.69,89.95],["hero",89.95,90.15],["hero",90.15,90.49],["hero",90.49,90.75],["hero",90.84,91.03],["hero",91.03,91.15],["hero",91.15,91.46],["hero",91.46,91.59],["hero",91.59,92.02],["hero",92.02,92.39],["hero",92.39,92.64],["hero",92.64,92.89],["hero",92.89,93.26],["hero",93.44,93.93],["hero",93.93,94.08],["hero",94.08,94.22],["hero",94.22,94.5],["hero",94.5,94.85],["hero",94.85,95.06],["hero",95.06,95.42],["hero",95.42,95.7],["hero",95.7,95.98],["hero",96.05,96.59],["hero",96.59,96.83],["hero",96.83,97.13],["hero",97.13,97.61],["hero",97.61,97.73],["hero",97.73,98.03]];
const talkAt = (who, f) => { const t = f / FPS;
  for (const w of WORDS) { if (w[0] !== who) continue; if (t >= w[1] && t <= w[2]) return ((t - w[1]) * 9) % 1 < 0.55 ? 1 : 0.25; if (w[1] > t) break; }
  return 0; };
const blinkAt = (f, seed) => { const per = 41 + (seed * 17) % 29, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
export const LIGHTS = {
  day:    { az: 135, el: 48, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.86, sun: '#fff1dc', sunI: 1.95, fog: '#cadcf0', fogNear: 55, fogFar: 420, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1, vig: 0.27, shadowExt: 15, rimI: 1.15, bounceI: 0.4 },
  golden: { az: 25, el: 20, sky: '#b8a8d8', ground: '#7a5c48', hemi: 0.92, sun: '#ffb46c', sunI: 2.45, fog: '#f0c49c', fogNear: 50, fogFar: 400, skyTop: '#6f7fc0', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, vig: 0.3, shadowExt: 15, rimI: 1.25, bounceI: 0.45 },
  indoor: { az: 120, el: 55, sky: '#ffe6c4', ground: '#8a6a4e', hemi: 1.02, sun: '#ffe2b8', sunI: 1.95, fog: '#e8d8bc', fogNear: 30, fogFar: 220, skyTop: '#8a6a4e', skyHor: '#e8d0a8', sat: 1.08, vig: 0.32, shadowExt: 11, rimI: 0.95, bounceI: 0.55 },
  clinic: { az: 120, el: 55, sky: '#e8f4ff', ground: '#9ab8c8', hemi: 0.94, sun: '#ffffff', sunI: 1.7, fog: '#dceef8', fogNear: 30, fogFar: 220, skyTop: '#7ab8d8', skyHor: '#e8f4fa', sat: 1.08, vig: 0.26, shadowExt: 11, rimI: 1.0, bounceI: 0.5 },
  night:  { az: 200, el: 38, sky: '#5a6aa8', ground: '#3c3450', hemi: 1.08, sun: '#b8c8ff', sunI: 1.85, fog: '#3a4470', fogNear: 35, fogFar: 300, skyTop: '#1c2450', skyHor: '#5a5a94', sat: 1.14, vig: 0.3, shadowExt: 14, rimI: 1.3, rim: '#ff9ad5', bounceI: 0.35, bounce: '#ff8a5c' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const SH = (id, a, b, set, light, focus, cam, extra = {}) => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS) - 1, set, light, focus, cam, ...extra });
export const SHOTS = [
  SH('hook',0.00,1.48,'street','day',[0,1.3,0.8],{r:[4.35,3.95],ang:[-15,7],h:[1.65,1.5],fov:[42,41]},{dof:8}),
  SH('hook2',1.48,3.80,'street','day',[0,1.35,0.7],{r:[5.2,4.5],ang:[16,-8],h:[1.9,1.6],fov:[44,42]},{dof:6}),
  SH('twist',3.80,6.13,'street','day',[0.35,1.45,0.5],{r:[4.4,3.4],ang:[-20,10],h:[1.5,1.75],fov:[45,38]},{dof:9}),
  SH('because',6.13,8.17,'street','golden',[0,1.4,0.4],{r:[7.4,6.4],ang:[22,-12],h:[2.5,1.9],fov:[46,44]},{dof:4}),
  SH('school',8.17,10.21,'school','indoor',[0,1.3,0],{r:[5.6,4.7],ang:[-18,8],h:[1.9,1.65],fov:[44,42]},{dof:6}),
  SH('school2',10.21,13.10,'school','indoor',[0.2,1.25,0],{r:[8.2,7.0],ang:[24,-14],h:[2.6,2.0],fov:[47,45]},{dof:4}),
  SH('market',13.10,15.42,'market','day',[0,1.35,-0.3],{r:[6.2,5.2],ang:[-22,10],h:[2.0,1.7],fov:[45,43]},{dof:5}),
  SH('market2',15.42,17.74,'market','day',[0.3,1.4,0],{r:[4.6,3.8],ang:[18,-6],h:[1.7,1.85],fov:[43,40]},{dof:8}),
  SH('rally',17.74,20.07,'rally','day',[0,1.55,-0.6],{r:[7.8,6.6],ang:[-16,12],h:[2.4,1.95],fov:[46,44]},{dof:4}),
  SH('rally2',20.07,22.39,'rally','day',[0,1.7,-0.5],{r:[9.2,7.8],ang:[20,-10],h:[3.2,2.5],fov:[47,45]},{dof:3}),
  SH('hats',22.39,25.00,'street','day',[0,1.4,0.3],{r:[9.6,8.4],ang:[-26,14],h:[3.0,2.3],fov:[47,45]},{dof:3}),
  SH('hats2',25.00,27.04,'street','day',[0.45,1.45,0.4],{r:[4.2,3.5],ang:[14,-8],h:[1.75,1.6],fov:[42,39]},{dof:9}),
  SH('milo',27.04,29.64,'street','golden',[-0.2,1.35,0.5],{r:[4.8,4.0],ang:[-14,9],h:[1.6,1.8],fov:[43,41]},{dof:7}),
  SH('tiny',29.64,31.97,'street','golden',[-0.2,1.5,0.5],{r:[3.3,2.75],ang:[12,-5],h:[1.7,1.62],fov:[44,37]},{dof:10}),
  SH('soup',31.97,34.01,'home','indoor',[0,1.3,0],{r:[5.8,4.9],ang:[-18,8],h:[1.95,1.7],fov:[44,42]},{dof:6}),
  SH('soup2',34.01,36.05,'home','indoor',[-0.3,1.35,0.2],{r:[4.4,3.7],ang:[16,-7],h:[1.7,1.6],fov:[43,40]},{dof:8}),
  SH('library',36.05,38.65,'street','day',[0,1.4,0.2],{r:[6.6,5.6],ang:[-20,10],h:[2.2,1.8],fov:[45,43]},{dof:5}),
  SH('library2',38.65,40.98,'street','day',[0.1,1.4,0.5],{r:[5.0,4.2],ang:[18,-9],h:[1.8,1.65],fov:[43,41]},{dof:7}),
  SH('office',40.98,43.30,'office','indoor',[0,1.35,-0.3],{r:[6.4,5.4],ang:[-18,9],h:[2.1,1.75],fov:[45,43]},{dof:5}),
  SH('office2',43.30,45.63,'office','indoor',[-0.35,1.4,0],{r:[4.5,3.8],ang:[15,-6],h:[1.7,1.85],fov:[43,40]},{dof:8}),
  SH('fired',45.63,47.95,'office','indoor',[0.45,1.5,-0.2],{r:[4.8,3.6],ang:[-14,6],h:[1.6,1.9],fov:[45,38],roll:[0,-3]},{dof:9}),
  SH('broke',47.95,50.55,'street','golden',[0,1.25,0.6],{r:[7.6,6.5],ang:[24,-12],h:[2.7,2.0],fov:[46,44]},{dof:4}),
  SH('idea',50.55,53.44,'street','day',[0,1.45,0.3],{r:[9.0,7.6],ang:[-24,12],h:[3.4,2.4],fov:[47,45]},{dof:3}),
  SH('idea2',53.44,55.76,'street','day',[-0.2,1.45,0.5],{r:[4.6,3.9],ang:[16,-8],h:[1.75,1.95],fov:[43,40]},{dof:8}),
  SH('clinic',55.76,58.09,'clinic','clinic',[0,1.45,-0.5],{r:[7.8,6.6],ang:[-20,10],h:[2.5,1.95],fov:[46,44]},{dof:4}),
  SH('machine',58.09,60.69,'clinic','clinic',[0.15,1.35,-0.4],{r:[6.0,5.0],ang:[20,-10],h:[2.1,1.75],fov:[45,43]},{dof:6}),
  SH('patient',60.69,63.30,'clinic','clinic',[0.5,1.4,0],{r:[4.7,4.0],ang:[-15,8],h:[1.75,1.6],fov:[43,41]},{dof:7}),
  SH('result',63.30,65.62,'clinic','clinic',[0.4,1.45,0],{r:[4.3,3.6],ang:[14,-7],h:[1.7,1.85],fov:[43,39]},{dof:9}),
  SH('queue',65.62,68.23,'clinicout','day',[0,1.4,0.2],{r:[9.8,8.6],ang:[-26,12],h:[3.6,2.6],fov:[47,45]},{dof:3}),
  SH('queue2',68.23,70.55,'clinicout','golden',[0,1.5,0],{r:[11.5,10.0],ang:[22,-14],h:[4.8,3.4],fov:[48,46]},{dof:2}),
  SH('rich',70.55,73.72,'mansion','golden',[0.3,1.6,-0.6],{r:[8.6,7.6],ang:[-22,10],h:[3.4,2.5],fov:[47,45]},{dof:3}),
  SH('rich2',73.72,75.76,'clinic','clinic',[0.5,1.4,0],{r:[4.8,4.1],ang:[15,-7],h:[1.75,1.6],fov:[43,41]},{dof:7}),
  SH('rich3',75.76,78.37,'clinic','clinic',[0,1.45,-0.2],{r:[6.8,5.8],ang:[-18,10],h:[2.2,1.85],fov:[45,43]},{dof:5}),
  SH('lonely',78.37,80.97,'mansion','night',[0,1.35,0.4],{r:[8.6,7.4],ang:[20,-12],h:[2.8,2.1],fov:[46,44]},{dof:4}),
  SH('lonely2',80.97,83.30,'clinic','clinic',[0,1.4,0],{r:[5.4,4.6],ang:[-16,8],h:[1.9,1.7],fov:[44,42]},{dof:6}),
  SH('fine',83.30,85.07,'clinic','clinic',[-0.3,1.5,0.3],{r:[3.6,3.0],ang:[10,-4],h:[1.68,1.62],fov:[42,38]},{dof:10}),
  SH('wings',85.07,87.95,'clinic','clinic',[0,2.7,0],{r:[7.2,9.0],ang:[-18,10],h:[2.4,4.6],fov:[44,47],roll:[0,3]},{dof:5}),
  SH('fly',87.95,90.84,'sky','golden',[0,5.5,0],{r:[8.2,9.6],ang:[-24,16],h:[6.2,7.8],fov:[46,48]},{dof:3}),
  SH('laugh',90.84,93.44,'sky','golden',[0,6.0,0],{r:[7.2,6.0],ang:[18,-10],h:[6.8,6.0],fov:[45,42]},{dof:5}),
  SH('callback',93.44,96.05,'street','golden',[0,2.2,0.6],{r:[6.2,4.6],ang:[-14,8],h:[3.4,2.2],fov:[45,42]},{dof:6}),
  SH('cta',96.05,98.34,'street','golden',[0,1.45,0.7],{r:[4.4,3.7],ang:[12,-9],h:[1.9,1.65],fov:[43,41]},{dof:8}),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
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
  const TRANS = 12;
  if (i > 0 && f - S.a < TRANS) {
    const p = camRaw(SHOTS[i - 1], SHOTS[i - 1].b), t = smooth((f - S.a + 1) / TRANS);
    const arcPos = lerp3(p.pos, c.pos, t); arcPos[1] += Math.sin(t * Math.PI) * 7.5;
    return { pos: arcPos, look: lerp3(p.look, c.look, t),
      fov: lerp(p.fov, c.fov, t) + Math.sin(t * Math.PI) * 16, roll: lerp(p.roll, c.roll, t) + Math.sin(t * Math.PI) * 5,
      shadowAt: lerp3(p.shadowAt, c.shadowAt, t), whip: Math.sin(t * Math.PI) };
  }
  return c;
};
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f), F = focusOf(S);
  return { focus: Math.hypot(C.pos[0] - F[0], C.pos[1] - F[1], C.pos[2] - F[2]), cinf: C.whip ? 0 : (S.dof ?? 5), near: 1 }; };
export const worldAt = (f) => { const S = shotAt(f);
  return { shot: S.id, set: S.set, t: f / FPS, lt: (f - S.a) / FPS, k: clamp((f - S.a) / Math.max(1, S.b - S.a)) }; };
const MILO = { hat: 'cap', hatCol: '#159a8c', outfit: 'hoodie', top: '#f2b733', pants: '#2e3a5c', shoes: '#2b2b33' };
const MILO_DOC = { hat: 'cap', hatCol: '#159a8c', outfit: 'lab', shirt: '#f2b733', pants: '#2e3a5c', shoes: '#2b2b33' };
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
    ear: q(o.ear ?? 0.8, 2), earFlap: q(o.earFlap ?? 0, 2) };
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
    case 'queue': doc(-0.5, 0.9, { expr: 'grin', R: 'wave', L: 'hip' }); crowd(14, -0.4, 13.5, 2.1); break;
    case 'queue2': doc(0, 1.0, { expr: 'laugh', R: 'up', L: 'up', bob: Math.abs(Math.sin(f * 0.24)) * 0.06 }); crowd(16, -0.6, 15.5, 2.2); break;
    case 'rich': milo(-0.6, 0.75, { expr: 'grin', s: 1.18, R: 'up', L: 'point', bob: Math.abs(Math.sin(f * 0.22)) * 0.05 });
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
        ground: lift * 3.15, L: 'up', R: 'up', blink: 0, bob: Math.sin(f * 0.42) * 0.05, s: 1.05 });
      neigh(1.75, 0.55, { expr: 'shock', ear: 0.62, L: 'mouth', R: 'mouth', blink: 0 }); break; }
    case 'fly': doc(lerp(-2.4, 2.2, smooth(k)), 0, { expr: 'laugh', ear: 3.2, earFlap: Math.sin(f * 0.38) * 0.8,
        ground: 5.7 + Math.sin(f * 0.1) * 0.25, L: 'up', R: 'up', bob: 0, roll: Math.sin(f * 0.08) * 0.08, s: 1.12 }); break;
    case 'laugh': doc(0, 0, { expr: 'laugh', ear: 3.2, earFlap: Math.sin(f * 0.34) * 0.75, ground: 6.1 + Math.sin(f * 0.12) * 0.2,
        L: 'up', R: 'wave', bob: 0, s: 1.22 }); break;
    case 'callback': { const down = smooth(clamp(k / 0.85));
      doc(-0.55, 0.85, { expr: 'laugh', ear: 3.05, earFlap: Math.sin(f * 0.3) * 0.55, ground: lerp(2.9, 0.15, down),
        L: 'up', R: 'point', bob: 0, s: 1.1 });
      neigh(0.95, 0.4, { expr: 'shock', ear: grow(lt, 0.62, 2.3, 1.35, 0.85), L: 'mouth', R: 'holdUp', blink: 0 }); break; }
    case 'cta': doc(-0.55, 0.8, { expr: 'wink', ear: 2.9, earFlap: Math.sin(f * 0.18) * 0.3, ground: 0.12, R: 'wave', L: 'thumb', s: 1.1 });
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
export const actorsAt = (f, T) => { const S = shotAt(f);
  return castAt(S, f).map(([kind, dx, dz, o], i) =>
    actor(T, f, OUTFIT_OF(kind), WHO_OF(kind), S.set, dx, dz, { seed: 3 + i * 7, ...o })); };
const HELD = { hook: ['cake', 'neigh', 'R', 'holdUp'], library2: ['cake', 'neigh', 'R', 'holdUp'],
  callback: ['cake', 'neigh', 'R', 'holdUp'], soup2: ['soup', 'milo', 'R', 'holdUp'],
  office2: ['phone', 'milo', 'R', 'holdUp'], machine: ['icepack', 'doc', 'L', 'holdUp'],
  rich3: ['money', 'doc', 'R', 'holdUp'], school: ['homework', 'student', 'R', 'holdUp'],
  market: ['apple', 'seller', 'R', 'holdUp'] };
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
  if (['idea2', 'result', 'rich', 'wings', 'laugh', 'cta'].includes(S.id)) sparkle(6, 0, S.id === 'laugh' ? 6.4 : 2.3, 0);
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
