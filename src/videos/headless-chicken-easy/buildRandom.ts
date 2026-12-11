// Static scenery for The Chicken That Lived 18 Months Without a Head — Video 121.
// SATU peternakan Fruita, Colorado 1945 dalam SATU dunia statis (buildBush):
// - HALAMAN UTAMA (pusat 0,0,0): tanah cokelat bertekstur + rumput berbilah
//   BANYAK (InstancedMesh, ~4000 bilah) + rumah petani putih + lumbung merah
//   + kandang ayam kayu + balok potong + pagar + jerami + batu tersebar.
// - LADANG JAGUNG (z -8..-12): barisan tanaman jagung hijau.
// - POHON COTTONWOOD (12 pohon): batang abu-cokelat + tajuk hijau bulat
//   berlapis — radius 8-20 m. PEGUNUNGAN ROCKY jauh (bola pipih biru-abu).
// - SIDESHOW (pusat -9,0,0): tenda garis merah-putih + loket tiket + papan
//   "MIKE THE HEADLESS CHICKEN" + meja ilmuwan + MODEL OTAK AYAM (profil
//   kepala ayam terpotong + otak merah muda + batang otak + label) + bunting.
// - MOTEL PHOENIX (pusat 9,0,0): fasad motel + pintu + jendela hangat +
//   papan neon "MOTEL" (HDR, bloom malam) + anak tangga + spuit tertinggal.
// - MIKE 3D (ref mike-headless-chicken-life-1945.jpg + wyandotte-golden-
//   laced-hen.jpg): ayam Wyandotte TANPA KEPALA — badan berbulu putih/
//   keemasan, leher buntung (tutup luka merah muda), sayap, kaki kuning,
//   ekor; berjalan + mematuk + mencoba berkokok. Grup dianimasikan per frame
//   di world.ts (mikeAt + waddle bob + neck bob/peck/choke).
// - PROP 3D (ref-photos/): KAPAK (axe-felling-single-bit.jpg), PIPET KACA
//   (eyedropper-glass-pipette.jpg), SPUIT, MAJALAH LIFE (sampul "MIRACLE
//   MIKE"), BUKU CATATAN. Semua volumetrik + PBR, bukan kartu.
// Bentuk/warna/proporsi = ref-photos/ (REFERENCES.md).
// Anti-flicker: bidang tanah/batu berjarak 0,05-0,1 m, tidak koplanar.
// BLOOM: sumber cahaya HARUS HDR (warna > 1,0) — matahari golden hour +
// cakram matahari di world.ts + neon MOTEL.
import * as THREE from "three";
import { lam, Kit, Ray } from "./build";
import { ctex, rep } from "./paint";

export type BushSet = {
  bushGroup: THREE.Group; fieldGroup: THREE.Group;
  mikeGroup: THREE.Group; mikeNeck: THREE.Group; mikeLegs: THREE.Mesh[];
  eyedropperGroup: THREE.Group; brainModelGroup: THREE.Group; brainDrop: THREE.Mesh;
  magazineGroup: THREE.Group; syringeGroup: THREE.Group; notebookGroup: THREE.Group;
  axeGroup: THREE.Group; motelGroup: THREE.Group; farmSign: THREE.Mesh; fieldSign: THREE.Mesh;
};
export type PrisonSet = BushSet;
export type ShipSet = BushSet;
export type RandomSet = BushSet;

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
/** batang lurus antara dua titik */
const strut = (mat: THREE.Material, a: [number, number, number], b: [number, number, number], r: number): THREE.Mesh => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  m.castShadow = true; m.receiveShadow = true;
  return m;
};
/** hash deterministik 0..1 (seeded, tanpa Math.random — render harus stabil). */
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };

/** Tanah Colorado: base #8a6a42 + blotch + bintik. */
const dirtTex = () => ctex("hcDirt", 512, 512, (g, r) => {
  g.fillStyle = "#8a6a42"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    const x = r() * 512, y = r() * 512, rad = 2 + r() * 26;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const dark = r() > 0.5;
    gr.addColorStop(0, dark ? "rgba(110,74,44,0.20)" : "rgba(170,128,88,0.20)");
    gr.addColorStop(1, "rgba(138,106,66,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 2200; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(70,44,26,0.16)" : "rgba(200,160,110,0.12)";
    g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 2 + r() * 3);
  }
  for (let i = 0; i < 500; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(122,140,62,0.12)" : "rgba(169,191,78,0.10)";
    g.fillRect(r() * 512, r() * 512, 2 + r() * 4, 2 + r() * 2);
  }
});
/** Bulu Wyandotte: putih keemasan #f2e8d0 + serat + bintik emas (ref 02). */
const featherTex = () => ctex("hcFeather", 256, 256, (g, r) => {
  g.fillStyle = "#f2e8d0"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    const x = r() * 256, y = r() * 256, a = r() * Math.PI;
    g.strokeStyle = r() > 0.5 ? "rgba(180,150,90,0.30)" : "rgba(255,252,240,0.35)";
    g.lineWidth = 1 + r() * 1.5;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (4 + r() * 8), y + Math.sin(a) * (4 + r() * 8)); g.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const x = r() * 256, y = r() * 256, rad = 8 + r() * 20;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() > 0.5 ? "rgba(200,170,100,0.14)" : "rgba(255,250,235,0.12)");
    gr.addColorStop(1, "rgba(242,232,208,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
});
/** Kulit kayu cottonwood: abu-cokelat + garis vertikal + bercak. */
const barkTex = () => ctex("hcBark", 256, 512, (g, r) => {
  g.fillStyle = "#9a8a72"; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 90; i++) {
    const x = r() * 256;
    g.strokeStyle = r() > 0.5 ? "rgba(80,66,48,0.25)" : "rgba(200,188,164,0.22)";
    g.lineWidth = 1 + r() * 4;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 30, 512); g.stroke();
  }
  for (let i = 0; i < 40; i++) {
    const x = r() * 256, y = r() * 512, rad = 6 + r() * 18;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, "rgba(70,58,44,0.18)"); gr.addColorStop(1, "rgba(154,138,114,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
});
/** Granit: abu-cokelat + speckle kasar. */
const rockTex = () => ctex("hcRock", 256, 256, (g, r) => {
  g.fillStyle = "#8a7d6c"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1200; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(60,52,44,0.18)" : "rgba(190,178,158,0.14)";
    g.fillRect(r() * 256, r() * 256, 2 + r() * 4, 2 + r() * 4);
  }
  for (let i = 0; i < 24; i++) {
    const x = r() * 256, y = r() * 256, rad = 8 + r() * 22;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() > 0.5 ? "rgba(70,60,50,0.14)" : "rgba(200,190,170,0.10)");
    gr.addColorStop(1, "rgba(138,125,108,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
});
/** Kayu papan (rumah/lumbung/kandang): cokelat + garis serat horizontal. */
const woodTex = (base: string, dark: string, light: string) => ctex(`hcWood_${base}`, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) {
    const y = r() * 256;
    g.strokeStyle = r() > 0.5 ? dark : light;
    g.lineWidth = 1 + r() * 3;
    g.beginPath(); g.moveTo(0, y); g.lineTo(256, y + (r() - 0.5) * 8); g.stroke();
  }
  for (let i = 0; i < 300; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(40,26,14,0.12)" : "rgba(255,240,210,0.08)";
    g.fillRect(r() * 256, r() * 256, 2 + r() * 4, 1 + r() * 2);
  }
});
/** Teks diegetik papan — kanvas 1024x256, teks HARUS muat. */
const signTex = (line1: string, line2: string, bg: string, fg: string) => ctex(`hcSign_${line1}_${line2}`, 1024, 256, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(8, 8, 1008, 240);
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "900 84px Arial, sans-serif";
  g.fillText(line1, 512, 84);
  g.font = "900 58px Arial, sans-serif";
  g.fillText(line2, 512, 186);
});
/** Garis tenda sideshow merah-putih (ref sideshow-circus-tent-crowd.jpg). */
const stripeTex = () => ctex("hcStripe", 256, 256, (g) => {
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 === 0 ? "#c22e2e" : "#f2ede4";
    g.fillRect(i * 32, 0, 32, 256);
  }
});

