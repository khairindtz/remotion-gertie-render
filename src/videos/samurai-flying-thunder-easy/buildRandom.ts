// Static scenery for Why Samurai Feared The Flying Thunder — Video 116.
// Jepang feodal, malam pengepungan, dalam SATU dunia statis (buildSamuraiCamp):
// - DINDING KOTA (z -6, x -16..16, tinggi 5 m: dasar batu 1,2 m + palisade
//   kayu 3,8 m dari batang vertikal berujung runcing), GERBANG kayu
//   (bukaan x -1,6..1,6, daun gerbang terbuka ke samping), MENARA JAGA
//   (x -8, tinggi 8 m, platform + atap + pagar).
// - KAMP SAMURAI (z 0..22): 4 tenda kanvas piramida + 2 api unggun
//   (utama (0,0,4.5), kedua (8,0,12)) + spanduk nobori vertikal (3 tiang)
//   + rak senjata (tombak + katana) + tumpukan kayu bakar + batu.
// - TENDA KAPTEN (pusat -10,0,-11): 5x4 m, tinggi 3 m, bukaan +z (kamera
//   melihat masuk), meja rendah + bantal duduk + lampion gantung + peta.
// - PANGGUNG CUTAWAY (12,0,-11): platform batu + BOM RAKSASA TERBELAH
//   (penampang: cangkang besi + tabung kayu + gelondong sumbu + mesiu).
// - PROP KUNCI (3D volumetrik + PBR, foto referensi wajib): bom besi hitam
//   (bola kasar r 0,16 m + sumbu pendek, ref 05), katana (bilah melengkung +
//   hamon + gagang hitam lilitan + tsuba bundar, ref 01 — PATAH dua di S5),
//   palu godam (gagang kayu + kepala besi), gelondong sumbu (ref 08),
//   lampion kertas (ref 06), spanduk nobori (ref 07).
// Bentuk/warna/proporsi = ref-photos/01-08 (REFERENCES.md).
// Anti-flicker: bidang lantai/dinding berjarak 0,05-0,1 m, tidak koplanar.
// BLOOM: sumber cahaya HARUS HDR (warna > 1,0) — api unggun + lampion.
import * as THREE from "three";
import { lam, Kit, Ray } from "./build";
import { ctex, rep, plaster } from "./paint";
import { BOMB_R } from "./story";
import { NOINK } from "./ink";

export type SamuraiSet = {
  worldGroup: THREE.Group; wallGroup: THREE.Group; tentGroup: THREE.Group;
  captainTentGroup: THREE.Group; cutawayGroup: THREE.Group;
  campfireGroup1: THREE.Group; campfireGroup2: THREE.Group;
  bannerGroup: THREE.Group; rackGroup: THREE.Group;
  bombGroup: THREE.Group; fuseEmber: THREE.Mesh; bombSpin: THREE.Group;
  katanaGroup: THREE.Group; katanaBrokenGroup: THREE.Group; katanaTipGroup: THREE.Group;
  hammerGroup: THREE.Group;
  lanternGroup: THREE.Group;
  fireballGroup: THREE.Group; smokeGroup: THREE.Group;
  cutawaySpool: THREE.Group;
};
export type PrisonSet = SamuraiSet;
export type ShipSet = SamuraiSet;
export type RandomSet = SamuraiSet;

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
/** batang lurus antara dua titik (tiang / gagang / tombak) */
const strut = (mat: THREE.Material, a: [number, number, number], b: [number, number, number], r: number): THREE.Mesh => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), mat);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
  m.castShadow = true; m.receiveShadow = true;
  return m;
};

