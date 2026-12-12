// immortal-jellyfish — dunia reef bawah laut 3D volumetrik + Turritopsis dohrnii
// dari ref-photos/jelly-0.jpg: lonceng transparan setinggi selebar, perut merah
// terang di tengah, tentakel putih halus di tepi. Koloni polip + kista + siput
// laut pemangsa. Papan diegetik.
import * as THREE from "three";
import { NOINK } from "./ink";

const std = (color: string, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...o });
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true; return m;
}
const box = (w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) =>
  mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
const cyl = (r0: number, r1: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, seg = 20) =>
  mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat, x, y, z);
const sph = (r: number, mat: THREE.Material, x = 0, y = 0, z = 0) =>
  mesh(new THREE.SphereGeometry(r, 28, 20), mat, x, y, z);
const cone = (r: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, seg = 16) =>
  mesh(new THREE.ConeGeometry(r, h, seg), mat, x, y, z);
const tube = (pts: [number, number, number][], r: number, mat: THREE.Material) => {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(curve, 28, r, 10, false), mat);
};
const rng = (seed: number) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
const ell = (r: number, mat: THREE.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
  const m = sph(r, mat, x, y, z); m.scale.set(sx, sy, sz); return m;
};

export function textPlane(text: string, w: number, h: number, bg = "#ffffff", fg = "#0a2a3a",
  sub = "", accent = "#0a7a9a"): THREE.Mesh {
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
function board(text: string, w: number, h: number, bg: string, fg: string, sub = "", accent = "#0a7a9a"): THREE.Group {
  const grp = new THREE.Group();
  grp.add(box(w + 0.12, h + 0.12, 0.08, std("#274b5a", { roughness: 0.7 }), 0, 0, -0.05));
  const p = textPlane(text, w, h, bg, fg, sub, accent); p.position.z = 0.01; grp.add(p);
  for (const sx of [-1, 1]) grp.add(cyl(0.035, 0.045, 1.0, std("#274b5a"), sx * w * 0.38, -h / 2 - 0.45, -0.05, 10));
  return grp;
}
function coralBranch(x: number, z: number, s: number, mat: THREE.Material, R: () => number): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  const branch = (px: number, py: number, pz: number, dx: number, dy: number, dz: number, len: number, r: number, depth: number) => {
    const end: [number, number, number] = [px + dx * len, py + dy * len, pz + dz * len];
    g.add(tube([[px, py, pz], [(px + end[0]) / 2 + (R() - 0.5) * 0.1, (py + end[1]) / 2, (pz + end[2]) / 2], end], r, mat));
    g.add(sph(r * 1.25, mat, ...end));
    if (depth <= 0) return;
    for (let i = 0; i < 2; i++)
      branch(end[0], end[1], end[2], dx + (R() - 0.5) * 1.1, dy + R() * 0.3, dz + (R() - 0.5) * 0.7, len * 0.72, r * 0.72, depth - 1);
  };
  branch(0, 0, 0, 0, 1, 0, 0.55, 0.075, 3);
  return g;
}
function anemone(x: number, z: number, s: number, col: string, tip: string, R: () => number): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  g.add(ell(0.34, std(col, { roughness: 0.8 }), 0, 0.16, 0, 1.25, 0.55, 1.25));
  for (let i = 0; i < 42; i++) {
    const a = R() * Math.PI * 2, rr = R() * 0.34;
    const t = cone(0.035, 0.34 + R() * 0.22, std(i % 3 ? col : tip, { roughness: 0.6 }),
      Math.cos(a) * rr, 0.42, Math.sin(a) * rr, 8);
    t.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45); g.add(t);
  }
  return g;
}
function fish(col: string, belly: string): THREE.Group {
  const g = new THREE.Group();
  g.add(ell(0.16, std(col, { roughness: 0.35 }), 0, 0, 0, 1.7, 0.95, 0.42));
  g.add(ell(0.13, std(belly, { roughness: 0.4 }), 0.03, -0.05, 0.01, 1.5, 0.7, 0.4));
  const tail = cone(0.15, 0.26, std(col), -0.36, 0, 0, 4); tail.rotation.z = Math.PI / 2; tail.scale.z = 0.25; g.add(tail);
  const fin = cone(0.1, 0.2, std(belly), -0.02, 0.17, 0, 4); fin.scale.z = 0.25; g.add(fin);
  for (const sz of [-1, 1]) g.add(sph(0.028, std("#101418", { roughness: 0.2 }), 0.19, 0.04, sz * 0.062));
  return g;
}

