// Static scenery for The Dog Who Waited Nine Years — Video 123.
// SATU Stasiun Shibuya era 1920-an, Tokyo, dalam SATU dunia statis (buildShibuya):
// - PLAZA STASIUN (pusat 0,0,0): trotoar batu (cobble) + bangunan stasiun
//   bata merah era Taisho (atap genteng + jendela lengkung + menara jam +
//   jam stasiun) + gerbang tiket (pagar besi + papan "SHIBUYA").
// - GERBANG TIKET (0,0,-2,6): titik tunggu Hachi — tiang + jeruji besi +
//   papan nama SHIBUYA di atas.
// - PERON + KERETA (pusat -8,0,0): kereta Jepang 1920-an (lokomotif uap
//   + tender + 2 gerbong kayu, ref 04) di atas rel + bantalan + ballast,
//   peron batu + papan jadwal + bangku.
// - ALUN-ALUN PATUNG (pusat 8,0,0): patung perunggu Hachikō di atas alas
//   batu (ref 02) + plaza batu + lampion batu + bangunan latar.
// - POHON SAKURA berlapis (8x, kelopak pink) + pohon jalanan (6x) +
//   semak + rumput berbilah BANYAK di petak tanaman + lampu jalan 1920-an.
// - HACHIKŌ 3D (ref 01): Akita krem-putih, telinga tegak segitiga, ekor
//   melingkar, kalung kulit gelap. Grup dianimasikan per frame di world.ts
//   (hachiAt + jalan + duduk + berbaring S7a + ekor).
// - KORAN 1932 (ref 08): headline terbaca, di tangan Raka (S5/S6).
// - TAS KULIT UENO: di sisi Ueno (S2).
// Bentuk/warna/proporsi = ref-photos/01-11 (REFERENCES.md).
// Anti-flicker: bidang tanah/batu berjarak 0,05-0,1 m, tidak koplanar.
// BLOOM: sumber cahaya HARUS HDR (warna > 1,0) — matahari golden hour +
// cakram matahari di world.ts.
import * as THREE from "three";
import { lam, Kit, Ray } from "./build";
import { ctex, rep, brick, cobbleHD, stoneHD, roofHD } from "./paint";
import { HACHI_SPOT, STATUE_POS, BENCH_POS, TRAIN_Z } from "./story";

export type ShibuyaSet = {
  plazaGroup: THREE.Group; platformGroup: THREE.Group; statueGroup: THREE.Group;
  hachiGroup: THREE.Group; hachiBody: THREE.Group; hachiHead: THREE.Group;
  hachiLegs: THREE.Group[]; hachiTail: THREE.Group; hachiEyes: THREE.Mesh[]; hachiLids: THREE.Mesh[];
  newspaperGroup: THREE.Group; uenoBagGroup: THREE.Group; smokeGroup: THREE.Group;
  gateSign: THREE.Mesh; timetableSign: THREE.Mesh;
};
export type BushSet = ShibuyaSet;
export type PrisonSet = ShibuyaSet;
export type ShipSet = ShibuyaSet;
export type RandomSet = ShibuyaSet;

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

