// lion-lights-turere — savana malam Kenya 3D volumetrik (terang terbaca)
import * as THREE from "three";
const std = (color: string, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.04, ...o });
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true; return m;
}
const box = (w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) =>
  mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
const cyl = (r0: number, r1: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, seg = 18) =>
  mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat, x, y, z);
const sph = (r: number, mat: THREE.Material, x = 0, y = 0, z = 0) =>
  mesh(new THREE.SphereGeometry(r, 26, 18), mat, x, y, z);
const cone = (r: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, seg = 14) =>
  mesh(new THREE.ConeGeometry(r, h, seg), mat, x, y, z);
const tube = (pts: [number, number, number][], r: number, mat: THREE.Material) => {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(curve, 24, r, 9, false), mat);
};
const rng = (seed: number) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
const ell = (r: number, mat: THREE.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
  const m = sph(r, mat, x, y, z); m.scale.set(sx, sy, sz); return m;
};
export function textPlane(text: string, w: number, h: number, bg = "#ffffff", fg = "#2a1a08", sub = "", accent = "#c42a1e"): THREE.Mesh {
  const cv = document.createElement("canvas"); cv.width = 640; cv.height = Math.round(640 * h / w);
  const g = cv.getContext("2d")!;
  g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = accent; g.fillRect(0, 0, cv.width, cv.height * 0.14);
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
  const lines = text.split("\n");
  const fs = Math.min(cv.width / (Math.max(...lines.map((l) => l.length)) * 0.60), cv.height / (lines.length + (sub ? 1.4 : 0.6)));
  g.font = `900 ${fs}px Arial, sans-serif`;
  lines.forEach((l, i) => g.fillText(l, cv.width / 2, cv.height * (sub ? 0.42 : 0.55) + (i - (lines.length - 1) / 2) * fs * 1.08));
  if (sub) { g.font = `700 ${fs * 0.42}px Arial, sans-serif`; g.fillStyle = accent; g.fillText(sub, cv.width / 2, cv.height * 0.82); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
  m.castShadow = false; return m;
}
function board(text: string, w: number, h: number, bg: string, fg: string, sub = "", accent = "#c42a1e"): THREE.Group {
  const grp = new THREE.Group();
  grp.add(box(w + 0.12, h + 0.12, 0.08, std("#5a3a22", { roughness: 0.8 }), 0, 0, -0.05));
  const p = textPlane(text, w, h, bg, fg, sub, accent); p.position.z = 0.01; grp.add(p);
  for (const sx of [-1, 1]) grp.add(cyl(0.035, 0.045, 1.0, std("#5a3a22"), sx * w * 0.38, -h / 2 - 0.45, -0.05, 10));
  return grp;
}
function acacia(x: number, z: number, s: number, R: () => number): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  const bark = std("#5a4030", { roughness: 0.95 });
  g.add(tube([[0, 0, 0], [0.12, 0.9, 0], [0.3, 1.7, 0.05]], 0.11, bark));
  for (const [dx, dz] of [[-1.1, 0.2], [1.15, -0.15], [0.2, 0.75], [-0.35, -0.7]] as const)
    g.add(tube([[0.3, 1.65, 0.05], [0.3 + dx * 0.55, 2.15, dz * 0.55], [0.3 + dx, 2.42, dz]], 0.055, bark));
  const leafMats = ["#4a7a34", "#5a8a3a", "#3e6e2e"].map((c) => std(c, { roughness: 0.9 }));
  for (let i = 0; i < 9; i++) {
    const a = R() * Math.PI * 2, rr = R() * 1.25;
    g.add(ell(0.46 + R() * 0.22, leafMats[i % 3], 0.3 + Math.cos(a) * rr, 2.55 + R() * 0.22, Math.sin(a) * rr * 0.7, 1.35, 0.34, 1.1));
  }
  return g;
}
function hut(x: number, z: number, s: number, yaw: number): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = yaw;
  g.add(cyl(0.85, 0.92, 0.95, std("#b08a62", { roughness: 0.95 }), 0, 0.48, 0, 20));
  g.add(cone(1.18, 0.85, std("#c9a45e", { roughness: 1 }), 0, 1.36, 0, 20));
  for (let i = 0; i < 3; i++) {
    const ring = mesh(new THREE.TorusGeometry(1.02 - i * 0.28, 0.035, 8, 28), std("#a8843e", { roughness: 1 }), 0, 1.08 + i * 0.24, 0);
    ring.rotation.x = Math.PI / 2; g.add(ring);
  }
  g.add(box(0.34, 0.62, 0.06, std("#3a2415", { roughness: 0.9 }), 0, 0.34, 0.9));
  const win = box(0.26, 0.26, 0.05, new THREE.MeshBasicMaterial({ color: "#ffd98a" }), 0.52, 0.62, 0.76);
  win.rotation.y = 0.6; g.add(win);
  return g;
}
function zebu(col: string, patch: string): { g: THREE.Group; head: THREE.Group; tail: THREE.Group } {
  const g = new THREE.Group();
  const bodyM = std(col, { roughness: 0.75 }), patchM = std(patch, { roughness: 0.75 });
  g.add(ell(0.52, bodyM, 0, 0.86, 0, 1.45, 0.92, 0.82));
  g.add(ell(0.30, patchM, -0.25, 0.95, 0.30, 1.1, 0.8, 0.35));
  g.add(ell(0.24, bodyM, 0.48, 1.22, 0, 1.0, 0.95, 0.8));
  g.add(ell(0.20, patchM, 0.62, 0.72, 0, 0.8, 1.15, 0.7));
  const head = new THREE.Group(); head.position.set(0.88, 1.02, 0); g.add(head);
  head.add(ell(0.24, bodyM, 0.08, 0, 0, 1.25, 0.95, 0.78));
  head.add(ell(0.15, patchM, 0.34, -0.08, 0, 1.0, 0.8, 0.85));
  for (const sz of [-1, 1]) {
    head.add(sph(0.035, std("#14100c", { roughness: 0.25 }), 0.22, 0.06, sz * 0.16));
    head.add(sph(0.028, std("#2a1a12"), 0.47, -0.10, sz * 0.07));
    const ear = ell(0.11, bodyM, -0.05, -0.02, sz * 0.30, 0.7, 0.45, 1.25); ear.rotation.x = sz * 0.5; head.add(ear);
    head.add(tube([[0.02, 0.20, sz * 0.13], [-0.05, 0.48, sz * 0.30], [0.16, 0.68, sz * 0.38]], 0.035, std("#e8dcc4", { roughness: 0.5 })));
  }
  for (const [lx, lz] of [[0.45, 0.26], [0.45, -0.26], [-0.52, 0.26], [-0.52, -0.26]] as const) {
    g.add(cyl(0.075, 0.055, 0.72, bodyM, lx, 0.36, lz, 12));
    g.add(box(0.16, 0.09, 0.13, std("#3a2c20", { roughness: 0.8 }), lx + 0.02, 0.045, lz));
  }
  const tail = new THREE.Group(); tail.position.set(-0.78, 1.05, 0); g.add(tail);
  tail.add(tube([[0, 0, 0], [-0.10, -0.42, 0.03], [-0.06, -0.78, 0]], 0.032, bodyM));
  tail.add(ell(0.07, std("#2e2018", { roughness: 0.9 }), -0.06, -0.86, 0, 0.8, 1.5, 0.8));
  return { g, head, tail };
}
export type SavannaSet = {
  lion: THREE.Group; lionHead: THREE.Group; lionTail: THREE.Group;
  cattle: { g: THREE.Group; head: THREE.Group; tail: THREE.Group }[];
  leds: THREE.Mesh[]; ledGlows: THREE.Sprite[];
  boards: Record<string, THREE.Group>;
  solar: THREE.Group; scrap: THREE.Group; flashBeam: THREE.Group;
  grass: THREE.Group[]; fireflies: THREE.Mesh[]; stars: THREE.Points; moon: THREE.Mesh;
};
export type JungleSet = SavannaSet;
export function buildJungle(root: THREE.Object3D): SavannaSet {
  const R = rng(1372026);
  const cv = document.createElement("canvas"); cv.width = 64; cv.height = 512;
  const gg = cv.getContext("2d")!;
  const grad = gg.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#1d3a6e"); grad.addColorStop(0.45, "#2e5a8a");
  grad.addColorStop(0.78, "#7a7a8a"); grad.addColorStop(1, "#c98a5a");
  gg.fillStyle = grad; gg.fillRect(0, 0, 64, 512);
  const bgTex = new THREE.CanvasTexture(cv); bgTex.colorSpace = THREE.SRGBColorSpace;
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(80, 38), new THREE.MeshBasicMaterial({ map: bgTex, fog: false }));
  backdrop.position.set(0, 8, -15); backdrop.castShadow = false; backdrop.receiveShadow = false; root.add(backdrop);
  const starGeo = new THREE.BufferGeometry(); const sp: number[] = [];
  for (let i = 0; i < 260; i++) sp.push(-16 + R() * 32, 3.4 + R() * 9, -14.2);
  starGeo.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: "#ffffff", size: 0.055, fog: false }));
  root.add(stars);
  const moon = mesh(new THREE.CircleGeometry(0.85, 36), new THREE.MeshBasicMaterial({ color: "#f6ecd2", fog: false }), 4.6, 6.4, -14);
  moon.castShadow = false; root.add(moon);
  const moonShade = mesh(new THREE.CircleGeometry(0.72, 36), new THREE.MeshBasicMaterial({ color: "#2e5a8a", fog: false }), 5.05, 6.62, -13.95);
  moonShade.castShadow = false; root.add(moonShade);
  for (const [x, z, s, c] of [[-9, -11, 7, "#4a5a6e"], [8, -12, 8, "#42546a"], [0, -13, 9, "#52647a"]] as const)
    root.add(ell(1, std(c, { roughness: 1 }), x, -0.4, z, s, 1.6, 2.2));
  const ground = mesh(new THREE.CircleGeometry(34, 48), std("#77683c", { roughness: 1 }), 0, 0, -6);
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false; root.add(ground);
  const kraal = mesh(new THREE.CircleGeometry(5.2, 44), std("#865c36", { roughness: 1 }), 0, 0.015, -1.6);
  kraal.rotation.x = -Math.PI / 2; kraal.castShadow = false; kraal.scale.set(1.25, 0.72, 1); root.add(kraal);
  const path = mesh(new THREE.CircleGeometry(2.6, 36), std("#93703f", { roughness: 1 }), 0, 0.025, 1.2);
  path.rotation.x = -Math.PI / 2; path.castShadow = false; path.scale.set(1.15, 0.6, 1); root.add(path);
  const grass: THREE.Group[] = [];
  const grassMats = ["#7a9a3e", "#93a848", "#5f8434", "#b3a44e"].map((c) => std(c, { roughness: 0.95 }));
  for (let i = 0; i < 85; i++) {
    const x = -7.5 + R() * 15, z = -6 + R() * 9;
    if (Math.abs(x) < 1.5 && z > -0.6 && z < 1.9) continue;
    const g = new THREE.Group(); g.position.set(x, 0, z);
    for (let k = 0; k < 5; k++) {
      const h = 0.28 + R() * 0.34;
      const blade = cone(0.035, h, grassMats[(i + k) % 4], (R() - 0.5) * 0.16, h / 2, (R() - 0.5) * 0.16, 6);
      blade.rotation.set((R() - 0.5) * 0.55, 0, (R() - 0.5) * 0.55); g.add(blade);
    }
    grass.push(g); root.add(g);
  }
  const rockMats = ["#8a7a68", "#6f6252", "#9a8a76"].map((c) => std(c, { roughness: 0.95 }));
  for (let i = 0; i < 30; i++) {
    const x = -7 + R() * 14, z = -5.5 + R() * 8.5;
    if (Math.abs(x) < 1.6 && z > -1 && z < 2) continue;
    root.add(ell(0.09 + R() * 0.24, rockMats[i % 3], x, 0.05, z, 1.35, 0.6, 1));
  }
  root.add(acacia(-4.4, -4.6, 1.25, R)); root.add(acacia(4.6, -4.9, 1.4, R));
  root.add(acacia(-6.2, -2.2, 0.95, R)); root.add(acacia(6.4, -2.4, 1.0, R));
  root.add(acacia(-2.8, -7.5, 1.7, R)); root.add(acacia(3.1, -8, 1.85, R));
  for (let i = 0; i < 16; i++) {
    const x = -6.5 + R() * 13, z = -5.8 + R() * 4.5;
    if (Math.abs(x) < 2.2 && z > -3.4) continue;
    root.add(ell(0.34 + R() * 0.3, grassMats[i % 4], x, 0.26, z, 1.3, 0.72, 1.1));
  }
  root.add(hut(-3.6, -3.9, 1.05, 0.35)); root.add(hut(3.8, -4.1, 1.15, -0.3));
  root.add(hut(-5.4, -5.6, 1.3, 0.5)); root.add(hut(5.6, -5.8, 1.35, -0.45));
  const woodM = std("#6e4e30", { roughness: 0.95 }), thornM = std("#7a6248", { roughness: 1 });
  const leds: THREE.Mesh[] = []; const ledGlows: THREE.Sprite[] = [];
  const glowCv = document.createElement("canvas"); glowCv.width = glowCv.height = 128;
  const gctx = glowCv.getContext("2d")!;
  const rg = gctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  rg.addColorStop(0, "rgba(255,230,160,1)"); rg.addColorStop(0.35, "rgba(255,190,90,0.55)"); rg.addColorStop(1, "rgba(255,170,60,0)");
  gctx.fillStyle = rg; gctx.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(glowCv);
  const fencePts: [number, number][] = [];
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * (0.08 + 0.84 * i / 14);
    fencePts.push([Math.cos(a) * 3.55, -1.55 - Math.sin(a) * 1.55]);
  }
  fencePts.forEach(([x, z]) => {
    const post = cyl(0.045, 0.06, 1.95, woodM, x, 0.97, z, 10);
    post.rotation.z = (R() - 0.5) * 0.08; root.add(post);
    const bulb = sph(0.11, new THREE.MeshBasicMaterial({ color: "#ffe9a8" }), x, 2.02, z + 0.06);
    bulb.castShadow = false; leds.push(bulb); root.add(bulb);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.position.set(x, 2.02, z + 0.08); glow.scale.set(1.1, 1.1, 1);
    ledGlows.push(glow); root.add(glow);
    root.add(cyl(0.028, 0.028, 0.12, std("#2a2a2e", { roughness: 0.5 }), x, 1.90, z + 0.06, 8));
  });
  for (let i = 0; i < fencePts.length - 1; i++) {
    const [x0, z0] = fencePts[i], [x1, z1] = fencePts[i + 1];
    for (const y of [0.5, 1.0, 1.5])
      root.add(tube([[x0, y, z0], [(x0 + x1) / 2, y - 0.05, (z0 + z1) / 2], [x1, y, z1]], 0.032, thornM));
    for (let k = 0; k < 7; k++) {
      const t = R(), x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
      root.add(tube([[x, 0.15 + R() * 0.4, z], [x + (R() - 0.5) * 0.4, 0.75 + R() * 0.5, z + (R() - 0.5) * 0.25]], 0.018, thornM));
    }
    root.add(tube([[x0, 1.96, z0 + 0.05], [(x0 + x1) / 2, 1.84, (z0 + z1) / 2 + 0.05], [x1, 1.96, z1 + 0.05]], 0.014, std("#1c1c20", { roughness: 0.6 })));
  }
  const cattle: SavannaSet["cattle"] = [];
  const herd: [string, string, number, number, number, number][] = [
    ["#a86a3e", "#f2e4d0", -2.35, -2.55, 0.5, 0.92], ["#f2e4d0", "#8a5a34", -1.45, -3.05, 0.25, 0.85],
    ["#5a4030", "#c9a878", 2.4, -2.6, -2.6, 0.95], ["#c98a52", "#f6ead2", 1.55, -3.15, -2.9, 0.82],
    ["#8a5a34", "#3a2c20", -3.15, -1.9, 0.9, 0.78], ["#d8b88a", "#7a4e2c", 3.2, -1.95, -2.2, 0.8],
    ["#6e4a2e", "#e8d8bc", 0.15, -3.55, 0.1, 0.72],
  ];
  herd.forEach(([c, p, x, z, yaw, s]) => {
    const z2 = zebu(c, p); z2.g.position.set(x, 0, z); z2.g.rotation.y = yaw; z2.g.scale.setScalar(s);
    cattle.push(z2); root.add(z2.g);
  });
  const lion = new THREE.Group(); lion.position.set(0.05, 0, -1.15); lion.scale.setScalar(1.18); root.add(lion);
  const tawny = std("#b57a3e", { roughness: 0.72 }), tawnyD = std("#a86e36", { roughness: 0.75 });
  const maneGold = std("#7a451a", { roughness: 0.92 }), maneDark = std("#38200e", { roughness: 0.95 });
  const creamM = std("#f2e2c4", { roughness: 0.8 });
  lion.add(ell(0.52, tawny, 0.42, 0.78, -0.42, 1.5, 0.95, 0.85));
  lion.add(ell(0.40, tawnyD, 0.78, 0.72, -0.55, 1.1, 0.9, 0.8));
  for (const [lx, lz] of [[-0.08, -0.05], [0.22, -0.28], [0.82, -0.25], [1.02, -0.55]] as const) {
    lion.add(cyl(0.105, 0.085, 0.68, tawny, lx, 0.34, lz, 14));
    lion.add(ell(0.115, tawnyD, lx - 0.03, 0.07, lz + 0.05, 1.25, 0.55, 1.1));
    for (let tI = -1; tI <= 1; tI++) lion.add(sph(0.032, creamM, lx - 0.13, 0.045, lz + 0.05 + tI * 0.07));
  }
  const lionTail = new THREE.Group(); lionTail.position.set(1.12, 0.95, -0.62); lion.add(lionTail);
  lionTail.add(tube([[0, 0, 0], [0.28, -0.35, -0.1], [0.34, -0.72, -0.05]], 0.04, tawny));
  lionTail.add(ell(0.085, maneDark, 0.35, -0.80, -0.05, 0.85, 1.35, 0.85));
  const lionHead = new THREE.Group(); lionHead.position.set(-0.28, 1.18, 0.02); lion.add(lionHead);
  for (let i = 0; i < 18; i++) {
    const a = i / 18 * Math.PI * 2; const rr = 0.46 + (i % 3) * 0.05;
    lionHead.add(ell(0.21, i % 3 === 0 ? maneDark : maneGold,
      Math.cos(a) * rr * 0.92, Math.sin(a) * rr - 0.06, -0.10 - Math.abs(Math.cos(a)) * 0.05, 1, 1.18, 0.72));
  }
  lionHead.add(ell(0.34, maneDark, 0, -0.52, -0.02, 1.05, 1.25, 0.7));
  lionHead.add(ell(0.30, maneGold, 0, 0.34, -0.04, 1.25, 0.72, 0.75));
  lionHead.add(ell(0.30, tawny, 0, 0.02, 0.10, 0.95, 1.05, 0.9));
  lionHead.add(ell(0.19, creamM, 0, -0.20, 0.30, 1.05, 0.78, 0.8));
  lionHead.add(ell(0.075, std("#2a1a12", { roughness: 0.4 }), 0, -0.075, 0.44, 1.35, 0.72, 0.6));
  lionHead.add(tube([[0, -0.13, 0.45], [0, -0.22, 0.44]], 0.016, std("#2a1a12")));
  for (const sx of [-1, 1]) {
    lionHead.add(sph(0.042, std("#1c1208", { roughness: 0.2 }), sx * 0.125, 0.10, 0.345));
    lionHead.add(sph(0.016, std("#ffffff", { roughness: 0.2 }), sx * 0.112, 0.125, 0.38));
    const brow = box(0.13, 0.035, 0.04, maneDark, sx * 0.13, 0.185, 0.35); brow.rotation.z = -sx * 0.35; lionHead.add(brow);
    lionHead.add(ell(0.085, maneGold, sx * 0.30, 0.30, 0.02, 1, 1, 0.55));
    lionHead.add(ell(0.05, std("#3a2412"), sx * 0.30, 0.30, 0.07, 1, 1, 0.4));
    for (let wI = 0; wI < 3; wI++)
      lionHead.add(tube([[sx * 0.10, -0.16 + wI * 0.045, 0.42], [sx * 0.38, -0.12 + wI * 0.07, 0.40]], 0.006, creamM));
  }
  const solar = new THREE.Group(); solar.position.set(-1.72, 0, -0.55); solar.rotation.y = 0.42; root.add(solar);
  solar.add(cyl(0.05, 0.065, 1.05, std("#4a4e55", { roughness: 0.45, metalness: 0.5 }), 0, 0.52, 0, 12));
  const panelCv = document.createElement("canvas"); panelCv.width = panelCv.height = 256;
  const pg = panelCv.getContext("2d")!;
  pg.fillStyle = "#16386e"; pg.fillRect(0, 0, 256, 256); pg.fillStyle = "#1e4e96";
  for (let rI = 0; rI < 4; rI++) for (let cI = 0; cI < 4; cI++) pg.fillRect(8 + cI * 62, 8 + rI * 62, 54, 54);
  pg.strokeStyle = "#c8d4e4"; pg.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { pg.beginPath(); pg.moveTo(i * 62 + 4, 0); pg.lineTo(i * 62 + 4, 256); pg.stroke(); pg.beginPath(); pg.moveTo(0, i * 62 + 4); pg.lineTo(256, i * 62 + 4); pg.stroke(); }
  const panelTex = new THREE.CanvasTexture(panelCv); panelTex.colorSpace = THREE.SRGBColorSpace;
  const panel = new THREE.Group(); panel.position.set(0, 1.28, 0); panel.rotation.x = -0.52; solar.add(panel);
  panel.add(box(1.06, 1.06, 0.05, std("#2c3038", { roughness: 0.4, metalness: 0.4 }), 0, 0, -0.02));
  panel.add(mesh(new THREE.PlaneGeometry(0.98, 0.98),
    new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.22, metalness: 0.25 }), 0, 0, 0.012));
  solar.add(box(0.52, 0.38, 0.34, std("#2e3238", { roughness: 0.55 }), 0.42, 0.19, 0.28));
  solar.add(box(0.44, 0.06, 0.28, std("#c42a1e", { roughness: 0.5 }), 0.42, 0.41, 0.28));
  for (const sx of [-1, 1]) solar.add(cyl(0.035, 0.035, 0.09, std(sx < 0 ? "#222226" : "#c42a1e"), 0.42 + sx * 0.14, 0.48, 0.28, 10));
  solar.add(tube([[0.42, 0.42, 0.28], [0.15, 0.85, 0.1], [0.02, 1.1, 0]], 0.02, std("#1c1c20")));
  const scrap = new THREE.Group(); scrap.position.set(1.74, 0, -0.5); scrap.rotation.y = -0.4; root.add(scrap);
  scrap.add(box(0.95, 0.5, 0.62, std("#8a6238", { roughness: 0.9 }), 0, 0.25, 0));
  for (const y of [0.1, 0.3, 0.48]) scrap.add(box(0.99, 0.055, 0.66, std("#6e4a28", { roughness: 0.9 }), 0, y, 0));
  const indBox = box(0.52, 0.34, 0.3, std("#33383f", { roughness: 0.45, metalness: 0.3 }), -0.08, 0.68, 0.05);
  indBox.rotation.y = 0.25; scrap.add(indBox);
  for (let i = 0; i < 4; i++) {
    const dot = sph(0.045, new THREE.MeshBasicMaterial({ color: i % 2 ? "#ffb03a" : "#ffe9a8" }), -0.28 + i * 0.14, 0.74, 0.23);
    dot.castShadow = false; scrap.add(dot);
  }
  const torch = new THREE.Group(); torch.position.set(0.34, 0.58, 0.18); torch.rotation.set(0, -0.7, 1.25); scrap.add(torch);
  torch.add(cyl(0.055, 0.065, 0.34, std("#b03a2a", { roughness: 0.45, metalness: 0.35 }), 0, 0, 0, 14));
  torch.add(cyl(0.10, 0.065, 0.12, std("#d8d8de", { roughness: 0.25, metalness: 0.7 }), 0, 0.23, 0, 16));
  torch.add(sph(0.05, new THREE.MeshBasicMaterial({ color: "#fff2c4" }), 0, 0.29, 0));
  scrap.add(tube([[-0.08, 0.55, 0.2], [0.2, 0.35, 0.42], [0.48, 0.12, 0.3]], 0.018, std("#c42a1e")));
  scrap.add(tube([[-0.2, 0.55, 0.18], [-0.45, 0.3, 0.4], [-0.6, 0.08, 0.2]], 0.018, std("#1c1c20")));
  const flashBeam = new THREE.Group(); flashBeam.position.set(-1.15, 1.05, -0.35); root.add(flashBeam);
  const beam = mesh(new THREE.ConeGeometry(0.85, 3.4, 22, 1, true),
    new THREE.MeshBasicMaterial({ color: "#ffe9a8", transparent: true, opacity: 0.20, depthWrite: false, side: THREE.DoubleSide }), 0.9, 0.1, -0.7);
  beam.rotation.z = 1.25; beam.rotation.y = -0.45; beam.castShadow = false; flashBeam.add(beam);
  const torch2 = new THREE.Group(); torch2.rotation.z = -1.2; flashBeam.add(torch2);
  torch2.add(cyl(0.05, 0.06, 0.3, std("#b03a2a", { roughness: 0.45, metalness: 0.35 }), 0, 0, 0, 14));
  torch2.add(cyl(0.095, 0.06, 0.11, std("#d8d8de", { roughness: 0.25, metalness: 0.7 }), 0, 0.2, 0, 16));
  const fireflies: THREE.Mesh[] = [];
  const ffMat = new THREE.MeshBasicMaterial({ color: "#ffe9a8", transparent: true, opacity: 0.8 });
  for (let i = 0; i < 36; i++) {
    const f2 = sph(0.022 + R() * 0.02, ffMat, -4.5 + R() * 9, 0.4 + R() * 2.4, -3.5 + R() * 4.5);
    f2.castShadow = false; fireflies.push(f2); root.add(f2);
  }
  const boards: Record<string, THREE.Group> = {};
  const mkBoard = (key: string, text: string, sub: string, x: number, y: number, accent = "#c42a1e") => {
    const b = board(text, 1.42, 0.66, "#fff8ea", "#2a1a08", sub, accent);
    b.position.set(x * 0.72, y + 0.22, -2.05); boards[key] = b; root.add(b);
  };
  mkBoard("age", "AGE 9", "GUARDING CATTLE", -1.25, 2.4, "#0e7a8a");
  mkBoard("nine", "9 COWS", "EVERY WEEK!", 1.25, 2.4);
  mkBoard("moving", "MOVING LIGHT", "= A GUARD!", -1.2, 2.4, "#d8a01e");
  mkBoard("scrap", "SCRAP PATROL", "FAKE GUARD", 1.25, 2.4, "#0e7a8a");
  mkBoard("solar", "SOLAR", "CHARGES ALL DAY", -1.25, 2.4, "#1e4e96");
  mkBoard("homes", "2,000+ HOMES", "IN KENYA", 1.2, 2.4, "#2e7a3a");
  mkBoard("prize", "FIRST PLACE", "YOUNG INVENTORS 2023", -1.15, 2.45, "#d8a01e");
  mkBoard("lionlights", "LION LIGHTS!", "", 0, 3.0, "#c42a1e");
  return { lion, lionHead, lionTail, cattle, leds, ledGlows, boards, solar, scrap, flashBeam, grass, fireflies, stars, moon };
}
