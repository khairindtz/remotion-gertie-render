// Video 252 lie-ears-town — ORISINAL. Bean-head kartu, telinga membesar tiap bohong.
// 41 komposisi, 10 sub-lokasi, camera flight kontinu, TANPA MUSIK, caption Anton 0,00dtk.
export const FPS = 30, TOTAL = 2745;
export const SETX = { street: 0, school: 60, market: 120, rally: 180, home: 240, office: 300,
  clinic: 360, clinicout: 420, mansion: 480, sky: 540 };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t, lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
export const WORDS = [["neighbor",0.00,0.14],["neighbor",0.14,0.54],["neighbor",0.54,0.75],["neighbor",0.75,0.95],["neighbor",0.95,1.22],["hero",1.38,1.52],["hero",1.52,1.67],["hero",1.67,1.95],["hero",1.95,2.31],["hero",2.31,2.53],["hero",2.53,2.89],["hero",2.89,3.17],["hero",3.17,3.46],["hero",3.54,3.74],["hero",3.74,4.00],["hero",4.00,4.20],["hero",4.20,4.40],["hero",4.40,4.66],["hero",4.66,4.86],["hero",4.86,5.39],["hero",5.39,5.65],["hero",5.70,6.04],["hero",6.04,6.23],["hero",6.23,6.42],["hero",6.42,6.72],["hero",6.72,7.01],["hero",7.01,7.20],["hero",7.20,7.54],["student",7.60,7.92],["student",7.92,8.01],["student",8.01,8.37],["student",8.37,8.46],["student",8.46,8.78],["student",8.78,9.24],["student",9.24,9.42],["hero",9.50,9.69],["hero",9.69,9.94],["hero",9.94,10.19],["hero",10.19,10.31],["hero",10.31,10.57],["hero",10.57,10.82],["hero",10.82,11.26],["hero",11.26,11.51],["hero",11.51,11.82],["hero",11.82,12.13],["seller",12.19,12.44],["seller",12.44,12.75],["seller",12.75,12.87],["seller",12.87,13.06],["seller",13.06,13.37],["seller",13.37,13.80],["seller",13.80,13.92],["seller",13.92,14.29],["hero",14.35,14.50],["hero",14.50,14.71],["hero",14.71,15.06],["hero",15.06,15.37],["hero",15.37,15.47],["hero",15.47,15.72],["hero",15.72,16.03],["hero",16.03,16.44],["politician",16.51,16.62],["politician",16.62,17.00],["politician",17.00,17.21],["politician",17.21,17.37],["politician",17.37,17.64],["politician",17.64,17.81],["politician",17.81,18.24],["politician",18.24,18.62],["hero",18.67,18.82],["hero",18.82,19.02],["hero",19.02,19.27],["hero",19.27,19.66],["hero",19.66,20.01],["hero",20.01,20.16],["hero",20.16,20.56],["hero",20.56,20.75],["hero",20.83,20.95],["hero",20.95,21.14],["hero",21.14,21.71],["hero",21.71,21.83],["hero",21.83,22.09],["hero",22.09,22.40],["hero",22.40,22.71],["hero",22.71,22.96],["hero",22.96,23.21],["neighbor",23.26,23.52],["neighbor",23.52,23.78],["neighbor",23.78,23.98],["neighbor",23.98,24.23],["neighbor",24.23,24.36],["neighbor",24.36,24.62],["neighbor",24.62,25.08],["hero",25.16,25.39],["hero",25.39,25.69],["hero",25.69,25.91],["hero",25.91,26.07],["hero",26.07,26.37],["hero",26.37,26.75],["hero",26.75,27.05],["hero",27.05,27.27],["hero",27.27,27.50],["hero",27.58,27.70],["hero",27.70,27.95],["hero",27.95,28.32],["hero",28.32,28.57],["hero",28.57,29.43],["hero",29.43,29.68],["neighbor",29.75,29.97],["neighbor",29.97,30.19],["neighbor",30.19,30.58],["neighbor",30.58,30.75],["neighbor",30.75,30.97],["neighbor",30.97,31.08],["neighbor",31.08,31.58],["hero",31.64,31.77],["hero",31.77,32.15],["hero",32.15,32.40],["hero",32.40,32.72],["hero",32.72,33.04],["hero",33.04,33.49],["neighbor",33.54,33.81],["neighbor",33.81,34.01],["neighbor",34.01,34.21],["neighbor",34.21,34.41],["neighbor",34.41,34.54],["neighbor",34.54,35.08],["neighbor",35.08,35.21],["neighbor",35.21,35.41],["neighbor",35.41,35.88],["hero",35.96,36.08],["hero",36.08,36.27],["hero",36.27,36.45],["hero",36.45,36.82],["hero",36.82,37.06],["hero",37.06,37.43],["hero",37.43,37.62],["hero",37.62,38.05],["boss",38.13,38.38],["boss",38.38,38.95],["boss",38.95,39.21],["boss",39.21,39.53],["boss",39.53,39.84],["boss",39.84,40.23],["hero",40.29,40.44],["hero",40.44,40.55],["hero",40.55,40.80],["hero",40.80,41.06],["hero",41.06,41.37],["hero",41.37,41.84],["hero",41.84,42.04],["hero",42.04,42.40],["boss",42.46,42.86],["boss",42.86,43.20],["boss",43.20,43.67],["boss",43.67,43.81],["boss",43.81,44.01],["boss",44.01,44.55],["hero",44.61,44.78],["hero",44.78,45.12],["hero",45.12,45.29],["hero",45.29,45.54],["hero",45.54,45.71],["hero",45.71,46.14],["hero",46.14,46.39],["hero",46.39,46.56],["hero",46.56,46.98],["hero",47.03,47.30],["hero",47.30,47.43],["hero",47.43,47.84],["hero",47.84,47.97],["hero",47.97,48.11],["hero",48.11,48.51],["hero",48.51,48.78],["hero",48.78,48.92],["hero",48.92,49.25],["hero",49.25,49.52],["hero",49.72,50.01],["hero",50.01,50.29],["hero",50.29,50.63],["hero",50.63,50.82],["hero",50.82,51.01],["hero",51.01,51.30],["hero",51.30,51.63],["hero",51.63,51.82],["hero",51.88,51.99],["hero",51.99,52.09],["hero",52.09,52.42],["hero",52.42,52.58],["hero",52.58,52.95],["hero",52.95,53.22],["hero",53.22,53.65],["hero",53.65,53.98],["hero",54.05,54.22],["hero",54.22,54.68],["hero",54.68,55.03],["hero",55.03,55.20],["hero",55.20,55.61],["hero",55.61,55.78],["hero",55.78,55.89],["hero",55.89,56.24],["hero",56.24,56.41],["neighbor",56.47,56.72],["neighbor",56.72,57.09],["neighbor",57.09,57.34],["neighbor",57.34,57.65],["neighbor",57.65,57.77],["neighbor",57.77,58.02],["neighbor",58.02,58.14],["neighbor",58.14,58.39],["neighbor",58.39,58.82],["hero",58.90,59.05],["hero",59.05,59.41],["hero",59.41,59.67],["hero",59.67,59.82],["hero",59.82,60.03],["hero",60.03,60.23],["hero",60.23,60.69],["hero",60.69,61.00],["hero",61.06,61.17],["hero",61.17,61.52],["hero",61.52,61.70],["hero",61.70,61.93],["hero",61.93,62.33],["hero",62.33,62.68],["hero",62.68,62.85],["hero",62.85,63.14],["hero",63.14,63.43],["hero",63.48,63.60],["hero",63.60,63.95],["hero",63.95,64.06],["hero",64.06,64.47],["hero",64.47,64.83],["hero",64.83,65.00],["hero",65.00,65.35],["hero",65.35,65.58],["hero",65.64,65.78],["hero",65.78,66.20],["hero",66.20,66.34],["hero",66.34,66.55],["hero",66.55,66.90],["hero",66.90,67.04],["hero",67.04,67.25],["hero",67.25,67.46],["hero",67.46,67.67],["hero",67.67,68.02],["hero",68.02,68.51],["boss",68.59,68.83],["boss",68.83,69.19],["boss",69.19,69.36],["boss",69.36,69.54],["boss",69.54,69.90],["boss",69.90,70.14],["boss",70.14,70.44],["hero",70.49,70.61],["hero",70.61,70.79],["hero",70.79,71.04],["hero",71.04,71.28],["hero",71.28,71.64],["hero",71.64,72.07],["hero",72.07,72.49],["hero",72.49,72.73],["hero",72.73,72.86],["hero",72.92,73.09],["hero",73.09,73.21],["hero",73.21,73.50],["hero",73.50,73.61],["hero",73.61,73.84],["hero",73.84,74.24],["hero",74.24,74.47],["hero",74.47,74.99],["hero",74.99,75.28],["neighbor",75.34,75.55],["neighbor",75.55,75.71],["neighbor",75.71,75.92],["neighbor",75.92,76.44],["neighbor",76.44,76.60],["neighbor",76.60,76.76],["neighbor",76.76,77.18],["neighbor",77.18,77.44],["hero",77.51,77.89],["hero",77.89,78.40],["hero",79.15,79.28],["hero",79.28,79.62],["hero",79.62,79.82],["hero",79.82,80.09],["hero",80.09,80.29],["hero",80.29,80.42],["hero",80.42,80.69],["hero",80.69,81.09],["hero",81.09,81.42],["hero",81.42,81.76],["hero",81.83,82.08],["hero",82.08,82.45],["hero",82.45,82.58],["hero",82.58,83.01],["hero",83.01,83.20],["hero",83.20,83.45],["hero",83.45,83.70],["hero",83.70,83.88],["hero",83.88,84.19],["hero",84.19,84.44],["hero",84.52,84.70],["hero",84.70,84.82],["hero",84.82,85.12],["hero",85.12,85.24],["hero",85.24,85.67],["hero",85.67,86.03],["hero",86.03,86.27],["hero",86.27,86.51],["hero",86.51,86.87],["hero",86.94,87.40],["hero",87.40,87.53],["hero",87.53,87.67],["hero",87.67,87.93],["hero",87.93,88.26],["hero",88.26,88.46],["hero",88.46,88.79],["hero",88.79,89.05],["hero",89.05,89.31],["hero",89.37,89.89],["hero",89.89,90.12],["hero",90.12,90.40],["hero",90.40,90.86],["hero",90.86,90.98],["hero",90.98,91.26]];
const talkAt = (who, f) => { const t = f / FPS;
  for (const w of WORDS) { if (w[0] !== who) continue; if (t >= w[1] && t <= w[2]) return ((t - w[1]) * 9) % 1 < 0.55 ? 1 : 0.25; if (w[1] > t) break; }
  return 0; };