/** MIKE 3D (ref mike-headless-chicken-life-1945.jpg + wyandotte-golden-
 *  laced-hen.jpg): ayam Wyandotte TANPA KEPALA — badan berbulu putih/
 *  keemasan ~0,45 m, leher buntung dengan tutup luka merah muda, sayap,
 *  kaki kuning, ekor berbulu. Kepala di +z lokal (hadap +z, yaw diputar
 *  world.ts). Leher (grup sendiri) dianimasikan: bob saat jalan, patuk
 *  S3, regang saat pipet S4, tersedak S9. */
const buildMike = (): { group: THREE.Group; neck: THREE.Group; legs: THREE.Mesh[] } => {
  const g = new THREE.Group();
  const feather = lam("hcFeatherMat", () => ({ map: featherTex(), roughness: 0.95, metalness: 0 }));
  const featherDark = lam("hcFeatherDark", () => ({ color: "#c8a86a", roughness: 0.95 }));
  const woundMat = lam("hcWound", () => ({ color: "#c86a5a", roughness: 0.6 }));
  const legMat = lam("hcLeg", () => ({ color: "#e8b84a", roughness: 0.6 }));
  const beakMat = lam("hcBeak", () => ({ color: "#d8a83a", roughness: 0.5 }));
  // badan: bola pipih (panjang 0,45, tinggi 0,3, lebar 0,28) + punuk dada
  const body = sph(feather, 0.24, 0, 0.24, 0, 1.0, 0.65, 1.35);
  g.add(body);
  const chest = sph(feather, 0.16, 0, 0.22, 0.2, 1.0, 0.8, 0.9);
  g.add(chest);
  // leher buntung (grup sendiri — bob/patuk/tersedak di world.ts):
  // silinder leher pendek + tutup luka (bola pipih merah muda) di atasnya
  const neck = new THREE.Group();
  neck.position.set(0, 0.32, 0.26);
  const neckCyl = cyl(featherDark, 0.055, 0.075, 0.14, 0, 0.05, 0, 12);
  neck.add(neckCyl);
  const stump = sph(woundMat, 0.06, 0, 0.13, 0, 1.0, 0.55, 1.0);
  neck.add(stump);
  // lubang kerongkongan kecil (tempat pipet masuk) — cincin gelap di depan leher
  const throat = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.008, 8, 16),
    lam("hcThroat", () => ({ color: "#5a2a24", roughness: 0.8 })));
  throat.position.set(0, 0.1, 0.055); throat.castShadow = true;
  neck.add(throat);
  g.add(neck);
  // sayap (dua sisi, bola pipih menempel badan)
  g.add(sph(featherDark, 0.14, -0.2, 0.24, 0.02, 0.35, 0.85, 1.3));
  g.add(sph(featherDark, 0.14, 0.2, 0.24, 0.02, 0.35, 0.85, 1.3));
  // ekor: 3 bulu ekor (kerucut pipih) mengarah ke belakang-atas
  for (let i = -1; i <= 1; i++) {
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 6), featherDark);
    tail.position.set(i * 0.05, 0.32, -0.3);
    tail.rotation.x = -0.9 - Math.abs(i) * 0.15; tail.castShadow = true;
    g.add(tail);
  }
  // kaki kuning (2x) + telapak + 3 jari
  const legs: THREE.Mesh[] = [];
  for (const lx of [-0.09, 0.09]) {
    const leg = cyl(legMat, 0.018, 0.022, 0.16, lx, 0.08, 0.02, 8);
    g.add(leg); legs.push(leg);
    const foot = sph(legMat, 0.035, lx, 0.012, 0.05, 1.2, 0.35, 1.4);
    g.add(foot);
    for (let ci = -1; ci <= 1; ci++) {
      const toe = new THREE.Mesh(new THREE.ConeGeometry(0.008, 0.045, 6), beakMat);
      toe.position.set(lx + ci * 0.025, 0.008, 0.09);
      toe.rotation.x = Math.PI / 2 - 0.2; toe.castShadow = true;
      g.add(toe);
    }
  }
  return { group: g, neck, legs };
};

/** MODEL OTAK AYAM (S5/S6, ref anatomy-pigeon-brain.png +
 *  anatomy-brain-stem-diagram.jpg): profil kepala ayam terpotong di atas
 *  papan kayu — otak merah muda berlipat + batang otak (tabung) turun ke
 *  leher + label "BRAIN STEM" di bawah. Otak di +x lokal. */
