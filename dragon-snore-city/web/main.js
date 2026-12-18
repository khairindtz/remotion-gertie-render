// Video 323 double-blink-lamp-service — dunia 3D inked 10 sub-lokasi, bean-head kartu, shader/bayangan upgrade penuh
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
const GRADE = { exposure: 0.68, acesMix: 0.72, warm: [1.045, 1.0, 0.94], bloom: 0.32, bloomThresh: 0.72, ao: 0.55 };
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

// ---------- prop builders (realistis ikut ref-photos) ----------
function paperclip(scale = 1, mat = M.redMetal) {
  const pts = []; const line2 = (x0, y0, x1, y1, n = 6) => { for (let i = 0; i <= n; i++) pts.push(new THREE.Vector3(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 0)); };
  const arc = (cx, cy, r, a0, a1, n = 12) => { for (let i = 1; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push(new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0)); } };
  line2(0.08, 0.30, 0.08, -0.30); arc(0, -0.30, 0.08, 0, -Math.PI); line2(-0.08, -0.30, -0.08, 0.34);
  arc(0.035, 0.34, 0.115, Math.PI, 0); line2(0.15, 0.34, 0.15, -0.38); arc(0, -0.38, 0.15, 0, -Math.PI); line2(-0.15, -0.38, -0.15, 0.44);
  const g = new THREE.Group();
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 140, 0.027, 10), mat, 0, 0, 0, g);
  g.scale.setScalar(scale); return g; }
function fishPen() { // badan trout + nib (ref 02 bentuk trout)
  const g = new THREE.Group();
  const body = add(sph(0.5, 24, 16), pbr({ color: '#7a9a4e', roughness: 0.35, metalness: 0.15 }), 0, 0, 0, g); body.scale.set(0.86, 0.27, 0.18);
  const belly = add(sph(0.5, 24, 16), toon({ color: '#e8e4d2' }), 0.02, -0.055, 0, g); belly.scale.set(0.8, 0.2, 0.165);
  const stripe = add(sph(0.5, 24, 16), toon({ color: '#e86a7a' }), 0, 0.005, 0, g); stripe.scale.set(0.82, 0.09, 0.185);
  const tail = add(new THREE.ConeGeometry(0.17, 0.3, 4), toon({ color: '#5c7a3c' }), -0.52, 0, 0, g);
  tail.rotation.z = Math.PI / 2; tail.scale.set(1, 1, 0.28);
  const fin = add(new THREE.ConeGeometry(0.09, 0.18, 4), toon({ color: '#5c7a3c' }), -0.08, 0.15, 0, g); fin.scale.z = 0.3;
  for (const s of [-1, 1]) { add(sph(0.032, 10, 8), M.black, 0.33, 0.045, s * 0.082, g);
    const pf = add(new THREE.ConeGeometry(0.06, 0.16, 4), toon({ color: '#c46a3c' }), 0.12, -0.09, s * 0.1, g); pf.rotation.x = s * 0.9; pf.scale.z = 0.35; }
  const r = P.rng(5); for (let i = 0; i < 16; i++) add(sph(0.016, 6, 5), toon({ color: '#3c4a2c' }), -0.35 + r() * 0.65, 0.05 + r() * 0.07, (r() > 0.5 ? 1 : -1) * 0.085, g, { cast: false });
  const nib = add(new THREE.ConeGeometry(0.045, 0.16, 12), M.chrome, 0.5, -0.01, 0, g); nib.rotation.z = -Math.PI / 2;
  g.rotation.z = 0.18; return g; }
function doorknob() { // kuningan wajah senyum (ref 03)
  const g = new THREE.Group();
  const plate = add(cyl(0.17, 0.17, 0.035, 24), M.brass, 0, 0, -0.16, g); plate.rotation.x = Math.PI / 2;
  const stem = add(cyl(0.05, 0.065, 0.16, 14), M.brass, 0, 0, -0.07, g); stem.rotation.x = Math.PI / 2;
  add(sph(0.165, 26, 20), M.brass, 0, 0, 0.08, g);
  for (const s of [-1, 1]) add(sph(0.026, 10, 8), M.black, s * 0.062, 0.045, 0.225, g, { cast: false });
  const smile = add(new THREE.TorusGeometry(0.07, 0.014, 8, 20, Math.PI), M.black, 0, -0.01, 0.232, g, { cast: false });
  smile.rotation.z = Math.PI;
  add(sph(0.03, 10, 8), pbr({ color: '#a87c3e', roughness: 0.3, metalness: 0.9 }), 0, -0.005, 0.24, g, { cast: false });
  return g; }
function keyProp(scale = 1) {
  const g = new THREE.Group();
  add(new THREE.TorusGeometry(0.11, 0.032, 10, 24), M.gold, 0, 0.17, 0, g);
  add(cyl(0.032, 0.032, 0.34, 12), M.gold, 0, -0.08, 0, g);
  add(box(0.1, 0.05, 0.045), M.gold, 0.06, -0.19, 0, g);
  add(box(0.08, 0.05, 0.045), M.gold, 0.05, -0.26, 0, g);
  g.scale.setScalar(scale); return g; }
function snowGlobe() { // motorized band mini + bintang generik (tanpa logo)
  const g = new THREE.Group();
  add(cyl(0.21, 0.25, 0.17, 24), M.black, 0, -0.3, 0, g);
  const star = add(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 5), emissive('#ffd94e', 1.15), 0, -0.3, 0.23, g, { cast: false });
  star.rotation.x = Math.PI / 2;
  const inner = grp(g, 0, -0.2, 0);
  add(cyl(0.19, 0.19, 0.04, 24), M.snow, 0, 0.01, 0, inner, { cast: false });
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4, x = Math.cos(a) * 0.1, z = Math.sin(a) * 0.1;
    add(new THREE.ConeGeometry(0.045, 0.16, 8), M.black, x, 0.11, z, inner, { cast: false });
    add(sph(0.038, 10, 8), M.white, x, 0.225, z, inner, { cast: false }); }
  const glass = add(sph(0.27, 30, 22), M.glass, 0, 0.02, 0, g, { cast: false }); glass.userData.ndSkip = true;
  const snowPts = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#ffffff', size: 0.016 }));
  { const r = P.rng(8), pos = []; for (let i = 0; i < 130; i++) { const a = r() * 6.28, e = Math.acos(2 * r() - 1), d = 0.24 * Math.cbrt(r());
      pos.push(Math.sin(e) * Math.cos(a) * d, 0.02 + Math.cos(e) * d, Math.sin(e) * Math.sin(a) * d); }
    snowPts.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); }
  snowPts.userData.ndSkip = true; g.add(snowPts);
  anim((W2, f) => { inner.rotation.y = f * 0.045; snowPts.rotation.y = -f * 0.03; snowPts.position.y = Math.sin(f * 0.05) * 0.015; });
  return g; }
function clapper() {
  const g = new THREE.Group();
  add(box(0.52, 0.38, 0.035), new THREE.MeshBasicMaterial({ map: textTex(['SCENE 1', 'TAKE 1'], { bg: '#24222a', fg: '#ffffff', border: '#ffffff' }) }), 0, -0.05, 0, g);
  const top = grp(g, -0.26, 0.16, 0); add(box(0.52, 0.09, 0.04), M.black, 0.26, 0.045, 0, top);
  for (let i = 0; i < 5; i++) { const s = add(box(0.07, 0.095, 0.045), M.white, 0.06 + i * 0.11, 0.045, 0, top, { cast: false }); s.rotation.z = 0.5; }
  anim((W2) => { top.rotation.z = W2.shot === 'film' ? (W2.lt < 0.35 ? 0.55 : Math.max(0, 0.55 - (W2.lt - 0.35) * 6)) : 0.12; });
  return g; }
function appleProp() {
  const g = new THREE.Group();
  const a = add(sph(0.16, 22, 18), pbr({ color: '#d92b2b', roughness: 0.22, metalness: 0.05, envMapIntensity: 1.2 }), 0, 0, 0, g); a.scale.y = 0.92;
  const st = add(cyl(0.014, 0.02, 0.12, 8), M.woodD, 0.01, 0.18, 0, g); st.rotation.z = 0.25;
  const leaf = add(sph(0.07, 12, 8), M.leaf, 0.09, 0.2, 0, g); leaf.scale.set(1.3, 0.35, 0.6); leaf.rotation.z = -0.5;
  return g; }
function cookieProp() {
  const g = new THREE.Group();
  const c = add(cyl(0.17, 0.17, 0.055, 22), toon({ color: '#c98d4e' }), 0, 0, 0, g); c.rotation.x = Math.PI / 2.3;
  const r = P.rng(4); for (let i = 0; i < 9; i++) add(sph(0.026, 8, 6), toon({ color: '#4a2c18' }), (r() - 0.5) * 0.24, (r() - 0.5) * 0.24, 0.045, g, { cast: false });
  return g; }
function paperProp(lines, bg = '#fdfaf2', fg = '#24222a') {
  const g = new THREE.Group();
  add(box(0.46, 0.6, 0.015), new THREE.MeshBasicMaterial({ map: textTex(lines, { w: 384, h: 512, bg, fg }) }), 0, 0, 0, g);
  g.rotation.z = -0.08; return g; }
function guitar() {
  const g = new THREE.Group();
  const b1 = add(sph(0.34, 20, 14), pbr({ color: '#b8282b', roughness: 0.25, metalness: 0.2, envMapIntensity: 1.1 }), 0, -0.25, 0, g); b1.scale.set(1, 1.15, 0.32);
  const b2 = add(sph(0.26, 20, 14), pbr({ color: '#c22e2e', roughness: 0.25, metalness: 0.2 }), 0.05, 0.08, 0, g); b2.scale.set(1, 1.1, 0.32);
  add(cyl(0.09, 0.09, 0.04, 18), M.black, 0.03, 0.02, 0.1, g).rotation.x = Math.PI / 2;
  const neck = add(box(0.09, 0.85, 0.05), M.woodD, 0.22, 0.62, 0.02, g); neck.rotation.z = -0.32;
  add(box(0.11, 0.2, 0.06), M.black, 0.36, 1.02, 0.02, g).rotation.z = -0.32;
  return g; }

// ---------- pembangun set umum ----------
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
function kiplingHouse(g, x, z, s = 1) { // putih 2 lantai, trim merah, stoop merah (ref 12b rumah asli)
  const h = grp(g, x, 0, z); h.scale.setScalar(s);
  add(tbox(6.4, 5.6, 5.2, 2.2), texM(P.plaster(31, 42), 3, 3, '#f8f4ec'), 0, 2.8, 0, h);
  add(box(6.7, 0.5, 5.5), M.stone, 0, 0.25, 0, h); // fondasi
  const roof = add(new THREE.ConeGeometry(4.9, 2.0, 4), texM(P.roof(9), 4, 2, '#9a8f84'), 0, 6.6, 0, h);
  roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.82);
  add(box(7.0, 0.22, 5.9), M.woodD, 0, 5.68, 0, h); // eave
  add(tbox(0.55, 1.5, 0.55, 1), texM(P.stone(41, 8, 30, 55), 1, 2), -2.4, 7.0, -0.8, h); // cerobong bata
  const win = (wx, wy) => { add(box(1.06, 1.5, 0.1), M.red, wx, wy, 2.62, h, { cast: false });
    add(box(0.86, 1.3, 0.07), emissive('#ffe2a8', 0.92), wx, wy, 2.66, h, { cast: false });
    add(box(0.06, 1.3, 0.09), M.red, wx, wy, 2.68, h, { cast: false });
    add(box(0.86, 0.06, 0.09), M.red, wx, wy, 2.68, h, { cast: false }); };
  win(-1.9, 4.35); win(1.9, 4.35); win(-1.9, 1.95); win(1.95, 1.95);
  add(box(1.16, 2.35, 0.12), M.red, 0.15, 1.62, 2.62, h, { cast: false }); // kusen pintu merah
  add(box(0.95, 2.15, 0.09), M.white, 0.15, 1.55, 2.66, h, { cast: false });
  add(box(0.6, 0.8, 0.06), M.window, 0.15, 2.05, 2.7, h, { cast: false });
  add(sph(0.055, 10, 8), M.brass, 0.48, 1.5, 2.73, h, { cast: false });
  for (let i = 0; i < 3; i++) add(box(1.7 - i * 0.18, 0.17, 0.42), M.red, 0.15, 0.42 - i * 0.17, 3.0 + i * 0.3, h); // stoop merah
  for (const sx of [-1, 1]) { const rail = add(cyl(0.03, 0.03, 1.15, 8), M.iron, 0.15 + sx * 0.8, 0.75, 3.25, h); rail.rotation.x = 0.5; }
  sign(h, ['ARCHIVE'], 0.62, 0.34, 1.15, 2.85, 2.68, { bg: '#24222a', fg: '#ffffff', border: '#ffffff' });
  return h; }