/** Tanah cokelat bertekstur (tanah + rumput kering + noda). */
const dirtTex = () => ctex("smDirt", 512, 512, (g, r) => {
  g.fillStyle = "#6a5238"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1400; i++) {
    const x = r() * 512, y = r() * 512, rad = 2 + r() * 14;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const dark = r() > 0.5;
    gr.addColorStop(0, dark ? "rgba(70,52,30,0.20)" : "rgba(150,118,80,0.18)");
    gr.addColorStop(1, "rgba(106,82,56,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  // bilah rumput kering (garis pendek kuning-hijau)
  g.strokeStyle = "rgba(140,150,70,0.35)"; g.lineWidth = 2;
  for (let i = 0; i < 500; i++) {
    const x = r() * 512, y = r() * 512;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 8, y - 4 - r() * 8); g.stroke();
  }
});
/** Kayu palisade (batang vertikal, serat + noda). */
const woodTex = () => ctex("smWood", 256, 512, (g, r) => {
  g.fillStyle = "#7a5a34"; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 60; i++) {
    const x = r() * 256;
    g.strokeStyle = r() > 0.5 ? "rgba(60,40,20,0.25)" : "rgba(160,120,70,0.20)";
    g.lineWidth = 1 + r() * 3;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 12, 512); g.stroke();
  }
  for (let i = 0; i < 12; i++) {
    g.fillStyle = "rgba(50,32,16,0.30)";
    g.beginPath(); g.ellipse(r() * 256, r() * 512, 3 + r() * 5, 5 + r() * 8, 0, 0, Math.PI * 2); g.fill();
  }
});
/** Batu dasar dinding (balok batu besar berlapis). */
const stoneTex = () => ctex("smStone", 512, 256, (g, r) => {
  g.fillStyle = "#8a8578"; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = "rgba(60,58,52,0.5)"; g.lineWidth = 3;
  for (let y = 0; y <= 256; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let row = 0; row < 4; row++) {
    const off = row % 2 ? 64 : 0;
    for (let x = off; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, row * 64); g.lineTo(x, (row + 1) * 64); g.stroke(); }
  }
  for (let i = 0; i < 500; i++) {
    g.fillStyle = r() > 0.5 ? "rgba(60,58,52,0.12)" : "rgba(200,195,185,0.10)";
    g.fillRect(r() * 512, r() * 256, 2 + r() * 4, 2 + r() * 4);
  }
});
/** Kanvas tenda (kain cokelat-krem + jahitan + noda). */
const canvasTex = () => ctex("smCanvas", 512, 512, (g, r) => {
  g.fillStyle = "#c9b48a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 700; i++) {
    const x = r() * 512, y = r() * 512, rad = 2 + r() * 10;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() > 0.5 ? "rgba(140,110,70,0.12)" : "rgba(230,215,180,0.12)");
    gr.addColorStop(1, "rgba(201,180,138,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = "rgba(120,95,60,0.30)"; g.lineWidth = 2;
  for (let y = 128; y < 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
});
/** Kain nobori (putih + lambang merah + garis hitam). */
const noboriTex = () => ctex("smNobori", 256, 512, (g) => {
  g.fillStyle = "#f2ede2"; g.fillRect(0, 0, 256, 512);
  g.fillStyle = "#a83232"; g.beginPath(); g.arc(128, 150, 62, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#1c1c22"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "900 64px Arial, sans-serif";
  g.fillText("雷", 128, 300);
  g.fillText("天", 128, 380);
  g.strokeStyle = "#a83232"; g.lineWidth = 8; g.strokeRect(6, 6, 244, 500);
});
/** Penampang bom raksasa (diagram potongan): cangkang besi + tabung kayu +
 *  gelondong sumbu + mesiu — digambar di cakram menghadap kamera. */
const cutawayTex = () => ctex("smCutaway", 512, 512, (g) => {
  g.fillStyle = "#1c1a18"; g.fillRect(0, 0, 512, 512); // cangkang besi (luar)
  // mesiu (hitam pekat, tengah)
  g.fillStyle = "#0a0a0c"; g.beginPath(); g.arc(256, 256, 190, 0, Math.PI * 2); g.fill();
  // tabung kayu (cokelat, vertikal tengah)
  g.fillStyle = "#8a6a3a"; g.fillRect(226, 90, 60, 332);
  g.strokeStyle = "#5a4222"; g.lineWidth = 3;
  for (let y = 110; y < 420; y += 28) { g.beginPath(); g.moveTo(226, y); g.lineTo(286, y); g.stroke(); }
  // gelondong sumbu (lingkaran kayu + benang melilit)
  g.fillStyle = "#a8724a"; g.beginPath(); g.arc(256, 256, 78, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#e8dcc0"; g.lineWidth = 5;
  for (let rr = 70; rr > 18; rr -= 9) { g.beginPath(); g.arc(256, 256, rr, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = "#6a4a2a"; g.beginPath(); g.arc(256, 256, 16, 0, Math.PI * 2); g.fill();
  // bara sumbu menyala (oranye terang di ujung gelondong)
  g.fillStyle = "#ff7a20"; g.beginPath(); g.arc(256, 178, 14, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffd080"; g.beginPath(); g.arc(256, 178, 7, 0, Math.PI * 2); g.fill();
  // butir mesiu (titik-titik abu di sekeliling tabung)
  g.fillStyle = "#3a3a3e";
  for (let i = 0; i < 260; i++) {
    const a = Math.random() * Math.PI * 2, d = 95 + Math.random() * 85;
    g.beginPath(); g.arc(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, 3, 0, Math.PI * 2); g.fill();
  }
  // ring cangkang (tepi besi lebih terang)
  g.strokeStyle = "#4a4642"; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 248, 0, Math.PI * 2); g.stroke();
});
/** Peta di meja tenda kapten (kertas tua + garis + tanda X). */
const mapTex = () => ctex("smMap", 256, 192, (g) => {
  g.fillStyle = "#e8dcc0"; g.fillRect(0, 0, 256, 192);
  g.strokeStyle = "#6a4a2a"; g.lineWidth = 3; g.strokeRect(8, 8, 240, 176);
  g.strokeStyle = "#8a6a3a"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(20, 150); g.lineTo(120, 90); g.lineTo(236, 130); g.stroke();
  g.fillStyle = "#a83232"; g.font = "900 28px Arial, sans-serif"; g.textAlign = "center";
  g.fillText("X", 200, 70);
  g.fillStyle = "#3a3a4a"; g.font = "700 16px Arial, sans-serif";
  g.fillText("KAMP", 60, 170);
});

/** Bom besi hitam (ref 05): bola kasar hitam + sumbu pendek di atas.
 *  FIX gate ronde 7: bola + karat + sumbu + bara berada dalam grup `spin`
 *  yang berpusat di PUSAT BOLA (0, BOMB_R, 0) — dulu rotasi menggelinding
 *  (world.ts: bombG.rotation.x = dz/0.16) diputar pada origin grup di tanah,
 *  sehingga bola mengorbit titik kontak dan separuh waktu DI BAWAH TANAH
 *  (still s4-roll ronde 3: bom tidak terlihat sama sekali). Kini spin
 *  berputar pada pusat bola = menggelinding benar. */
const buildBomb = (): { group: THREE.Group; ember: THREE.Mesh; spin: THREE.Group } => {
  const g = new THREE.Group();
  const spin = new THREE.Group();
  spin.position.set(0, BOMB_R, 0); // pusat bola — sumbu putar gelinding
  g.add(spin);
  // FIX gate ronde 2: bola Lambert (#211d1a) terbaca DATAR seperti piringan
  // di still s1-hook — sisi yang menghadap kamera seragam warna shade.
  // Material Standard (metalness 0.6, roughness 0.4) memberi highlight
  // specular dari bulan + api sehingga bola terbaca BULAT 3D.
  const iron = new THREE.MeshStandardMaterial({ color: "#2e2823", metalness: 0.6, roughness: 0.4 });
  // bola kasar: sphere + benjolan kecil (noda karat) di permukaan
  // (koordinat relatif terhadap pusat bola)
  const ball = sph(iron, BOMB_R, 0, 0, 0);
  spin.add(ball);
  const rust = lam("smBombRust", () => ({ color: "#4a3222", roughness: 1.0, metalness: 0.2 }));
  const rustSpots: [number, number, number, number][] = [
    [0.10, 0.08, 0.08, 0.035], [-0.09, 0.04, 0.10, 0.03], [0.02, 0.12, -0.11, 0.028], [-0.12, -0.04, -0.06, 0.032],
  ];
  for (const [x, y, z, r] of rustSpots) spin.add(sph(rust, r, x, y, z));
  // sumbu pendek (tali gelap, tegak di atas bola) — FIX ronde 2: dipertebal
  // (r 0.012→0.022) + dipanjangkan (h 0.09→0.14) supaya terbaca di still.
  const fuse = cyl(lam("smBombFuse", () => ({ color: "#3a2a1a", roughness: 1.0 })), 0.022, 0.024, 0.14, 0, BOMB_R + 0.06, 0, 8);
  fuse.rotation.z = 0.15; spin.add(fuse);
  // bara sumbu (emissive HDR — world.ts mengatur skala via fuseAt)
  const emberMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 1.2, 0.3) });
  const ember = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), emberMat);
  ember.position.set(0.02, BOMB_R + 0.13, 0); // FIX ronde 2: ikut sumbu yang dipanjangkan
  ember.layers.set(3);
  spin.add(ember);
  return { group: g, ember, spin };
};

