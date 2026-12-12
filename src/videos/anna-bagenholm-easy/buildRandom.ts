// anna-bagenholm — lembah salju Narvik 3D volumetrik + redress RS Tromso,
// dari ref-photos: sungai gelap di antara tepi salju, ski sempit hitam-kuning
// + sepatu hitam, mesin bypass konsol biru selang merah kepala pompa perak,
// monitor ECG layar gelap garis hijau, pinus bersalju + gunung, RS bata-putih
// papan EMERGENCY merah. Termometer 13,7 = taunt object. Tanpa gore/wajah jenazah.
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
  sub = "", accent = "#c42a1e"): THREE.Mesh {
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
  grp.add(box(w + 0.12, h + 0.12, 0.08, std("#274b5a", { roughness: 0.7 }), 0, 0, -0.05));
  const p = textPlane(text, w, h, bg, fg, sub, accent); p.position.z = 0.01; grp.add(p);
  for (const sx of [-1, 1]) grp.add(cyl(0.035, 0.045, 1.0, std("#274b5a"), sx * w * 0.38, -h / 2 - 0.45, -0.05, 10));
  return grp;
}
function pine(x: number, z: number, s: number, R: () => number): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  g.add(cyl(0.07, 0.11, 0.9, std("#4a3421", { roughness: 0.9 }), 0, 0.45, 0, 10));
  const greens = ["#1e5a3a", "#276e46", "#1a4e34"];
  for (let i = 0; i < 4; i++) {
    const r = 0.85 - i * 0.17, y = 0.95 + i * 0.52;
    g.add(cone(r, 1.05, std(greens[i % 3], { roughness: 0.85 }), 0, y, 0, 14));
    const cap = cone(r * 0.82, 0.5, std("#dfe9f2", { roughness: 0.95 }), 0, y + 0.34, 0, 14);
    cap.scale.y = 0.55; g.add(cap);
  }
  g.rotation.y = R() * 3;
  return g;
}

export type AnnaSet = {
  legs: THREE.Group; legL: THREE.Group; legR: THREE.Group;
  thermo: THREE.Group; thermoFill: THREE.Mesh;
  bed: THREE.Group; blanket: THREE.Mesh; ecg: THREE.Group;
  ecgFlat: THREE.Group; ecgBeat: THREE.Group; bypass: THREE.Group;
  pumps: THREE.Mesh[]; axe: THREE.Group; heli: THREE.Group; rotor: THREE.Group;
  boards: Record<string, THREE.Group>; snow: THREE.Mesh[];
  snowBase: [number, number, number][]; bubbles: THREE.Mesh[];
  crackIce: THREE.Group; ice: THREE.Group; tubes: THREE.Group; stars: THREE.Points; moon: THREE.Mesh; lampGlows: THREE.Mesh[];
};
export type JungleSet = AnnaSet;