function colemanStove(g, x, y, z, ry = 0) { // suitcase hijau, lid terbuka, tangki merah (ref 04)
  const s = grp(g, x, y, z, ry); const green = pbr({ color: '#1e6a3e', roughness: 0.4, metalness: 0.35 });
  add(tbox(1.15, 0.34, 0.72, 1), green, 0, 0.17, 0, s);
  const lid = grp(s, 0, 0.36, -0.36); lid.rotation.x = -1.85;
  add(tbox(1.15, 0.72, 0.05, 1), green, 0, 0.36, 0, lid);
  sign(lid, ['SNORE'], 0.5, 0.16, 0, 0.52, 0.035, { bg: '#b8282b', fg: '#ffffff', border: null });
  for (const sx of [-1, 1]) { add(box(0.42, 0.03, 0.55), M.steel, sx * 0.82, 0.33, 0, s); // sayap samping
    const burner = add(cyl(0.13, 0.15, 0.05, 18), M.iron, sx * 0.28, 0.37, 0, s);
    for (let i = 0; i < 3; i++) add(box(0.34, 0.02, 0.035), M.iron, sx * 0.28, 0.42, -0.12 + i * 0.12, s, { cast: false }); }
  const flameM = emissive('#5cb8ff', 1.6); const flames = [];
  for (const sx of [-1, 1]) { const fl = add(new THREE.ConeGeometry(0.11, 0.22, 12), flameM, sx * 0.28, 0.5, 0, s, { cast: false });
    fl.userData.ndSkip = true; flames.push(fl); }
  const pan = add(cyl(0.24, 0.2, 0.07, 20), M.black, -0.28, 0.56, 0, s);
  add(box(0.34, 0.035, 0.07), M.black, -0.28, 0.58, 0.38, s);
  const kettle = grp(s, 0.28, 0.6, 0); add(cyl(0.13, 0.16, 0.2, 18), M.steel, 0, 0.1, 0, kettle);
  add(new THREE.TorusGeometry(0.11, 0.018, 8, 18, Math.PI), M.black, 0, 0.2, 0, kettle);
  const tank = add(cyl(0.13, 0.13, 0.78, 18), M.redMetal, 0, 0.14, 0.52, s); tank.rotation.z = Math.PI / 2; // tangki merah depan
  add(cyl(0.045, 0.045, 0.12, 10), M.brass, 0.3, 0.3, 0.52, s);
  const steam = [];
  for (let i = 0; i < 5; i++) { const st = add(sph(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55 }),
      0.28, 0.95, 0, s, { cast: false }); st.userData.ndSkip = true; steam.push(st); }
  anim((W2, f) => { const on = W2.shot === 'stove' ? Math.min(1, W2.lt * 2) : 0.85;
    flames.forEach((fl, i) => { fl.scale.set(on, on * (0.85 + Math.sin(f * 0.7 + i * 2) * 0.22), on); fl.visible = on > 0.05; });
    steam.forEach((st, i) => { const t = ((f * 0.012 + i / 5) % 1); st.position.set(0.28 + Math.sin(t * 9 + i) * 0.08, 0.92 + t * 0.75, 0);
      st.scale.setScalar(0.6 + t * 1.5); st.material.opacity = 0.5 * (1 - t) * on; }); });
  return s; }
function hondaGenerator(g, x, y, z, ry = 0) { // EU2000i merah/hitam suitcase (ref 05)
  const s = grp(g, x, y, z, ry);
  const red = pbr({ color: '#c81e24', roughness: 0.32, metalness: 0.25, envMapIntensity: 1.1 });
  const blk = pbr({ color: '#2b2b30', roughness: 0.55, metalness: 0.2 });
  add(tbox(1.05, 0.78, 0.62, 1), red, 0, 0.45, 0, s);
  add(tbox(1.08, 0.16, 0.65, 1), blk, 0, 0.08, 0, s);
  add(tbox(0.34, 0.72, 0.64, 1), blk, -0.42, 0.48, 0, s); // ujung vent hitam
  for (let i = 0; i < 7; i++) add(box(0.03, 0.045, 0.44), M.iron, -0.6, 0.28 + i * 0.075, 0, s, { cast: false }); // grille
  add(cyl(0.07, 0.07, 0.05, 16), M.iron, -0.6, 0.52, 0, s, { cast: false }).rotation.z = Math.PI / 2;
  const handle = add(new THREE.TorusGeometry(0.3, 0.055, 10, 22, Math.PI), red, -0.05, 0.86, 0, s); handle.scale.set(1.25, 0.62, 1);
  add(cyl(0.09, 0.1, 0.11, 16), blk, 0.34, 0.9, 0, s); // tutup tangki hitam
  sign(s, ['SNORE', 'CO'], 0.56, 0.3, 0.08, 0.58, 0.325, { bg: '#c81e24', fg: '#ffffff', border: null });
  add(box(0.2, 0.3, 0.04), blk, 0.42, 0.42, 0.32, s, { cast: false }); // panel
  const lamp = add(sph(0.035, 10, 8), emissive('#7dff8a', 1.6), 0.42, 0.62, 0.35, s, { cast: false }); lamp.userData.ndSkip = true;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(cyl(0.055, 0.065, 0.06, 10), blk, sx * 0.42, 0.03, sz * 0.24, s);
  anim((W2, f) => { const on = W2.shot === 'generator' || W2.shot === 'bigger' ? Math.min(1, W2.lt * 1.6) : 0;
    s.position.y = y + Math.sin(f * 2.4) * 0.006 * on; s.rotation.z = Math.sin(f * 2.1) * 0.004 * on;
    lamp.material.color.set(on > 0.4 ? '#7dff8a' : '#3a5c3e').multiplyScalar(on > 0.4 ? 1.6 : 1); });
  return s; }
function snowmobile(g, x, y, z, ry = 0) { // hitam/kuning, windshield, ski, track (ref 06)
  const s = grp(g, x, y, z, ry);
  const bodyM = pbr({ color: '#1e1e24', roughness: 0.35, metalness: 0.3, envMapIntensity: 1.1 });
  const yel = pbr({ color: '#f2a81c', roughness: 0.4, metalness: 0.2 });
  const nose = add(tbox(1.15, 0.5, 0.78, 1), bodyM, 0.72, 0.52, 0, s); nose.rotation.z = -0.16;
  add(tbox(1.5, 0.42, 0.72, 1), bodyM, -0.35, 0.5, 0, s);
  for (const sz of [-1, 1]) { const stripe = add(box(0.85, 0.16, 0.04), yel, 0.55, 0.55, sz * 0.4, s, { cast: false }); stripe.rotation.z = -0.16;
    const ski = grp(s, 1.05, 0.1, sz * 0.48); add(box(1.05, 0.05, 0.17), M.black, 0, 0, 0, ski);
    const tip = add(box(0.3, 0.05, 0.17), M.black, 0.6, 0.09, 0, ski); tip.rotation.z = 0.55;
    const strut = add(cyl(0.035, 0.035, 0.55, 8), M.steel, 0.85, 0.36, sz * 0.44, s); strut.rotation.z = 0.4;
    const spring = add(cyl(0.07, 0.07, 0.34, 8), yel, 0.72, 0.48, sz * 0.42, s); spring.rotation.z = 0.55; }
  const track = add(tbox(1.25, 0.52, 0.5, 1), M.black, -0.95, 0.32, 0, s);
  for (let i = 0; i < 6; i++) add(box(0.09, 0.56, 0.54), M.iron, -1.45 + i * 0.2, 0.32, 0, s, { cast: false });
  add(tbox(1.25, 0.24, 0.56, 1), toon({ color: '#2b2b33' }), -0.55, 0.82, 0, s); // jok
  const shield = add(box(0.05, 0.62, 0.72), M.glass, 0.62, 1.08, 0, s, { cast: false }); shield.rotation.z = -0.42; shield.userData.ndSkip = true;
  const bar = add(cyl(0.028, 0.028, 0.72, 8), M.iron, 0.28, 1.12, 0, s); bar.rotation.x = Math.PI / 2;
  add(cyl(0.03, 0.03, 0.42, 8), M.iron, 0.38, 0.92, 0, s).rotation.z = 0.45;
  for (const sz of [-1, 1]) { const hl = add(box(0.06, 0.16, 0.24), emissive('#fff2c0', 1.7), 1.24, 0.62, sz * 0.2, s, { cast: false });
    hl.rotation.z = -0.16; hl.userData.ndSkip = true; }
  return s; }
function cubeVan(g, x, y, z, ry = 0) { // box truck putih (ref 07)
  const s = grp(g, x, y, z, ry);
  add(tbox(3.4, 2.35, 2.0, 2), M.white, -0.9, 1.72, 0, s); // cargo cube
  add(box(3.44, 0.22, 2.04), M.red, -0.9, 2.72, 0, s, { cast: false });
  sign(s, ['SNORE', 'POWER'], 2.2, 0.95, -0.9, 1.95, 1.02, { bg: '#f6f2ea', fg: '#b8282b', border: '#b8282b' });
  const cab = grp(s, 1.55, 0, 0);
  add(tbox(1.5, 1.05, 1.9, 1.6), pbr({ color: '#e8e2d4', roughness: 0.35, metalness: 0.3 }), 0, 0.95, 0, cab);
  add(tbox(1.25, 0.85, 1.84, 1.6), pbr({ color: '#e8e2d4', roughness: 0.35, metalness: 0.3 }), -0.08, 1.85, 0, cab);
  const shield = add(box(0.06, 0.72, 1.6), M.window, 0.56, 1.92, 0, cab, { cast: false }); shield.rotation.z = -0.18;
  for (const sz of [-1, 1]) { add(box(0.85, 0.6, 0.05), M.window, -0.05, 1.95, sz * 0.94, cab, { cast: false });
    add(box(0.22, 0.16, 0.05), emissive('#ffe2a8', 1.2), 0.76, 0.95, sz * 0.72, cab, { cast: false }); }
  add(box(0.18, 0.32, 1.95), M.iron, 0.78, 0.5, 0, cab);
  const door = grp(s, -2.6, 1.72, 0.55); // pintu belakang terbuka
  const dp = add(tbox(0.06, 2.2, 0.95, 1.6), M.white, 0, 0, 0.48, door);
  anim((W2, f) => { door.rotation.y = W2.shot === 'van' ? -0.4 - Math.min(1, W2.lt) * 1.5 : -1.9; });
  const wheel = (wx, wz) => { const w = grp(s, wx, 0.48, wz);
    const tire = add(cyl(0.48, 0.48, 0.32, 22), M.black, 0, 0, 0, w); tire.rotation.x = Math.PI / 2;
    const hub = add(cyl(0.22, 0.22, 0.34, 16), M.steel, 0, 0, 0, w, { cast: false }); hub.rotation.x = Math.PI / 2; };
  wheel(1.55, 0.95); wheel(1.55, -0.95); wheel(-1.9, 0.95); wheel(-1.9, -0.95);
  add(box(4.6, 0.3, 1.7), M.iron, -0.2, 0.55, 0, s);
  return s; }

// ---------- prop Video 252 (ikut ref-photos) ----------
function cakeProp(scale = 1) { // kue cokelat lapis + ceri (ref cake.jpg)
  const g = new THREE.Group();
  add(cyl(0.42, 0.46, 0.05, 26), M.white, 0, -0.28, 0, g); // piring
  add(cyl(0.36, 0.38, 0.34, 26), pbr({ color: '#5a3420', roughness: 0.55 }), 0, -0.08, 0, g);
  add(cyl(0.37, 0.37, 0.07, 26), pbr({ color: '#f6e8dc', roughness: 0.4 }), 0, 0.02, 0, g); // krim lapis
  add(cyl(0.34, 0.36, 0.16, 26), pbr({ color: '#6e4026', roughness: 0.5 }), 0, 0.13, 0, g);
  const icing = add(cyl(0.37, 0.35, 0.08, 26), pbr({ color: '#3c2214', roughness: 0.28, envMapIntensity: 1.1 }), 0, 0.24, 0, g);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28;
    const drip = add(sph(0.045, 10, 8), icing.material, Math.cos(a) * 0.35, 0.16 - (i % 3) * 0.035, Math.sin(a) * 0.35, g, { cast: false });
    drip.scale.y = 1.7; }
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28;
    add(sph(0.055, 12, 10), pbr({ color: '#c81e3a', roughness: 0.18, envMapIntensity: 1.3 }), Math.cos(a) * 0.24, 0.32, Math.sin(a) * 0.24, g, { cast: false });
    const st = add(cyl(0.008, 0.008, 0.09, 6), M.woodD, Math.cos(a) * 0.24 + 0.02, 0.39, Math.sin(a) * 0.24, g, { cast: false }); st.rotation.z = 0.4; }
  add(sph(0.06, 12, 10), pbr({ color: '#c81e3a', roughness: 0.18 }), 0, 0.34, 0, g, { cast: false });
  g.scale.setScalar(scale); return g; }
function soupProp() {
  const g = new THREE.Group();
  add(cyl(0.3, 0.18, 0.18, 22), pbr({ color: '#3f7a8c', roughness: 0.3, envMapIntensity: 1.1 }), 0, -0.05, 0, g);
  add(cyl(0.27, 0.27, 0.03, 22), pbr({ color: '#c8a83c', roughness: 0.35 }), 0, 0.05, 0, g, { cast: false });
  for (let i = 0; i < 6; i++) add(sph(0.035, 8, 6), toon({ color: i % 2 ? '#e8762b' : '#4f9a5c' }),
    Math.cos(i * 2.2) * 0.15, 0.08, Math.sin(i * 2.2) * 0.15, g, { cast: false });
  const spoon = add(cyl(0.016, 0.016, 0.42, 8), M.steel, 0.24, 0.14, 0.05, g); spoon.rotation.z = -0.7;
  for (let i = 0; i < 3; i++) { const st = add(sph(0.05, 10, 8),
    new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5 }), -0.08 + i * 0.08, 0.22 + i * 0.1, 0, g, { cast: false });
    st.userData.ndSkip = true; }
  return g; }