/** Bulu Akita: krem-putih #e8ddc8 + serat halus (garis pendek acak). */
const furTex = () => ctex("hcFur", 256, 256, (g, r) => {
  g.fillStyle = "#e8ddc8"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1200; i++) {
    const x = r() * 256, y = r() * 256, a = r() * Math.PI;
    g.strokeStyle = r() > 0.5 ? "rgba(160,140,110,0.30)" : "rgba(255,248,235,0.35)";
    g.lineWidth = 1 + r() * 1.5;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (4 + r() * 8), y + Math.sin(a) * (4 + r() * 8)); g.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const x = r() * 256, y = r() * 256, rad = 8 + r() * 20;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() > 0.5 ? "rgba(190,170,140,0.14)" : "rgba(255,250,240,0.12)");
    gr.addColorStop(1, "rgba(232,221,200,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
});
/** Kerikil ballast rel: abu-cokelat + batu kecil warna beda-beda. */
const gravelTex = () => ctex("hcGravel", 512, 512, (g, r) => {
  g.fillStyle = "#8a7a66"; g.fillRect(0, 0, 512, 512);
  const cols = ["#9a9a94", "#7a6a58", "#c9bda6", "#e8e2d2", "#5a5348"];
  for (let i = 0; i < 520; i++) {
    const x = r() * 512, y = r() * 512, rad = 5 + r() * 11;
    g.fillStyle = cols[Math.floor(r() * cols.length)];
    g.beginPath(); g.ellipse(x, y, rad, rad * (0.6 + r() * 0.5), r() * 3, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(255,255,255,0.18)";
    g.beginPath(); g.ellipse(x - rad * 0.25, y - rad * 0.3, rad * 0.45, rad * 0.3, 0, 0, Math.PI * 2); g.fill();
  }
});
/** Jam stasiun: muka putih + angka + jarum ~17:00 (kereta sore). */
const clockTex = () => ctex("hcClock", 256, 256, (g) => {
  g.fillStyle = "#f7f1e1"; g.strokeStyle = "#221f2e"; g.lineWidth = 12;
  g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#221f2e"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "bold 34px Georgia, serif";
  for (let i = 1; i <= 12; i++) {
    const a = ((i - 3) * Math.PI) / 6;
    g.fillText(String(i), 128 + 82 * Math.cos(a), 128 + 82 * Math.sin(a));
  }
  g.lineCap = "round";
  g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 62); g.stroke(); // jarum jam -> 12
  g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(178, 150); g.stroke(); // jarum menit -> 5 (17:00)
  g.beginPath(); g.arc(128, 128, 8, 0, 7); g.fill();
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
/** Papan jadwal kereta: header + baris waktu (terbaca di close-up). */
const timetableTex = () => ctex("hcTimetable", 512, 700, (g) => {
  g.fillStyle = "#f2ede4"; g.fillRect(0, 0, 512, 700);
  g.strokeStyle = "#2a2a30"; g.lineWidth = 8; g.strokeRect(8, 8, 496, 684);
  g.fillStyle = "#2a2a30"; g.textAlign = "center";
  g.font = "900 52px Arial, sans-serif"; g.fillText("SHIBUYA", 256, 62);
  g.font = "700 34px Arial, sans-serif"; g.fillText("TIMETABLE", 256, 110);
  g.fillRect(24, 130, 464, 3);
  g.font = "700 36px monospace";
  const rows = ["17:00  TOKYO", "17:15  SHINJUKU", "17:30  IKEBUKURO", "17:45  TOKYO", "18:00  SHINJUKU", "18:15  IKEBUKURO", "18:30  TOKYO", "18:45  SHINJUKU"];
  rows.forEach((r, i) => { g.textAlign = "left"; g.fillText(r, 36, 190 + i * 56); });
  g.textAlign = "center"; g.font = "700 30px Arial, sans-serif";
  g.fillText("EVENING TRAINS", 256, 660);
});
/** Koran 1932: masthead + headline + kolom — TERBACA dalam 1 dtk
 *  (skill: prop kunci WAJIB terbaca). */
const newsTex = () => ctex("hcNews1932", 512, 700, (g) => {
  g.fillStyle = "#efe8d2"; g.fillRect(0, 0, 512, 700);
  g.fillStyle = "#1a1a1a"; g.textAlign = "center";
  g.font = "bold 40px Georgia, serif"; g.fillText("TOKYO ASAHI SHIMBUN", 256, 56);
  g.fillRect(24, 72, 464, 3);
  g.font = "bold 58px Georgia, serif";
  g.fillText("THE DOG", 256, 148); g.fillText("WHO WAITS", 256, 212);
  g.fillRect(24, 236, 464, 2);
  g.font = "italic 30px Georgia, serif";
  g.fillText("Nine years at Shibuya Station", 256, 280);
  // sketsa anjing duduk (siluet sederhana: badan + kepala + telinga)
  g.strokeStyle = "#1a1a1a"; g.lineWidth = 4;
  g.beginPath(); g.ellipse(256, 420, 90, 55, 0, 0, Math.PI * 2); g.stroke(); // badan
  g.beginPath(); g.arc(256, 330, 42, 0, Math.PI * 2); g.stroke(); // kepala
  g.beginPath(); g.moveTo(228, 300); g.lineTo(222, 262); g.lineTo(242, 296); g.closePath(); g.stroke(); // telinga kiri
  g.beginPath(); g.moveTo(284, 300); g.lineTo(290, 262); g.lineTo(270, 296); g.closePath(); g.stroke(); // telinga kanan
  g.beginPath(); g.moveTo(120, 470); g.lineTo(392, 470); g.stroke(); // tanah
  g.fillRect(24, 500, 464, 2);
  g.fillStyle = "#3a3a3a"; // kolom teks
  for (let c = 0; c < 2; c++) for (let y = 0; y < 6; y++) g.fillRect(28 + c * 240, 524 + y * 22, 210 - (y % 3) * 22, 5);
  g.font = "bold 28px Georgia, serif"; g.fillStyle = "#1a1a1a";
  g.fillText("October 1932 — Two Sen", 256, 686);
});

/** HACHIKŌ 3D (ref 01 — REBUILD r7, akar cacat "bola wol"):
 *  Akita krem-putih, panjang ~0,9 m, tinggi bahu ~0,60 m. Kepala di +z
 *  lokal (hadap +z, yaw diputar world.ts).
 *  AKAR CACAT v1: torso = SATU bola r 0,28 skala (0,75,1,0,1,6) + dada +
 *  pantat bola besar → dari depan/belakang siluetnya LINGKARAN (bola wol /
 *  domba); kaki silinder r 0,05 = tongkat tipis; kalung torus di grup KEPALA
 *  (y -0,12) → dari depan kalung melintang di MONCONG seperti kekang;
 *  tanpa leher (kepala menempel di bola); ekor torus R 0,09 kuning terang
 *  mendominasi pantat.
 *  REBUILD: torso MEMANJANG + MERENDAH — bola utama pipih (lebar 0,32,
 *  tinggi 0,37, panjang 0,81) + dada/pantat KECIL (r 0,17, bukan 0,20-0,22)
 *  sehingga profil samping = PERSEGI PANJANG kokoh (panjang > tinggi),
 *  bukan bola; LEHER silinder menghubungkan dada ke kepala; kepala
 *  BESAR (tengkorak r 0,15) + moncong LEBIH SEMPIT (bukan oval raksasa);
 *  KAKI TEBAL (r 0,075/0,062, cakar besar) — bukan tongkat;
 *  KALUNG di LEHER (grup badan, di pangkal leher, miring) — bukan di kepala;
 *  ekor KECIL + GELAP (R 0,075, tube 0,032, furDark) melingkar di atas
 *  pantat — penanda Akita tanpa mendominasi.
 *  Pose dasar DUDUK: badan miring ke atas, kaki depan tegak, kaki belakang
 *  terlipat ke depan. world.ts meluruskan badan + mengayun kaki saat jalan,
 *  dan merebahkan saat berbaring (S7a). Mata tertutup saat berbaring:
 *  lids (kelopak bulu) menggantikan eyes bila lieU > 0,5 (world.ts). */
const buildHachi = (bronze = false, legLen = 0.36, legY = 0.38): { group: THREE.Group; body: THREE.Group; head: THREE.Group; legs: THREE.Group[]; tail: THREE.Group; eyes: THREE.Mesh[]; lids: THREE.Mesh[] } => {
  const g = new THREE.Group();
  const fur = bronze
    ? lam("hcBronze", () => ({ color: "#6a4f33", roughness: 0.55, emissive: "#4a2f12" }))
    : lam("hcFurMat", () => ({ map: furTex(), roughness: 0.95, metalness: 0 }));
  const furDark = bronze
    ? lam("hcBronzeDark", () => ({ color: "#4a3520", roughness: 0.55, emissive: "#2e1c0a" }))
    : lam("hcFurDark", () => ({ color: "#c8b898", roughness: 0.95 }));
  const noseMat = lam("hcNose", () => ({ color: "#2a2018", roughness: 0.5 }));
  const eyeMat = lam("hcEye", () => ({ color: "#14100c", roughness: 0.3 }));
  const collarMat = bronze
    ? lam("hcBronzeCollar", () => ({ color: "#3a2812", roughness: 0.55, emissive: "#2a1a0a" }))
    : lam("hcCollar", () => ({ color: "#3a2a1a", roughness: 0.7 }));
  // badan (grup sendiri — pitch duduk/jalan/berbaring di world.ts)
  const body = new THREE.Group();
  body.position.set(0, 0.40, 0);
  // torso UTAMA pipih-memanjang: lebar 0,32 / tinggi 0,34 / panjang 0,86
  const torso = sph(fur, 0.26, 0, 0, 0, 0.62, 0.66, 1.65);
  body.add(torso);
  // dada + pantat KECIL (r 0,17) — hanya membulatkan ujung, bukan bola kedua
  const chest = sph(fur, 0.17, 0, -0.01, 0.30, 1.0, 1.05, 0.9);
  body.add(chest);
  const rump = sph(fur, 0.17, 0, 0.01, -0.30, 1.0, 0.95, 0.9);
  body.add(rump);
  // LEHER: silinder miring dari dada atas ke pangkal kepala (ref 01: leher
  // tebal berbulu, kepala tidak menempel langsung di badan)
  const neck = cyl(fur, 0.10, 0.13, 0.24, 0, 0.14, 0.40, 12);
  neck.rotation.x = 0.6;
  body.add(neck);
  // KALUNG di pangkal leher (grup BADAN — bukan kepala): torus miring
  // membungkus leher, + liontin kecil di depan dada. (v1: di grup kepala →
  // melintang di moncong seperti kekang.)
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.02, 8, 20), collarMat);
  collar.position.set(0, 0.13, 0.40);
  collar.rotation.x = 1.15;
  collar.castShadow = true;
  body.add(collar);
  const pendant = box(collarMat, 0.035, 0.045, 0.012, 0, 0.015, 0.505);
  body.add(pendant);
  // kepala (grup sendiri — head bob + menoleh di world.ts)
  const head = new THREE.Group();
  head.position.set(0, 0.2, 0.44);
  const skull = sph(fur, 0.15, 0, 0, 0, 1.0, 0.95, 1.0);
  head.add(skull);
  // moncong LEBIH SEMPIT (v1: skala x 1,15 + r 0,1 = oval raksasa seperti kuda nil)
  const muzzle = sph(furDark, 0.095, 0, -0.035, 0.13, 1.05, 0.75, 0.95);
  head.add(muzzle);
  // hidung lebar gelap (ref 01: moncong lebar, hidung dominan)
  const nose = sph(noseMat, 0.05, 0, -0.005, 0.215, 1.3, 0.8, 0.6);
  head.add(nose);
  // mata gelap (dua sisi) + kelopak bulu (mata tertutup saat berbaring S7a)
  const eyes: THREE.Mesh[] = [];
  const lids: THREE.Mesh[] = [];
  for (const s of [-1, 1] as const) {
    const eye = sph(eyeMat, 0.02, s * 0.062, 0.045, 0.125, 1, 1, 1);
    head.add(eye); eyes.push(eye);
    const lid = sph(fur, 0.024, s * 0.062, 0.045, 0.125, 1, 0.55, 0.5);
    lid.visible = false;
    head.add(lid); lids.push(lid);
  }
  // telinga TEGAK segitiga (ref 01 — Akita muda; BUKAN telinga lemas)
  for (const s of [-1, 1] as const) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.14, 4), furDark);
    ear.position.set(s * 0.085, 0.17, 0.0);
    ear.rotation.z = -s * 0.18; ear.rotation.x = -0.1;
    ear.castShadow = true;
    head.add(ear);
  }
  body.add(head);
  // ekor MELINGKAR ke atas (ref 01) — KECIL + GELAP (v1: R 0,09 kuning
  // terang, dari belakang jadi huruf "C" raksasa di tengah pantat)
  const tail = new THREE.Group();
  tail.position.set(0, 0.10, -0.42);
  const tailArc = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.032, 10, 20, Math.PI * 1.4), furDark);
  tailArc.rotation.set(0.3, 0, 2.0);
  tailArc.castShadow = true;
  tail.add(tailArc);
  body.add(tail);
  g.add(body);
  // kaki TEBAL + KOKOH (v1: silinder r 0,05-0,06 = tongkat tipis + cakar
  // pipih). Poros di pinggul DALAM torso (y 0,38 — v1 y 0,32: saat duduk,
  // dada naik menjauhi ujung kaki → ujung silinder pipih kelihatan seperti
  // "tiang" lepas dari badan). Grup berporos di pinggul — ayun jalan +
  // lipat duduk di world.ts.
  // legLen/legY: patung butuh kaki depan PANJANG (duduk tegak: bahu tinggi)
  // — buildHachi(true, 0,55, 0,57): poros naik supaya ujung kaki tetap
  // menapak alas (poros + cakar = 0,04 di atas alas, sama seperti anjing hidup).
  const legs: THREE.Group[] = [];
  for (const [lx, lz] of [[-0.12, 0.28], [0.12, 0.28], [-0.12, -0.28], [0.12, -0.28]] as [number, number][]) {
    const leg = new THREE.Group();
    leg.position.set(lx, legY, lz);
    const shin = cyl(furDark, 0.075, 0.062, legLen, 0, -legLen / 2, 0, 12);
    leg.add(shin);
    const paw = sph(furDark, 0.075, 0, -(legLen - 0.02), 0.03, 1.15, 0.45, 1.35);
    leg.add(paw);
    g.add(leg); legs.push(leg);
  }
  return { group: g, body, head, legs, tail, eyes, lids };
};