export function buildJungle(root: THREE.Object3D): AnnaSet {
  const R = rng(1462026);
  const ground = mesh(new THREE.CircleGeometry(34, 48), std("#a9bccd", { roughness: 0.95 }), 0, 0, -7);
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false; root.add(ground);
  const patch = mesh(new THREE.CircleGeometry(5.2, 40), std("#b7c9da", { roughness: 0.95 }), 0, 0.012, -0.7);
  patch.rotation.x = -Math.PI / 2; patch.castShadow = false; root.add(patch);
  for (let i = 0; i < 7; i++) {
    const x = -13 + i * 4.3 + R() * 1.5, h = 5.5 + R() * 4, mz = -15 - R() * 4;
    root.add(cone(3.4 + R() * 1.6, h, std(i % 2 ? "#5a7089" : "#4a6078", { roughness: 0.95 }), x, h / 2 - 0.3, mz, 7));
    root.add(cone(1.15, h * 0.34, std("#e6eef6", { roughness: 0.95 }), x, h - h * 0.17 - 0.3, mz, 7));
  }
  for (let i = 0; i < 64; i++) {
    const x = -9 + R() * 18, z = -7.5 + R() * 7.5;
    if (Math.abs(x) < 3.6) continue;
    if (x > 2.2 && x < 6.4 && z < -3.2 && z > -7) continue;
    root.add(pine(x, z, 0.65 + R() * 0.8, R));
  }
  for (let i = 0; i < 22; i++) root.add(pine(-7 + i * 0.68 + R() * 0.3, -8.2 - R() * 1.2, 0.85 + R() * 0.5, R));
  for (let i = 0; i < 70; i++) {
    const x = -7 + R() * 14, z = -5.5 + R() * 7;
    if (Math.abs(x) < 1.9 && z > -2.2 && z < 1.6) continue;
    root.add(ell(0.14 + R() * 0.3, std(i % 3 ? "#c3d2e0" : "#8a9aae", { roughness: 0.95 }), x, 0.06, z, 1.4, 0.55, 1));
  }
  for (const [cx, cz, s] of [[-4.3, -4.6, 1], [-5.9, -3.2, 0.8]] as const) {
    const cab = new THREE.Group(); cab.position.set(cx, 0, cz); cab.scale.setScalar(s); cab.rotation.y = 0.35;
    cab.add(box(1.7, 1.15, 1.3, std("#7a4a2c", { roughness: 0.85 }), 0, 0.58, 0));
    const roof = cone(1.45, 0.8, std("#e6eef6", { roughness: 0.9 }), 0, 1.55, 0, 4);
    roof.rotation.y = Math.PI / 4; roof.scale.set(1.15, 1, 0.9); cab.add(roof);
    for (const wx of [-0.45, 0.45]) {
      const win = box(0.34, 0.4, 0.04, new THREE.MeshStandardMaterial({ color: "#ffd98a", emissive: "#ffaa33", emissiveIntensity: 0.9 }), wx, 0.65, 0.67);
      win.castShadow = false; cab.add(win);
    }
    cab.add(box(0.4, 0.8, 0.05, std("#4a2c18"), 0, 0.4, 0.67));
    root.add(cab);
  }
  const hosp = new THREE.Group(); hosp.position.set(4.35, 0, -5.6); hosp.rotation.y = -0.22; root.add(hosp);
  hosp.add(box(3.4, 3.1, 1.6, std("#7a4638", { roughness: 0.85 }), -0.7, 1.55, 0));
  hosp.add(box(2.2, 3.9, 1.7, std("#d8dee4", { roughness: 0.7 }), 1.15, 1.95, 0));
  hosp.add(box(4.6, 0.28, 2.0, std("#eef2f6", { roughness: 0.9 }), 0.1, 3.95, 0));
  for (let r2 = 0; r2 < 3; r2++) for (let c = 0; c < 4; c++) {
    const win = box(0.42, 0.5, 0.05, new THREE.MeshStandardMaterial({ color: "#bfe0f2", emissive: "#7ab8d8", emissiveIntensity: 0.35 }), -1.9 + c * 0.78, 1.15 + r2 * 0.85, 0.83);
    win.castShadow = false; hosp.add(win);
  }
  for (let r2 = 0; r2 < 4; r2++) for (let c = 0; c < 2; c++) {
    const win = box(0.55, 0.55, 0.05, new THREE.MeshStandardMaterial({ color: "#cfe8f6", emissive: "#8ac4e0", emissiveIntensity: 0.4 }), 0.75 + c * 0.85, 1.0 + r2 * 0.85, 0.88);
    win.castShadow = false; hosp.add(win);
  }
  const emg = textPlane("EMERGENCY", 2.3, 0.42, "#ffffff", "#c42a1e", "", "#c42a1e");
  emg.position.set(-0.4, 0.62, 0.95); hosp.add(emg);
  hosp.add(box(2.5, 0.12, 0.7, std("#d8dee4"), -0.4, 0.92, 1.05));
  const cross = new THREE.Group(); cross.position.set(1.15, 4.35, 0.4);
  cross.add(box(0.22, 0.72, 0.12, std("#c42a1e", { roughness: 0.4 })));
  cross.add(box(0.72, 0.22, 0.12, std("#c42a1e", { roughness: 0.4 })));
  hosp.add(cross);
  const ice = new THREE.Group(); ice.position.set(0, 0, -1.05); root.add(ice);
  ice.add(box(6.4, 0.16, 2.1, std("#9fc8de", { roughness: 0.25, metalness: 0.08 }), 0, 0.08, 0));
  ice.add(ell(0.62, std("#16324a", { roughness: 0.15 }), 0, 0.17, 0.1, 1.25, 0.16, 0.95));
  for (let i = 0; i < 26; i++) {
    const x = -3 + R() * 6, z = -0.9 + R() * 1.8;
    if (Math.abs(x) < 0.85 && Math.abs(z - 0.1) < 0.6) continue;
    ice.add(ell(0.1 + R() * 0.22, std("#cfe4f0", { roughness: 0.6 }), x, 0.18, z, 1.4, 0.35, 1));
  }
  const crackIce = new THREE.Group(); ice.add(crackIce);
  const crackMat = std("#ffffff", { roughness: 0.5 });
  for (let i = 0; i < 9; i++) {
    const a = i * 0.72 + 0.3;
    crackIce.add(tube([[Math.cos(a) * 0.55, 0.185, 0.1 + Math.sin(a) * 0.42],
      [Math.cos(a) * 1.25, 0.185, 0.1 + Math.sin(a) * 0.85],
      [Math.cos(a + 0.25) * 1.95, 0.185, 0.1 + Math.sin(a + 0.25) * 1.05]], 0.018, crackMat));
  }
  for (const off of [-0.14, 0.14])
    root.add(tube([[-5.5, 0.03, 0.6 + off], [-3.4, 0.03, -0.2 + off], [-1.6, 0.03, -0.75 + off], [-0.55, 0.05, -0.95 + off]], 0.022, std("#8fb2c9", { roughness: 0.7 })));
  const legs = new THREE.Group(); legs.position.set(0, 0.16, -0.95); root.add(legs);
  const mkLeg = (sx: number) => {
    const g = new THREE.Group(); g.position.set(sx * 0.17, 0, 0); g.rotation.z = sx * 0.13;
    g.add(cyl(0.105, 0.13, 0.95, std("#8a2432", { roughness: 0.75 }), 0, 0.48, 0, 16));
    g.add(cyl(0.115, 0.115, 0.1, std("#f2f4f6", { roughness: 0.8 }), 0, 0.9, 0, 16));
    const boot = new THREE.Group(); boot.position.set(0, 1.02, 0.02); boot.rotation.x = -0.18; boot.rotation.y = sx * 0.35;
    boot.add(box(0.17, 0.34, 0.24, std("#14181e", { roughness: 0.45 }), 0, 0.1, 0));
    boot.add(box(0.18, 0.1, 0.42, std("#14181e", { roughness: 0.45 }), 0, -0.06, 0.1));
    boot.add(box(0.185, 0.05, 0.1, std("#f2d81e", { roughness: 0.4 }), 0, 0.2, 0.1));
    boot.add(box(0.185, 0.05, 0.08, std("#f2d81e", { roughness: 0.4 }), 0, 0.02, 0.16));
    g.add(boot);
    const ski = new THREE.Group(); ski.position.set(0, 1.16, 0.06); ski.rotation.x = 0.10; ski.rotation.y = sx * 0.35;
    ski.add(box(0.11, 0.035, 1.75, std("#181c22", { roughness: 0.35 }), 0, 0, 0.15));
    ski.add(box(0.115, 0.02, 1.75, std("#f2d81e", { roughness: 0.4 }), 0, -0.028, 0.15));
    const tip = box(0.11, 0.035, 0.34, std("#181c22", { roughness: 0.35 }), 0, 0.09, 1.12);
    tip.rotation.x = -0.55; ski.add(tip);
    g.add(ski);
    legs.add(g); return g;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  for (const sx of [-1, 1]) {
    root.add(tube([[sx * 0.75, 0.16, -0.55], [sx * 0.88, 0.75, -0.62], [sx * 0.95, 1.18, -0.66]], 0.018, std("#22262e", { roughness: 0.4 })));
    root.add(sph(0.045, std("#c42a1e"), sx * 0.95, 1.2, -0.66));
  }
  const bubbles: THREE.Mesh[] = [];
  const bubMat = new THREE.MeshStandardMaterial({ color: "#dff2ff", transparent: true, opacity: 0.55, roughness: 0.1 });
  for (let i = 0; i < 18; i++) {
    const b = sph(0.035 + R() * 0.05, bubMat, -0.5 + R(), 0.25 + R() * 0.5, -0.95 + (R() - 0.5) * 0.5);
    b.castShadow = false; bubbles.push(b); root.add(b);
  }
  const thermo = new THREE.Group(); thermo.position.set(-0.98, 0, -1.55); thermo.scale.setScalar(0.88); thermo.rotation.z = 0.06; root.add(thermo);
  thermo.add(box(0.52, 2.35, 0.1, std("#f4f6f8", { roughness: 0.5 }), 0, 1.35, -0.06));
  thermo.add(box(0.58, 0.16, 0.14, std("#c42a1e", { roughness: 0.45 }), 0, 2.56, -0.05));
  const glassTube = cyl(0.085, 0.085, 1.85, new THREE.MeshStandardMaterial({ color: "#cfe8f4", transparent: true, opacity: 0.4, roughness: 0.1 }), 0, 1.5, 0.03, 18);
  glassTube.castShadow = false; thermo.add(glassTube);
  const thermoFill = cyl(0.055, 0.055, 1, std("#d83a1e", { roughness: 0.35 }), 0, 1, 0.03, 14);
  thermo.add(thermoFill);
  thermo.add(sph(0.17, std("#d83a1e", { roughness: 0.35 }), 0, 0.5, 0.03));
  for (let i = 0; i < 8; i++)
    thermo.add(box(i % 2 ? 0.12 : 0.18, 0.028, 0.03, std("#274b5a"), 0.17, 0.75 + i * 0.22, 0.02));
  const thermoLabel = textPlane("13.7°C", 0.78, 0.4, "#ffffff", "#c42a1e", "", "#c42a1e");
  thermoLabel.position.set(0, 2.92, 0); thermo.add(thermoLabel);
  thermo.add(cyl(0.05, 0.07, 0.5, std("#274b5a"), -0.18, 0.25, -0.05, 10));
  thermo.add(cyl(0.05, 0.07, 0.5, std("#274b5a"), 0.18, 0.25, -0.05, 10));
  const bed = new THREE.Group(); bed.position.set(0.1, 0, -1.35); bed.scale.setScalar(1.12); bed.rotation.y = 0.12; root.add(bed);
  bed.add(box(2.15, 0.16, 0.95, std("#d8dee4", { roughness: 0.5 }), 0, 0.62, 0));
  bed.add(box(2.0, 0.2, 0.85, std("#f4f6f8", { roughness: 0.85 }), 0, 0.78, 0));
  const blanket = ell(0.62, std("#1e8a9a", { roughness: 0.85 }), 0.12, 0.86, 0, 1.55, 0.42, 0.72);
  bed.add(blanket);
  bed.add(ell(0.3, std("#ffffff", { roughness: 0.9 }), -0.82, 0.92, 0, 1.1, 0.42, 1.15));
  for (const [lx, lz] of [[-0.95, -0.38], [0.95, -0.38], [-0.95, 0.38], [0.95, 0.38]] as const) {
    bed.add(cyl(0.035, 0.035, 0.62, std("#8a949e", { metalness: 0.6, roughness: 0.35 }), lx, 0.31, lz, 10));
    bed.add(sph(0.07, std("#3a424c", { roughness: 0.5 }), lx, 0.07, lz));
  }
  bed.add(box(0.08, 0.85, 0.95, std("#b9c4ce", { metalness: 0.4, roughness: 0.4 }), -1.12, 0.85, 0));
  bed.add(box(0.08, 0.65, 0.95, std("#b9c4ce", { metalness: 0.4, roughness: 0.4 }), 1.12, 0.75, 0));
  for (const rz of [-0.5, 0.5]) bed.add(tube([[-0.8, 1.02, rz], [0, 1.06, rz], [0.85, 1.02, rz]], 0.022, std("#aeb9c4", { metalness: 0.6, roughness: 0.3 })));
  const ecg = new THREE.Group(); ecg.position.set(1.18, 0, -1.85); ecg.scale.setScalar(1.08); ecg.rotation.y = -0.3; root.add(ecg);
  ecg.add(cyl(0.045, 0.06, 1.15, std("#8a949e", { metalness: 0.6, roughness: 0.35 }), 0, 0.58, 0, 12));
  ecg.add(cyl(0.34, 0.4, 0.09, std("#5a646e"), 0, 0.05, 0, 18));
  ecg.add(box(1.05, 0.82, 0.14, std("#d8dee4", { roughness: 0.45 }), 0, 1.62, 0));
  const screen = box(0.92, 0.68, 0.03, std("#0c1a14", { roughness: 0.25 }), 0, 1.62, 0.08);
  screen.castShadow = false; ecg.add(screen);
  const ecgMat = new THREE.MeshBasicMaterial({ color: "#39ff7a" });
  const ecgFlat = new THREE.Group(); ecgFlat.position.set(0, 1.72, 0.11); ecg.add(ecgFlat);
  const flatLine = mesh(new THREE.BoxGeometry(0.84, 0.028, 0.012), ecgMat, 0, 0, 0);
  flatLine.castShadow = false; ecgFlat.add(flatLine);
  const ecgBeat = new THREE.Group(); ecgBeat.position.set(0, 1.72, 0.11); ecg.add(ecgBeat);
  const beatPts: [number, number][] = [[-0.42, 0], [-0.28, 0], [-0.22, 0.07], [-0.16, -0.05], [-0.1, 0.24], [-0.04, -0.09], [0.02, 0], [0.14, 0], [0.2, 0.07], [0.26, -0.05], [0.32, 0.24], [0.38, -0.09], [0.42, 0]];
  for (let i = 0; i < beatPts.length - 1; i++) {
    const seg = tube([[beatPts[i][0], beatPts[i][1], 0], [beatPts[i + 1][0], beatPts[i + 1][1], 0]], 0.016, ecgMat);
    seg.castShadow = false; ecgBeat.add(seg);
  }
  for (const [ny, col] of [[1.42, "#f2d84a"], [1.28, "#4ab8e8"]] as const) {
    const row = box(0.6, 0.035, 0.012, new THREE.MeshBasicMaterial({ color: col }), -0.08, ny, 0.105);
    row.castShadow = false; ecg.add(row);
  }
  const bypass = new THREE.Group(); bypass.position.set(-1.5, 0, -1.7); bypass.rotation.y = 0.38; root.add(bypass);
  bypass.add(box(1.15, 0.95, 0.8, std("#d8dee4", { roughness: 0.45 }), 0, 0.55, 0));
  const console1 = box(1.05, 0.14, 0.7, std("#1e5ac4", { roughness: 0.4 }), 0, 1.12, 0.05);
  console1.rotation.x = -0.35; bypass.add(console1);
  for (let i = 0; i < 3; i++) {
    const scr = box(0.26, 0.03, 0.3, new THREE.MeshStandardMaterial({ color: "#0c2a3a", emissive: "#2a9ad8", emissiveIntensity: 0.7 }), -0.34 + i * 0.34, 1.2, 0.08);
    scr.rotation.x = -0.35; scr.castShadow = false; bypass.add(scr);
    bypass.add(cyl(0.05, 0.05, 0.05, std(i === 1 ? "#c42a1e" : "#f4f6f8", { roughness: 0.35 }), -0.34 + i * 0.34, 1.1, 0.3, 14));
  }
  const pumps: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const pump = cyl(0.21 - i * 0.035, 0.21 - i * 0.035, 0.16, std("#c9d2da", { metalness: 0.75, roughness: 0.25 }), -0.36 + i * 0.38, 1.52, -0.12, 24);
    bypass.add(pump); pumps.push(pump);
    bypass.add(cyl(0.05, 0.05, 0.3, std("#8a949e", { metalness: 0.6, roughness: 0.3 }), -0.36 + i * 0.38, 1.3, -0.12, 10));
  }
  bypass.add(cyl(0.16, 0.19, 0.55, new THREE.MeshStandardMaterial({ color: "#f2d88a", transparent: true, opacity: 0.75, roughness: 0.3 }), 0.62, 1.35, -0.15, 18));
  for (const [lx, lz] of [[-0.48, -0.3], [0.48, -0.3], [-0.48, 0.3], [0.48, 0.3]] as const)
    bypass.add(sph(0.08, std("#3a424c"), lx, 0.08, lz));
  const tubes = new THREE.Group(); root.add(tubes);
  tubes.add(tube([[-1.3, 1.55, -1.7], [-1.0, 1.85, -1.6], [-0.35, 1.25, -1.5], [0.05, 1.0, -1.5]], 0.04, std("#c42a1e", { roughness: 0.4 })));
  tubes.add(tube([[-1.45, 1.4, -1.55], [-1.15, 1.05, -1.35], [-0.5, 0.9, -1.35], [0.0, 0.92, -1.42]], 0.04, std("#1e5ac4", { roughness: 0.4 })));
  const axe = new THREE.Group(); axe.position.set(0.78, 0.25, -0.5); axe.scale.setScalar(1.3); root.add(axe);
  axe.add(cyl(0.03, 0.04, 1.05, std("#a86a34", { roughness: 0.7 }), 0, 0.5, 0, 12));
  const axeHead = box(0.34, 0.2, 0.06, std("#9aa6b2", { metalness: 0.7, roughness: 0.3 }), 0.14, 0.98, 0);
  axeHead.rotation.z = -0.25; axe.add(axeHead);
  axe.add(box(0.1, 0.24, 0.07, std("#5a646e", { metalness: 0.6, roughness: 0.35 }), -0.06, 1.0, 0));
  const heli = new THREE.Group(); heli.position.set(-3.6, 3.1, -4.6); heli.rotation.y = 0.5; root.add(heli);
  heli.add(ell(0.55, std("#d83a1e", { roughness: 0.35 }), 0, 0, 0, 1.7, 0.95, 0.95));
  heli.add(ell(0.42, std("#f4f6f8", { roughness: 0.4 }), 0.25, -0.18, 0, 1.6, 0.7, 0.9));
  heli.add(ell(0.34, std("#16324a", { roughness: 0.15 }), 0.72, 0.14, 0, 1, 0.85, 0.95));
  const tail = cyl(0.07, 0.13, 1.7, std("#d83a1e", { roughness: 0.4 }), -1.55, 0.16, 0, 12);
  tail.rotation.z = Math.PI / 2 - 0.1; heli.add(tail);
  heli.add(box(0.08, 0.55, 0.3, std("#f4f6f8"), -2.35, 0.35, 0));
  const rotor = new THREE.Group(); rotor.position.set(0, 0.62, 0); heli.add(rotor);
  rotor.add(cyl(0.06, 0.06, 0.22, std("#3a424c"), 0, -0.08, 0, 10));
  for (let i = 0; i < 3; i++) {
    const blade = box(2.9, 0.035, 0.17, std("#22262e", { roughness: 0.4 }), 0, 0.05, 0);
    blade.rotation.y = i * Math.PI / 3; rotor.add(blade);
  }
  for (const sz of [-0.42, 0.42]) {
    heli.add(tube([[-0.7, -0.78, sz], [0, -0.84, sz], [0.85, -0.78, sz]], 0.035, std("#3a424c", { metalness: 0.5, roughness: 0.4 })));
    heli.add(cyl(0.03, 0.03, 0.4, std("#3a424c"), -0.4, -0.6, sz, 8));
    heli.add(cyl(0.03, 0.03, 0.4, std("#3a424c"), 0.5, -0.6, sz, 8));
  }
  heli.add(box(0.5, 0.16, 0.05, std("#ffffff"), -0.15, 0.12, 0.53));
  heli.add(box(0.16, 0.5, 0.05, std("#ffffff"), -0.15, 0.12, 0.53));
  const snow: THREE.Mesh[] = []; const snowBase: [number, number, number][] = [];
  const snowMat = std("#ffffff", { roughness: 0.9 });
  for (let i = 0; i < 90; i++) {
    const bx = -6 + R() * 12, by = R() * 5, bz = -5 + R() * 7;
    const flake = sph(0.025 + R() * 0.03, snowMat, bx, by, bz);
    flake.castShadow = false; snow.push(flake); snowBase.push([bx, by, bz]); root.add(flake);
  }
  const boards: Record<string, THREE.Group> = {};
  const mkBoard = (key: string, text: string, sub: string, x: number, y: number, accent = "#c42a1e") => {
    const b = board(text, 1.28, 0.62, "#ffffff", "#0a2a3a", sub, accent);
    b.position.set(x * 0.42, y + 0.22, -2.3); boards[key] = b; root.add(b);
  };
  mkBoard("narvik", "NARVIK 1999", "NORWAY", 1.3, 2.4, "#1e5ac4");
  mkBoard("brain", "BRAIN SLOWS", "NEEDS LESS OXYGEN", 1.3, 2.4, "#1e7a8a");
  mkBoard("air", "AIR POCKET", "UNDER THE ICE", 1.3, 2.4, "#1e5ac4");
  mkBoard("min40", "40 MINUTES", "HEART STOPPED", 1.3, 2.4);
  mkBoard("min80", "80 MINUTES", "IN FREEZING WATER", 1.3, 2.4, "#1e5ac4");
  mkBoard("cpr", "CPR NONSTOP", "TO THE HOSPITAL", 1.3, 2.4, "#1e7a3a");
  mkBoard("coldest", "ONE OF THE\nCOLDEST EVER", "SURVIVED", 1.3, 2.4);
  mkBoard("warm", "BLOOD WARMED", "OUTSIDE HER BODY", 1.3, 2.4, "#d86a1e");
  mkBoard("beat", "IT BEAT\nAGAIN!", "", 0, 2.95, "#1e7a3a");
  mkBoard("recovered", "RECOVERED", "NO BRAIN DAMAGE", 1.3, 2.4, "#1e7a3a");
  mkBoard("back", "CAME BACK\nTO LIFE!", "", 0, 2.95, "#1e7a3a");
  const stars = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial());
  stars.visible = false; root.add(stars);
  const moon = sph(0.1, std("#ffffff"), 0, -10, 0); moon.visible = false; root.add(moon);
  return {
    legs, legL, legR, thermo, thermoFill, bed, blanket, ecg, ecgFlat, ecgBeat,
    bypass, pumps, axe, heli, rotor, boards, snow, snowBase, bubbles, crackIce,
    ice, tubes, stars, moon, lampGlows: [],
  };
}
