// Video 308 squeaky-shoes — dunia 3D inked 13 sub-lokasi, bean-head kartu, shader/bayangan upgrade penuh
// (shadow 4096 texel-snap, contact blob ganda, SSAO-lite AO, PBR+IBL prop hero, GI bounce+rim,
//  ACES, bloom threshold sumber cahaya, MSAA8, DOF per shot). Basis: engine-upgrade Soldier.
import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { rick } from './rick.js';
import { SHOTS, TOTAL, SETX, shotAt, camAt, dofAt, lightFor, lightAt, actorsAt, worldAt, fxAt, heldAt } from './story.js';
const TT = { ...T, rick };
const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
const GRADE = { exposure: 0.60, acesMix: 0.88, warm: [1.045, 1.0, 0.94], bloom: 0.32, bloomThresh: 0.72, ao: 0.42 };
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
    const a = r() * Math.PI * 2, d = 380 + r() * 160; m.position.set(480 + Math.cos(a) * d, 90 + r() * 90, Math.sin(a) * d); m.scale.setScalar(110 + r() * 90);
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
  ground(g, texM(P.dirt(41), 14, 14, '#c9ab7d'), 61, 42, -0.055);
  const apron = add(box(4.2, 0.05, 26), texM(P.stone(43), 3, 10, '#b8a888'), 0, -0.02, 6, g, { cast: false });
  tree(g, -13.5, -7.5, 1.25, false, 51); tree(g, 13.5, -8, 1.35, true, 52); tree(g, -21, -7, 1.2, true, 53); tree(g, 21, -7.5, 1.25, false, 54);
  bush(g, -11, 7.2, 1.3); bush(g, 11.2, 7.4, 1.25); bush(g, -19, 6.8, 1.1); bush(g, 19, 7.0, 1.15);
  house(g, -16.5, -10, 4.6, 4.4, '#f2e2c4', '#b8563a', 55); house(g, 16.5, -10.5, 4.8, 4.6, '#e8d8f0', '#5c6ab8', 56);
  house(g, -24.5, -9.5, 4.4, 4.2, '#d8ecd8', '#3f7a5c', 57); house(g, 24.5, -10, 4.4, 4.3, '#f8e0d0', '#c86a2e', 58);
  const road2 = add(box(61, 0.045, 3.6), texM(P.stone(47), 16, 2, '#c4b294'), 0, -0.01, 3.1, g, { cast: false });
  lampPost(g, -14, 1.2, true); lampPost(g, 14, 1.2, true); fence(g, -27, -20, -3.4, M.white); fence(g, 20, 27, -3.4, M.white);
  grassTufts(g, 110, 71, 27, 1.5);
  const fl = add(new THREE.PlaneGeometry(w, 15), floorMat, 0, -0.01, -1, g, { cast: false }); fl.rotation.x = -Math.PI / 2;
  add(tbox(w, hgt, 0.3, 2.4), wallMat, 0, hgt / 2, -4.6, g, { cast: false });
  add(tbox(0.3, hgt, 7.2, 2.4), wallMat, -w / 2, hgt / 2, -1.1, g, { cast: false });
  add(tbox(0.3, hgt, 7.2, 2.4), wallMat, w / 2, hgt / 2, -1.1, g, { cast: false });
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
// ---- custom squeaky shoes village world (Video 308 pivot absurd film) ----
const leather=pbr({color:'#8a4a26',roughness:0.55,metalness:0.03,envMapIntensity:0.7});
const leatherD=pbr({color:'#5c3016',roughness:0.6,metalness:0.03});
const soleMat=pbr({color:'#e8dcc4',roughness:0.8});
function giantShoe(g,x,y,z,ry=0,s=1,col='#c22e2e',opts={}){
 const w=grp(g,x,y,z,ry);w.scale.setScalar(s);
 const upper=pbr({color:col,roughness:0.42,metalness:0.05,envMapIntensity:0.9});
 const sole=add(sph(0.95,24,16),soleMat,0,0.22,0,w);sole.scale.set(1.55,0.30,0.62);
 const mid=add(sph(0.92,24,16),toon({color:'#f2c14e'}),0,0.34,0,w);mid.scale.set(1.5,0.22,0.58);
 const toe=add(sph(0.72,24,16),upper,0.78,0.42,0,w);toe.scale.set(1.35,0.45,0.66);
 const opening=add(sph(0.5,20,12),leatherD,-0.45,1.02,0,w,{cast:false});opening.scale.set(1.15,0.32,0.72);
 const heel=add(box(0.72,1.0,0.92),upper,-0.82,0.72,0,w);heel.rotation.z=0.10;
 const tongue=add(box(0.85,0.16,0.55),leatherD,-0.05,0.92,0,w);tongue.rotation.z=0.38;
 for(let i=0;i<4;i++){const lace=add(cyl(0.032,0.032,0.5,8),M.white,0.30-i*0.22,0.88-i*0.03,0,w,{cast:false});
  lace.rotation.x=Math.PI/2;lace.rotation.y=(i%2?0.35:-0.35);}
 const heelBlock=add(box(0.55,0.34,0.72),leatherD,-0.95,0.17,0,w);
 // squeak rings from sole
 const rings=grp(w,0.3,0.15,0);
 for(let i=0;i<3;i++){const ring=add(new THREE.TorusGeometry(0.55+i*0.34,0.035,8,36),
   emissive(i%2?'#ffd700':'#ff5a3c',1.25),0,0.25+i*0.3,0,rings,{cast:false});
  ring.rotation.x=Math.PI/2.3;}
 rings.visible=opts.rings!==false;
 anim((W2,f)=>{const on=!['silent','peaceful','museum'].includes(W2.shot);
   rings.visible=on&&(opts.rings!==false);
   const k=1+Math.sin(f*0.22)*0.10;rings.scale.set(k,1,k);
   w.position.y=y+Math.abs(Math.sin(f*0.16))*0.05;w.rotation.z=Math.sin(f*0.13)*0.03;});
 return w;
}
function shoePair(g,x,y,z,ry=0,s=1,col='#2e5aa8'){
 giantShoe(g,x,y,z-0.42*s,ry,s*0.55,col,{rings:false});
 giantShoe(g,x+0.25*s,y,z+0.42*s,ry+0.15,s*0.55,col,{rings:false});}