/** Pohon sakura: batang cokelat 2 segmen + tajuk pink BERLAPIS (5-7 bola pipih). */
const buildSakuraTree = (h: number, seed: number): THREE.Group => {
  const g = new THREE.Group();
  const bark = lam("hcBarkMat", () => ({ color: "#6a4a3a", roughness: 0.9 }));
  const pinks = ["#f2a0b8", "#e88aa8", "#f7c0d0", "#ef9fb4", "#f5b8c8"];
  const lean = (hh(seed, 2) - 0.5) * 0.2;
  const trunk = cyl(bark, 0.08 * h / 5, 0.14 * h / 5, h * 0.55, 0, h * 0.28, 0, 10);
  trunk.rotation.z = lean; g.add(trunk);
  const trunk2 = cyl(bark, 0.04 * h / 5, 0.08 * h / 5, h * 0.25, lean * h * 0.35, h * 0.62, 0, 8);
  trunk2.rotation.z = lean * 1.4; g.add(trunk2);
  const nLobe = 5 + Math.floor(hh(seed, 4) * 3);
  for (let i = 0; i < nLobe; i++) {
    const lr = (0.8 + hh(seed + i, 6) * 0.9) * h / 5;
    const leaf = sph(lam(`hcSakura${i % 5}`, () => ({ color: pinks[i % 5], roughness: 0.9 })),
      lr, (hh(seed + i, 8) - 0.5) * 1.8 * h / 5, h * (0.78 + hh(seed + i, 10) * 0.24), (hh(seed + i, 12) - 0.5) * 1.8 * h / 5,
      1.2, 0.7, 1.2);
    g.add(leaf);
  }
  return g;
};

/** Pohon jalanan hijau: batang + tajuk berlapis (4-6 bola pipih hijau). */
const buildStreetTree = (h: number, seed: number): THREE.Group => {
  const g = new THREE.Group();
  const bark = lam("hcBarkMat2", () => ({ color: "#5a4232", roughness: 0.9 }));
  const greens = ["#5a7a52", "#6a8a62", "#4a6a4e", "#7a9a6a"];
  const lean = (hh(seed, 2) - 0.5) * 0.16;
  const trunk = cyl(bark, 0.07 * h / 5, 0.12 * h / 5, h * 0.6, 0, h * 0.3, 0, 10);
  trunk.rotation.z = lean; g.add(trunk);
  const nLobe = 4 + Math.floor(hh(seed, 4) * 3);
  for (let i = 0; i < nLobe; i++) {
    const lr = (0.7 + hh(seed + i, 6) * 0.8) * h / 5;
    const leaf = sph(lam(`hcLeaf${i % 4}`, () => ({ color: greens[i % 4], roughness: 0.9 })),
      lr, (hh(seed + i, 8) - 0.5) * 1.5 * h / 5, h * (0.8 + hh(seed + i, 10) * 0.2), (hh(seed + i, 12) - 0.5) * 1.5 * h / 5,
      1.15, 0.72, 1.15);
    g.add(leaf);
  }
  return g;
};

/** Semak hijau: bola pipih bergerombol. */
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

/** Kereta Jepang 1920-an (ref 04): lokomotif uap hitam + tender + 2 gerbong
 *  kayu. Berjalan sepanjang sumbu x di z = TRAIN_Z (-1,8); depan (+x) di
 *  x=-4,0. Pintu penumpang pertama di x=-11,0 (TRAIN_DOOR). */