const buildBrainModel = (): { group: THREE.Group; drop: THREE.Mesh } => {
  const g = new THREE.Group();
  const brainMat = lam("hcBrain", () => ({ color: "#e8a0a0", roughness: 0.55 }));
  const brainDark = lam("hcBrainDark", () => ({ color: "#c87878", roughness: 0.55 }));
  const boneMat = lam("hcBone", () => ({ color: "#f2e8d0", roughness: 0.7 }));
  const stemMat = lam("hcStem", () => ({ color: "#d98a8a", roughness: 0.55 }));
  // papan alas kayu
  g.add(box(lam("hcBrainBoard", () => ({ color: "#7a5a3a", roughness: 0.8 })), 0.85, 0.02, 0.4, 0, 0.01, 0));
  // profil kepala ayam (siluet pipih: bola pipih putih tulang + paruh)
  const skull = sph(boneMat, 0.16, 0, 0.2, 0, 1.0, 0.9, 0.7);
  g.add(skull);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 8), lam("hcBrainBeak", () => ({ color: "#d8a83a", roughness: 0.6 })));
  beak.position.set(0.16, 0.16, 0); beak.rotation.z = -Math.PI / 2 - 0.2; beak.castShadow = true;
  g.add(beak);
  // otak (di dalam profil, sedikit menonjol ke +z supaya terbaca): 3 bola berlipat
  const brain = new THREE.Group();
  brain.position.set(-0.02, 0.22, 0.06);
  brain.add(sph(brainMat, 0.07, 0, 0, 0, 1.1, 0.85, 0.7));
  brain.add(sph(brainDark, 0.05, -0.06, 0.02, 0.02, 1.0, 0.8, 0.7));
  brain.add(sph(brainDark, 0.05, 0.05, -0.02, 0.02, 1.0, 0.8, 0.7));
  g.add(brain);
  // batang otak: tabung turun dari otak ke leher (diagonal)
  const stem = cyl(stemMat, 0.025, 0.03, 0.16, -0.1, 0.1, 0.02, 10);
  stem.rotation.z = 0.5;
  g.add(stem);
  // label "BRAIN STEM" (papan kecil di depan model)
  const label = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.085),
    new THREE.MeshLambertMaterial({ map: signTex("BRAIN", "STEM", "#f2ede4", "#8a2a2a") }));
  label.position.set(0, 0.06, 0.21); label.rotation.x = -0.2;
  g.add(label);
  // tetes susu (di atas model — dianimasikan world.ts via gutCubeAt, S4)
  const drop = sph(lam("hcDrop", () => ({ color: "#f8f4e8", roughness: 0.2 })), 0.015, 0, 0.3, 0.1, 1, 1.4, 1);
  drop.castShadow = false;
  g.add(drop);
  return { group: g, drop };
};

/** KAPAK Lloyd (ref axe-felling-single-bit.jpg): gagang kayu + kepala baja
 *  single-bit. Dipegang vertikal (gagang di +y lokal). */
const buildAxe = (): THREE.Group => {
  const g = new THREE.Group();
  const handle = cyl(lam("hcAxeHandle", () => ({ map: woodTex("#a8724a", "rgba(80,52,28,0.25)", "rgba(220,190,150,0.2)"), roughness: 0.7 })), 0.02, 0.025, 0.85, 0, 0, 0, 10);
  g.add(handle);
  const head = box(lam("hcAxeHead", () => ({ color: "#8a8f96", roughness: 0.35, metalness: 0.8 })), 0.05, 0.16, 0.2, 0, 0.38, 0.06);
  g.add(head);
  const edge = box(lam("hcAxeEdge", () => ({ color: "#c8ccd2", roughness: 0.25, metalness: 0.85 })), 0.02, 0.14, 0.05, 0, 0.38, 0.17);
  g.add(edge);
  return g;
};

/** PIPET KACA (ref eyedropper-glass-pipette.jpg): tabung kaca + bola karet
 *  merah gelap di atas + ujung runcing. Dipegang vertikal (ujung di -y). */
const buildEyedropper = (): THREE.Group => {
  const g = new THREE.Group();
  const glass = lam("hcGlass", () => ({ color: "#c8e0e8", roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.75 }));
  const tube = cyl(glass, 0.012, 0.008, 0.16, 0, 0, 0, 10);
  g.add(tube);
  const bulb = sph(lam("hcBulb", () => ({ color: "#8a2a2a", roughness: 0.6 })), 0.025, 0, 0.1, 0, 1, 1.2, 1);
  g.add(bulb);
  const milk = cyl(lam("hcMilk", () => ({ color: "#f8f4e8", roughness: 0.3 })), 0.009, 0.006, 0.1, 0, -0.01, 0, 8);
  g.add(milk);
  return g;
};

/** SPUIT (S9): tabung kaca + pendorong + jarum. Tergeletak di anak tangga. */
const buildSyringe = (): THREE.Group => {
  const g = new THREE.Group();
  const glass = lam("hcSyringeGlass", () => ({ color: "#c8d8e0", roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.7 }));
  const barrel = cyl(glass, 0.018, 0.018, 0.12, 0, 0, 0, 10);
  barrel.rotation.z = Math.PI / 2;
  g.add(barrel);
  const plunger = cyl(lam("hcPlunger", () => ({ color: "#5a5a5a", roughness: 0.5 })), 0.008, 0.008, 0.06, -0.09, 0, 0, 8);
  plunger.rotation.z = Math.PI / 2;
  g.add(plunger);
  const needle = cyl(lam("hcNeedle", () => ({ color: "#c8ccd2", roughness: 0.25, metalness: 0.85 })), 0.002, 0.002, 0.05, 0.085, 0, 0, 6);
  needle.rotation.z = Math.PI / 2;
  g.add(needle);
  return g;
};

/** MAJALAH LIFE (S7): sampul merah "LIFE" + "MIRACLE MIKE" di bawah. */
const buildMagazine = (): THREE.Group => {
  const g = new THREE.Group();
  const cover = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.32),
    new THREE.MeshLambertMaterial({ map: signTex("LIFE", "MIRACLE MIKE", "#c22e2e", "#ffffff") }));
  cover.castShadow = true;
  g.add(cover);
  const back = box(lam("hcMagBack", () => ({ color: "#f2ede4", roughness: 0.85 })), 0.24, 0.32, 0.008, 0, 0, -0.005);
  g.add(back);
  return g;
};

/** BUKU CATATAN lapangan (di tangan Raka S5). */
const buildNotebook = (): THREE.Group => {
  const g = new THREE.Group();
  g.add(box(lam("hcNotebook", () => ({ color: "#f2ede4", roughness: 0.9 })), 0.16, 0.012, 0.22, 0, 0, 0));
  g.add(box(lam("hcNotebookCover", () => ({ color: "#5a6a4a", roughness: 0.85 })), 0.165, 0.006, 0.225, 0, -0.008, 0));
  return g;
};

/** RUMAH PETANI putih (ref colorado-telluride-1940.jpg + farm-farmyard-
 *  bonderson.jpg): dinding putih + atap pelana abu + beranda + jendela +
 *  cerobong. Menghadap +z (ke halaman). */