function cake(g,x,y,z,s=1){const c=grp(g,x,y,z);c.scale.setScalar(s);
 add(cyl(0.62,0.66,0.42,22),toon({color:'#f2d8a8'}),0,0.21,0,c);
 add(cyl(0.64,0.64,0.14,22),toon({color:'#e86a9a'}),0,0.47,0,c);
 add(cyl(0.42,0.45,0.34,20),toon({color:'#fff2dc'}),0,0.70,0,c);
 const r=P.rng(12);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;
  add(sph(0.09,10,8),M.red,Math.cos(a)*0.48,0.58,Math.sin(a)*0.48,c,{cast:false});}
 add(sph(0.13,12,10),M.red,0,0.95,0,c,{cast:false});
 anim((W2,f)=>{c.rotation.y=Math.sin(f*0.04)*0.08;});return c;}
function stall(g,x,z,col='#c22e2e',signLines=null){const st=grp(g,x,0,z);
 add(tbox(2.6,1.0,1.3,1.4),M.plank,0,0.5,0,st);
 for(const sx of[-1,1])for(const sz of[-1,1])add(box(0.11,2.5,0.11),M.woodD,sx*1.2,1.25,sz*0.58,st);
 const roof=add(box(3.1,0.14,1.9),toon({color:col}),0,2.62,0,st);roof.rotation.z=0.06;
 for(let i=0;i<6;i++)add(box(0.42,0.16,1.92),i%2?M.white:toon({color:col}),-1.3+i*0.52,2.66,0,st,{cast:false}).rotation.z=0.06;
 const r=P.rng(x*10+z);
 for(let i=0;i<9;i++){const fruit=add(sph(0.16,12,9),toon({color:['#e83a2e','#f2a81c','#7ab54e','#e86a9a'][i%4]}),
   -1.0+(i%3)*0.85+r()*0.2,1.18+Math.floor(i/3)*0.16,-0.3+(i%2)*0.55,st,{cast:false});}
 if(signLines)sign(st,signLines,2.0,0.62,0,2.05,0.72,{bg:'#fdfaf2',fg:'#24222a'});
 return st;}