const buildTrain = (): { group: THREE.Group; smoke: THREE.Group } => {
  const g = new THREE.Group();
  const black = lam("hcTrainBlack", () => ({ color: "#1e1e22", roughness: 0.55 }));
  const iron = lam("hcTrainIron", () => ({ color: "#3a3a44", roughness: 0.5 }));
  const brass = lam("hcTrainBrass", () => ({ color: "#b08a3e", roughness: 0.4 }));
  const wood = lam("hcTrainWood", () => ({ color: "#5a3a22", roughness: 0.85 }));
  const woodLight = lam("hcTrainWoodLight", () => ({ color: "#7a5238", roughness: 0.85 }));
  const glass = lam("hcTrainGlass", () => ({ color: "#2a3a4a", roughness: 0.2 }));
  const red = lam("hcTrainRed", () => ({ color: "#8a2a22", roughness: 0.6 }));
  const z = TRAIN_Z;
  // ---- rel + bantalan + ballast (x -20..-3) ----
  const ballast = box(lam("hcBallast", () => ({ map: rep(gravelTex(), 12, 2) })), 17, 0.12, 3.0, -11.5, -0.06, z);
  ballast.receiveShadow = true;
  g.add(ballast);
  for (const s of [-0.72, 0.72] as const) {
    const rail = box(lam("hcRail", () => ({ color: "#4a4a52", roughness: 0.35 })), 17, 0.1, 0.07, -11.5, 0.05, z + s);
    g.add(rail);
  }
  for (let x = -19.5; x <= -3.5; x += 0.65) {
    g.add(box(lam("hcSleeper", () => ({ color: "#4a3426", roughness: 0.9 })), 0.24, 0.06, 2.2, x, 0.0, z));
  }
  // ---- lokomotif (depan x=-4,0; boiler + cerobong + kabin) ----
  const loco = new THREE.Group();
  // boiler: silinder sumbu x, r 0,75, panjang 3,2, pusat (-5,8, 1,35)
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 3.2, 20), black);
  boiler.rotation.z = Math.PI / 2; boiler.position.set(-5.8, 1.35, z);
  boiler.castShadow = true; boiler.receiveShadow = true;
  loco.add(boiler);
  // smokebox depan (cakram lebih gelap + pintu bulat)
  const smokebox = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.25, 20), iron);
  smokebox.rotation.z = Math.PI / 2; smokebox.position.set(-4.15, 1.35, z);
  loco.add(smokebox);
  const lampDoor = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 16), brass);
  lampDoor.rotation.z = Math.PI / 2; lampDoor.position.set(-4.02, 1.35, z);
  loco.add(lampDoor);
  // cerobong (tumpukan asap) di (-4,9, 2,35)
  loco.add(cyl(black, 0.16, 0.24, 0.9, -4.9, 2.5, z, 12));
  loco.add(cyl(iron, 0.26, 0.2, 0.15, -4.9, 2.95, z, 12));
  // kubah uap + kubah pasir kuningan di atas boiler
  loco.add(sph(brass, 0.28, -5.6, 2.15, z, 1, 0.7, 1));
  loco.add(sph(brass, 0.22, -6.6, 2.1, z, 1, 0.7, 1));
  // kabin masinis: kotak 1,8 x 2,2 x 2,2 di (-7,8, 1,1..3,3) + jendela
  // (r9: kaca + kusen buildWindow — v1 kaca gelap polos = lubang hitam)
  loco.add(box(black, 1.8, 2.2, 2.2, -7.8, 2.2, z));
  for (const s of [-0.6, 0.6] as const) {
    const cabWin = buildWindow(0.7, 0.7);
    cabWin.rotation.y = Math.PI / 2; // menghadap timur (+x)
    cabWin.position.set(-6.92, 2.6, z + s);
    loco.add(cabWin);
  }
  loco.add(box(wood, 1.9, 0.15, 2.4, -7.8, 3.35, z)); // atap kabin
  // cowcatcher di depan bawah: KISI miring (bukan panel merah solid seperti
  // layar — v1: kotak merah 0,9x1,6 miring terbaca seperti "layar" merah).
  // Panel merah gelap + 4 bilah besi horizontal + 2 tiang vertikal.
  const cow = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.8, 1.5), lam("hcCowRed", () => ({ color: "#6a2018", roughness: 0.6 })));
  cow.position.set(-4.0, 0.45, z); cow.rotation.z = 0.5; cow.castShadow = true;
  loco.add(cow);
  for (let i = 0; i < 4; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 1.45), iron);
    const sy = 0.18 + i * 0.19, sx = -4.0 + (0.45 - sy) * 0.55;
    slat.position.set(sx, sy, z); slat.rotation.z = 0.5;
    loco.add(slat);
  }
  for (const s of [-0.6, 0.6] as const) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.8, 0.05), iron);
    bar.position.set(-4.0, 0.45, z + s); bar.rotation.z = 0.5;
    loco.add(bar);
  }
  // headlamp kuningan di depan atas
  loco.add(box(brass, 0.18, 0.24, 0.24, -4.1, 2.15, z));
  // roda penggerak: 3 roda besar r 0,7 + roda depan r 0,45 + batang penghubung
  const wheelGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.12, 20);
  wheelGeo.rotateX(Math.PI / 2);
  for (const wx of [-5.4, -6.4, -7.4] as const) {
    for (const s of [-0.78, 0.78] as const) {
      const w = new THREE.Mesh(wheelGeo, iron);
      w.position.set(wx, 0.7, z + s); w.castShadow = true;
      loco.add(w);
    }
  }
  const truckGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.12, 16);
  truckGeo.rotateX(Math.PI / 2);
  for (const s of [-0.78, 0.78] as const) {
    const w = new THREE.Mesh(truckGeo, iron);
    w.position.set(-4.5, 0.45, z + s);
    loco.add(w);
  }
  for (const s of [-0.85, 0.85] as const) {
    loco.add(box(iron, 3.0, 0.08, 0.06, -6.4, 0.7, z + s)); // batang penghubung
  }
  g.add(loco);
  // ---- tender (batubara) x -8,9..-11,1 ----
  const tender = new THREE.Group();
  tender.add(box(black, 2.2, 1.4, 2.0, -10.0, 1.0, z));
  tender.add(box(wood, 2.3, 0.12, 2.1, -10.0, 1.75, z)); // bibir atas
  for (let i = 0; i < 8; i++) { // tumpukan batubara
    tender.add(sph(lam("hcCoal", () => ({ color: "#14100c", roughness: 0.4 })),
      0.16 + hh(i, 61) * 0.1, -10.6 + hh(i, 62) * 1.2, 1.85, z + (hh(i, 63) - 0.5) * 1.2, 1.2, 0.6, 1));
  }
  const tWheelGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.12, 16);
  tWheelGeo.rotateX(Math.PI / 2);
  for (const wx of [-9.4, -10.6] as const) for (const s of [-0.78, 0.78] as const) {
    const w = new THREE.Mesh(tWheelGeo, iron);
    w.position.set(wx, 0.5, z + s);
    tender.add(w);
  }
  g.add(tender);
  // ---- 2 gerbong kayu (pintu geser + jendela banyak, ref 04) ----
  for (let ci = 0; ci < 2; ci++) {
    const cx = -12.6 - ci * 4.4; // gerbong 1: -10,4..-14,8; gerbong 2: -14,8..-19,2
    const car = new THREE.Group();
    car.add(box(wood, 4.4, 2.3, 2.4, cx, 1.55, z)); // badan kayu
    car.add(box(woodLight, 4.5, 0.18, 2.5, cx, 2.78, z)); // atap melengkung (kotak pipih)
    car.add(box(wood, 4.5, 0.12, 2.5, cx, 0.45, z)); // bawah badan
    // jendela: 5 per sisi (r9: kaca + kusen + mullion buildWindow — v1
    // kaca gelap polos #2a3a4a = lubang hitam di gerbong, kelihatan di
    // s3b-door/train-330; sisi utara diputar π supaya kusen menghadap
    // keluar)
    for (let wi = 0; wi < 5; wi++) {
      const wx = cx - 1.7 + wi * 0.85;
      for (const s of [-1.21, 1.21] as const) {
        const win = buildWindow(0.5, 0.8);
        if (s < 0) win.rotation.y = Math.PI;
        win.position.set(wx, 1.85, z + s);
        car.add(win);
      }
    }
    // pintu geser (lebih lebar, di tengah sisi selatan + utara) — pintu
    // pertama (x=-11,0) = TRAIN_DOOR, tempat Ueno turun
    for (const s of [-1.21, 1.21] as const) {
      car.add(box(woodLight, 0.9, 1.9, 0.05, cx + 1.6, 1.35, z + s));
    }
    // roda bogie: 4 roda kecil per gerbong
    const cWheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.12, 14);
    cWheelGeo.rotateX(Math.PI / 2);
    for (const wx of [cx - 1.6, cx + 1.6] as const) for (const s of [-0.78, 0.78] as const) {
      const w = new THREE.Mesh(cWheelGeo, iron);
      w.position.set(wx, 0.42, z + s);
      car.add(w);
    }
    g.add(car);
  }
  // ---- asap CEROBONG: uap putih-abu LEMBUT (MeshBasic — tidak kena
  //  cahaya biru hemi/sky). v1: MeshLambert #d8d8d8 → di still jadi gumpalan
  //  BIRU transparan besar. ----
  const smoke = new THREE.Group();
  const smokeMat = new THREE.MeshBasicMaterial({ color: "#e9e5dc", transparent: true, opacity: 0.38, depthWrite: false });
  for (let i = 0; i < 4; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.38 + i * 0.13, 12, 10), smokeMat);
    puff.position.set(-4.9 + i * 0.22, 3.25 + i * 0.5, z + (i % 2 ? 0.12 : -0.08));
    puff.scale.set(1, 0.7, 1);
    smoke.add(puff);
  }
  g.add(smoke);
  return { group: g, smoke };
};

