// Static scenery for Video 99 — "The Job Nobody Wants in Japan".
// SATU kantor Tokyo + SATU ruangan kosong dalam SATU dunia (hard cut antar
// shot, kamera tidak pernah meninggalkan zonanya):
// - OFFICE / KANTOR OPEN-PLAN (x -14..14, z -8..8): 6 meja + monitor +
//   kursi + tanaman + papan + dinding jendela besar (z -8) + jam dinding.
// - CORRIDOR / KORIDOR (x -8..8, z 10..13,5): lantai + pintu ganda 4,4 m
//   TERBUKA ke ruangan + plakat kuningan POLOS (tanpa huruf — anti cermin)
//   + tanaman + lampu.
// - ROOM / RUANGAN OIDASHIBEYA (x -5..5, z 13,5..21): dinding krem polos,
//   1 meja Tani + 6 meja holdout + kursi + jam dinding + jendela kecil +
//   kalender + buku hukum + amplop + tumpukan laporan. SENGAJA KOSONG —
//   kontras dengan kantor yang HARUS BANYAK.
// - FACTORY / PABRIK KASET (x -34..-18, z -8..8): mesin + gulungan magnetic
//   tape + rak kaset + shutter roller FREESTANDING (x -20, menutup di S3).
// - TOWERS / SKYLINE (z -45..-30): 3 menara berbeda (18/32/24 m, jendela
//   menyala) + bangunan pengisi — simbol Panasonic / NEC / Toshiba (S11).
// Anti-flicker: bidang lantai/dinding berjarak 0,05-0,1 m, tidak pernah
// koplanar. Perangap: ruangan HARUS terasa kosong; kantor HARUS BANYAK.
// BLOOM (pelajaran KapalShort 7 Des 2026): sumber cahaya HARUS HDR
// (warna > 1,0) supaya lolos threshold bloom 1,0 — lampu ruangan
// (2.0,1.4,0.7), sun disc (6.0,4.4,2.4), jendela sore (1.6,1.2,0.7).
import * as THREE from "three";
import { Batch, lam, Kit, Ray, boxGeo, V } from "./build";
import { rng, ctex, planks } from "./paint";

export type JapanOfficeSet = {
  officeGroup: THREE.Group; roomGroup: THREE.Group;
  factoryGroup: THREE.Group; corridorGroup: THREE.Group;
  towersGroup: THREE.Group; groundGroup: THREE.Group;
  shutterPanel: THREE.Mesh; shutterGroup: THREE.Group;
  envelope: THREE.Mesh; lawGroup: THREE.Group;
  calendarPages: THREE.Mesh[]; calendarBoard: THREE.Group;
  draggedChair: THREE.Group; reportStack: THREE.Group;
  roomLampCore: THREE.Mesh; windowGlow: THREE.Mesh;
};
export type RandomSet = JapanOfficeSet;

const M = (x: number, y: number, z: number, ry = 0) =>
  new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);

const box = (mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  return m;
};
const cyl = (mat: THREE.Material, rt: number, rb: number, h: number, x: number, y: number, z: number, seg = 12): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
};
const sph = (mat: THREE.Material, r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; m.receiveShadow = true;
  return m;
};
const cone = (mat: THREE.Material, r: number, h: number, x: number, y: number, z: number, seg = 16): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
};

/** Lantai pabrik: beton abu hangat sedang + bercak + nat + garis kuning
 *  jalur pejalan kaki (BUKAN lantai polos putih — v3 lantai beton terang
 *  #9aa0a6 tanpa tekstur tercuci putih di S2/S3, mean luminance 175-177,
 *  saturasi 0,07; perbaikan v4 8 Des 2026). */
const factoryFloorTex = () => ctex("jvFactoryFloor", 512, 512, (g, r) => {
  g.fillStyle = "#7d838b"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1200; i++) {
    g.fillStyle = ["#6d737b", "#8d939b", "#5d636b"][Math.floor(r() * 3)];
    g.globalAlpha = 0.2 + r() * 0.3;
    g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 3, 0, Math.PI * 2); g.fill();
  }
  g.globalAlpha = 1;
  // noda oli/aus (gelap, lembut) + goresan
  for (let i = 0; i < 24; i++) {
    g.fillStyle = "rgba(70,74,80,0.25)";
    g.beginPath(); g.ellipse(r() * 512, r() * 512, 12 + r() * 30, 8 + r() * 18, r() * 3, 0, Math.PI * 2); g.fill();
  }
  // nat ekspansi tiap 4 m (tekstur 512 px = 16 m)
  g.strokeStyle = "#5a6068"; g.lineWidth = 3;
  for (let i = 0; i <= 4; i++) {
    g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke();
    g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke();
  }
  // garis kuning jalur pejalan kaki (z ±3,5 m dari tengah lantai)
  g.fillStyle = "rgba(201,161,58,0.85)";
  g.fillRect(0, 143, 512, 7);
  g.fillRect(0, 362, 512, 7);
});
/** Karpet kantor abu-biru + bercak (BUKAN lantai polos bersih).
 *  v4 (8 Des 2026): dasar #8a94a8 -> #6f7a8e, bercak + garis lebih gelap —
 *  karpet lama tercuci putih di S10/S11a (mean 173, saturasi 0,15). */