const buildFarmhouse = (): THREE.Group => {
  const g = new THREE.Group();
  const wall = lam("hcHouseWall", () => ({ map: woodTex("#f2ede4", "rgba(160,150,130,0.25)", "rgba(255,255,255,0.2)"), roughness: 0.85 }));
  const roofMat = lam("hcHouseRoof", () => ({ color: "#6a6a72", roughness: 0.9 }));
  const winMat = lam("hcHouseWin", () => ({ color: "#2a3a4a", roughness: 0.2, metalness: 0.3 }));
  // badan 2 lantai
  g.add(box(wall, 3.2, 2.6, 2.6, 0, 1.3, 0));
  // atap pelana (2 bidang miring + 2 segitiga gable)
  const r1 = box(roofMat, 3.6, 0.08, 1.7, 0, 3.05, -0.7); r1.rotation.x = 0.5; g.add(r1);
  const r2 = box(roofMat, 3.6, 0.08, 1.7, 0, 3.05, 0.7); r2.rotation.x = -0.5; g.add(r2);
  const gable = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1.35, 1.0, 4, 1), wall);
  gable.position.set(0, 3.0, 0); gable.rotation.y = Math.PI / 4; gable.scale.set(1.15, 1, 0.95); gable.castShadow = true;
  g.add(gable);
  // cerobong bata
  g.add(box(lam("hcBrick", () => ({ color: "#a85a42", roughness: 0.9 })), 0.35, 1.0, 0.35, 1.0, 3.4, -0.5));
  // beranda depan (lantai + atap + 2 tiang)
  g.add(box(lam("hcPorch", () => ({ color: "#8a6a42", roughness: 0.85 })), 3.0, 0.08, 0.9, 0, 0.14, 1.7));
  g.add(box(roofMat, 3.0, 0.06, 0.95, 0, 2.2, 1.7));
  g.add(cyl(lam("hcPorchPost", () => ({ color: "#f2ede4", roughness: 0.8 })), 0.05, 0.05, 2.0, -1.3, 1.1, 2.05, 8));
  g.add(cyl(lam("hcPorchPost", () => ({ color: "#f2ede4", roughness: 0.8 })), 0.05, 0.05, 2.0, 1.3, 1.1, 2.05, 8));
  // pintu + jendela (bidang gelap sedikit di depan dinding)
  g.add(box(lam("hcDoor", () => ({ color: "#5a3a2a", roughness: 0.8 })), 0.7, 1.5, 0.05, 0, 0.9, 1.32));
  for (const wx of [-1.1, 1.1]) {
    g.add(box(winMat, 0.6, 0.8, 0.05, wx, 1.5, 1.32));
    g.add(box(winMat, 0.6, 0.8, 0.05, wx, 1.5, -1.32));
    // bingkai putih di sekeliling jendela depan
    g.add(box(lam("hcWinFrame", () => ({ color: "#ffffff", roughness: 0.8 })), 0.7, 0.06, 0.06, wx, 1.95, 1.33));
    g.add(box(lam("hcWinFrame", () => ({ color: "#ffffff", roughness: 0.8 })), 0.7, 0.06, 0.06, wx, 1.05, 1.33));
  }
  return g;
};

/** LUMBUNG merah (ref farm-chicken-house-humpback-rocks.jpg): dinding merah
 *  + atap gambrel abu + pintu besar silang putih + pintu loteng. */
const buildBarn = (): THREE.Group => {
  const g = new THREE.Group();
  const red = lam("hcBarnRed", () => ({ map: woodTex("#a83a2a", "rgba(90,26,16,0.25)", "rgba(220,120,90,0.2)"), roughness: 0.85 }));
  const roofMat = lam("hcBarnRoof", () => ({ color: "#5a5a60", roughness: 0.9 }));
  const trim = lam("hcBarnTrim", () => ({ color: "#f2ede4", roughness: 0.8 }));
  g.add(box(red, 3.0, 2.4, 2.4, 0, 1.2, 0));
  // atap gambrel (2 tingkat miring)
  const a1 = box(roofMat, 3.4, 0.08, 1.4, 0, 2.75, -0.85); a1.rotation.x = 0.9; g.add(a1);
  const a2 = box(roofMat, 3.4, 0.08, 1.4, 0, 2.75, 0.85); a2.rotation.x = -0.9; g.add(a2);
  const b1 = box(roofMat, 3.4, 0.08, 1.0, 0, 3.35, -0.35); b1.rotation.x = 0.35; g.add(b1);
  const b2 = box(roofMat, 3.4, 0.08, 1.0, 0, 3.35, 0.35); b2.rotation.x = -0.35; g.add(b2);
  // pintu besar + silang putih
  g.add(box(lam("hcBarnDoor", () => ({ color: "#7a2a1e", roughness: 0.85 })), 1.4, 1.9, 0.06, 0, 0.95, 1.23));
  const x1 = box(trim, 0.08, 2.0, 0.03, 0, 0.95, 1.27); x1.rotation.z = 0.6; g.add(x1);
  const x2 = box(trim, 0.08, 2.0, 0.03, 0, 0.95, 1.27); x2.rotation.z = -0.6; g.add(x2);
  // pintu loteng + jendela kecil
  g.add(box(trim, 0.7, 0.7, 0.05, 0, 2.6, 1.23));
  g.add(box(lam("hcBarnWin", () => ({ color: "#2a3a4a", roughness: 0.3 })), 0.5, 0.5, 0.05, -1.0, 1.5, 1.23));
  g.add(box(lam("hcBarnWin", () => ({ color: "#2a3a4a", roughness: 0.3 })), 0.5, 0.5, 0.05, 1.0, 1.5, 1.23));
  return g;
};

/** KANDANG AYAM kayu (ref farm-chicken-coop-wooden.jpg): kotak kayu +
 *  atap miring + jaring kawat depan + kotak sarang. */
const buildCoop = (): THREE.Group => {
  const g = new THREE.Group();
  const wood = lam("hcCoopWood", () => ({ map: woodTex("#8a6a42", "rgba(70,48,26,0.25)", "rgba(200,170,120,0.2)"), roughness: 0.9 }));
  g.add(box(wood, 1.4, 1.0, 1.0, 0, 0.5, 0));
  const roof = box(lam("hcCoopRoof", () => ({ color: "#5a4a3a", roughness: 0.9 })), 1.6, 0.06, 1.2, 0, 1.1, 0);
  roof.rotation.x = 0.18; g.add(roof);
  // jaring kawat depan (bidang abu tipis + garis)
  g.add(box(lam("hcWire", () => ({ color: "#9a9a9a", roughness: 0.4, metalness: 0.6 })), 1.2, 0.7, 0.02, 0, 0.55, 0.51));
  // pintu kecil + kotak sarang di samping
  g.add(box(lam("hcCoopDoor", () => ({ color: "#6a4a2a", roughness: 0.85 })), 0.4, 0.5, 0.04, -0.4, 0.3, 0.52));
  g.add(box(wood, 0.5, 0.4, 0.4, 0.95, 0.25, 0.2));
  return g;
};

