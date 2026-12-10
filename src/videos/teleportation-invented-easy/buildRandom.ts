// Static scenery for "What If Humans Invented Teleportation?" — Video 118.
// SATU dunia statis (buildLab): lab optik kuantum + ruang optik kedua +
// ruang server + koridor lab + orbit (Bumi + satelit Micius).
// - LAB UTAMA (x -2,6..2,6, z -2,4..2,4, tinggi 3,0): dinding biru gelap,
//   lantai gelap, meja optik 1 di (0,-0,6) — atas hitam berlubang, komponen
//   optik (cermin/lensa/kristal) di tiang, sinar laser MERAH lurus terang
//   (emissive HDR — bloom), rak instrumen + layar di dinding belakang.
// - RUANG OPTIK 2 (x -10..-6, z -2,4..2,4, tinggi 3,0): dinding putih hangat
//   (terang, preset "day"), meja optik 2 di (-8,-0,6) + DUA PEDESTAL
//   teleportasi A (-8,6,0,-0,5) / B (-7,0,0,-0,5) + laser merah.
// - RUANG SERVER (x 3,4..8,6, z -2,4..2,4, tinggi 4,5): deretan rak server
//   hitam tinggi + lampu status hijau kecil (emissive) + layar diegetik
//   "10^28" di dinding belakang.
// - KORIDOR (x -10..10, z 2,4..5,5, atrium 7 m): lantai beton, dinding jauh
//   z 5,5 dengan jendela tinggi + lampu neon hangat (strip emissive HDR),
//   pintu-pintu lab, bangku koridor.
// - ORBIT: Bumi sphere r 25 di (40,-28,-95) + satelit Micius di (40,6,-55):
//   badan kotak foil EMAS + 2 sayap x 3 panel surya BIRU grid + teleskop
//   silinder perak di atas + sinar laser dari permukaan Bumi ke Micius.
// Bentuk/warna/proporsi = ref-photos/01-05 (REFERENCES.md).
// Anti-flicker: bidang lantai/dinding berjarak 0,05-0,1 m, tidak koplanar.
// BLOOM: sumber cahaya HARUS HDR (warna > 1,0) — laser merah, neon koridor,
// LED server, bola foton (world.ts), jendela tinggi.
// BUKAAN DINDING DEPAN (kamera menatap lewat bukaan — hitung dari story.ts):
// lab x -2,3..2,3; optik x -9,85..-6,08 (S5 menatap dari (-6,0, 3,0) —
// sinar pandang melintas z 2,4 di x -6,29..-6,16, HARUS di dalam bukaan);
// server x 3,7..8,3. Header di atas y 2,6.
import * as THREE from "three";
import { lam, Kit, Ray } from "./build";
import { ctex, rep } from "./paint";

export type LabSet = {
  labGroup: THREE.Group; opticsGroup: THREE.Group; serverGroup: THREE.Group;
  corridorGroup: THREE.Group; orbitGroup: THREE.Group;
  photonHand: THREE.Group; photonGlow: THREE.Sprite;
  twinA: THREE.Group; twinB: THREE.Group; twinBeam: THREE.Mesh;
  pedOrbA: THREE.Group; pedOrbB: THREE.Group;
  pedestalA: THREE.Group; pedestalB: THREE.Group;
  neonStrips: THREE.Mesh[];
  earth: THREE.Mesh; micius: THREE.Group; uplinkBeam: THREE.Mesh;
  stars: THREE.Points;
};
export type PrisonSet = LabSet;
export type ShipSet = LabSet;
export type RandomSet = LabSet;

const box = (mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  return m;
};
const cyl = (mat: THREE.Material, rt: number, rb: number, h: number, x: number, y: number, z: number, seg = 16): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
};
const sph = (mat: THREE.Material, r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; m.receiveShadow = true;
  return m;
};
/** batang lurus antara dua titik (tiang optik / jeruji / kabel) */
const strut = (mat: THREE.Material, a: [number, number, number], b: [number, number, number], r: number): THREE.Mesh => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  m.castShadow = true; m.receiveShadow = true;
  return m;
};
/** sinar laser: silinder tipis emissive HDR antara dua titik (bloom). */
const beam = (a: [number, number, number], b: [number, number, number], r: number, hex: [number, number, number]): THREE.Mesh => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(r, r, len, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(hex[0], hex[1], hex[2]) }),
  );
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  m.layers.set(3);
  return m;
};