function phoneProp() {
  const g = new THREE.Group();
  add(tbox(0.3, 0.58, 0.05, 1), pbr({ color: '#24222a', roughness: 0.3, metalness: 0.5 }), 0, 0, 0, g);
  add(box(0.26, 0.5, 0.02), emissive('#7cc4ff', 0.9), 0, 0.01, 0.03, g, { cast: false });
  for (let i = 0; i < 4; i++) { const cr = add(box(0.2 - i * 0.03, 0.012, 0.01), M.white, -0.02 + i * 0.02, 0.16 - i * 0.1, 0.045, g, { cast: false });
    cr.rotation.z = 0.6 - i * 0.35; }
  add(sph(0.022, 8, 6), M.black, 0.09, 0.24, 0.04, g, { cast: false });
  g.rotation.z = -0.12; return g; }
function icePackProp() { // kompres es biru (ref clinic-machine.jpg ice pack)
  const g = new THREE.Group();
  const pack = add(tbox(0.52, 0.38, 0.14, 1), pbr({ color: '#7cc4e8', roughness: 0.22, metalness: 0.05, envMapIntensity: 1.3, transparent: true, opacity: 0.92 }), 0, 0, 0, g);
  sign(g, ['ICE'], 0.34, 0.2, 0, 0, 0.08, { bg: '#e8f6ff', fg: '#1c6ea8', border: '#1c6ea8' });
  for (let i = 0; i < 5; i++) add(sph(0.035, 8, 6), M.white, -0.18 + i * 0.09, 0.22, 0.03, g, { cast: false });
  g.rotation.z = 0.15; return g; }
function moneyProp() {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) add(tbox(0.56, 0.045, 0.3, 1), toon({ color: i % 2 ? '#7ab86a' : '#8fc47e' }),
    (i % 2) * 0.02 - 0.01, -0.14 + i * 0.048, 0, g).rotation.y = (i % 3 - 1) * 0.08;
  add(box(0.16, 0.3, 0.32), toon({ color: '#f2c14e' }), 0, 0, 0, g, { cast: false });
  sign(g, ['$'], 0.14, 0.14, 0, 0.16, 0.1, { bg: '#f2c14e', fg: '#1e6a3e', border: null });
  return g; }
function carProp(g, x, z, ry = 0) { // mobil merah (ref car.jpg: sedan/convertible merah side view)
  const s = grp(g, x, 0, z, ry);
  const red = pbr({ color: '#159a8c', roughness: 0.22, metalness: 0.35, envMapIntensity: 1.35 });
  const body = add(tbox(3.9, 0.72, 1.75, 2), red, 0, 0.68, 0, s);
  const nose = add(tbox(1.1, 0.5, 1.7, 1.6), red, 2.05, 0.58, 0, s); nose.rotation.z = -0.1;
  const cab = add(tbox(1.9, 0.68, 1.6, 1.8), red, -0.25, 1.32, 0, s);
  add(tbox(1.7, 0.55, 1.66, 1.6), M.window, -0.25, 1.34, 0, s, { cast: false });
  add(box(1.95, 0.1, 1.68), red, -0.25, 1.68, 0, s);
  for (const sz of [-1, 1]) {
    add(box(0.06, 0.5, 0.05), red, -0.25, 1.34, sz * 0.84, s, { cast: false });
    add(box(0.7, 0.07, 0.04), M.chrome, 0.35, 0.92, sz * 0.89, s, { cast: false }); // handle strip
    const mir = add(box(0.08, 0.18, 0.26), red, 0.72, 1.28, sz * 0.95, s);
    add(box(0.34, 0.2, 0.05), emissive('#fff2c0', 1.5), 2.52, 0.72, sz * 0.58, s, { cast: false }).rotation.y = 0.3;
    add(box(0.3, 0.16, 0.05), emissive('#ff4a4a', 1.2), -1.98, 0.78, sz * 0.6, s, { cast: false });
  }
  add(box(0.12, 0.34, 1.5), M.iron, 2.55, 0.45, 0, s); // grille/bumper
  add(box(0.12, 0.3, 1.6), M.chrome, -2.02, 0.42, 0, s);
  const wheel = (wx, wz) => { const w = grp(s, wx, 0.42, wz);
    const tire = add(cyl(0.42, 0.42, 0.3, 24), M.black, 0, 0, 0, w); tire.rotation.x = Math.PI / 2;
    const hub = add(cyl(0.21, 0.21, 0.32, 18), M.chrome, 0, 0, 0, w, { cast: false }); hub.rotation.x = Math.PI / 2;
    for (let i = 0; i < 5; i++) add(sph(0.035, 8, 6), M.iron, Math.cos(i * 1.26) * 0.12, Math.sin(i * 1.26) * 0.12, wz > 0 ? 0.17 : -0.17, w, { cast: false }); };
  wheel(1.45, 0.88); wheel(1.45, -0.88); wheel(-1.35, 0.88); wheel(-1.35, -0.88);
  return s; }
function clinicMachine(g, x, z) { // mesin Ear-Down: kabinet + layar + dial + selang + topi penyusut kaca
  const s = grp(g, x, 0, z);
  const teal = pbr({ color: '#159a8c', roughness: 0.35, metalness: 0.3, envMapIntensity: 1.1 });
  add(tbox(1.25, 2.3, 0.85, 1.6), teal, 0, 1.15, 0, s);
  add(tbox(1.35, 0.18, 0.95, 1), M.steel, 0, 2.38, 0, s);
  add(box(0.85, 0.62, 0.06), M.black, 0, 1.85, 0.45, s, { cast: false });
  sign(s, ['SNORE', 'POWER'], 0.78, 0.54, 0, 1.85, 0.49, { bg: '#0c2a3a', fg: '#7dffb0', border: null });
  const dials = [];
  for (let i = 0; i < 3; i++) { const d = grp(s, -0.36 + i * 0.36, 1.32, 0.46);
    add(cyl(0.13, 0.13, 0.05, 20), M.white, 0, 0, 0, d, { cast: false }).rotation.x = Math.PI / 2;
    const nd = add(box(0.025, 0.1, 0.02), M.red, 0, 0.045, 0.035, d, { cast: false }); dials.push(d); }
  const cols = ['#e2453c', '#f2c14e', '#4f9a5c', '#3fa8d8'];
  const lamps = [];
  for (let i = 0; i < 4; i++) { const l = add(sph(0.055, 12, 10), emissive(cols[i], 1.5), -0.42 + i * 0.28, 1.02, 0.46, s, { cast: false });
    l.userData.ndSkip = true; lamps.push(l); }
  add(box(0.9, 0.5, 0.05), M.steel, 0, 0.55, 0.44, s, { cast: false });
  for (let i = 0; i < 5; i++) add(box(0.8, 0.04, 0.03), M.iron, 0, 0.38 + i * 0.09, 0.47, s, { cast: false });
  // selang ke topi penyusut
  const hosePts = [new THREE.Vector3(0.55, 2.1, 0.2), new THREE.Vector3(1.25, 2.45, 0.35),
    new THREE.Vector3(1.85, 2.3, 0.25), new THREE.Vector3(2.05, 1.95, 0.15)];
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hosePts), 32, 0.055, 10), toon({ color: '#3c4258' }), 0, 0, 0, s);
  const dome = grp(s, 2.05, 1.62, 0.15);
  const glass = add(sph(0.52, 26, 18), M.glass, 0, 0, 0, dome, { cast: false });
  glass.scale.y = 0.78; glass.userData.ndSkip = true;
  add(new THREE.TorusGeometry(0.5, 0.07, 12, 28), teal, 0, -0.18, 0, dome).rotation.x = Math.PI / 2;
  const rollers = [];
  for (const sx of [-1, 1]) { const r = add(cyl(0.11, 0.11, 0.34, 14), pbr({ color: '#e86a9a', roughness: 0.45 }),
      sx * 0.42, -0.28, 0, dome); r.rotation.z = Math.PI / 2; rollers.push(r); }
  anim((W2, f) => { const on = ['machine', 'result', 'rich3'].includes(W2.shot);
    dials.forEach((d, i) => { d.rotation.z = on ? Math.sin(f * 0.14 + i * 2) * 0.9 : -0.6 + i * 0.3; });
    lamps.forEach((l, i) => { const lit = on && ((f >> 3) + i) % 4 === 0;
      l.material.color.set(cols[i]).multiplyScalar(lit ? 2.0 : 0.75); });
    rollers.forEach((r, i) => { r.rotation.x = on ? f * 0.35 * (i ? -1 : 1) : 0; });
    dome.position.y = 1.62 + (on ? Math.sin(f * 0.16) * 0.045 : 0); });
  return s; }
function wideHatStand(g, x, z) { // rak topi lebar (ref wide-hat.jpg)
  const s = grp(g, x, 0, z);
  add(cyl(0.05, 0.07, 2.0, 10), M.woodD, 0, 1.0, 0, s);
  const cols = ['#e9c86f', '#e2453c', '#3fa8d8', '#e86a9a'];
  for (let i = 0; i < 4; i++) { const y = 0.65 + i * 0.42, a = i * 1.7;
    const hx = Math.cos(a) * 0.42, hz = Math.sin(a) * 0.42;
    const brim = add(cyl(0.46, 0.5, 0.045, 24), toon({ color: cols[i] }), hx, y, hz, s); brim.rotation.z = 0.14;
    add(cyl(0.2, 0.24, 0.22, 18), toon({ color: cols[i] }), hx, y + 0.12, hz, s); }
  return s; }

