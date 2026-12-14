// Video 308 squeaky-shoes — Ricks kit bean-head kartu, dunia 3D inked, camera flight kontinu.
// TANPA MUSIK. Caption Anton besar 0,00 dtk. WORDS diisi dari work/words.json oleh setup307.py.
export const FPS = 30, TOTAL = 3123; // 103.38 dtk
export const SETX = { market:0, street:60, bakery:120, market2:180, workshop:240, street2:300, workshop2:360, street3:420, workshop3:480, queue:540, silent:600, aunties:660, square:720, party:780, bakery2:840, museum:900, callback:960 };
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const smooth=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10);};
const lerp=(a,b,t)=>a+(b-a)*t, lerp3=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const q=(x,n=2)=>Math.round(x*10**n)/10**n;
export const WORDS = [["hero", 0.0, 0.122], ["hero", 0.122, 0.243], ["hero", 0.243, 0.669], ["hero", 0.669, 0.973], ["hero", 0.973, 1.338], ["hero", 1.338, 1.52], ["hero", 1.52, 1.824], ["hero", 1.824, 2.067], ["hero", 2.067, 2.371], ["hero", 2.371, 2.736], ["hero", 2.736, 3.101], ["skeptic", 3.099, 3.382], ["skeptic", 3.382, 3.524], ["skeptic", 3.524, 4.091], ["skeptic", 4.091, 4.233], ["skeptic", 4.233, 4.587], ["skeptic", 4.587, 4.8], ["skeptic", 4.8, 4.941], ["skeptic", 4.941, 5.366], ["skeptic", 5.366, 5.65], ["hero", 5.634, 5.856], ["hero", 5.856, 6.078], ["hero", 6.078, 6.41], ["hero", 6.41, 6.632], ["hero", 6.632, 6.854], ["hero", 6.854, 7.131], ["hero", 7.131, 7.353], ["hero", 7.353, 7.852], ["hero", 7.852, 8.407], ["hero", 8.407, 8.573], ["hero", 8.573, 8.74], ["hero", 8.732, 9.067], ["hero", 9.067, 9.258], ["hero", 9.258, 9.736], ["hero", 9.736, 9.832], ["hero", 9.832, 10.31], ["hero", 10.31, 10.789], ["hero", 10.789, 10.884], ["hero", 10.884, 11.076], ["hero", 11.076, 11.411], ["hero", 11.411, 11.602], ["hero", 11.602, 11.889], ["mayor", 11.831, 12.074], ["mayor", 12.074, 12.398], ["mayor", 12.398, 12.641], ["mayor", 12.641, 13.046], ["mayor", 13.046, 13.288], ["mayor", 13.288, 13.612], ["mayor", 13.612, 14.098], ["mayor", 14.098, 14.503], ["mayor", 14.503, 14.827], ["mayor", 14.827, 15.313], ["mayor", 15.313, 15.636], ["skeptic", 14.93, 15.02], ["skeptic", 15.02, 15.2], ["skeptic", 15.2, 15.559], ["skeptic", 15.559, 15.694], ["skeptic", 15.694, 16.009], ["skeptic", 16.009, 16.413], ["skeptic", 16.413, 16.593], ["skeptic", 16.593, 16.997], ["skeptic", 16.997, 17.402], ["skeptic", 17.402, 17.761], ["hero", 17.746, 17.975], ["hero", 17.975, 18.434], ["hero", 18.434, 18.778], ["hero", 18.778, 19.007], ["hero", 19.007, 19.523], ["hero", 19.523, 19.638], ["hero", 19.638, 19.867], ["hero", 19.867, 20.096], ["hero", 20.096, 20.44], ["hero", 20.44, 20.612], ["hero", 20.612, 20.841], ["mayor", 20.845, 21.028], ["mayor", 21.028, 21.334], ["mayor", 21.334, 21.7], ["mayor", 21.7, 22.006], ["mayor", 22.006, 22.25], ["mayor", 22.25, 22.433], ["mayor", 22.433, 22.861], ["mayor", 22.861, 23.105], ["hero", 23.099, 23.233], ["hero", 23.233, 23.367], ["hero", 23.367, 23.636], ["hero", 23.636, 23.837], ["hero", 23.837, 24.105], ["hero", 24.105, 24.508], ["hero", 24.508, 24.977], ["hero", 24.977, 25.312], ["hero", 25.312, 25.447], ["hero", 25.447, 25.715], ["hero", 25.715, 26.184], ["skeptic", 26.197, 26.519], ["skeptic", 26.519, 26.948], ["skeptic", 26.948, 27.162], ["skeptic", 27.162, 27.27], ["skeptic", 27.27, 27.699], ["skeptic", 27.699, 27.806], ["skeptic", 27.806, 28.235], ["skeptic", 28.235, 28.449], ["hero", 28.451, 28.882], ["hero", 28.882, 29.252], ["hero", 29.252, 29.622], ["hero", 29.622, 29.806], ["hero", 29.806, 30.114], ["hero", 30.114, 30.361], ["hero", 30.361, 30.484], ["hero", 30.484, 30.854], ["hero", 30.854, 31.038], ["hero", 31.038, 31.285], ["hero", 31.268, 31.49], ["hero", 31.49, 31.989], ["hero", 31.989, 32.266], ["hero", 32.266, 32.654], ["hero", 32.654, 32.987], ["hero", 32.987, 33.098], ["hero", 33.098, 33.319], ["hero", 33.319, 33.597], ["hero", 33.597, 33.763], ["hero", 33.763, 34.096], ["hero", 34.096, 34.373], ["skeptic", 34.366, 34.692], ["skeptic", 34.692, 34.963], ["skeptic", 34.963, 35.181], ["skeptic", 35.181, 35.506], ["skeptic", 35.506, 35.995], ["skeptic", 35.995, 36.538], ["skeptic", 36.538, 36.701], ["skeptic", 36.701, 36.864], ["hero", 36.62, 36.72], ["hero", 36.72, 36.97], ["hero", 36.97, 37.32], ["hero", 37.32, 37.571], ["hero", 37.571, 37.771], ["hero", 37.771, 37.971], ["hero", 37.971, 38.171], ["hero", 38.171, 38.321], ["hero", 38.321, 39.122], ["hero", 39.122, 39.422], ["hero", 39.422, 39.722], ["mayor", 39.718, 40.171], ["mayor", 40.171, 40.43], ["mayor", 40.43, 40.818], ["mayor", 40.818, 41.335], ["mayor", 41.335, 41.594], ["mayor", 41.594, 41.723], ["mayor", 41.723, 41.918], ["mayor", 41.918, 42.112], ["mayor", 42.112, 42.37], ["mayor", 42.37, 42.5], ["mayor", 42.5, 42.888], ["mayor", 42.888, 43.147], ["skeptic", 43.099, 43.371], ["skeptic", 43.371, 43.643], ["skeptic", 43.643, 43.846], ["skeptic", 43.846, 43.982], ["skeptic", 43.982, 44.662], ["skeptic", 44.662, 44.934], ["skeptic", 44.934, 45.07], ["skeptic", 45.07, 45.341], ["hero", 45.352, 45.521], ["hero", 45.521, 45.97], ["hero", 45.97, 46.307], ["hero", 46.307, 46.701], ["hero", 46.701, 47.094], ["hero", 47.094, 47.263], ["hero", 47.263, 47.431], ["hero", 47.431, 47.6], ["hero", 47.6, 47.937], ["hero", 47.937, 48.162], ["skeptic", 48.169, 48.319], ["skeptic", 48.319, 48.52], ["skeptic", 48.52, 48.721], ["skeptic", 48.721, 48.921], ["skeptic", 48.921, 49.022], ["skeptic", 49.022, 49.523], ["skeptic", 49.523, 50.025], ["skeptic", 50.025, 50.526], ["hero", 50.423, 50.705], ["hero", 50.705, 51.082], ["hero", 51.082, 51.506], ["hero", 51.506, 51.788], ["hero", 51.788, 52.118], ["hero", 52.118, 52.306], ["hero", 52.306, 52.448], ["hero", 52.448, 52.683], ["hero", 52.683, 52.965], ["hero", 52.965, 53.295], ["mayor", 53.239, 53.35], ["mayor", 53.35, 53.572], ["mayor", 53.572, 53.905], ["mayor", 53.905, 54.071], ["mayor", 54.071, 54.515], ["mayor", 54.515, 54.959], ["mayor", 54.959, 55.459], ["mayor", 55.459, 55.681], ["hero", 55.493, 55.727], ["hero", 55.727, 55.902], ["hero", 55.902, 56.194], ["hero", 56.194, 56.603], ["hero", 56.603, 57.012], ["hero", 57.012, 57.479], ["hero", 57.479, 57.654], ["hero", 57.654, 57.829], ["hero", 57.829, 58.063], ["hero", 58.063, 58.355], ["hero", 58.355, 58.589], ["skeptic", 58.592, 58.978], ["skeptic", 58.978, 59.46], ["skeptic", 59.46, 59.605], ["skeptic", 59.605, 59.895], ["skeptic", 59.895, 60.281], ["skeptic", 60.281, 60.666], ["skeptic", 60.666, 60.763], ["skeptic", 60.763, 60.908], ["hero", 60.845, 61.024], ["hero", 61.024, 61.248], ["hero", 61.248, 61.517], ["hero", 61.517, 61.741], ["hero", 61.741, 61.92], ["hero", 61.92, 62.368], ["hero", 62.368, 62.726], ["hero", 62.726, 63.174], ["hero", 63.174, 63.487], ["hero", 63.487, 63.666], ["mayor", 63.662, 63.785], ["mayor", 63.785, 64.092], ["mayor", 64.092, 64.338], ["mayor", 64.338, 64.646], ["mayor", 64.646, 65.015], ["mayor", 65.015, 65.384], ["mayor", 65.384, 65.753], ["mayor", 65.753, 65.999], ["skeptic", 65.915, 66.015], ["skeptic", 66.015, 66.315], ["skeptic", 66.315, 66.566], ["skeptic", 66.566, 66.766], ["skeptic", 66.766, 67.016], ["skeptic", 67.016, 67.517], ["skeptic", 67.517, 67.867], ["skeptic", 67.867, 68.167], ["skeptic", 68.167, 68.267], ["skeptic", 68.267, 68.768], ["skeptic", 68.768, 69.018], ["hero", 69.014, 69.358], ["hero", 69.358, 69.505], ["hero", 69.505, 69.8], ["hero", 69.8, 69.947], ["hero", 69.947, 70.291], ["hero", 70.291, 70.635], ["hero", 70.635, 71.077], ["hero", 71.077, 71.273], ["hero", 71.268, 71.373], ["hero", 71.373, 71.478], ["hero", 71.478, 71.898], ["hero", 71.898, 72.213], ["hero", 72.213, 72.895], ["hero", 72.895, 73.157], ["hero", 73.157, 73.525], ["hero", 73.525, 73.63], ["hero", 73.63, 73.945], ["hero", 73.945, 74.154], ["hero", 74.154, 74.364], ["skeptic", 74.366, 75.055], ["skeptic", 75.055, 75.32], ["skeptic", 75.32, 75.638], ["skeptic", 75.638, 75.85], ["skeptic", 75.85, 75.956], ["skeptic", 75.956, 76.168], ["skeptic", 76.168, 76.433], ["skeptic", 76.433, 76.645], ["hero", 76.62, 76.858], ["hero", 76.858, 77.214], ["hero", 77.214, 77.63], ["hero", 77.63, 77.867], ["hero", 77.867, 78.105], ["hero", 78.105, 78.283], ["hero", 78.283, 78.699], ["hero", 78.699, 78.936], ["hero", 78.936, 79.115], ["hero", 79.115, 79.412], ["hero", 79.412, 79.709], ["mayor", 79.718, 79.823], ["mayor", 79.823, 80.397], ["mayor", 80.397, 80.711], ["mayor", 80.711, 80.868], ["mayor", 80.868, 80.972], ["mayor", 80.972, 81.495], ["mayor", 81.495, 81.808], ["mayor", 81.808, 82.174], ["skeptic", 81.972, 82.149], ["skeptic", 82.149, 82.414], ["skeptic", 82.414, 82.679], ["skeptic", 82.679, 83.297], ["skeptic", 83.297, 83.651], ["skeptic", 83.651, 83.916], ["skeptic", 83.916, 84.093], ["skeptic", 84.093, 84.269], ["skeptic", 84.269, 84.446], ["skeptic", 84.446, 84.623], ["skeptic", 84.623, 85.064], ["hero", 85.07, 85.242], ["hero", 85.242, 85.528], ["hero", 85.528, 85.871], ["hero", 85.871, 86.272], ["hero", 86.272, 86.615], ["hero", 86.615, 86.844], ["hero", 86.844, 87.016], ["hero", 87.016, 87.188], ["hero", 87.188, 87.417], ["hero", 87.417, 87.874], ["mayor", 87.887, 88.387], ["mayor", 88.387, 88.738], ["mayor", 88.738, 89.138], ["mayor", 89.138, 89.438], ["mayor", 89.438, 89.539], ["mayor", 89.539, 89.689], ["mayor", 89.689, 89.989], ["mayor", 89.989, 90.339], ["skeptic", 90.141, 90.248], ["skeptic", 90.248, 90.676], ["skeptic", 90.676, 90.837], ["skeptic", 90.837, 91.051], ["skeptic", 91.051, 91.318], ["skeptic", 91.318, 91.533], ["skeptic", 91.533, 91.961], ["skeptic", 91.961, 92.389], ["hero", 92.394, 92.496], ["hero", 92.496, 92.802], ["hero", 92.802, 93.107], ["hero", 93.107, 93.362], ["hero", 93.362, 93.668], ["hero", 93.668, 93.974], ["hero", 93.974, 94.28], ["hero", 94.28, 94.738], ["hero", 94.738, 94.942], ["hero", 94.942, 95.299], ["hero", 95.299, 95.503], ["mayor", 95.493, 95.679], ["mayor", 95.679, 96.113], ["mayor", 96.113, 96.423], ["mayor", 96.423, 96.609], ["mayor", 96.609, 96.981], ["mayor", 96.981, 97.229], ["mayor", 97.229, 97.663], ["mayor", 97.663, 97.911], ["mayor", 97.911, 98.097], ["mayor", 98.097, 98.345], ["mayor", 98.345, 98.593], ["skeptic", 98.592, 98.84], ["skeptic", 98.84, 98.964], ["skeptic", 98.964, 99.274], ["skeptic", 99.274, 99.77], ["skeptic", 99.77, 100.204], ["skeptic", 100.204, 100.328], ["skeptic", 100.328, 100.452], ["skeptic", 100.452, 100.824], ["hero", 100.845, 101.266], ["hero", 101.266, 101.507], ["hero", 101.507, 102.048], ["hero", 102.048, 102.289], ["hero", 102.289, 102.47], ["hero", 102.47, 102.77], ["hero", 102.77, 102.951], ["hero", 102.951, 103.372], ["hero", 103.372, 103.673]];
const talkAt=(who,f)=>{const t=f/FPS;for(const w of WORDS){if(w[0]!==who)continue;if(t>=w[1]&&t<=w[2])return ((t-w[1])*9)%1<0.55?1:0.25;if(w[1]>t)break;}return 0;};
const blinkAt=(f,seed)=>{const per=41+(seed*17)%29,ph=(f+seed*13)%per;return ph<3?1:0;};
export const LIGHTS={
 day:{az:135,el:48,sky:'#c4d6f2',ground:'#5c6a42',hemi:1.02,sun:'#fff1dc',sunI:2.25,fog:'#cadcf0',fogNear:55,fogFar:420,skyTop:'#3f80d4',skyHor:'#c3daf2',sat:1.12,vig:0.27,shadowExt:15,rimI:1.15,bounceI:0.42,gainN:1.0},
 forest:{az:110,el:42,sky:'#bfe0c8',ground:'#3e5230',hemi:1.05,sun:'#ffe9b8',sunI:2.3,fog:'#b8d8bc',fogNear:45,fogFar:380,skyTop:'#4a90c8',skyHor:'#d8ecc8',sat:1.14,vig:0.3,shadowExt:14,rimI:1.25,bounceI:0.45},
 golden:{az:25,el:22,sky:'#b8a8d8',ground:'#5c4a34',hemi:0.98,sun:'#ffb46c',sunI:2.45,fog:'#f0c49c',fogNear:50,fogFar:400,skyTop:'#6f7fc0',skyHor:'#ffc98e',sunDisc:'#fff0c8',sunSize:0.0035,sat:1.12,vig:0.3,shadowExt:15,rimI:1.25,bounceI:0.45,gainN:1.09},
 indoor:{az:120,el:55,sky:'#ffe6c4',ground:'#6a5a42',hemi:0.94,sun:'#ffe2b8',sunI:1.8,fog:'#e2d4ba',fogNear:42,fogFar:340,skyTop:'#6f87b4',skyHor:'#e6d2ac',sat:1.08,vig:0.29,shadowExt:11,rimI:0.95,bounceI:0.55,gainN:0.86},
 night:{az:200,el:40,sky:'#7a8ac8',ground:'#2e3a34',hemi:1.12,sun:'#b8c8ff',sunI:1.95,fog:'#4a5a8a',fogNear:38,fogFar:320,skyTop:'#243060',skyHor:'#6a7ab8',sat:1.16,vig:0.3,shadowExt:14,rimI:1.35,rim:'#9ad5ff',bounceI:0.4,bounce:'#ffb46c'},
};
LIGHTS.museum={...LIGHTS.indoor,gainN:0.77};
export const lightFor=S=>({...LIGHTS[S.light]});
export const TRANS=20;
const hexRgb=h=>{h=(h||'#000000').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16));};
const rgbHex=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const COLKEYS=['sky','ground','sun','fog','skyTop','skyHor','sunDisc','rim','bounce'];
export function lightAt(f){const S=shotAt(f),i=SHOTS.indexOf(S),cur=lightFor(S);
 if(i===0||f-S.a>=TRANS)return cur;
 const prev=lightFor(SHOTS[i-1]);if(SHOTS[i-1].light===S.light)return cur;
 const t=smooth((f-S.a+1)/TRANS),out={...cur};
 for(const k of Object.keys(cur)){if(COLKEYS.includes(k))out[k]=rgbHex(hexRgb(prev[k]).map((v,j)=>lerp(v,hexRgb(cur[k])[j],t)));
  else if(typeof cur[k]==='number')out[k]=lerp(prev[k]??cur[k],cur[k],t);}
 if(prev.sunDisc&&!cur.sunDisc)out.sunDisc=rgbHex(hexRgb(prev.sunDisc).map(v=>v*(1-t)));
 return out;}