const carpetTex = () => ctex("jvCarpet", 512, 512, (g, r) => {
  g.fillStyle = "#6f7a8e"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = ["#5f6a7d", "#7d889c", "#525d70"][Math.floor(r() * 3)];
    g.globalAlpha = 0.2 + r() * 0.3;
    g.beginPath(); g.arc(r() * 512, r() * 512, 1 + r() * 3, 0, Math.PI * 2); g.fill();
  }
  g.globalAlpha = 1;
  g.strokeStyle = "#525d70"; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke();
    g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke();
  }
});
/** Muka jam dinding: lingkaran putih + angka garis + jarum. */
const clockTex = () => ctex("jvClock", 256, 256, (g) => {
  g.fillStyle = "#f7f5ef"; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = 6;
  g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = "#37474F"; g.lineWidth = 5;
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    g.beginPath();
    g.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100);
    g.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); g.stroke();
  }
  g.strokeStyle = "#1a1a22"; g.lineWidth = 7; g.lineCap = "round";
  g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 62); g.stroke(); // jarum jam (12)
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(128, 128); g.lineTo(178, 150); g.stroke(); // jarum menit (4)
  g.fillStyle = "#C62828";
  g.beginPath(); g.arc(128, 128, 8, 0, Math.PI * 2); g.fill();
});
/** Kalender dinding: kertas krem + grid + kotak merah (hari ini). */
const calendarTex = () => ctex("jvCal", 256, 340, (g) => {
  g.fillStyle = "#FFFDE7"; g.fillRect(0, 0, 256, 340);
  g.strokeStyle = "#241726"; g.lineWidth = 5; g.strokeRect(4, 4, 248, 332);
  g.fillStyle = "#C62828"; g.fillRect(4, 4, 248, 52);
  g.fillStyle = "#FFFDE7"; g.font = "bold 34px sans-serif"; g.textAlign = "center";
  g.fillText("2012", 128, 42);
  g.strokeStyle = "#78909C"; g.lineWidth = 2;
  for (let i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(12, 70 + i * 46); g.lineTo(244, 70 + i * 46); g.stroke(); }
  for (let j = 0; j <= 7; j++) { g.beginPath(); g.moveTo(12 + j * 33, 70); g.lineTo(12 + j * 33, 300); g.stroke(); }
  g.strokeStyle = "#C62828"; g.lineWidth = 4;
  g.beginPath(); g.roundRect(78, 116, 33, 46, 4); g.stroke();
});

/** Tekstur jendela menara: kotak menyala acak (pola build.ts windowTex). */
const towerTex = (key: string, base: string, lit: string) => ctex(key, 256, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 512);
  for (let row = 0; row < 16; row++) for (let col = 0; col < 8; col++) {
    const on = r() < 0.55;
    g.fillStyle = on ? lit : "rgba(20,24,34,0.85)";
    g.fillRect(14 + col * 30, 16 + row * 30, 18, 20);
  }
});
/** Satu menara skyline: kotak bertekstur + atap + (opsional) antena.
 *  (build.ts skyTower tidak diekspor — implementasi lokal yang sama.) */
const tower = (b: Batch, x: number, z: number, w: number, d: number, h: number, base: string, lit: string, spire: boolean) => {
  const m = lam("jvTower" + base.replace("#", ""), () => ({ map: towerTex("jvWin" + base.replace("#", ""), base, lit) }));
  const roofM = lam("jvRoof", () => ({ color: "#3a3230" }));
  b.add(boxGeo(V(x - w / 2, 0, z - d / 2), V(x + w / 2, h, z + d / 2), 1), m);
  b.add(boxGeo(V(x - w / 2 - 0.2, h, z - d / 2 - 0.2), V(x + w / 2 + 0.2, h + 0.4, z + d / 2 + 0.2)), roofM);
  if (spire) {
    const steel = lam("jvSteelSpire", () => ({ color: "#4a4a52" }));
    b.add(new THREE.CylinderGeometry(0.12, 0.3, 3.2, 8), steel, new THREE.Matrix4().makeTranslation(x, h + 1.8, z));
    b.add(new THREE.BoxGeometry(0.3, 0.3, 0.3), lam("jvTip", () => ({ color: "#ff5040" })), new THREE.Matrix4().makeTranslation(x, h + 3.5, z));
  }
};