// ---------- 10 sub-lokasi ----------
// ===== PROP BERSIH (dipakai selektif, tidak ditumpuk) =====
    function dragon3D(s=1,covered=false){ const g=new THREE.Group();
      // naga raksasa tidur melingkar (ref sleeping-dragon.jpg ilustrasi:
      // badan melingkar, tanduk, sayap terlipat, ekor melingkari badan)
      const skin=pbr({color:'#2e9a7a',roughness:0.55,envMapIntensity:0.9});
      const skin2=pbr({color:'#23806a',roughness:0.6,envMapIntensity:0.85});
      const belly=pbr({color:'#f6e3b8',roughness:0.7});
      const body=add(sph(1.05,28,20),skin,0,0.72,-0.25,g); body.scale.set(1.35,0.82,1.05);
      const bel=add(sph(0.92,24,16),belly,0.18,0.52,0.28,g,{cast:false}); bel.scale.set(1.15,0.66,0.9);
      for(let i=0;i<7;i++){ const a=-0.9+i*0.32;
        const spike=add(new THREE.ConeGeometry(0.13,0.34,8),pbr({color:'#f2b733',roughness:0.5}),Math.sin(a)*1.25,1.42-Math.abs(i-3)*0.07,-0.25-Math.cos(a)*0.55,g,{cast:false});
        spike.rotation.z=-Math.sin(a)*0.5; }
      const head=new THREE.Group(); head.position.set(1.28,0.62,0.55); head.rotation.y=0.5; g.add(head);
      const skull=add(sph(0.52,26,18),skin,0,0.12,0,head); skull.scale.set(1.05,0.85,0.95);
      const snout=add(sph(0.36,22,16),skin2,0.42,-0.02,0.18,head); snout.scale.set(1.25,0.72,0.95);
      add(sph(0.30,20,14),belly,0.40,-0.20,0.18,head,{cast:false}).scale.set(1.2,0.55,0.9);
      for(const sd of [-1,1]){
        add(sph(0.075,12,10),pbr({color:'#173f35',roughness:0.4}),0.82,0.06,0.18+sd*0.16,head,{cast:false});
        const horn=add(new THREE.ConeGeometry(0.11,0.62,10),pbr({color:'#fdf3d8',roughness:0.45}),-0.28,0.52,sd*0.30,head);
        horn.rotation.z=0.85; horn.rotation.x=sd*0.35;
        const fin=add(new THREE.ConeGeometry(0.26,0.55,4),pbr({color:'#e8762b',roughness:0.6,emissive:'#e8762b',emissiveIntensity:0.15}),-0.42,0.18,sd*0.48,head,{cast:false});
        fin.rotation.x=sd*1.25; fin.scale.z=0.35;
        const eye=add(new THREE.TorusGeometry(0.13,0.028,8,18,Math.PI),pbr({color:'#173f35',roughness:0.5}),0.30,0.30,sd*0.44,head,{cast:false});
        eye.rotation.y=sd*0.5; eye.rotation.z=Math.PI;
        add(sph(0.09,12,10),pbr({color:'#ff9a8a',roughness:0.7,emissive:'#ff7a5c',emissiveIntensity:0.25}),0.55,-0.08,sd*0.46,head,{cast:false}).scale.set(1,0.7,0.4);
        const tooth=add(new THREE.ConeGeometry(0.045,0.16,8),pbr({color:'#ffffff',roughness:0.35}),0.72,-0.24,0.18+sd*0.20,head,{cast:false});
        tooth.rotation.x=Math.PI; }
      // sayap terlipat oranye di punggung
      for(const sd of [-1,1]){ const wing=add(sph(0.78,22,14),pbr({color:'#e8762b',roughness:0.6,envMapIntensity:0.8}),-0.35,1.28,-0.35+sd*0.42,g);
        wing.scale.set(1.25,0.30,0.62); wing.rotation.z=0.38; wing.rotation.y=sd*0.5;
        for(let i=0;i<3;i++){ const rib=add(cyl(0.03,0.045,1.05,8),skin2,-0.55+i*0.28,1.42,-0.35+sd*0.42,g,{cast:false});
          rib.rotation.z=1.15; rib.rotation.y=sd*0.5; } }
      // kaki tucked + cakar
      for(const [lx,lz] of [[0.95,0.75],[-0.95,0.65],[0.75,-0.95]]){
        const leg=add(sph(0.34,18,12),skin2,lx,0.30,lz,g); leg.scale.set(1.1,0.75,0.9);
        for(let i=0;i<3;i++) add(new THREE.ConeGeometry(0.05,0.18,8),pbr({color:'#fdf3d8',roughness:0.4}),lx+0.30,0.14,lz-0.14+i*0.14,g,{cast:false}).rotation.z=-1.35; }
      // ekor melingkari badan + ujung spade
      const tailPts=[]; for(let i=0;i<=10;i++){ const a=2.6-i*0.34;
        tailPts.push(new THREE.Vector3(Math.cos(a)*1.62,0.30+Math.sin(i*0.9)*0.05,Math.sin(a)*1.18-0.1)); }
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts),32,0.17,10),skin2,0,0,0,g);
      const spade=add(new THREE.ConeGeometry(0.24,0.5,4),pbr({color:'#e8762b',roughness:0.55}),tailPts[10].x,0.42,tailPts[10].z,g,{cast:false});
      spade.scale.z=0.4; spade.rotation.z=-0.6;
      if(covered){ const bl=blanket3D(2.15); bl.position.set(-0.15,1.30,-0.15); bl.rotation.set(0.25,0.3,0.12); g.add(bl); }
      // Zzz melayang + napas: badan mengembang pelan
      const zs=[];
      for(let i=0;i<3;i++){ const z=new THREE.Group();
        sign(z,['Z'],0.20+i*0.05,0.20+i*0.05,0,0,0,{bg:'#7a5fd0',fg:'#ffffff',border:'#ffd94e'});
        z.position.set(1.95+i*0.34,1.35+i*0.42,0.95); g.add(z); zs.push(z); }
      const ph=Math.random()*6.28;
      anim((W2,f)=>{ const br=1+Math.sin(f*0.045+ph)*0.022;
        body.scale.set(1.35*br,0.82*(2-br),1.05*br);
        head.position.y=0.62+Math.sin(f*0.045+ph)*0.035;
        zs.forEach((z,i)=>{ const u=((f*0.008+i/3)%1);
          z.position.set(1.95+u*0.9,1.30+u*1.25,0.95); z.rotation.z=Math.sin(f*0.05+i)*0.14;
          const sc=0.75+u*0.55; z.scale.setScalar(sc); }); });
      g.userData.head=head; g.scale.setScalar(s); return g; }
    function turbine3D(s=1,speed=1){ const g=new THREE.Group();
      // turbin angin (ref wind-turbine.jpg): menara putih ramping,
      // nacelle, 3 bilah panjang ramping
      add(cyl(0.30,0.42,0.35,16),pbr({color:'#dfe6ee',roughness:0.6}),0,0.17,0,g);
      add(cyl(0.085,0.17,2.9,14),pbr({color:'#ffffff',roughness:0.42,envMapIntensity:1.0}),0,1.75,0,g);
      const nac=add(sph(0.24,16,12),pbr({color:'#ffffff',roughness:0.42}),0,3.28,-0.10,g); nac.scale.set(0.85,0.85,1.7);
      const rotor=new THREE.Group(); rotor.position.set(0,3.28,0.34); g.add(rotor);
      add(sph(0.17,16,12),pbr({color:'#e8762b',roughness:0.45}),0,0,0.05,rotor);
      for(let i=0;i<3;i++){ const bg=new THREE.Group(); bg.rotation.z=i*Math.PI*2/3; rotor.add(bg);
        const blade=add(sph(0.62,16,10),pbr({color:'#ffffff',roughness:0.4,envMapIntensity:1.05}),0,0.78,0,bg);
        blade.scale.set(0.20,1.45,0.055); blade.rotation.y=0.35;
        add(sph(0.10,10,8),pbr({color:'#e8762b',roughness:0.5}),0,1.62,0,bg,{cast:false}).scale.set(0.7,1.1,0.4); }
      const ph=Math.random()*6.28;
      anim((W2,f)=>{ rotor.rotation.z=ph+f*0.055*speed; });
      g.userData.rotor=rotor; g.scale.setScalar(s); return g; }
    function capsuleHouse(s=1,wall='#ffffff',dome='#e8762b'){ const g=new THREE.Group();
      // rumah kapsul sci-fi toy-like: badan silinder putih/teal,
      // kubah warna, jendela bulat kaca menyala, pintu lengkung
      add(cyl(0.78,0.86,1.55,22),pbr({color:wall,roughness:0.5,envMapIntensity:0.9}),0,0.78,0,g);
      const dm=add(sph(0.82,24,14),pbr({color:dome,roughness:0.45,envMapIntensity:1.0}),0,1.62,0,g); dm.scale.y=0.72;
      add(cyl(0.86,0.86,0.10,22),pbr({color:'#159a8c',roughness:0.5}),0,1.52,0,g,{cast:false});
      add(cyl(0.10,0.10,0.42,10),pbr({color:'#dfe6ee',roughness:0.4,metalness:0.5}),0.35,2.25,-0.2,g,{cast:false});
      add(sph(0.11,12,10),pbr({color:'#ffd94e',roughness:0.4,emissive:'#ffca3e',emissiveIntensity:0.8}),0.35,2.52,-0.2,g,{cast:false});
      for(const a of [-0.85,0,0.85]){ const wx=Math.sin(a)*0.80, wz=Math.cos(a)*0.80;
        const win=add(cyl(0.21,0.21,0.07,18),pbr({color:'#bfe9ff',roughness:0.15,envMapIntensity:1.4,emissive:'#7fd4ff',emissiveIntensity:0.55}),wx,1.08,wz,g,{cast:false});
        win.rotation.x=Math.PI/2; win.rotation.y=a;
        const rim=add(new THREE.TorusGeometry(0.21,0.035,8,20),pbr({color:'#159a8c',roughness:0.45}),wx,1.08,wz,g,{cast:false});
        rim.rotation.y=a; }
      add(box(0.46,0.92,0.09),pbr({color:'#24365e',roughness:0.55}),0,0.46,0.82,g,{cast:false});
      add(sph(0.05,10,8),pbr({color:'#ffd94e',roughness:0.35,metalness:0.6}),0.15,0.48,0.89,g,{cast:false});
      g.scale.setScalar(s); return g; }
    function clockTower(s=1){ const g=new THREE.Group();
      add(box(0.85,2.9,0.85),pbr({color:'#ffffff',roughness:0.55,envMapIntensity:0.85}),0,1.45,0,g);
      add(box(1.0,0.22,1.0),pbr({color:'#159a8c',roughness:0.5}),0,2.95,0,g);
      const roof=add(new THREE.ConeGeometry(0.78,1.05,4),pbr({color:'#e8762b',roughness:0.55}),0,3.58,0,g); roof.rotation.y=Math.PI/4;
      const face=add(cyl(0.36,0.36,0.08,24),pbr({color:'#fdf6e0',roughness:0.5}),0,2.35,0.45,g,{cast:false}); face.rotation.x=Math.PI/2;
      const rim=add(new THREE.TorusGeometry(0.36,0.05,8,24),pbr({color:'#24365e',roughness:0.5}),0,2.35,0.48,g,{cast:false});
      const h1=add(box(0.05,0.26,0.03),pbr({color:'#24365e',roughness:0.5}),0,2.45,0.51,g,{cast:false});
      const h2=add(box(0.04,0.32,0.03),pbr({color:'#e8762b',roughness:0.5}),0.10,2.35,0.51,g,{cast:false}); h2.rotation.z=-1.1;
      add(box(0.42,0.85,0.08),pbr({color:'#24365e',roughness:0.55}),0,0.43,0.44,g,{cast:false});
      anim((W2,f)=>{ h2.rotation.z=-1.1-f*0.01; });
      g.scale.setScalar(s); return g; }
    function pine3D(s=1){ const g=new THREE.Group();
      add(cyl(0.09,0.13,0.7,10),pbr({color:'#7a5230',roughness:0.9}),0,0.35,0,g);
      const cols=['#2e7d42','#35954e','#43a047'];
      for(let i=0;i<3;i++){ const c=add(new THREE.ConeGeometry(0.62-i*0.16,0.95,12),pbr({color:cols[i],roughness:0.85}),0,0.95+i*0.52,0,g); }
      g.scale.setScalar(s); return g; }
    function mountain3D(s=1){ const g=new THREE.Group();
      const m=add(new THREE.ConeGeometry(1.6,2.6,7),pbr({color:'#8a86a8',roughness:0.95}),0,1.3,0,g); m.scale.z=0.75;
      const cap=add(new THREE.ConeGeometry(0.46,0.78,7),pbr({color:'#ffffff',roughness:0.8}),0,2.42,0,g,{cast:false}); cap.scale.z=0.75;
      const m2=add(new THREE.ConeGeometry(1.05,1.8,7),pbr({color:'#7a7698',roughness:0.95}),1.35,0.9,-0.3,g); m2.scale.z=0.75;
      g.scale.setScalar(s); return g; }
    function drone3D(s=1){ const g=new THREE.Group();
      const body=add(sph(0.30,18,12),pbr({color:'#ffffff',roughness:0.4,envMapIntensity:1.1}),0,0,0,g); body.scale.set(1.25,0.62,1.0);
      add(sph(0.11,14,10),pbr({color:'#24365e',roughness:0.25,envMapIntensity:1.3,emissive:'#3fd8c8',emissiveIntensity:0.7}),0,-0.02,0.28,g,{cast:false});
      const rotors=[];
      for(const [rx,rz] of [[-0.42,-0.3],[0.42,-0.3],[-0.42,0.3],[0.42,0.3]]){
        add(cyl(0.03,0.03,0.5,8),pbr({color:'#5c6b7a',roughness:0.5,metalness:0.5}),rx*0.6,0.08,rz*0.6,g,{cast:false}).rotation.z=rx>0?1.1:-1.1;
        const disc=add(cyl(0.24,0.24,0.025,18),pbr({color:'#dfe6ee',roughness:0.4,transparent:true,opacity:0.65}),rx,0.16,rz,g,{cast:false});
        rotors.push(disc); }
      const ph=Math.random()*6.28; let y0=null;
      anim((W2,f)=>{ if(y0===null) y0=g.position.y; g.position.y=y0+Math.sin(f*0.07+ph)*0.09;
        g.rotation.z=Math.sin(f*0.05+ph)*0.07; g.rotation.y=Math.sin(f*0.03+ph)*0.35;
        rotors.forEach((r,i)=>{ r.rotation.y=f*0.9+i; }); });
      g.scale.setScalar(s); return g; }
    function catPudding(s=1){ const g=new THREE.Group();
      // kucing oranye tabby (ref orange-cat.jpg): badan duduk,
      // telinga segitiga, garis tabby, ekor melengkung, kaki depan
      const fur=pbr({color:'#e8862b',roughness:0.75});
      const furD=pbr({color:'#c96a1e',roughness:0.8});
      const body=add(sph(0.34,20,14),fur,0,0.42,0,g); body.scale.set(0.95,1.15,0.9);
      add(sph(0.24,18,12),pbr({color:'#fdf0dc',roughness:0.8}),0,0.38,0.20,g,{cast:false}).scale.set(0.8,1.05,0.6);
      add(sph(0.27,22,16),fur,0,0.92,0.04,g);
      for(const sd of [-1,1]){
        const ear=add(new THREE.ConeGeometry(0.11,0.24,4),fur,sd*0.17,1.18,0.02,g); ear.rotation.z=sd*-0.18; ear.scale.z=0.6;
        add(new THREE.ConeGeometry(0.06,0.14,4),pbr({color:'#ffb3c8',roughness:0.7}),sd*0.17,1.16,0.07,g,{cast:false}).scale.z=0.5;
        add(sph(0.045,10,8),pbr({color:'#24222a',roughness:0.35}),sd*0.10,0.95,0.28,g,{cast:false});
        const leg=add(cyl(0.055,0.065,0.42,10),fur,sd*0.14,0.21,0.24,g,{cast:false});
        add(sph(0.09,12,8),pbr({color:'#fdf0dc',roughness:0.8}),sd*0.14,0.05,0.32,g,{cast:false}).scale.set(1,0.55,1.25);
        for(let i=0;i<3;i++){ const st=add(new THREE.TorusGeometry(0.30-i*0.03,0.022,6,20),furD,0,0.55+i*0.18,-0.02,g,{cast:false});
          st.rotation.x=Math.PI/2; st.scale.set(1,0.9,1); } }
      add(sph(0.035,10,8),pbr({color:'#e86a9a',roughness:0.6}),0,0.86,0.30,g,{cast:false}).scale.set(1.2,0.8,0.7);
      const tailPts=[new THREE.Vector3(0.30,0.16,-0.15),new THREE.Vector3(0.55,0.12,0.05),new THREE.Vector3(0.58,0.35,0.28),new THREE.Vector3(0.45,0.62,0.34)];
      const tail=add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts),16,0.065,8),furD,0,0,0,g);
      const ph=Math.random()*6.28;
      anim((W2,f)=>{ tail.rotation.y=Math.sin(f*0.09+ph)*0.22;
        if(g.userData.y0===undefined) g.userData.y0=g.position.y; g.position.y=g.userData.y0+Math.abs(Math.sin(f*0.06+ph))*0.015; });
      g.scale.setScalar(s); return g; }
    function laundry3D(s=1){ const g=new THREE.Group();
      // jemuran (ref laundry-line.jpg): tiang, tali, kemeja warna
      // berkibar, kaus kaki terbang
      for(const sd of [-1,1]) add(cyl(0.045,0.055,1.9,10),pbr({color:'#7a5230',roughness:0.9}),sd*1.25,0.95,0,g);
      const linePts=[new THREE.Vector3(-1.25,1.82,0),new THREE.Vector3(0,1.68,0.06),new THREE.Vector3(1.25,1.82,0)];
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(linePts),16,0.018,6),pbr({color:'#5c6b7a',roughness:0.6}),0,0,0,g,{cast:false});
      const cols=['#e2453c','#ffd94e','#3fa8d8','#ffffff','#ff8fb3'];
      const shirts=[];
      for(let i=0;i<5;i++){ const sh=new THREE.Group(); sh.position.set(-0.95+i*0.48,1.74-Math.abs(i-2)*-0.03,0.03); g.add(sh);
        add(box(0.38,0.52,0.035),pbr({color:cols[i],roughness:0.85}),0,-0.30,0,sh);
        for(const sd of [-1,1]){ const sl=add(box(0.16,0.26,0.035),pbr({color:cols[i],roughness:0.85}),sd*0.26,-0.16,0,sh,{cast:false}); sl.rotation.z=sd*0.5; }
        add(box(0.05,0.10,0.05),pbr({color:'#f2b733',roughness:0.6}),-0.12,0.0,0,sh,{cast:false});
        add(box(0.05,0.10,0.05),pbr({color:'#f2b733',roughness:0.6}),0.12,0.0,0,sh,{cast:false});
        shirts.push(sh); }
      const socks=[];
      for(let i=0;i<3;i++){ const sk=new THREE.Group();
        add(box(0.13,0.34,0.04),pbr({color:['#ffffff','#ffd94e','#ff8fb3'][i],roughness:0.85}),0,0,0,sk);
        add(box(0.20,0.12,0.04),pbr({color:['#ffffff','#ffd94e','#ff8fb3'][i],roughness:0.85}),0.05,-0.20,0,sk,{cast:false});
        g.add(sk); socks.push(sk); }
      const ph=Math.random()*6.28;
      anim((W2,f)=>{ shirts.forEach((sh,i)=>{ sh.rotation.x=Math.sin(f*0.14+ph+i*1.2)*0.30;
          sh.rotation.z=Math.sin(f*0.11+ph+i)*0.10; });
        socks.forEach((sk,i)=>{ const u=((f*0.010+i/3)%1);
          sk.position.set(-1.1+u*2.6,1.55+Math.sin(u*9+ph)*0.35,0.45+Math.cos(u*7+i)*0.2);
          sk.rotation.z=u*7+i; sk.rotation.y=u*5; }); });
      g.scale.setScalar(s); return g; }
    function bakery3D(s=1){ const g=new THREE.Group();
      // bakery (ref bakery-bread.jpg): rak roti cokelat berlapis,
      // karung tepung, kincir mini, papan SNORE FLOUR
      add(box(1.9,1.5,0.55),pbr({color:'#a9743f',roughness:0.9}),0,0.85,-0.25,g);
      for(let sh=0;sh<3;sh++){ add(box(1.8,0.07,0.62),pbr({color:'#7a5230',roughness:0.9}),0,0.42+sh*0.48,0.02,g,{cast:false});
        for(let i=0;i<4;i++){ const loaf=add(sph(0.20,16,12),pbr({color:sh%2?'#b8742e':'#8a5220',roughness:0.75}),-0.66+i*0.44,0.58+sh*0.48,0.05,g,{cast:false});
          loaf.scale.set(1.15,0.72,0.85);
          for(let k=0;k<3;k++) add(box(0.03,0.02,0.16),pbr({color:'#f6e3b8',roughness:0.8}),-0.74+i*0.44+k*0.09,0.72+sh*0.48,0.05,g,{cast:false}).rotation.y=0.5; } }
      for(const [sx,sz] of [[-1.15,0.35],[1.15,0.30]]){
        const sack=add(sph(0.34,16,12),pbr({color:'#f2e8dc',roughness:0.95}),sx,0.34,sz,g); sack.scale.set(0.9,1.05,0.9);
        add(cyl(0.20,0.24,0.16,14),pbr({color:'#ffffff',roughness:0.9}),sx,0.72,sz,g,{cast:false}); }
      const mill=turbine3D(0.42,1.6); mill.position.set(1.25,0,-0.55); g.add(mill);
      g.scale.setScalar(s); return g; }
    function schoolUnit3D(s=1){ const g=new THREE.Group();
      // sekolah (ref school.jpg): gedung bata+ kaca, papan SNORE
      // SCHOOL, PR terbang keluar jendela ke pohon
      add(box(2.3,1.7,0.9),pbr({color:'#c46a4a',roughness:0.9}),0,0.95,-0.3,g);
      add(box(2.5,0.20,1.1),pbr({color:'#24365e',roughness:0.7}),0,1.90,-0.3,g);
      add(box(0.85,1.15,0.10),pbr({color:'#3fa8d8',roughness:0.2,envMapIntensity:1.3,emissive:'#bfe9ff',emissiveIntensity:0.5}),0,0.72,0.18,g,{cast:false});
      for(const wx of [-0.78,0.78]) for(const wy of [0.62,1.28])
        add(box(0.52,0.48,0.08),pbr({color:'#bfe9ff',roughness:0.2,envMapIntensity:1.3,emissive:'#dff4ff',emissiveIntensity:0.6}),wx,wy,0.18,g,{cast:false});
      const tree=pine3D(1.15); tree.position.set(1.75,0,0.45); g.add(tree);
      const papers=[];
      for(let i=0;i<6;i++){ const p=add(box(0.30,0.40,0.015),pbr({color:'#ffffff',roughness:0.9}),0,1.3,0.4,g,{cast:false});
        papers.push(p); }
      const ph=Math.random()*6.28;
      anim((W2,f)=>{ papers.forEach((p,i)=>{ const u=((f*0.009+i/6)%1);
          p.position.set(-0.8+u*2.7,1.25+Math.sin(u*8+ph+i)*0.45+u*0.5,0.45+Math.cos(u*6+i)*0.25);
          p.rotation.set(u*7+i,u*5,u*6); }); });
      g.scale.setScalar(s); return g; }
    function archive3D(s=1){ const g=new THREE.Group();
      // arsip kota: rak buku warna, buku besar terbuka, papan
      // ARCHIVE 900, pencari menghitung di balik batu
      add(box(2.1,1.9,0.45),pbr({color:'#7a5230',roughness:0.9}),-0.35,1.05,-0.45,g);
      const cols=['#e2453c','#ffd94e','#43a047','#3fa8d8','#7a5fd0','#e8762b'];
      for(let sh=0;sh<3;sh++) for(let i=0;i<7;i++)
        add(box(0.17,0.42+((i+sh)%3)*0.06,0.30),pbr({color:cols[(i+sh*2)%6],roughness:0.8}),-1.18+i*0.27,0.55+sh*0.58,-0.18,g,{cast:false});
      const book=new THREE.Group(); book.position.set(0.75,0.55,0.35); book.rotation.x=-0.5; g.add(book);
      for(const sd of [-1,1]){ const pg=add(box(0.62,0.05,0.85),pbr({color:'#fdf6e0',roughness:0.9}),sd*0.32,0,0,book); pg.rotation.z=sd*-0.16;
        for(let i=0;i<4;i++) add(box(0.44,0.015,0.05),pbr({color:'#8a7a5c',roughness:0.9}),sd*0.32,0.045,-0.28+i*0.18,book,{cast:false}); }
      add(box(1.35,0.07,0.92),pbr({color:'#8a2e2e',roughness:0.7}),0,-0.05,0,book,{cast:false});
      g.scale.setScalar(s); return g; }
    function gear3D(s=1,col='#c9962e'){ const g=new THREE.Group();
      // gir kuningan (ref gear.jpg): cakram + gigi + lubang poros
      const brass=pbr({color:col,roughness:0.35,metalness:0.75,envMapIntensity:1.25});
      const disc=add(cyl(0.52,0.52,0.16,28),brass,0,0,0,g); disc.rotation.x=Math.PI/2;
      for(let i=0;i<12;i++){ const a=i/12*Math.PI*2;
        const tooth=add(box(0.16,0.20,0.16),brass,Math.cos(a)*0.60,Math.sin(a)*0.60,0,g,{cast:false});
        tooth.rotation.z=a; }
      add(cyl(0.17,0.17,0.22,18),pbr({color:'#5c6b7a',roughness:0.4,metalness:0.7}),0,0,0,g,{cast:false}).rotation.x=Math.PI/2;
      for(let i=0;i<4;i++){ const a=i/4*Math.PI*2+0.4;
        add(sph(0.09,12,8),pbr({color:'#7a5a1e',roughness:0.5,metalness:0.6}),Math.cos(a)*0.34,Math.sin(a)*0.34,0.09,g,{cast:false}).scale.z=0.5; }
      g.scale.setScalar(s); return g; }
    function blanket3D(s=1){ const g=new THREE.Group();
      // selimut patchwork (ref blanket.jpg warna berlapis): petak
      // warna-warni + tepi rumbai
      const cols=['#e86a9a','#ffd94e','#3fd8c8','#e8762b','#7a5fd0','#43a047'];
      for(let r=0;r<4;r++) for(let c=0;c<5;c++){
        const patch=add(box(0.52,0.07,0.52),pbr({color:cols[(r*2+c)%6],roughness:0.92}),-1.05+c*0.53,Math.sin(c*0.9+r)*0.05,-0.80+r*0.53,g,{cast:false});
        patch.rotation.z=Math.sin(c+r)*0.05; }
      for(let i=0;i<9;i++) add(cyl(0.018,0.018,0.22,6),pbr({color:'#fdf3d8',roughness:0.9}),-1.25+i*0.31,-0.06,1.12,g,{cast:false}).rotation.x=0.4;
      g.scale.setScalar(s); return g; }
    function blanketMachine3D(s=1){ const g=new THREE.Group();
      // mesin selimut raksasa: rangka kayu, selimut patchwork
      // tergantung, gir besar berputar, tali tarik, blueprint
      for(const sd of [-1,1]){ add(cyl(0.09,0.11,2.6,12),pbr({color:'#7a5230',roughness:0.9}),sd*1.55,1.3,-0.3,g);
        const brace=add(cyl(0.06,0.06,1.9,10),pbr({color:'#8a5f33',roughness:0.9}),sd*1.55,0.85,0.35,g,{cast:false}); brace.rotation.x=0.7; }
      add(cyl(0.09,0.09,3.3,12),pbr({color:'#5c6b7a',roughness:0.45,metalness:0.6}),0,2.55,-0.3,g).rotation.z=Math.PI/2;
      const bl=blanket3D(1.05); bl.position.set(0,1.95,-0.28); bl.rotation.x=1.15; g.add(bl);
      const gears=[];
      for(const [gx,gy,gs] of [[-1.85,0.85,0.95],[-1.30,1.75,0.62],[1.85,0.85,0.95]]){
        const gr=gear3D(gs); gr.position.set(gx,gy,0.15); g.add(gr); gears.push(gr); }
      const ropePts=[new THREE.Vector3(-1.85,0.85,0.30),new THREE.Vector3(-0.6,0.45,0.85),new THREE.Vector3(0.7,0.45,0.85),new THREE.Vector3(1.85,0.85,0.30)];
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ropePts),24,0.045,8),pbr({color:'#c8a878',roughness:0.95}),0,0,0,g,{cast:false});
      add(box(0.95,0.72,0.05),pbr({color:'#2e5aa8',roughness:0.85}),1.05,0.62,0.72,g);
      const ph=Math.random()*6.28;
      anim((W2,f)=>{ gears.forEach((gr,i)=>{ gr.rotation.z=f*0.03*(i%2?-1.5:1)+ph; });
        bl.rotation.x=1.15+Math.sin(f*0.06+ph)*0.05; });
      g.scale.setScalar(s); return g; }
    function cannon3D(s=1){ const g=new THREE.Group();
      // meriam pengantar tidur LULLABY UNIT: laras besar, roda,
      // bantal proyektil, papan nama
      const barrel=add(cyl(0.30,0.38,1.7,20),pbr({color:'#5c6b7a',roughness:0.4,metalness:0.65,envMapIntensity:1.1}),0.25,0.95,0,g);
      barrel.rotation.z=-1.05;
      const muzzle=add(new THREE.TorusGeometry(0.32,0.07,10,22),pbr({color:'#e8762b',roughness:0.5}),0.98,1.55,0,g); muzzle.rotation.y=Math.PI/2; muzzle.rotation.z=0.5;
      add(box(1.15,0.45,0.75),pbr({color:'#7a5230',roughness:0.9}),-0.15,0.55,0,g);
      for(const sd of [-1,1]){ const wheel=add(new THREE.TorusGeometry(0.42,0.09,10,24),pbr({color:'#3a2a1c',roughness:0.7}),-0.15,0.44,sd*0.48,g);
        for(let i=0;i<4;i++){ const sp=add(cyl(0.035,0.035,0.78,8),pbr({color:'#a9743f',roughness:0.9}),-0.15,0.44,sd*0.48,g,{cast:false}); sp.rotation.z=i*Math.PI/4; } }
      const pillow=add(sph(0.34,16,12),pbr({color:'#fdf6e0',roughness:0.95}),1.35,1.85,0,g,{cast:false}); pillow.scale.set(1.25,0.7,0.95);
      g.scale.setScalar(s); return g; }
    function fanUnit3D(s=1){ const g=new THREE.Group();
      // kipas meja (ref desk-fan.jpg): sangkar lingkaran, bilah,
      // AC dinding, es krim meleleh
      const cage=add(new THREE.TorusGeometry(0.52,0.045,10,28),pbr({color:'#3a3f4a',roughness:0.45,metalness:0.6}),0,1.05,0,g);
      for(let i=0;i<6;i++){ const a=i/6*Math.PI;
        const bar=add(cyl(0.012,0.012,1.0,6),pbr({color:'#8a929e',roughness:0.5,metalness:0.6}),0,1.05,0.03,g,{cast:false}); bar.rotation.z=a; }
      const blades=new THREE.Group(); blades.position.set(0,1.05,-0.04); g.add(blades);
      for(let i=0;i<3;i++){ const b=add(sph(0.30,14,10),pbr({color:'#dfe6ee',roughness:0.4}),0,0.26,0,blades,{cast:false});
        b.scale.set(0.75,1.05,0.18); const holder=new THREE.Group(); holder.rotation.z=i*Math.PI*2/3; }
      add(sph(0.14,14,10),pbr({color:'#3a3f4a',roughness:0.45}),0,1.05,0.06,g,{cast:false});
      add(cyl(0.05,0.07,0.55,10),pbr({color:'#3a3f4a',roughness:0.5,metalness:0.5}),0,0.32,0,g);
      add(cyl(0.34,0.40,0.10,18),pbr({color:'#3a3f4a',roughness:0.5}),0,0.06,0,g);
      add(box(1.15,0.42,0.30),pbr({color:'#ffffff',roughness:0.55}),1.35,1.95,-0.35,g);
      for(let i=0;i<4;i++) add(box(1.0,0.045,0.04),pbr({color:'#b8c4d0',roughness:0.6}),1.35,1.86+i*0.09,-0.18,g,{cast:false});
      const cone=add(new THREE.ConeGeometry(0.20,0.55,14),pbr({color:'#d99a4e',roughness:0.8}),-1.05,0.55,0.35,g); cone.rotation.x=Math.PI;
      add(sph(0.24,16,12),pbr({color:'#ff8fb3',roughness:0.55}),-1.05,0.92,0.35,g).scale.y=0.85;
      const drip=add(sph(0.07,10,8),pbr({color:'#ff8fb3',roughness:0.4}),-0.88,0.68,0.42,g,{cast:false}); drip.scale.set(0.7,1.8,0.7);
      anim((W2,f)=>{ blades.rotation.z=Math.sin(f*0.02)*0.4; drip.position.y=0.68-Math.abs(Math.sin(f*0.05))*0.10; });
      g.scale.setScalar(s); return g; }
    function townPerson(s=1,col='#159a8c',hairCol='#241a14',happy=true){ const g=new THREE.Group();
      const body=add(sph(0.30,20,14),pbr({color:col,roughness:0.62,envMapIntensity:0.8}),0,1.02,0,g); body.scale.set(0.92,1.25,0.78);
      add(sph(0.27,22,16),pbr({color:'#ffffff',roughness:0.5}),0,1.62,0,g);
      const hair=add(sph(0.285,22,14),pbr({color:hairCol,roughness:0.85}),0,1.72,-0.05,g,{cast:false}); hair.scale.set(1,0.66,1);
      for(const sd of [-1,1]){ add(sph(0.042,10,8),pbr({color:'#24222a',roughness:0.4}),sd*0.10,1.64,0.25,g,{cast:false});
        const leg=add(cyl(0.065,0.075,0.52,10),pbr({color:'#24365e',roughness:0.85}),sd*0.16,0.42,0.03,g,{cast:false});
        leg.rotation.z=sd*0.14;
        add(box(0.22,0.10,0.38),pbr({color:'#3a2a1c',roughness:0.55}),sd*0.20,0.14,0.10,g,{cast:false});
        add(box(0.24,0.035,0.40),pbr({color:'#ffffff',roughness:0.7}),sd*0.20,0.085,0.10,g,{cast:false});
        const arm=add(cyl(0.04,0.05,0.58,10),pbr({color:col,roughness:0.62}),sd*0.40,happy?1.40:1.08,0.08,g,{cast:false});
        arm.rotation.z=sd*(happy?-0.85:0.35);
        add(sph(0.085,12,10),pbr({color:'#ffffff',roughness:0.55}),sd*(happy?0.62:0.52),happy?1.62:0.82,0.10,g,{cast:false}); }
      const mouth=add(new THREE.TorusGeometry(0.075,0.02,8,16,Math.PI),pbr({color:'#24222a',roughness:0.5}),0,happy?1.50:1.42,0.26,g,{cast:false});
      if(happy) mouth.rotation.x=Math.PI;
      g.scale.setScalar(s); return g; }
    function crowdTown(s=1,n=8,spread=1.5){ const g=new THREE.Group();
      const cols=['#159a8c','#e8762b','#ff8fb3','#7a5fd0','#ffd94e','#43a047','#e2453c','#3fa8d8'];
      for(let i=0;i<n;i++){ const b=townPerson(0.42+(i%4)*0.08,cols[i%8],'#241a14',i%3!==2);
        const a=i*2.39996, r=spread*(0.35+0.65*((i*37)%10)/10);
        b.position.set(Math.cos(a)*r,0,Math.sin(a)*r*0.55);
        b.rotation.y=((i*41)%10)/10*1.4-0.7; g.add(b); }
      g.scale.setScalar(s); return g; }
    function ezraPerson(s=1,topCol='#159a8c'){ const g=new THREE.Group();
      // Ezra bean-head kita: hoodie teal, cap oranye, papan EZRA,
      // kaki+sepatu menapak, Pudding di samping
      const body=add(sph(0.34,22,16),pbr({color:topCol,roughness:0.55,envMapIntensity:0.9}),0,1.12,0,g); body.scale.set(0.92,1.28,0.78);
      add(box(0.42,0.30,0.05),pbr({color:'#0f7a6e',roughness:0.7}),0,0.82,0.26,g,{cast:false});
      sign(g,['EZRA'],0.34,0.15,0,1.30,0.29,{bg:'#ffffff',fg:'#0f7a6e',border:'#e8762b'});
      add(sph(0.31,24,18),pbr({color:'#ffffff',roughness:0.5}),0,1.86,0,g);
      const cap=add(sph(0.33,24,14),pbr({color:'#e8762b',roughness:0.6}),0,2.02,-0.03,g,{cast:false}); cap.scale.set(1,0.58,1);
      add(box(0.42,0.05,0.34),pbr({color:'#e8762b',roughness:0.6}),0,1.98,0.38,g,{cast:false});
      for(const sd of [-1,1]){ add(sph(0.05,10,8),pbr({color:'#24222a',roughness:0.4}),sd*0.12,1.88,0.29,g,{cast:false});
        const brow=add(box(0.13,0.03,0.03),pbr({color:'#24222a',roughness:0.6}),sd*0.12,2.00,0.29,g,{cast:false}); brow.rotation.z=sd*-0.3;
        const leg=add(cyl(0.075,0.085,0.62,12),pbr({color:'#24365e',roughness:0.85}),sd*0.20,0.38,0.02,g); leg.rotation.z=sd*0.16;
        add(box(0.26,0.11,0.44),pbr({color:'#e8762b',roughness:0.5}),sd*0.27,0.055,0.10,g);
        add(box(0.28,0.04,0.46),pbr({color:'#ffffff',roughness:0.7}),sd*0.27,0.02,0.10,g,{cast:false}); }
      const smile=add(new THREE.TorusGeometry(0.10,0.026,8,18,Math.PI),pbr({color:'#8c3b2e',roughness:0.5}),0,1.72,0.30,g,{cast:false});
      smile.rotation.x=Math.PI;
      const armR=add(cyl(0.045,0.055,0.66,10),pbr({color:topCol,roughness:0.55}),0.44,1.32,0.14,g,{cast:false});
      armR.rotation.z=-0.95; armR.rotation.x=-0.3;
      add(sph(0.105,12,10),pbr({color:'#ffffff',roughness:0.55}),0.70,1.52,0.26,g,{cast:false}).scale.set(0.95,1.1,0.85);
      const armL=add(cyl(0.045,0.055,0.72,10),pbr({color:topCol,roughness:0.55}),-0.46,1.18,0.10,g,{cast:false});
      armL.rotation.z=0.45;
      add(sph(0.105,12,10),pbr({color:'#ffffff',roughness:0.55}),-0.62,0.88,0.18,g,{cast:false}).scale.set(0.95,1.1,0.85);
      const cat=catPudding(0.55); cat.position.set(0.85,0,0.42); cat.rotation.y=-0.4; g.add(cat);
      g.scale.setScalar(s); return g; }
    function plazaUnit(s=1){ const g=new THREE.Group();
      // plaza lebar kota kapsul: cakram plaza, rumah kapsul,
      // menara jam, pinus, gunung ungu-abu, drone, turbin
      const plaza=add(cyl(1.9,2.0,0.10,30),pbr({color:'#e8dcc4',roughness:0.95}),0,0.05,0.35,g,{cast:false});
      for(let i=0;i<8;i++){ const a=i/8*Math.PI*2;
        add(box(0.5,0.03,0.16),pbr({color:'#159a8c',roughness:0.8}),Math.cos(a)*1.45,0.11,0.35+Math.sin(a)*1.45,g,{cast:false}).rotation.y=-a; }
      const h1=capsuleHouse(0.85,'#ffffff','#e8762b'); h1.position.set(-1.55,0,-0.85); g.add(h1);
      const h2=capsuleHouse(0.72,'#d8f2ee','#159a8c'); h2.position.set(1.55,0,-0.95); g.add(h2);
      const ct=clockTower(0.78); ct.position.set(0.15,0,-1.55); g.add(ct);
      const mt=mountain3D(0.95); mt.position.set(-2.15,0,-1.95); g.add(mt);
      const mt2=mountain3D(0.7); mt2.position.set(2.3,0,-2.0); g.add(mt2);
      for(const [px,pz,ps] of [[-2.2,0.15,0.9],[2.25,0.1,1.0],[-1.15,-1.7,0.8],[1.2,-1.75,0.85]]){
        const p=pine3D(ps); p.position.set(px,0,pz); g.add(p); }
      const dr=drone3D(0.8); dr.position.set(1.15,2.55,0.55); g.add(dr);
      const crowd=crowdTown(0.72,6,0.95); crowd.position.set(-0.25,0.10,0.75); g.add(crowd);
      g.scale.setScalar(s); return g; }
    function goldenTicket3D(s=1){ const g=new THREE.Group();
      add(box(1.15,0.62,0.05),pbr({color:'#ffd94e',roughness:0.35,metalness:0.55,envMapIntensity:1.3,emissive:'#ffca3e',emissiveIntensity:0.45}),0,0,0,g);
      sign(g,['GOLDEN'],0.95,0.30,0,0.10,0.04,{bg:'#ffd94e',fg:'#7a4a00',border:null});
      sign(g,['TICKET'],0.95,0.26,0,-0.18,0.04,{bg:'#ffd94e',fg:'#7a4a00',border:null});
      for(const sd of [-1,1]) add(sph(0.09,12,8),pbr({color:'#fff3b0',roughness:0.4,emissive:'#ffca3e',emissiveIntensity:0.7}),sd*0.58,0,0.03,g,{cast:false});
      g.scale.setScalar(s); return g; }
    function gearHeldProp(scale=1){ const g=new THREE.Group();
      // gir kuningan di tangan (ref gear.jpg) + mitten menutup
      // poros gir, grip kontak terlihat + papan GEAR
      const gr=gear3D(1.05); gr.position.set(0.12,-0.35,0.02); g.add(gr);
      const cat=catPudding(0.42); cat.position.set(-0.62,-0.95,0.30); cat.rotation.y=0.4; g.add(cat);
      const skin=pbr({color:'#ffffff',roughness:0.55,envMapIntensity:0.7});
      const mitten=add(sph(0.17,16,12),skin,0.02,-0.42,0.30,g); mitten.scale.set(1.05,0.85,0.9);
      const thumb=add(sph(0.085,12,10),skin,0.17,-0.30,0.38,g,{cast:false}); thumb.scale.set(0.8,1.2,0.8);
      anim((W2,f)=>{ gr.rotation.z=f*0.04; });
      g.scale.setScalar(scale); return g; }
