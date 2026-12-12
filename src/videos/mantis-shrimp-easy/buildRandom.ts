// mantis-shrimp — dunia reef bawah laut 3D volumetrik + peacock mantis shrimp
// dari ref-photos/mantis-0.jpg: mata tangkai pucat di kepala biru, antena panjang
// bergaris, dua skala oval hijau bertepi merah, club oranye-putih berbintik,
// kaki merah-oranye, abdomen bersegmen hijau-biru, ekor kipas merah-biru.
// Cangkang siput hero retak dua kali (club + kavitasi). Papan diegetik.
import * as THREE from "three";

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
  shrimp: THREE.Group; clubR: THREE.Group; clubL: THREE.Group; head: THREE.Group;
  eyeL: THREE.Group; eyeR: THREE.Group; antennae: THREE.Group;
  shell: THREE.Group; crack1: THREE.Group; crack2: THREE.Group;
  burst: THREE.Group; ring: THREE.Mesh; bubbles: THREE.Mesh[];
  boards: Record<string, THREE.Group>; fish: THREE.Group[]; kelp: THREE.Group[];
  spring: THREE.Group; glass: THREE.Group; crab: THREE.Group;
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
  // ================= MANTIS SHRIMP HERO (frontal, ref mantis-0) =================
  const shrimp = new THREE.Group(); shrimp.position.set(-0.05, 0.86, -1.05); shrimp.scale.setScalar(1.28); root.add(shrimp);
  const green = std("#2e9a4a", { roughness: 0.38 });
  const greenD = std("#1e7a3a", { roughness: 0.42 });
  const blue = std("#1e8ac4", { roughness: 0.35 });
  const orange = std("#e86a1e", { roughness: 0.45 });
  const red = std("#c42a1e", { roughness: 0.45 });
  const cream = std("#f6ead2", { roughness: 0.5 });
  for (let i = 0; i < 6; i++) {
    const seg = ell(0.34 - i * 0.022, i % 2 ? greenD : green, 0.16 + i * 0.17, 0.52 - i * 0.055, -0.28 - i * 0.16, 1.05, 0.82, 1.25);
    seg.rotation.y = -0.5; shrimp.add(seg);
    const band = ell(0.345 - i * 0.022, blue, 0.24 + i * 0.17, 0.50 - i * 0.055, -0.36 - i * 0.16, 1.02, 0.78, 0.35);
    band.rotation.y = -0.5; shrimp.add(band);
  }
  for (let i = -2; i <= 2; i++) {
    const fan = ell(0.17, i % 2 ? red : blue, 1.28 + Math.abs(i) * 0.05, 0.24 + i * 0.02, -1.28, 1.5, 0.32, 0.85);
    fan.rotation.set(0, -0.6 + i * 0.34, i * 0.16); shrimp.add(fan);
  }
  shrimp.add(ell(0.42, green, 0, 0.62, 0, 1.05, 1.18, 0.92));
  for (let i = 0; i < 26; i++) {
    const a = R() * Math.PI * 2, y = 0.35 + R() * 0.6;
    shrimp.add(ell(0.035 + R() * 0.03, std("#14401e", { roughness: 0.5 }),
      Math.cos(a) * 0.40, y, Math.sin(a) * 0.34 + 0.06, 1, 1, 0.4));
  }
  const head = new THREE.Group(); head.position.set(0, 1.18, 0.05); shrimp.add(head);
  head.add(ell(0.24, blue, 0, 0, 0, 1.15, 0.85, 0.9));
  const mkEye = (sx: number) => {
    const e = new THREE.Group(); e.position.set(sx * 0.13, 0.10, 0.08);
    const stalk = cyl(0.035, 0.045, 0.24, blue, 0, 0.1, 0, 12); stalk.rotation.z = -sx * 0.22; e.add(stalk);
    e.add(ell(0.105, std("#e8e4da", { roughness: 0.22 }), sx * 0.03, 0.26, 0.02, 1, 1.08, 1));
    e.add(ell(0.045, std("#101418", { roughness: 0.15 }), sx * 0.03, 0.27, 0.105, 0.55, 1.25, 0.4));
    head.add(e); return e;
  };
  const eyeL = mkEye(-1), eyeR = mkEye(1);
  const antennae = new THREE.Group(); head.add(antennae);
  for (const sx of [-1, 1]) {
    antennae.add(tube([[sx * 0.1, 0.02, 0.12], [sx * 0.75, 0.34, 0.3], [sx * 1.18, 0.58, 0.22]], 0.016, orange));
    antennae.add(tube([[sx * 0.08, -0.04, 0.12], [sx * 0.62, -0.18, 0.34], [sx * 0.95, -0.30, 0.3]], 0.013, blue));
    for (let i = 1; i <= 4; i++)
      antennae.add(sph(0.026, cream, sx * (0.1 + i * 0.32), 0.02 + i * 0.09, 0.12 + i * 0.035));
  }
  for (const sx of [-1, 1]) {
    const scale = new THREE.Group(); scale.position.set(sx * 0.47, 0.78, 0.16); scale.rotation.set(0.15, sx * 0.5, sx * 0.42);
    scale.add(ell(0.30, red, 0, 0, -0.015, 0.78, 1.3, 0.30));
    scale.add(ell(0.275, std("#3a8a1e", { roughness: 0.3 }), 0, 0.02, 0.02, 0.76, 1.28, 0.30));
    scale.add(ell(0.16, std("#14381a", { roughness: 0.35 }), 0, -0.16, 0.055, 0.8, 1.15, 0.28));
    for (let i = 0; i < 9; i++)
      scale.add(sph(0.014, cream, (R() - 0.5) * 0.3, (R() - 0.5) * 0.55, 0.085));
    shrimp.add(scale);
  }
  const mkClub = (sx: number) => {
    const g = new THREE.Group(); g.position.set(sx * 0.26, 0.72, 0.30);
    const upper = ell(0.17, orange, sx * 0.05, -0.16, 0.06, 0.95, 1.45, 0.95); upper.rotation.z = sx * 0.25; g.add(upper);
    g.add(ell(0.155, cream, sx * 0.10, -0.42, 0.14, 1.05, 1.15, 1.0));
    g.add(ell(0.11, orange, sx * 0.10, -0.52, 0.20, 1.1, 0.8, 1.0));
    for (let i = 0; i < 14; i++)
      g.add(ell(0.032, orange, sx * 0.10 + (R() - 0.5) * 0.22, -0.42 + (R() - 0.5) * 0.26, 0.27, 1, 1, 0.45));
    shrimp.add(g); return g;
  };
  const clubL = mkClub(-1), clubR = mkClub(1);
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) {
    shrimp.add(tube([[sx * 0.3, 0.34 - i * 0.05, 0.12 - i * 0.16],
      [sx * (0.58 + i * 0.08), 0.02, 0.2 - i * 0.18],
      [sx * (0.72 + i * 0.1), -0.58, 0.3 - i * 0.2]], 0.035, i % 2 ? red : orange));
  }
  // ================= CANGKANG SIPUT HERO =================
  const shell = new THREE.Group(); shell.position.set(0.86, 0.46, -0.55); shell.scale.setScalar(0.92); root.add(shell);
  const shellMat = std("#c98a5a", { roughness: 0.42 });
  const shellMat2 = std("#a86a42", { roughness: 0.45 });
  for (let i = 0; i < 5; i++)
    shell.add(ell(0.34 - i * 0.052, i % 2 ? shellMat2 : shellMat,
      -0.05 + i * 0.075, 0.05 + i * 0.13, -i * 0.045, 1.12, 0.92, 1.0));
  shell.add(ell(0.20, std("#5a3a26", { roughness: 0.6 }), 0.16, -0.16, 0.20, 1.15, 0.75, 0.55));
  for (let i = 0; i < 12; i++) {
    const a = i * 0.62;
    shell.add(sph(0.045, cream, Math.cos(a) * 0.33, Math.sin(a) * 0.27 + 0.05, 0.24));
  }
  const mkCrack = (col: string) => {
    const g = new THREE.Group();
    const pts: [number, number][] = [[0, 0.34], [0.09, 0.16], [-0.04, 0.02], [0.10, -0.14], [0.02, -0.30]];
    for (let i = 0; i < pts.length - 1; i++)
      g.add(tube([[pts[i][0], pts[i][1], 0.335], [pts[i + 1][0], pts[i + 1][1], 0.335]], 0.016, std(col, { roughness: 0.6 })));
    for (const [bx, by, dx, dy] of [[0.09, 0.16, 0.24, 0.24], [-0.04, 0.02, -0.26, 0.08], [0.10, -0.14, 0.28, -0.2]] as const)
      g.add(tube([[bx, by, 0.335], [dx, dy, 0.32]], 0.011, std(col, { roughness: 0.6 })));
    g.position.set(-0.05, 0.05, 0); shell.add(g); return g;
  };
  const crack1 = mkCrack("#3a2415");
  const crack2 = mkCrack("#180e06"); crack2.rotation.z = 0.55; crack2.position.x = 0.10;
  const crab = new THREE.Group(); crab.position.set(-1.28, 0.16, -0.30); root.add(crab);
  crab.add(ell(0.26, red, 0, 0.1, 0, 1.35, 0.55, 1));
  for (const sx of [-1, 1]) {
    crab.add(ell(0.13, orange, sx * 0.42, 0.16, 0.16, 1, 0.8, 1.25));
    for (let i = 0; i < 3; i++)
      crab.add(tube([[sx * 0.3, 0.05, -i * 0.12], [sx * 0.55, -0.08, 0.05 - i * 0.14], [sx * 0.68, -0.16, 0.12 - i * 0.16]], 0.026, red));
    crab.add(sph(0.035, std("#101418"), sx * 0.09, 0.28, 0.2));
  }
  const burst = new THREE.Group(); burst.position.set(0.78, 0.72, -0.18); root.add(burst);
  for (let i = 0; i < 22; i++) {
    const a = R() * Math.PI * 2, rr = 0.08 + R() * 0.3;
    const b = sph(0.035 + R() * 0.075, bubbleMat, Math.cos(a) * rr, Math.sin(a) * rr * 0.85, (R() - 0.5) * 0.2);
    b.castShadow = false; burst.add(b);
  }
  const ring = mesh(new THREE.TorusGeometry(0.42, 0.035, 12, 44),
    new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.75 }),
    0.78, 0.72, -0.14);
  ring.castShadow = false; root.add(ring);
  const spring = new THREE.Group(); spring.position.set(-1.02, 1.62, -0.9); spring.scale.setScalar(0.85); root.add(spring);
  const saddle = mesh(new THREE.TorusGeometry(0.34, 0.10, 14, 36), std("#f2c84a", { roughness: 0.3, metalness: 0.35 }));
  saddle.scale.set(1.25, 0.72, 1); saddle.rotation.x = 0.7; spring.add(saddle);
  const saddle2 = mesh(new THREE.TorusGeometry(0.24, 0.07, 12, 30), orange);
  saddle2.scale.set(1.25, 0.72, 1); saddle2.rotation.x = 0.7; saddle2.position.y = 0.1; spring.add(saddle2);
  const glass = new THREE.Group(); glass.position.set(1.55, 1.25, -1.15); glass.rotation.y = -0.35; root.add(glass);
  const pane = mesh(new THREE.BoxGeometry(1.05, 1.5, 0.035),
    new THREE.MeshStandardMaterial({ color: "#cfeef8", transparent: true, opacity: 0.32, roughness: 0.08 }), 0, 0, 0);
  pane.castShadow = false; glass.add(pane);
  glass.add(box(1.13, 0.07, 0.07, std("#274b5a"), 0, 0.78, 0));
  glass.add(box(1.13, 0.07, 0.07, std("#274b5a"), 0, -0.78, 0));
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9;
    glass.add(tube([[0, 0, 0.03], [Math.cos(a) * 0.42, Math.sin(a) * 0.55, 0.03]], 0.012, std("#ffffff", { roughness: 0.4 })));
  }
  const boards: Record<string, THREE.Group> = {};
  const mkBoard = (key: string, text: string, sub: string, x: number, y: number, accent = "#0a7a9a") => {
    const b = board(text, 1.32, 0.64, "#ffffff", "#0a2a3a", sub, accent);
    b.position.set(x*0.72, y+0.22, -1.95); boards[key] = b; root.add(b);
  };
  mkBoard("speed", "23 m/s", "CLUB SPEED", -1.25, 2.35, "#e86a1e");
  mkBoard("gforce", "8,000 g", "ACCELERATION", 1.25, 2.35, "#c42a1e");
  mkBoard("spring", "SADDLE SPRING", "STORES ENERGY", 1.3, 2.3, "#d8a01e");
  mkBoard("impact", "1,501 N", "FIRST HIT: CLUB", -1.25, 2.35, "#e86a1e");
  mkBoard("cav", "CAVITATION", "BUBBLES FORM", 1.25, 2.35);
  mkBoard("micro", "390-480 us", "LATER: SECOND HIT", -1.2, 2.35);
  mkBoard("bubble", "504 N", "BUBBLE COLLAPSE", 1.25, 2.35, "#c42a1e");
  mkBoard("twice", "ONE PUNCH\nTWICE!", "", 0, 2.95, "#e86a1e");
  const stars = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial());
  stars.visible = false; root.add(stars);
  const moon = sph(0.1, std("#ffffff"), 0, -10, 0); moon.visible = false; root.add(moon);
  return {
    shrimp, clubR, clubL, head, eyeL, eyeR, antennae, shell, crack1, crack2,
    burst, ring, bubbles, boards, fish: fishList, kelp, spring, glass, crab,
    stars, moon, lampGlows: [],
  };
}