/** Katana (ref 01): bilah melengkung (busur torus pipih) + hamon + gagang
 *  hitam lilitan + tsuba bundar emas. Panjang total ~1,0 m. */
const buildKatana = (): THREE.Group => {
  const g = new THREE.Group();
  const steel = lam("smKatanaSteel", () => ({ color: "#d8dce2", roughness: 0.2, metalness: 0.9 }));
  // bilah melengkung: busur torus (radius 1,4, arc 0,55) dipipihkan di z
  // FIX gate ronde 3: tube 0,014 terlalu tipis — tidak terbaca di still s5
  // (hanya gagang yang terlihat); ditebalkan ke 0,028 + z 0,18→0,3.
  const blade = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.028, 8, 24, 0.55), steel);
  blade.scale.set(1, 1, 0.3);
  blade.position.set(-0.62, 0.42, 0);
  blade.rotation.z = Math.PI / 2 - 0.27; // bilah menunjuk +y, melengkung lembut
  blade.castShadow = true;
  g.add(blade);
  // hamon (garis terang di tepi tajam — strip tipis di sisi bilah)
  const hamon = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.008, 6, 24, 0.55),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.6, 1.7) }));
  hamon.scale.set(1, 1, 0.32);
  hamon.position.set(-0.60, 0.42, 0.004);
  hamon.rotation.z = Math.PI / 2 - 0.27;
  g.add(hamon);
  // tsuba bundar emas
  g.add(cyl(lam("smKatanaGold", () => ({ color: "#c9a227", roughness: 0.35, metalness: 0.85 })), 0.045, 0.045, 0.008, 0, 0.02, 0, 20));
  // gagang hitam lilitan (silinder + ring lilitan)
  const gripMat = lam("smKatanaGrip", () => ({ color: "#14100f", roughness: 0.9 }));
  g.add(cyl(gripMat, 0.016, 0.018, 0.26, 0, -0.11, 0, 10));
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.003, 6, 12),
      lam("smKatanaWrap", () => ({ color: "#2a2a2e", roughness: 0.9 })));
    ring.rotation.x = Math.PI / 2; ring.position.set(0, -0.02 - i * 0.045, 0); g.add(ring);
  }
  // pommel (kashira) emas kecil
  g.add(cyl(lam("smKatanaGold2", () => ({ color: "#c9a227", roughness: 0.35, metalness: 0.85 })), 0.02, 0.02, 0.015, 0, -0.245, 0, 10));
  return g;
};

/** Palu godam: gagang kayu 0,9 m + kepala besi. */
const buildHammer = (): THREE.Group => {
  const g = new THREE.Group();
  const wood = lam("smHammerWood", () => ({ color: "#8a6a3a", roughness: 0.8 }));
  const iron = lam("smHammerIron", () => ({ color: "#3a3f46", roughness: 0.45, metalness: 0.75 }));
  g.add(cyl(wood, 0.025, 0.03, 0.9, 0, 0.45, 0, 10));
  g.add(box(iron, 0.30, 0.12, 0.12, 0, 0.92, 0));
  g.add(box(iron, 0.10, 0.14, 0.14, -0.17, 0.92, 0));
  g.add(box(iron, 0.10, 0.14, 0.14, 0.17, 0.92, 0));
  return g;
};

/** Api unggun: cincin batu + kayu bakar bersilang + api (kerucut emissive HDR)
 *  + bara. Posisi di (x, 0, z). */
const buildCampfire = (x: number, z: number): THREE.Group => {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const stone = lam("smFireStone", () => ({ color: "#6a6560", roughness: 0.95 }));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(sph(stone, 0.09, Math.cos(a) * 0.42, 0.06, Math.sin(a) * 0.42, 1, 0.7, 1));
  }
  const wood = lam("smFireWood", () => ({ color: "#4a3018", roughness: 0.9 }));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI;
    const log = cyl(wood, 0.045, 0.05, 0.7, 0, 0.12, 0, 8);
    log.rotation.z = Math.PI / 2 - 0.35; log.rotation.y = a;
    g.add(log);
  }
  // api: kerucut luar oranye HDR + kerucut dalam kuning HDR (bloom) —
  // FIX gate ronde 1: warna diturunkan supaya api oranye, bukan putih
  // (dulu outer (3.2,1.4,0.25) + inner (4.0,3.0,1.2) = putih menyala).
  const flameOut = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.75, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.9, 0.15), transparent: true, opacity: 0.95 }));
  flameOut.position.set(0, 0.45, 0); flameOut.layers.set(3); g.add(flameOut);
  const flameIn = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 1.8, 0.5), transparent: true, opacity: 0.95 }));
  flameIn.position.set(0, 0.38, 0); flameIn.layers.set(3); g.add(flameIn);
  // bara (bola-bola kecil emissive di dasar api)
  const emberMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 0.7, 0.15) });
  for (let i = 0; i < 5; i++) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), emberMat);
    e.position.set((Math.sin(i * 2.4) * 0.15), 0.05, (Math.cos(i * 2.4) * 0.15));
    e.layers.set(3); g.add(e);
  }
  return g;
};