function house(g,x,z,w=3.4,h=3.2,wall='#f2e2c4',roofCol='#b8563a',seed=1){const hs=grp(g,x,0,z);
 add(tbox(w,h,2.6,2.2),texM(P.plaster(seed),2,2,wall),0,h/2,0,hs);
 const roof=add(new THREE.ConeGeometry(w*0.78,1.5,4),toon({color:roofCol}),0,h+0.72,0,hs);
 roof.rotation.y=Math.PI/4;roof.scale.z=0.72;
 add(box(0.85,1.7,0.1),M.woodD,-w*0.22,0.85,1.34,hs);
 add(sph(0.06,8,6),M.brass,-w*0.22+0.28,0.9,1.42,hs,{cast:false});
 for(const wx of[w*0.24]){add(box(0.85,0.95,0.08),M.woodD,wx,1.95,1.34,hs,{cast:false});
  add(box(0.68,0.78,0.06),emissive('#ffe9a8',1.0),wx,1.95,1.38,hs,{cast:false});}
 add(box(0.4,1.0,0.4),M.stone,w*0.3,h+0.9,-0.4,hs);
 return hs;}
function villageBase(name,seed,signLines){
 const g=setGroup(name);ground(g,texM(P.dirt(seed),14,14,'#c9ab7d'),61,42,-0.02-(seed%7)*0.004);
 const path=add(box(3.4,0.05,26),texM(P.stone(seed+2),3,10,'#b8a888'),0,0.02,-2,g,{cast:false});
 const r=P.rng(seed*7+1);
 house(g,-5.2,-4.9,4.4,4.2,'#f2e2c4','#b8563a',seed+1);
 house(g,5.5,-5.1,4.8,4.6,'#e8d8f0','#5c6ab8',seed+2);
 house(g,-11,-8.5,4.6,4.4,'#d8ecd8','#3f7a5c',seed+3);
 house(g,11.5,-9,4.8,4.6,'#f8e0d0','#c86a2e',seed+4);
 for(let i=0;i<6;i++)tree(g,-13+i*5.2+(r()-0.5)*2,-13-r()*4,1.0+r()*0.6,i%3===0,seed+i);
 for(let i=0;i<7;i++){bush(g,-10+i*3.3+(r()-0.5)*1.4,-4.9-r()*1.6,0.85+r()*0.7);
  rock(g,-9+i*3+(r()-0.5),3.1+r()*1.5,0.55+r()*0.7);}
 grassTufts(g,90,seed*11,11,-1);
 const road=add(box(61,0.045,3.6),texM(P.stone(seed+5),16,2,'#c4b294'),0,0.005,3.1,g,{cast:false});
 for(const hx of[-25,-18.5,18.5,25])house(g,hx,-9.5-(Math.abs(hx)%3),4.4,4.2,['#f2e2c4','#d8ecd8','#f8e0d0','#e8d8f0'][(seed+Math.abs(hx))%4],['#b8563a','#3f7a5c','#c86a2e','#5c6ab8'][(seed+Math.abs(hx)+1)%4],seed+Math.abs(hx));
 for(let i=0;i<8;i++){const tx=-26+i*7.4+(r()-0.5)*1.6;tree(g,tx,-6.8-r()*2.2,1.05+r()*0.5,i%3===1,seed+40+i);
  bush(g,tx+2.6,6.4+r()*1.6,1.0+r()*0.5);rock(g,tx-2.2,5.6+r()*1.4,0.6+r()*0.6);}
 stall(g,-16,-3.4,'#7a3a8c');stall(g,16.5,-3.6,'#e8762b');
 lampPost(g,-14,1.2,true);lampPost(g,14,1.2,true);lampPost(g,-22,1.2,true);lampPost(g,22,1.2,true);
 fence(g,-27,-20,-3.4,M.white);fence(g,20,27,-3.4,M.white);
 grassTufts(g,120,seed*13+3,27,1.5);
 fence(g,-9,-3.4,-3.4,M.white);fence(g,3.6,9.2,-3.4,M.white);
 lampPost(g,-3.9,-2.6,true);lampPost(g,4.1,-2.6,true);
 stall(g,-4.6,-1.9,'#c22e2e');stall(g,4.8,-2.1,'#2e7a8c');
 bush(g,-5.2,4.8,1.5);bush(g,5.4,5.0,1.35); // FG parallax
 if(signLines){add(box(0.12,1.6,0.12),M.woodD,-3.3,0.8,-2.7,g);
  sign(g,signLines,2.3,1.0,-3.3,1.95,-2.62,{bg:'#fdfaf2',fg:'#24222a'});}
 return g;
}
function buildMarket(name='market'){const g=villageBase(name,11,['SQUEAKY','SHOE VILLAGE']);
 giantShoe(g,1.15,0.02,-1.5,-0.5,0.86,'#c22e2e');cake(g,3.6,1.02,-2.0,0.85);
 shoePair(g,-2.7,0.02,-0.7,0.4,0.9,'#2e5aa8');}