/** BALOK POTONG (ref chopping-block-stump.jpg): tunggul kayu + bekas kapak. */
const buildChopBlock = (): THREE.Group => {
  const g = new THREE.Group();
  const stump = cyl(lam("hcStump", () => ({ map: woodTex("#a87a52", "rgba(90,60,30,0.25)", "rgba(220,190,140,0.2)"), roughness: 0.9 })), 0.32, 0.36, 0.55, 0, 0.275, 0, 14);
  g.add(stump);
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.32, 14),
    lam("hcStumpTop", () => ({ color: "#c8a878", roughness: 0.9 })));
  top.rotation.x = -Math.PI / 2; top.position.set(0, 0.552, 0); top.receiveShadow = true;
  g.add(top);
  return g;
};

/** PAGAR kayu: tiang + 2 rel, sepanjang x (atau z bila ry=90°). */
const buildFenceRun = (len: number): THREE.Group => {
  const g = new THREE.Group();
  const wood = lam("hcFenceWood", () => ({ color: "#8a6a42", roughness: 0.9 }));
  const n = Math.floor(len / 1.2);
  for (let i = 0; i <= n; i++) {
    g.add(box(wood, 0.09, 1.0, 0.09, -len / 2 + i * 1.2, 0.5, 0));
  }
  g.add(box(wood, len, 0.07, 0.05, 0, 0.85, 0));
  g.add(box(wood, len, 0.07, 0.05, 0, 0.45, 0));
  return g;
};

/** JERAMI: tumpukan jerami (silinder kuning berbaring). */
const buildHayBale = (): THREE.Group => {
  const g = new THREE.Group();
  const hay = lam("hcHay", () => ({ color: "#d8b85e", roughness: 0.95 }));
  const bale = cyl(hay, 0.45, 0.45, 0.9, 0, 0.45, 0, 14);
  bale.rotation.z = Math.PI / 2;
  g.add(bale);
  const cap = new THREE.Mesh(new THREE.CircleGeometry(0.45, 14),
    lam("hcHayCap", () => ({ color: "#e8cc7a", roughness: 0.95 })));
  cap.position.set(0.46, 0.45, 0); cap.rotation.y = Math.PI / 2;
  g.add(cap);
  return g;
};

/** TANAMAN JAGUNG: batang hijau + daun + tongkol (1 tanaman). */
const buildCornPlant = (): THREE.Group => {
  const g = new THREE.Group();
  const stemMat = lam("hcCornStem", () => ({ color: "#4a7a3a", roughness: 0.9 }));
  const leafMat = lam("hcCornLeaf", () => ({ color: "#5a8a42", roughness: 0.9 }));
  const stem = cyl(stemMat, 0.02, 0.03, 1.6, 0, 0.8, 0, 6);
  g.add(stem);
  for (let i = 0; i < 5; i++) {
    const leaf = box(leafMat, 0.06, 0.5, 0.02, (hh(i, 3) - 0.5) * 0.2, 0.6 + i * 0.2, 0);
    leaf.rotation.z = (hh(i, 5) - 0.5) * 1.2; leaf.rotation.y = hh(i, 7) * Math.PI;
    g.add(leaf);
  }
  const cob = sph(lam("hcCornCob", () => ({ color: "#e8d84a", roughness: 0.8 })), 0.05, 0.06, 1.1, 0, 1.4, 0.5, 1);
  g.add(cob);
  return g;
};

/** POHON COTTONWOOD: batang abu-cokelat + tajuk hijau bulat berlapis. */
const buildCottonwood = (h: number, seed: number): THREE.Group => {
  const g = new THREE.Group();
  const bark = lam("hcBarkMat", () => ({ map: barkTex(), roughness: 0.9 }));
  const leafCols = ["#5a7a3a", "#6a8a42", "#4a6a2e", "#7a9a4a"];
  const lean = (hh(seed, 2) - 0.5) * 0.2;
  const trunk = cyl(bark, 0.1 * h / 6, 0.18 * h / 6, h * 0.6, 0, h * 0.3, 0, 10);
  trunk.rotation.z = lean; g.add(trunk);
  const br1 = cyl(bark, 0.03 * h / 6, 0.05 * h / 6, h * 0.22, lean * h * 0.4, h * 0.66, 0, 6);
  br1.rotation.z = 0.7; g.add(br1);
  const br2 = cyl(bark, 0.03 * h / 6, 0.05 * h / 6, h * 0.18, -lean * h * 0.4, h * 0.64, 0, 6);
  br2.rotation.z = -0.8; g.add(br2);
  const nLobe = 4 + Math.floor(hh(seed, 4) * 3);
  for (let i = 0; i < nLobe; i++) {
    const lr = (0.9 + hh(seed + i, 6) * 0.9) * h / 6;
    const leaf = sph(lam(`hcLeaf${i % 4}`, () => ({ color: leafCols[i % 4], roughness: 0.9 })),
      lr, (hh(seed + i, 8) - 0.5) * 1.8 * h / 6, h * (0.82 + hh(seed + i, 10) * 0.22), (hh(seed + i, 12) - 0.5) * 1.8 * h / 6,
      1.15, 0.75, 1.15);
    g.add(leaf);
  }
  return g;
};

/** SEMAK: bola pipih hijau gelap bergerombol. */
const buildShrub = (r: number, seed: number): THREE.Group => {
  const g = new THREE.Group();
  const cols = ["#33502a", "#3d5c30", "#2a4522"];
  for (let i = 0; i < 5; i++) {
    g.add(sph(lam(`hcShrub${i % 3}`, () => ({ color: cols[i % 3], roughness: 0.95 })),
      r * (0.6 + hh(seed + i, 3) * 0.5),
      (hh(seed + i, 5) - 0.5) * r, r * 0.45, (hh(seed + i, 7) - 0.5) * r,
      1.1, 0.7, 1.1));
  }
  return g;
};

/** TENDA SIDESHOW (ref sideshow-circus-tent-crowd.jpg): kerucut garis
 *  merah-putih + dinding silinder garis + tiang bendera + pintu segitiga. */