/** Tenda kanvas piramida (kamp): kerucut 4 sisi + tiang + pintu gelap. */
const buildCampTent = (x: number, z: number, s: number, ry: number): THREE.Group => {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  const canvas = lam("smTentCanvas", () => ({ map: rep(canvasTex(), 1, 1) }));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.2 * s, 2.4 * s, 4), canvas);
  roof.position.set(0, 1.2 * s, 0); roof.rotation.y = Math.PI / 4;
  roof.castShadow = true; roof.receiveShadow = true; g.add(roof);
  const base = cyl(lam("smTentBase", () => ({ color: "#8a7a5a", roughness: 0.9 })), 1.9 * s, 2.0 * s, 0.25, 0, 0.12, 0, 4);
  base.rotation.y = Math.PI / 4; g.add(base);
  // tiang puncak + bendera kecil
  g.add(cyl(lam("smTentPole", () => ({ color: "#4a3018", roughness: 0.85 })), 0.03, 0.03, 0.8, 0, 2.6 * s, 0, 8));
  const flag = box(lam("smTentFlag", () => ({ color: "#a83232" })), 0.35, 0.22, 0.01, 0.2, 2.85 * s, 0);
  g.add(flag);
  // pintu gelap (segitiga di sisi +z lokal)
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.9 * s, 1.4 * s),
    new THREE.MeshLambertMaterial({ color: "#241812" }));
  door.position.set(0, 0.7 * s, 1.55 * s); door.rotation.y = Math.PI / 4; g.add(door);
  return g;
};

/** Spanduk nobori: tiang tinggi + kain vertikal (ref 07). */
const buildNobori = (x: number, z: number): THREE.Group => {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const poleMat = lam("smNoboriPole", () => ({ color: "#3a2a18", roughness: 0.85 }));
  g.add(cyl(poleMat, 0.05, 0.06, 4.2, 0, 2.1, 0, 10));
  g.add(sph(lam("smNoboriTop", () => ({ color: "#c9a227", roughness: 0.4, metalness: 0.7 })), 0.07, 0, 4.25, 0));
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 2.4),
    new THREE.MeshLambertMaterial({ map: noboriTex(), side: THREE.DoubleSide }));
  cloth.position.set(0, 2.6, 0.06); cloth.castShadow = true; g.add(cloth);
  // palang atas kain
  const cross = cyl(poleMat, 0.02, 0.02, 0.7, 0, 3.8, 0.06, 8);
  cross.rotation.z = Math.PI / 2; g.add(cross);
  return g;
};

/** Lampion kertas chochin (ref 06): bola kertas pipih + tutup + cahaya HDR. */
const buildLantern = (): THREE.Group => {
  const g = new THREE.Group();
  const paper = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14),
    // FIX gate ronde 1: (2.6,1.7,0.9) = putih menyala; (1.9,1.15,0.55) = kuning hangat kertas
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.15, 0.55), transparent: true, opacity: 0.96 }));
  paper.scale.set(1, 0.85, 1); paper.layers.set(3); g.add(paper);
  // garis rusuk lampion (torus tipis)
  const ribMat = lam("smLanternRib", () => ({ color: "#8a6a3a", roughness: 0.9 }));
  for (const ry of [-0.08, 0, 0.08]) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.004, 6, 24), ribMat);
    rib.rotation.x = Math.PI / 2; rib.position.y = ry; rib.scale.set(1, 1, 0.85); g.add(rib);
  }
  g.add(cyl(lam("smLanternCap", () => ({ color: "#2a1a10", roughness: 0.9 })), 0.06, 0.08, 0.05, 0, 0.21, 0, 10));
  g.add(cyl(lam("smLanternCap2", () => ({ color: "#2a1a10", roughness: 0.9 })), 0.06, 0.08, 0.05, 0, -0.21, 0, 10));
  return g;
};