/** Meja kantor lengkap: papan + 4 kaki + monitor + keyboard + kertas + kursi. */
const deskSet = (parent: THREE.Group, x: number, z: number, ry: number, deskM: THREE.Material, darkM: THREE.Material, screenM: THREE.Material, paperM: THREE.Material, chairM: THREE.Material) => {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  g.add(box(deskM, 1.8, 0.08, 0.9, 0, 0.74, 0));
  for (const [lx, lz] of [[-0.8, -0.38], [0.8, -0.38], [-0.8, 0.38], [0.8, 0.38]] as const)
    g.add(box(darkM, 0.07, 0.74, 0.07, lx, 0.37, lz));
  // monitor: layar gelap + tiang + alas
  g.add(box(darkM, 0.5, 0.32, 0.04, 0, 1.05, -0.2));
  g.add(box(screenM, 0.46, 0.28, 0.02, 0, 1.05, -0.18));
  g.add(box(darkM, 0.05, 0.18, 0.05, 0, 0.86, -0.2));
  g.add(box(darkM, 0.3, 0.03, 0.2, 0, 0.78, -0.2));
  // keyboard + kertas
  g.add(box(darkM, 0.45, 0.03, 0.16, 0, 0.79, 0.12));
  g.add(box(paperM, 0.3, 0.015, 0.22, 0.55, 0.79, 0.1, 0.2));
  g.add(box(paperM, 0.3, 0.015, 0.22, -0.55, 0.79, 0.05, -0.3));
  // kursi: dudukan + sandaran + 4 kaki
  g.add(box(chairM, 0.5, 0.07, 0.5, 0, 0.46, 0.62));
  g.add(box(chairM, 0.5, 0.55, 0.07, 0, 0.78, 0.86));
  for (const [lx, lz] of [[-0.2, 0.42], [0.2, 0.42], [-0.2, 0.82], [0.2, 0.82]] as const)
    g.add(box(darkM, 0.05, 0.46, 0.05, lx, 0.23, lz));
  parent.add(g);
  return g;
};
/** Tanaman pot: pot terakota + 3 bola dedaunan (bulat, berlapis — standar es puter). */
const plantSet = (parent: THREE.Group, x: number, z: number, potM: THREE.Material, leafM: THREE.Material, leafM2: THREE.Material, s = 1) => {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.scale.setScalar(s);
  g.add(cyl(potM, 0.22, 0.16, 0.35, 0, 0.18, 0, 12));
  g.add(sph(leafM, 0.3, 0, 0.6, 0));
  g.add(sph(leafM2, 0.22, 0.2, 0.78, 0.1));
  g.add(sph(leafM, 0.2, -0.18, 0.8, -0.08));
  parent.add(g);
  return g;
};
/** Kursi sederhana (untuk ruangan + window-seat): dudukan + sandaran + kaki. */
const chairSet = (parent: THREE.Group, x: number, z: number, ry: number, woodM: THREE.Material): THREE.Group => {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  g.add(box(woodM, 0.5, 0.06, 0.5, 0, 0.45, 0));
  // Sandaran RENDAH (puncak 0,90 m, bukan 1,35 m): sandaran tinggi menutupi
  // karakter duduk dari kamera selatan — still S7/S8/S12 v1 hanya puncak
  // kepala Tani/pekerja yang terlihat + amplop S8 tertutup kursi. Kepala
  // duduk (1,10 m) + torso kini terbaca di atas sandaran.
  g.add(box(woodM, 0.5, 0.45, 0.06, 0, 0.675, -0.24));
  for (const [lx, lz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]] as const)
    g.add(box(woodM, 0.06, 0.45, 0.06, lx, 0.22, lz));
  parent.add(g);
  return g;
};