// ===== SET BERSIH LAPANG gaya referensi @gremozy (perbaikan 19 Des 2026) =====
// Satu shot = satu gag. Prop dibatasi, jarak jelas, satu papan besar utuh per interior,
// tidak ada tumpukan benda kecil, tidak ada papan bertumpuk/terpotong.
const VIS = [];
const vis = (o, ids) => { VIS.push([o, ids]); o.visible = false; return o; };
anim((W2) => { for (const [o, ids] of VIS) o.visible = ids.includes(W2.shot); });
const put = (parent, obj, x, y, z, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; parent.add(obj); return obj; };
const flat = (c, rough = 0.95) => pbr({ color: c, roughness: rough });

function meadow(g) {
  const m = add(new THREE.PlaneGeometry(190, 130), flat('#63b84a'), 0, -0.02, -18, g, { cast: false });
  m.rotation.x = -Math.PI / 2;
  const m2 = add(new THREE.PlaneGeometry(190, 40), flat('#57a843'), 0, -0.01, -34, g, { cast: false });
  m2.rotation.x = -Math.PI / 2;
}
function backdrop(g, seed = 1) {
  // gunung ungu-abu berlapis + bukit hijau + pinus berjarak (alam referensi)
  put(g, mountain3D(7.5), -19, 0, -42);
  put(g, mountain3D(9.5), 1, 0, -48);
  put(g, mountain3D(6.5), 20, 0, -40);
  for (const [x, z, s] of [[-26, -26, 9], [26, -27, 10], [-13, -30, 7], [14, -31, 7.5]]) {
    const hill = add(sph(1, 20, 12), flat('#4e9e42'), x, -0.4, z, g, { cast: false });
    hill.scale.set(s, s * 0.34, s * 0.55);
  }
  const pines = [[-15, -15, 2.2], [-10.5, -18, 2.8], [11, -16, 2.4], [15.5, -19, 3.0],
    [-19, -10, 1.8], [19, -11, 1.9], [-7, -21, 3.2], [7.5, -22, 3.4]];
  for (const [x, z, s] of pines) put(g, pine3D(s), x, 0, z);
}
function capsuleCity(g, list) {
  for (const [x, z, s, wall, dome] of list) put(g, capsuleHouse(s, wall, dome), x, 0, z);
}
function plazaDisc(g, r, z = 0) {
  add(cyl(r, r + 0.15, 0.12, 40), flat('#efe3c8'), 0, 0.04, z, g, { cast: false });
  const ring = add(new THREE.TorusGeometry(r * 0.72, 0.07, 8, 48), flat('#159a8c', 0.7), 0, 0.11, z, g, { cast: false });
  ring.rotation.x = Math.PI / 2;
  const ring2 = add(new THREE.TorusGeometry(r * 0.4, 0.05, 8, 40), flat('#e8762b', 0.7), 0, 0.11, z, g, { cast: false });
  ring2.rotation.x = Math.PI / 2;
}