export const buildSamuraiCamp = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): SamuraiSet => {
  void kit; void rays;
  const worldGroup = new THREE.Group();
  const wallGroup = new THREE.Group();
  const tentGroup = new THREE.Group();
  const captainTentGroup = new THREE.Group();
  const cutawayGroup = new THREE.Group();
  const bannerGroup = new THREE.Group();
  const rackGroup = new THREE.Group();
  const lanternGroup = new THREE.Group();
  root.add(worldGroup, wallGroup, tentGroup, captainTentGroup, cutawayGroup, bannerGroup, rackGroup, lanternGroup);

  // ---- tanah + rumput + batu + pinus (dunia padat tapi rapi) ----
  {
    const dirt = lam("smDirtMat", () => ({ map: rep(dirtTex(), 12, 10) }));
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(64, 56), dirt);
    ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, 4); ground.receiveShadow = true;
    worldGroup.add(ground);
    // FIX gate ronde 2: bidang jalan tanah DILEPAS — di still s4-roll ia
    // terbaca sebagai karpet cokelat datar bertepi keras di tengah frame.
    // Tanah bertekstur + rumput sudah cukup.
    // rumpun rumput (bilah bersilang, hijau gelap)
    const grassMat = lam("smGrass", () => ({ color: "#4a6a2a", roughness: 1.0, side: THREE.DoubleSide }));
    const grassSpots: [number, number][] = [
      [-12, 6], [-9, 14], [-14, -2], [12, 4], [14, 16], [10, -2], [-4, 18], [4, 18], [-11, -8], [13, -8],
      [-7, 20], [2, 20], [-15, 12], [15, 8], [6, -4], [-2, -3],
    ];
    for (const [gx, gz] of grassSpots) {
      for (let k = 0; k < 5; k++) {
        const blade = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.5 + (k % 3) * 0.12), grassMat);
        blade.position.set(gx + (k - 2) * 0.12, 0.28, gz + ((k * 7) % 3 - 1) * 0.1);
        blade.rotation.y = k * 0.7; blade.rotation.z = (k - 2) * 0.12;
        worldGroup.add(blade);
      }
    }
    // batu-batu tersebar
    const stoneMat = lam("smRock", () => ({ color: "#7a756c", roughness: 0.95 }));
    const rocks: [number, number, number][] = [
      [-10, 2, 0.4], [-6, 16, 0.55], [11, 6, 0.35], [13, 18, 0.6], [-13, -4, 0.5], [5, 20, 0.45], [-3, -3, 0.3], [9, -4, 0.4],
    ];
    for (const [rx, rz, rs] of rocks) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 0), stoneMat);
      rock.position.set(rx, rs * 0.5, rz); rock.rotation.set(rx, rz, rx * 0.5);
      rock.castShadow = true; rock.receiveShadow = true; worldGroup.add(rock);
    }
    // pinus di tepi (batang + 3 kerucut hijau)
    const trunkMat = lam("smPineTrunk", () => ({ color: "#4a3018", roughness: 0.9 }));
    const pineMat = lam("smPine", () => ({ color: "#2a4a22", roughness: 1.0 }));
    const pines: [number, number, number][] = [
      [-18, 4, 1.2], [-17, 16, 1.0], [18, 2, 1.3], [17, 18, 1.1], [-19, -10, 1.4], [19, -10, 1.2], [-15, 22, 1.0], [15, 22, 1.2],
    ];
    for (const [px, pz, ps] of pines) {
      const pine = new THREE.Group();
      pine.position.set(px, 0, pz);
      pine.add(cyl(trunkMat, 0.12 * ps, 0.16 * ps, 1.2 * ps, 0, 0.6 * ps, 0, 8));
      for (let tier = 0; tier < 3; tier++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry((1.5 - tier * 0.35) * ps, 1.6 * ps, 8), pineMat);
        cone.position.set(0, (1.4 + tier * 1.1) * ps, 0); cone.castShadow = true; pine.add(cone);
      }
      worldGroup.add(pine);
    }
  }

  // ---- dinding kota + gerbang + menara jaga ----
  {
    const g = wallGroup;
    const stoneMat = lam("smWallStone", () => ({ map: rep(stoneTex(), 8, 1) }));
    // dasar batu (x -16..16, tinggi 1,2, tebal 1,0) — gerbang dipotong di x -1,6..1,6
    g.add(box(stoneMat, 14.4, 1.2, 1.0, -8.8, 0.6, -6));
    g.add(box(stoneMat, 14.4, 1.2, 1.0, 8.8, 0.6, -6));
    // palisade kayu: batang vertikal berujung runcing (x -16..16, kecuali gerbang)
    const woodMat = lam("smWallWood", () => ({ map: rep(woodTex(), 1, 2) }));
    for (let x = -15.9; x <= 15.9; x += 0.28) {
      if (x > -1.9 && x < 1.9) continue; // bukaan gerbang
      const log = cyl(woodMat, 0.11, 0.13, 3.8, x, 1.2 + 1.9, -6, 8);
      g.add(log);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.35, 8), woodMat);
      tip.position.set(x, 1.2 + 3.8 + 0.17, -6); tip.castShadow = true; g.add(tip);
    }
    // balok horizontal pengikat palisade (2 baris)
    g.add(box(lam("smWallBeam", () => ({ color: "#5a4222", roughness: 0.85 })), 14.4, 0.14, 0.08, -8.8, 2.4, -5.94));
    g.add(box(lam("smWallBeam2", () => ({ color: "#5a4222", roughness: 0.85 })), 14.4, 0.14, 0.08, 8.8, 2.4, -5.94));
    g.add(box(lam("smWallBeam3", () => ({ color: "#5a4222", roughness: 0.85 })), 14.4, 0.14, 0.08, -8.8, 3.9, -5.94));
    g.add(box(lam("smWallBeam4", () => ({ color: "#5a4222", roughness: 0.85 })), 14.4, 0.14, 0.08, 8.8, 3.9, -5.94));
    // gerbang kayu: 2 tiang + ambang atas + daun terbuka ke samping
    const gateWood = lam("smGateWood", () => ({ color: "#6a4a26", roughness: 0.85 }));
    g.add(box(gateWood, 0.3, 4.6, 0.3, -1.7, 2.3, -6));
    g.add(box(gateWood, 0.3, 4.6, 0.3, 1.7, 2.3, -6));
    g.add(box(gateWood, 3.7, 0.3, 0.3, 0, 4.6, -6));
    // FIX gate ronde 5: jalan atas dinding (papan kayu) — duo S7c/S7d berdiri
    // di y=5 di atas ujung palisade (tanpa permukaan); still s7c menunjukkan
    // kaki mereka di tepi log. Papan ini memberi permukaan nyata.
    g.add(box(lam("smWallWalk", () => ({ color: "#7a5a34", roughness: 0.9 })), 32, 0.15, 1.2, 0, 4.95, -6));
    // daun gerbang terbuka (bersandar di tiang kanan, miring 70°)
    const leaf = box(gateWood, 1.5, 4.0, 0.08, 2.6, 2.0, -6.4, 0.9);
    g.add(leaf);
    // jalan batu di gerbang
    const step = box(lam("smGateStep", () => ({ color: "#7a756c", roughness: 0.95 })), 3.6, 0.12, 1.2, 0, 0.06, -6);
    g.add(step);
    // FIX gate ronde 1: kota di balik dinding (terlihat lewat gerbang + di
    // atas dinding di S2/S7d) — dulu hanya tanah cokelat kosong. 3 rumah kayu
    // gelap + jendela hangat menyala.
    {
      const houseMat = lam("smCityHouse", () => ({ color: "#5a4632", roughness: 0.9 }));
      const roofMat = lam("smCityRoof", () => ({ color: "#3a2c20", roughness: 0.9 }));
      const winMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.1, 0.45) });
      const houses: [number, number, number, number][] = [
        // FIX ronde 2b: rumah tengah di (-1.5,-12.5) — tepat di garis pandang
        // kamera S2/S7d lewat gerbang (dulu (2,-13) tidak terlihat dari gerbang).
        [-6, -12, 3.2, 2.6], [-1.5, -12.5, 3.6, 2.8], [7, -11, 2.8, 2.4],
      ];
      for (const [hx, hz, hw, hh] of houses) {
        g.add(box(houseMat, hw, hh, 2.6, hx, hh / 2, hz));
        const roof = new THREE.Mesh(new THREE.ConeGeometry(hw * 0.75, 1.2, 4), roofMat);
        roof.position.set(hx, hh + 0.6, hz); roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof);
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.6), winMat);
        win.position.set(hx - hw * 0.2, 1.1, hz + 1.32); win.layers.set(3); g.add(win);
        const win2 = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.6), winMat);
        win2.position.set(hx + hw * 0.25, 1.1, hz + 1.32); win2.layers.set(3); g.add(win2);
      }
    }
    // menara jaga (x -8): 4 kaki + platform y 6 + pagar + atap piramida
    const tower = new THREE.Group();
    tower.position.set(-8, 0, -6.5);
    for (const [lx, lz] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]] as [number, number][]) {
      tower.add(cyl(lam("smTowerWood", () => ({ color: "#5a4222", roughness: 0.85 })), 0.09, 0.11, 6.2, lx, 3.1, lz, 8));
    }
    tower.add(box(lam("smTowerFloor", () => ({ color: "#6a4a26", roughness: 0.85 })), 2.4, 0.15, 2.4, 0, 6.2, 0));
    for (const [rx, rz, ry] of [[0, 1.15, 0], [0, -1.15, 0], [1.15, 0, Math.PI / 2], [-1.15, 0, Math.PI / 2]] as [number, number, number][]) {
      const rail = box(lam("smTowerRail", () => ({ color: "#5a4222", roughness: 0.85 })), 2.3, 0.06, 0.06, rx, 7.0, rz, ry);
      tower.add(rail);
      for (let k = -1; k <= 1; k++) {
        tower.add(cyl(lam("smTowerRail2", () => ({ color: "#5a4222" })), 0.02, 0.02, 0.75, rx + (ry ? 0 : k * 0.7), 6.6, rz + (ry ? k * 0.7 : 0), 6));
      }
    }
    const tRoof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.4, 4),
      lam("smTowerRoof", () => ({ color: "#3a3a42", roughness: 0.9 })));
    tRoof.position.set(0, 8.0, 0); tRoof.rotation.y = Math.PI / 4; tRoof.castShadow = true; tower.add(tRoof);
    for (const [px, pz] of [[-0.9, 0], [0.9, 0]] as [number, number][]) {
      tower.add(cyl(lam("smTowerPost", () => ({ color: "#5a4222" })), 0.05, 0.05, 1.0, px, 7.4, pz, 8));
    }
    g.add(tower);
  }

  // ---- tenda kamp (4) ----
  // FIX gate ronde 2: tenda (5,1) dipindah ke (7.5,0) — jalur kamera tracking
  // S4 (x 3..5) menabrak tenda + samurai latar di (5,2).
  // FIX ronde 3: tenda barat (-5,0) dipindah ke (-7,4) — tepinya masuk frame
  // kiri S4 (still s4-roll: pita putih besar).
  tentGroup.add(buildCampTent(-7, 4, 1.0, 0.4));
  tentGroup.add(buildCampTent(7.5, 0, 1.1, -0.5));
  tentGroup.add(buildCampTent(8, 8, 0.95, 1.2));
  tentGroup.add(buildCampTent(-4, 12, 1.05, 2.2));

  // ---- tenda kapten (interior S3): dinding 3 sisi + atap, bukaan +z ----
  {
    const g = captainTentGroup;
    const canvasMat = lam("smCapCanvas", () => ({ map: rep(canvasTex(), 2, 1.5), side: THREE.DoubleSide }));
    const cx = -10, cz = -11, W = 5, D = 4, H = 3;
    // dinding belakang (z -13) + samping (x -12,5 / -7,5)
    const back = new THREE.Mesh(new THREE.PlaneGeometry(W, H), canvasMat);
    back.position.set(cx, H / 2, cz - D / 2); back.receiveShadow = true; g.add(back);
    const left = new THREE.Mesh(new THREE.PlaneGeometry(D, H), canvasMat);
    left.rotation.y = Math.PI / 2; left.position.set(cx - W / 2, H / 2, cz); left.receiveShadow = true; g.add(left);
    const right = new THREE.Mesh(new THREE.PlaneGeometry(D, H), canvasMat);
    right.rotation.y = -Math.PI / 2; right.position.set(cx + W / 2, H / 2, cz); right.receiveShadow = true; g.add(right);
    // atap miring (2 bidang)
    const roofMat = lam("smCapRoof", () => ({ map: rep(canvasTex(), 2, 1), side: THREE.DoubleSide }));
    for (const sgn of [-1, 1]) {
      const roof = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.4, 2.6), roofMat);
      roof.position.set(cx, H + 0.55, cz + sgn * 1.0);
      roof.rotation.x = sgn * 0.65; roof.rotation.y = 0;
      roof.castShadow = true; g.add(roof);
    }
    // tiang tengah + tiang sudut
    const poleMat = lam("smCapPole", () => ({ color: "#4a3018", roughness: 0.85 }));
    g.add(cyl(poleMat, 0.05, 0.06, H + 1.0, cx, (H + 1.0) / 2, cz, 8));
    for (const [px, pz] of [[-2.4, -1.9], [2.4, -1.9], [-2.4, 1.9], [2.4, 1.9]] as [number, number][]) {
      g.add(cyl(poleMat, 0.04, 0.05, H, cx + px, H / 2, cz + pz, 8));
    }
    // meja rendah (1,2 x 0,6, tinggi 0,45) + peta + bantal duduk
    const wood = lam("smCapTable", () => ({ color: "#6a4a2a", roughness: 0.75 }));
    g.add(box(wood, 1.2, 0.05, 0.6, cx, 0.45, -10.2));
    for (const [lx, lz] of [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]] as [number, number][]) {
      g.add(box(wood, 0.05, 0.42, 0.05, cx + lx, 0.21, -10.2 + lz));
    }
    const map = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.5),
      new THREE.MeshLambertMaterial({ map: mapTex() }));
    map.rotation.x = -Math.PI / 2 + 0.05; map.position.set(cx - 0.1, 0.48, -10.2); g.add(map);
    const cushionMat = lam("smCapCushion", () => ({ color: "#8a2a22", roughness: 0.95 }));
    g.add(box(cushionMat, 0.55, 0.12, 0.55, cx - 0.9, 0.06, -9.6));
    g.add(box(cushionMat, 0.55, 0.12, 0.55, cx + 0.9, 0.06, -9.6));
    // lampion gantung di tiang tengah
    const lant = buildLantern();
    lant.position.set(cx, 2.2, cz);
    g.add(lant);
  }

  // ---- panggung cutaway (bom raksasa terbelah) ----
  let cutawaySpool: THREE.Group;
  {
    const g = cutawayGroup;
    const stoneMat = lam("smCutStone", () => ({ map: rep(stoneTex(), 1, 1) }));
    g.add(box(stoneMat, 3.2, 0.5, 2.2, 12, 0.25, -11));
    g.add(box(lam("smCutStoneTop", () => ({ color: "#9a958a", roughness: 0.9 })), 3.0, 0.08, 2.0, 12, 0.54, -11));
    // cangkang setengah bola di belakang cakram (kedalaman)
    const shell = new THREE.Mesh(new THREE.SphereGeometry(1.1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      lam("smCutShell", () => ({ color: "#211d1a", roughness: 0.85, metalness: 0.55, side: THREE.DoubleSide })));
    shell.rotation.x = -Math.PI / 2; // kubah menghadap -z (menjauhi kamera S6); cakram di depan
    shell.position.set(12, 1.65, -11.35); shell.castShadow = true; g.add(shell);
    // cakram penampang (tekstur diagram) menghadap +z
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1.08, 48),
      new THREE.MeshLambertMaterial({ map: cutawayTex() }));
    disc.position.set(12, 1.65, -11.32); g.add(disc);
    // ring tepi cangkang (torus)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.05, 10, 48),
      lam("smCutRim", () => ({ color: "#3a3632", roughness: 0.6, metalness: 0.6 })));
    rim.position.set(12, 1.65, -11.32); g.add(rim);
    // gelondong sumbu 3D kecil di depan panggung (prop nyata, bukan gambar)
    cutawaySpool = new THREE.Group();
    cutawaySpool.position.set(13.8, 0.58, -10.2);
    const spoolWood = lam("smSpoolWood", () => ({ color: "#a8724a", roughness: 0.8 }));
    cutawaySpool.add(cyl(spoolWood, 0.09, 0.09, 0.22, 0, 0.11, 0, 12));
    cutawaySpool.add(cyl(spoolWood, 0.13, 0.13, 0.02, 0, 0.23, 0, 12));
    cutawaySpool.add(cyl(spoolWood, 0.13, 0.13, 0.02, 0, 0.0, 0, 12));
    const thread = cyl(lam("smSpoolThread", () => ({ color: "#e8dcc0", roughness: 0.95 })), 0.105, 0.105, 0.16, 0, 0.11, 0, 12);
    cutawaySpool.add(thread);
    g.add(cutawaySpool);
  }

  // ---- api unggun (2) ----
  const campfireGroup1 = buildCampfire(0, 4.5);
  const campfireGroup2 = buildCampfire(8, 12);
  root.add(campfireGroup1, campfireGroup2);

  // ---- spanduk nobori (3) ----
  bannerGroup.add(buildNobori(-4, 2));
  bannerGroup.add(buildNobori(4, 2));
  bannerGroup.add(buildNobori(6, 14));

  // ---- rak senjata (tombak + katana) ----
  {
    const g = rackGroup;
    const wood = lam("smRackWood", () => ({ color: "#5a4222", roughness: 0.85 }));
    const steel = lam("smRackSteel", () => ({ color: "#9aa0a8", roughness: 0.35, metalness: 0.8 }));
    for (const [rx, rz, ry] of [[-5, 10, 0.3], [7, 6, -0.4]] as [number, number, number][]) {
      const rack = new THREE.Group();
      rack.position.set(rx, 0, rz); rack.rotation.y = ry;
      rack.add(box(wood, 0.08, 1.6, 0.08, -0.7, 0.8, 0));
      rack.add(box(wood, 0.08, 1.6, 0.08, 0.7, 0.8, 0));
      rack.add(box(wood, 1.6, 0.06, 0.06, 0, 1.5, 0));
      rack.add(box(wood, 1.6, 0.06, 0.06, 0, 0.9, 0));
      // 3 tombak bersandar
      for (let k = -1; k <= 1; k++) {
        const spear = new THREE.Group();
        spear.position.set(k * 0.45, 0, 0.05);
        spear.rotation.z = k * 0.08; spear.rotation.x = -0.12;
        spear.add(cyl(wood, 0.02, 0.025, 2.2, 0, 1.1, 0, 8));
        const head = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.3, 8), steel);
        head.position.set(0, 2.3, 0); head.castShadow = true; spear.add(head);
        rack.add(spear);
      }
      // 1 katana bersandar di rak
      const kat = buildKatana();
      kat.position.set(0.55, 0.1, 0.1); kat.rotation.z = -0.15; kat.scale.setScalar(0.9);
      rack.add(kat);
      g.add(rack);
    }
    // tumpukan kayu bakar
    for (const [wx, wz] of [[-7, 8], [10, 14]] as [number, number][]) {
      for (let i = 0; i < 6; i++) {
        const log = cyl(lam("smWoodpile", () => ({ color: "#6a4a26", roughness: 0.9 })),
          0.09, 0.09, 1.0, wx + (i % 3) * 0.2 - 0.2, 0.1 + Math.floor(i / 3) * 0.18, wz, 8);
        log.rotation.z = Math.PI / 2; log.rotation.y = (i % 2) * 0.15;
        g.add(log);
      }
    }
  }

  // ---- lampion di gerbang + menara ----
  {
    const l1 = buildLantern(); l1.position.set(-1.7, 4.0, -5.7); lanternGroup.add(l1);
    const l2 = buildLantern(); l2.position.set(1.7, 4.0, -5.7); lanternGroup.add(l2);
    const l3 = buildLantern(); l3.position.set(-8, 6.8, -6.5); lanternGroup.add(l3);
    const l4 = buildLantern(); l4.position.set(-8, 5.2, -5.6); lanternGroup.add(l4);
  }

  // ---- prop kunci (grup, diposisikan per frame di world.ts) ----
  const { group: bombGroup, ember: fuseEmber, spin: bombSpin } = buildBomb();
  bombGroup.visible = false;
  root.add(bombGroup);
  const katanaGroup = buildKatana();
  katanaGroup.visible = false;
  root.add(katanaGroup);
  // katana patah: gagang + setengah bilah (di tangan) + ujung bilah (jatuh)
  const katanaBrokenGroup = new THREE.Group();
  {
    const steel = lam("smKatHalfSteel", () => ({ color: "#d8dce2", roughness: 0.2, metalness: 0.9 }));
    const half = new THREE.Group();
    half.add(cyl(lam("smKatHalfGrip", () => ({ color: "#14100f", roughness: 0.9 })), 0.016, 0.018, 0.26, 0, -0.11, 0, 10));
    half.add(cyl(lam("smKatHalfGold", () => ({ color: "#c9a227", roughness: 0.35, metalness: 0.85 })), 0.045, 0.045, 0.008, 0, 0.02, 0, 20));
    const halfBlade = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.014, 8, 12, 0.27), steel);
    halfBlade.scale.set(1, 1, 0.18);
    halfBlade.position.set(-0.62, 0.42, 0);
    halfBlade.rotation.z = Math.PI / 2 - 0.27;
    halfBlade.castShadow = true;
    half.add(halfBlade);
    katanaBrokenGroup.add(half);
  }
  katanaBrokenGroup.visible = false;
  root.add(katanaBrokenGroup);
  // ujung bilah yang patah, tergeletak di tanah (grup terpisah — diposisikan
  // sendiri di world.ts saat katana patah)
  const katanaTipGroup = new THREE.Group();
  {
    const steel = lam("smKatTipSteel", () => ({ color: "#d8dce2", roughness: 0.2, metalness: 0.9 }));
    const tipBlade = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.014, 8, 12, 0.27), steel);
    tipBlade.scale.set(1, 1, 0.18);
    tipBlade.rotation.set(-Math.PI / 2 + 0.2, 0, 1.1);
    tipBlade.castShadow = true;
    katanaTipGroup.add(tipBlade);
  }
  katanaTipGroup.visible = false;
  root.add(katanaTipGroup);
  const hammerGroup = buildHammer();
  hammerGroup.visible = false;
  root.add(hammerGroup);

  // ---- bola api ledakan + asap (diskalakan per frame di world.ts) ----
  // FIX gate ronde 5: warna (4.0,1.8,0.5)/(5.0,4.0,1.5) = putih menyala
  // (still s7b-blast: bola putih raksasa menutupi frame). Diturunkan ke
  // oranye/kuning supaya ada gradasi api, bukan void putih.
  const fireballGroup = new THREE.Group();
  {
    const fireMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.1, 0.25), transparent: true, opacity: 0.95 });
    const core = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), fireMat);
    core.layers.set(3); fireballGroup.add(core);
    const coreIn = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 2.4, 0.7), transparent: true, opacity: 0.95 }));
    coreIn.layers.set(3); fireballGroup.add(coreIn);
    // serpihan (bola kecil di sekeliling)
    const debrisMat = lam("smDebris", () => ({ color: "#2a2018", roughness: 1.0 }));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      fireballGroup.add(sph(debrisMat, 0.12, Math.cos(a) * 1.4, Math.sin(i * 1.7) * 0.8, Math.sin(a) * 1.4));
    }
  }
  fireballGroup.position.set(0, 1.2, 4.2);
  fireballGroup.scale.setScalar(0.001);
  fireballGroup.visible = false;
  root.add(fireballGroup);
  const smokeGroup = new THREE.Group();
  {
    // FIX gate ronde 9: asap dulu opacity 0,75 + radius 0,8-1,6 + di layer
    // default (kena outline tinta) = gelembung raksasa bergaris hitam yang
    // menutupi frame S7d (still s7d-cta ronde 7). Kini opacity 0,35, radius
    // 0,6-1,1, dan di layer NOINK (tanpa outline, seperti awan — sesuai
    // komentar ink.ts: smoke hidup di layer NOINK).
    const smokeMat = new THREE.MeshLambertMaterial({ color: "#4a4642", transparent: true, opacity: 0.35 });
    for (let i = 0; i < 7; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.6 + (i % 3) * 0.25, 12, 10), smokeMat);
      puff.position.set(Math.sin(i * 2.1) * 1.2, 2.5 + i * 0.9, 4.2 + Math.cos(i * 1.3) * 1.0);
      puff.scale.set(1, 1.3, 1);
      puff.layers.set(NOINK);
      smokeGroup.add(puff);
    }
  }
  smokeGroup.visible = false;
  root.add(smokeGroup);

  return {
    worldGroup, wallGroup, tentGroup,
    captainTentGroup, cutawayGroup,
    campfireGroup1, campfireGroup2,
    bannerGroup, rackGroup,
    bombGroup, fuseEmber, bombSpin,
    katanaGroup, katanaBrokenGroup, katanaTipGroup,
    hammerGroup,
    lanternGroup,
    fireballGroup, smokeGroup,
    cutawaySpool,
  };
};
export const buildPrison = buildSamuraiCamp;
export const buildShip = buildSamuraiCamp;