/** Dinding lab biru gelap bertekstur (plester + noise + seams). */
const labWallTex = () => ctex("tlLabWall", 512, 512, (g, r) => {
  g.fillStyle = "#2a3550"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 800; i++) {
    const x = r() * 512, y = r() * 512, rad = 2 + r() * 18;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const dark = r() > 0.5;
    gr.addColorStop(0, dark ? "rgba(18,24,44,0.22)" : "rgba(70,90,130,0.20)");
    gr.addColorStop(1, "rgba(42,53,80,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = "rgba(16,20,36,0.30)"; g.lineWidth = 2;
  for (let y = 128; y < 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
});
/** Dinding ruang optik: putih hangat bertekstur (ruang tes terang, preset day). */
const opticWallTex = () => ctex("tlOpticWall", 512, 512, (g, r) => {
  g.fillStyle = "#e8e2d4"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 500; i++) {
    const x = r() * 512, y = r() * 512, rad = 2 + r() * 12;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() > 0.5 ? "rgba(180,165,140,0.10)" : "rgba(255,255,255,0.12)");
    gr.addColorStop(1, "rgba(232,226,212,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
});
/** Lantai lab gelap (beton gelap + speckle + seams). */
const labFloorTex = () => ctex("tlLabFloor", 512, 512, (g, r) => {
  g.fillStyle = "#3c3f45"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(20,20,22,0.16)" : "rgba(120,125,135,0.10)";
    g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 2 + r() * 3);
  }
  g.strokeStyle = "rgba(20,20,22,0.35)"; g.lineWidth = 3;
  g.strokeRect(0, 0, 512, 512);
});
/** Lantai koridor (beton abu — v2 dipergelap #8a8a86 -> #6a6a66 supaya
 *  sambungan lantai lab/koridor tidak terbaca sebagai segitiga terang
 *  di shot S1/S7a/S7c/S7d, still gate run 48540251342). */