const blinkAt = (f, seed) => { const per = 41 + (seed * 17) % 29, ph = (f + seed * 13) % per; return ph < 3 ? 1 : 0; };
export const LIGHTS = {
  day:    { az: 135, el: 37, sky: '#c4d6f2', ground: '#8a8262', hemi: 0.74, sun: '#fff1dc', sunI: 2.35, fog: '#cadcf0', fogNear: 55, fogFar: 420, skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.15, vig: 0.36, shadowExt: 15, rimI: 1.50, bounceI: 0.4 },
  golden: { az: 25, el: 15, sky: '#b8a8d8', ground: '#7a5c48', hemi: 0.78, sun: '#ffb46c', sunI: 2.85, fog: '#f0c49c', fogNear: 50, fogFar: 400, skyTop: '#6f7fc0', skyHor: '#ffc98e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.17, vig: 0.39, shadowExt: 15, rimI: 1.60, bounceI: 0.45 },
  indoor: { az: 120, el: 46, sky: '#ffe6c4', ground: '#8a6a4e', hemi: 0.88, sun: '#ffe2b8', sunI: 2.3, fog: '#e8d8bc', fogNear: 30, fogFar: 220, skyTop: '#8a6a4e', skyHor: '#e8d0a8', sat: 1.13, vig: 0.41, shadowExt: 11, rimI: 1.30, bounceI: 0.55 },
  clinic: { az: 120, el: 46, sky: '#e8f4ff', ground: '#9ab8c8', hemi: 0.82, sun: '#ffffff', sunI: 2.05, fog: '#dceef8', fogNear: 30, fogFar: 220, skyTop: '#7ab8d8', skyHor: '#e8f4fa', sat: 1.13, vig: 0.35, shadowExt: 11, rimI: 1.35, bounceI: 0.5 },
  night:  { az: 200, el: 30, sky: '#5a6aa8', ground: '#3c3450', hemi: 0.92, sun: '#b8c8ff', sunI: 2.2, fog: '#3a4470', fogNear: 35, fogFar: 300, skyTop: '#1c2450', skyHor: '#5a5a94', sat: 1.19, vig: 0.39, shadowExt: 14, rimI: 1.65, rim: '#ff9ad5', bounceI: 0.35, bounce: '#ff8a5c' },
};
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const SH = (id, a, b, set, light, focus, cam, extra = {}) => ({ id, a: Math.round(a * FPS), b: Math.round(b * FPS) - 1, set, light, focus, cam, ...extra });
export const SHOTS = [
  SH('hook',0.00,1.38,'street','day',[0,1.3,0.8],{r:[4.35,3.95],ang:[-15,7],h:[1.65,1.5],fov:[42,41]},{dof:8}),
  SH('hook2',1.38,3.54,'street','day',[0,1.35,0.7],{r:[5.2,4.5],ang:[16,-8],h:[1.9,1.6],fov:[44,42]},{dof:6}),
  SH('twist',3.54,5.70,'street','day',[0.35,1.45,0.5],{r:[4.4,3.4],ang:[-20,10],h:[1.5,1.75],fov:[45,38]},{dof:9}),
  SH('because',5.70,7.60,'street','golden',[0,1.4,0.4],{r:[7.4,6.4],ang:[22,-12],h:[2.5,1.9],fov:[46,44]},{dof:4}),
  SH('school',7.60,9.50,'school','indoor',[0,1.3,0],{r:[5.6,4.7],ang:[-18,8],h:[1.9,1.65],fov:[44,42]},{dof:6}),
  SH('school2',9.50,12.19,'school','indoor',[0.2,1.25,0],{r:[8.2,7.0],ang:[24,-14],h:[2.6,2.0],fov:[47,45]},{dof:4}),
  SH('market',12.19,14.35,'market','day',[0,1.35,-0.3],{r:[6.2,5.2],ang:[-22,10],h:[2.0,1.7],fov:[45,43]},{dof:5}),
  SH('market2',14.35,16.51,'market','day',[0.3,1.4,0],{r:[4.6,3.8],ang:[18,-6],h:[1.7,1.85],fov:[43,40]},{dof:8}),
  SH('rally',16.51,18.67,'rally','day',[0,1.55,-0.6],{r:[7.8,6.6],ang:[-16,12],h:[2.4,1.95],fov:[46,44]},{dof:4}),
  SH('rally2',18.67,20.83,'rally','day',[0,1.7,-0.5],{r:[9.2,7.8],ang:[20,-10],h:[3.2,2.5],fov:[47,45]},{dof:3}),
  SH('hats',20.83,23.26,'street','day',[0,1.4,0.3],{r:[9.6,8.4],ang:[-26,14],h:[3.0,2.3],fov:[47,45]},{dof:3}),
  SH('hats2',23.26,25.16,'street','day',[0.45,1.45,0.4],{r:[4.2,3.5],ang:[14,-8],h:[1.75,1.6],fov:[42,39]},{dof:9}),
  SH('milo',25.16,27.58,'street','golden',[-0.2,1.35,0.5],{r:[4.8,4.0],ang:[-14,9],h:[1.6,1.8],fov:[43,41]},{dof:7}),
  SH('tiny',27.58,29.75,'street','golden',[-0.2,1.5,0.5],{r:[3.3,2.75],ang:[12,-5],h:[1.7,1.62],fov:[44,37]},{dof:10}),
  SH('soup',29.75,31.64,'home','indoor',[0,1.3,0],{r:[5.8,4.9],ang:[-18,8],h:[1.95,1.7],fov:[44,42]},{dof:6}),
  SH('soup2',31.64,33.54,'home','indoor',[-0.3,1.35,0.2],{r:[4.4,3.7],ang:[16,-7],h:[1.7,1.6],fov:[43,40]},{dof:8}),
  SH('library',33.54,35.96,'street','day',[0,1.4,0.2],{r:[6.6,5.6],ang:[-20,10],h:[2.2,1.8],fov:[45,43]},{dof:5}),
  SH('library2',35.96,38.13,'street','day',[0.1,1.4,0.5],{r:[5.0,4.2],ang:[18,-9],h:[1.8,1.65],fov:[43,41]},{dof:7}),
  SH('office',38.13,40.29,'office','indoor',[0,1.35,-0.3],{r:[6.4,5.4],ang:[-18,9],h:[2.1,1.75],fov:[45,43]},{dof:5}),
  SH('office2',40.29,42.46,'office','indoor',[-0.35,1.4,0],{r:[4.5,3.8],ang:[15,-6],h:[1.7,1.85],fov:[43,40]},{dof:8}),
  SH('fired',42.46,44.61,'office','indoor',[0.45,1.5,-0.2],{r:[4.8,3.6],ang:[-14,6],h:[1.6,1.9],fov:[45,38],roll:[0,-3]},{dof:9}),
  SH('broke',44.61,47.03,'street','golden',[0,1.25,0.6],{r:[7.6,6.5],ang:[24,-12],h:[2.7,2.0],fov:[46,44]},{dof:4}),
  SH('idea',47.03,49.72,'street','day',[0,1.45,0.3],{r:[9.0,7.6],ang:[-24,12],h:[3.4,2.4],fov:[47,45]},{dof:3}),
  SH('idea2',49.72,51.88,'street','day',[-0.2,1.45,0.5],{r:[4.6,3.9],ang:[16,-8],h:[1.75,1.95],fov:[43,40]},{dof:8}),
  SH('clinic',51.88,54.05,'clinic','clinic',[0,1.45,-0.5],{r:[7.8,6.6],ang:[-20,10],h:[2.5,1.95],fov:[46,44]},{dof:4}),
  SH('machine',54.05,56.47,'clinic','clinic',[0.15,1.35,-0.4],{r:[6.0,5.0],ang:[20,-10],h:[2.1,1.75],fov:[45,43]},{dof:6}),
  SH('patient',56.47,58.90,'clinic','clinic',[0.5,1.4,0],{r:[4.7,4.0],ang:[-15,8],h:[1.75,1.6],fov:[43,41]},{dof:7}),
  SH('result',58.90,61.06,'clinic','clinic',[0.4,1.45,0],{r:[4.3,3.6],ang:[14,-7],h:[1.7,1.85],fov:[43,39]},{dof:9}),
  SH('queue',61.06,63.48,'clinicout','day',[0,1.4,0.2],{r:[9.8,8.6],ang:[-26,12],h:[3.6,2.6],fov:[47,45]},{dof:3}),
  SH('queue2',63.48,65.64,'clinicout','golden',[0,1.5,0],{r:[11.5,10.0],ang:[22,-14],h:[4.8,3.4],fov:[48,46]},{dof:2}),
  SH('rich',65.64,68.59,'mansion','golden',[0,2.7,-1.6],{r:[13.8,12.4],ang:[-19,9],h:[5.0,4.0],fov:[47,45]},{dof:3}),
  SH('rich2',68.59,70.49,'clinic','clinic',[0.5,1.4,0],{r:[4.8,4.1],ang:[15,-7],h:[1.75,1.6],fov:[43,41]},{dof:7}),
  SH('rich3',70.49,72.92,'clinic','clinic',[0,1.45,-0.2],{r:[6.8,5.8],ang:[-18,10],h:[2.2,1.85],fov:[45,43]},{dof:5}),
  SH('lonely',72.92,75.34,'mansion','night',[0,2.5,-1.4],{r:[13.0,11.6],ang:[18,-10],h:[4.4,3.5],fov:[46,44]},{dof:4}),
  SH('lonely2',75.34,77.51,'clinic','clinic',[0,1.4,0],{r:[5.4,4.6],ang:[-16,8],h:[1.9,1.7],fov:[44,42]},{dof:6}),
  SH('fine',77.51,79.15,'clinic','clinic',[-0.3,1.5,0.3],{r:[3.6,3.0],ang:[10,-4],h:[1.68,1.62],fov:[42,38]},{dof:10}),
  SH('wings',79.15,81.83,'clinic','clinic',[0,2.7,0],{r:[7.2,9.0],ang:[-18,10],h:[2.4,4.6],fov:[44,47],roll:[0,3]},{dof:5}),
  SH('fly',81.83,84.52,'sky','golden',[0,5.5,0],{r:[8.2,9.6],ang:[-24,16],h:[6.2,7.8],fov:[46,48]},{dof:3}),
  SH('laugh',84.52,86.94,'sky','golden',[0,6.0,0],{r:[7.2,6.0],ang:[18,-10],h:[6.8,6.0],fov:[45,42]},{dof:5}),
  SH('callback',86.94,89.37,'street','golden',[0,2.2,0.6],{r:[6.2,4.6],ang:[-14,8],h:[3.4,2.2],fov:[45,42]},{dof:6}),
  SH('cta',89.37,91.50,'street','golden',[0,1.45,0.7],{r:[4.4,3.7],ang:[12,-9],h:[1.9,1.65],fov:[43,41]},{dof:8}),
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const focusOf = (S) => [SETX[S.set] + S.focus[0], S.focus[1], S.focus[2]];
function camRaw(S, f) {
  // CAM-SLOW-252 (Kondo 15 Des 2026 02:57-02:58): flight PELAN ELEGAN ala film.
  // Arc/orbit/crane/dolly/parallax tetap, amplitudo dipangkas ~55%, easing glide
  // (campuran linear+smootherstep -> kecepatan puncak jauh lebih rendah, tenang).
  const u = clamp((f - S.a) / Math.max(1, S.b - S.a));
  const t = 0.38 * u + 0.62 * smooth(u);
  const F = focusOf(S), c = S.cam;
  const angC = (c.ang[0] + c.ang[1]) / 2, angD = (c.ang[1] - c.ang[0]) * 0.45;
  const r = c.r[0] + (c.r[1] - c.r[0]) * 0.55 * t;
  const ang = (angC + angD * (t - 0.5)) * Math.PI / 180;
  const h = c.h[0] + (c.h[1] - c.h[0]) * 0.6 * t;
  const drift = Math.sin(f * 0.010) * 0.032, bob = Math.sin(f * 0.0085 + 1.3) * 0.022;
  return { pos: [F[0] + Math.sin(ang) * r + drift, h + bob, F[2] + Math.cos(ang) * r],
    look: [F[0] + Math.sin(f * 0.0065) * 0.028, F[1] + Math.sin(f * 0.0095) * 0.014, F[2]],
    fov: (c.fov[0] + (c.fov[1] - c.fov[0]) * 0.6 * t) * 0.96,
    roll: ((c.roll || [0, 0])[0] + ((c.roll || [0, 0])[1] - (c.roll || [0, 0])[0]) * 0.6 * t) + Math.sin(f * 0.0075) * 0.35,
    shadowAt: F };
}
export const camAt = (f) => {
  const S = shotAt(f), i = SHOTS.indexOf(S), c = camRaw(S, f);
  if (i === 0) return c;
  const P = SHOTS[i - 1], far = P.set !== S.set;
  // Kondo 15 Des 2026 02:57-03:02: pelan elegan. Dekat (set sama) glide biasa 0,9 dtk.
  // Jauh (pindah lokasi): 1,2 dtk — kamera NAIK terbang menyorot rumah/lingkungan
  // sepanjang jalan dulu, dissolve lembut di puncak, lalu turun menyorot lingkungan
  // lokasi baru sebelum sampai ke karakter. Tanpa streak ratusan unit.
  const TRANS = far ? 39 : 27;
  if (f - S.a >= TRANS) return c;
  const uu = clamp((f - S.a + 1) / TRANS), t = 0.38 * uu + 0.62 * smooth(uu);
  const p = camRaw(P, P.b);
  if (!far) {
    const arcPos = lerp3(p.pos, c.pos, t); arcPos[1] += Math.sin(t * Math.PI) * 1.1;
    return { pos: arcPos, look: lerp3(p.look, c.look, t),
      fov: lerp(p.fov, c.fov, t) + Math.sin(t * Math.PI) * 2.5,
      roll: lerp(p.roll, c.roll, t) + Math.sin(t * Math.PI) * 1.0,
      shadowAt: lerp3(p.shadowAt, c.shadowAt, t), whip: Math.sin(t * Math.PI),
      flash: Math.sin(t * Math.PI) ** 2 * 0.16 };
  }
  const pF = focusOf(P), cF = focusOf(S);
  const pRel = p.pos.map((v, k) => v - pF[k]), cRel = c.pos.map((v, k) => v - cF[k]);
  const pLook = p.look.map((v, k) => v - pF[k]), cLook = c.look.map((v, k) => v - cF[k]);
  if (uu < 0.38) { // fase berangkat: naik + mundur menyorot rumah/lingkungan lama
    const v = smooth(uu / 0.38);
    const rel = [pRel[0] * (1 + 0.3 * v), pRel[1] + 2.4 * v, pRel[2] * (1 + 0.3 * v)];
    return { pos: [pF[0] + rel[0], pF[1] + rel[1], pF[2] + rel[2]],
      look: [pF[0] + pLook[0] * (1 - v * 0.5), pF[1] + pLook[1] + 0.45 * v, pF[2] + pLook[2] - 1.6 * v],
      fov: p.fov + 8 * v, roll: p.roll + 1.8 * v, shadowAt: pF,
      whip: v, flash: 0.62 * smooth(clamp((uu - 0.27) / 0.11)) };
  }
  // fase tiba: turun dari ketinggian menyorot lingkungan baru -> sampai karakter
  const v = clamp((uu - 0.38) / 0.62), tv = 0.38 * v + 0.62 * smooth(v), d = 1 - tv;
  const rel = [cRel[0] * (1 + 0.38 * d), cRel[1] + 3.3 * d, cRel[2] * (1 + 0.38 * d)];
  return { pos: [cF[0] + rel[0], cF[1] + rel[1], cF[2] + rel[2]],
    look: [cF[0] + cLook[0], cF[1] + cLook[1] + 0.8 * d, cF[2] + cLook[2] - 1.4 * d],
    fov: lerp(p.fov + 8, c.fov, tv), roll: lerp(p.roll + 1.8, c.roll, tv),
    shadowAt: cF, whip: 1 - v, flash: 0.62 * (1 - smooth(clamp(v * 2.3))) };
};
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f), F = focusOf(S);
  return { focus: Math.hypot(C.pos[0] - F[0], C.pos[1] - F[1], C.pos[2] - F[2]), cinf: C.whip ? 0 : (S.dof ?? 5) * 1.4, near: 1 }; };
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