const SH=(id,a,b,set,light,focus,cam,extra={})=>({id,a:Math.round(a*FPS),b:Math.round(b*FPS)-1,set,light,focus,cam,...extra});
// 37 shot = 37 baris, median ~2,37 dtk, 9 sub-lokasi, sudut berganti tiap shot
export const SHOTS=[
 SH('hook',0.0,3.099,'market','golden',[0,1.25,0.4],{r:[3.6, 4.1],ang:[-18, 8],h:[1.7, 1.5],fov:[41, 43]},{dof:7}),
 SH('nonsense',3.099,5.634,'market','golden',[0,1.25,0.4],{r:[3.1, 2.8],ang:[16, -8],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('confessed',5.634,8.732,'market','day',[0,1.25,0.4],{r:[5.2, 4.4],ang:[-26, 10],h:[1.5, 1.25],fov:[44, 42]},{dof:6}),
 SH('because',8.732,11.831,'street','day',[0,1.25,0.4],{r:[6.4, 5.6],ang:[20, -12],h:[1.9, 1.6],fov:[44, 42]},{dof:6}),
 SH('tinyfib',11.831,14.93,'bakery','day',[0,1.25,0.4],{r:[3.2, 2.9],ang:[-14, 10],h:[1.65, 1.55],fov:[39, 37]},{dof:11}),
 SH('cake',14.93,17.746,'bakery','golden',[0,1.25,0.4],{r:[7.2, 6.2],ang:[-24, 12],h:[2.3, 1.8],fov:[45, 43]},{dof:5}),
 SH('bigger',17.746,20.845,'bakery','day',[0,1.25,0.4],{r:[8.2, 7.0],ang:[18, -6],h:[2.4, 2.0],fov:[46, 44]},{dof:4}),
 SH('market_heard',20.845,23.099,'market2','day',[0,1.25,0.4],{r:[6.8, 5.8],ang:[28, -14],h:[2.0, 1.7],fov:[44, 42]},{dof:6}),
 SH('milo',23.099,26.197,'workshop','indoor',[0,1.25,0.4],{r:[3.1, 2.8],ang:[-16, 10],h:[1.65, 1.55],fov:[39, 37]},{dof:11}),
 SH('business',26.197,28.451,'workshop','indoor',[0,1.25,0.4],{r:[4.6, 4.0],ang:[22, -10],h:[1.55, 1.35],fov:[43, 41]},{dof:8}),
 SH('exactly',28.451,31.268,'workshop','indoor',[0,1.25,0.4],{r:[5.6, 4.7],ang:[-28, 8],h:[1.7, 1.4],fov:[44, 42]},{dof:7}),
 SH('silentbiz',31.268,34.366,'street2','golden',[0,1.25,0.4],{r:[3.2, 2.9],ang:[14, -10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('profitable',34.366,36.62,'street2','day',[0,1.25,0.4],{r:[4.8, 4.1],ang:[-22, 12],h:[1.55, 1.35],fov:[42, 40]},{dof:8}),
 SH('soles',36.62,39.718,'workshop2','indoor',[0,1.25,0.4],{r:[3.3, 3.0],ang:[16, -8],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('careful',39.718,43.099,'workshop2','indoor',[0,1.25,0.4],{r:[6.4, 5.5],ang:[-18, 12],h:[1.95, 1.7],fov:[44, 42]},{dof:6}),
 SH('rent',43.099,45.352,'street3','day',[0,1.25,0.4],{r:[6.6, 5.6],ang:[26, -8],h:[1.9, 1.6],fov:[45, 43]},{dof:6}),
 SH('toecap',45.352,48.169,'street3','golden',[0,1.25,0.4],{r:[3.2, 2.9],ang:[-14, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('waterproof',48.169,50.423,'workshop3','indoor',[0,1.25,0.4],{r:[5.0, 4.2],ang:[20, -14],h:[1.6, 1.35],fov:[43, 41]},{dof:7}),
 SH('orders',50.423,53.239,'queue','day',[0,1.25,0.4],{r:[6.2, 5.3],ang:[-24, 10],h:[1.9, 1.65],fov:[44, 42]},{dof:6}),
 SH('research',53.239,55.493,'queue','golden',[0,1.25,0.4],{r:[3.1, 2.8],ang:[14, -8],h:[1.65, 1.55],fov:[39, 37]},{dof:11}),
 SH('peaceful',55.493,58.592,'silent','day',[0,1.25,0.4],{r:[6.0, 5.1],ang:[-20, 12],h:[1.85, 1.55],fov:[44, 42]},{dof:6}),
 SH('suspects',58.592,60.845,'silent','day',[0,1.25,0.4],{r:[4.4, 3.8],ang:[24, -10],h:[1.6, 1.4],fov:[42, 40]},{dof:8}),
 SH('suspicious',60.845,63.662,'silent','golden',[0,1.25,0.4],{r:[3.4, 3.0],ang:[-16, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('assume',63.662,65.915,'aunties','day',[0,1.25,0.4],{r:[6.8, 5.7],ang:[20, -12],h:[2.0, 1.7],fov:[44, 42]},{dof:5}),
 SH('aunties',65.915,69.014,'aunties','golden',[0,1.25,0.4],{r:[7.6, 6.6],ang:[-22, 10],h:[2.3, 1.9],fov:[46, 44]},{dof:4}),
 SH('fashion',69.014,71.268,'aunties','day',[0,1.25,0.4],{r:[3.2, 2.9],ang:[16, -8],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('truthtap',71.268,74.366,'square','golden',[0,1.25,0.4],{r:[6.6, 5.7],ang:[-18, 12],h:[2.0, 1.75],fov:[44, 42]},{dof:6}),
 SH('dance',74.366,76.62,'square','day',[0,1.25,0.4],{r:[6.4, 5.5],ang:[22, -12],h:[1.9, 1.6],fov:[44, 42]},{dof:6}),
 SH('truth',76.62,79.718,'square','golden',[0,1.25,0.4],{r:[3.2, 2.9],ang:[-14, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('celebration',79.718,81.972,'party','golden',[0,1.25,0.4],{r:[5.2, 4.4],ang:[20, -10],h:[1.7, 1.45],fov:[43, 41]},{dof:7}),
 SH('atecake',81.972,85.07,'party','day',[0,1.25,0.4],{r:[6.2, 5.3],ang:[-20, 12],h:[1.9, 1.65],fov:[44, 42]},{dof:6}),
 SH('cheered',85.07,87.887,'party','golden',[0,1.25,0.4],{r:[6.4, 5.5],ang:[24, -12],h:[1.95, 1.65],fov:[44, 42]},{dof:6}),
 SH('parties',87.887,90.141,'party','day',[0,1.25,0.4],{r:[3.3, 3.0],ang:[-16, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('interest',90.141,92.394,'bakery2','day',[0,1.25,0.4],{r:[6.2, 5.3],ang:[18, -10],h:[1.95, 1.65],fov:[44, 42]},{dof:6}),
 SH('museum',92.394,95.493,'museum','museum',[0,1.25,0.4],{r:[3.4, 3.0],ang:[-14, 10],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('honesty',95.493,98.592,'museum','museum',[0,1.25,0.4],{r:[5.8, 5.0],ang:[20, -12],h:[1.85, 1.6],fov:[43, 41]},{dof:6}),
 SH('honest',98.592,100.845,'callback','golden',[0,1.25,0.4],{r:[3.3, 3.0],ang:[-16, 12],h:[1.65, 1.55],fov:[40, 38]},{dof:10}),
 SH('cta',100.845,103.38,'callback','day',[0,1.25,0.4],{r:[5.8, 6.6],ang:[-16, 10],h:[1.7, 1.9],fov:[42, 44]},{dof:6}),
];
export const shotAt=f=>SHOTS.find(s=>f>=s.a&&f<=s.b)||SHOTS[SHOTS.length-1];
const focusOf=S=>[SETX[S.set]+S.focus[0],S.focus[1],S.focus[2]];
function camRaw(S,f){const t=smooth(clamp((f-S.a)/Math.max(1,S.b-S.a)));const F=focusOf(S),c=S.cam;
 const r=lerp(c.r[0],c.r[1],t),ang=lerp(c.ang[0],c.ang[1],t)*Math.PI/180,h=lerp(c.h[0],c.h[1],t);
 const drift=Math.sin(f*0.021)*0.05,bob=Math.sin(f*0.017+1.3)*0.035;
 return{pos:[F[0]+Math.sin(ang)*r+drift,h+bob,F[2]+Math.cos(ang)*r],
  look:[F[0]+Math.sin(f*0.013)*0.04,F[1]+Math.sin(f*0.019)*0.02,F[2]],
  fov:lerp(c.fov[0],c.fov[1],t),roll:lerp((c.roll||[0,0])[0],(c.roll||[0,0])[1],t)+Math.sin(f*0.015)*0.7,shadowAt:F};}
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
export const dofAt=f=>{const S=shotAt(f),C=camAt(f),F=focusOf(S);
 return{focus:Math.hypot(C.pos[0]-F[0],C.pos[1]-F[1],C.pos[2]-F[2]),cinf:C.whip?0:(S.dof??5),near:1};};
export const worldAt=f=>{const S=shotAt(f);return{shot:S.id,set:S.set,t:f/FPS,lt:(f-S.a)/FPS,k:clamp((f-S.a)/Math.max(1,S.b-S.a))};};
// cast baru: Mara hero field researcher, Ben peragu, Dr. Rangi? -> researcher generik (voice mayor/alan)
const HERO={hat:'cap',hatCol:'#159a8c',outfit:'overalls',top:'#2e7a5c',pants:'#5c4a34',shoes:'#2b2118'};
const SKEP={hat:'beanie',hatCol:'#e0a81c',outfit:'tee',top:'#e8762b',pants:'#2e3a5c',glasses:'round',shoes:'#333'};
const DOC={hat:'cap',hatCol:'#5c2a6a',outfit:'vest',top:'#7a3a8c',pants:'#333a4a',shoes:'#2b2118'};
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
const SPEAKER={"hook": "hero", "nonsense": "skep", "confessed": "hero", "because": "hero", "tinyfib": "doc", "cake": "skep", "bigger": "hero", "market_heard": "doc", "milo": "hero", "business": "skep", "exactly": "hero", "silentbiz": "hero", "profitable": "skep", "soles": "hero", "careful": "doc", "rent": "skep", "toecap": "hero", "waterproof": "skep", "orders": "hero", "research": "doc", "peaceful": "hero", "suspects": "skep", "suspicious": "hero", "assume": "doc", "aunties": "skep", "fashion": "hero", "truthtap": "hero", "dance": "skep", "truth": "hero", "celebration": "doc", "atecake": "skep", "cheered": "hero", "parties": "doc", "interest": "skep", "museum": "hero", "honesty": "doc", "honest": "skep", "cta": "hero"};
function castAt(S,f){const A=[];const sp=SPEAKER[S.id]||'hero';
 const push=(kind,dx,dz,o={})=>A.push([kind,dx,dz,o]);
 const close=S.cam.r[0]<=5.4;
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
const HELD={hook:['magnifier','hero','R','holdUp'],milo:['notebook','hero','R','holdUp'],soles:['ruler','hero','R','holdUp'],orders:['notebook','hero','R','holdUp'],celebration:['camera','hero','R','holdUp'],cta:['magnifier','hero','R','holdUp']};
const HAND={holdUp:[0.30,1.28],hold:[0.11,1.08],point:[0.55,1.32],up:[0.30,1.78],hang:[0.34,0.92]};
export const heldAt=f=>{const S=shotAt(f),h=HELD[S.id];if(!h)return null;
 const cast=castAt(S,f).find(([kind])=>kind===h[1]);if(!cast)return null;
 const[,dx,dz,o]=cast,[hx,hy]=HAND[h[3]]||HAND.holdUp;
 return{prop:h[0],x:SETX[S.set]+dx,z:dz,ground:o.ground??0,s:o.s||1,side:h[2]==='R'?1:-1,hx,hy};};
const FX=(key,draw,pos,s,extra={})=>({key,draw,x:pos[0],y:pos[1],z:pos[2],s,blob:false,shadow:false,order:5,...extra});
export const fxAt=(f,T)=>{const S=shotAt(f),X=SETX[S.set],out=[];
 if(['hook','confessed','honest','cta'].includes(S.id))for(let i=0;i<5;i++){const t=((f*0.02+i/5)%1),a=i*2.4+f*0.01;
  out.push(FX('star'+q(t,1),p=>T.fxStars(p,t),[X+Math.cos(a)*1.7,2.2+Math.sin(t*6.28)*0.5,0.2+Math.sin(a)*0.7],0.34));}
 return out;};