/** Jendela gedung BERKACA + KUSEN (r7, akar "kotak hitam polos"): kaca
 *  biru-abu terang sedikit reflektif + kusen krem + mullion vertikal +
 *  horizontal — bukan lubang hitam. Menghadap +z (fasad selatan). */
const buildWindow = (w: number, h: number): THREE.Group => {
  const g = new THREE.Group();
  const frameMat = lam("hcWinFrame", () => ({ color: "#d8cbb0", roughness: 0.85 }));
  const glassMat = lam("hcWinGlass", () => ({ color: "#7a9ab8", roughness: 0.25, emissive: "#2a3a4a" }));
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.06), frameMat);
  frame.castShadow = true; frame.receiveShadow = true;
  g.add(frame);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), glassMat);
  glass.position.z = 0.01;
  g.add(glass);
  const mullV = new THREE.Mesh(new THREE.BoxGeometry(0.05, h, 0.1), frameMat);
  mullV.position.z = 0.02;
  g.add(mullV);
  const mullH = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.1), frameMat);
  mullH.position.z = 0.02;
  g.add(mullH);
  return g;
};

/** Bangunan stasiun bata merah era Taisho (ref 03): aula utama + menara jam.
 *  Depan (fasad +z) di z=-7, atap genteng, jendela lengkung, pintu besar. */
const buildStation = (g: THREE.Group) => {
  const brickMat = lam("hcBrick", () => ({ map: rep(brick(), 6, 3) }));
  const brickDark = lam("hcBrickDark", () => ({ map: rep(brick(), 4, 2) }));
  const stone = lam("hcStoneTrim", () => ({ map: stoneHD("hcStoneTrim") }));
  const glass = lam("hcGlass", () => ({ color: "#7a9ab8", roughness: 0.25, emissive: "#2a3a4a" }));
  const roofMat = lam("hcRoofTile", () => ({ map: roofHD("#5a4a42") }));
  // aula utama: x -9..9, y 0..6,5, z -10..-7
  g.add(box(brickMat, 18, 6.5, 3, 0, 3.25, -8.5));
  // atap pelana: dua bidang miring + bubungan
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.18, 2.4), roofMat);
  roofL.position.set(0, 7.4, -9.2); roofL.rotation.x = 0.5; roofL.castShadow = true; roofL.receiveShadow = true;
  g.add(roofL);
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.18, 2.4), roofMat);
  roofR.position.set(0, 7.4, -7.8); roofR.rotation.x = -0.5; roofR.castShadow = true; roofR.receiveShadow = true;
  g.add(roofR);
  g.add(box(roofMat, 18.6, 0.22, 0.5, 0, 8.15, -8.5)); // bubungan
  // plinth batu di bawah fasad + cornice di bawah atap
  g.add(box(stone, 18.2, 0.5, 3.2, 0, 0.25, -8.5));
  g.add(box(stone, 18.2, 0.3, 0.3, 0, 6.35, -6.95));
  // pintu masuk besar (lengkung): kotak gelap + bingkai batu + daun pintu
  g.add(box(stone, 3.2, 4.0, 0.25, 0, 2.0, -6.95));
  g.add(box(glass, 2.4, 3.4, 0.15, 0, 1.7, -6.9));
  g.add(box(lam("hcDoorWood", () => ({ color: "#4a2a1a", roughness: 0.8 })), 2.4, 1.6, 0.1, 0, 0.8, -6.82));
  // jendela lengkung: 3 kiri + 3 kanan (kaca berkusen + mullion + ambang)
  for (const wx of [-7.2, -4.6, -2.2, 2.2, 4.6, 7.2] as const) {
    const win = buildWindow(1.0, 2.3);
    win.position.set(wx, 3.6, -6.92);
    g.add(win);
    g.add(box(stone, 1.4, 0.18, 0.3, wx, 2.35, -6.9)); // ambang bawah
    // lengkung atas: setengah silinder pipih
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.15, 12, 1, false, 0, Math.PI), glass);
    arch.rotation.z = Math.PI / 2; arch.rotation.y = Math.PI / 2;
    arch.position.set(wx, 4.75, -6.9);
    g.add(arch);
  }
  // jendela lantai 2 kecil (6x, di atas)
  for (const wx of [-7.2, -4.6, -2.2, 2.2, 4.6, 7.2] as const) {
    const win = buildWindow(0.85, 0.85);
    win.position.set(wx, 5.6, -6.92);
    g.add(win);
  }
  // menara jam (x=-6,5, z=-8,5): bata, y 0..11, jam di y 9,5 (muka +z), atap piramida
  g.add(box(brickDark, 2.4, 11, 2.4, -6.5, 5.5, -8.5));
  g.add(box(stone, 2.6, 0.4, 2.6, -6.5, 0.2, -8.5));
  g.add(box(stone, 2.6, 0.3, 0.3, -6.5, 8.2, -7.25));
  const clockFace = new THREE.Mesh(new THREE.CircleGeometry(0.95, 28),
    new THREE.MeshLambertMaterial({ map: clockTex() }));
  clockFace.position.set(-6.5, 9.5, -7.28);
  clockFace.castShadow = true;
  g.add(clockFace);
  const clockRim = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.07, 8, 28), stone);
  clockRim.position.set(-6.5, 9.5, -7.26);
  g.add(clockRim);
  // atap piramida menara (kerucut 4 sisi)
  const pyr = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.8, 4), roofMat);
  pyr.position.set(-6.5, 11.9, -8.5); pyr.rotation.y = Math.PI / 4;
  pyr.castShadow = true;
  g.add(pyr);
  // papan nama stasiun kecil di atas pintu: "SHIBUYA STATION"
  const nameBoard = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.6),
    new THREE.MeshLambertMaterial({ map: signTex("SHIBUYA", "STATION", "#2a2a30", "#f2ede4") }));
  nameBoard.position.set(0, 5.9, -6.9);
  g.add(nameBoard);
};

/** Lampu jalan era 1920-an: tiang besi + lengan + kaca hangat. */
const buildLamp = (x: number, z: number, h = 3.2): THREE.Group => {
  const g = new THREE.Group();
  const iron = lam("hcLampIron", () => ({ color: "#2a2a30", roughness: 0.6 }));
  const warm = new THREE.MeshLambertMaterial({ color: "#ffd27a", emissive: "#cc8a3a", emissiveIntensity: 0.6 });
  g.add(cyl(iron, 0.05, 0.08, h, 0, h / 2, 0, 8));
  g.add(cyl(iron, 0.1, 0.12, 0.15, 0, 0.08, 0, 8));
  g.add(box(iron, 0.7, 0.06, 0.06, 0.3, h - 0.1, 0));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), warm);
  lamp.position.set(0.62, h - 0.18, 0);
  g.add(lamp);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.18, 10), iron);
  cap.position.set(0.62, h + 0.02, 0);
  g.add(cap);
  g.position.set(x, 0, z);
  return g;
};