const buildTent = (): THREE.Group => {
  const g = new THREE.Group();
  const stripe = lam("hcTentStripe", () => ({ map: rep(stripeTex(), 8, 1), roughness: 0.85 }));
  const wall = cyl(stripe, 2.2, 2.2, 1.6, 0, 0.8, 0, 24);
  g.add(wall);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.8, 24),
    lam("hcTentCone", () => ({ map: rep(stripeTex(), 8, 1), roughness: 0.85 })));
  cone.position.set(0, 2.5, 0); cone.castShadow = true; cone.receiveShadow = true;
  g.add(cone);
  // tiang bendera + bendera segitiga merah
  const pole = cyl(lam("hcTentPole", () => ({ color: "#6a4a2a", roughness: 0.8 })), 0.03, 0.03, 1.2, 0, 3.9, 0, 8);
  g.add(pole);
  const flag = box(lam("hcTentFlag", () => ({ color: "#c22e2e", roughness: 0.7 })), 0.4, 0.25, 0.02, 0.22, 4.3, 0);
  g.add(flag);
  // pintu segitiga gelap di depan (+z)
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.4),
    new THREE.MeshBasicMaterial({ color: "#3a2a1e" }));
  door.position.set(0, 0.7, 2.21);
  g.add(door);
  return g;
};

/** LOKET TIKET sideshow: kotak kayu + atap + papan "25 CENTS". */
const buildTicketBooth = (): THREE.Group => {
  const g = new THREE.Group();
  const wood = lam("hcBoothWood", () => ({ map: woodTex("#8a6a42", "rgba(70,48,26,0.25)", "rgba(200,170,120,0.2)"), roughness: 0.85 }));
  g.add(box(wood, 1.2, 1.8, 1.0, 0, 0.9, 0));
  const roof = box(lam("hcBoothRoof", () => ({ color: "#c22e2e", roughness: 0.8 })), 1.5, 0.08, 1.3, 0, 1.9, 0);
  roof.rotation.x = 0.12; g.add(roof);
  g.add(box(lam("hcBoothWin", () => ({ color: "#2a3a4a", roughness: 0.3 })), 0.7, 0.6, 0.05, 0, 1.3, 0.51));
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.225),
    new THREE.MeshLambertMaterial({ map: signTex("TICKETS", "25 CENTS", "#f2ede4", "#8a2a2a") }));
  sign.position.set(0, 1.75, 0.52);
  g.add(sign);
  return g;
};

/** MOTEL PHOENIX (ref motel-tourist-court-postcard.jpg + motel-motor-court-
 *  hughes.jpg): bangunan rendah panjang + deret pintu/jendela + papan neon
 *  "MOTEL" HDR (bloom malam) + anak tangga di depan pintu. */
const buildMotel = (): THREE.Group => {
  const g = new THREE.Group();
  const wall = lam("hcMotelWall", () => ({ color: "#d8c8a8", roughness: 0.85 }));
  const roofMat = lam("hcMotelRoof", () => ({ color: "#6a4a3a", roughness: 0.9 }));
  const winMat = lam("hcMotelWin", () => ({ color: "#ffd98a", roughness: 0.2, emissive: "#ff9a2a", emissiveIntensity: 0.5 }));
  // bangunan utama 5 kamar
  g.add(box(wall, 6.0, 2.2, 2.0, 0, 1.1, 0));
  g.add(box(roofMat, 6.4, 0.15, 2.4, 0, 2.28, 0));
  // deret pintu + jendela hangat (menghadap +z)
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.15;
    g.add(box(lam("hcMotelDoor", () => ({ color: "#5a3a2a", roughness: 0.8 })), 0.55, 1.5, 0.05, x, 0.75, 1.02));
    if (i < 2) g.add(box(winMat, 0.5, 0.6, 0.05, x + 0.58, 1.2, 1.02));
  }
  // papan neon MOTEL (HDR — warna >1 untuk bloom; menyala malam S9)
  const neonMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 0.4, 0.4) });
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), neonMat);
  neon.position.set(0, 2.7, 1.0);
  g.add(neon);
  const neonBack = box(lam("hcNeonBack", () => ({ color: "#2a2a2a", roughness: 0.7 })), 1.8, 0.55, 0.08, 0, 2.7, 0.95);
  g.add(neonBack);
  // anak tangga di depan pintu tengah
  g.add(box(lam("hcMotelStep", () => ({ color: "#9a8a72", roughness: 0.95 })), 1.0, 0.12, 0.5, 0, 0.06, 1.3));
  g.add(box(lam("hcMotelStep", () => ({ color: "#9a8a72", roughness: 0.95 })), 0.8, 0.12, 0.35, 0, 0.18, 1.2));
  return g;
};

/** BUNTING festival: tali + bendera segitiga warna-warni (antara 2 tiang). */
const buildBunting = (x0: number, z0: number, x1: number, z1: number): THREE.Group => {
  const g = new THREE.Group();
  const cols = ["#c22e2e", "#e8b84a", "#3a6ab8", "#4a8a42"];
  const a: [number, number, number] = [x0, 2.6, z0];
  const b: [number, number, number] = [x1, 2.6, z1];
  g.add(strut(lam("hcBuntingRope", () => ({ color: "#3a2a1a", roughness: 0.9 })), a, b, 0.01));
  const n = 9;
  for (let i = 1; i < n; i++) {
    const u = i / n;
    const x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u;
    const y = 2.6 - Math.sin(u * Math.PI) * 0.25;
    const flag = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 4),
      lam(`hcBunt${i % 4}`, () => ({ color: cols[i % 4], roughness: 0.8 })));
    flag.position.set(x, y - 0.11, z); flag.rotation.x = Math.PI; flag.rotation.y = Math.PI / 4;
    flag.castShadow = true;
    g.add(flag);
  }
  return g;
};