function buildBakery(name='bakery'){const g=villageBase(name,22,['MAYOR CAKE','MISSING!']);
 cake(g,0.4,1.02,-1.9,1.25);giantShoe(g,2.6,0.02,-1.2,-0.7,0.74,'#7a3a8c');
 sign(g,['FRESH BREAD'],2.2,0.7,4.8,2.1,-1.35,{bg:'#ffe9b0',fg:'#5c3a12'});}
function buildWorkshop(name='workshop'){const g=setGroup(name);
 interior(g,texM(P.plaster(18),3,3,'#f4e2c8'),texM(P.planks(1),8,8),18,6.8);
 table(g,0,-1.6,5.6,1.9,0.92);chair(g,-2.4,-0.2,0.4);chair(g,2.5,-0.3,-0.4);
 giantShoe(g,-0.9,0.98,-1.6,0.25,0.62,'#159a8c');
 // sole layers stack: cork felt rubber
 const layers=[['CORK','#c89a58',0],['FELT','#e86a9a',0.22],['SOFT RUBBER','#5cc8d8',0.44]];
 for(const [t,c,dy] of layers){const slab=add(sph(0.62,20,12),toon({color:c}),1.55,1.06+dy,-1.55,g);slab.scale.set(1.5,0.20,0.65);
  sign(g,[t],1.15,0.34,1.55,1.10+dy,-0.95,{bg:'#ffffff',fg:'#24222a',border:null});}
 for(let i=0;i<4;i++)shoePair(g,-3.6+i*0.2,0.02+i*0.0,1.6-i*0.1,0.3,0.8,['#c22e2e','#f2a81c','#2e5aa8','#3f9a5c'][i]);
 sign(g,['MILO SHOES','HONEST COBBLER'],3.6,1.3,-3.9,3.7,-4.35,{bg:'#fdfaf2',fg:'#24222a'});
 sign(g,['NO MUSIC','VOICE + SFX'],2.2,0.95,4.3,3.5,-4.35,{bg:'#ffe9b0',fg:'#5c3a12'});
 // tools on bench
 add(cyl(0.05,0.06,0.7,8),M.woodD,0.35,1.05,-1.15,g).rotation.z=1.2;
 add(box(0.34,0.2,0.2),M.iron,0.62,1.08,-1.15,g);}
function buildStreet(name='street'){const g=villageBase(name,33,['SILENT SHOES','FOR SALE']);
 giantShoe(g,0.8,0.02,-1.4,-0.4,0.78,'#f2a81c');
 shoePair(g,-2.9,0.02,-0.8,0.5,0.95,'#c22e2e');shoePair(g,3.2,0.02,-0.7,-0.4,0.95,'#159a8c');}
function buildQueue(name='queue'){const g=villageBase(name,44,['ORDERS','EXPLODED!']);
 giantShoe(g,-1.8,0.02,-1.5,0.3,0.74,'#2e5aa8');
 for(let i=0;i<5;i++)shoePair(g,0.6+i*1.05,0.02,-1.9+(i%2)*0.55,-0.3,0.8,['#c22e2e','#f2a81c','#7a3a8c','#159a8c','#e86a9a'][i]);}