export const buildJapanOffice = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): JapanOfficeSet => {
  const b = new Batch(), r = rng(7);
  void kit; void rays; void r;
  // ---- materials (keys prefixed "jv" — lam() caches globally) ----
  const carpetM = lam("jvCarpet", () => ({ map: carpetTex() }));
  const woodFloorM = lam("jvWoodFloor", () => ({ map: planks() }));
  // v4 (8 Des 2026): beton #9aa0a6 -> #7e8791 — beton lama tanpa tekstur
  // tercuci putih di S2/S3 + tanah luar S10/S11 (mean 175-177, sat 0,07).
  const concreteM = lam("jvConcrete", () => ({ color: "#7e8791" }));
  const factoryFloorM = lam("jvFactoryFloor", () => ({ map: factoryFloorTex() }));
  const wallCreamM = lam("jvWallCream", () => ({ color: "#efe8d8" }));
  // v4 (8 Des 2026): dinding kantor #dde3ea -> #bcc8d6 — dinding lama
  // hampir putih di S10/S11a (mean 173, saturasi 0,15).
  const wallOfficeM = lam("jvWallOffice", () => ({ color: "#bcc8d6" }));
  const wallWhiteM = lam("jvWallWhite", () => ({ color: "#f5f2ea" }));
  const deskM = lam("jvDesk", () => ({ color: "#a08055" }));
  const deskDarkM = lam("jvDeskDark", () => ({ color: "#5d4037" }));
  const screenM = lam("jvScreen", () => ({ color: "#1a2530" }));
  const paperM = lam("jvPaper", () => ({ color: "#FFFDE7" }));
  const chairM = lam("jvChair", () => ({ color: "#37474F" }));
  const woodM = lam("jvWood", () => ({ map: planks() }));
  const steelM = lam("jvSteel", () => ({ color: "#546E7A" }));
  const steelDarkM = lam("jvSteelDark", () => ({ color: "#37474F" }));
  const machineM = lam("jvMachine", () => ({ color: "#7a8a99" }));
  const machineM2 = lam("jvMachine2", () => ({ color: "#5a6a7a" }));
  const tapeM = lam("jvTape", () => ({ color: "#1a1a22" }));
  const cassetteM = lam("jvCassette", () => ({ color: "#2e2a36" }));
  const cassetteM2 = lam("jvCassette2", () => ({ color: "#8c3b4a" }));
  const boxM = lam("jvBox", () => ({ color: "#c9a86a" }));
  const potM = lam("jvPot", () => ({ color: "#b5653f" }));
  const leafM = lam("jvLeaf", () => ({ color: "#4c9a37" }));
  const leafM2 = lam("jvLeaf2", () => ({ color: "#69b545" }));
  const glassM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.75, 0.9, 1.0), transparent: true, opacity: 0.28, depthWrite: false });
  const brassM = lam("jvBrass", () => ({ color: "#c9a227" }));
  const envelopeM = lam("jvEnvelope", () => ({ color: "#FFF8E1" }));
  const lawBookM = lam("jvLawBook", () => ({ color: "#5d1a1a" }));
  const lawBookM2 = lam("jvLawBook2", () => ({ color: "#FFFDE7" }));
  const gavelM = lam("jvGavel", () => ({ color: "#6D4C41" }));
  const shutterM = lam("jvShutter", () => ({ color: "#74808e" }));
  const shutterDarkM = lam("jvShutterDark", () => ({ color: "#5a6470" }));
  // HDR light sources (bloom threshold 1,0 — warna HARUS > 1,0)
  const lampM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.4, 0.7) });
  const windowGlowM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.2, 0.7) });

  const officeGroup = new THREE.Group();
  const roomGroup = new THREE.Group();
  const factoryGroup = new THREE.Group();
  const corridorGroup = new THREE.Group();
  const towersGroup = new THREE.Group();
  const groundGroup = new THREE.Group();
  root.add(officeGroup, roomGroup, factoryGroup, corridorGroup, towersGroup, groundGroup);

  // ================= GROUND (tanah luar + lantai dasar besar) =================
  {
    const g = new THREE.Mesh(new THREE.PlaneGeometry(160, 110), concreteM);
    g.rotation.x = -Math.PI / 2; g.position.set(-10, -0.02, -5); g.receiveShadow = true;
    groundGroup.add(g);
  }

  // ================= OFFICE (kantor open-plan — HARUS BANYAK) =================
  {
    // lantai karpet
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(28, 16), carpetM);
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0); fl.receiveShadow = true;
    officeGroup.add(fl);
    // dinding jendela besar (z -8): pilar + 3 bukaan kaca lebar + ambang
    officeGroup.add(box(wallOfficeM, 1.2, 3.2, 0.25, -13.4, 1.6, -8));
    officeGroup.add(box(wallOfficeM, 1.2, 3.2, 0.25, 13.4, 1.6, -8));
    officeGroup.add(box(wallOfficeM, 1.0, 3.2, 0.25, -4.7, 1.6, -8));
    officeGroup.add(box(wallOfficeM, 1.0, 3.2, 0.25, 4.7, 1.6, -8));
    officeGroup.add(box(wallOfficeM, 28, 0.5, 0.25, 0, 3.0, -8)); // lis atas
    officeGroup.add(box(wallOfficeM, 28, 0.4, 0.25, 0, 0.2, -8)); // lis bawah
    // kaca jendela (3 panel besar) + tiang tengah tiap panel
    for (const cx of [-9, 0, 9] as const) {
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 2.4), glassM);
      gl.position.set(cx, 1.6, -8); gl.layers.set(0);
      officeGroup.add(gl);
      officeGroup.add(box(wallOfficeM, 0.12, 2.4, 0.1, cx, 1.6, -8));
    }
    // dinding samping + belakang (kantor selatan terbuka ke koridor — tanpa dinding z 8)
    officeGroup.add(box(wallOfficeM, 0.25, 3.2, 16, -14, 1.6, 0));
    officeGroup.add(box(wallOfficeM, 0.25, 3.2, 16, 14, 1.6, 0));
    // 6 meja open-plan (grid x -10/-2/6, z -1/4) + kursi + monitor
    for (const [dx, dz] of [[-10, -1], [-2, -1], [6, -1], [-10, 4], [-2, 4], [6, 4]] as const)
      deskSet(officeGroup, dx, dz, 0, deskM, deskDarkM, screenM, paperM, chairM);
    // deret kursi window-seat (7 kursi sepanjang jendela, menghadap utara)
    for (let k = 0; k < 7; k++) chairSet(officeGroup, -7.5 + k * 2.5, -7.2, Math.PI, chairM);
    // tanaman: 6 pot di sudut + sepanjang dinding
    plantSet(officeGroup, -13, -6.5, potM, leafM, leafM2, 1.2);
    plantSet(officeGroup, 13, -6.5, potM, leafM, leafM2, 1.1);
    plantSet(officeGroup, -13, 6.5, potM, leafM, leafM2, 1.0);
    plantSet(officeGroup, 13, 6.5, potM, leafM, leafM2, 1.3);
    plantSet(officeGroup, -7, 7, potM, leafM, leafM2, 0.9);
    plantSet(officeGroup, 7, 7, potM, leafM, leafM2, 0.9);
    // whiteboard + papan buletin di dinding timur
    officeGroup.add(box(wallWhiteM, 0.06, 1.4, 2.4, 13.85, 1.7, -2));
    officeGroup.add(box(lawBookM2, 0.03, 1.0, 1.8, 13.82, 1.7, -2));
    officeGroup.add(box(paperM, 0.04, 1.2, 1.6, 13.85, 1.7, 2.5));
    // jam dinding kantor (muka jam bertekstur)
    {
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.35, 32),
        new THREE.MeshBasicMaterial({ map: clockTex(), transparent: false }));
      face.position.set(-13.85, 2.2, 4); face.rotation.y = Math.PI / 2;
      officeGroup.add(face);
    }
    // lampu gantung kantor: 4 panel putih + inti HDR hangat (bloom)
    for (const [lx, lz] of [[-7, -4], [7, -4], [-7, 4], [7, 4]] as const) {
      officeGroup.add(box(wallWhiteM, 1.2, 0.08, 0.4, lx, 3.0, lz));
      const core = box(lampM, 1.0, 0.04, 0.3, lx, 2.96, lz);
      core.castShadow = false;
      officeGroup.add(core);
    }
    // tumpukan kotak arsip di sudut
    officeGroup.add(box(boxM, 0.7, 0.5, 0.7, -12.5, 0.25, -3, 0.2));
    officeGroup.add(box(boxM, 0.6, 0.45, 0.6, -12.5, 0.72, -3, 0.5));
    officeGroup.add(box(boxM, 0.7, 0.5, 0.7, 12.5, 0.25, 3, -0.3));
  }

  // ================= CORRIDOR (koridor ke ruangan) =================
  {
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 3.5), woodFloorM);
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.01, 11.75); fl.receiveShadow = true;
    corridorGroup.add(fl);
    // dinding koridor utara (di kiri-kanan pintu) + kusen pintu ganda 4,4 m
    // v3 F7: bukaan dilebarkan dari 2,4 m (±1,2) ke 4,4 m (±2,2) — bukaan
    // 2,4 m menutupi holdout S7 (sinar kamera ke holdout ±1,5 sudah
    // menyentuh kusen ±1,25); kini kusen di luar frame S7.
    corridorGroup.add(box(wallCreamM, 5.8, 3.0, 0.2, -5.1, 1.5, 13.5));
    corridorGroup.add(box(wallCreamM, 5.8, 3.0, 0.2, 5.1, 1.5, 13.5));
    corridorGroup.add(box(wallCreamM, 4.4, 0.5, 0.2, 0, 2.75, 13.5)); // lis atas pintu
    corridorGroup.add(box(deskDarkM, 0.1, 2.5, 0.14, -2.25, 1.25, 13.5)); // kusen kiri
    corridorGroup.add(box(deskDarkM, 0.1, 2.5, 0.14, 2.25, 1.25, 13.5)); // kusen kanan
    // daun pintu TERBUKA (menempel di dinding ruangan, tidak menutup jalan)
    corridorGroup.add(box(deskM, 0.08, 2.4, 1.15, -2.35, 1.2, 14.1, 0));
    corridorGroup.add(box(deskM, 0.08, 2.4, 1.15, 2.35, 1.2, 14.1, 0));
    // plakat kuningan POLOS di samping pintu (tanpa huruf — anti cermin)
    corridorGroup.add(box(brassM, 0.5, 0.18, 0.03, 3.0, 1.7, 13.38));
    // tanaman koridor + lampu gantung
    plantSet(corridorGroup, -7, 12.8, potM, leafM, leafM2, 1.1);
    plantSet(corridorGroup, 7, 12.8, potM, leafM, leafM2, 1.1);
    for (const lx of [-4, 0, 4] as const) {
      corridorGroup.add(box(wallWhiteM, 1.0, 0.08, 0.35, lx, 2.9, 11.75));
      const core = box(lampM, 0.85, 0.04, 0.28, lx, 2.86, 11.75);
      core.castShadow = false;
      corridorGroup.add(core);
    }
    // bingkai gambar di dinding koridor
    for (const fx of [-5.5, 5.5] as const) {
      corridorGroup.add(box(deskDarkM, 0.9, 1.2, 0.05, fx, 1.8, 13.4));
      corridorGroup.add(box(leafM2, 0.75, 1.05, 0.03, fx, 1.8, 13.36));
    }
  }

  // ================= ROOM (ruangan oidashibeya — SENGAJA KOSONG) =================
  let envelope: THREE.Mesh;
  let lawGroup: THREE.Group;
  let draggedChair: THREE.Group;
  let reportStack: THREE.Group;
  let roomLampCore: THREE.Mesh;
  let windowGlow: THREE.Mesh;
  const calendarPages: THREE.Mesh[] = [];
  let calendarBoard: THREE.Group;
  {
    // lantai kayu terang
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 7.5), woodFloorM);
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.02, 17.25); fl.receiveShadow = true;
    roomGroup.add(fl);
    // dinding krem polos: utara (z 21) + barat (x -5) + timur (x 5) + selatan
    // (z 13,5, kiri-kanan pintu 2,4 m) — dinding selatan ganda dengan koridor
    // (offset 0,06 supaya tidak koplanar).
    roomGroup.add(box(wallCreamM, 10, 3.0, 0.2, 0, 1.5, 21));
    roomGroup.add(box(wallCreamM, 0.2, 3.0, 7.5, -5, 1.5, 17.25));
    roomGroup.add(box(wallCreamM, 0.2, 3.0, 7.5, 5, 1.5, 17.25));
    roomGroup.add(box(wallCreamM, 2.8, 3.0, 0.2, -3.6, 1.5, 13.56));
    roomGroup.add(box(wallCreamM, 2.8, 3.0, 0.2, 3.6, 1.5, 13.56));
    roomGroup.add(box(wallCreamM, 4.4, 0.5, 0.2, 0, 2.75, 13.56));
    // jendela kecil di dinding utara + cahaya hangat (glow HDR sore)
    roomGroup.add(box(wallCreamM, 1.6, 0.12, 0.24, 0, 2.6, 21));
    roomGroup.add(box(wallCreamM, 0.12, 1.4, 0.24, -0.85, 1.9, 21));
    roomGroup.add(box(wallCreamM, 0.12, 1.4, 0.24, 0.85, 1.9, 21));
    roomGroup.add(box(wallCreamM, 1.6, 0.12, 0.24, 0, 1.2, 21));
    windowGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.3), windowGlowM);
    windowGlow.position.set(0, 1.9, 20.88); windowGlow.rotation.y = Math.PI;
    windowGlow.castShadow = false;
    roomGroup.add(windowGlow);
    // meja TANI (0,17,5) + kursi (selatan, menghadap utara/jendela)
    roomGroup.add(box(deskM, 1.4, 0.08, 0.8, 0, 0.74, 17.5));
    for (const [lx, lz] of [[-0.6, 17.15], [0.6, 17.15], [-0.6, 17.85], [0.6, 17.85]] as const)
      roomGroup.add(box(deskDarkM, 0.07, 0.74, 0.07, lx, 0.37, lz));
    chairSet(roomGroup, 0, 16.6, 0, chairM);
    // 6 meja holdout kecil + kursi (posisi = holdouts_pos story.ts v3:
    // 3 baris ±1,5 z15,5 / ±2,0 z17,5 / ±2,8 z19,5 — utuh lewat pintu 4,4 m)
    for (const [hx, hz] of [[-1.5, 15.5], [1.5, 15.5], [-2.0, 17.5], [2.0, 17.5], [-2.8, 19.5], [2.8, 19.5]] as const) {
      roomGroup.add(box(deskM, 1.1, 0.07, 0.7, hx, 0.72, hz));
      for (const [lx, lz] of [[-0.45, -0.28], [0.45, -0.28], [-0.45, 0.28], [0.45, 0.28]] as const)
        roomGroup.add(box(deskDarkM, 0.06, 0.72, 0.06, hx + lx, 0.36, hz + lz));
      // kursi holdout di sisi selatan meja (menghadap utara — punggung ke kamera S7? tidak:
      // kamera S7 dari selatan, holdout menghadap selatan/kamera -> kursi di utara meja)
      chairSet(roomGroup, hx, hz + 0.75, Math.PI, chairM);
      // koran/buku di tiap meja holdout
      roomGroup.add(box(paperM, 0.3, 0.02, 0.22, hx + 0.2, 0.77, hz, 0.2));
    }
    // jam dinding ruangan (muka jam bertekstur, di dinding utara)
    {
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.4, 32),
        new THREE.MeshBasicMaterial({ map: clockTex(), transparent: false }));
      face.position.set(-1.5, 2.2, 20.88); face.rotation.y = Math.PI;
      roomGroup.add(face);
    }
    // kalender dinding UTARA + 2 halaman yang JATUH di S13
    // (v1: dinding barat x -4,88 — edge-on + di luar frame S13; v2: dinding
    // utara x 2,0 — menghadap kamera S13, terlihat penuh.)
    calendarBoard = new THREE.Group();
    calendarBoard.position.set(2.0, 1.9, 20.82);
    {
      const board = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.72),
        new THREE.MeshBasicMaterial({ map: calendarTex(), transparent: false }));
      board.rotation.y = Math.PI;
      calendarBoard.add(board);
    }
    roomGroup.add(calendarBoard);
    for (let k = 0; k < 2; k++) {
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.65),
        new THREE.MeshBasicMaterial({ map: calendarTex(), transparent: false, side: THREE.DoubleSide }));
      pg.position.set(2.0, 1.9 - k * 0.02, 20.76 - k * 0.05);
      pg.rotation.y = Math.PI;
      pg.castShadow = false;
      roomGroup.add(pg);
      calendarPages.push(pg);
    }
    // lampu ruangan: panel + inti HDR hangat
    roomGroup.add(box(wallWhiteM, 1.0, 0.08, 0.4, 0, 2.9, 17.5));
    roomLampCore = box(lampM, 0.85, 0.04, 0.3, 0, 2.86, 17.5);
    roomLampCore.castShadow = false;
    roomGroup.add(roomLampCore);
    // AMPLOP severance (S8): di meja, digeser manajer ke arah Tani
    envelope = box(envelopeM, 0.34, 0.02, 0.24, 0.35, 0.8, 18.0, 0.15);
    roomGroup.add(envelope);
    // BUKU HUKUM + palu + timbangan (S9 macro, di meja Tani)
    lawGroup = new THREE.Group();
    lawGroup.position.set(0, 0.78, 17.5);
    lawGroup.add(box(lawBookM, 0.42, 0.09, 0.3, 0, 0.045, 0, 0.1));
    lawGroup.add(box(lawBookM2, 0.38, 0.02, 0.26, 0, 0.095, 0, 0.1));
    lawGroup.add(box(lawBookM, 0.36, 0.07, 0.26, 0.02, 0.13, -0.02, -0.08));
    // palu hakim: gagang + kepala TERBARING di meja (sumbu horizontal)
    const gavelHandle = cyl(gavelM, 0.025, 0.025, 0.3, 0.35, 0.03, 0.12, 8);
    gavelHandle.rotation.x = Math.PI / 2;
    const gavelHead = cyl(gavelM, 0.06, 0.06, 0.12, 0.35, 0.04, 0.3, 10);
    gavelHead.rotation.x = Math.PI / 2;
    lawGroup.add(gavelHandle, gavelHead);
    // timbangan: tiang + palang + 2 piring — v3 F6: piring SEBELUMNYA
    // melayang (puncak piring y0,295, bawah palang y0,34 — celah 4,5 cm
    // tanpa sambungan, terbaca menggantung di udara di macro S9). Kini
    // 2 batang penghubung baja dari palang turun ke tiap piring.
    lawGroup.add(cyl(steelM, 0.02, 0.03, 0.35, -0.35, 0.18, 0.05, 8));
    lawGroup.add(box(steelM, 0.4, 0.02, 0.02, -0.35, 0.35, 0.05));
    lawGroup.add(cyl(steelM, 0.008, 0.008, 0.06, -0.53, 0.32, 0.05, 6));
    lawGroup.add(cyl(steelM, 0.008, 0.008, 0.06, -0.17, 0.32, 0.05, 6));
    lawGroup.add(cyl(steelM, 0.09, 0.06, 0.03, -0.53, 0.28, 0.05, 12));
    lawGroup.add(cyl(steelM, 0.09, 0.06, 0.03, -0.17, 0.28, 0.05, 12));
    roomGroup.add(lawGroup);
    // TUMPUKAN LAPORAN harian (S13): 5 lembar bertumpuk di meja
    reportStack = new THREE.Group();
    reportStack.position.set(-0.45, 0.78, 17.5);
    for (let k = 0; k < 5; k++)
      reportStack.add(box(paperM, 0.3, 0.012, 0.22, 0, 0.006 + k * 0.013, 0, 0.05 * k));
    roomGroup.add(reportStack);
    // KURSI KEDUA yang diseret (S10): cadangan di dinding timur
    draggedChair = chairSet(roomGroup, 1.5, 16, -0.4, chairM);
  }

  // ================= FACTORY (pabrik kaset — HARUS BANYAK) =================
  let shutterPanel: THREE.Mesh;
  const shutterGroup = new THREE.Group();
  {
    // v4: lantai pabrik bertekstur (factoryFloorTex), bukan beton polos.
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), factoryFloorM);
    fl.rotation.x = -Math.PI / 2; fl.position.set(-26, -0.01, 0); fl.receiveShadow = true;
    factoryGroup.add(fl);
    // 4 mesin besar: badan + gulungan tape di atas + pipa
    for (const [mx, mz] of [[-30, -5], [-22, -5], [-30, 5], [-22, 5]] as const) {
      factoryGroup.add(box(machineM, 2.2, 2.0, 1.4, mx, 1.0, mz));
      factoryGroup.add(box(machineM2, 2.0, 0.3, 1.2, mx, 2.1, mz));
      factoryGroup.add(cyl(tapeM, 0.45, 0.45, 0.25, mx - 0.5, 2.4, mz, 16));
      factoryGroup.add(cyl(tapeM, 0.45, 0.45, 0.25, mx + 0.5, 2.4, mz, 16));
      factoryGroup.add(cyl(steelM, 0.08, 0.08, 1.2, mx, 2.8, mz - 0.4, 8));
    }
    // gulungan magnetic tape berdiri (6 buah, berjejer)
    for (let k = 0; k < 6; k++) {
      const rx = -32 + k * 2.2, rz = -0.5 + (k % 2) * 1.0;
      factoryGroup.add(cyl(tapeM, 0.55, 0.55, 0.3, rx, 0.15, rz, 20));
      factoryGroup.add(cyl(steelM, 0.12, 0.12, 0.34, rx, 0.15, rz, 10));
    }
    // rak kaset: 3 rak + ratusan kaset kecil (kotak warna-warni, berlapis)
    for (const [sx, sz] of [[-33, -7], [-19, -7], [-33, 7]] as const) {
      factoryGroup.add(box(steelDarkM, 4.5, 0.08, 0.8, sx, 0.04, sz));
      for (let lvl = 0; lvl < 4; lvl++) {
        factoryGroup.add(box(steelDarkM, 4.5, 0.06, 0.8, sx, 0.6 + lvl * 0.55, sz));
        for (let c = 0; c < 12; c++) {
          const col = [cassetteM, cassetteM2, machineM2][(c + lvl) % 3];
          factoryGroup.add(box(col, 0.32, 0.42, 0.5, sx - 2.0 + c * 0.36, 0.85 + lvl * 0.55, sz, 0));
        }
      }
    }
    // conveyor belt + kotak barang (pekerja keluar membawa kotak)
    factoryGroup.add(box(steelDarkM, 6, 0.15, 1.0, -26, 0.8, 3.5));
    factoryGroup.add(box(machineM, 6, 0.7, 0.9, -26, 0.4, 3.5));
    for (const [bx, bz] of [[-24, 1.5], [-22.5, 2.2], [-27, 1.8]] as const)
      factoryGroup.add(box(boxM, 0.6, 0.45, 0.6, bx, 0.22, bz, 0.4));
    // Prop lantai tambahan di area depan (z 5..6) + utara (z -5,8) — still S3
    // v1 lantai tengah-bawah kosong putih; jalur pekerja keluar (z -3..3)
    // TIDAK boleh terhalang, jadi prop hanya di luar jalur itu.
    factoryGroup.add(box(boxM, 0.6, 0.45, 0.6, -25, 0.22, 5.8, 0.3));
    factoryGroup.add(box(boxM, 0.55, 0.4, 0.55, -19.5, 0.2, 5.5, -0.2));
    factoryGroup.add(cyl(tapeM, 0.55, 0.55, 0.3, -26, 0.15, -5.8, 20));
    factoryGroup.add(cyl(steelM, 0.12, 0.12, 0.34, -26, 0.15, -5.8, 10));
    // SHUTTER roller freestanding (x -20, z -3..3): tiang + housing + panel
    shutterGroup.position.set(-20, 0, 0);
    shutterGroup.add(box(shutterDarkM, 0.25, 3.6, 0.25, 0, 1.8, -3.1));
    shutterGroup.add(box(shutterDarkM, 0.25, 3.6, 0.25, 0, 1.8, 3.1));
    shutterGroup.add(box(shutterDarkM, 0.3, 0.4, 6.6, 0, 3.5, 0));
    shutterPanel = box(shutterM, 0.15, 3.2, 6.2, 0, 3.4, 0);
    // garis-garis shutter (bilah horizontal) — ANAK PANEL supaya ikut turun
    for (let k = 0; k < 8; k++) {
      const slat = box(shutterDarkM, 0.17, 0.05, 6.2, 0, -1.4 + k * 0.4, 0);
      slat.castShadow = false;
      shutterPanel.add(slat);
    }
    shutterGroup.add(shutterPanel);
    factoryGroup.add(shutterGroup);
    // dinding pabrik barat + utara (rendah, supaya kamera high bisa melihat)
    factoryGroup.add(box(concreteM, 0.3, 3.4, 16, -34, 1.7, 0));
    factoryGroup.add(box(concreteM, 16, 3.4, 0.3, -26, 1.7, -8));
    factoryGroup.add(box(concreteM, 16, 3.4, 0.3, -26, 1.7, 8));
  }

  // ================= TOWERS (skyline Tokyo — 3 menara + pengisi) =================
  {
    const tb = new Batch();
    // 3 menara HERO (dari TOWERS story.ts — posisi/ukuran sama persis)
    tower(tb, -8, -38, 6, 6, 18, "#5a6a7a", "#ffd98a", false);
    tower(tb, 0, -42, 8, 8, 32, "#3f4a5a", "#ffe9b0", true);
    tower(tb, 8, -36, 6, 6, 24, "#6a5a4a", "#ffd98a", false);
    // bangunan pengisi skyline (padat, rapi)
    tower(tb, -24, -40, 6, 6, 12, "#4a5a6a", "#ffd98a", false);
    tower(tb, 24, -40, 6, 6, 15, "#5a4a3a", "#ffd98a", false);
    tower(tb, -18, -48, 7, 7, 10, "#3a4a5a", "#ffe9b0", false);
    tower(tb, 18, -48, 8, 8, 11, "#4a3a4a", "#ffd98a", false);
    tb.build(towersGroup, true);
    // jalan + lampu jalan di kaki menara (detail foreground skyline)
    towersGroup.add(box(concreteM, 60, 0.1, 4, 0, 0.02, -30));
    for (let k = 0; k < 6; k++) {
      const lx = -25 + k * 10;
      towersGroup.add(cyl(steelDarkM, 0.06, 0.06, 3.2, lx, 1.6, -28, 8));
      towersGroup.add(sph(lampM, 0.14, lx, 3.3, -28));
    }
  }

  // b.flush() — Batch utama tidak dipakai (tiap grup punya Batch sendiri);
  // pastikan tidak ada geometri tertinggal.
  void b;

  return {
    officeGroup, roomGroup, factoryGroup, corridorGroup,
    towersGroup, groundGroup,
    shutterPanel, shutterGroup,
    envelope, lawGroup,
    calendarPages, calendarBoard,
    draggedChair, reportStack,
    roomLampCore, windowGlow,
  };
};