export const buildBush = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): BushSet => {
  void kit; void rays;
  const bushGroup = new THREE.Group();
  const fieldGroup = new THREE.Group(); // area sideshow (pusat -9,0,0)
  const motelGroup = new THREE.Group();
  root.add(bushGroup, fieldGroup, motelGroup);

  // ---- tanah (radius 60 m, tekstur dirt, repeat 12x) ----
  {
    const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 48),
      lam("hcGround", () => ({ map: rep(dirtTex(), 12, 12) })));
    ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, 0);
    ground.receiveShadow = true;
    bushGroup.add(ground);
    // jalan tanah terang di halaman (elips, sedikit di atas tanah)
    const path = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32),
      lam("hcPath", () => ({ color: "#a87a52", roughness: 0.95 })));
    path.rotation.x = -Math.PI / 2; path.position.set(0, 0.005, 0.2); path.scale.set(1.4, 0.9, 1);
    path.receiveShadow = true;
    bushGroup.add(path);
    // jalan tanah ke arah selatan (ke kamera S11 / jalan raya)
    const road = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 14),
      lam("hcRoad", () => ({ color: "#9a7a52", roughness: 0.95 })));
    road.rotation.x = -Math.PI / 2; road.position.set(0, 0.006, 9);
    road.receiveShadow = true;
    bushGroup.add(road);
  }
  // ---- rumput berbilah BANYAK: InstancedMesh ~4000 bilah ----
  {
    const bladeGeo = new THREE.BufferGeometry();
    const verts = new Float32Array([
      -0.02, 0, 0, 0.02, 0, 0, 0.014, 0.38, 0,
      -0.02, 0, 0, 0.014, 0.38, 0, -0.014, 0.38, 0,
    ]);
    bladeGeo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    bladeGeo.computeVertexNormals();
    const bladeCols = ["#8cc85e", "#6faf4a", "#b8cf5e"];
    const bladeMat = new THREE.MeshLambertMaterial({ color: "#ffffff", side: THREE.DoubleSide, emissive: "#1e3a10", emissiveIntensity: 0.4 });
    const N = 4000;
    const inst = new THREE.InstancedMesh(bladeGeo, bladeMat, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const v = new THREE.Vector3(), sc = new THREE.Vector3();
    const col = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const a = hh(i, 1) * Math.PI * 2;
      const d = 1.5 + Math.pow(hh(i, 2), 0.6) * 16.5;
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      e.set((hh(i, 3) - 0.5) * 0.25, hh(i, 4) * Math.PI * 2, (hh(i, 5) - 0.5) * 0.25);
      q.setFromEuler(e);
      const s = 0.7 + hh(i, 6) * 0.9;
      sc.set(s, s * (0.8 + hh(i, 7) * 0.6), s);
      m4.compose(v.set(x, 0, z), q, sc);
      inst.setMatrixAt(i, m4);
      col.set(bladeCols[i % 3]);
      inst.setColorAt(i, col);
    }
    inst.castShadow = false; inst.receiveShadow = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    bushGroup.add(inst);
  }
  // ---- bangunan halaman: rumah (-4,-4) + lumbung (4,5,-3,5) + kandang (-2,5,2) ----
  {
    const house = buildFarmhouse();
    house.position.set(-4, 0, -4); house.rotation.y = 0.35;
    bushGroup.add(house);
    const barn = buildBarn();
    barn.position.set(4.5, 0, -3.5); barn.rotation.y = -0.3;
    bushGroup.add(barn);
    const coop = buildCoop();
    coop.position.set(-2.5, 0, 2); coop.rotation.y = 0.5;
    bushGroup.add(coop);
    // balok potong (1,5,-0,5)
    const block = buildChopBlock();
    block.position.set(1.5, 0, -0.5);
    bushGroup.add(block);
  }
  // ---- pagar kayu mengelilingi halaman (3 sisi, pintu di selatan) ----
  {
    const f1 = buildFenceRun(10); f1.position.set(0, 0, -5.5); bushGroup.add(f1);
    const f2 = buildFenceRun(10); f2.position.set(-6, 0, 0); f2.rotation.y = Math.PI / 2; bushGroup.add(f2);
    const f3 = buildFenceRun(10); f3.position.set(6, 0, 0); f3.rotation.y = Math.PI / 2; bushGroup.add(f3);
    const f4 = buildFenceRun(4); f4.position.set(-4, 0, 4.5); bushGroup.add(f4);
    const f5 = buildFenceRun(4); f5.position.set(4, 0, 4.5); bushGroup.add(f5);
  }
  // ---- jerami (3 tumpukan) + batu tersebar (8x) ----
  {
    const h1 = buildHayBale(); h1.position.set(3, 0, 1.5); h1.rotation.y = 0.4; bushGroup.add(h1);
    const h2 = buildHayBale(); h2.position.set(-3.5, 0, -1); h2.rotation.y = -0.3; bushGroup.add(h2);
    const h3 = buildHayBale(); h3.position.set(2.8, 0, -2.2); h3.rotation.y = 1.1; bushGroup.add(h3);
    for (let i = 0; i < 8; i++) {
      const a = hh(i, 31) * Math.PI * 2;
      const d = 3 + hh(i, 32) * 12;
      const r = 0.25 + hh(i, 33) * 0.55;
      const rock = sph(lam("hcRockMat", () => ({ map: rockTex(), roughness: 0.95 })),
        r, Math.cos(a) * d, r * 0.35, Math.sin(a) * d, 1.3, 0.55, 1.0);
      rock.rotation.y = hh(i, 34) * Math.PI;
      bushGroup.add(rock);
    }
  }
  // ---- ladang jagung (z -8..-12, 8 baris x 10 tanaman) ----
  {
    for (let row = 0; row < 8; row++) {
      for (let k = 0; k < 10; k++) {
        const plant = buildCornPlant();
        plant.position.set(-7 + row * 2 + (hh(row * 10 + k, 61) - 0.5) * 0.4, 0, -8.5 - k * 0.4 + (hh(row * 10 + k, 63) - 0.5) * 0.2);
        plant.rotation.y = hh(row * 10 + k, 65) * Math.PI;
        bushGroup.add(plant);
      }
    }
  }
  // ---- pohon cottonwood (12x) radius 8-20 m ----
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + hh(i, 13) * 0.3 + 0.35;
    const da = Math.atan2(Math.sin(a - (-1.13)), Math.cos(a - (-1.13)));
    if (Math.abs(da) < 0.3) continue;
    const d = 9 + hh(i, 14) * 11;
    const h = 5 + hh(i, 15) * 4;
    const t = buildCottonwood(h, i + 1);
    t.position.set(Math.cos(a) * d, 0, Math.sin(a) * d);
    t.rotation.y = hh(i, 16) * Math.PI * 2;
    bushGroup.add(t);
  }
  // ---- semak (20x) radius 2-14 m (jauh dari koridor kamera sideshow) ----
  for (let i = 0; i < 20; i++) {
    const a = hh(i, 21) * Math.PI * 2;
    const d = 4.0 + hh(i, 22) * 10;
    const px = Math.cos(a) * d, pz = Math.sin(a) * d;
    if ((px + 9) * (px + 9) + pz * pz < 12) continue; // koridor sideshow
    if ((px - 9) * (px - 9) + pz * pz < 12) continue; // koridor motel
    const s = buildShrub(0.45 + hh(i, 23) * 0.4, i + 31);
    s.position.set(px, 0, pz);
    bushGroup.add(s);
  }
  // ---- Pegunungan Rocky jauh (3 bola pipih biru-abu, radius 45-55 m) ----
  for (let i = 0; i < 3; i++) {
    const a = 2.2 + i * 1.1;
    const hill = sph(lam(`hcHill${i}`, () => ({ color: ["#6a7a8a", "#5a6a7a", "#7a8a9a"][i], roughness: 1 })),
      18, Math.cos(a) * 48, -1, Math.sin(a) * 48, 1.4, 0.28, 1.0);
    hill.castShadow = false;
    bushGroup.add(hill);
  }
  // ---- bunting festival di halaman (antara 2 tiang, S10/S11) ----
  {
    const p1 = cyl(lam("hcBuntPole", () => ({ color: "#6a4a2a", roughness: 0.85 })), 0.04, 0.04, 2.6, -2.5, 1.3, -2.5, 8);
    bushGroup.add(p1);
    const p2 = cyl(lam("hcBuntPole", () => ({ color: "#6a4a2a", roughness: 0.85 })), 0.04, 0.04, 2.6, 2.5, 1.3, -2.5, 8);
    bushGroup.add(p2);
    bushGroup.add(buildBunting(-2.5, -2.5, 2.5, -2.5));
  }
  // ---- papan "FRUITA, COLORADO — 1945" di pinggir jalan selatan ----
  let farmSign: THREE.Mesh;
  {
    const post = cyl(lam("hcFarmSignPost", () => ({ color: "#6a4a2a", roughness: 0.85 })), 0.03, 0.03, 1.2, 2.2, 0.6, 4.2, 8);
    bushGroup.add(post);
    farmSign = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.325),
      new THREE.MeshLambertMaterial({ map: signTex("FRUITA", "COLORADO 1945", "#7a5a3a", "#f2ede4") }));
    farmSign.position.set(2.2, 1.3, 4.2);
    farmSign.rotation.y = Math.PI;
    bushGroup.add(farmSign);
  }

  // ---- SIDESHOW (fieldGroup, pusat -9,0,0): tenda + loket + papan + meja ----
  let fieldSign: THREE.Mesh;
  {
    const g = fieldGroup;
    const tent = buildTent();
    tent.position.set(-9.5, 0, -1.5);
    g.add(tent);
    const booth = buildTicketBooth();
    booth.position.set(-7.2, 0, -1.2); booth.rotation.y = 0.3;
    g.add(booth);
    // papan "MIKE THE HEADLESS CHICKEN" di depan tenda
    const post1 = cyl(lam("hcShowPost", () => ({ color: "#6a4a2a", roughness: 0.85 })), 0.04, 0.04, 1.6, -12.7, 0.8, 1.2, 8);
    g.add(post1);
    const post2 = cyl(lam("hcShowPost", () => ({ color: "#6a4a2a", roughness: 0.85 })), 0.04, 0.04, 1.6, -10.9, 0.8, 1.2, 8);
    g.add(post2);
    fieldSign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6),
      new THREE.MeshLambertMaterial({ map: signTex("MIKE THE HEADLESS", "CHICKEN", "#c22e2e", "#ffffff") }));
    fieldSign.position.set(-11.8, 1.7, 1.2);
    fieldSign.rotation.y = 0.4;
    g.add(fieldSign);
    // meja ilmuwan (meja kayu lapangan)
    const wood = lam("hcTableWood", () => ({ color: "#6a4a2a", roughness: 0.75 }));
    g.add(box(wood, 1.2, 0.05, 0.75, -9, 0.78, 1.3));
    for (const [lx, lz] of [[-0.55, -0.32], [0.55, -0.32], [-0.55, 0.32], [0.55, 0.32]] as [number, number][]) {
      g.add(box(wood, 0.06, 0.76, 0.06, -9 + lx, 0.38, 1.3 + lz));
    }
    // kotak peralatan + tabung contoh di samping meja
    g.add(box(lam("hcKitBox", () => ({ color: "#8a6a42", roughness: 0.85 })), 0.45, 0.3, 0.35, -7.8, 0.15, 1.1));
    g.add(cyl(lam("hcSampleTube", () => ({ color: "#c8ccd2", roughness: 0.3, metalness: 0.7 })), 0.04, 0.04, 0.22, -8.5, 0.92, 1.15, 10));
    // panggung kecil Mike (alas kayu rendah di depan tenda)
    g.add(box(lam("hcStage", () => ({ color: "#7a5a3a", roughness: 0.85 })), 1.2, 0.18, 1.0, -9.0, 0.09, 1.9));
    // bunting sideshow (antara tiang tenda dan loket)
    g.add(buildBunting(-11.5, -2.5, -7.5, -2.5));
  }
  // ---- model otak ayam (grup, di atas meja ilmuwan; visible per frame di world.ts) ----
  const brain = buildBrainModel();
  brain.group.position.set(-9, 0.82, 1.3);
  brain.group.rotation.y = -0.4;
  fieldGroup.add(brain.group);
  // tetes susu: reparent keluar dari grup model otak ke bushGroup — world.ts
  // memposisikannya per frame di leher Mike (S4), bukan di meja ilmuwan.
  brain.group.remove(brain.drop);
  brain.drop.position.set(1.2, 0.55, 0.26);
  bushGroup.add(brain.drop);
  // ---- motel Phoenix (motelGroup, pusat 9,0,0) ----
  {
    const motel = buildMotel();
    motel.position.set(9, 0, -1); // fasad menghadap +z (ke kamera S9 di z ~5)
    motelGroup.add(motel);
  }
  // ---- kapak (grup, diposisikan per frame di world.ts: tangan Lloyd S2 / balok) ----
  const axeGroup = buildAxe();
  axeGroup.visible = false;
  bushGroup.add(axeGroup);
  // ---- pipet kaca (grup, diposisikan per frame di world.ts: tangan Raka S1 / Lloyd S4) ----
  const eyedropperGroup = buildEyedropper();
  eyedropperGroup.visible = false;
  bushGroup.add(eyedropperGroup);
  // ---- majalah LIFE (grup, diposisikan per frame di world.ts: tangan Raka S7) ----
  const magazineGroup = buildMagazine();
  magazineGroup.visible = false;
  bushGroup.add(magazineGroup);
  // ---- spuit (grup, diposisikan per frame di world.ts: meja ilmuwan S5/S6) ----
  const syringeGroup = buildSyringe();
  syringeGroup.visible = false;
  fieldGroup.add(syringeGroup);
  // ---- buku catatan lapangan (grup, diposisikan per frame di world.ts) ----
  const notebookGroup = buildNotebook();
  notebookGroup.visible = false;
  bushGroup.add(notebookGroup);
  // ---- MIKE 3D (grup, diposisikan per frame di world.ts) ----
  const mike = buildMike();
  bushGroup.add(mike.group);

  return {
    bushGroup, fieldGroup,
    mikeGroup: mike.group, mikeNeck: mike.neck, mikeLegs: mike.legs,
    eyedropperGroup, brainModelGroup: brain.group, brainDrop: brain.drop,
    magazineGroup, syringeGroup, notebookGroup,
    axeGroup, motelGroup, farmSign, fieldSign,
  };
};
export const buildPrison = buildBush;
export const buildShip = buildBush;
