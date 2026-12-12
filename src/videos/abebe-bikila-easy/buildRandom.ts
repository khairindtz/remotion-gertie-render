// abebe-bikila — Roma 1960 malam obor 3D volumetrik: jalan sanpietrini basalt,
// Arch of Constantine (3 lengkung+kolom+attic), Colosseum elips berarkade,
// Obelisk of Axum (stele jendela palsu, puncak membulat), palazzi ocher,
// pinus payung+cypress, obor prajurit menyala, sepatu raksasa, medali emas.
// Ref: cartoon-shorts-10/abebe-bikila/ref-photos/REFERENCES.md
import * as THREE from "three";
const std = (color: string, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.0, ...o });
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
export function textPlane(text: string, w: number, h: number, bg = "#ffffff", fg = "#1a2a1a",
  sub = "", accent = "#2a7a3a"): THREE.Mesh {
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
function board(text: string, w: number, h: number, bg: string, fg: string, sub = "", accent = "#2a7a3a"): THREE.Group {
  const grp = new THREE.Group();
  grp.add(box(w + 0.12, h + 0.12, 0.08, std("#5a3d24", { roughness: 0.9 }), 0, 0, -0.05));
  const p = textPlane(text, w, h, bg, fg, sub, accent); p.position.z = 0.01; grp.add(p);
  for (const sx of [-1, 1]) grp.add(cyl(0.035, 0.045, 1.0, std("#4a3421"), sx * w * 0.38, -h / 2 - 0.45, -0.05, 10));
  return grp;
}
export type RomeSet = {
  flames: THREE.Group[]; boards: Record<string, THREE.Group>;
  shoes: THREE.Group; medal: THREE.Group; tape: THREE.Group;
  embers: THREE.Mesh[]; stars: THREE.Points; moon: THREE.Mesh;
  obeliskGlow: THREE.Mesh; banners: THREE.Group[];
};
export type JungleSet = RomeSet;
export type ShipSet = RomeSet;
const TRAV = "#d8c49a", TRAV_D = "#b89a6e", OCHRE = "#c98a4a";
function archOfConstantine(): THREE.Group {
  const g = new THREE.Group();
  const mat = std(TRAV, { roughness: 0.9 }), dark = std("#6a5638", { roughness: 0.95 });
  for (const [x, w] of [[-2.55, 1.1], [-1.05, 0.9], [1.05, 0.9], [2.55, 1.1]] as [number, number][])
    g.add(box(w, 3.4, 1.1, mat, x, 1.7, 0));
  g.add(box(6.4, 1.15, 1.1, mat, 0, 3.95, 0));
  g.add(box(6.4, 0.95, 1.15, std(TRAV_D), 0, 5.0, 0));
  for (const [x, r] of [[-1.8, 0.42], [0, 0.62], [1.8, 0.42]] as [number, number][]) {
    g.add(mesh(new THREE.TorusGeometry(r, 0.13, 10, 24, Math.PI), std(TRAV_D), x, r === 0.62 ? 3.38 : 3.03, 0.56));
    const inner = box(r * 2, 3.3, 0.1, dark, x, 1.65, -0.45); inner.castShadow = false; g.add(inner);
  }
  for (const x of [-2.55, -1.05, 1.05, 2.55]) {
    g.add(box(0.42, 0.9, 0.42, mat, x, 0.45, 0.72));
    g.add(cyl(0.13, 0.15, 2.5, std("#d9b45a", { roughness: 0.55 }), x, 2.15, 0.72, 14));
    g.add(box(0.36, 0.18, 0.36, mat, x, 3.48, 0.72));
  }
  for (const x of [-1.8, 1.8]) {
    const tondo = cyl(0.34, 0.34, 0.08, std("#c8a878"), x, 4.05, 0.58, 24);
    tondo.rotation.x = Math.PI / 2; g.add(tondo);
  }
  for (let i = 0; i < 5; i++) g.add(box(0.5, 0.62, 0.06, std("#a8885e"), -2.2 + i * 1.1, 5.0, 0.6));
  return g;
}
function colosseum(): THREE.Group {
  const g = new THREE.Group();
  const dark = std("#5a4630", { roughness: 0.95 });
  g.add(mesh(new THREE.CylinderGeometry(4.6, 4.8, 4.6, 40, 1, true, Math.PI * 0.72, Math.PI * 0.95),
    new THREE.MeshStandardMaterial({ color: "#cbb088", roughness: 0.92, side: THREE.DoubleSide }), 0, 2.3, 0));
  for (let row = 0; row < 3; row++) {
    const y = 0.95 + row * 1.35;
    const band = mesh(new THREE.TorusGeometry(4.68, 0.09, 8, 40, Math.PI * 0.95), std(TRAV_D), 0, y + 0.62, 0);
    band.rotation.x = Math.PI / 2; band.rotation.z = Math.PI * 0.72; g.add(band);
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * 0.78 + (i / 12) * Math.PI * 0.83;
      const x = Math.cos(a) * 4.66, z = Math.sin(a) * 4.66;
      const hole = box(0.42, 0.95, 0.12, dark, x, y, z);
      hole.rotation.y = -a + Math.PI / 2; hole.castShadow = false; g.add(hole);
      const arc = mesh(new THREE.TorusGeometry(0.21, 0.06, 8, 16, Math.PI), std(TRAV_D), x, y + 0.48, z);
      arc.rotation.y = -a + Math.PI / 2; g.add(arc);
    }
  }
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * 0.82 + (i / 8) * Math.PI * 0.75;
    const win = box(0.34, 0.5, 0.12, dark, Math.cos(a) * 4.66, 4.25, Math.sin(a) * 4.66);
    win.rotation.y = -a + Math.PI / 2; g.add(win);
  }
  return g;
}
function obelisk(): THREE.Group {
  const g = new THREE.Group();
  const granite = std("#9a8a7a", { roughness: 0.8 }), dark = std("#4a3e32", { roughness: 0.9 });
  g.add(box(1.5, 0.35, 1.5, std(TRAV_D), 0, 0.18, 0));
  g.add(box(1.1, 0.5, 1.1, std(TRAV), 0, 0.6, 0));
  g.add(box(0.62, 6.4, 0.62, granite, 0, 4.05, 0));
  for (let r = 0; r < 9; r++) for (const cx of [-0.16, 0.16]) {
    const w = box(0.17, 0.3, 0.04, dark, cx, 1.45 + r * 0.62, 0.32);
    w.castShadow = false; g.add(w);
  }
  for (let r = 0; r < 9; r++) g.add(box(0.66, 0.05, 0.66, dark, 0, 1.18 + r * 0.62, 0));
  const cap = sph(0.34, granite, 0, 7.35, 0); cap.scale.set(1, 0.85, 1); g.add(cap);
  const disc = cyl(0.17, 0.17, 0.07, std("#d9b45a", { roughness: 0.4, metalness: 0.5 }), 0, 7.42, 0.3, 20);
  disc.rotation.x = Math.PI / 2; g.add(disc);
  return g;
}
function palazzo(w: number, h: number, color: string, R: () => number): THREE.Group {
  const g = new THREE.Group();
  g.add(box(w, h, 1.6, std(color, { roughness: 0.92 }), 0, h / 2, 0));
  g.add(box(w + 0.3, 0.22, 1.9, std("#8a4a32", { roughness: 0.9 }), 0, h + 0.1, 0));
  const cols = Math.max(2, Math.floor(w / 0.85)), rows = Math.max(2, Math.floor(h / 1.15));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = -w / 2 + (c + 0.5) * (w / cols), y = 0.85 + r * 1.15;
    const lit = R() < 0.55;
    const win = box(0.42, 0.72, 0.06, lit
      ? std("#ffd98a", { emissive: "#ff9a3a", emissiveIntensity: 0.85, roughness: 0.4 })
      : std("#2e3440", { roughness: 0.4 }), x, y, 0.83);
    win.castShadow = false; g.add(win);
    for (const sx of [-1, 1]) g.add(box(0.16, 0.72, 0.04, std("#3a5a3a"), x + sx * 0.31, y, 0.84));
    g.add(box(0.56, 0.07, 0.1, std(TRAV), x, y - 0.42, 0.84));
  }
  return g;
}
function cypress(x: number, z: number, s: number): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  g.add(cyl(0.07, 0.1, 0.8, std("#4a3421"), 0, 0.4, 0, 10));
  g.add(ell(0.42, std("#2a5a34", { roughness: 0.95 }), 0, 2.0, 0, 0.75, 3.4, 0.75));
  g.add(ell(0.3, std("#35704a", { roughness: 0.95 }), 0.12, 2.6, 0.1, 0.7, 2.6, 0.7));
  return g;
}
function umbrellaPine(x: number, z: number, s: number, R: () => number): THREE.Group {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s);
  const bark = std("#5a4630", { roughness: 0.95 });
  g.add(tube([[0, 0, 0], [0.15, 1.6, 0], [0.3, 2.8, 0]], 0.13, bark));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + R();
    g.add(tube([[0.3, 2.8, 0], [0.3 + Math.cos(a) * 0.8, 3.5, Math.sin(a) * 0.8]], 0.06, bark));
  }
  const greens = ["#2f6a3a", "#3a7d46", "#285c32"].map((c) => std(c, { roughness: 0.95 }));
  for (let i = 0; i < 8; i++) {
    const a = R() * Math.PI * 2, rr = R() * 1.15;
    g.add(ell(0.75 + R() * 0.4, greens[i % 3], 0.3 + Math.cos(a) * rr, 3.85 + R() * 0.35, Math.sin(a) * rr, 1.35, 0.42, 1.35));
  }
  return g;
}
function shoe(color: string): THREE.Group {
  const g = new THREE.Group();
  g.add(box(0.95, 0.11, 0.34, std("#f2e7cf", { roughness: 0.7 }), 0, 0.06, 0));
  g.add(ell(0.3, std(color, { roughness: 0.6 }), -0.08, 0.2, 0, 1.55, 0.62, 0.55));
  g.add(ell(0.2, std(color, { roughness: 0.6 }), -0.38, 0.3, 0, 0.8, 0.85, 0.62));
  for (let i = 0; i < 4; i++) {
    const lace = box(0.05, 0.03, 0.3, std("#ffffff"), -0.12 + i * 0.14, 0.36 - i * 0.015, 0);
    lace.rotation.z = 0.25; g.add(lace);
  }
  g.add(box(0.7, 0.09, 0.36, std("#ffffff", { roughness: 0.6 }), 0.02, 0.17, 0));
  return g;
}
export function buildJungle(root: THREE.Object3D): RomeSet {
  const R = rng(19600910);
  const ground = mesh(new THREE.CircleGeometry(30, 48), std("#4a4238", { roughness: 0.97 }), 0, -0.02, -7);
  ground.rotation.x = -Math.PI / 2; ground.castShadow = false; root.add(ground);
  const street = box(17, 0.06, 7.6, std("#3e3a40", { roughness: 0.75 }), 0, 0.0, -0.7);
  street.castShadow = false; root.add(street);
  const settGeo = new THREE.BoxGeometry(0.21, 0.07, 0.21);
  const setts = new THREE.InstancedMesh(settGeo, std("#514c54", { roughness: 0.5 }), 900);
  const m4 = new THREE.Matrix4(), qt = new THREE.Quaternion(), eu = new THREE.Euler(), sc = new THREE.Vector3(1, 1, 1);
  let si = 0;
  for (let ix = 0; ix < 45 && si < 900; ix++) for (let iz = 0; iz < 20 && si < 900; iz++) {
    eu.set(0, (R() - 0.5) * 0.14, 0); qt.setFromEuler(eu);
    m4.compose(new THREE.Vector3(-5.2 + ix * 0.24 + (iz % 2) * 0.12, 0.045 + R() * 0.012, -3.1 + iz * 0.24), qt, sc);
    setts.setMatrixAt(si++, m4);
  }
  setts.count = si; setts.receiveShadow = true; root.add(setts);
  for (const sz of [-3.35, 2.0]) root.add(box(17, 0.12, 0.8, std("#8a7a64", { roughness: 0.9 }), 0, 0.03, sz));
  const line = box(12, 0.015, 0.09, std("#f4f1e8", { roughness: 0.6 }), 0, 0.075, -1.75);
  line.castShadow = false; root.add(line);
  const arch = archOfConstantine(); arch.position.set(-3.1, 0, -9.5); arch.scale.setScalar(1.12); root.add(arch);
  const col = colosseum(); col.position.set(5.4, 0, -12.5); col.rotation.y = -0.5; root.add(col);
  const ob = obelisk(); ob.position.set(2.0, 0, -6.8); root.add(ob);
  const obeliskGlow = sph(0.55, new THREE.MeshBasicMaterial({ color: "#ffcf7a", transparent: true, opacity: 0.35 }), 2.0, 7.45, -6.4);
  obeliskGlow.castShadow = false; root.add(obeliskGlow);
  const palColors = [OCHRE, "#b86a42", "#d8a860", "#a85a3e", "#c47a4a"];
  const palPos: [number, number, number, number][] = [
    [-7.6, -7.5, 3.4, 5.2], [-5.4, -8.6, 2.8, 4.2], [6.9, -7.8, 3.2, 5.6], [8.9, -6.4, 2.6, 4.4],
    [-8.6, -4.6, 2.8, 4.6], [0.4, -11.5, 3.6, 4.8], [-1.6, -12, 3.0, 5.4],
  ];
  palPos.forEach(([x, z, w, h], i) => {
    const p = palazzo(w, h, palColors[i % palColors.length], R);
    p.position.set(x, 0, z); root.add(p);
  });
  for (const [x, z, s] of [[-4.9, -4.6, 1.05], [4.6, -4.4, 1.1], [-6.4, -3.2, 0.9], [6.2, -3.0, 0.95], [1.2, -8.8, 1.2]] as [number, number, number][])
    root.add(cypress(x, z, s));
  root.add(umbrellaPine(-5.9, -5.6, 1.05, R));
  root.add(umbrellaPine(5.6, -5.4, 1.1, R));
  root.add(umbrellaPine(-3.4, 2.6, 0.8, R));
  root.add(umbrellaPine(3.7, 2.7, 0.85, R));
  const greens = ["#2f6a3a", "#3a7d46", "#478f4e"].map((c) => std(c, { roughness: 0.95 }));
  for (let i = 0; i < 22; i++) {
    const x = -6 + R() * 12, z = i % 2 ? 2.3 + R() * 0.7 : -3.9 - R() * 0.8;
    if (Math.abs(x) < 1.8 && z > 0) continue;
    root.add(ell(0.34 + R() * 0.3, greens[i % 3], x, 0.3, z, 1.3, 0.75, 1.1));
  }
  for (let i = 0; i < 26; i++) {
    const x = -5.5 + R() * 11, z = 2.15 + R() * 0.8;
    if (Math.abs(x) < 1.6) continue;
    root.add(sph(0.045, std(["#ff8ab0", "#ffd23e", "#ffffff", "#ff7a4d"][i % 4], { roughness: 0.5 }), x, 0.24, z));
  }
  for (let i = 0; i < 9; i++) {
    const x = -4 + i;
    root.add(cyl(0.035, 0.045, 0.95, std("#8a8f96", { metalness: 0.6, roughness: 0.4 }), x, 0.48, -2.55, 10));
    root.add(sph(0.06, std("#d9b45a", { metalness: 0.5, roughness: 0.4 }), x, 0.98, -2.55));
    if (i < 8) root.add(tube([[x, 0.92, -2.55], [x + 0.5, 0.76, -2.55], [x + 1, 0.92, -2.55]], 0.028,
      std(i % 2 ? "#c42a2a" : "#f4f1e8", { roughness: 0.7 })));
  }
  for (const x of [-3.6, 3.6]) {
    root.add(cyl(0.05, 0.07, 3.1, std("#2a2e33", { metalness: 0.6, roughness: 0.45 }), x, 1.55, -3.1, 12));
    root.add(sph(0.17, std("#ffe2a8", { emissive: "#ffb52a", emissiveIntensity: 1.6, roughness: 0.3 }), x, 3.25, -3.1));
    root.add(cone(0.26, 0.22, std("#2a2e33"), x, 3.5, -3.1, 12));
  }
  const flames: THREE.Group[] = [];
  for (let i = 0; i < 7; i++) {
    const x = -3.3 + i * 1.1;
    const torch = new THREE.Group(); torch.position.set(x, 0, -2.25); root.add(torch);
    const stick = cyl(0.03, 0.04, 1.15, std("#5a3d24", { roughness: 0.9 }), 0.16, 1.35, 0.1, 10);
    stick.rotation.z = -0.18; torch.add(stick);
    torch.add(cyl(0.07, 0.05, 0.16, std("#3a2c1c"), 0.26, 1.95, 0.1, 10));
    const flame = new THREE.Group(); flame.position.set(0.26, 2.32, 0.1); torch.add(flame);
    const outer = cone(0.13, 0.42, new THREE.MeshBasicMaterial({ color: "#f25c05" }), 0, 0.12, 0, 14);
    outer.castShadow = false; flame.add(outer);
    const inner = cone(0.07, 0.3, new THREE.MeshBasicMaterial({ color: "#ffcf3e" }), 0, 0.1, 0.01, 12);
    inner.castShadow = false; flame.add(inner);
    const glow = sph(0.22, new THREE.MeshBasicMaterial({ color: "#ffab4a", transparent: true, opacity: 0.12 }), 0, 0.12, 0);
    glow.castShadow = false; flame.add(glow);
    flames.push(flame);
  }
  const banners: THREE.Group[] = [];
  for (const x of [-2.2, 2.2]) {
    const b = new THREE.Group(); b.position.set(x, 0, -3.6); root.add(b);
    b.add(cyl(0.035, 0.045, 3.4, std("#6a5638"), 0, 1.7, 0, 10));
    ["#2a9a3a", "#ffd23e", "#c42a2a"].forEach((c, i) =>
      b.add(box(0.85, 0.24, 0.03, std(c, { roughness: 0.8 }), 0.46, 3.18 - i * 0.25, 0)));
    banners.push(b);
  }
  const shoes = new THREE.Group(); shoes.position.set(0, 0.55, -1.55); root.add(shoes);
  const sh1 = shoe("#c42a2a"); sh1.position.set(-0.55, 0, 0); sh1.rotation.set(0, 0.35, 0.12); sh1.scale.setScalar(1.5); shoes.add(sh1);
  const sh2 = shoe("#c42a2a"); sh2.position.set(0.62, 0.12, -0.15); sh2.rotation.set(0.4, -0.5, 2.6); sh2.scale.setScalar(1.5); shoes.add(sh2);
  const soleOff = box(1.3, 0.09, 0.48, std("#f2e7cf"), 0.1, -0.42, 0.3);
  soleOff.rotation.set(0.2, 0.4, -0.3); shoes.add(soleOff);
  shoes.visible = false;
  const medal = new THREE.Group(); medal.position.set(0, 2.55, -1.9); root.add(medal);
  const discM = cyl(0.52, 0.52, 0.09, std("#ffd23e", { metalness: 0.75, roughness: 0.28, emissive: "#8a5a00", emissiveIntensity: 0.35 }), 0, 0, 0, 36);
  discM.rotation.x = Math.PI / 2; medal.add(discM);
  medal.add(mesh(new THREE.TorusGeometry(0.4, 0.045, 10, 36), std("#e8a81c", { metalness: 0.7, roughness: 0.3 }), 0, 0, 0.06));
  medal.add(sph(0.16, std("#fff2b8", { metalness: 0.6, roughness: 0.25 }), 0, 0, 0.08));
  for (const sx of [-1, 1]) {
    const rib = box(0.2, 1.15, 0.03, std(sx < 0 ? "#2a9a3a" : "#c42a2a", { roughness: 0.8 }), sx * 0.3, 0.95, -0.03);
    rib.rotation.z = sx * 0.32; medal.add(rib);
  }
  medal.visible = false;
  const tape = new THREE.Group(); tape.position.set(0, 0, -1.15); root.add(tape);
  for (const sx of [-1, 1]) {
    tape.add(cyl(0.04, 0.05, 1.5, std("#f4f1e8"), sx * 1.45, 0.75, 0, 12));
    tape.add(sph(0.07, std("#c42a2a"), sx * 1.45, 1.52, 0));
  }
  for (let i = 0; i < 10; i++)
    tape.add(box(0.29, 0.16, 0.02, std(i % 2 ? "#1a1a1a" : "#ffffff", { roughness: 0.7 }), -1.31 + i * 0.29, 1.32, 0));
  tape.visible = false;
  const boards: Record<string, THREE.Group> = {};
  const mkBoard = (key: string, text: string, sub: string, x: number, accent = "#b03a3a") => {
    const b = board(text, 1.18, 0.62, "#fff8e8", "#2a1a12", sub, accent);
    b.position.set(x, 3.02, -1.95); b.visible = false; root.add(b); boards[key] = b; return b;
  };
  mkBoard("rome", "ROME\n1960", "September 10, sunset", -0.78, "#1c6a8a");
  mkBoard("runners", "69 RUNNERS", "35 countries", 0.78, "#7a3a9a");
  mkBoard("ethiopia", "ETHIOPIA", "palace guard", 0.78, "#2a9a3a");
  mkBoard("km42", "42 KM", "barefoot?!", -0.78);
  mkBoard("blister", "BLISTERS!", "new shoes ditched", 0.78, "#c47a1c");
  mkBoard("onekm", "1 KM LEFT", "he saw it...", -0.78, "#1c6a8a");
  mkBoard("axum", "OBELISK\nOF AXUM", "taken in 1936", -0.78, "#7a3a9a");
  mkBoard("record", "2:15:16", "WORLD RECORD!", 0.78, "#2a9a3a");
  mkBoard("gold", "GOLD!", "first Black African champion", -0.78, "#c49a1c");
  const starPos = new Float32Array(240 * 3);
  for (let i = 0; i < 240; i++) {
    starPos[i * 3] = -22 + R() * 44; starPos[i * 3 + 1] = 6 + R() * 14; starPos[i * 3 + 2] = -24 - R() * 10;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: "#fff6d8", size: 0.14 }));
  root.add(stars);
  const moon = sph(0.85, new THREE.MeshBasicMaterial({ color: "#f7ecd0" }), -8.5, 9.5, -26);
  moon.castShadow = false; root.add(moon);
  const embers: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) {
    const e = sph(0.028, new THREE.MeshBasicMaterial({ color: "#ffb52a" }), -3.4 + R() * 6.8, 1.8 + R() * 1.6, -2.4 + R() * 1.2);
    e.castShadow = false; root.add(e); embers.push(e);
  }
  return { flames, boards, shoes, medal, tape, embers, stars, moon, obeliskGlow, banners };
}
export const buildShip = buildJungle;
