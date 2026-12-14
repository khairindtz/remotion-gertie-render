// Video 308 texas-horned-lizard — dunia 3D inked 13 sub-lokasi, bean-head kartu, shader/bayangan upgrade penuh
// (shadow 4096 texel-snap, contact blob ganda, SSAO-lite AO, PBR+IBL prop hero, GI bounce+rim,
//  ACES, bloom threshold sumber cahaya, MSAA8, DOF per shot). Basis: engine-upgrade Soldier.
import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { rick } from './rick.js';
import { SHOTS, TOTAL, SETX, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt, fxAt, heldAt } from './story.js';
const TT = { ...T, rick };
const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
const GRADE = { exposure: 1.22, acesMix: 0.72, warm: [1.045, 1.0, 0.94], bloom: 0.32, bloomThresh: 0.72, ao: 0.42 };
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, W / H, 0.08, 900);
const rx = (a) => a * Math.PI / 180;
const grad = (() => { const d = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, a = 1, b = 1, color = '#ffffff') => toon({ map: P.tex(c, a, b), color });
const pbr = (opts) => new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.0, envMapIntensity: 0.9, ...opts });
const M = {
  grass: texM(P.grass(6), 26, 26), dirt: texM(P.dirt(7), 10, 10), plank: texM(P.planks(1), 8, 8),
  beam: texM(P.beam(2), 1, 2), stone: texM(P.stone(4), 2, 2), plaster: texM(P.plaster(8), 2, 2),
  plaster2: texM(P.plaster(18, 28), 2, 2), roof: texM(P.roof(9), 3, 3), marble: texM(P.marble(10), 1, 1),
  trunk: toon({ color: '#6a4a32' }), pine: toon({ color: '#3f7a3a' }), pineD: toon({ color: '#2e5c34' }),
  leaf: toon({ color: '#5c9a42' }), leaf2: toon({ color: '#7ab54e' }), bush: toon({ color: '#4e8a3c' }),
  hill: toon({ color: '#7aa64c' }), mount: toon({ color: '#8fa7b8' }), snow: toon({ color: '#f4f8fc' }),
  snowG: texM(P.plaster(21, 210), 20, 20, '#eef4fa'), asphalt: texM(P.dirt(17), 12, 12, '#8a8f96'),
  iron: pbr({ color: '#6a6864', roughness: 0.38, metalness: 0.88 }), steel: pbr({ color: '#c8ccd2', roughness: 0.25, metalness: 0.92 }),
  brass: pbr({ color: '#c49a58', roughness: 0.28, metalness: 0.92 }), gold: pbr({ color: '#e8bc4e', roughness: 0.24, metalness: 0.95, envMapIntensity: 1.3 }),
  chrome: pbr({ color: '#e8ecf2', roughness: 0.12, metalness: 0.95, envMapIntensity: 1.4 }),
  redMetal: pbr({ color: '#d92b2b', roughness: 0.3, metalness: 0.45, envMapIntensity: 1.1 }),
  window: pbr({ color: '#33404e', roughness: 0.12, metalness: 0.35, envMapIntensity: 1.4 }),
  glass: pbr({ color: '#cfe8f8', roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.32, envMapIntensity: 1.6 }),
  white: toon({ color: '#f6f2ea' }), cream: toon({ color: '#f2e2c4' }), black: toon({ color: '#24222a' }),
  red: toon({ color: '#c22e2e' }), darkRed: toon({ color: '#8e2222' }), teal: toon({ color: '#159a8c' }),
  wood: toon({ color: '#8a6238' }), woodD: toon({ color: '#5a3d22' }), paper: toon({ color: '#fdfaf2' }),
};
const emissive = (c, i = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) });
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide });
const cardNd = (map) => new THREE.ShaderMaterial({ uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide });
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
  m.castShadow = opts.cast ?? true; m.receiveShadow = opts.recv ?? true; parent.add(m); return m; };
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r0, r1, h, s = 14) => new THREE.CylinderGeometry(r0, r1, h, s);
const sph = (r, a = 18, b = 14) => new THREE.SphereGeometry(r, a, b);
const tbox = (w, h, d, t = 2) => { const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g; };
const grp = (parent, x = 0, y = 0, z = 0, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; };
const ANIM = []; const anim = (fn) => ANIM.push(fn);
function textTex(lines, { w = 512, h = 256, bg = '#fdfaf2', fg = '#24222a', border = '#24222a' } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (border) { g.strokeStyle = border; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16); }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const ls = Array.isArray(lines) ? lines : [lines];
  ls.forEach((ln, i) => { let fs = (h * 0.82) / ls.length; g.font = `900 ${fs}px Arial, sans-serif`;
    while (g.measureText(ln).width > w * 0.9 && fs > 10) { fs -= 4; g.font = `900 ${fs}px Arial, sans-serif`; }
    g.fillText(ln, w / 2, h * (i + 0.5) / ls.length + 2); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const sign = (parent, lines, w, h, x, y, z, opts = {}) => {
  const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: textTex(lines, opts), side: THREE.DoubleSide }),
    x, y, z, parent, { cast: false }); if (opts.ry) m.rotation.y = opts.ry; return m; };
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .35*pow(max(s,0.), 24.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }` }));
sky.userData.sky = true; scene.add(sky);
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.00018; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);
const bounce = new THREE.DirectionalLight('#ffd9b0', 0.55); scene.add(bounce); scene.add(bounce.target);
const rim = new THREE.DirectionalLight('#cfe4ff', 1.15); scene.add(rim); scene.add(rim.target);
{ const es = new THREE.Scene();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 16, 12), new THREE.ShaderMaterial({ side: THREE.BackSide,
    vertexShader: 'varying vec3 vP; void main(){ vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 vP; void main(){ vec3 c = mix(vec3(.45,.32,.2), vec3(.35,.55,.85), smoothstep(-.4,.7,vP.y)); c += vec3(1.,.82,.55)*pow(max(dot(vP,normalize(vec3(.6,.55,.4))),0.),18.)*2.2; gl_FragColor=vec4(c,1.); }' }));
  es.add(dome);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, 0.04).texture; pm.dispose(); }
scene.fog = new THREE.Fog('#ffffff', 40, 400);
const clouds = [];
{ const r = P.rng(90);
  for (let i = 0; i < 16; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    const a = r() * Math.PI * 2, d = 380 + r() * 160; m.position.set(390 + Math.cos(a) * d, 90 + r() * 90, Math.sin(a) * d); m.scale.setScalar(110 + r() * 90);
    m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m); } }

const SETS = {};
function setGroup(name) { const g = grp(scene, SETX[name], 0, 0); SETS[name] = g; return g; }
function ground(g, mat, w = 46, d = 34, y = -0.02) {
  const m = add(new THREE.PlaneGeometry(w, d), mat, 0, y, -4, g, { cast: false }); m.rotation.x = -Math.PI / 2; return m; }
function tree(g, x, z, s = 1, pine = false, seed = 1) {
  const t = grp(g, x, 0, z); const r = P.rng(seed * 31 + 7);
  add(cyl(0.13 * s, 0.2 * s, 1.6 * s, 8), M.trunk, 0, 0.8 * s, 0, t);
  if (pine) { for (let i = 0; i < 3; i++) add(new THREE.ConeGeometry((1.25 - i * 0.3) * s, 1.7 * s, 10), i % 2 ? M.pine : M.pineD, 0, (1.9 + i * 0.95) * s, 0, t); }
  else { for (let i = 0; i < 4; i++) { const b = add(sph((0.95 - i * 0.13) * s, 14, 10), i % 2 ? M.leaf : M.leaf2,
      (r() - 0.5) * 0.9 * s, (2.3 + i * 0.55) * s, (r() - 0.5) * 0.9 * s, t); b.scale.y = 0.85; } }
  anim((W2, f) => { t.rotation.z = Math.sin(f * 0.02 + seed * 2.3) * 0.012; });
  return t; }
function bush(g, x, z, s = 1) { const b = add(sph(0.55 * s, 14, 10), M.bush, x, 0.34 * s, z, g); b.scale.set(1.25, 0.75, 1);
  const b2 = add(sph(0.4 * s, 12, 9), M.leaf2, x + 0.45 * s, 0.28 * s, z + 0.15, g); b2.scale.y = 0.75; }
function rock(g, x, z, s = 1) { const r = add(new THREE.DodecahedronGeometry(0.42 * s, 0), M.stone, x, 0.2 * s, z, g);
  r.scale.y = 0.65; r.rotation.set(s, s * 2, 0); }
function grassTufts(g, n, seed, area = 9, zc = 0, snow = false) {
  const r = P.rng(seed); const geo = new THREE.ConeGeometry(0.09, 0.42, 5);
  const mat = snow ? M.snow : M.leaf2;
  for (let i = 0; i < n; i++) { const x = (r() - 0.5) * area * 2, z = zc + (r() - 0.5) * 9;
    if (Math.abs(x) < 2.2 && Math.abs(z) < 1.6) continue;
    if (Math.abs(x) < 1.85 && z > -0.5 && z < 5.6) continue;
    const t = add(geo, mat, x, 0.18, z, g, { cast: false }); t.rotation.z = (r() - 0.5) * 0.35; t.scale.setScalar(0.7 + r() * 0.9); } }
function fence(g, x0, x1, z, col = M.white) {
  for (let x = x0; x <= x1; x += 0.42) { add(box(0.11, 0.95, 0.05), col, x, 0.48, z, g);
    const tip = add(new THREE.ConeGeometry(0.085, 0.16, 4), col, x, 1.02, z, g); tip.rotation.y = Math.PI / 4; }
  add(box(x1 - x0 + 0.3, 0.09, 0.04), col, (x0 + x1) / 2, 0.72, z - 0.04, g);
  add(box(x1 - x0 + 0.3, 0.09, 0.04), col, (x0 + x1) / 2, 0.32, z - 0.04, g); }
function lampPost(g, x, z, lit = false) {
  add(cyl(0.05, 0.07, 3.4, 8), M.iron, x, 1.7, z, g);
  add(sph(0.17, 14, 10), lit ? emissive('#ffe2a8', 1.5) : M.glass, x, 3.55, z, g, { cast: false });
  add(new THREE.ConeGeometry(0.3, 0.25, 10), M.black, x, 3.8, z, g); }
function bgBuilding(g, x, z, w, h, d, mat, winCol = '#ffe2a8', litRatio = 0.4, seed = 1) {
  const b = grp(g, x, 0, z); add(tbox(w, h, d, 2.4), mat, 0, h / 2, 0, b);
  add(box(w + 0.3, 0.3, d + 0.3), M.woodD, 0, h + 0.12, 0, b);
  const r = P.rng(seed * 17 + 3);
  const cols = Math.max(2, Math.floor(w / 1.1)), rows = Math.max(2, Math.floor(h / 1.5));
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const lit = r() < litRatio;
    add(box(0.62, 0.85, 0.06), lit ? emissive(winCol, 1.05) : M.window,
      -w / 2 + (i + 0.5) * w / cols, 1 + j * (h - 1.4) / Math.max(1, rows - 1), d / 2 + 0.03, b, { cast: false }); }
  return b; }
function mountains(g, seed = 1, snowCap = true, zBase = -26) {
  const r = P.rng(seed);
  for (let i = 0; i < 7; i++) { const x = -30 + i * 10 + (r() - 0.5) * 5, h = 9 + r() * 9, rad = 7 + r() * 6;
    add(new THREE.ConeGeometry(rad, h, 7), M.mount, x, h / 2 - 0.5, zBase - r() * 10, g, { cast: false });
    if (snowCap) add(new THREE.ConeGeometry(rad * 0.36, h * 0.36, 7), M.snow, x, h * 0.82 - 0.5, zBase - r() * 10, g, { cast: false }); } }
function interior(g, wallMat, floorMat, w = 17, hgt = 6.4) {
  const fl = add(new THREE.PlaneGeometry(w, 15), floorMat, 0, -0.01, -1, g, { cast: false }); fl.rotation.x = -Math.PI / 2;
  add(tbox(w, hgt, 0.3, 2.4), wallMat, 0, hgt / 2, -4.6, g, { cast: false });
  add(tbox(0.3, hgt, 12, 2.4), wallMat, -w / 2, hgt / 2, 0.5, g, { cast: false });
  add(tbox(0.3, hgt, 12, 2.4), wallMat, w / 2, hgt / 2, 0.5, g, { cast: false });
  add(box(w, 0.25, 0.35), M.woodD, 0, hgt - 0.1, -4.55, g, { cast: false });
  // jendela bercahaya di dinding belakang
  for (const wx of [-4.6, 4.6]) { add(box(1.9, 2.5, 0.1), M.woodD, wx, 3.5, -4.42, g, { cast: false });
    add(box(1.65, 2.25, 0.06), emissive('#ffe9c0', 0.95), wx, 3.5, -4.38, g, { cast: false });
    add(box(0.07, 2.25, 0.08), M.woodD, wx, 3.5, -4.35, g, { cast: false });
    add(box(1.65, 0.07, 0.08), M.woodD, wx, 3.5, -4.35, g, { cast: false }); }
  const rug = add(cyl(1.95, 1.95, 0.03, 28), toon({ color: '#b8564e' }), 0, 0.015, 0.6, g, { cast: false }); rug.scale.z = 0.72;
  add(cyl(1.6, 1.6, 0.035, 28), toon({ color: '#e0c090' }), 0, 0.02, 0.6, g, { cast: false }).scale.z = 0.72; }
function table(g, x, z, w = 2.2, d = 1.0, h = 0.82, mat = M.wood) {
  const t = grp(g, x, 0, z); add(tbox(w, 0.09, d, 1.2), mat, 0, h, 0, t);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(box(0.09, h, 0.09), M.woodD, sx * (w / 2 - 0.12), h / 2, sz * (d / 2 - 0.12), t);
  return t; }
function chair(g, x, z, ry = 0, mat = M.wood) {
  const c = grp(g, x, 0, z, ry); add(box(0.55, 0.07, 0.52), mat, 0, 0.52, 0, c);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(box(0.06, 0.52, 0.06), M.woodD, sx * 0.23, 0.26, sz * 0.21, c);
  add(box(0.55, 0.62, 0.06), mat, 0, 0.92, -0.24, c); return c; }

// ---------- prop besar realistis ----------
// ---- custom texas horned lizard world (Video 308) ----
const sandMat=texM(P.dirt(31),16,16,'#d8b878'), sandDark=texM(P.dirt(32),12,12,'#b89058');
const lizMat=pbr({color:'#9a8468',roughness:0.72,metalness:0.02,envMapIntensity:0.55});
const lizDark=pbr({color:'#6e4f2c',roughness:0.8,metalness:0.02});
const lizPale=pbr({color:'#e2c892',roughness:0.75,metalness:0.02});
const hornMat=pbr({color:'#e8dcc0',roughness:0.5,metalness:0.05});
const bloodMat=pbr({color:'#a8121e',roughness:0.18,metalness:0.05,envMapIntensity:1.2});
const cactusMat=toon({color:'#4e8a4a'}), cactusD=toon({color:'#3a6e3c'});
function hornedLizard(g,x,y,z,ry=0,s=1,opts={}){
 const w=grp(g,x,y,z,ry); w.scale.setScalar(s);
 const body=add(sph(0.85,26,18),lizMat,0,0.34,0,w); body.scale.set(1.25,0.42,0.95); // flat oval pancake body
 const belly=add(sph(0.8,22,14),lizPale,0.05,0.24,0,w); belly.scale.set(1.15,0.34,0.85);
 // dorsal stripe + dark blotches (ref: pale midline, dark spots)
 const stripe=add(box(1.7,0.05,0.13),lizPale,-0.05,0.68,0,w,{cast:false}); stripe.rotation.z=0.02;
 const r=P.rng(308);
 for(let i=0;i<16;i++){const b=add(sph(0.10+r()*0.09,10,7),lizDark,-0.75+r()*1.5,0.62+r()*0.06,(r()-0.5)*0.95,w,{cast:false});b.scale.set(1.3,0.35,1);}
 // spiky fringe around body edge
 for(let i=0;i<34;i++){const a=i/34*Math.PI*2;const px=Math.cos(a)*1.02,pz=Math.sin(a)*0.78;
  const sp=add(new THREE.ConeGeometry(0.055,0.24,7),hornMat,px,0.40,pz,w,{cast:false});
  sp.rotation.z=-Math.cos(a)*1.15; sp.rotation.x=Math.sin(a)*1.15;}
 // head + crown of horns (ref: big crown spines behind head)
 const head=add(sph(0.42,22,16),lizMat,1.02,0.42,0,w); head.scale.set(1.0,0.62,0.92);
 const snout=add(sph(0.26,16,12),lizPale,1.34,0.36,0,w); snout.scale.set(1.0,0.55,0.8);
 for(let i=0;i<7;i++){const a=(i/6-0.5)*2.0;const hn=add(new THREE.ConeGeometry(0.07,0.42-(Math.abs(i-3))*0.045,8),hornMat,0.82-Math.abs(Math.sin(a))*0.08,0.72,Math.sin(a)*0.36,w);
  hn.rotation.z=0.55; hn.rotation.x=-Math.sin(a)*0.7;}
 for(const sd of[-1,1]){ // bulging eyes with blood-sinus bulge
  add(sph(0.105,14,10),M.black,1.18,0.58,sd*0.24,w,{cast:false});
  add(sph(0.035,8,6),M.white,1.24,0.64,sd*0.27,w,{cast:false});
  const sinus=add(sph(0.13,12,9),bloodMat,1.10,0.52,sd*0.30,w,{cast:false}); sinus.scale.set(0.8,0.7,0.55);
  sinus.visible=!!opts.sinus;
  // brow spines
  const bs=add(new THREE.ConeGeometry(0.045,0.2,7),hornMat,1.08,0.72,sd*0.22,w,{cast:false}); bs.rotation.z=0.4; bs.rotation.x=-sd*0.4;}
 // tail tapered with spines
 const tail=add(new THREE.ConeGeometry(0.30,1.25,14),lizMat,-1.45,0.30,0,w); tail.rotation.z=Math.PI/2+0.10; tail.scale.z=0.75;
 for(let i=0;i<6;i++){const sp=add(new THREE.ConeGeometry(0.045,0.18,7),hornMat,-1.0-i*0.18,0.48-i*0.035,(i%2?0.09:-0.09),w,{cast:false});sp.rotation.z=0.5;}
 // 4 splayed legs, feet planted, toes
 const legs=[];
 for(const [lx,lz] of [[0.72,0.72],[0.72,-0.72],[-0.72,0.72],[-0.72,-0.72]]){
  const leg=grp(w,lx,0.30,lz); const sd=Math.sign(lz);
  const upper=add(cyl(0.085,0.065,0.48,10),lizMat,0,-0.10,sd*0.16,leg); upper.rotation.x=sd*0.85;
  const foot=add(sph(0.105,12,8),lizDark,(lx>0?0.14:-0.10),-0.27,sd*0.38,leg); foot.scale.set(1.5,0.45,1.1);
  for(let tI=0;tI<4;tI++){const toe=add(cyl(0.018,0.012,0.20,6),lizDark,(lx>0?0.30:-0.24),-0.29,sd*0.38+(tI-1.5)*0.07,leg,{cast:false});
   toe.rotation.z=Math.PI/2.2*(lx>0?1:-1);}
  legs.push(leg);}
 // blood jets from eye corners (visible on jet shots)
 const jets=grp(w,0,0,0);
 for(const sd of[-1,1]){const pts=[new THREE.Vector3(1.22,0.56,sd*0.28),new THREE.Vector3(2.0,0.78,sd*0.55),new THREE.Vector3(2.9,0.62,sd*0.85),new THREE.Vector3(3.7,0.30,sd*1.05)];
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,0.052,8),bloodMat,0,0,0,jets,{cast:false});
  const rr=P.rng(400+sd);
  for(let i=0;i<22;i++){const t=0.25+rr()*0.75;const p=new THREE.CatmullRomCurve3(pts).getPoint(t);
   add(sph(0.045+rr()*0.05,8,6),bloodMat,p.x+(rr()-0.5)*0.22,p.y+(rr()-0.5)*0.22,p.z+(rr()-0.5)*0.22,jets,{cast:false});}}
 jets.visible=!!opts.jet;
 anim((W2,f)=>{const jetOn=['hook','jet','foul','quit','callback','antpower'].includes(W2.shot);
   jets.visible=jetOn||!!opts.jet&&W2.shot==='hook';
   const puff=['puff','bite','jab'].includes(W2.shot)?1+Math.sin(Math.min(1,W2.lt*1.4)*Math.PI)*0.22:1;
   body.scale.set(1.25*puff,0.42*(2-puff)*1.12,0.95*puff);
   w.position.y=y+Math.sin(f*0.06)*0.012; w.rotation.y=ry+Math.sin(f*0.03)*0.03;
   legs.forEach((leg,i)=>{leg.rotation.z=Math.sin(f*0.14+i*1.9)*0.05;});});
 return w;
}
function coyote(g,x,y,z,ry=0,s=1){
 const c=grp(g,x,y,z,ry);c.scale.setScalar(s);
 const fur=pbr({color:'#9a7a52',roughness:0.85}), furD=pbr({color:'#6e5638',roughness:0.9}), cream=pbr({color:'#e6d6b8',roughness:0.85});
 const body=add(sph(0.72,22,16),fur,0,1.02,0,c);body.scale.set(1.45,0.82,0.72);
 const chest=add(sph(0.5,18,12),cream,0.72,0.92,0,c);chest.scale.set(0.9,0.85,0.7);
 const head=grp(c,1.22,1.42,0);
 add(sph(0.40,20,14),fur,0,0,0,head).scale.set(1.05,0.9,0.82);
 const snout=add(sph(0.24,16,12),cream,0.42,-0.10,0,head);snout.scale.set(1.5,0.62,0.62);
 add(sph(0.085,10,8),M.black,0.72,-0.06,0,head,{cast:false}); // nose
 for(const sd of[-1,1]){add(sph(0.055,10,8),M.black,0.30,0.14,sd*0.20,head,{cast:false});
  const ear=add(new THREE.ConeGeometry(0.15,0.42,10),furD,-0.08,0.42,sd*0.22,head);ear.rotation.x=-sd*0.22;
  add(new THREE.ConeGeometry(0.08,0.26,8),cream,-0.04,0.40,sd*0.23,head,{cast:false}).rotation.x=-sd*0.22;}
 for(const [lx,lz] of [[0.68,0.34],[0.68,-0.34],[-0.68,0.34],[-0.68,-0.34]]){
  const leg=add(cyl(0.10,0.07,0.95,10),fur,lx,0.48,lz,c);
  const paw=add(sph(0.12,10,8),furD,lx+0.06,0.06,lz,c);paw.scale.set(1.5,0.5,1.0);}
 const tailPts=[new THREE.Vector3(-1.0,1.15,0),new THREE.Vector3(-1.55,0.85,0.12),new THREE.Vector3(-1.75,0.45,0.2)];
 add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts),14,0.13,10),furD,0,0,0,c);
 // blood spots on muzzle (after jet)
 const rr=P.rng(77);for(let i=0;i<10;i++)add(sph(0.03+rr()*0.03,8,6),bloodMat,0.45+rr()*0.3,-0.02+rr()*0.2,(rr()-0.5)*0.3,head,{cast:false});
 anim((W2,f)=>{c.position.y=y+Math.abs(Math.sin(f*0.10))*0.03;
   head.rotation.y=Math.sin(f*0.05)*0.14;head.rotation.z=['quit','foul'].includes(W2.shot)?Math.sin(f*0.5)*0.10:0;});
 return c;
}
function harvesterAnt(g,x,y,z,ry=0,s=1){
 const a=grp(g,x,y,z,ry);a.scale.setScalar(s);
 const red=pbr({color:'#8e2f1c',roughness:0.45}), dark=pbr({color:'#4a1c10',roughness:0.5});
 add(sph(0.20,14,10),dark,-0.34,0.22,0,a).scale.set(1.35,0.9,0.9); // gaster
 add(sph(0.13,12,9),red,0.02,0.24,0,a).scale.set(1.3,0.85,0.8); // thorax
 add(sph(0.17,14,10),red,0.36,0.28,0,a).scale.set(1.1,0.95,0.95); // big head
 for(const sd of[-1,1]){add(sph(0.035,8,6),M.black,0.44,0.36,sd*0.11,a,{cast:false});
  const mand=add(new THREE.ConeGeometry(0.035,0.18,7),dark,0.56,0.22,sd*0.09,a,{cast:false});mand.rotation.z=-1.2;mand.rotation.x=sd*0.5;
  const ant=[new THREE.Vector3(0.48,0.42,sd*0.07),new THREE.Vector3(0.68,0.62,sd*0.20),new THREE.Vector3(0.86,0.55,sd*0.34)];
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ant),10,0.014,6),dark,0,0,0,a,{cast:false});
  for(let i=0;i<3;i++){const leg=add(cyl(0.016,0.012,0.42,6),dark,0.10-i*0.14,0.14,sd*0.20,a,{cast:false});leg.rotation.x=sd*0.95;leg.rotation.z=(i-1)*0.4;}}
 anim((W2,f)=>{a.position.x=x+Math.sin(f*0.08+s*7)*0.10;a.rotation.y=ry+Math.sin(f*0.06+s*5)*0.25;});
 return a;
}
function pricklyPear(g,x,z,s=1,seed=1){const p=grp(g,x,0,z);p.scale.setScalar(s);const r=P.rng(seed*19+3);
 const pads=[[0,0.55,0,0],[0.42,1.05,0.08,0.4],[-0.4,1.0,-0.05,-0.45],[0.15,1.55,0.12,0.2],[-0.55,1.45,0.15,-0.7],[0.62,1.5,-0.1,0.75]];
 for(const [px,py,pz,rz] of pads){const pad=add(sph(0.42,16,12),r()>0.5?cactusMat:cactusD,px,py,pz,p);pad.scale.set(0.85,1.15,0.28);pad.rotation.z=rz;
  for(let i=0;i<10;i++){const sp=add(new THREE.ConeGeometry(0.016,0.09,5),hornMat,px+(r()-0.5)*0.55,py+(r()-0.5)*0.75,pz+0.13,p,{cast:false});sp.rotation.x=Math.PI/2.4;}}
 add(sph(0.11,10,8),toon({color:'#d94f70'}),0.15,2.12,0.12,p,{cast:false}); // flower
 anim((W2,f)=>{p.rotation.z=Math.sin(f*0.025+seed)*0.012;});return p;}
function mesquite(g,x,z,s=1,seed=1){const t=grp(g,x,0,z);t.scale.setScalar(s);const r=P.rng(seed*23+5);
 const trunk=add(cyl(0.16,0.28,1.9,9),M.trunk,0,0.95,0,t);trunk.rotation.z=0.14;
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2+r()*0.5;
  const br=add(cyl(0.05,0.10,1.7,7),M.trunk,Math.cos(a)*0.65,2.25,Math.sin(a)*0.65,t);br.rotation.z=Math.cos(a)*0.85;br.rotation.x=-Math.sin(a)*0.85;
  const can=add(sph(0.68,14,10),i%2?toon({color:'#7a8a3c'}):toon({color:'#93a04a'}),Math.cos(a)*1.35,2.85+r()*0.3,Math.sin(a)*1.35,t);can.scale.set(1.35,0.5,1.15);}
 anim((W2,f)=>{t.rotation.z=Math.sin(f*0.02+seed*2)*0.010;});return t;}
function dryGrass(g,n,seed,area=10){const r=P.rng(seed);const geo=new THREE.ConeGeometry(0.07,0.55,5);
 const mat=toon({color:'#c8a84e'}),mat2=toon({color:'#a8883c'});
 for(let i=0;i<n;i++){const x=(r()-0.5)*area*2,z=-4+r()*9;
  if(Math.abs(x)<2.1&&z>-1.8&&z<2.2)continue;if(Math.abs(x)<1.85&&z>=-0.5&&z<5.6)continue;
  const t=add(geo,i%2?mat:mat2,x,0.24,z,g,{cast:false});t.rotation.z=(r()-0.5)*0.45;t.scale.setScalar(0.7+r()*1.0);}}
function desertBase(name,seed,signLines){
 const g=setGroup(name);ground(g,sandMat,56,40);
 const r=P.rng(seed*7+1);
 // distant mesas
 for(let i=0;i<4;i++){const mx=-24+i*15+(r()-0.5)*5,mh=4.5+r()*3.5;
  const mesa=add(cyl(4.5+r()*2,6+r()*2.5,mh,9),texM(P.stone(seed+i),3,2,'#c07a4a'),mx,mh/2-0.4,-24-r()*7,g,{cast:false});mesa.scale.z=0.55;}
 for(let i=0;i<6;i++)mesquite(g,-12+i*4.6+(r()-0.5)*2,-7.5-r()*4,1.1+r()*0.8,seed+i);
 for(let i=0;i<7;i++)pricklyPear(g,-10+i*3.4+(r()-0.5)*1.6,-4.6-r()*2.4,0.8+r()*0.7,seed*3+i);
 for(let i=0;i<9;i++)rock(g,-10+i*2.6+(r()-0.5),2.9+r()*1.8,0.6+r()*0.9);
 dryGrass(g,110,seed*11,11);
 // pebbles
 for(let i=0;i<60;i++){const pb=add(sph(0.07+r()*0.08,8,6),i%3?M.stone:sandDark,(r()-0.5)*19,0.04,-3.5+r()*8.5,g,{cast:false});pb.scale.y=0.55;}
 pricklyPear(g,-4.9,4.7,1.25,seed+99);pricklyPear(g,5.1,5.0,1.1,seed+101); // FG parallax
 if(signLines){add(box(0.12,1.5,0.12),M.woodD,-3.5,0.75,-2.7,g);sign(g,signLines,2.2,0.95,-3.5,1.78,-2.62,{bg:'#fdfaf2',fg:'#24222a'});}
 return g;
}
function buildDesert(){const g=desertBase('desert',11,['TEXAS HORNED','LIZARD']);
 hornedLizard(g,0.9,0.02,-1.35,-0.55,0.82,{jet:true});coyote(g,3.7,0,-1.7,2.8,0.9);}
function buildScrub(){const g=desertBase('scrub',22,['NOT A TOAD','A LIZARD!']);
 hornedLizard(g,-0.4,0.02,-0.9,0.30,0.78,{});harvesterAnt(g,2.5,0.02,-0.6,-0.6,0.85);harvesterAnt(g,3.2,0.02,-1.3,-1.1,0.7);}
function buildCrown(){const g=desertBase('crown',33,['CROWN OF','HORNS']);
 hornedLizard(g,-0.5,0.30,-0.8,0.18,1.09,{sinus:true});rock(g,2.6,-1.2,1.4);}
function buildPuff(){const g=desertBase('puff',44,['PUFF UP!','JAB HORNS']);
 hornedLizard(g,-0.3,0.02,-0.85,0.22,0.92,{});coyote(g,4.0,0,-1.7,2.85,0.85);}
function buildCoyote(){const g=desertBase('coyote',55,['COYOTE','COMING!']);
 hornedLizard(g,-1.3,0.02,-0.8,-0.15,0.82,{jet:true});coyote(g,2.9,0,-1.1,2.95,1.05);}
function buildSinus(){const g=setGroup('sinus');interior(g,texM(P.plaster(14),3,3,'#f4e8d8'),texM(P.planks(2),8,8),18,6.8);
 table(g,0,-1.5,5.4,1.8,0.92);chair(g,-2.3,-0.1,0.4);chair(g,2.4,-0.2,-0.4);
 // eye-sinus diagram board
 const board=grp(g,0,0,-3.4);add(box(6.4,3.9,0.16),M.woodD,0,2.75,0,board);
 sign(board,['EYE SINUS = PRESSURE'],5.6,0.75,0,4.15,0.12,{bg:'#fdfaf2',fg:'#24222a'});
 const eye=add(sph(0.95,24,18),M.white,-1.5,2.35,0.22,board,{cast:false});eye.scale.z=0.35;
 add(sph(0.42,18,12),toon({color:'#7a4a22'}),-1.5,2.35,0.48,board,{cast:false}).scale.z=0.3;
 add(sph(0.20,14,10),M.black,-1.5,2.35,0.62,board,{cast:false}).scale.z=0.3;
 const rr=P.rng(9);for(let i=0;i<9;i++){const a=i/9*Math.PI*2;
  const pts=[new THREE.Vector3(-1.5+Math.cos(a)*0.95,2.35+Math.sin(a)*0.95,0.30),new THREE.Vector3(-1.5+Math.cos(a)*1.45,2.35+Math.sin(a)*1.3,0.30)];
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),8,0.045,7),bloodMat,0,0,0,board,{cast:false});}
 sign(board,['AUTO-','HAEMORRHAGING'],2.5,1.15,1.75,2.5,0.14,{bg:'#ffe2c4',fg:'#6a1616'});
 sign(board,['BLOOD JET 1.5 m'],2.5,0.62,1.75,1.55,0.14,{bg:'#fdfaf2',fg:'#24222a'});
 hornedLizard(g,0.1,0.98,-1.35,0.25,0.55,{jet:true,sinus:true});
 sign(g,['NO MUSIC','VOICE + SFX'],2.2,0.95,4.4,3.5,-4.35,{bg:'#ffe9b0',fg:'#5c3a12'});}
function buildJet(){const g=desertBase('jet',66,['BLOOD JET','5 FEET!']);
 hornedLizard(g,-1.6,0.02,-0.85,-0.10,0.88,{jet:true});coyote(g,3.4,0,-1.25,3.0,1.0);}
function buildMap(){const g=setGroup('map');ground(g,sandMat,56,40);
 for(let i=0;i<5;i++)mesquite(g,-11+i*5.5,-8-(i%3),1.25,70+i);
 dryGrass(g,90,77,11);pricklyPear(g,-5,3.9,1.2,71);pricklyPear(g,5.3,4.2,1.05,72);
 const board=grp(g,0,0,-3.3);add(box(8.0,4.5,0.18),M.woodD,0,2.75,0,board);
 sign(board,['HORNED LIZARD HOME'],7.0,0.8,0,4.45,0.12,{bg:'#fdfaf2',fg:'#24222a'});
 const tex=add(sph(0.95,18,12),toon({color:'#d94f3a'}),-2.0,3.0,0.16,board,{cast:false});tex.scale.set(1.35,0.95,0.16);
 sign(board,['TEXAS'],1.8,0.48,-2.0,3.0,0.36,{bg:'#ffffff',fg:'#24222a',border:null});
 const mex=add(sph(0.95,18,12),toon({color:'#3fa86a'}),-1.7,1.70,0.16,board,{cast:false});mex.scale.set(1.6,0.8,0.16);
 sign(board,['NORTHERN MEXICO'],2.5,0.48,-1.7,1.70,0.36,{bg:'#ffffff',fg:'#24222a',border:null});
 sign(board,['8+ SPECIES','SQUIRT BLOOD'],2.9,1.25,2.35,2.65,0.14,{bg:'#e8e2f8',fg:'#3a2a6a'});
 hornedLizard(g,-2.6,0.02,0.9,0.4,0.65,{});harvesterAnt(g,2.9,0.02,0.7,-0.7,0.8);}
function buildAnts(){const g=desertBase('ants',88,['HARVESTER','ANT DINNER']);
 // ant mound with crater
 const mound=add(new THREE.ConeGeometry(1.9,1.05,22),sandDark,2.7,0.5,-1.9,g);mound.scale.z=0.8;
 add(cyl(0.42,0.55,0.18,16),toon({color:'#5c4026'}),2.7,1.02,-1.9,g,{cast:false});
 hornedLizard(g,-1.2,0.02,-0.75,0.28,0.85,{});
 const rr=P.rng(55);for(let i=0;i<7;i++)harvesterAnt(g,0.7+rr()*3.4,0.02,-0.4-rr()*2.0,-0.5-rr(),0.62+rr()*0.4);
 // fire ant warning sign
 sign(g,['FIRE ANTS','DESTROY COLONIES'],2.7,1.1,3.6,2.1,-3.1,{bg:'#ffe2c4',fg:'#6a2e12'});
 add(box(0.12,1.6,0.12),M.woodD,3.6,0.8,-3.15,g);}
function buildStatus(){const g=desertBase('status',99,['PROTECT','THE LIZARD']);
 hornedLizard(g,-0.4,0.02,-1.0,0.15,0.82,{});
 sign(g,['TEXAS:','THREATENED'],2.6,1.15,-3.3,2.3,-2.9,{bg:'#ffe2c4',fg:'#6a2e12'});
 sign(g,['IUCN: LEAST','CONCERN'],2.6,1.15,3.4,2.3,-2.9,{bg:'#e8f4e4',fg:'#1e4a2e'});
 add(box(0.12,1.7,0.12),M.woodD,-3.3,0.85,-2.95,g);add(box(0.12,1.7,0.12),M.woodD,3.4,0.85,-2.95,g);
 sign(g,['NEVER COLLECT','OR KEEP ONE'],2.8,1.05,0,3.15,-3.6,{bg:'#fdfaf2',fg:'#8e1616'});
 add(box(0.12,2.2,0.12),M.woodD,0,1.1,-3.65,g);}
function buildCallback(){const g=desertBase('callback',111,['ANT-POWERED','EYE BLOOD?!']);
 hornedLizard(g,-0.7,0.02,-0.95,-0.20,0.88,{jet:true});coyote(g,3.9,0,-1.4,2.9,0.95);
 harvesterAnt(g,1.9,0.02,0.5,-0.8,0.9);harvesterAnt(g,-2.9,0.02,0.4,0.6,0.75);}
buildDesert();buildScrub();buildCrown();buildPuff();buildCoyote();buildSinus();buildJet();buildMap();buildAnts();buildStatus();buildCallback();

// held props 3D
function torchProp(){const g=new THREE.Group();const b=add(cyl(0.07,0.085,0.42,14),M.iron,0,0,0,g);b.rotation.z=0.5;
 const head=add(cyl(0.13,0.09,0.16,14),M.black,0.16,0.20,0,g);head.rotation.z=0.5;
 add(sph(0.085,12,10),emissive('#ffe9a8',1.8),0.22,0.27,0,g,{cast:false});return g;}
function notebookProp(){const g=new THREE.Group();add(box(0.46,0.60,0.045),toon({color:'#2e7a5c'}),0,0,0,g);
 add(box(0.40,0.54,0.05),M.paper,0.02,0,0.005,g);
 sign(g,['FIELD','NOTES'],0.36,0.30,0.02,0.05,0.035,{bg:'#fdfaf2',fg:'#24222a',border:null});return g;}
function magnifierProp(){const g=new THREE.Group();const ring=add(new THREE.TorusGeometry(0.24,0.035,10,28),M.brass,0,0.18,0,g);
 const lens=add(cyl(0.23,0.23,0.02,24),M.glass,0,0.18,0,g,{cast:false});lens.rotation.x=Math.PI/2;lens.userData.ndSkip=true;
 const h=add(cyl(0.035,0.045,0.42,10),M.woodD,0.12,-0.18,0,g);h.rotation.z=0.45;return g;}
function rulerProp(){const g=new THREE.Group();add(box(0.72,0.13,0.025),toon({color:'#f2c14e'}),0,0,0,g);
 for(let i=0;i<9;i++)add(box(0.018,i%2?0.05:0.09,0.03),M.black,-0.32+i*0.08,0.02,0.005,g,{cast:false});return g;}
function cameraProp(){const g=new THREE.Group();add(box(0.52,0.36,0.20),M.black,0,0,0,g);
 const lens=add(cyl(0.13,0.15,0.16,18),M.iron,0,0,0.16,g);lens.rotation.x=Math.PI/2;
 add(sph(0.085,14,10),M.window,0,0,0.25,g,{cast:false});add(box(0.16,0.07,0.06),M.red,0.14,0.21,0,g);return g;}

const HELD_PROPS={torch:()=>{const t=torchProp();t.scale.setScalar(0.72);return t;},notebook:()=>notebookProp(),magnifier:()=>magnifierProp(),ruler:()=>rulerProp(),camera:()=>cameraProp()};
const heldObjs={};
for(const[name,make]of Object.entries(HELD_PROPS)){const o=make();o.visible=false;scene.add(o);heldObjs[name]=o;}
function placeHeld(obj,info,f){
 const yaw=Math.atan2(camera.position.x-info.x,camera.position.z-info.z);
 const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
 const toCam=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));
 const s=info.s||1;
 obj.position.set(info.x,info.ground,info.z).addScaledVector(right,info.side*(info.hx+0.06)*s).addScaledVector(toCam,0.2*s);
 obj.position.y+=info.hy*s+Math.abs(Math.sin(f*0.09))*0.018;
 obj.rotation.set(0,yaw,Math.sin(f*0.05)*0.07);obj.visible=true;
}
const CW = 1200, CH = 2000, CM = 2.25;
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('16,10,24', 0.78)); const blobCoreTex = P.tex(P.radial('10,6,16', 0.85));
class Card {
  constructor() {
    this.c = document.createElement('canvas'); this.c.width = CW; this.c.height = CH; this.g = this.c.getContext('2d');
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    const blobMat = (tex) => new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: true });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), blobMat(blobTex));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    this.blobCore = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), blobMat(blobCoreTex));
    this.blobCore.rotation.x = -Math.PI / 2; this.blobCore.userData.ndSkip = true; this.blobCore.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); scene.add(this.blobCore);
    this.key = ''; this.mesh.visible = this.blob.visible = this.blobCore.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH);
    g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    fn(new T.Pen(g)); this.t.needsUpdate = true;
  }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());
function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = c.blobCore.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s, s, s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.order || 2;
    const gy = a.ground ?? 0;
    if (a.blob !== false && gy < 0.05 && Math.abs(a.roll || 0) < 0.3) {
      c.blob.visible = true; c.blob.position.set(a.x, gy + 0.02, a.z); c.blob.scale.set(1.15 * s, 0.72 * s, 1);
      c.blobCore.visible = true; c.blobCore.position.set(a.x, gy + 0.03, a.z); c.blobCore.scale.set(0.62 * s, 0.4 * s, 1); }
  });
}

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 8, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const rtBloomA = new THREE.WebGLRenderTarget(W >> 2, H >> 2, { type: THREE.HalfFloatType });
const rtBloomB = new THREE.WebGLRenderTarget(W >> 2, H >> 2, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) },
  px: { value: 2.5 }, sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) },
  vig: { value: 0.22 }, flash: { value: 0 }, exposure: { value: GRADE.exposure }, acesMix: { value: GRADE.acesMix },
  warm: { value: new THREE.Vector3(...GRADE.warm) }, aoAmt: { value: GRADE.ao } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU,
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash, exposure, acesMix, aoAmt;
  uniform vec3 lift, gain, warm; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;
      if (card) ds = 1e4;
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9);
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  float aoAt(vec2 uv){
    vec4 c = texture2D(nd, uv); float d = c.a; if (d <= 0. || d > 60.) return 1.;
    float occ = 0.;
    for (int i=0;i<12;i++){ float a = float(i)*.5236; float r = (i<6 ? 5. : 11.);
      vec2 o = vec2(cos(a), sin(a))*r/res; float ds = texture2D(nd, uv+o).a;
      if (ds > 0.) occ += clamp((d - ds) / (0.035*d + .12), 0., 1.); }
    return 1. - aoAmt * clamp(occ/12., 0., 1.) * .85;
  }
  vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    c *= aoAt(vUv);
    float e = edgeAt(vUv, px);
    c = mix(c, vec3(.012,.01,.014), e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain*warm + lift;
    c = mix(c, aces(c*exposure), acesMix);
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }` }));
const bloomU = { src: { value: rtInk.texture }, res: { value: new THREE.Vector2(W >> 2, H >> 2) },
  dir: { value: new THREE.Vector2(1, 0) }, thresh: { value: GRADE.bloomThresh }, bright: { value: 1 } };