/** Bangku stasiun kayu: dudukan + sandaran + kaki besi. */
const buildBench = (x: number, z: number, yaw = 0): THREE.Group => {
  const g = new THREE.Group();
  const wood = lam("hcBenchWood", () => ({ color: "#6a4a2a", roughness: 0.8 }));
  const iron = lam("hcBenchIron", () => ({ color: "#2a2a30", roughness: 0.6 }));
  g.add(box(wood, 1.8, 0.07, 0.45, 0, 0.45, 0));
  g.add(box(wood, 1.8, 0.5, 0.06, 0, 0.85, -0.22));
  g.add(box(wood, 1.8, 0.07, 0.06, 0, 1.1, -0.24));
  for (const s of [-0.75, 0.75] as const) {
    g.add(box(iron, 0.06, 0.45, 0.45, s, 0.22, 0));
    g.add(box(iron, 0.06, 0.7, 0.06, s, 0.75, -0.22));
  }
  g.position.set(x, 0, z);
  g.rotation.y = yaw;
  return g;
};

/** Lampion batu (tōrō) di alun-alun patung. */
const buildStoneLantern = (x: number, z: number): THREE.Group => {
  const g = new THREE.Group();
  const stone = lam("hcLanternStone", () => ({ color: "#9a9a94", roughness: 0.95 }));
  g.add(box(stone, 0.5, 0.25, 0.5, 0, 0.12, 0));
  g.add(cyl(stone, 0.12, 0.14, 0.7, 0, 0.6, 0, 8));
  g.add(box(stone, 0.45, 0.3, 0.45, 0, 1.1, 0));
  g.add(box(stone, 0.55, 0.12, 0.55, 0, 1.3, 0));
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.3, 4), stone);
  cap.position.set(0, 1.5, 0); cap.rotation.y = Math.PI / 4; cap.castShadow = true;
  g.add(cap);
  g.position.set(x, 0, z);
  return g;
};