const corrFloorTex = () => ctex("tlCorrFloor", 512, 512, (g, r) => {
  g.fillStyle = "#6a6a66"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(40,40,38,0.14)" : "rgba(170,170,165,0.10)";
    g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 2 + r() * 3);
  }
  g.strokeStyle = "rgba(40,40,38,0.35)"; g.lineWidth = 3;
  g.strokeRect(0, 0, 512, 512);
});
/** Dinding koridor abu-abu bertekstur. */
const corrWallTex = () => ctex("tlCorrWall", 512, 512, (g, r) => {
  g.fillStyle = "#9a9a9a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 700; i++) {
    const x = r() * 512, y = r() * 512, rad = 2 + r() * 12;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const dark = r() > 0.5;
    gr.addColorStop(0, dark ? "rgba(90,90,90,0.12)" : "rgba(200,200,200,0.10)");
    gr.addColorStop(1, "rgba(154,154,154,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
});
/** Meja optik hitam berlubang (grid lubang, ref 01): atas hitam + lubang
 *  kecil rapat (grid 16x10, titik gelap) — terbaca dari dekat, tidak polos. */
const opticTableTex = () => ctex("tlOpticTable", 512, 256, (g) => {
  g.fillStyle = "#14161a"; g.fillRect(0, 0, 512, 256);
  g.fillStyle = "rgba(0,0,0,0.55)";
  for (let x = 16; x < 512; x += 24) for (let y = 12; y < 256; y += 24) {
    g.beginPath(); g.arc(x, y, 3.5, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = "rgba(120,130,150,0.25)"; g.lineWidth = 2;
  g.strokeRect(4, 4, 504, 248);
});
/** Panel surya biru grid (ref 03: panel biru dengan garis grid perak). */
const solarTex = () => ctex("tlSolar", 256, 128, (g) => {
  g.fillStyle = "#1a3a8a"; g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 400; i++) {
    g.fillStyle = Math.random() > 0.5 ? "rgba(40,80,180,0.25)" : "rgba(10,20,60,0.25)";
    g.fillRect(Math.random() * 256, Math.random() * 128, 8 + Math.random() * 16, 4 + Math.random() * 8);
  }
  g.strokeStyle = "rgba(200,210,230,0.7)"; g.lineWidth = 2;
  for (let x = 0; x <= 256; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); }
  for (let y = 0; y <= 128; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  g.strokeStyle = "rgba(220,225,235,0.9)"; g.lineWidth = 4;
  g.strokeRect(2, 2, 252, 124);
});
/** Bumi dari orbit: biru laut + daratan hijau-cokelat + awan putih (kanvas). */
const earthTex = () => ctex("tlEarth", 1024, 512, (g, r) => {
  g.fillStyle = "#1a4a8a"; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 300; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(30,90,160,0.3)" : "rgba(90,140,200,0.25)";
    g.beginPath(); g.arc(r() * 1024, r() * 512, 20 + r() * 60, 0, Math.PI * 2); g.fill();
  }
  // daratan (gumpalan hijau-cokelat)
  for (let i = 0; i < 14; i++) {
    const cx = r() * 1024, cy = 60 + r() * 392;
    g.fillStyle = r() > 0.5 ? "#3a6a3a" : "#6a5a3a";
    for (let k = 0; k < 8; k++) {
      g.beginPath(); g.arc(cx + (r() - 0.5) * 140, cy + (r() - 0.5) * 70, 14 + r() * 30, 0, Math.PI * 2); g.fill();
    }
  }
  // awan putih (spiral samar)
  for (let i = 0; i < 60; i++) {
    const x = r() * 1024, y = r() * 512;
    const gr = g.createRadialGradient(x, y, 0, x, y, 20 + r() * 30);
    gr.addColorStop(0, "rgba(255,255,255,0.5)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, 50, 0, Math.PI * 2); g.fill();
  }
  // es kutub
  g.fillStyle = "#e8eef4"; g.fillRect(0, 0, 1024, 26); g.fillRect(0, 486, 1024, 26);
});
/** Papan tulis lab (whiteboard + rumus keterikatan, dinding belakang lab).
 *  Teks HARUS muat di kanvas 1024x512 (pelajaran Drain). */
const whiteboardTex = () => ctex("tlWhiteboard", 1024, 512, (g) => {
  g.fillStyle = "#f4f6f8"; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = "#8a8f96"; g.lineWidth = 10; g.strokeRect(6, 6, 1012, 500);
  g.fillStyle = "#1a3a8a"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "900 72px Arial, sans-serif";
  g.fillText("ENTANGLEMENT", 512, 84);
  g.font = "700 64px Arial, sans-serif";
  g.fillStyle = "#22303f";
  g.fillText("|Φ+⟩ = (|00⟩ + |11⟩) / √2", 512, 210);
  g.font = "700 56px Arial, sans-serif";
  g.fillStyle = "#7a1f2b";
  g.fillText("measure here → changes there", 512, 330);
  g.font = "700 48px Arial, sans-serif";
  g.fillStyle = "#2a5fc9";
  g.fillText("E = hf   ·   1997   ·   1400 km", 512, 436);
});
/** Layar kecil lab (grafik gelombang + "COINCIDENCE COUNT"). */
const labScreenTex = () => ctex("tlLabScreen", 512, 256, (g) => {
  g.fillStyle = "#0a1210"; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = "#1fae5f"; g.lineWidth = 4; g.strokeRect(4, 4, 504, 248);
  g.strokeStyle = "#39ff88"; g.lineWidth = 5; g.beginPath();
  for (let x = 0; x <= 512; x += 8) {
    const y = 128 + Math.sin(x * 0.03) * 60 * Math.exp(-Math.pow((x - 256) / 180, 2));
    if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.stroke();
  g.fillStyle = "#9fe8c0"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "700 34px Arial, sans-serif";
  g.fillText("COINCIDENCE COUNT", 256, 224);
});
const serverScreenTex = () => ctex("tlServerScreen", 1024, 256, (g) => {
  g.fillStyle = "#0a1210"; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = "#1fae5f"; g.lineWidth = 8; g.strokeRect(8, 8, 1008, 240);
  g.fillStyle = "#39ff88"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "900 110px Arial, sans-serif";
  g.fillText("10^28", 512, 92);
  g.font = "700 44px Arial, sans-serif";
  g.fillStyle = "#9fe8c0";
  g.fillText("ATOMS IN ONE HUMAN", 512, 190);
});
/** Papan nama lab "QUANTUM OPTICS LAB" (pintu lab, diegetik). */
const labSignTex = () => ctex("tlLabSign", 1024, 256, (g) => {
  g.fillStyle = "#1a2340"; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = "#c8d4e8"; g.lineWidth = 8; g.strokeRect(8, 8, 1008, 240);
  g.fillStyle = "#e8eef8"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "900 72px Arial, sans-serif";
  g.fillText("QUANTUM OPTICS LAB", 512, 96);
  g.font = "700 44px Arial, sans-serif";
  g.fillStyle = "#9fb8d8";
  g.fillText("INNSBRUCK  ·  1997", 512, 186);
});
/** Glow radial untuk bola foton (sprite additive). */
const glowTex = () => ctex("tlGlow", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.35, "rgba(191,228,255,0.85)");
  gr.addColorStop(1, "rgba(120,180,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});

/** Satu meja optik lengkap: atas hitam berlubang + kaki + komponen optik
 *  (cermin/lensa/kristal di tiang) + sinar laser merah HDR. `cx,cz` pusat. */
const buildOpticTable = (g: THREE.Group, cx: number, cz: number): void => {
  const topMat = lam("tlTableTop", () => ({ map: rep(opticTableTex(), 1, 1) }));
  const steelMat = lam("tlOpticSteel", () => ({ color: "#8a8f96", roughness: 0.35, metalness: 0.8 }));
  const darkSteel = lam("tlOpticDark", () => ({ color: "#3a3f46", roughness: 0.45, metalness: 0.7 }));
  const glassMat = lam("tlOpticGlass", () => ({ color: "#bfe4ff", roughness: 0.1, metalness: 0.2 }));
  const crystalMat = lam("tlCrystal", () => ({ color: "#d8ecff", roughness: 0.05, metalness: 0.1 }));
  // atas meja (1,8 x 0,08 x 1,0, atas di y 0,95) + kaki
  const top = box(topMat, 1.8, 0.08, 1.0, cx, 0.91, cz);
  g.add(top);
  for (const [lx, lz] of [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]] as [number, number][]) {
    g.add(box(darkSteel, 0.07, 0.87, 0.07, cx + lx, 0.435, cz + lz));
  }
  // komponen optik di atas meja (y dasar 0,95): tiang + cermin/lensa/kristal
  // cermin 1 (kiri): tiang + pelat cermin miring 45°
  g.add(cyl(darkSteel, 0.015, 0.02, 0.18, cx - 0.6, 1.04, cz - 0.2, 8));
  const mirror1 = box(steelMat, 0.16, 0.12, 0.01, cx - 0.6, 1.16, cz - 0.2);
  mirror1.rotation.y = Math.PI / 4; g.add(mirror1);
  // lensa (tengah): tiang + silinder kaca tegak
  g.add(cyl(darkSteel, 0.015, 0.02, 0.22, cx - 0.1, 1.06, cz + 0.15, 8));
  const lens = cyl(glassMat, 0.09, 0.09, 0.02, cx - 0.1, 1.2, cz + 0.15, 24);
  lens.rotation.x = Math.PI / 2; g.add(lens);
  // kristal (kanan): tiang + kubus bening
  g.add(cyl(darkSteel, 0.015, 0.02, 0.15, cx + 0.45, 1.025, cz - 0.25, 8));
  const crystal = box(crystalMat, 0.12, 0.12, 0.12, cx + 0.45, 1.16, cz - 0.25, 0.6);
  g.add(crystal);
  // pembagi sinar (beam splitter, tengah-kanan): pelat kaca miring
  g.add(cyl(darkSteel, 0.015, 0.02, 0.2, cx + 0.15, 1.05, cz - 0.1, 8));
  const splitter = box(glassMat, 0.14, 0.1, 0.008, cx + 0.15, 1.18, cz - 0.1);
  splitter.rotation.y = -Math.PI / 4; g.add(splitter);
  // kotak laser (sumber sinar, kiri belakang meja)
  g.add(box(darkSteel, 0.3, 0.16, 0.2, cx - 0.7, 1.03, cz - 0.35));
  const laserDot = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.03),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(4.0, 0.4, 0.3) }));
  laserDot.position.set(cx - 0.54, 1.03, cz - 0.35); laserDot.layers.set(3); g.add(laserDot);
  // SINAR LASER MERAH (HDR — bloom): dari kotak laser → cermin → lensa →
  // kristal, lurus, setinggi ~1,03-1,18 m di atas meja.
  // FIX v2 (still gate run 48540251342): meja DIPINDAH ke belakang (z -1,7,
  // dari -0,6) supaya karakter yang berdiri di depan meja tidak terpotong
  // meja + sinar laser tidak menembus wajah mereka.
  g.add(beam([cx - 0.54, 1.03, cz - 0.35], [cx - 0.6, 1.1, cz - 0.2], 0.012, [4.0, 0.3, 0.2]));
  g.add(beam([cx - 0.6, 1.1, cz - 0.2], [cx - 0.1, 1.15, cz + 0.05], 0.012, [4.0, 0.3, 0.2]));
  g.add(beam([cx - 0.1, 1.15, cz + 0.05], [cx + 0.45, 1.16, cz - 0.25], 0.012, [4.0, 0.3, 0.2]));
  // Kabel warna DIHAPUS v2: torus di lantai terbaca sebagai pelangi mainan
  // di tiap shot lab (still gate run 48540251342) — bukan kabel.
};

