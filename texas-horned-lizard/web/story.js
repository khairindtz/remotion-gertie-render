// Video 308 texas-horned-lizard — Ricks kit bean-head kartu, dunia 3D inked, camera flight kontinu.
// TANPA MUSIK. Caption Anton besar 0,00 dtk. WORDS diisi dari work/words.json oleh setup307.py.
export const FPS = 30, TOTAL = 3129; // 103.38 dtk
export const SETX = { desert:0, scrub:60, crown:120, puff:180, coyote:240, sinus:300, jet:360, map:420, ants:480, status:540, callback:600 };
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const smooth=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10);};
const lerp=(a,b,t)=>a+(b-a)*t, lerp3=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const q=(x,n=2)=>Math.round(x*10**n)/10**n;
export const WORDS = [["hero", 0.0, 0.246], ["hero", 0.246, 0.616], ["hero", 0.616, 0.985], ["hero", 0.985, 1.293], ["hero", 1.293, 1.539], ["hero", 1.539, 1.724], ["hero", 1.724, 1.97], ["skeptic", 1.972, 2.262], ["skeptic", 2.262, 2.48], ["skeptic", 2.48, 2.77], ["skeptic", 2.77, 3.06], ["skeptic", 3.06, 3.495], ["skeptic", 3.495, 3.64], ["skeptic", 3.64, 3.93], ["hero", 3.944, 4.249], ["hero", 4.249, 4.401], ["hero", 4.401, 4.554], ["hero", 4.554, 4.783], ["hero", 4.783, 4.935], ["hero", 4.935, 5.24], ["hero", 5.24, 5.392], ["hero", 5.392, 5.621], ["hero", 6.197, 6.556], ["hero", 6.556, 6.761], ["hero", 6.761, 7.069], ["hero", 7.069, 7.377], ["hero", 7.377, 7.889], ["hero", 7.889, 8.043], ["hero", 8.043, 8.197], ["hero", 8.197, 8.453], ["skeptic", 8.451, 8.581], ["skeptic", 8.581, 8.972], ["skeptic", 8.972, 9.233], ["skeptic", 9.233, 9.559], ["skeptic", 9.559, 9.754], ["skeptic", 9.754, 9.95], ["skeptic", 9.95, 10.406], ["hero", 10.423, 10.616], ["hero", 10.616, 10.761], ["hero", 10.761, 11.002], ["hero", 11.002, 11.292], ["hero", 11.292, 11.582], ["hero", 11.582, 12.065], ["hero", 12.065, 12.451], ["hero", 12.451, 12.547], ["hero", 12.547, 12.741], ["hero", 12.741, 13.03], ["hero", 13.03, 13.513], ["mayor", 13.521, 13.809], ["mayor", 13.809, 13.981], ["mayor", 13.981, 14.442], ["mayor", 14.442, 14.787], ["mayor", 14.787, 14.96], ["mayor", 14.96, 15.132], ["mayor", 15.132, 15.363], ["mayor", 15.363, 15.708], ["mayor", 15.708, 15.996], ["mayor", 15.996, 16.571], ["mayor", 16.571, 16.744], ["mayor", 16.744, 17.032], ["hero", 16.901, 16.996], ["hero", 16.996, 17.327], ["hero", 17.327, 17.563], ["hero", 17.563, 17.941], ["hero", 17.941, 18.178], ["hero", 18.178, 18.65], ["hero", 18.65, 19.123], ["hero", 19.123, 19.407], ["hero", 19.407, 19.691], ["hero", 19.691, 19.927], ["hero", 19.927, 20.116], ["skeptic", 20.0, 20.599], ["skeptic", 20.599, 20.718], ["skeptic", 20.718, 21.018], ["skeptic", 21.018, 21.257], ["skeptic", 21.257, 21.377], ["skeptic", 21.377, 21.616], ["skeptic", 21.616, 21.975], ["hero", 21.972, 22.19], ["hero", 22.19, 22.409], ["hero", 22.409, 22.682], ["hero", 22.682, 22.791], ["hero", 22.791, 23.064], ["hero", 23.064, 23.337], ["hero", 23.337, 23.665], ["hero", 23.665, 24.211], ["hero", 24.211, 24.484], ["hero", 24.484, 24.702], ["hero", 24.702, 25.03], ["hero", 25.03, 25.358], ["hero", 25.352, 25.475], ["hero", 25.475, 25.906], ["hero", 25.906, 26.029], ["hero", 26.029, 26.337], ["hero", 26.337, 26.46], ["hero", 26.46, 26.707], ["hero", 26.707, 26.83], ["hero", 26.83, 27.261], ["hero", 27.261, 27.63], ["hero", 27.63, 28.123], ["hero", 28.123, 28.308], ["hero", 28.308, 28.739], ["skeptic", 28.732, 29.019], ["skeptic", 29.019, 29.114], ["skeptic", 29.114, 29.353], ["skeptic", 29.353, 29.64], ["skeptic", 29.64, 30.117], ["skeptic", 30.117, 30.5], ["hero", 30.423, 30.653], ["hero", 30.653, 30.768], ["hero", 30.768, 30.998], ["hero", 30.998, 31.285], ["hero", 31.285, 31.573], ["hero", 31.573, 31.917], ["hero", 31.917, 32.262], ["hero", 32.262, 32.722], ["hero", 32.722, 32.895], ["hero", 32.895, 33.182], ["hero", 33.182, 33.527], ["skeptic", 33.521, 33.717], ["skeptic", 33.717, 33.847], ["skeptic", 33.847, 33.978], ["skeptic", 33.978, 34.369], ["skeptic", 34.369, 34.695], ["skeptic", 34.695, 35.086], ["skeptic", 35.086, 35.478], ["hero", 35.493, 35.885], ["hero", 35.885, 36.18], ["hero", 36.18, 36.278], ["hero", 36.278, 36.523], ["hero", 36.523, 36.866], ["hero", 36.866, 37.161], ["hero", 37.161, 37.308], ["hero", 37.308, 37.504], ["hero", 37.504, 37.848], ["hero", 37.848, 38.191], ["hero", 38.191, 38.387], ["hero", 38.387, 38.878], ["hero", 38.873, 39.091], ["hero", 39.091, 39.474], ["hero", 39.474, 39.856], ["hero", 39.856, 40.129], ["hero", 40.129, 40.347], ["hero", 40.347, 40.565], ["hero", 40.565, 40.729], ["hero", 40.729, 41.111], ["hero", 41.111, 41.548], ["hero", 41.548, 41.657], ["hero", 41.657, 41.821], ["hero", 41.821, 42.258], ["skeptic", 42.254, 42.407], ["skeptic", 42.407, 42.56], ["skeptic", 42.56, 42.866], ["skeptic", 42.866, 43.172], ["skeptic", 43.172, 43.478], ["skeptic", 43.478, 43.784], ["skeptic", 43.784, 44.013], ["skeptic", 44.013, 44.319], ["hero", 44.507, 44.761], ["hero", 44.761, 44.914], ["hero", 44.914, 45.169], ["hero", 45.169, 45.372], ["hero", 45.372, 45.678], ["hero", 45.678, 45.932], ["hero", 45.932, 46.034], ["hero", 46.034, 46.492], ["hero", 46.492, 46.95], ["hero", 46.95, 47.357], ["hero", 47.357, 47.611], ["hero", 47.606, 48.096], ["hero", 48.096, 48.274], ["hero", 48.274, 48.453], ["hero", 48.453, 49.21], ["hero", 49.21, 49.656], ["hero", 49.656, 49.923], ["hero", 49.923, 50.279], ["hero", 50.279, 50.413], ["hero", 50.413, 50.502], ["hero", 50.502, 50.77], ["hero", 50.77, 50.859], ["hero", 50.859, 50.992], ["skeptic", 50.986, 51.568], ["skeptic", 51.568, 51.684], ["skeptic", 51.684, 52.092], ["skeptic", 52.092, 52.208], ["skeptic", 52.208, 52.499], ["skeptic", 52.499, 52.616], ["skeptic", 52.616, 53.023], ["mayor", 52.958, 53.333], ["mayor", 53.333, 53.771], ["mayor", 53.771, 53.896], ["mayor", 53.896, 54.147], ["mayor", 54.147, 54.584], ["mayor", 54.584, 54.897], ["mayor", 54.897, 55.147], ["mayor", 55.147, 55.773], ["mayor", 55.773, 56.086], ["mayor", 56.086, 56.461], ["mayor", 56.461, 56.899], ["hero", 56.056, 56.215], ["hero", 56.215, 56.481], ["hero", 56.481, 56.799], ["hero", 56.799, 57.012], ["hero", 57.012, 57.118], ["hero", 57.118, 57.436], ["hero", 57.436, 57.914], ["hero", 57.914, 58.392], ["hero", 58.392, 58.551], ["hero", 58.551, 59.029], ["hero", 59.029, 59.241], ["hero", 59.241, 59.454], ["skeptic", 59.437, 59.668], ["skeptic", 59.668, 60.014], ["skeptic", 60.014, 60.13], ["skeptic", 60.13, 60.36], ["skeptic", 60.36, 60.476], ["skeptic", 60.476, 60.822], ["skeptic", 60.822, 61.053], ["hero", 61.408, 61.673], ["hero", 61.673, 61.833], ["hero", 61.833, 62.257], ["hero", 62.257, 62.523], ["hero", 62.523, 62.788], ["hero", 62.788, 63.16], ["hero", 63.16, 63.584], ["hero", 63.584, 63.69], ["hero", 63.69, 64.221], ["hero", 64.221, 64.752], ["hero", 64.225, 64.425], ["hero", 64.425, 64.625], ["hero", 64.625, 64.958], ["hero", 64.958, 65.357], ["hero", 65.357, 65.757], ["hero", 65.757, 65.957], ["hero", 65.957, 66.09], ["hero", 66.09, 66.356], ["skeptic", 66.479, 66.672], ["skeptic", 66.672, 66.865], ["skeptic", 66.865, 67.348], ["skeptic", 67.348, 67.686], ["skeptic", 67.686, 67.975], ["skeptic", 67.975, 68.216], ["skeptic", 68.216, 68.458], ["hero", 68.451, 68.812], ["hero", 68.812, 68.916], ["hero", 68.916, 69.174], ["hero", 69.174, 69.432], ["hero", 69.432, 69.793], ["hero", 69.793, 69.948], ["hero", 69.948, 70.464], ["hero", 70.464, 70.928], ["hero", 70.928, 71.187], ["hero", 71.187, 71.393], ["hero", 71.393, 71.548], ["hero", 71.549, 71.708], ["hero", 71.708, 72.026], ["hero", 72.026, 72.344], ["hero", 72.344, 72.556], ["hero", 72.556, 73.032], ["hero", 73.032, 73.244], ["hero", 73.244, 73.403], ["hero", 73.403, 73.721], ["hero", 73.721, 74.145], ["hero", 74.145, 74.463], ["hero", 74.463, 74.622], ["hero", 74.622, 74.94], ["skeptic", 74.93, 75.186], ["skeptic", 75.186, 75.441], ["skeptic", 75.441, 75.697], ["skeptic", 75.697, 76.08], ["skeptic", 76.08, 76.336], ["skeptic", 76.336, 76.591], ["skeptic", 76.591, 76.911], ["hero", 76.901, 77.204], ["hero", 77.204, 77.558], ["hero", 77.558, 77.912], ["hero", 77.912, 78.013], ["hero", 78.013, 78.164], ["hero", 78.164, 78.367], ["hero", 78.367, 78.821], ["hero", 78.821, 79.023], ["hero", 79.023, 79.226], ["hero", 79.226, 79.579], ["hero", 79.579, 79.731], ["hero", 79.731, 80.337], ["mayor", 80.282, 80.63], ["mayor", 80.63, 81.036], ["mayor", 81.036, 81.268], ["mayor", 81.268, 81.848], ["mayor", 81.848, 82.37], ["mayor", 82.37, 82.544], ["mayor", 82.544, 82.834], ["mayor", 82.834, 83.124], ["mayor", 83.124, 83.415], ["mayor", 83.415, 83.705], ["mayor", 83.705, 84.227], ["mayor", 84.227, 84.459], ["hero", 83.662, 83.861], ["hero", 83.861, 84.06], ["hero", 84.06, 84.209], ["hero", 84.209, 84.707], ["hero", 84.707, 85.055], ["hero", 85.055, 85.304], ["hero", 85.304, 85.453], ["hero", 85.453, 85.851], ["hero", 85.851, 86.249], ["hero", 86.249, 86.398], ["hero", 86.398, 86.846], ["hero", 86.846, 87.045], ["skeptic", 87.042, 87.164], ["skeptic", 87.164, 87.531], ["skeptic", 87.531, 87.776], ["skeptic", 87.776, 88.082], ["skeptic", 88.082, 88.449], ["skeptic", 88.449, 88.632], ["skeptic", 88.632, 88.999], ["hero", 89.014, 89.304], ["hero", 89.304, 89.595], ["hero", 89.595, 89.711], ["hero", 89.711, 90.292], ["hero", 90.292, 90.583], ["hero", 90.583, 90.989], ["hero", 90.989, 91.105], ["hero", 91.105, 91.338], ["hero", 91.338, 91.512], ["hero", 91.512, 91.919], ["hero", 91.919, 92.035], ["hero", 92.035, 92.383], ["skeptic", 92.394, 92.802], ["skeptic", 92.802, 93.056], ["skeptic", 93.056, 93.413], ["skeptic", 93.413, 93.566], ["skeptic", 93.566, 93.82], ["skeptic", 93.82, 94.177], ["skeptic", 94.177, 94.381], ["skeptic", 94.381, 94.686], ["skeptic", 94.686, 94.89], ["skeptic", 94.89, 95.247], ["skeptic", 95.247, 95.501], ["hero", 95.493, 95.857], ["hero", 95.857, 96.013], ["hero", 96.013, 96.325], ["hero", 96.325, 96.533], ["hero", 96.533, 96.689], ["hero", 96.689, 96.949], ["hero", 96.949, 97.521], ["hero", 97.521, 97.781], ["hero", 97.781, 98.301], ["hero", 98.301, 98.561], ["hero", 98.561, 98.665], ["hero", 98.665, 98.873], ["skeptic", 98.873, 99.113], ["skeptic", 99.113, 99.292], ["skeptic", 99.292, 99.472], ["skeptic", 99.472, 99.772], ["skeptic", 99.772, 99.892], ["skeptic", 99.892, 100.551], ["hero", 100.563, 100.894], ["hero", 100.894, 101.446], ["hero", 101.446, 101.833], ["hero", 101.833, 102.053], ["hero", 102.053, 102.219], ["hero", 102.219, 102.716], ["hero", 102.716, 103.213], ["hero", 103.213, 103.434], ["hero", 103.434, 103.599], ["hero", 103.599, 103.875]];
const talkAt=(who,f)=>{const t=f/FPS;for(const w of WORDS){if(w[0]!==who)continue;if(t>=w[1]&&t<=w[2])return ((t-w[1])*9)%1<0.55?1:0.25;if(w[1]>t)break;}return 0;};
const blinkAt=(f,seed)=>{const per=41+(seed*17)%29,ph=(f+seed*13)%per;return ph<3?1:0;};
export const LIGHTS={
 day:{az:135,el:48,sky:'#c4d6f2',ground:'#5c6a42',hemi:1.02,sun:'#fff1dc',sunI:2.25,fog:'#cadcf0',fogNear:55,fogFar:420,skyTop:'#3f80d4',skyHor:'#c3daf2',sat:1.12,vig:0.27,shadowExt:15,rimI:1.15,bounceI:0.42},
 forest:{az:110,el:42,sky:'#bfe0c8',ground:'#3e5230',hemi:1.05,sun:'#ffe9b8',sunI:2.3,fog:'#b8d8bc',fogNear:45,fogFar:380,skyTop:'#4a90c8',skyHor:'#d8ecc8',sat:1.14,vig:0.3,shadowExt:14,rimI:1.25,bounceI:0.45},
 golden:{az:25,el:22,sky:'#b8a8d8',ground:'#5c4a34',hemi:0.98,sun:'#ffb46c',sunI:2.45,fog:'#f0c49c',fogNear:50,fogFar:400,skyTop:'#6f7fc0',skyHor:'#ffc98e',sunDisc:'#fff0c8',sunSize:0.0035,sat:1.12,vig:0.3,shadowExt:15,rimI:1.25,bounceI:0.45},
 indoor:{az:120,el:55,sky:'#ffe6c4',ground:'#6a5a42',hemi:0.9,sun:'#ffe2b8',sunI:1.65,fog:'#e8d8bc',fogNear:30,fogFar:220,skyTop:'#8a6a4e',skyHor:'#e8d0a8',sat:1.08,vig:0.32,shadowExt:11,rimI:0.95,bounceI:0.55},
 night:{az:200,el:40,sky:'#7a8ac8',ground:'#2e3a34',hemi:1.12,sun:'#b8c8ff',sunI:1.95,fog:'#4a5a8a',fogNear:38,fogFar:320,skyTop:'#243060',skyHor:'#6a7ab8',sat:1.16,vig:0.3,shadowExt:14,rimI:1.35,rim:'#9ad5ff',bounceI:0.4,bounce:'#ffb46c'},
};
export const lightFor=S=>({...LIGHTS[S.light]});
const SH=(id,a,b,set,light,focus,cam,extra={})=>({id,a:Math.round(a*FPS),b:Math.round(b*FPS)-1,set,light,focus,cam,...extra});
// 37 shot = 37 baris, median ~2,37 dtk, 9 sub-lokasi, sudut berganti tiap shot
export const SHOTS=[
 SH('hook',0.0,1.972,'desert','golden',[0,1.25,0.4],{r:[3.6, 4.1],ang:[-18, 8],h:[1.7, 1.5],fov:[41, 43]},{dof:7}),
 SH('realq',1.972,3.944,'desert','golden',[0,1.25,0.4],{r:[3.1, 2.8],ang:[16, -8],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('toad',3.944,6.197,'scrub','day',[0,1.25,0.4],{r:[5.2, 4.4],ang:[-26, 10],h:[1.5, 1.25],fov:[44, 42]},{dof:6}),
 SH('because',6.197,8.451,'scrub','day',[0,1.25,0.4],{r:[6.4, 5.6],ang:[20, -12],h:[1.9, 1.6],fov:[44, 42]},{dof:6}),
 SH('cannons',8.451,10.423,'crown','day',[0,1.25,0.4],{r:[3.2, 2.9],ang:[-14, 10],h:[1.65, 1.55],fov:[39, 37]},{dof:11}),
 SH('meet',10.423,13.521,'desert','golden',[0,1.25,0.4],{r:[7.2, 6.2],ang:[-24, 12],h:[2.3, 1.8],fov:[45, 43]},{dof:5}),
 SH('home',13.521,16.901,'map','day',[0,1.25,0.4],{r:[8.2, 7.0],ang:[18, -6],h:[2.4, 2.0],fov:[46, 44]},{dof:4}),
 SH('freeze',16.901,20.0,'scrub','day',[0,1.25,0.4],{r:[6.8, 5.8],ang:[28, -14],h:[2.0, 1.7],fov:[44, 42]},{dof:6}),
 SH('dragon',20.0,21.972,'crown','day',[0,1.25,0.4],{r:[3.1, 2.8],ang:[-16, 10],h:[1.65, 1.55],fov:[39, 37]},{dof:11}),
 SH('flat',21.972,25.352,'crown','golden',[0,1.25,0.4],{r:[4.6, 4.0],ang:[22, -10],h:[1.55, 1.35],fov:[43, 41]},{dof:8}),
 SH('puff',25.352,28.732,'puff','day',[0,1.25,0.4],{r:[5.6, 4.7],ang:[-28, 8],h:[1.7, 1.4],fov:[44, 42]},{dof:7}),
 SH('bite',28.732,30.423,'puff','day',[0,1.25,0.4],{r:[3.2, 2.9],ang:[14, -10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('jab',30.423,33.521,'puff','golden',[0,1.25,0.4],{r:[4.8, 4.1],ang:[-22, 12],h:[1.55, 1.35],fov:[42, 40]},{dof:8}),
 SH('closer',33.521,35.493,'coyote','golden',[0,1.25,0.4],{r:[3.3, 3.0],ang:[16, -8],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('sinus',35.493,38.873,'sinus','indoor',[0,1.25,0.4],{r:[6.4, 5.5],ang:[-18, 12],h:[1.95, 1.7],fov:[44, 42]},{dof:6}),
 SH('jet',38.873,42.254,'jet','golden',[0,1.25,0.4],{r:[6.6, 5.6],ang:[26, -8],h:[1.9, 1.6],fov:[45, 43]},{dof:6}),
 SH('fivefeet',42.254,44.507,'jet','day',[0,1.25,0.4],{r:[3.2, 2.9],ang:[-14, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('metres',44.507,47.606,'jet','day',[0,1.25,0.4],{r:[5.0, 4.2],ang:[20, -14],h:[1.6, 1.35],fov:[43, 41]},{dof:7}),
 SH('autohem',47.606,50.986,'sinus','indoor',[0,1.25,0.4],{r:[6.2, 5.3],ang:[-24, 10],h:[1.9, 1.65],fov:[44, 42]},{dof:6}),
 SH('deliberate',50.986,52.958,'sinus','indoor',[0,1.25,0.4],{r:[3.1, 2.8],ang:[14, -8],h:[1.65, 1.55],fov:[39, 37]},{dof:11}),
 SH('canids',52.958,56.056,'coyote','day',[0,1.25,0.4],{r:[6.0, 5.1],ang:[-20, 12],h:[1.85, 1.55],fov:[44, 42]},{dof:6}),
 SH('foul',56.056,59.437,'coyote','golden',[0,1.25,0.4],{r:[4.4, 3.8],ang:[24, -10],h:[1.6, 1.4],fov:[42, 40]},{dof:8}),
 SH('quit',59.437,61.408,'coyote','golden',[0,1.25,0.4],{r:[3.4, 3.0],ang:[-16, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('survival',61.408,64.225,'desert','day',[0,1.25,0.4],{r:[6.8, 5.7],ang:[20, -12],h:[2.0, 1.7],fov:[44, 42]},{dof:5}),
 SH('notevery',64.225,66.479,'map','day',[0,1.25,0.4],{r:[7.6, 6.6],ang:[-22, 10],h:[2.3, 1.9],fov:[46, 44]},{dof:4}),
 SH('some',66.479,68.451,'map','day',[0,1.25,0.4],{r:[3.2, 2.9],ang:[16, -8],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('eight',68.451,71.549,'map','golden',[0,1.25,0.4],{r:[6.6, 5.7],ang:[-18, 12],h:[2.0, 1.75],fov:[44, 42]},{dof:6}),
 SH('ants',71.549,74.93,'ants','day',[0,1.25,0.4],{r:[6.4, 5.5],ang:[22, -12],h:[1.9, 1.6],fov:[44, 42]},{dof:6}),
 SH('daily',74.93,76.901,'ants','day',[0,1.25,0.4],{r:[3.2, 2.9],ang:[-14, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('seventy',76.901,80.282,'ants','golden',[0,1.25,0.4],{r:[5.2, 4.4],ang:[20, -10],h:[1.7, 1.45],fov:[43, 41]},{dof:7}),
 SH('plasma',80.282,83.662,'sinus','indoor',[0,1.25,0.4],{r:[6.2, 5.3],ang:[-20, 12],h:[1.9, 1.65],fov:[44, 42]},{dof:6}),
 SH('fireants',83.662,87.042,'ants','golden',[0,1.25,0.4],{r:[6.4, 5.5],ang:[24, -12],h:[1.95, 1.65],fov:[44, 42]},{dof:6}),
 SH('losing',87.042,89.014,'ants','day',[0,1.25,0.4],{r:[3.3, 3.0],ang:[-16, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('threatened',89.014,92.394,'status','day',[0,1.25,0.4],{r:[6.2, 5.3],ang:[18, -10],h:[1.95, 1.65],fov:[44, 42]},{dof:6}),
 SH('leastconcern',92.394,95.493,'status','golden',[0,1.25,0.4],{r:[3.4, 3.0],ang:[-14, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('respect',95.493,98.873,'status','golden',[0,1.25,0.4],{r:[5.8, 5.0],ang:[20, -12],h:[1.85, 1.6],fov:[43, 41]},{dof:6}),
 SH('antpower',98.873,100.563,'callback','golden',[0,1.25,0.4],{r:[3.3, 3.0],ang:[-16, 12],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('cta',100.563,103.38,'callback','day',[0,1.25,0.4],{r:[5.8, 6.6],ang:[-16, 10],h:[1.7, 1.9],fov:[42, 44]},{dof:6}),
];
export const shotAt=f=>SHOTS.find(s=>f>=s.a&&f<=s.b)||SHOTS[SHOTS.length-1];
const focusOf=S=>[SETX[S.set]+S.focus[0],S.focus[1],S.focus[2]];
function camRaw(S,f){const t=smooth(clamp((f-S.a)/Math.max(1,S.b-S.a)));const F=focusOf(S),c=S.cam;
 const r=lerp(c.r[0],c.r[1],t),ang=lerp(c.ang[0],c.ang[1],t)*Math.PI/180,h=lerp(c.h[0],c.h[1],t);
 const drift=Math.sin(f*0.021)*0.05,bob=Math.sin(f*0.017+1.3)*0.035;
 return{pos:[F[0]+Math.sin(ang)*r+drift,h+bob,F[2]+Math.cos(ang)*r],
  look:[F[0]+Math.sin(f*0.013)*0.04,F[1]+Math.sin(f*0.019)*0.02,F[2]],
  fov:lerp(c.fov[0],c.fov[1],t),roll:lerp((c.roll||[0,0])[0],(c.roll||[0,0])[1],t)+Math.sin(f*0.015)*0.7,shadowAt:F};}
export const camAt=f=>{const S=shotAt(f),i=SHOTS.indexOf(S),c=camRaw(S,f);const TRANS=12;
 if(i>0&&f-S.a<TRANS){const p=camRaw(SHOTS[i-1],SHOTS[i-1].b),t=smooth((f-S.a+1)/TRANS);
  const arcPos=lerp3(p.pos,c.pos,t);arcPos[1]+=Math.sin(t*Math.PI)*4.5;
  const arcLook=lerp3(p.look,c.look,t);const w=Math.pow(Math.sin(t*Math.PI),0.7);
  arcLook[0]=arcLook[0]*(1-w)+arcPos[0]*w;arcLook[1]=arcLook[1]*(1-w);arcLook[2]=arcLook[2]*(1-w)+(arcPos[2]+3)*w;
  return{pos:arcPos,look:arcLook,fov:lerp(p.fov,c.fov,t)+Math.sin(t*Math.PI)*14,roll:lerp(p.roll,c.roll,t)+Math.sin(t*Math.PI)*4,shadowAt:lerp3(p.shadowAt,c.shadowAt,t),whip:Math.sin(t*Math.PI)};}
 return c;};
export const dofAt=f=>{const S=shotAt(f),C=camAt(f),F=focusOf(S);
 return{focus:Math.hypot(C.pos[0]-F[0],C.pos[1]-F[1],C.pos[2]-F[2]),cinf:C.whip?0:(S.dof??5),near:1};};
export const worldAt=f=>{const S=shotAt(f);return{shot:S.id,set:S.set,t:f/FPS,lt:(f-S.a)/FPS,k:clamp((f-S.a)/Math.max(1,S.b-S.a))};};
// cast baru: Mara hero field researcher, Ben peragu, Dr. Rangi? -> researcher generik (voice mayor/alan)
const HERO={hat:'straw',outfit:'vest',top:'#c86a2e',pants:'#5c4a34',shoes:'#2b2118'};
const SKEP={hat:'beanie',hatCol:'#e0a81c',outfit:'tee',top:'#e8762b',pants:'#2e3a5c',glasses:'round',shoes:'#333'};
const DOC={hairStyle:'bun',hair:'#3a2a22',outfit:'lab',shirt:'#8dbbe4',pants:'#333a4a',shoes:'#2b2118'};
const EXTRAS=[
 {hairStyle:'long',hair:'#4a2c1c',outfit:'tee',top:'#e86a9a',pants:'#3b5b9a'},
 {hairStyle:'curly',hair:'#241a14',outfit:'overalls',top:'#f2b733',pants:'#5d86b8'},
 {hat:'straw',outfit:'tee',top:'#4f9a5c',pants:'#8a6a42'},
 {hat:'hardhat',hatCol:'#f5c02e',outfit:'vest',top:'#5c6b7a',pants:'#3b3f52'},
 {hairStyle:'pigtails',hair:'#8a4a22',outfit:'tee',top:'#3fa8d8',pants:'#e86a9a'},
 {hat:'cap',hatCol:'#2e5aa8',outfit:'tee',top:'#f2f0ea',pants:'#3b3f52'},
];
function actor(T,f,outfit,who,set,dx,dz,o={}){const seed=o.seed??3;const talk=who?talkAt(who,f):0;
 const bob=o.bob??Math.abs(Math.sin(f*0.09+seed*2.1))*0.018;
 const opts={expr:o.expr||'neutral',look:o.look??0,L:o.L||'hang',R:o.R||'hang',
  headTilt:q(o.tilt??Math.sin(f*0.05+seed)*2.2,1),blink:o.blink??blinkAt(f,seed),
  talk,pose:o.pose||'stand',walk:o.walk,squash:o.squash||0,weight:1.38};
 const key=JSON.stringify([outfit,opts,o.flip||0]);
 return{key,x:SETX[set]+dx,y:(o.ground??0)+bob+(o.yOff||0),z:dz,s:o.s||1,ground:o.ground??0,roll:o.roll||0,order:o.order||2,tint:o.tint,
  draw:p=>{const g=p.g;g.translate(300,978);g.scale((o.flip?-1:1)*1.32,1.32);T.rick(g,outfit,opts);}};}
const gest=(f,a,b,speed=0.16,ph=0)=>({a,b,t:q(0.5+0.5*Math.sin(f*speed+ph),1)});
// speaker besar: shot close r<=3.6 speaker di tengah; shot lebar duo + extras
const SPEAKER={"hook": "hero", "realq": "skep", "toad": "hero", "because": "hero", "cannons": "skep", "meet": "hero", "home": "doc", "freeze": "hero", "dragon": "skep", "flat": "hero", "puff": "hero", "bite": "skep", "jab": "hero", "closer": "skep", "sinus": "hero", "jet": "hero", "fivefeet": "skep", "metres": "hero", "autohem": "hero", "deliberate": "skep", "canids": "doc", "foul": "hero", "quit": "skep", "survival": "hero", "notevery": "hero", "some": "skep", "eight": "hero", "ants": "hero", "daily": "skep", "seventy": "hero", "plasma": "doc", "fireants": "hero", "losing": "skep", "threatened": "hero", "leastconcern": "skep", "respect": "hero", "antpower": "skep", "cta": "hero"};
function castAt(S,f){const A=[];const sp=SPEAKER[S.id]||'hero';
 const push=(kind,dx,dz,o={})=>A.push([kind,dx,dz,o]);
 const close=S.cam.r[0]<=3.7;
 if(close){push(sp,-0.42,0.9,{expr:sp==='skep'?'shock':'grin',R:'holdUp',L:gest(f,'hang','point',0.14),look:0.2,s:1.05});
   push(sp==='hero'?'skep':'hero',sp==='hero'?1.15:-1.15,0.1,{expr:'shock',L:'mouth',s:0.9,look:sp==='hero'?-0.5:0.5});}
 else{push('hero',-0.85,0.55,{expr:'grin',R:'holdUp',L:gest(f,'hang','point',0.14),look:0.45});
   push('skep',0.95,0.35,{expr:sp==='skep'?'shock':'think',L:sp==='skep'?'mouth':'chin',R:'hip',look:-0.5,s:0.96});
   if(sp==='doc')push('doc',0.05,-0.55,{expr:'smile',R:'hold',L:'point',s:0.98});
   push('ex0',-2.2,-0.7,{expr:'laugh',R:'wave',s:0.92,bob:Math.abs(Math.sin(f*0.24))*0.05});
   push('ex2',2.25,-0.8,{expr:'grin',L:'wave',s:0.92,bob:Math.abs(Math.sin(f*0.26+1))*0.05});
   if(['home','eight','cta','meet','threatened'].includes(S.id)){push('ex3',-3.2,-1.4,{expr:'smile',R:'thumb',s:0.9});push('ex4',3.25,-1.5,{expr:'laugh',L:'up',R:'up',s:0.9,bob:Math.abs(Math.sin(f*0.3))*0.06});}}
 return A;}
const OUTFIT_OF=k=>k==='hero'?HERO:k==='skep'?SKEP:k==='doc'?DOC:EXTRAS[+k.slice(2)%EXTRAS.length];
const WHO_OF=k=>k==='hero'?'hero':k==='skep'?'skeptic':k==='doc'?'mayor':null;
export const actorsAt=(f,T)=>{const S=shotAt(f);return castAt(S,f).map(([kind,dx,dz,o],i)=>actor(T,f,OUTFIT_OF(kind),WHO_OF(kind),S.set,dx,dz,{seed:3+i*7,...o}));};
const HELD={hook:['magnifier','hero','R','holdUp'],meet:['notebook','hero','R','holdUp'],dragon:['magnifier','skep','R','holdUp'],flat:['ruler','hero','R','holdUp'],sinus:['notebook','hero','R','holdUp'],autohem:['notebook','hero','R','holdUp'],plasma:['notebook','doc','R','hold'],respect:['camera','hero','R','holdUp'],cta:['magnifier','hero','R','holdUp']};
const HAND={holdUp:[0.30,1.28],hold:[0.11,1.08],point:[0.55,1.32],up:[0.30,1.78],hang:[0.34,0.92]};
export const heldAt=f=>{const S=shotAt(f),h=HELD[S.id];if(!h)return null;
 const cast=castAt(S,f).find(([kind])=>kind===h[1]);if(!cast)return null;
 const[,dx,dz,o]=cast,[hx,hy]=HAND[h[3]]||HAND.holdUp;
 return{prop:h[0],x:SETX[S.set]+dx,z:dz,ground:o.ground??0,s:o.s||1,side:h[2]==='R'?1:-1,hx,hy};};
const FX=(key,draw,pos,s,extra={})=>({key,draw,x:pos[0],y:pos[1],z:pos[2],s,blob:false,shadow:false,order:5,...extra});
export const fxAt=(f,T)=>{const S=shotAt(f),X=SETX[S.set],out=[];
 if(['hook','jet','antpower','cta'].includes(S.id))for(let i=0;i<5;i++){const t=((f*0.02+i/5)%1),a=i*2.4+f*0.01;
  out.push(FX('star'+q(t,1),p=>T.fxStars(p,t),[X+Math.cos(a)*1.7,2.2+Math.sin(t*6.28)*0.5,0.2+Math.sin(a)*0.7],0.34));}
 return out;};