export const buildShibuya = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): ShibuyaSet => {
  void kit; void rays;
  const plazaGroup = new THREE.Group();
  const platformGroup = new THREE.Group();
  const statueGroup = new THREE.Group();
  root.add(plazaGroup, platformGroup, statueGroup);

  // ---- tanah dasar jauh (mengisi horizon, y=-0,05) ----
  {
    const far = new THREE.Mesh(new THREE.CircleGeometry(90, 48),
      lam("hcFarGround", () => ({ color: "#8a9a7a", roughness: 1 })));
    far.rotation.x = -Math.PI / 2; far.position.set(0, -0.05, 0);
    far.receiveShadow = true;
    plazaGroup.add(far);
  }
  // ---- trotoar batu plaza (x -6..16, z -6..7) + peron (x -16..-6, z -0,5..3) ----
  {
    const plaza = new THREE.Mesh(new THREE.BoxGeometry(22, 0.1, 13),
      lam("hcPlaza", () => ({ map: rep(cobbleHD(), 11, 7) })));
    plaza.position.set(5, -0.05, 0.5);
    plaza.receiveShadow = true;
    plazaGroup.add(plaza);
    const plat = new THREE.Mesh(new THREE.BoxGeometry(10, 0.1, 3.5),
      lam("hcPlatform", () => ({ map: rep(stoneHD("hcPlatform"), 5, 2) })));
    plat.position.set(-11, -0.05, 1.25);
    plat.receiveShadow = true;
    platformGroup.add(plat);
    // garis tepi peron (kuning pudar) di z=-0,4
    const edge = new THREE.Mesh(new THREE.BoxGeometry(10, 0.02, 0.25),
      lam("hcPlatEdge", () => ({ color: "#c8b060", roughness: 0.9 })));
    edge.position.set(-11, 0.01, -0.4);
    platformGroup.add(edge);
    // jalan batu penghubung plaza -> peron (x -6..-4, z -0,5..3)
    const link = new THREE.Mesh(new THREE.BoxGeometry(2, 0.1, 3.5),
      lam("hcLink", () => ({ map: rep(cobbleHD(), 1, 2) })));
    link.position.set(-5, -0.05, 1.25);
    link.receiveShadow = true;
    plazaGroup.add(link);
  }
  // ---- rumput berbilah BANYAK — REBUILD r7 (akar "pagar piket neon"):
  //  v1: bilah segitiga lebar 0,04 m x tinggi 0,38 m, skala s.d. 1,6x1,4
  //  = bilah s.d. 0,85 m TINGGI + 6 cm LEBAR, warna neon #8cc85e/#b8cf5e
  //  + emissive hijau 0,4 → di depan lensa (petak z 5,6-6,6 tepat di jalur
  //  kamera S7a/S5) jadi pagar piket raksasa menutupi 1/3 frame bawah.
  //  REBUILD: bilah TIPIS MERUNCING (lebar 0,016 m, tinggi 0,24 m, ujung
  //  melengkung), skala kecil (maks ~0,24 m), warna PER BILAH dari palet
  //  hijau redup (muda/tua + sedikit kuning kehijauan, BUKAN neon),
  //  emissive kecil 0,25, lebih rapat (3200 bilah) + tanah terlihat di sela
  //  rumpun (petak dipisah, koridor kamera S5 x 0..3 dan S7a x 7,5..11,5
  //  DIKOSONGKAN — tidak ada bilah di depan lensa). ----
  {
    const bladeGeo = new THREE.BufferGeometry();
    const verts = new Float32Array([
      -0.008, 0, 0, 0.008, 0, 0, 0.006, 0.24, 0,
      -0.008, 0, 0, 0.006, 0.24, 0, -0.002, 0.24, 0,
    ]);
    bladeGeo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    bladeGeo.computeVertexNormals();
    const bladeCols = ["#4f7d33", "#5d8a3a", "#6a9a44", "#7a9e4e", "#476b2e", "#8a9a4e"];
    const bladeMat = new THREE.MeshLambertMaterial({ color: "#ffffff", side: THREE.DoubleSide, emissive: "#16280c", emissiveIntensity: 0.25 });
    const strips: { x0: number; x1: number; z0: number; z1: number }[] = [
      { x0: -12, x1: -1, z0: 5.6, z1: 6.6 },   // petak selatan plaza, barat koridor S5
      { x0: 3, x1: 7.5, z0: 5.6, z1: 6.6 },    // petak selatan plaza, timur koridor S5
      { x0: 11.5, x1: 14, z0: 5.6, z1: 6.6 },  // petak selatan plaza, timur koridor S7a
      { x0: 5, x1: 7.5, z0: 4.2, z1: 5.0 },    // petak alun-alun patung, barat koridor S7a
      { x0: 11.5, x1: 14, z0: 4.2, z1: 5.0 },  // petak alun-alun patung, timur koridor S7a
      { x0: -15, x1: -7, z0: 2.2, z1: 2.9 },   // petak tepi peron
      { x0: -6, x1: 6, z0: -5.8, z1: -5.0 },   // petak depan stasiun
    ];
    const N = 3200;
    const inst = new THREE.InstancedMesh(bladeGeo, bladeMat, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const v = new THREE.Vector3(), sc = new THREE.Vector3();
    const col = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const s = strips[i % strips.length];
      const x = s.x0 + hh(i, 1) * (s.x1 - s.x0);
      const z = s.z0 + hh(i, 2) * (s.z1 - s.z0);
      e.set((hh(i, 3) - 0.5) * 0.5, hh(i, 4) * Math.PI * 2, (hh(i, 5) - 0.5) * 0.5);
      q.setFromEuler(e);
      const ss = 0.55 + hh(i, 6) * 0.45;
      sc.set(ss, ss * (0.7 + hh(i, 7) * 0.3), ss);
      m4.compose(v.set(x, 0, z), q, sc);
      inst.setMatrixAt(i, m4);
      col.set(bladeCols[Math.floor(hh(i, 9) * bladeCols.length)]);
      inst.setColorAt(i, col);
    }
    inst.castShadow = false; inst.receiveShadow = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    plazaGroup.add(inst);
    // tanah petak (cokelat gelap, di bawah bilah)
    const soil = lam("hcSoil", () => ({ color: "#5a4632", roughness: 1 }));
    for (const s of strips) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(s.x1 - s.x0, 0.06, s.z1 - s.z0), soil);
      p.position.set((s.x0 + s.x1) / 2, 0.0, (s.z0 + s.z1) / 2);
      p.receiveShadow = true;
      plazaGroup.add(p);
    }
  }
  // ---- bangunan stasiun bata merah + menara jam ----
  buildStation(plazaGroup);
  // ---- gerbang tiket (0,0,-2,6) + papan SHIBUYA ----
  let gateSign: THREE.Mesh;
  {
    const iron = lam("hcGateIron", () => ({ color: "#2a2a30", roughness: 0.55 }));
    const stone = lam("hcGateStone", () => ({ color: "#9a9a94", roughness: 0.95 }));
    for (const s of [-0.9, 0.9] as const) {
      plazaGroup.add(box(stone, 0.22, 1.4, 0.22, s, 0.7, -2.6));
      plazaGroup.add(sph(stone, 0.14, s, 1.5, -2.6, 1, 0.9, 1));
    }
    // jeruji besi kiri + kanan (tiang vertikal tipis)
    for (const side of [-1, 1] as const) {
      for (let i = 0; i < 7; i++) {
        const x = side * (1.05 + i * 0.22);
        plazaGroup.add(box(iron, 0.04, 1.1, 0.04, x, 0.55, -2.6));
      }
      plazaGroup.add(box(iron, 1.6, 0.06, 0.06, side * 1.8, 1.08, -2.6));
      plazaGroup.add(box(iron, 1.6, 0.06, 0.06, side * 1.8, 0.15, -2.6));
    }
    // tiang papan nama + papan SHIBUYA di atas gerbang — DITURUNKAN r7
    // (y 2,85 → 1,95): papan v1 terlalu tinggi — di S1 hook + S4 salju papan
    // terpotong tepi atas frame; di S3a hanya "STATION" terbaca. Papan
    // rendah tetap di atas jeruji (1,08) + di bawah ujung tiang (2,75).
    for (const s of [-1.15, 1.15] as const) {
      plazaGroup.add(box(iron, 0.08, 1.5, 0.08, s, 2.0, -2.6));
    }
    gateSign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5),
      new THREE.MeshLambertMaterial({ map: signTex("SHIBUYA", "STATION", "#f2ede4", "#1a1a1a") }));
    gateSign.position.set(0, 1.95, -2.6);
    plazaGroup.add(gateSign);
  }
  // ---- papan jadwal kereta (3,4,0,-2,2) ----
  let timetableSign: THREE.Mesh;
  {
    const post = cyl(lam("hcTTPost", () => ({ color: "#5a3b2a", roughness: 0.85 })), 0.04, 0.04, 1.6, 3.4, 0.8, -2.2, 8);
    plazaGroup.add(post);
    timetableSign = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.24),
      new THREE.MeshLambertMaterial({ map: timetableTex() }));
    timetableSign.position.set(3.4, 1.75, -2.2);
    timetableSign.rotation.y = -0.25;
    plazaGroup.add(timetableSign);
    // bingkai papan
    plazaGroup.add(box(lam("hcTTFrame", () => ({ color: "#5a3b2a", roughness: 0.85 })), 1.0, 1.34, 0.05, 3.4, 1.75, -2.26));
  }
  // ---- bangku stasiun (-2,5,0,1,4 — sisi barat plaza, di luar garis pandang S4) + bangku peron ----
  plazaGroup.add(buildBench(BENCH_POS[0], BENCH_POS[2], 0));
  platformGroup.add(buildBench(-13.5, 2.2, 0));
  // ---- lampu jalan 1920-an (7x, hindari koridor kamera tengah).
  //  r7: (-3,3) DIPINDAH ke (5,5,5,0) — tiang itu tepat di sumbu pandang
  //  kamera wide S2 (pos baru) dan membelah frame jadi dua (masih di still
  //  s2-wide v1 sebagai tiang hitam tengah frame). ----
  for (const [lx, lz] of [[5.5, 5.0], [3, 3], [-3, -1.5], [3, -1.5], [-10, 2], [7, 3], [12, 3]] as [number, number][]) {
    plazaGroup.add(buildLamp(lx, lz));
  }
  // ---- lampion batu foreground wide S2 (di sumbu pandang wide, tepi bawah
  //  frame — prop foreground; di luar koridor kamera S5/S4/S1) ----
  statueGroup.add(buildStoneLantern(-4.0, 4.0)); // r8: (-2,2,5,2) = 3 m dari kamera wide S2 → menara raksasa di foreground; (-4,4) = 6,6 m → 27% tinggi frame, di luar koridor S5/S4/S1
  // ---- pohon sakura berlapis (8x) + pohon jalanan (6x) ----
  const sakuraPos: [number, number, number][] = [
    [3.0, 9.0, 5.5], [6.5, 4.5, 5.0], [-14.5, -3.0, 4.5], [-15.5, -5.0, 5.2],
    [14.0, 2.0, 5.0], [15.0, 5.5, 4.8], [-16.0, 8.0, 5.0], [13.5, -1.5, 5.5],
  ];
  sakuraPos.forEach(([x, z, h], i) => {
    const t = buildSakuraTree(h, i + 1);
    t.position.set(x, 0, z);
    t.rotation.y = hh(i, 16) * Math.PI * 2;
    plazaGroup.add(t);
  });
  const streetPos: [number, number, number][] = [
    [-10, 6.5, 5.0], [-6.5, 6.5, 4.5], [6.5, 6.5, 5.0], [13.5, 7.5, 4.5],
    [-14, 4.5, 4.5], [14, 4.5, 5.0],
  ]; // r11: pohon (10,6,5) DIPINDAH ke (13,5,7,5) — kanopi hijaunya (x 8..12,
  // z 4,5..8,5, y 3..5,5) TEPAT di koridor crane S7c (kamera x 9,5, z 8,5,
  // naik y 2,5→5,0): still r9/r10 f1930-f1970 = daun hijau memenuhi frame,
  // f1950 = lapangan hijau polos (kamera DI DALAM kanopi). Pohon baru 4 m
  // di timur koridor (76° di luar sumbu pandang S7c) + di luar frame
  // orbit S6/S7a/S7b (di belakang/di luar sudut pandang kamera-kamera itu).
  streetPos.forEach(([x, z, h], i) => {
    const t = buildStreetTree(h, 30 + i);
    t.position.set(x, 0, z);
    t.rotation.y = hh(i, 36) * Math.PI * 2;
    plazaGroup.add(t);
  });
  // ---- semak (12x) di tepi plaza + sekitar patung ----
  for (let i = 0; i < 12; i++) {
    const a = hh(i, 21) * Math.PI * 2;
    const d = 5.5 + hh(i, 22) * 8;
    const px = Math.cos(a) * d, pz = Math.sin(a) * d + 1;
    if (px > -6 && px < 6 && pz > -2 && pz < 5) continue; // jangan di tengah plaza
    if (px > 5 && px < 14 && pz > -3 && pz < 4) continue; // jangan di alun-alun patung
    if (px > -13 && px < -3 && pz > 0 && pz < 4) continue; // jangan di peron / koridor kamera S2-S3b
    if (px > -1 && px < 4 && pz > 4 && pz < 8) continue; // jangan di koridor kamera S5
    if (px > 7 && px < 12.5 && pz > 3.5 && pz < 9) continue; // jangan di koridor kamera S6-S7c
    const s = buildShrub(0.45 + hh(i, 23) * 0.4, i + 31);
    s.position.set(px, 0, pz);
    plazaGroup.add(s);
  }
  // ---- kereta 1920-an + asap (peron) ----
  const train = buildTrain();
  platformGroup.add(train.group);
  // ---- alun-alun patung: plaza batu + patung perunggu + lampion + bangunan latar ----
  {
    const plazaStone = new THREE.Mesh(new THREE.BoxGeometry(9, 0.1, 8),
      lam("hcStatuePlaza", () => ({ map: rep(cobbleHD(), 5, 4) })));
    plazaStone.position.set(9.5, -0.05, 1);
    plazaStone.receiveShadow = true;
    statueGroup.add(plazaStone);
    // alas batu patung RENDAH (r7: tinggi 1,1 → 0,6 m) + patung perunggu
    // DUDUK TEGAK (ref 02 — REBUILD r7/r8, akar "kuda nil"): v1 patung =
    // buildHachi lama (bola horizontal + kepala kecil + kaki tongkat) +
    // body pitch -0,3 → dari samping: badan tong + kepala kecil bermoncong
    // + tanpa telinga/ekor + warna ungu-abu di cahaya silver = KUDA NIL.
    // r7: model Hachi baru + pitch -0,55 — MASIH SALAH: torso 31° di atas
    // horizontal = anjing MENJUNGKIR (kepala di atas, pantat di bawah,
    // diagonal) — bukan duduk. r8: body pitch -0,85 (49°) — bentuk duduk
    // sudah benar, TAPI torso masih terbaca DIAGONAL dari kamera selatan
    // + kepala menengadah 57° terlalu tegak (moncong + telinga terbaca
    // dari bawah). r9: body pitch -1,25 (72° — sumbu torso HAMPIR
    // VERTIKAL seperti patung di ref 02: dada di atas, pantat di bawah,
    // kaki depan lurus ke bawah) + head pitch +0,45 (total -0,80 =
    // moncong 46° ke atas — menatap stasiun tapi kepala terbaca dari
    // samping, bukan dari bawah). Kaki depan PANJANG (legLen 0,55, poros
    // 0,57 — bahu duduk itu tinggi, kaki pendek v1 tidak sampai ke dada)
    // + kaki belakang TEGAK (bukan terlipat: pantat menutupi pangkalnya,
    // cakar menapak alas di samping seperti ref 02).
    // Warna perunggu patina cokelat gelap kehijauan + emissive hangat
    // KUAT (di buildHachi bronze) — BUKAN ungu-abu di cahaya silver.
    statueGroup.add(box(lam("hcPedestal", () => ({ map: stoneHD("hcPedestal") })), 1.3, 0.6, 1.3, STATUE_POS[0], 0.3, STATUE_POS[2]));
    statueGroup.add(box(lam("hcPedestalCap", () => ({ color: "#b7b4ad", roughness: 0.9 })), 1.5, 0.12, 1.5, STATUE_POS[0], 0.66, STATUE_POS[2]));
    const statue = buildHachi(true, 0.55, 0.57);
    statue.group.position.set(STATUE_POS[0], 0.72, STATUE_POS[2]);
    statue.group.rotation.y = -Math.PI / 2; // menghadap barat (ke stasiun)
    statue.group.scale.setScalar(1.35);
    statue.body.rotation.x = -1.25; // duduk tegak (pose patung ref 02)
    statue.head.rotation.x = 0.45; // kepala menengadah 46° ke stasiun
    statueGroup.add(statue.group);
    // lampion batu di samping patung
    statueGroup.add(buildStoneLantern(7.6, -1.6));
    statueGroup.add(buildStoneLantern(11.4, -1.6));
    // bangunan latar alun-alun (z=-8..-12, x 4..14): bata + plester, jendela
    const bgBrick = lam("hcBgBrick", () => ({ map: rep(brick(), 5, 3) }));
    const bgPlaster = lam("hcBgPlaster", () => ({ color: "#d8c49a", roughness: 0.95 }));
    const bgRoof = lam("hcBgRoof", () => ({ map: roofHD("#4a3a3a") }));
    const bgDefs: [number, number, number, number, number, THREE.Material][] = [
      [5.5, -9.5, 5, 7, 8, bgBrick], [11.5, -10, 6, 8, 9, bgPlaster], [14.5, -8.5, 4, 6, 7, bgBrick],
    ];
    for (const [bx, bz, bw, bd, bh, mat] of bgDefs) {
      statueGroup.add(box(mat, bw, bh, bd, bx, bh / 2, bz));
      statueGroup.add(box(bgRoof, bw + 0.4, 0.25, bd + 0.4, bx, bh + 0.12, bz));
      for (let fl = 0; fl < Math.floor(bh / 2.8); fl++) {
        for (let wi = 0; wi < Math.floor(bw / 2.2); wi++) {
          const wx = bx - bw / 2 + 1.1 + wi * 2.2;
          // jendela BERKACA + kusen + mullion (r7: kotak hitam polos → kaca)
          const win = buildWindow(0.9, 1.2);
          win.position.set(wx, 1.6 + fl * 2.8, bz + bd / 2 + 0.03);
          statueGroup.add(win);
        }
      }
    }
  }
  // ---- koran 1932 (grup, diposisikan per frame di world.ts di tangan Raka) ----
  const newspaperGroup = new THREE.Group();
  {
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42),
      new THREE.MeshLambertMaterial({ map: newsTex(), side: THREE.DoubleSide }));
    paper.castShadow = true;
    newspaperGroup.add(paper);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42),
      new THREE.MeshLambertMaterial({ color: "#e8e0c8", side: THREE.DoubleSide }));
    back.position.set(0, 0, -0.004);
    newspaperGroup.add(back);
  }
  newspaperGroup.visible = false;
  plazaGroup.add(newspaperGroup);
  // ---- tas kulit Ueno (grup, diposisikan per frame di world.ts di sisi Ueno) ----
  const uenoBagGroup = new THREE.Group();
  {
    const leather = lam("hcLeather", () => ({ color: "#5a3a22", roughness: 0.7 }));
    const brass = lam("hcBagBrass", () => ({ color: "#b08a3e", roughness: 0.4 }));
    uenoBagGroup.add(box(leather, 0.4, 0.3, 0.12, 0, 0, 0));
    uenoBagGroup.add(box(leather, 0.42, 0.05, 0.14, 0, 0.16, 0)); // tutup
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.015, 8, 16, Math.PI), leather);
    handle.position.set(0, 0.18, 0);
    handle.castShadow = true;
    uenoBagGroup.add(handle);
    uenoBagGroup.add(box(brass, 0.05, 0.03, 0.02, 0, 0.1, 0.07)); // kunci
  }
  uenoBagGroup.visible = false;
  plazaGroup.add(uenoBagGroup);
  // ---- Hachikō 3D (grup, diposisikan per frame di world.ts) ----
  const hachi = buildHachi(false);
  hachi.group.position.set(HACHI_SPOT[0], 0, HACHI_SPOT[2]);
  plazaGroup.add(hachi.group);

  return {
    plazaGroup, platformGroup, statueGroup,
    hachiGroup: hachi.group, hachiBody: hachi.body, hachiHead: hachi.head,
    hachiLegs: hachi.legs, hachiTail: hachi.tail, hachiEyes: hachi.eyes, hachiLids: hachi.lids,
    newspaperGroup, uenoBagGroup, smokeGroup: train.smoke,
    gateSign, timetableSign,
  };
};
export const buildBush = buildShibuya;
export const buildPrison = buildShibuya;
export const buildShip = buildShibuya;