/** Satu pedestal teleportasi: silinder logam + cincin glow + piringan atas.
 *  Bola foton (world.ts) melayang 0,2 m di atas piringan. */
const buildPedestal = (x: number, z: number): THREE.Group => {
  const g = new THREE.Group();
  const steel = lam("tlPedSteel", () => ({ color: "#6a7078", roughness: 0.35, metalness: 0.8 }));
  const dark = lam("tlPedDark", () => ({ color: "#2e3238", roughness: 0.5, metalness: 0.6 }));
  g.add(cyl(dark, 0.3, 0.34, 0.08, 0, 0.04, 0, 24)); // dasar
  g.add(cyl(steel, 0.22, 0.26, 1.0, 0, 0.58, 0, 24)); // kolom
  g.add(cyl(dark, 0.3, 0.3, 0.06, 0, 1.11, 0, 24)); // piringan atas
  // cincin glow biru di piringan (emissive HDR tipis — bloom)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 8, 32),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 1.6, 3.2) }));
  ring.rotation.x = Math.PI / 2; ring.position.set(0, 1.15, 0); ring.layers.set(3); g.add(ring);
  g.position.set(x, 0, z);
  return g;
};

/** Bola foton: inti putih-biru emissive HDR + sprite glow additive.
 *  `r` jari-jari inti. Grup diposisikan per frame di world.ts. */
const buildPhotonOrb = (r: number): { group: THREE.Group; glow: THREE.Sprite } => {
  const group = new THREE.Group();
  const core = sph(
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 3.0, 4.2) }),
    r, 0, 0, 0,
  );
  core.layers.set(3);
  group.add(core);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex(), color: new THREE.Color(1.4, 1.8, 2.4),
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  glow.scale.set(r * 6, r * 6, 1);
  glow.layers.set(3);
  group.add(glow);
  return { group, glow };
};

/** Satelit Micius (ref 02/03): badan kotak foil EMAS + 2 sayap x 3 panel
 *  surya BIRU grid + teleskop silinder perak di atas + antena kecil. */