export type ReefSet = {
  jelly: THREE.Group; bell: THREE.Group; tentacles: THREE.Group; stomach: THREE.Group;
  arrows: THREE.Group; polyp: THREE.Group; cyst: THREE.Group; buds: THREE.Group[];
  slug: THREE.Group; butterfly: THREE.Group; caterpillar: THREE.Group; nail: THREE.Group;
  burst: THREE.Group; ring: THREE.Mesh; bubbles: THREE.Mesh[];
  boards: Record<string, THREE.Group>; fish: THREE.Group[]; kelp: THREE.Group[];
  stars: THREE.Points; moon: THREE.Mesh; lampGlows: THREE.Mesh[];
};
export type JungleSet = ReefSet;

export function buildJungle(root: THREE.Object3D): ReefSet {
  const R = rng(1362026);
  const cv = document.createElement("canvas"); cv.width = 64; cv.height = 512;
  const gg = cv.getContext("2d")!;
  const grad = gg.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#7fd4e8"); grad.addColorStop(0.45, "#2e9ec4"); grad.addColorStop(1, "#14708f");
  gg.fillStyle = grad; gg.fillRect(0, 0, 64, 512);
  const bgTex = new THREE.CanvasTexture(cv); bgTex.colorSpace = THREE.SRGBColorSpace;
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(70, 34),
    new THREE.MeshBasicMaterial({ map: bgTex, fog: false }));
  backdrop.position.set(0, 7, -13); backdrop.castShadow = false; backdrop.receiveShadow = false;
  root.add(backdrop);
  for (let i = 0; i < 6; i++) {
    const ray = mesh(new THREE.ConeGeometry(0.55 + R() * 0.5, 11, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: "#d8f6ff", transparent: true, opacity: 0.10, depthWrite: false, side: THREE.DoubleSide }),
      -5 + i * 2 + R(), 5.4, -4.5 - R() * 2);
    ray.rotation.z = 0.32; ray.castShadow = false; ray.receiveShadow = false; root.add(ray);
  }
  const sand = mesh(new THREE.CircleGeometry(30, 48), std("#e3d3a3", { roughness: 0.95 }), 0, 0, -6);
  sand.rotation.x = -Math.PI / 2; sand.castShadow = false; root.add(sand);
  const patch = mesh(new THREE.CircleGeometry(4.8, 40), std("#d9c48d", { roughness: 0.95 }), 0, 0.012, -0.6);
  patch.rotation.x = -Math.PI / 2; patch.castShadow = false; root.add(patch);
  const rockMats = ["#8a7a68", "#6f7a72", "#9a8a76", "#5f6e66"].map((c) => std(c, { roughness: 0.95 }));
  for (let i = 0; i < 90; i++) {
    const x = -7 + R() * 14, z = -5.5 + R() * 8;
    if (Math.abs(x) < 1.6 && z > -1.8 && z < 1.8) continue;
    root.add(ell(0.12 + R() * 0.34, rockMats[i % 4], x, 0.07, z, 1.35, 0.6, 1));
  }
  for (let i = 0; i < 46; i++) {
    const x = -5.5 + R() * 11, z = -3.5 + R() * 5.5;
    if (Math.abs(x) < 1.4 && z > -1.6 && z < 1.6) continue;
    if (i % 5 === 0) {
      const star = new THREE.Group(); star.position.set(x, 0.05, z);
      for (let k = 0; k < 5; k++) {
        const arm = cone(0.07, 0.34, std("#e88a3a", { roughness: 0.8 }), Math.cos(k * 1.257) * 0.14, 0, Math.sin(k * 1.257) * 0.14, 8);
        arm.rotation.set(Math.sin(k * 1.257) * 1.35, 0, -Math.cos(k * 1.257) * 1.35); star.add(arm);
      }
      root.add(star);
    } else {
      const sh = ell(0.1 + R() * 0.08, std(["#f2e4d0", "#e8b8a8", "#d8c8e8"][i % 3], { roughness: 0.5 }), x, 0.06, z, 1.2, 0.55, 1);
      sh.rotation.y = R() * 3; root.add(sh);
    }
  }
  const coralMats = ["#e86a8a", "#f29a4a", "#c45a9a", "#e8c84a", "#7ac47a"].map((c) => std(c, { roughness: 0.75 }));
  const coralPos: [number, number, number][] = [
    [-3.4, -2.6, 1.5], [3.5, -2.7, 1.6], [-2.5, -3.6, 1.9], [2.6, -3.8, 2.0],
    [-4.6, -1.2, 1.2], [4.7, -1.3, 1.25], [-1.9, -4.6, 2.3], [1.8, -4.8, 2.4],
    [-3.1, 0.9, 0.8], [3.2, 0.8, 0.85], [0, -5.6, 2.6], [-5.6, -3.4, 2.1], [5.7, -3.5, 2.2],
  ];
  coralPos.forEach(([x, z, s], i) => root.add(coralBranch(x, z, s, coralMats[i % coralMats.length], R)));
  root.add(anemone(-2.15, -1.15, 1.15, "#c45a9a", "#f2a8d0", R));
  root.add(anemone(2.25, -1.25, 1.05, "#3aa88a", "#a8e8d0", R));
  root.add(anemone(-3.9, -0.2, 0.9, "#e87a4a", "#ffd0a8", R));
  root.add(anemone(4.0, -0.3, 0.95, "#7a5ac4", "#c8b8f2", R));
  for (let i = 0; i < 10; i++) {
    const x = -5 + R() * 10, z = -4.5 + R() * 3.4;
    root.add(ell(0.42 + R() * 0.3, std(["#a88a5a", "#7a9a6a", "#b89a7a"][i % 3], { roughness: 0.9 }), x, 0.2, z, 1.25, 0.62, 1.1));
    for (let k = 0; k < 3; k++) {
      const groove = mesh(new THREE.TorusGeometry(0.3 + k * 0.09, 0.018, 8, 28), std("#6a5a42", { roughness: 0.9 }), x, 0.34 + k * 0.05, z);
      groove.rotation.x = Math.PI / 2; groove.scale.set(1.25, 1.1, 1); root.add(groove);
    }
  }
  const kelp: THREE.Group[] = [];
  for (let i = 0; i < 16; i++) {
    const g = new THREE.Group();
    const x = -5.5 + R() * 11, z = -4.8 + R() * 4.2;
    if (Math.abs(x) < 1.7 && z > -2) continue;
    g.position.set(x, 0, z);
    for (let k = 0; k < 5; k++) {
      const h = 1.1 + R() * 1.3;
      const blade = tube([[0, 0, 0], [(R() - 0.5) * 0.3, h * 0.55, (R() - 0.5) * 0.2], [(R() - 0.5) * 0.55, h, 0]],
        0.045, std(k % 2 ? "#2e8a5a" : "#3aa86a", { roughness: 0.7 }));
      blade.scale.z = 0.4; g.add(blade);
    }
    kelp.push(g); root.add(g);
  }
  const fishList: THREE.Group[] = [];
  const fishCols: [string, string][] = [["#f2a03a", "#ffffff"], ["#3a9ad8", "#f2e84a"], ["#e85a7a", "#ffffff"], ["#f2d84a", "#2a6ac4"]];
  for (let i = 0; i < 14; i++) {
    const f = fish(...fishCols[i % 4]);
    f.position.set(-5 + R() * 10, 2.2 + R() * 1.8, -3.2 - R() * 2.2);
    f.scale.setScalar(0.8 + R() * 0.7);
    fishList.push(f); root.add(f);
  }
  const bubbles: THREE.Mesh[] = [];
  const bubbleMat = new THREE.MeshStandardMaterial({ color: "#dff6ff", transparent: true, opacity: 0.38, roughness: 0.08, metalness: 0.1 });
  for (let i = 0; i < 42; i++) {
    const b = sph(0.03 + R() * 0.07, bubbleMat, -4.5 + R() * 9, R() * 4.4, -3.5 + R() * 4.5);
    b.castShadow = false; bubbles.push(b); root.add(b);
  }
  // ================= IMMORTAL JELLYFISH HERO (ref jelly-0) =================
  // Transparent bell as tall as wide, bright-red stomach, fine white tentacles.
  const jelly = new THREE.Group(); jelly.position.set(0, 1.95, -0.8); jelly.scale.setScalar(1.28); root.add(jelly);
  const bellMat = new THREE.MeshStandardMaterial({ color: "#cfeeff", transparent: true, opacity: 0.22, roughness: 0.12, metalness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const bell = new THREE.Group(); jelly.add(bell);
  const dome = mesh(new THREE.SphereGeometry(0.52, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.62), bellMat, 0, 0.05, 0);
  dome.scale.set(1, 0.98, 1); dome.castShadow = false; bell.add(dome);
  const rim = mesh(new THREE.TorusGeometry(0.50, 0.035, 12, 44),
    new THREE.MeshStandardMaterial({ color: "#ffffff", transparent: true, opacity: 0.75, roughness: 0.25 }), 0, -0.16, 0);
  rim.rotation.x = Math.PI / 2; rim.castShadow = false; bell.add(rim);
  // radial canals (4, cruciform like real stomach cross-section)
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + 0.4;
    bell.add(tube([[0, 0.42, 0], [Math.cos(a) * 0.3, 0.28, Math.sin(a) * 0.3], [Math.cos(a) * 0.49, -0.14, Math.sin(a) * 0.49]],
      0.018, std("#f2a8b8", { roughness: 0.4 })));
  }
  // bright red stomach / manubrium (hero feature, ref jelly-0)
  const stomach = new THREE.Group(); stomach.position.set(0, 0.08, 0.30); bell.add(stomach);
  const redBasic = new THREE.MeshBasicMaterial({ color: "#c40e08" });
  const redBasic2 = new THREE.MeshBasicMaterial({ color: "#c40e08" });
  const st1 = ell(0.175, redBasic, 0, 0.10, 0, 1, 1.25, 1); st1.layers.set(NOINK); stomach.add(st1);
  const st2 = ell(0.12, redBasic2, 0, -0.16, 0, 1.15, 1.3, 1.15); st2.layers.set(NOINK); stomach.add(st2);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + 0.4;
    stomach.add(ell(0.085, redBasic, Math.cos(a) * 0.17, 0.02, Math.sin(a) * 0.17, 1.3, 0.8, 1.3));
  }
  stomach.add(cyl(0.05, 0.09, 0.28, redBasic2, 0, -0.38, 0, 14));
  // 64 fine white tentacles around rim (adult 80-90; 64 readable strands)
  const tentacles = new THREE.Group(); tentacles.position.y = -0.16; jelly.add(tentacles);
  const tentMat = std("#ffe8f2", { roughness: 0.35, emissive: "#6a3a4a", emissiveIntensity: 0.35 });
  const tentMat2 = std("#f2d8e8", { roughness: 0.35 });
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const x = Math.cos(a) * 0.50, z = Math.sin(a) * 0.50;
    const len = 0.30 + (i % 5) * 0.06;
    { const tt = tube([[x, 0, z], [x * 1.08 + Math.sin(a * 3) * 0.05, -len * 0.55, z * 1.08], [x * 0.94, -len, z * 0.94]],
      0.008, i % 3 ? tentMat : tentMat2); tt.layers.set(NOINK); tentacles.add(tt); }
    tentacles.add(sph(0.02, std("#e86a7a", { roughness: 0.4 }), x, 0.01, z));
  }
  // reverse arrows (taunt object: circular arrows around jelly)
  const arrows = new THREE.Group(); arrows.position.set(0, 2.0, -0.75); root.add(arrows);
  for (const sx of [-1, 1]) {
    const arc = mesh(new THREE.TorusGeometry(0.82, 0.028, 12, 40, Math.PI * 0.85), std("#e86a1e", { roughness: 0.3, metalness: 0.25 }));
    arc.rotation.z = sx > 0 ? 0.35 : Math.PI + 0.35; arc.castShadow = false; arrows.add(arc);
    const headA = cone(0.11, 0.30, std("#e86a1e", { roughness: 0.35 }),
      sx * 0.80, sx > 0 ? -0.24 : 0.24, 0, 14);
    headA.rotation.z = sx > 0 ? 2.5 : -0.65; headA.castShadow = false; arrows.add(headA);
  }
  // ================= POLYP COLONY on rock (right) =================
  const polyp = new THREE.Group(); polyp.position.set(0.62, 0, -1.35); root.add(polyp);
  polyp.add(ell(0.55, std("#7a6a58", { roughness: 0.95 }), 0, 0.16, 0, 1.3, 0.55, 1.1));
  polyp.add(ell(0.38, std("#8a7a66", { roughness: 0.95 }), -0.35, 0.10, 0.25, 1.2, 0.5, 1));
  const stalkM = std("#f2e4d8", { roughness: 0.55 });
  const polypHeadM = std("#e86a8a", { roughness: 0.45 });
  const buds: THREE.Group[] = [];
  const polypTops: [number, number, number][] = [];
  for (let i = 0; i < 9; i++) {
    const x = -0.42 + (i % 3) * 0.42 + (R() - 0.5) * 0.12;
    const z = -0.28 + Math.floor(i / 3) * 0.28;
    const h = 0.55 + R() * 0.55;
    polyp.add(tube([[x, 0.28, z], [x + (R() - 0.5) * 0.18, 0.28 + h * 0.6, z], [x + (R() - 0.5) * 0.1, 0.28 + h, z]], 0.045, stalkM));
    const top: [number, number, number] = [x, 0.34 + h, z];
    polypTops.push(top);
    polyp.add(ell(0.11, polypHeadM, ...top, 1, 1.25, 1));
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      polyp.add(tube([[top[0], top[1] + 0.08, top[2]],
        [top[0] + Math.cos(a) * 0.14, top[1] + 0.24, top[2] + Math.sin(a) * 0.14]], 0.012, tentMat));
    }
    if (i % 3 === 0) {
      const bud = new THREE.Group(); bud.position.set(top[0] + 0.16, top[1] + 0.05, top[2]);
      const bd = mesh(new THREE.SphereGeometry(0.13, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), bellMat, 0, 0, 0);
      bd.castShadow = false; bud.add(bd);
      bud.add(sph(0.055, std("#d81f2a", { roughness: 0.35 }), 0, -0.02, 0));
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        bud.add(tube([[Math.cos(a) * 0.12, -0.05, Math.sin(a) * 0.12], [Math.cos(a) * 0.13, -0.24, Math.sin(a) * 0.13]], 0.008, tentMat));
      }
      buds.push(bud); polyp.add(bud);
    }
  }
  // cyst blob on sand (centre-left)
  const cyst = new THREE.Group(); cyst.position.set(-0.15, 0.22, -0.85); root.add(cyst);
  cyst.add(ell(0.34, std("#f2d8c8", { roughness: 0.5 }), 0, 0, 0, 1.15, 0.75, 1.05));
  cyst.add(ell(0.16, std("#d81f2a", { roughness: 0.4 }), 0.05, 0.14, 0.12, 1.2, 0.7, 1));
  for (let i = 0; i < 12; i++)
    cyst.add(sph(0.045 + R() * 0.03, std(i % 2 ? "#ffffff" : "#f2a8b8", { roughness: 0.4 }),
      (R() - 0.5) * 0.55, 0.12 + R() * 0.16, (R() - 0.5) * 0.4));
  // sea slug predator (polyps eaten by sea slugs — Britannica)
  const slug = new THREE.Group(); slug.position.set(-1.45, 0.14, -0.35); root.add(slug);
  slug.add(ell(0.30, std("#7a4ac4", { roughness: 0.45 }), 0, 0.08, 0, 1.7, 0.62, 0.95));
  slug.add(ell(0.20, std("#9a6ae8", { roughness: 0.45 }), -0.05, 0.24, 0, 1.5, 0.55, 0.85));
  for (let i = 0; i < 16; i++)
    slug.add(cone(0.035, 0.20, std(i % 2 ? "#f2c84a" : "#e86a8a", { roughness: 0.5 }),
      -0.38 + R() * 0.76, 0.38, (R() - 0.5) * 0.34, 8));
  for (const sz of [-1, 1]) {
    slug.add(tube([[0.48, 0.18, sz * 0.10], [0.66, 0.42, sz * 0.16]], 0.025, std("#7a4ac4")));
    slug.add(sph(0.05, std("#f2c84a"), 0.68, 0.45, sz * 0.17));
    slug.add(sph(0.028, std("#101418"), 0.52, 0.20, sz * 0.20));
  }
  // butterfly + caterpillar analogy props (left, floating sign-like)
  const butterfly = new THREE.Group(); butterfly.position.set(-1.25, 2.05, -1.1); root.add(butterfly);
  butterfly.add(ell(0.09, std("#2a2a3a", { roughness: 0.5 }), 0, 0, 0, 0.7, 2.0, 0.7));
  for (const sx of [-1, 1]) {
    const w1 = ell(0.30, std("#e86a1e", { roughness: 0.45 }), sx * 0.34, 0.16, -0.02, 1.25, 0.95, 0.16);
    w1.rotation.z = sx * 0.5; butterfly.add(w1);
    const w2 = ell(0.22, std("#f2a03a", { roughness: 0.45 }), sx * 0.28, -0.20, -0.02, 1.15, 0.85, 0.16);
    w2.rotation.z = -sx * 0.45; butterfly.add(w2);
    butterfly.add(sph(0.045, std("#101418"), sx * 0.36, 0.20, 0.05));
    butterfly.add(tube([[sx * 0.04, 0.22, 0.03], [sx * 0.20, 0.48, 0.05]], 0.012, std("#2a2a3a")));
  }
  const caterpillar = new THREE.Group(); caterpillar.position.set(-1.2, 0.42, -0.45); root.add(caterpillar);
  for (let i = 0; i < 7; i++)
    caterpillar.add(sph(0.14 - Math.abs(i - 3) * 0.012, std(i % 2 ? "#5aa83a" : "#7ac44a", { roughness: 0.5 }),
      -0.45 + i * 0.16, 0.08 + Math.sin(i * 0.9) * 0.05, 0));
  caterpillar.add(sph(0.035, std("#101418"), 0.58, 0.16, 0.09));
  caterpillar.add(sph(0.035, std("#101418"), 0.58, 0.16, -0.09));
  // pinky-nail scale prop (fingertip + nail beside jelly, S4)
  const nail = new THREE.Group(); nail.position.set(-1.15, 1.45, -0.85); root.add(nail);
  nail.add(ell(0.30, std("#e8b898", { roughness: 0.55 }), 0, -0.35, 0, 1, 1.7, 0.95));
  nail.add(ell(0.20, std("#f6d8d0", { roughness: 0.3 }), 0, 0.08, 0.16, 1.05, 1.3, 0.42));
  const burst = new THREE.Group(); burst.position.set(0, 1.5, -0.55); root.add(burst);
  for (let i = 0; i < 22; i++) {
    const a = R() * Math.PI * 2, rr = 0.15 + R() * 0.55;
    const b = sph(0.035 + R() * 0.075, bubbleMat, Math.cos(a) * rr, Math.sin(a) * rr * 0.85, (R() - 0.5) * 0.2);
    b.castShadow = false; burst.add(b);
  }
  const ring = mesh(new THREE.TorusGeometry(0.72, 0.04, 12, 48),
    new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.75 }), 0, 1.5, -0.5);
  ring.castShadow = false; root.add(ring);
  const boards: Record<string, THREE.Group> = {};
  const mkBoard = (key: string, text: string, sub: string, x: number, y: number, accent = "#0a7a9a") => {
    const b = board(text, 1.32, 0.64, "#ffffff", "#0a2a3a", sub, accent);
    b.position.set(x * 0.45, y + 0.22, -1.95); boards[key] = b; root.add(b);
  };
  mkBoard("size", "4.5 mm", "PINKY-NAIL SIZE", -1.25, 2.35, "#c41424");
  mkBoard("tent", "90 TENTACLES", "WHITE FRINGE", 1.25, 2.35, "#e86a8a");
  mkBoard("polyp", "POLYP COLONY", "STUCK TO FLOOR", 1.3, 2.3, "#3aa86a");
  mkBoard("reverse", "REVERSE!", "LIFE CYCLE FLIPS", -1.25, 2.35, "#e86a1e");
  mkBoard("cyst", "CYST", "SINKS TO FLOOR", 1.25, 2.35, "#c45a9a");
  mkBoard("hours", "24-36 HOURS", "NEW POLYP GROWS", -1.2, 2.35, "#3aa86a");
  mkBoard("cells", "CELLS REPROGRAM", "TRANSDIFFERENTIATION", 1.25, 2.35, "#0a7a9a");
  mkBoard("notimm", "NOT TRULY\nIMMORTAL", "PREDATORS + DISEASE", 0, 2.85, "#c41424");
  mkBoard("backwards", "AGES\nBACKWARDS!", "", 0, 2.95, "#e86a1e");
  const stars = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial());
  stars.visible = false; root.add(stars);
  const moon = sph(0.1, std("#ffffff"), 0, -10, 0); moon.visible = false; root.add(moon);
  return {
    jelly, bell, tentacles, stomach, arrows, polyp, cyst, buds, slug,
    butterfly, caterpillar, nail, burst, ring, bubbles, boards,
    fish: fishList, kelp, stars, moon, lampGlows: [],
  };
}