const bloomScene = fs(new THREE.ShaderMaterial({ uniforms: bloomU,
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src; uniform vec2 res, dir; uniform float thresh, bright; varying vec2 vUv;
  void main(){ vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=-6;i<=6;i++){ float w = exp(-float(i*i)/18.); vec3 c = texture2D(src, vUv + dir*float(i)*1.6/res).rgb;
      if (bright > .5) { float l = dot(c, vec3(.299,.587,.114)); c *= smoothstep(thresh, thresh+.35, l); }
      acc += c*w; wsum += w; }
    gl_FragColor = vec4(acc/wsum, 1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, bloom: { value: rtBloomB.texture },
  bloomAmt: { value: GRADE.bloom }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU,
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd, bloom; uniform vec2 res; uniform float focus, cinf, near, bloomAmt; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { vec3 b = texture2D(src, vUv).rgb; vec3 g = texture2D(bloom, vUv).rgb;
      gl_FragColor = linearToOutputTexel(vec4(1.-(1.-b)*(1.-g*bloomAmt), 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    vec3 b2 = acc/max(wsum,1e-3); vec3 g2 = texture2D(bloom, vUv).rgb;
    gl_FragColor = linearToOutputTexel(vec4(1.-(1.-b2)*(1.-g2*bloomAmt), 1.)); }` }));
dofScene.children[0].material.toneMapped = false;

// ---------- per-frame ----------
const tmpV = new THREE.Vector3();
function applyLight(L) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor);
  skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000');
  inkU.vig.value = L.vig ?? 0.22;
  rim.color.set(L.rim || '#cfe4ff'); rim.intensity = L.rimI ?? 0.9;
  bounce.color.set(L.bounce || '#ffd9b0'); bounce.intensity = L.bounceI ?? 0.4;
}
function placeSun(L, focus) {
  const az = rx(L.az), el = rx(L.el);
  tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  const ext = L.shadowExt || 15, texel = (2 * ext) / 4096;
  const fwd = tmpV.clone().negate();
  const right = new THREE.Vector3(0, 1, 0).cross(fwd).normalize();
  const up2 = fwd.clone().cross(right).normalize();
  const snapped = focus.clone()
    .addScaledVector(right, Math.round(focus.dot(right) / texel) * texel - focus.dot(right))
    .addScaledVector(up2, Math.round(focus.dot(up2) / texel) * texel - focus.dot(up2));
  sun.position.copy(snapped).addScaledVector(tmpV, 80); sun.target.position.copy(snapped);
  rim.position.copy(focus).addScaledVector(tmpV, -45).add(new THREE.Vector3(0, 16, 0)); rim.target.position.copy(focus);
  bounce.position.copy(focus).addScaledVector(tmpV, -30).add(new THREE.Vector3(0, -6, 0)); bounce.target.position.copy(focus);
  const sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
}
const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh && !o.isPoints) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip || o.userData.sky || !o.visible) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      if (o.userData.mat0) o.material = o.userData.mat0;
      if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};
window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S), C = camAt(f), W2 = worldAt(f);
  applyLight(L);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  // culling set jauh (SwiftShader): hanya set dekat kamera / shot aktif
  for (const [name, g] of Object.entries(SETS))
    g.visible = name === S.set || Math.abs(SETX[name] - camera.position.x) < 78;
  for (const fn of ANIM) fn(W2, f);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors([...actorsAt(f, TT), ...fxAt(f, TT)], camera);
  for (const o of Object.values(heldObjs)) o.visible = false;
  const held = heldAt(f);
  if (held && heldObjs[held.prop]) placeHeld(heldObjs[held.prop], held, f);
  
  sky.position.copy(camera.position);
  for (const c of clouds) c.quaternion.copy(camera.quaternion);
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  const fog = scene.fog; scene.fog = null;
  const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear();
  renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  const D = dofAt(f);
  inkU.flash.value = C.flash || 0;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  bloomU.src.value = rtInk.texture; bloomU.bright.value = 1; bloomU.dir.value.set(1, 0);
  renderer.setRenderTarget(rtBloomA); renderer.render(bloomScene, fsCam);
  bloomU.src.value = rtBloomA.texture; bloomU.bright.value = 0; bloomU.dir.value.set(0, 1);
  renderer.setRenderTarget(rtBloomB); renderer.render(bloomScene, fsCam);
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  return true;
};
window.TOTAL = TOTAL;
window.ready = true;