const buildMicius = (): THREE.Group => {
  const g = new THREE.Group();
  const gold = lam("tlGoldFoil", () => ({ color: "#d8a832", roughness: 0.35, metalness: 0.9 }));
  const silver = lam("tlMiciusSilver", () => ({ color: "#c8ccd2", roughness: 0.3, metalness: 0.85 }));
  const dark = lam("tlMiciusDark", () => ({ color: "#2e3238", roughness: 0.5, metalness: 0.6 }));
  // badan kotak (1,6 x 1,2 x 1,6) — foil emas
  g.add(box(gold, 1.6, 1.2, 1.6, 0, 0, 0));
  // panel foil berlipat (kotak-kotak kecil di badan, kesan foil)
  for (let i = 0; i < 4; i++) {
    g.add(box(lam(`tlFoil${i}`, () => ({ color: i % 2 ? "#c89828" : "#e8b838", roughness: 0.4, metalness: 0.9 })),
      0.36, 0.5, 0.02, -0.6 + i * 0.4, 0.1, 0.81));
  }
  // teleskop silinder perak di atas (miring sedikit ke Bumi)
  const scope = cyl(silver, 0.28, 0.32, 1.0, 0, 1.05, 0, 24);
  scope.rotation.z = 0.25; g.add(scope);
  const lensCap = cyl(dark, 0.29, 0.29, 0.08, 0.13, 1.52, 0, 24);
  lensCap.rotation.z = 0.25; g.add(lensCap);
  // sayap panel surya: 2 sayap (kiri/kanan), tiap sayap 3 panel biru grid
  const solarMat = lam("tlSolarMat", () => ({ map: rep(solarTex(), 1, 1) }));
  for (const side of [-1, 1]) {
    // boom penghubung
    g.add(box(dark, 0.9, 0.08, 0.08, side * 1.2, 0, 0));
    for (let p = 0; p < 3; p++) {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.5),
        new THREE.MeshLambertMaterial({ map: rep(solarTex(), 1, 1) }));
      panel.rotation.x = -Math.PI / 2;
      panel.position.set(side * (1.7 + p * 1.15), 0, 0);
      panel.castShadow = true; panel.receiveShadow = true;
      g.add(panel);
      // bingkai panel
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.03, 1.54),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 0.4, 0.45) }));
      frame.position.set(side * (1.7 + p * 1.15), -0.02, 0);
      g.add(frame);
    }
  }
  void solarMat;
  // antena kecil di bawah
  g.add(cyl(silver, 0.02, 0.02, 0.5, 0.4, -0.85, 0.3, 8));
  return g;
};

/** Satu ruangan kotak (lantai + langit-langit + dinding belakang + samping).
 *  Dinding DEPAN dibuat terpisah (bukaan) oleh pemanggil. */
const buildRoom = (
  g: THREE.Group, cx: number, x0: number, x1: number, z0: number, z1: number, h: number,
  wallMat: THREE.Material, ceilMat: THREE.Material, floorMat: THREE.Material,
): void => {
  const w = x1 - x0, d = z1 - z0;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0.001, (z0 + z1) / 2);
  floor.receiveShadow = true; g.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), ceilMat);
  ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, h - 0.01, (z0 + z1) / 2); g.add(ceil);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat);
  back.position.set(cx, h / 2, z0 + 0.01); back.receiveShadow = true; g.add(back);
  const left = new THREE.Mesh(new THREE.PlaneGeometry(d, h), wallMat);
  left.rotation.y = Math.PI / 2; left.position.set(x0 + 0.01, h / 2, (z0 + z1) / 2); left.receiveShadow = true; g.add(left);
  const right = new THREE.Mesh(new THREE.PlaneGeometry(d, h), wallMat);
  right.rotation.y = -Math.PI / 2; right.position.set(x1 - 0.01, h / 2, (z0 + z1) / 2); right.receiveShadow = true; g.add(right);
  // dinding depan: dua pilar samping + header di atas bukaan
  wallMat.side = THREE.DoubleSide;
};

