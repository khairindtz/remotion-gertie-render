// alcatraz-escape-short — dunia 3D volumetrik (ref ref-photos/REFERENCES.md)
import * as THREE from "three";
import { stone, brick, planks, water } from "./paint";
const lam = (color: string, o: Partial<THREE.MeshLambertMaterialParameters> = {}) => new THREE.MeshLambertMaterial({ color, ...o });
const std = (color: string, rough = 0.75, metal = 0.05, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...o });
const basic = (color: string, o: Partial<THREE.MeshBasicMaterialParameters> = {}) => new THREE.MeshBasicMaterial({ color, ...o });
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
}
const box = (w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
const cyl = (r0: number, r1: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, seg = 20) => mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat, x, y, z);
const sph = (r: number, mat: THREE.Material, x = 0, y = 0, z = 0) => mesh(new THREE.SphereGeometry(r, 28, 20), mat, x, y, z);
const tube = (pts: [number, number, number][], r: number, mat: THREE.Material) =>
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 36, r, 12, false), mat);
export function textPlane(text: string, w: number, h: number, bg = "#ffffff", fg = "#1a2433", sub = "", accent = "#c02020"): THREE.Mesh {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = Math.round(512 * h / w);
  const g = cv.getContext("2d")!;
  g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = accent; g.fillRect(0, 0, cv.width, cv.height * 0.14);
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
  const lines = text.split("\n");
  const fs = Math.min(cv.width / (Math.max(...lines.map((l) => l.length)) * 0.62), cv.height / (lines.length + (sub ? 1.4 : 0.6)));
  g.font = `900 ${fs}px Arial, sans-serif`;
  lines.forEach((l, i) => g.fillText(l, cv.width / 2, cv.height * (sub ? 0.42 : 0.55) + (i - (lines.length - 1) / 2) * fs * 1.08));
  if (sub) { g.font = `700 ${fs * 0.42}px Arial, sans-serif`; g.fillStyle = accent; g.fillText(sub, cv.width / 2, cv.height * 0.82); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex })); m.castShadow = false; return m;
}
function board(text: string, w: number, h: number, bg: string, fg: string, sub = "", accent = "#c02020"): THREE.Group {
  const grp = new THREE.Group(); grp.add(box(w + 0.1, h + 0.1, 0.07, lam("#2e3a4a"), 0, 0, -0.045));
  const p = textPlane(text, w, h, bg, fg, sub, accent); p.position.z = 0.01; grp.add(p); return grp;
}
export function makeDummyHead(hair = "#241a12", skin = "#e8b88a"): THREE.Group {
  const grp = new THREE.Group(); const skinM = std(skin, 0.62, 0);
  const skull = sph(0.30, skinM, 0, 0.30, 0); skull.scale.set(0.88, 1.05, 0.94);
  const jaw = sph(0.21, skinM, 0, 0.10, 0.07); jaw.scale.set(0.82, 0.78, 0.85);
  const nose = mesh(new THREE.ConeGeometry(0.065, 0.26, 14), skinM, 0, 0.32, 0.31); nose.rotation.x = Math.PI / 2 + 0.35;
  grp.add(skull, jaw, nose);
  for (const sx of [-1, 1]) {
    const ear = sph(0.085, skinM, sx * 0.27, 0.30, 0); ear.scale.set(0.38, 1, 0.72); grp.add(ear);
    const lid = mesh(new THREE.TorusGeometry(0.045, 0.011, 8, 18, Math.PI), lam("#3a2a1c"), sx * 0.105, 0.40, 0.255); lid.rotation.z = Math.PI; grp.add(lid);
    const brow = box(0.11, 0.028, 0.02, lam(hair), sx * 0.105, 0.475, 0.26); brow.rotation.z = sx * -0.12; grp.add(brow);
  }
  grp.add(box(0.11, 0.018, 0.02, lam("#6a3a2c"), 0, 0.155, 0.26));
  const hairM = std(hair, 0.92, 0);
  const cap = sph(0.31, hairM, 0, 0.48, -0.10); cap.scale.set(0.92, 0.72, 0.95); grp.add(cap);
  for (let i = 0; i < 12; i++) {
    const a = Math.PI + (i / 11) * Math.PI, r = 0.22 + 0.04 * Math.sin(i * 2.7);
    const tuft = sph(0.058 + 0.015 * Math.sin(i * 1.9), hairM, Math.cos(a) * r, 0.58 + 0.08 * Math.cos(i * 1.3) - (Math.sin(a) > 0.55 ? 0.20 : 0), Math.sin(a) * r - 0.08);
    tuft.scale.set(1, 0.78, 1); grp.add(tuft);
  }
  grp.add(tube([[0.16, 0.52, 0.22], [0.20, 0.38, 0.24], [0.15, 0.24, 0.23]], 0.006, lam("#b98a62")));
  return grp;
}
export function makeRaft(): THREE.Group {
  const grp = new THREE.Group(); const rubber = std("#5a7a3a", 0.55, 0.02), rubber2 = std("#6a8a44", 0.6, 0.02);
  const W = 1.5, L = 3.1, R = 0.24;
  for (const sx of [-1, 1]) { const side = cyl(R, R, L, rubber, sx * W / 2, R, 0, 22); side.rotation.x = Math.PI / 2; grp.add(side); }
  for (const sz of [-1, 1]) {
    const end = cyl(R, R, W, rubber2, 0, R, sz * L / 2, 22); end.rotation.z = Math.PI / 2; grp.add(end);
    for (const sx of [-1, 1]) grp.add(sph(R, rubber, sx * W / 2, R, sz * L / 2));
  }
  grp.add(box(W - 0.1, 0.09, L - 0.1, std("#4a6a34", 0.8), 0, 0.13, 0));
  for (let i = 0; i < 7; i++) {
    const z = -L / 2 + 0.35 + i * 0.42;
    for (const sx of [-1, 1]) grp.add(mesh(new THREE.TorusGeometry(R + 0.008, 0.016, 8, 22), lam("#223c30"), sx * W / 2, R, z));
    grp.add(box(W - 0.05, 0.03, 0.045, lam("#223c30"), 0, 0.19, z));
  }
  for (const [x, z, c] of [[-0.75, -0.8, "#c8a832"], [0.75, 0.5, "#7a8a3a"], [-0.75, 1.0, "#8a9a4a"]] as [number, number, string][]) {
    const patch = box(0.30, 0.20, 0.34, std(c, 0.65), x, R + 0.10, z); patch.rotation.z = x > 0 ? -0.5 : 0.5; grp.add(patch);
  }
  return grp;
}
export function makeAccordion(): THREE.Group {
  const grp = new THREE.Group(); const red = std("#a02030", 0.4, 0.1);
  grp.add(box(0.16, 0.52, 0.30, red, -0.30, 0.26, 0), box(0.16, 0.52, 0.30, red, 0.30, 0.26, 0));
  for (let i = 0; i < 7; i++) { const fold = box(0.045, 0.46, 0.26, lam(i % 2 ? "#e8dcc2" : "#cbb894"), -0.20 + i * 0.067, 0.26, 0); fold.rotation.y = i % 2 ? 0.28 : -0.28; grp.add(fold); }
  for (let i = 0; i < 8; i++) grp.add(box(0.035, 0.30, 0.02, lam("#f2ead8"), 0.385, 0.26, -0.12 + i * 0.035));
  for (let i = 0; i < 6; i++) grp.add(sph(0.022, lam("#f7f2df"), -0.385, 0.12 + i * 0.07, 0.08));
  return grp;
}
export function makeConcertina(): THREE.Group {
  const grp = new THREE.Group(); const wood = std("#6a3a22", 0.55);
  for (const sx of [-1, 1]) { const end = cyl(0.17, 0.17, 0.07, wood, sx * 0.24, 0.17, 0, 6); end.rotation.z = Math.PI / 2; grp.add(end); }
  for (let i = 0; i < 6; i++) { const fold = cyl(0.15, 0.15, 0.04, lam(i % 2 ? "#d8c8a8" : "#b8a078"), -0.16 + i * 0.064, 0.17, 0, 6); fold.rotation.z = Math.PI / 2; grp.add(fold); }
  grp.add(tube([[0.28, 0.17, 0], [0.48, 0.12, 0.10], [0.62, 0.05, 0.22]], 0.028, lam("#3a3a3a")));
  return grp;
}
export function makePaddle(): THREE.Group {
  const grp = new THREE.Group(); const wood = std("#9a6a3c", 0.7);
  grp.add(cyl(0.028, 0.028, 1.05, wood, 0, 0.52, 0, 12), box(0.20, 0.42, 0.035, wood, 0, 0.16, 0), sph(0.045, wood, 0, 1.06, 0));
  return grp;
}
export function makeVentGrille(cardboard = false): THREE.Group {
  const grp = new THREE.Group();
  grp.add(box(0.72, 0.56, 0.06, cardboard ? lam("#b89868") : std("#8a8f96", 0.45, 0.6), 0, 0.28, 0));
  for (let i = 0; i < 6; i++) grp.add(box(0.62, 0.045, 0.03, cardboard ? lam("#9a7c50") : lam("#5a5f66"), 0, 0.10 + i * 0.075, 0.04));
  for (const [x, y] of [[-0.30, 0.06], [0.30, 0.06], [-0.30, 0.50], [0.30, 0.50]] as [number, number][]) grp.add(sph(0.028, lam("#d8d4c8"), x, y, 0.05));
  return grp;
}
export function makeTools(): THREE.Group {
  const grp = new THREE.Group(); const steel = std("#b8bcc2", 0.35, 0.8);
  const spoon = new THREE.Group(); spoon.add(cyl(0.016, 0.016, 0.42, steel, 0, 0.21, 0, 10));
  const bowl = sph(0.055, steel, 0, 0.47, 0); bowl.scale.set(0.8, 1.25, 0.35); spoon.add(bowl);
  spoon.position.set(-0.45, 0, 0.1); spoon.rotation.z = 0.5; grp.add(spoon);
  const saw = box(0.55, 0.09, 0.015, steel, 0.05, 0.10, 0.15); saw.rotation.z = -0.18; grp.add(saw);
  for (let i = 0; i < 12; i++) { const t = mesh(new THREE.ConeGeometry(0.018, 0.04, 6), steel, -0.20 + i * 0.045, 0.045, 0.15); t.rotation.x = Math.PI; grp.add(t); }
  const drill = new THREE.Group();
  const motor = cyl(0.11, 0.13, 0.34, std("#4a5a6a", 0.5, 0.4), 0, 0.14, 0, 18); motor.rotation.z = Math.PI / 2; drill.add(motor);
  const bit = cyl(0.012, 0.02, 0.30, steel, 0.32, 0.14, 0, 10); bit.rotation.z = Math.PI / 2; drill.add(bit);
  drill.add(box(0.07, 0.20, 0.06, lam("#2e3440"), -0.05, -0.02, 0));
  drill.position.set(0.55, 0.10, -0.05); drill.rotation.y = -0.4; grp.add(drill);
  return grp;
}
function makeBed(blanket = "#5a6a7a"): THREE.Group {
  const grp = new THREE.Group(); const iron = std("#6a7078", 0.45, 0.65);
  for (const [x, z] of [[-0.42, -0.95], [0.42, -0.95], [-0.42, 0.95], [0.42, 0.95]] as [number, number][]) grp.add(cyl(0.035, 0.035, 0.85, iron, x, 0.42, z, 10));
  for (const sz of [-1, 1]) { grp.add(box(0.88, 0.06, 0.05, iron, 0, 0.82, sz * 0.95)); for (let i = 0; i < 5; i++) grp.add(cyl(0.016, 0.016, 0.55, iron, -0.32 + i * 0.16, 0.55, sz * 0.95, 8)); }
  grp.add(box(0.92, 0.16, 1.98, lam("#e8e2d2"), 0, 0.52, 0));
  grp.add(box(0.96, 0.13, 1.35, std(blanket, 0.9), 0, 0.62, 0.28));
  const lump = sph(0.34, std(blanket, 0.9), 0, 0.66, 0.15); lump.scale.set(1.15, 0.55, 1.9); grp.add(lump);
  grp.add(box(0.62, 0.13, 0.42, lam("#f4efe2"), 0, 0.64, -0.72));
  return grp;
}
function makeSink(): THREE.Group {
  const grp = new THREE.Group(); const porc = std("#eef0ea", 0.3);
  grp.add(box(0.52, 0.14, 0.44, porc, 0, 0.78, 0), cyl(0.05, 0.07, 0.72, porc, 0, 0.38, -0.08, 12));
  grp.add(tube([[0, 0.85, -0.16], [0, 1.02, -0.16], [0, 1.02, -0.02]], 0.022, std("#b8bcc2", 0.3, 0.85)));
  return grp;
}
function cellRow(sign: string): THREE.Group {
  const grp = new THREE.Group();
  const wallM = lam("#ffffff", { map: stone("alcWall", ["#b3a284", "#a08c6e", "#c0ae90", "#8f7c60"]) });
  const floorM = lam("#ffffff", { map: stone("alcFloor", ["#7c766a", "#6a6458", "#8a8478", "#5c564c"]) });
  const floor = box(26, 0.1, 16, floorM, 0, -0.05, 0); floor.castShadow = false; grp.add(floor);
  grp.add(box(26, 7.5, 0.4, wallM, 0, 3.75, -4.6));
  const barM = std("#6a5c4a", 0.45, 0.55);
  for (let c = -3; c <= 3; c++) {
    const x = c * 2.6; grp.add(box(0.18, 3.4, 0.3, wallM, x - 1.3, 1.7, -3.4));
    if (Math.abs(c) <= 1) {
      const bed = makeBed(c === 0 ? "#54687c" : "#5f7263"); bed.position.set(x - 0.55, 0, -3.55); bed.rotation.y = Math.PI / 2; grp.add(bed);
      const sink = makeSink(); sink.position.set(x + 0.75, 0, -4.05); grp.add(sink);
      const vent = makeVentGrille(false); vent.position.set(x + 0.75, 0.02, -4.32); vent.scale.setScalar(0.8); grp.add(vent);
      const num = textPlane(String(24 + c), 0.5, 0.34, "#f4efe2", "#2a4a3a", "", "#2a4a3a"); num.position.set(x, 3.62, -4.35); grp.add(num);
    } else {
      for (let i = 0; i < 9; i++) grp.add(cyl(0.028, 0.028, 3.1, barM, x - 0.95 + i * 0.24, 1.65, -3.35, 8));
      for (const y of [0.35, 1.65, 2.95]) grp.add(box(2.1, 0.09, 0.07, barM, x, y, -3.35));
      const bed = makeBed("#5a6a7a"); bed.position.set(x - 0.4, 0, -4.0); bed.rotation.y = Math.PI / 2; bed.scale.setScalar(0.92); grp.add(bed);
    }
  }
  grp.add(box(26, 0.28, 1.6, wallM, 0, 3.55, -3.9));
  for (let i = 0; i < 40; i++) grp.add(cyl(0.022, 0.022, 1.0, barM, -11 + i * 0.56, 4.2, -3.15, 6));
  grp.add(box(26, 0.07, 0.07, barM, 0, 4.72, -3.15), box(26, 0.06, 0.06, barM, 0, 4.25, -3.15));
  for (let c = -3; c <= 3; c++) { const x = c * 2.6; for (let i = 0; i < 7; i++) grp.add(cyl(0.026, 0.026, 2.4, barM, x - 0.8 + i * 0.27, 4.95, -4.3, 8)); grp.add(box(2.0, 0.08, 0.07, barM, x, 6.12, -4.3)); }
  const s = board(sign, 3.4, 0.72, "#22304f", "#ffffff", "FEDERAL PENITENTIARY", "#c8a832"); s.position.set(0, 5.35, -4.3); grp.add(s);
  for (const x of [-5.2, 0, 5.2]) {
    grp.add(cyl(0.02, 0.02, 1.1, lam("#3a3a3a"), x, 6.9, -1.6, 8));
    grp.add(mesh(new THREE.ConeGeometry(0.34, 0.3, 20, 1, true), std("#2e4a3e", 0.5, 0.3), x, 6.3, -1.6));
    const bulb = sph(0.11, basic("#ffe2a8"), x, 6.18, -1.6); bulb.castShadow = false; grp.add(bulb);
  }
  for (const sx of [-1, 1]) {
    const desk = new THREE.Group();
    desk.add(box(1.5, 0.08, 0.8, lam("#ffffff", { map: planks() }), 0, 0.78, 0));
    for (const [dx, dz] of [[-0.65, -0.3], [0.65, -0.3], [-0.65, 0.3], [0.65, 0.3]] as [number, number][]) desk.add(box(0.08, 0.78, 0.08, lam("#5a4230"), dx, 0.39, dz));
    desk.add(box(0.5, 0.06, 0.36, lam("#f4efe2"), -0.3, 0.85, 0));
    desk.position.set(sx * 4.6, 0, 1.6); desk.rotation.y = sx * -0.25; grp.add(desk);
  }
  return grp;
}
function workshopSet(): THREE.Group {
  const grp = new THREE.Group();
  const floor = box(26, 0.1, 16, lam("#ffffff", { map: stone("wsFloor", ["#8a857a", "#7c776c", "#96918a", "#6e6a60"]) }), 0, -0.05, 0);
  floor.castShadow = false; grp.add(floor);
  grp.add(box(26, 7.5, 0.4, lam("#ffffff", { map: stone("wsWall", ["#a89880", "#97846a", "#b8a68c", "#87755c"]) }), 0, 3.75, -4.8));
  const pipeM = std("#7a8894", 0.4, 0.7), hotM = std("#9a6a4a", 0.45, 0.6);
  for (const [y, r, m] of [[3.1, 0.14, hotM], [2.75, 0.10, pipeM], [0.55, 0.12, pipeM]] as [number, number, THREE.Material][]) {
    const p = cyl(r, r, 22, m, 0, y, -4.35, 16); p.rotation.z = Math.PI / 2; grp.add(p);
  }
  for (let i = 0; i < 7; i++) {
    grp.add(cyl(0.07, 0.07, 2.6, pipeM, -7.8 + i * 2.6, 1.8, -4.35, 12));
    grp.add(mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 20), std("#a03028", 0.5, 0.4), -7.8 + i * 2.6, 2.2, -4.12));
  }
  grp.add(box(1.5, 4.6, 1.1, lam("#6a7078"), 3.4, 2.3, -4.0), box(1.1, 1.0, 0.12, lam("#14181e"), 3.4, 0.75, -3.42));
  grp.add(mesh(new THREE.TorusGeometry(0.42, 0.05, 10, 28), pipeM, 3.4, 4.35, -3.42));
  for (let i = 0; i < 5; i++) { const blade = box(0.13, 0.72, 0.03, pipeM, 3.4, 4.35, -3.42); blade.rotation.z = i * Math.PI * 2 / 5; grp.add(blade); }
  const bench = new THREE.Group();
  bench.add(box(5.6, 0.12, 1.3, lam("#ffffff", { map: planks() }), 0, 0.92, 0));
  for (const dx of [-2.6, -0.9, 0.9, 2.6]) bench.add(box(0.12, 0.92, 1.1, lam("#5a4230"), dx, 0.46, 0));
  bench.position.set(-0.6, 0, -2.6); grp.add(bench);
  for (let s = 0; s < 3; s++) grp.add(box(4.4, 0.08, 0.6, lam("#5a4230"), -3.6, 1.5 + s * 0.85, -4.35));
  const coatCols = ["#c8a832", "#3a5a4a", "#7a8a3a", "#46685a", "#b89830"];
  for (let i = 0; i < 15; i++) {
    const coat = box(0.34, 0.62, 0.16, std(coatCols[i % 5], 0.65), -5.4 + (i % 5) * 0.9, 1.18 + Math.floor(i / 5) * 0.85, -4.3);
    coat.rotation.z = 0.04 * Math.sin(i * 2.2); grp.add(coat);
  }
  const sign = board("UTILITY CORRIDOR", 3.2, 0.66, "#22304f", "#ffffff", "NO GUARDS POSTED", "#c8a832");
  sign.position.set(-1.15, 4.6, -4.5); sign.scale.setScalar(0.85); grp.add(sign);
  for (const x of [-4.5, 0.5]) { grp.add(cyl(0.02, 0.02, 1.0, lam("#3a3a3a"), x, 6.4, -1.8, 8)); grp.add(sph(0.12, basic("#ffe2a8"), x, 5.85, -1.8)); }
  return grp;
}
function baySet(): THREE.Group {
  const grp = new THREE.Group();
  const sea = box(90, 0.12, 60, lam("#ffffff", { map: water() }), 0, -0.32, -14); sea.castShadow = false; grp.add(sea);
  const rockM = lam("#ffffff", { map: stone("alcRock", ["#8a7c68", "#796a58", "#998a74", "#6a5c4c"]) });
  grp.add(box(30, 0.5, 7, rockM, 0, -0.25, 2.2));
  for (let i = 0; i < 22; i++) { const r = sph(0.13 + 0.09 * Math.abs(Math.sin(i * 1.7)), rockM, -8 + i * 0.78, -0.02, 0.2 + 0.6 * Math.abs(Math.sin(i * 2.3))); r.scale.y = 0.42; grp.add(r); }
  const isle = new THREE.Group();
  const conc = lam("#ffffff", { map: stone("cellhouse", ["#cfc2a8", "#bfb198", "#ddd0b8", "#b0a088"]) });
  isle.add(box(11, 3.4, 3.2, conc, 0, 2.2, 0), box(11.4, 0.35, 3.6, lam("#8a7c68"), 0, 4.05, 0), box(13, 1.1, 5.5, rockM, 0, 0.15, 0.6));
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) {
    const win = box(0.55, 0.95, 0.06, basic(j ? "#ffd98a" : "#3a4a5c"), -4.6 + i * 1.15, 1.7 + j * 1.5, 1.63); win.castShadow = false; isle.add(win);
    for (let b = 0; b < 3; b++) isle.add(box(0.05, 0.95, 0.03, lam("#4a4238"), -4.78 + i * 1.15 + b * 0.18, 1.7 + j * 1.5, 1.68));
  }
  const lh = new THREE.Group();
  lh.add(cyl(0.42, 0.55, 3.6, lam("#e8e2d2"), 0, 1.8, 0, 20), cyl(0.46, 0.46, 0.5, lam("#a03028"), 0, 3.85, 0, 20),
    sph(0.30, basic("#ffe9b0"), 0, 4.35, 0), mesh(new THREE.ConeGeometry(0.5, 0.55, 20), lam("#3a3f46"), 0, 4.85, 0));
  lh.position.set(6.8, 0.4, -0.5); isle.add(lh);
  const wt = new THREE.Group();
  for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]] as [number, number][]) wt.add(cyl(0.06, 0.06, 2.6, lam("#6a7078"), dx, 1.3, dz, 8));
  wt.add(cyl(0.95, 0.95, 1.3, lam("#9aa0a8"), 0, 3.25, 0, 22), mesh(new THREE.ConeGeometry(1.05, 0.6, 22), lam("#7a8088"), 0, 4.2, 0));
  wt.position.set(-7.2, 0.4, -1.2); isle.add(wt);
  isle.position.set(-3.5, 0, -11); isle.rotation.y = 0.32; grp.add(isle);
  const fenceM = std("#8a9098", 0.45, 0.7);
  for (const z of [-1.6, -2.7]) {
    for (let i = 0; i < 13; i++) grp.add(cyl(0.035, 0.035, 2.3, fenceM, -7.2 + i * 1.2, 1.15, z, 8));
    for (const y of [0.5, 1.2, 1.9, 2.28]) { const wire = cyl(0.014, 0.014, 15, fenceM, 0, y, z, 6); wire.rotation.z = Math.PI / 2; grp.add(wire); }
    for (let i = 0; i < 30; i++) { const barb = mesh(new THREE.ConeGeometry(0.035, 0.11, 6), fenceM, -7 + i * 0.48, 2.32, z); barb.rotation.z = i % 2 ? 0.7 : -0.7; grp.add(barb); }
  }
  for (let i = 0; i < 16; i++) {
    const h = 1.6 + 2.6 * Math.abs(Math.sin(i * 1.37));
    const b = box(1.1, h, 1.1, lam("#44506a"), 7 + i * 1.55, h / 2 - 0.3, -26 - (i % 3) * 2.5); b.castShadow = false; grp.add(b);
    for (let wnd = 0; wnd < 5; wnd++) { const lit = box(0.16, 0.2, 0.04, basic("#ffd98a"), 6.75 + i * 1.55 + (wnd % 3) * 0.3, 0.5 + wnd * h / 6, -25.4 - (i % 3) * 2.5); lit.castShadow = false; grp.add(lit); }
  }
  const moon = sph(1.1, basic("#f4f0dc"), 9.5, 9.5, -30); moon.castShadow = false; grp.add(moon);
  return grp;
}
function morningSet(): THREE.Group {
  const grp = cellRow("ALCATRAZ");
  const desk = new THREE.Group();
  desk.add(box(2.2, 0.1, 1.1, lam("#ffffff", { map: planks() }), 0, 0.85, 0));
  for (const [dx, dz] of [[-0.95, -0.4], [0.95, -0.4], [-0.95, 0.4], [0.95, 0.4]] as [number, number][]) desk.add(box(0.1, 0.85, 0.1, lam("#4a3626"), dx, 0.42, dz));
  for (let i = 0; i < 4; i++) { const folder = box(0.55, 0.05 + i * 0.012, 0.42, lam(i % 2 ? "#c8a868" : "#b89858"), -0.55 + i * 0.38, 0.93 + i * 0.02, 0.05 * Math.sin(i * 2)); folder.rotation.y = 0.15 * Math.sin(i * 1.8); desk.add(folder); }
  desk.add(tube([[0.85, 0.9, -0.3], [0.85, 1.5, -0.3], [0.55, 1.62, -0.1]], 0.03, lam("#2e4a3e")));
  desk.add(sph(0.09, basic("#ffe2a8"), 0.52, 1.6, -0.08));
  desk.position.set(2.9, 0, 1.15); desk.rotation.y = -0.3; grp.add(desk);
  return grp;
}
export type AlcatrazSet = {
  cell: THREE.Group; workshop: THREE.Group; bay: THREE.Group; morning: THREE.Group;
  heroHead: THREE.Group; headB: THREE.Group; headC: THREE.Group;
  raft: THREE.Group; accordion: THREE.Group; concertina: THREE.Group;
  paddleA: THREE.Group; paddleB: THREE.Group; vent: THREE.Group; cardboard: THREE.Group; tools: THREE.Group;
  rainPile: THREE.Group; vests: THREE.Group[];
  dateBoard: THREE.Group; fiftyBoard: THREE.Group; noBodies: THREE.Group; fbiBoard: THREE.Group; clockBoard: THREE.Group; question: THREE.Group;
  waves: THREE.Mesh[]; searchBeam: THREE.Mesh; pillow: THREE.Group;
};
export function buildAlcatraz(root: THREE.Object3D): AlcatrazSet {
  const cell = cellRow("ALCATRAZ"), workshop = workshopSet(), bay = baySet(), morning = morningSet();
  root.add(cell, workshop, bay, morning);
  const rainPile = new THREE.Group();
  const coatCols = ["#c8a832", "#3a5a4a", "#7a8a3a", "#46685a", "#b89830", "#5a7a52"];
  for (let i = 0; i < 14; i++) {
    const c = box(0.62, 0.13, 0.5, std(coatCols[i % 6], 0.65), 0.28 * Math.sin(i * 2.4), 0.07 + Math.floor(i / 3) * 0.12, 0.22 * Math.cos(i * 1.9));
    c.rotation.y = 0.5 * Math.sin(i * 1.7); rainPile.add(c);
  }
  const vests: THREE.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const v = new THREE.Group();
    const body = mesh(new THREE.TorusGeometry(0.30, 0.13, 12, 24), std(coatCols[i * 2], 0.6), 0, 0.30, 0);
    body.scale.set(1, 1.25, 0.72); v.add(body, box(0.5, 0.09, 0.3, lam("#2e3440"), 0, 0.30, 0.16)); vests.push(v);
  }
  const waves: THREE.Mesh[] = [];
  for (let i = 0; i < 18; i++) {
    const w = mesh(new THREE.TorusGeometry(0.5 + 0.3 * Math.abs(Math.sin(i)), 0.045, 8, 22, Math.PI), lam("#bfe0ea"), -7 + (i % 9) * 1.75, -0.18, -1.2 - Math.floor(i / 9) * 2.2);
    w.rotation.x = -Math.PI / 2; w.castShadow = false; waves.push(w);
  }
  const searchBeam = mesh(new THREE.ConeGeometry(1.6, 14, 20, 1, true),
    basic("#ffe9b0", { transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }), 0, 3, -8);
  searchBeam.castShadow = false;
  return { cell, workshop, bay, morning,
    heroHead: makeDummyHead("#241a12", "#c98a5a"), headB: makeDummyHead("#3a2a1a", "#bd7f52"), headC: makeDummyHead("#14100c", "#d29a68"),
    raft: makeRaft(), accordion: makeAccordion(), concertina: makeConcertina(),
    paddleA: makePaddle(), paddleB: makePaddle(), vent: makeVentGrille(false), cardboard: makeVentGrille(true), tools: makeTools(),
    rainPile, vests,
    dateBoard: board("11 JUNE 1962", 2.5, 0.95, "#f4efe2", "#22304f", "LIGHTS OUT 9:30 PM", "#a03028"),
    fiftyBoard: board("50+ RAINCOATS", 2.5, 0.95, "#22304f", "#ffffff", "ONE RAFT", "#c8a832"),
    noBodies: board("NO BODIES", 2.4, 0.95, "#f4efe2", "#a03028", "NO ANSWER", "#22304f"),
    fbiBoard: board("FBI 1979", 2.3, 0.95, "#22304f", "#ffffff", "CASE CLOSED", "#c8a832"),
    clockBoard: board("7:00 AM", 2.0, 0.9, "#f4efe2", "#22304f", "BED CHECK", "#a03028"),
    question: board("?", 0.85, 0.95, "#c8a832", "#22304f", "", "#a03028"),
    waves, searchBeam,
    pillow: (() => { const g = new THREE.Group();
      const p = box(0.95, 0.18, 0.68, std("#e2d8c2", 0.9), 0, 0.09, 0); g.add(p);
      const bl = box(1.5, 0.16, 1.1, std("#54687c", 0.9), 0, 0.02, 0.55); g.add(bl);
      return g; })() };
}