// ---------- VALLEY: naga raksasa + kota kecil (extreme-wide skala) ----------
function buildValley() {
  const g = setGroup('valley'); meadow(g); backdrop(g);
  const dragon = put(g, dragon3D(3.35), -1.4, 0, -8.6, -0.35);
  vis(dragon, ['hook', 'hook2', 'twist', 'hats', 'library', 'library2', 'office', 'fired', 'idea',
    'result', 'rich', 'lonely', 'rich2', 'rich3']);
  const dragonCovered = put(g, dragon3D(3.35, true), -1.4, 0, -8.6, -0.35);
  vis(dragonCovered, ['wings', 'callback']);
  // kota kapsul kecil di foreground — kontras skala lawan naga
  const city = grp(g, 0, 0, 0);
  capsuleCity(city, [[-4.7, 2.4, 1.3, '#ffffff', '#e8762b'], [4.9, 2.0, 1.25, '#d8f2ee', '#159a8c'],
    [6.6, -1.4, 1.05, '#ffffff', '#ffd94e'], [-6.8, -1.6, 1.1, '#ffe9d8', '#e86a9a']]);
  put(city, clockTower(1.25), -6.4, 0, -4.6);
  vis(city, ['hook', 'twist', 'hats', 'library', 'callback', 'idea', 'rich3']);
  put(g, turbine3D(1.7, 1.1), -8.6, 0, -7.5);
  put(g, turbine3D(1.45, 1.35), 8.8, 0, -8.5);
  plazaDisc(g, 2.9, 4.8);
  const cat = put(g, catPudding(0.95), 1.7, 0, 5.4, -0.3);
  vis(cat, ['hook', 'callback']);
  // mata raksasa terbuka (insiden)
  const eye = grp(g, 2.35, 2.95, -4.55); eye.scale.setScalar(1.35);
  add(sph(0.62, 24, 18), flat('#ffffff', 0.35), 0, 0, 0, eye, { cast: false }).scale.set(1, 1.12, 0.62);
  add(sph(0.30, 20, 14), flat('#e8762b', 0.4), 0, 0, 0.34, eye, { cast: false }).scale.set(1, 1.1, 0.5);
  add(sph(0.15, 16, 12), flat('#173f35', 0.35), 0, 0, 0.48, eye, { cast: false }).scale.set(0.8, 1.25, 0.5);
  const lid = add(sph(0.66, 24, 14), flat('#23806a', 0.6), 0, 0.34, 0.10, eye, { cast: false });
  lid.scale.set(1.02, 0.62, 0.66);
  vis(eye, ['library2']);
  anim((W2) => { if (W2.shot === 'library2') { const k = Math.min(1, Math.max(0, (W2.k - 0.25) / 0.55));
    lid.position.y = 0.34 + k * 0.62; lid.scale.y = 0.62 - k * 0.34; } });
  // meriam lullaby: datang -> menggelitik hidung -> bersin ke danau
  const cannon = put(g, cannon3D(1.55), -3.6, 0, 3.4, 0.85);
  vis(cannon, ['office', 'fired', 'idea']);
  const lake = add(cyl(2.7, 2.9, 0.10, 36), pbr({ color: '#3fa8d8', roughness: 0.18, envMapIntensity: 1.3 }),
    7.2, 0.03, 4.6, g, { cast: false });
  vis(lake, ['idea']);
  const splash = grp(g, 7.2, 0.1, 4.6);
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2;
    const drop = add(sph(0.20, 12, 10), flat('#bfe9ff', 0.3), Math.cos(a) * 1.15, 0.75, Math.sin(a) * 1.15, splash, { cast: false });
    drop.scale.set(0.75, 1.7, 0.75); }
  const sring = add(new THREE.TorusGeometry(1.55, 0.10, 8, 36), flat('#dff4ff', 0.4), 0, 0.12, 0, splash, { cast: false });
  sring.rotation.x = Math.PI / 2;
  vis(splash, ['idea']);
  anim((W2) => {
    if (W2.shot === 'office') { cannon.position.set(-3.6, 0, 3.4); cannon.rotation.set(0, 0.85, 0); }
    else if (W2.shot === 'fired') { cannon.position.set(0.6, 0, -2.4); cannon.rotation.set(0, -0.55, 0); }
    else if (W2.shot === 'idea') { const k = Math.min(1, W2.k * 1.25);
      cannon.position.set(0.6 + k * 6.6, Math.sin(k * Math.PI) * 3.4, -2.4 + k * 7.0);
      cannon.rotation.set(k * 5.2, -0.55 + k * 2.4, k * 3.1);
      const sk = Math.max(0, Math.min(1, (W2.k - 0.62) / 0.3));
      splash.scale.setScalar(0.25 + sk * 1.05); splash.visible = sk > 0; }
  });
  // mesin selimut raksasa
  const machine = put(g, blanketMachine3D(1.32), -6.1, 0, -0.4, 0.28);
  vis(machine, ['rich', 'lonely', 'rich3', 'wings']);
  const gearGlow = add(new THREE.TorusGeometry(0.85, 0.09, 10, 32),
    pbr({ color: '#ffd94e', roughness: 0.4, emissive: '#ffca3e', emissiveIntensity: 1.1 }), -3.55, 1.35, 0.9, g, { cast: false });
  vis(gearGlow, ['lonely']);
  anim((W2, f) => { if (W2.shot === 'lonely') { const s = 1 + Math.sin(f * 0.16) * 0.10; gearGlow.scale.setScalar(s); } });
  // batu pencari petak umpet
  const seekerSet = grp(g, 0, 0, 0);
  const rockM = add(new THREE.DodecahedronGeometry(1.25, 0), flat('#8d9299'), 4.4, 0.85, 2.6, seekerSet);
  rockM.scale.set(1.2, 0.95, 0.95);
  sign(seekerSet, ['98... 99...'], 2.9, 0.9, 4.7, 3.35, 2.6, { bg: '#ffffff', fg: '#24365e', border: '#7a5fd0' });
  vis(seekerSet, ['result']);
  return g;
}