function buildSilent(name='silent'){const g=villageBase(name,55,['TOO QUIET?','SUSPICIOUS!']);
 giantShoe(g,0.7,0.02,-1.45,-0.45,0.78,'#8a8f96',{rings:false});
 sign(g,['SHHH...'],1.7,0.65,3.4,2.0,-2.4,{bg:'#e8e8f0',fg:'#333a4a'});
 add(box(0.12,1.5,0.12),M.woodD,3.4,0.75,-2.45,g);}
function buildAunties(name='aunties'){const g=villageBase(name,66,['AUNTIES','FOLLOWING!']);
 giantShoe(g,1.0,0.02,-1.4,-0.5,0.74,'#e86a9a');
 shoePair(g,-2.8,0.02,-0.9,0.4,0.85,'#7a3a8c');cake(g,-4.4,1.02,-1.8,0.8);}
function buildSquare(name='square'){const g=villageBase(name,77,['TRUTH-TAP','SHOES!']);
 giantShoe(g,0.6,0.35,-1.5,-0.4,0.9,'#ffd700');
 const stage=add(cyl(2.6,2.9,0.35,26),M.plank,0.6,0.17,-1.5,g);stage.scale.z=0.75;
 shoePair(g,-3.0,0.02,-0.7,0.5,0.9,'#c22e2e');shoePair(g,3.4,0.02,-0.8,-0.5,0.9,'#2e5aa8');}
function buildParty(name='party'){const g=villageBase(name,88,['CONFESSION','PARTY!']);
 cake(g,0.2,1.02,-2.0,1.35);giantShoe(g,2.7,0.02,-1.25,-0.65,0.75,'#3f9a5c');
 // bunting
 const r=P.rng(31);for(let i=0;i<12;i++){const x=-5.5+i*1.0,y=3.9-Math.sin(i/11*Math.PI)*0.55;
  const flag=add(new THREE.ConeGeometry(0.30,0.62,4),toon({color:['#e83a2e','#f2c14e','#3fa8d8','#e86a9a','#7ab54e'][i%5]}),x,y,-3.2,g,{cast:false});
  flag.rotation.x=Math.PI;flag.scale.z=0.25;}}
function buildMuseum(name='museum'){const g=setGroup(name);
 interior(g,texM(P.plaster(24),3,3,'#e8e4f4'),texM(P.marble(10),6,6),18,6.8);
 const ped=add(box(2.2,1.15,1.6),M.marble,0.4,0.57,-1.7,g);
 giantShoe(g,0.4,1.18,-1.7,0.2,0.78,'#8a8f96',{rings:false});
 const glass=add(box(3.1,2.0,2.1),M.glass,0.4,2.05,-1.7,g,{cast:false});glass.userData.ndSkip=true;
 sign(g,['SILENT SHOES','MUSEUM PIECE'],3.4,1.25,0.4,3.75,-3.2,{bg:'#fdfaf2',fg:'#24222a'});
 sign(g,['HONESTY SELLS'],2.8,0.85,-4.0,3.3,-4.35,{bg:'#e8f4e4',fg:'#1e4a2e'});
 table(g,-3.4,-1.4,2.6,1.2,0.85);cake(g,-3.4,0.92,-1.4,0.8);
 shoePair(g,3.6,0.02,-1.0,-0.4,0.9,'#ffd700');}
function buildCallback(name='callback'){const g=villageBase(name,99,['HONEST','SQUEAK!']);
 giantShoe(g,0.9,0.02,-1.5,-0.5,0.86,'#ffd700');cake(g,3.7,1.02,-2.0,0.9);
 shoePair(g,-2.8,0.02,-0.75,0.45,0.9,'#c22e2e');}
buildMarket('market');buildStreet('street');buildBakery('bakery');buildMarket('market2');
buildWorkshop('workshop');buildStreet('street2');buildWorkshop('workshop2');buildStreet('street3');
buildWorkshop('workshop3');buildQueue('queue');buildSilent('silent');buildAunties('aunties');
buildSquare('square');buildParty('party');buildBakery('bakery2');buildMuseum('museum');buildCallback('callback');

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
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff').multiplyScalar(L.gainN ?? 1); inkU.lift.value.set(L.lift || '#000000');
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
  const S = shotAt(f), L = lightAt(f), C = camAt(f), W2 = worldAt(f);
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