export const buildLab = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): LabSet => {
  void kit; void rays;
  const labGroup = new THREE.Group();
  const opticsGroup = new THREE.Group();
  const serverGroup = new THREE.Group();
  const corridorGroup = new THREE.Group();
  const orbitGroup = new THREE.Group();
  root.add(labGroup, opticsGroup, serverGroup, corridorGroup, orbitGroup);

  const labWallMat = lam("tlLabWall", () => ({ map: rep(labWallTex(), 2, 1.2) }));
  const labCeilMat = lam("tlLabCeil", () => ({ map: rep(labWallTex(), 2, 1) }));
  const labFloorMat = lam("tlLabFloor", () => ({ map: rep(labFloorTex(), 3, 3) }));
  const opticWallMat = lam("tlOpticWall", () => ({ map: rep(opticWallTex(), 2, 1.2) }));
  const opticCeilMat = lam("tlOpticCeil", () => ({ map: rep(opticWallTex(), 2, 1) }));
  const corrWallMat = lam("tlCorrWall", () => ({ map: rep(corrWallTex(), 8, 2) }));
  const corrFloorMat = lam("tlCorrFloor", () => ({ map: rep(corrFloorTex(), 8, 2) }));
  const steelMat = lam("tlSteel", () => ({ color: "#3a3f46", roughness: 0.45, metalness: 0.7 }));

  // ---- LAB UTAMA (x -2,6..2,6, z -2,4..2,4, h 3,0) ----
  buildRoom(labGroup, 0, -2.6, 2.6, -2.4, 2.4, 3.0, labWallMat, labCeilMat, labFloorMat);
  // dinding depan lab (z 2,4): pilar x -2,6..-2,3 + 2,3..2,6, header y 2,6..3,0
  labGroup.add(box(labWallMat, 0.3, 3.0, 0.08, -2.45, 1.5, 2.4));
  labGroup.add(box(labWallMat, 0.3, 3.0, 0.08, 2.45, 1.5, 2.4));
  labGroup.add(box(labWallMat, 4.6, 0.4, 0.08, 0, 2.8, 2.4));
  // meja optik 1 (v2: z -1,7 — menempel dinding belakang, BUKAN di tengah
  // ruangan; v1 di z -0,6 memotong badan karakter yang berdiri di z -0,7)
  // + rak instrumen + layar + whiteboard di dinding belakang
  buildOpticTable(labGroup, 0, -1.7);
  {
    // rak instrumen di dinding belakang (v2: x -1,3 — masuk frame S3/S7,
    // v1 di x -1,8 jatuh di luar frame) + layar kecil + whiteboard tengah
    const rackMat = lam("tlRackWood", () => ({ color: "#4a3a2a", roughness: 0.8 }));
    labGroup.add(box(rackMat, 1.1, 0.05, 0.3, -1.3, 1.5, -2.3));
    labGroup.add(box(rackMat, 1.1, 0.05, 0.3, -1.3, 1.9, -2.3));
    const boxCols = ["#2a5fc9", "#c83232", "#3a6a4a", "#c9a227"];
    for (let i = 0; i < 4; i++) {
      labGroup.add(box(lam(`tlInst${i}`, () => ({ color: boxCols[i], roughness: 0.6 })),
        0.24, 0.22, 0.24, -1.72 + i * 0.28, 1.64, -2.28));
    }
    // layar kecil menyala (grafik gelombang + teks diegetik, v4: x 1,6 — v3
    // di x 1,3 menumpuk tepi kanan whiteboard di shot S1, menutupi kata
    // "there" + terbaca sebagai kotak gelap di atas papan).
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45),
      new THREE.MeshLambertMaterial({ map: labScreenTex() }));
    screen.position.set(1.6, 1.8, -2.36); labGroup.add(screen);
    labGroup.add(box(steelMat, 1.0, 0.55, 0.05, 1.6, 1.8, -2.38));
    // whiteboard rumus keterikatan (v3: 1,4x0,7 di x 0,3 — v2 1,6x0,8 di x 0
    // terpotong tepi kiri frame S1).
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.7),
      new THREE.MeshLambertMaterial({ map: whiteboardTex() }));
    board.position.set(0.3, 1.9, -2.36); labGroup.add(board);
    // lampu langit-langit lab (emissive hangat, di dalam lab)
    const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 1.1) });
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.2), lampMat);
    lamp.position.set(0, 2.94, 0); lamp.layers.set(3); labGroup.add(lamp);
  }

  // ---- RUANG OPTIK 2 (x -10..-6, z -2,4..2,4, h 3,0) ----
  buildRoom(opticsGroup, -8, -10, -6, -2.4, 2.4, 3.0, opticWallMat, opticCeilMat, labFloorMat);
  // dinding depan optik (z 2,4): pilar x -10..-9,85 + -6,08..-6, header y 2,6..3,0
  opticsGroup.add(box(opticWallMat, 0.15, 3.0, 0.08, -9.925, 1.5, 2.4));
  opticsGroup.add(box(opticWallMat, 0.08, 3.0, 0.08, -6.04, 1.5, 2.4));
  opticsGroup.add(box(opticWallMat, 3.77, 0.4, 0.08, -7.965, 2.8, 2.4));
  // meja optik 2 (v2: z -1,7, sama seperti lab) + pedestal A/B (v2: z -1,0 —
  // lebih jauh dari kamera S5, tidak lagi mendominasi frame; disembunyikan
  // di luar S5 di world.ts supaya tidak mengotori S2)
  buildOpticTable(opticsGroup, -8, -1.7);
  const pedestalA = buildPedestal(-8.6, -1.0);
  const pedestalB = buildPedestal(-7.0, -1.0);
  opticsGroup.add(pedestalA, pedestalB);
  // papan nama lab di dinding belakang optik (v3: 1,2x0,3 di x -8,5 — v2
  // 1,6x0,4 di x -8 terpotong tepi kanan frame S2).
  {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.3),
      new THREE.MeshLambertMaterial({ map: labSignTex() }));
    sign.position.set(-8.5, 2.2, -2.36); opticsGroup.add(sign);
    const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.4) });
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.2), lampMat);
    lamp.position.set(-8, 2.94, 0); lamp.layers.set(3); opticsGroup.add(lamp);
  }

  // ---- RUANG SERVER (x 3,4..8,6, z -2,4..2,4, h 4,5) ----
  buildRoom(serverGroup, 6, 3.4, 8.6, -2.4, 2.4, 4.5, labWallMat, labCeilMat, labFloorMat);
  // dinding depan server (z 2,4): pilar x 3,4..3,7 + 8,3..8,6, header y 2,6..4,5
  serverGroup.add(box(labWallMat, 0.3, 4.5, 0.08, 3.55, 2.25, 2.4));
  serverGroup.add(box(labWallMat, 0.3, 4.5, 0.08, 8.45, 2.25, 2.4));
  serverGroup.add(box(labWallMat, 4.6, 1.9, 0.08, 6, 3.55, 2.4));
  // deretan rak server hitam di dinding belakang (x 3,8..8,2, tinggi 2,4)
  {
    const rackMat = lam("tlServerRack", () => ({ color: "#14161a", roughness: 0.6, metalness: 0.3 }));
    for (let i = 0; i < 6; i++) {
      const rx = 4.0 + i * 0.8;
      serverGroup.add(box(rackMat, 0.7, 2.4, 0.7, rx, 1.2, -1.9));
      // lampu status hijau kecil (emissive HDR) — 3 baris per rak
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 2; c++) {
          const led = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.02),
            new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 3.0, 0.8) }));
          led.position.set(rx - 0.15 + c * 0.3, 0.6 + r * 0.7, -1.53);
          led.layers.set(3); serverGroup.add(led);
        }
      }
    }
    // layar diegetik "10^28" di dinding belakang (v3: y 2,65 — v2 di y 2,55
    // baris "ATOMS IN ONE HUMAN" tertutup puncak rak server).
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.5),
      new THREE.MeshLambertMaterial({ map: serverScreenTex() }));
    screen.position.set(6, 2.65, -2.36); serverGroup.add(screen);
    // lampu langit-langit server
    const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 1.1) });
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.04, 0.2), lampMat);
    lamp.position.set(6, 4.44, 0); lamp.layers.set(3); serverGroup.add(lamp);
  }

  // ---- DINDING PENGISI antar ruangan (supaya tidak ada void) ----
  {
    const fillMat = lam("tlFiller", () => ({ map: rep(corrWallTex(), 2, 1.2) }));
    // depan (z 2,4): x -6..-2,6 dan 2,6..3,4
    corridorGroup.add(box(fillMat, 3.4, 3.0, 0.08, -4.3, 1.5, 2.4));
    corridorGroup.add(box(fillMat, 0.8, 3.0, 0.08, 3.0, 1.5, 2.4));
    // belakang (z -2,4): x -6..-2,6 dan 2,6..3,4
    corridorGroup.add(box(fillMat, 3.4, 3.0, 0.08, -4.3, 1.5, -2.4));
    corridorGroup.add(box(fillMat, 0.8, 3.0, 0.08, 3.0, 1.5, -2.4));
    // atap di atas lab + optik (y 3,0) dan server (y 4,5), terlihat dari koridor atas
    const roofMat = lam("tlRoof", () => ({ color: "#5a5a58", roughness: 0.9 }));
    const roof1 = new THREE.Mesh(new THREE.PlaneGeometry(12.6, 4.8), roofMat);
    roof1.rotation.x = Math.PI / 2; roof1.position.set(-3.7, 3.02, 0); corridorGroup.add(roof1);
    const roof2 = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.8), roofMat);
    roof2.rotation.x = Math.PI / 2; roof2.position.set(6, 4.52, 0); corridorGroup.add(roof2);
  }

  // ---- KORIDOR (x -10..10, z 2,4..5,5, atrium 7 m) ----
  const neonStrips: THREE.Mesh[] = [];
  {
    const g = corridorGroup;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 3.1), corrFloorMat);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0.002, 3.95); floor.receiveShadow = true; g.add(floor);
    const far = new THREE.Mesh(new THREE.PlaneGeometry(20, 7), corrWallMat);
    far.position.set(0, 3.5, 5.49); far.rotation.y = Math.PI; far.receiveShadow = true; g.add(far);
    const ceilMat = lam("tlCorrCeil", () => ({ color: "#7a7a76", roughness: 0.9 }));
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(20, 3.1), ceilMat);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 6.99, 3.95); g.add(ceil);
    // jendela tinggi di dinding jauh (3 jendela, cahaya hangat masuk)
    const winMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.9, 1.2) });
    for (const wx of [-7, 0, 7]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), winMat);
      win.position.set(wx, 5.2, 5.47); win.rotation.y = Math.PI; win.layers.set(3); g.add(win);
      g.add(box(steelMat, 0.04, 1.2, 0.04, wx - 0.4, 5.2, 5.44));
      g.add(box(steelMat, 0.04, 1.2, 0.04, wx + 0.4, 5.2, 5.44));
      g.add(box(steelMat, 1.6, 0.04, 0.04, wx, 5.2, 5.44));
    }
    // pintu-pintu lab di dinding jauh (gelap, untuk kedalaman)
    for (const dx of [-8.5, -4.5, 4.5, 8.5]) {
      g.add(box(lam("tlFarDoor", () => ({ color: "#2e2e32", roughness: 0.8 })), 1.1, 2.2, 0.06, dx, 1.1, 5.44));
    }
    // strip neon hangat di langit-langit koridor (HDR — bloom)
    const neonMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.0, 1.3) });
    for (const nx of [-6, 0, 6]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.05, 0.25), neonMat);
      strip.position.set(nx, 6.9, 3.95); strip.layers.set(3);
      neonStrips.push(strip); g.add(strip);
      g.add(box(lam("tlNeonCase", () => ({ color: "#4a4a48" })), 2.3, 0.06, 0.3, nx, 6.95, 3.95));
    }
    // bangku koridor (kayu + besi)
    const wood = lam("tlBenchWood", () => ({ color: "#6a4a2a", roughness: 0.8 }));
    g.add(box(wood, 1.6, 0.06, 0.4, -3, 0.45, 5.2));
    g.add(box(wood, 1.6, 0.5, 0.06, -3, 0.75, 5.38));
    g.add(box(steelMat, 0.06, 0.45, 0.06, -3.7, 0.22, 5.2));
    g.add(box(steelMat, 0.06, 0.45, 0.06, -2.3, 0.22, 5.2));
  }

  // ---- BOLA FOTON (grup, diposisikan per frame di world.ts) ----
  const hand = buildPhotonOrb(0.09);
  const photonHand = hand.group;
  const photonGlow = hand.glow;
  photonHand.visible = false;
  labGroup.add(photonHand);
  const twinABuilt = buildPhotonOrb(0.06);
  const twinBBuilt = buildPhotonOrb(0.06);
  const twinA = twinABuilt.group;
  const twinB = twinBBuilt.group;
  twinA.visible = false; twinB.visible = false;
  // DUA BOLA KEMBAR (S4): posisi AWAL di sini; world.ts memosisikan ulang
  // tiap frame mengikuti Raka (rak.x ± 0,3, y 1,15, z rak.z - 0,6 — DI
  // BELAKANG Raka, di atas meja optik, mengapit badannya; v3).
  twinA.position.set(-0.3, 1.15, -1.6);
  twinB.position.set(0.3, 1.15, -1.6);
  labGroup.add(twinA, twinB);
  // benang cahaya di antara dua bola kembar (S4): KOTAK tipis sepanjang X
  // (v2: bukan silinder antar titik tetap — posisi + panjang diatur per frame
  // di world.ts mengikuti Raka; kedua bola selalu berbagi y/z).
  const twinBeam = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.03, 0.03),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 2.2, 3.4) }),
  );
  twinBeam.layers.set(3);
  twinBeam.visible = false;
  twinBeam.position.set(0, 1.15, -1.6);
  labGroup.add(twinBeam);
  // bola foton pedestal A/B (S5): melayang 0,2 m di atas piringan (y 1,35),
  // v2: z -1,0 mengikuti pedestal yang dipindah
  const pedABuilt = buildPhotonOrb(0.09);
  const pedBBuilt = buildPhotonOrb(0.09);
  const pedOrbA = pedABuilt.group;
  const pedOrbB = pedBBuilt.group;
  pedOrbA.position.set(-8.6, 1.35, -1.0);
  pedOrbB.position.set(-7.0, 1.35, -1.0);
  pedOrbA.visible = false; pedOrbB.visible = false;
  opticsGroup.add(pedOrbA, pedOrbB);

  // ---- ORBIT: Bumi + Micius + sinar uplink ----
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(25, 48, 32),
    new THREE.MeshLambertMaterial({ map: rep(earthTex(), 1, 1) }),
  );
  earth.position.set(40, -28, -95);
  earth.receiveShadow = true;
  orbitGroup.add(earth);
  const micius = buildMicius();
  micius.position.set(40, 6, -55);
  orbitGroup.add(micius);
  // sinar laser uplink dari permukaan Bumi (40,-11,8,-76) ke bawah badan
  // Micius (40,4,9,-55) — v2: radius 0,12 -> 0,05 (v1 setebal pilar dan
  // menembus badan satelit, still gate run 48540251342)
  const uplinkBeam = beam([40, -11.8, -76], [40, 4.9, -55], 0.05, [3.0, 0.6, 0.4]);
  orbitGroup.add(uplinkBeam);
  // starfield: 700 bintang di bola r 300-800 sekitar zona orbit
  const starGeo = new THREE.BufferGeometry();
  {
    const n = 700, pos = new Float32Array(n * 3);
    let seed = 12345;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < n; i++) {
      const th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1), r = 300 + rnd() * 500;
      pos[i * 3] = 40 + r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.6;
      pos[i * 3 + 2] = -60 + r * Math.sin(ph) * Math.sin(th);
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  }
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: new THREE.Color(1.6, 1.7, 2.0), size: 1.6, sizeAttenuation: false, fog: false,
  }));
  stars.layers.set(3);
  stars.visible = false;
  orbitGroup.add(stars);

  return {
    labGroup, opticsGroup, serverGroup, corridorGroup, orbitGroup,
    photonHand, photonGlow, twinA, twinB, twinBeam, pedOrbA, pedOrbB,
    pedestalA, pedestalB, neonStrips, earth, micius, uplinkBeam, stars,
  };
};
export const buildPrison = buildLab;
export const buildShip = buildLab;