// ---------- PLAZA: medium frontal trio, kota kapsul rapi ----------
function buildPlaza() {
  const g = setGroup('plaza'); meadow(g); backdrop(g);
  plazaDisc(g, 7.2, 0.6);
  capsuleCity(g, [[-5.4, -6.8, 1.5, '#ffffff', '#e8762b'], [5.4, -6.8, 1.5, '#d8f2ee', '#159a8c'],
    [-8.8, -3.8, 1.25, '#ffe9d8', '#e86a9a'], [8.8, -3.8, 1.25, '#ffffff', '#ffd94e']]);
  put(g, clockTower(1.9), 0, 0, -8.6);
  put(g, turbine3D(1.35, 1.15), -10.5, 0, -9.5);
  put(g, turbine3D(1.35, 1.3), 10.5, 0, -9.5);
  put(g, dragon3D(2.1), -13.5, 0, -13, -0.3);
  put(g, pine3D(1.7), -7.6, 0, -0.5); put(g, pine3D(1.7), 7.6, 0, -0.5);
  const drone = put(g, drone3D(1.15), 3.4, 4.7, -3.2);
  const cat = put(g, catPudding(1.0), 0, 0, 1.55, -0.15);
  vis(cat, ['milo', 'fine', 'cta', 'queue2', 'laugh']);
  // tiket emas beterbangan (golden snore)
  const tickets = grp(g, 0, 0, 0); const tkList = [];
  for (let i = 0; i < 9; i++) { const tk = goldenTicket3D(0.85); tickets.add(tk); tkList.push(tk); }
  vis(tickets, ['queue', 'queue2']);
  anim((W2, f) => { if (!tickets.visible) return;
    tkList.forEach((tk, i) => { const u = ((f * 0.0075 + i / 9) % 1);
      tk.position.set(-5.2 + (i % 5) * 2.6 + Math.sin(f * 0.03 + i * 2.1) * 0.55,
        6.4 - u * 5.6, -1.6 + (i % 3) * 1.5);
      tk.rotation.set(Math.sin(f * 0.05 + i) * 0.55, i * 0.7 + f * 0.012, Math.cos(f * 0.04 + i) * 0.45); }); });
  return g;
}

// ---------- OVERLOOK: rear-view trio di pagar ----------
function buildOverlook() {
  const g = setGroup('overlook'); meadow(g); backdrop(g);
  const deck = add(box(15, 0.22, 4.6), flat('#e8dcc4'), 0, 0.08, 2.6, g, { cast: false });
  for (const y of [0.62, 1.08]) add(cyl(0.055, 0.055, 14.6, 10), flat('#159a8c', 0.55), 0, y, 0.75, g).rotation.z = Math.PI / 2;
  for (let i = 0; i < 9; i++) add(cyl(0.06, 0.06, 1.16, 10), flat('#0f7a6e', 0.55), -7 + i * 1.75, 0.58, 0.75, g);
  capsuleCity(g, [[-4.6, -7.5, 1.15, '#ffffff', '#e8762b'], [-1.8, -9.5, 0.95, '#d8f2ee', '#159a8c'],
    [2.6, -8.5, 1.05, '#ffffff', '#ffd94e']]);
  put(g, clockTower(1.35), -3.4, 0, -11);
  put(g, dragon3D(2.3), 6.8, 0, -12.5, -0.4);
  put(g, turbine3D(1.5, 1.2), -10.5, 0, -10);
  put(g, turbine3D(1.25, 1.4), 12.5, 0, -9);
  for (const [x, z, s] of [[-9, -4, 1.6], [9.5, -4.5, 1.7], [-12, -7, 2.0], [13, -6, 1.9]])
    put(g, pine3D(s), x, 0, z);
  const cat = put(g, catPudding(0.95), 0, 0.19, 1.85, Math.PI);
  vis(cat, ['tiny']);
  return g;
}

// ---------- INTERIOR SIMETRIS tableau ----------
function interiorClean(name, wallCol, floorCol, signLines, signBg, signFg) {
  const g = setGroup(name);
  const floor = add(new THREE.PlaneGeometry(26, 20), flat(floorCol), 0, -0.01, 1.5, g, { cast: false });
  floor.rotation.x = -Math.PI / 2;
  add(box(19, 9.2, 0.35), flat(wallCol, 0.9), 0, 4.6, -5.4, g, { cast: false });
  add(box(19, 0.85, 0.4), flat('#159a8c', 0.8), 0, 0.42, -5.35, g, { cast: false });
  add(box(19, 0.28, 0.42), flat('#e8762b', 0.8), 0, 8.55, -5.35, g, { cast: false });
  for (const sd of [-1, 1]) {
    const side = add(box(0.35, 9.2, 15), flat(wallCol, 0.92), sd * 9.2, 4.6, 0.5, g, { cast: false });
    // jendela simetris bercahaya
    add(box(2.15, 3.1, 0.14), flat('#24365e', 0.7), sd * 6.1, 4.55, -5.16, g, { cast: false });
    add(box(1.85, 2.8, 0.10), emissive('#cfeeff', 0.92), sd * 6.1, 4.55, -5.12, g, { cast: false });
    add(box(0.09, 2.8, 0.12), flat('#24365e', 0.7), sd * 6.1, 4.55, -5.08, g, { cast: false });
    add(box(1.85, 0.09, 0.12), flat('#24365e', 0.7), sd * 6.1, 4.55, -5.08, g, { cast: false });
    // lampu gantung simetris
    add(cyl(0.025, 0.025, 1.5, 8), flat('#3a3f4a', 0.6), sd * 3.4, 8.35, -1.6, g, { cast: false });
    const shade = add(new THREE.ConeGeometry(0.52, 0.5, 20), flat('#e8762b', 0.6), sd * 3.4, 7.55, -1.6, g, { cast: false });
    add(sph(0.17, 14, 10), emissive('#ffe9b0', 1.5), sd * 3.4, 7.32, -1.6, g, { cast: false });
    // tanaman pot simetris di sudut
    add(cyl(0.34, 0.26, 0.55, 14), flat('#c46a4a', 0.85), sd * 7.6, 0.28, -4.3, g);
    const bushM = add(sph(0.52, 16, 12), flat('#43a047', 0.9), sd * 7.6, 0.95, -4.3, g);
    bushM.scale.y = 0.85;
  }
  // SATU papan besar utuh di tengah atas
  add(box(5.3, 1.4, 0.14), flat('#24365e', 0.7), 0, 6.55, -5.14, g, { cast: false });
  sign(g, signLines, 5.0, 1.18, 0, 6.55, -5.04, { bg: signBg, fg: signFg, border: '#ffd94e' });
  const rug = add(cyl(2.5, 2.5, 0.035, 36), flat('#e86a9a', 0.95), 0, 0.02, 0.9, g, { cast: false });
  rug.scale.z = 0.68;
  const rug2 = add(cyl(1.9, 1.9, 0.04, 36), flat('#fdf0dc', 0.95), 0, 0.03, 0.9, g, { cast: false });
  rug2.scale.z = 0.68;
  return g;
}

function buildLaundry() {
  const g = interiorClean('laundry', '#dff4f2', '#b8d8d2', ['SNORE DRY'], '#159a8c', '#ffffff');
  put(g, laundry3D(2.05), 0, 0, -2.9);
  for (const sd of [-1, 1]) {
    add(box(1.25, 1.25, 1.05), flat('#ffffff', 0.55), sd * 3.9, 0.63, -3.1, g);
    const door = add(cyl(0.42, 0.42, 0.09, 24), flat('#3fa8d8', 0.3), sd * 3.9, 0.68, -2.55, g, { cast: false });
    door.rotation.x = Math.PI / 2;
    add(cyl(0.50, 0.50, 0.06, 24), flat('#159a8c', 0.5), sd * 3.9, 0.68, -2.58, g, { cast: false }).rotation.x = Math.PI / 2;
  }
  const cat = put(g, catPudding(0.9), 2.05, 0, 1.15, -0.4);
  vis(cat, ['market', 'market2']);
  return g;
}
function buildBakery() {
  const g = interiorClean('bakery', '#fdf0dc', '#e0c8a0', ['SNORE FLOUR'], '#7a3a1e', '#ffd94e');
  put(g, bakery3D(1.95), 0, 0, -3.0);
  for (const sd of [-1, 1]) {
    add(box(1.7, 0.95, 0.85), flat('#a9743f', 0.9), sd * 3.95, 0.48, -2.7, g);
    for (let i = 0; i < 3; i++) {
      const loaf = add(sph(0.30, 16, 12), flat(i % 2 ? '#b8742e' : '#8a5220', 0.75), sd * 3.95 - 0.5 + i * 0.5, 1.12, -2.7, g, { cast: false });
      loaf.scale.set(1.15, 0.72, 0.85);
    }
  }
  const cat = put(g, catPudding(0.9), -2.1, 0, 1.15, 0.4);
  vis(cat, ['soup', 'soup2']);
  return g;
}
function buildSchool() {
  const g = interiorClean('school', '#e4f0e8', '#c8b898', ['SNORE SCHOOL'], '#fdfaf2', '#24365e');
  add(box(4.9, 2.5, 0.14), flat('#2e6e5c', 0.85), 0, 3.95, -5.12, g, { cast: false });
  sign(g, ['A B C', '1 2 3'], 4.4, 2.1, 0, 3.95, -5.02, { bg: '#2e6e5c', fg: '#ffffff', border: null });
  for (const sd of [-1, 1]) {
    const desk = grp(g, sd * 2.9, 0, -1.7);
    add(box(1.65, 0.10, 0.85), flat('#a9743f', 0.9), 0, 0.82, 0, desk);
    for (const lx of [-0.7, 0.7]) add(box(0.09, 0.82, 0.09), flat('#7a5230', 0.9), lx, 0.41, 0.3, desk);
    add(box(0.62, 0.08, 0.55), flat('#e8762b', 0.8), 0, 0.5, 0.95, desk);
    add(box(0.62, 0.75, 0.08), flat('#e8762b', 0.8), 0, 0.92, 1.22, desk);
    add(box(0.55, 0.05, 0.72), flat('#ffffff', 0.9), -0.3, 0.90, 0, desk, { cast: false }).rotation.y = 0.3;
  }
  const tree = put(g, pine3D(1.9), 4.6, 0, -2.2);
  vis(tree, ['school2']);
  const papers = grp(g, 0, 0, 0); const pList = [];
  for (let i = 0; i < 7; i++) { const p = add(box(0.42, 0.55, 0.02), flat('#ffffff', 0.9), 0, 2.5, 0, papers, { cast: false }); pList.push(p); }
  vis(papers, ['school', 'school2']);
  anim((W2, f) => { if (!papers.visible) return;
    pList.forEach((p, i) => { const u = ((f * 0.0085 + i / 7) % 1);
      p.position.set(-3.4 + u * 7.6, 2.3 + Math.sin(u * 8 + i) * 0.65 + u * 0.9, -1.4 + Math.cos(u * 6 + i) * 0.5);
      p.rotation.set(u * 7 + i, u * 5, u * 6); }); });
  return g;
}
function buildWeather() {
  const g = interiorClean('weather', '#dceefc', '#b8c8dc', ['TODAY: LOUD!'], '#24365e', '#ffd94e');
  // peta cuaca besar simetris di tengah
  add(box(5.2, 2.9, 0.14), flat('#7ec8f2', 0.7), 0, 3.85, -5.12, g, { cast: false });
  add(sph(0.62, 20, 14), emissive('#ffd94e', 1.15), -1.65, 4.55, -4.98, g, { cast: false });
  for (let i = 0; i < 3; i++) {
    const cloudM = add(sph(0.55, 16, 12), flat('#ffffff', 0.9), 0.6 + i * 0.85, 4.35 - i * 0.42, -4.98, g, { cast: false });
    cloudM.scale.set(1.35, 0.62, 0.4);
    const arrow = add(new THREE.ConeGeometry(0.20, 0.62, 10), flat('#e8762b', 0.6), -0.5 + i * 0.95, 3.15, -4.98, g, { cast: false });
    arrow.rotation.z = -Math.PI / 2;
  }
  const desk = grp(g, 0, 0, -2.15);
  add(box(3.6, 0.14, 1.05), flat('#24365e', 0.7), 0, 1.02, 0, desk);
  add(box(3.3, 0.95, 0.9), flat('#159a8c', 0.75), 0, 0.5, 0, desk);
  sign(desk, ['SNORE NEWS'], 2.5, 0.55, 0, 0.52, 0.48, { bg: '#24365e', fg: '#ffffff', border: '#ffd94e' });
  // topi terbang
  const hats = grp(g, 0, 0, 0); const hList = [];
  for (let i = 0; i < 5; i++) { const h = grp(hats, 0, 0, 0);
    add(cyl(0.42, 0.42, 0.05, 20), flat(['#e2453c', '#ffd94e', '#3fa8d8', '#ff8fb3', '#43a047'][i], 0.8), 0, 0, 0, h, { cast: false });
    add(sph(0.26, 16, 10), flat(['#e2453c', '#ffd94e', '#3fa8d8', '#ff8fb3', '#43a047'][i], 0.8), 0, 0.10, 0, h, { cast: false }).scale.y = 0.62;
    hList.push(h); }
  vis(hats, ['rally']);
  anim((W2, f) => { if (!hats.visible) return;
    hList.forEach((h, i) => { const u = ((f * 0.010 + i / 5) % 1);
      h.position.set(-4.6 + u * 9.2, 2.5 + Math.sin(u * 9 + i * 2) * 0.8, -0.6 + (i % 3) * 0.8);
      h.rotation.set(Math.sin(f * 0.06 + i) * 0.7, i, u * 6); }); });
  return g;
}
function buildArchive() {
  const g = interiorClean('archive', '#f2e8dc', '#cbb490', ['ARCHIVE 900'], '#24365e', '#ffd94e');
  put(g, archive3D(1.9), 0, 0, -3.1);
  for (const sd of [-1, 1]) {
    add(box(1.15, 2.5, 0.55), flat('#7a5230', 0.9), sd * 3.65, 1.25, -4.15, g);
    const cols = ['#e2453c', '#ffd94e', '#43a047', '#3fa8d8', '#7a5fd0', '#e8762b'];
    for (let sh = 0; sh < 4; sh++) for (let i = 0; i < 4; i++)
      add(box(0.20, 0.46, 0.38), flat(cols[(i + sh * 2) % 6], 0.8), sd * 3.65 - 0.38 + i * 0.26, 0.42 + sh * 0.58, -3.85, g, { cast: false });
  }
  const cat = put(g, catPudding(0.9), 2.15, 0, 1.15, -0.4);
  vis(cat, ['clinic', 'machine', 'patient']);
  return g;
}
function buildHome() {
  const g = interiorClean('home', '#fdeeda', '#d8b890', ['SNORE HOME'], '#e8762b', '#ffffff');
  const fan = put(g, fanUnit3D(1.65), -2.65, 0, -2.6, 0.25);
  vis(fan, ['soup3', 'fan']);
  // tempat tidur Pudding + gir ditemukan
  const bedSet = grp(g, 2.55, 0, -1.9);
  const bed = add(cyl(1.05, 1.15, 0.42, 28), flat('#e86a9a', 0.9), 0, 0.21, 0, bedSet);
  add(cyl(0.82, 0.82, 0.20, 28), flat('#fdf0dc', 0.95), 0, 0.46, 0, bedSet, { cast: false });
  const gear = gear3D(0.95); gear.position.set(0.25, 0.78, 0.35); gear.rotation.x = -0.5; bedSet.add(gear);
  vis(bedSet, ['rich2']);
  const cat = put(g, catPudding(0.95), 2.15, 0, -0.55, -0.5);
  vis(cat, ['rich2', 'soup3', 'fan']);
  for (const sd of [-1, 1]) {
    const sofa = grp(g, sd * 4.5, 0, -3.3);
    add(box(1.75, 0.72, 0.95), flat(sd < 0 ? '#159a8c' : '#7a5fd0', 0.85), 0, 0.52, 0, sofa);
    add(box(1.75, 0.95, 0.30), flat(sd < 0 ? '#0f7a6e' : '#6248b8', 0.85), 0, 1.05, -0.38, sofa);
    for (const ax of [-0.82, 0.82]) add(box(0.30, 0.55, 0.95), flat(sd < 0 ? '#0f7a6e' : '#6248b8', 0.85), ax, 0.85, 0, sofa);
  }
  add(box(2.5, 1.65, 0.12), flat('#24365e', 0.7), 0, 4.15, -5.14, g, { cast: false });
  sign(g, ['Z z z'], 2.2, 1.35, 0, 4.15, -5.04, { bg: '#7a5fd0', fg: '#ffffff', border: null });
  return g;
}

buildValley(); buildPlaza(); buildOverlook();
buildLaundry(); buildBakery(); buildSchool(); buildWeather(); buildArchive(); buildHome();


// ---------- benda di tangan (grip 3D menutup mitten) ----------
const HELD_PROPS = {
  cake: () => cakeProp(0.92), soup: () => soupProp(), phone: () => { const p = phoneProp(); p.scale.setScalar(0.78); return p; },
  icepack: () => icePackProp(), money: () => moneyProp(),
  homework: () => paperProp(['SNORE', 'SCHOOL'], '#fdfaf2', '#24222a'),
  gearheld: () => gearHeldProp(0.46),
  gearheld2: () => gearHeldProp(0.50),
  apple: () => appleProp(),
};
const heldObjs = {};
for (const [name, make] of Object.entries(HELD_PROPS)) { const o = make(); o.visible = false; scene.add(o); heldObjs[name] = o; }
function placeHeld(obj, info, f) {
  const yaw = Math.atan2(camera.position.x - info.x, camera.position.z - info.z);
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const toCam = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  const s = info.s || 1;
  obj.position.set(info.x, info.ground, info.z)
    .addScaledVector(right, info.side * (info.hx + 0.06) * s)
    .addScaledVector(toCam, 0.2 * s);
  obj.position.y += info.hy * s + Math.abs(Math.sin(f * 0.09)) * 0.018;
  obj.rotation.set(0, yaw, Math.sin(f * 0.05) * 0.07);
  obj.visible = true;
}

// ---------- cards ----------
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
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f), W2 = worldAt(f);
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
