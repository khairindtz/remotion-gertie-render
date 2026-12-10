// Static scenery for Dashcam Road — "WHY EVERY DRIVER IN RUSSIA FILMS THE ROAD" (Video 112).
// SATU jalan kota Rusia bersalju dalam SATU dunia:
// - JALAN (sepanjang sumbu X, z -3,5..3,5): aspal tertutup salju + jejak ban
//   gelap + garis tengah pudar; trotoar z ±(3,5..6,5) + tumpukan salju di tepi.
// - GEDUNG kota (2-5 lantai, fasad warna-warni + jendela menyala senja) di
//   z ±(7..16), BANYAK dan berdetail; lampu jalan tiang hitam tiap 8 m.
// - POHON BIRCH bersalju berlapis di kedua sisi trotoar (batang putih +
//   cabang hitam + salju di dahan); semak bersalju; bangku.
// - MOBIL HERO — Lada VAZ-2101 biru gelap (foto 03/04): sedan kotak 4 pintu,
//   panjang 4,07 m, lebar 1,61 m, tinggi 1,38 m; kap panjang datar, grille
//   krom horizontal + 2 lampu bulat besar + lampu kecil persegi, bemper krom,
//   spion, 4 roda bulat menempel tanah + bayangan kontak, salju tipis di
//   kap/atap; interior: dasbor + setir + jok + kaca depan.
// - DASHCAM (prop kunci, 3D volumetrik + PBR, foto 01/02): kotak hitam kecil
//   ~10 cm + layar menyala (REC merah + timer) + lampu REC + mount suction
//   di kaca depan atas, kabel naik ke atap.
// - MOBIL LATAR: Lada maroon di [9,5,0,-0,5] + 5 mobil kota senja S7b
//   (masing-masing dashcam kecil + titik REC merah di kaca depan).
// - METEORIT S2: bola api HDR + jejak asap GANDA tebal melintang di langit
//   (foto 05/06) — asap putih-abu berlapis, langit fajar biru gelap.
// - SALJU: butiran jatuh S1-S6, reda S7; jejak ban mengikuti mobil.
// Anti-flicker: bidang lantai/dinding berjarak 0,05-0,1 m, tidak koplanar.
// BLOOM: sumber cahaya HARUS HDR (warna > 1,0) — bola api meteorit +
// matahari senja + lampu jalan.
import * as THREE from "three";
import { ctex, facadeHD, brick } from "./paint";

export type RoadSet = {
  roadGroup: THREE.Group; cityGroup: THREE.Group;
  carGroup: THREE.Group; car2Group: THREE.Group; bgCars: THREE.Group[];
  groundMesh: THREE.Mesh; groundBase: Float32Array;
  dashcamGroup: THREE.Group; screenMesh: THREE.Mesh; screenMat: THREE.MeshBasicMaterial;
  recLight: THREE.Mesh; recLightMat: THREE.MeshBasicMaterial;
  meteorGroup: THREE.Group; fireball: THREE.Mesh; fireballMat: THREE.MeshBasicMaterial;
  smokeTrails: THREE.Mesh[];
  snowFlakes: THREE.Mesh[];
  snowDrifts: THREE.Mesh[];
  tireTracks: THREE.Mesh;
  lampPosts: THREE.Group[]; lampGlows: THREE.Mesh[];
  wheels: THREE.Mesh[];
  boardMesh: THREE.Mesh;
};
export type RandomSet = RoadSet;

const std = (color: string, roughness = 0.85, metalness = 0.0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });
const box = (mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  return m;
};
const cyl = (mat: THREE.Material, rTop: number, rBot: number, h: number, x: number, y: number, z: number, seg = 12): THREE.Mesh => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
};

/** Lada VAZ-2101 style (foto 03/04): sedan kotak 4 pintu biru gelap.
 *  Menghadap +x. Kap panjang datar, grille krom + lampu bulat, bemper krom,
 *  spion, 4 roda bulat menempel tanah, salju tipis di kap + atap. */
const buildLada = (bodyColor: string, withSnow = true): { group: THREE.Group; wheels: THREE.Mesh[] } => {
  const g = new THREE.Group();
  const body = std(bodyColor, 0.35, 0.65);
  const chrome = std("#d8dce2", 0.25, 0.9);
  const glass = new THREE.MeshStandardMaterial({ color: "#8aa8c8", roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.3, side: THREE.DoubleSide });
  const tyre = std("#1a1a1a", 0.95, 0);
  const hub = std("#c8ccd2", 0.3, 0.85);
  // bodi bawah (kotak) + kap + bagasi + kabin TERBUKA + atap
  // Pelajaran f1050 v2 (10 Des 2026): kabin kotak PADAT lama membuat kamera
  // di luar kabin melihat tembok biru raksasa, dan jok/dasbor/setir yang
  // sudah dibangun TERKUBUR di dalam kotak (tidak pernah terlihat).
  // Remodel: kabin terbuka — strip sabuk (beltline) + pilar A/B/C + atap;
  // kaca depan/belakang/samping tetap; jok dinaikkan agar puncaknya muncul
  // lewat jendela; kap dipisah kap-depan + bagasi supaya salju tidak
  // melayang di atas celah jendela.
  g.add(box(body, 4.07, 0.55, 1.61, 0, 0.55, 0));
  g.add(box(body, 0.85, 0.28, 1.55, 1.275, 0.95, 0)); // kap depan (x 0,85..1,7)
  g.add(box(body, 0.35, 0.28, 1.55, -1.325, 0.95, 0)); // bagasi (x -1,5..-1,15)
  g.add(box(body, 2.0, 0.14, 1.45, -0.15, 0.89, 0)); // strip sabuk (y 0,82..0,96)
  for (const px of [0.78, -0.15, -1.08]) for (const pz of [-0.68, 0.68]) {
    g.add(box(body, 0.09, 0.43, 0.09, px, 1.175, pz)); // pilar A/B/C
  }
  g.add(box(body, 1.9, 0.06, 1.4, -0.15, 1.42, 0)); // atap
  // kaca depan (miring) + kaca belakang + kaca samping
  const windshield = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.55), glass);
  windshield.position.set(0.88, 1.15, 0);
  windshield.rotation.set(0, -Math.PI / 2, 0); windshield.rotateX(-0.35);
  g.add(windshield);
  const rearGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.5), glass);
  rearGlass.position.set(-1.18, 1.15, 0); rearGlass.rotation.set(0, Math.PI / 2, 0); rearGlass.rotateX(0.3);
  g.add(rearGlass);
  g.add(box(glass, 1.7, 0.42, 0.02, -0.15, 1.15, 0.74));
  g.add(box(glass, 1.7, 0.42, 0.02, -0.15, 1.15, -0.74));
  // grille krom horizontal + lampu bulat besar + lampu kecil persegi
  g.add(box(chrome, 0.06, 0.22, 1.1, 2.04, 0.62, 0));
  for (const s of [-1, 1]) {
    const lamp = cyl(std("#fff2c8", 0.2, 0.2), 0.17, 0.17, 0.06, 2.05, 0.72, s * 0.55, 16);
    lamp.rotation.z = Math.PI / 2; g.add(lamp);
    g.add(box(std("#f2c230", 0.4, 0.3), 0.05, 0.12, 0.22, 2.05, 0.45, s * 0.62)); // sein kuning
    g.add(box(chrome, 0.08, 0.12, 0.5, 2.06, 0.35, s * 0.45)); // bemper krom depan (segmen)
    // spion krom kecil
    g.add(box(chrome, 0.1, 0.08, 0.16, 0.85, 1.05, s * 0.85));
    // gagang pintu
    g.add(box(chrome, 0.22, 0.04, 0.04, 0.35, 0.82, s * 0.81));
    g.add(box(chrome, 0.22, 0.04, 0.04, -0.55, 0.82, s * 0.81));
  }
  g.add(box(chrome, 0.1, 0.14, 1.5, 2.06, 0.32, 0)); // bemper depan
  g.add(box(chrome, 0.1, 0.14, 1.5, -2.06, 0.32, 0)); // bemper belakang
  // lampu belakang merah
  for (const s of [-1, 1]) g.add(box(std("#c83228", 0.4, 0.2), 0.05, 0.16, 0.3, -2.05, 0.7, s * 0.5));
  // 4 roda bulat menempel tanah (pusat y 0,33, jari-jari 0,33) + bayangan kontak via blob di cast.ts
  const wheels: THREE.Mesh[] = [];
  for (const [wx, wz] of [[1.35, 0.78], [1.35, -0.78], [-1.35, 0.78], [-1.35, -0.78]] as const) {
    const w = new THREE.Group();
    const tyreM = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 20), tyre);
    tyreM.rotation.x = Math.PI / 2; tyreM.castShadow = true;
    const hubM = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.24, 12), hub);
    hubM.rotation.x = Math.PI / 2;
    w.add(tyreM, hubM); w.position.set(wx, 0.33, wz);
    g.add(w); wheels.push(tyreM);
  }
  // interior: dasbor + setir + jok (terlihat lewat kaca — jok dinaikkan
  // y 0,75 -> 0,98 supaya puncak jok muncul lewat jendela terbuka)
  g.add(box(std("#7a6a58", 0.9, 0), 0.3, 0.22, 1.3, 0.75, 0.95, 0)); // dasbor (diterangkan 10 Des 2026: interior gelap, luminance S5)
  const steer = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 8, 20), std("#6a5844", 0.7, 0.1));
  steer.position.set(0.55, 1.0, -0.4); steer.rotation.set(0.5, 0, 0.3); g.add(steer);
  g.add(box(std("#9a7a58", 0.9, 0), 0.45, 0.5, 0.45, 0.1, 0.98, -0.4)); // jok pengemudi
  g.add(box(std("#9a7a58", 0.9, 0), 0.45, 0.5, 0.45, 0.1, 0.98, 0.4)); // jok penumpang
  g.add(box(std("#9a7a58", 0.9, 0), 0.4, 0.45, 1.2, -0.7, 0.98, 0)); // jok belakang
  if (withSnow) {
    const snow = std("#eef2f8", 0.95, 0);
    g.add(box(snow, 0.85, 0.05, 1.5, 1.275, 1.12, 0)); // salju di kap depan
    g.add(box(snow, 0.35, 0.05, 1.5, -1.325, 1.12, 0)); // salju di bagasi
    g.add(box(snow, 1.9, 0.04, 1.4, -0.15, 1.46, 0)); // salju di atap
  }
  return { group: g, wheels };
};

/** Dashcam (foto 01/02): kotak hitam kecil + layar menyala + lampu REC +
 *  mount suction di kaca depan atas + kabel ke atap. */
const buildDashcam = (): { group: THREE.Group; screen: THREE.Mesh; screenMat: THREE.MeshBasicMaterial; rec: THREE.Mesh; recMat: THREE.MeshBasicMaterial } => {
  const g = new THREE.Group();
  const black = std("#14141a", 0.4, 0.3);
  g.add(box(black, 0.1, 0.06, 0.05, 0, 0, 0)); // badan kotak ~10x6 cm
  // layar menghadap ke dalam (ke -x, ke arah pengemudi)
  const screenTex = ctex("dashcamScreen", 256, 128, (gr) => {
    gr.fillStyle = "#1a2a3a"; gr.fillRect(0, 0, 256, 128);
    gr.fillStyle = "#3a5a7a"; gr.fillRect(0, 84, 256, 44); // jalan
    gr.fillStyle = "#e8e8e8"; gr.fillRect(20, 20, 216, 56); // langit di layar
    gr.fillStyle = "#2a2a2a"; gr.fillRect(0, 76, 256, 8);
    gr.fillStyle = "#ff2a2a"; gr.beginPath(); gr.arc(24, 112, 10, 0, 7); gr.fill();
    gr.fillStyle = "#ffffff"; gr.font = "bold 26px monospace"; gr.fillText("REC 05:19:14", 44, 120);
  });
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.035), screenMat);
  screen.position.set(-0.056, 0, 0); screen.rotation.y = -Math.PI / 2;
  g.add(screen);
  // lensa menghadap jalan (+x)
  const lens = cyl(std("#0a0a12", 0.2, 0.2), 0.016, 0.016, 0.02, 0.055, 0, 0, 12);
  lens.rotation.z = Math.PI / 2; g.add(lens);
  // lampu REC merah (berkedip di world.ts)
  const recMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.2, 0.2) });
  const rec = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.012), recMat);
  rec.position.set(-0.02, 0.036, 0.02); g.add(rec);
  // mount suction + lengan ke kaca depan + kabel ke atap
  const mount = cyl(std("#2a2a30", 0.5, 0.1), 0.025, 0.025, 0.01, 0, 0.05, 0, 12);
  mount.rotation.x = Math.PI / 2; g.add(mount);
  g.add(box(std("#2a2a30", 0.6, 0.1), 0.02, 0.08, 0.02, 0, 0.06, 0));
  g.add(box(std("#1a1a1a", 0.8, 0), 0.012, 0.12, 0.012, 0, 0.14, 0)); // kabel ke atap
  return { group: g, screen, screenMat, rec, recMat };
};

/** Pohon birch bersalju: batang putih + salju di pucuk.
 *  Cabang hitam DIBUANG (10 Des 2026, still gate ronde 3): 3 silinder cabang
 *  gelap (#2a2420, miring 52°, 1,4–1,9 m) + bayangannya di gedung membentuk
 *  BALOK HITAM diagonal tebal di f15/f400/f650/f1050 — terbukti lewat
 *  diagnosis (birch disembunyikan → balok hilang; lampu dikembalikan →
 *  tiang lampu terbaca benar sebagai tiang vertikal tipis). Birch musim
 *  dingin Rusia memang batangnya yang dominan (putih + salju di pucuk);
 *  tanpa cabang pun tetap terbaca sebagai birch dan dunia tetap padat
 *  (32 batang + salju + gedung + lampu + mobil + orang). */
const buildBirch = (h: number, seed: number): THREE.Group => {
  const g = new THREE.Group();
  const trunk = std("#e8e4dc", 0.9, 0);
  const snow = std("#eef2f8", 0.95, 0);
  g.add(cyl(trunk, 0.09, 0.13, h, 0, h / 2, 0, 8));
  g.add(box(snow, 0.5, 0.06, 0.5, 0, h * 0.92, 0)); // salju di pucuk
  return g;
};

/** Gedung kota 2-5 lantai: fasad warna + jendela (kotak menyala senja). */
const buildBuilding = (w: number, h: number, d: number, wall: string, seed: number): THREE.Group => {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ map: facadeHD(`dashcam-b${seed}_${w}_${h}`, w, h, { wall, shutter: "#3a4a5a", door: true, brick: seed % 3 === 0 }), roughness: 0.9 });
  g.add(box(wallMat, w, h, d, 0, h / 2, 0));
  // atap + salju di atap
  g.add(box(std("#5a4a3a", 0.9, 0), w + 0.3, 0.3, d + 0.3, 0, h + 0.15, 0));
  g.add(box(std("#eef2f8", 0.95, 0), w + 0.2, 0.08, d + 0.2, 0, h + 0.34, 0));
  // jendela menyala (senja): kotak emissive di fasad depan
  const floors = Math.max(2, Math.floor(h / 2.8));
  const cols = Math.max(2, Math.floor(w / 2.2));
  const winMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.1, 0.5) });
  const winMatCold = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.65, 0.9) });
  for (let fl = 0; fl < floors; fl++) for (let c = 0; c < cols; c++) {
    const lit = (fl * 7 + c * 3 + seed) % 3 !== 0;
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), lit ? winMat : winMatCold);
    win.position.set(-w / 2 + (c + 0.5) * (w / cols), 1.5 + fl * 2.8, d / 2 + 0.02);
    g.add(win);
  }
  return g;
};

/** Lampu jalan tiang hitam klasik (foto 07/08): tiang 4,5 m + kepala lampu. */
const buildLamp = (): { group: THREE.Group; glow: THREE.Mesh } => {
  const g = new THREE.Group();
  const iron = std("#1a1a20", 0.6, 0.5);
  g.add(cyl(iron, 0.05, 0.08, 4.5, 0, 2.25, 0, 8));
  g.add(box(iron, 0.7, 0.06, 0.06, 0.3, 4.4, 0));
  const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.5, 0.7) });
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), lampMat);
  lamp.position.set(0.62, 4.32, 0); g.add(lamp);
  const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 0.9, 0.5), transparent: true, opacity: 0.35, depthWrite: false });
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), glowMat);
  glow.position.set(0.62, 4.32, 0); g.add(glow);
  return { group: g, glow };
};

export const buildRoad = (root: THREE.Object3D, kit: Record<string, THREE.Object3D> = {}, rays: unknown[] = []): RoadSet => {
  void kit; void rays;
  const roadGroup = new THREE.Group(); const cityGroup = new THREE.Group();
  // ---- tanah salju 400x400 (vertex ringan, bukan lantai putih datar) ----
  const groundGeo = new THREE.PlaneGeometry(400, 400, 48, 48);
  groundGeo.rotateX(-Math.PI / 2);
  const pos = groundGeo.attributes.position as THREE.BufferAttribute;
  const base = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const y = (Math.abs(x) < 3.5 ? 0 : 0.06) + 0.05 * Math.sin(x * 0.23 + z * 0.31) * Math.max(0, Math.abs(z) - 3.5) / 10;
    pos.setY(i, y); base[i * 3] = x; base[i * 3 + 1] = y; base[i * 3 + 2] = z;
  }
  groundGeo.computeVertexNormals();
  const snowTex = ctex("snowGround", 512, 512, (gr, r) => {
    gr.fillStyle = "#dfe6f0"; gr.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) {
      const v = 215 + Math.floor(r() * 40);
      gr.fillStyle = `rgb(${v},${v + 4},${Math.min(255, v + 12)})`;
      gr.fillRect(Math.floor(r() * 512), Math.floor(r() * 512), 2 + Math.floor(r() * 3), 2 + Math.floor(r() * 3));
    }
    gr.fillStyle = "rgba(120,140,170,0.10)";
    for (let i = 0; i < 40; i++) gr.fillRect(Math.floor(r() * 512), Math.floor(r() * 512), 8 + Math.floor(r() * 20), 3);
  });
  snowTex.wrapS = snowTex.wrapT = THREE.RepeatWrapping; snowTex.repeat.set(24, 24);
  const groundMesh = new THREE.Mesh(groundGeo, new THREE.MeshStandardMaterial({ map: snowTex, roughness: 0.95, metalness: 0 }));
  groundMesh.receiveShadow = true; groundMesh.position.set(0, 0, 0);
  roadGroup.add(groundMesh);
  // ---- jalan aspal bersalju (strip gelap + jejak ban) ----
  const roadTex = ctex("snowRoad", 512, 512, (gr, r) => {
    gr.fillStyle = "#8a94a4"; gr.fillRect(0, 0, 512, 512);
    gr.fillStyle = "#c8d0dc"; // salju menutupi aspal
    for (let i = 0; i < 1800; i++) { const v = 190 + Math.floor(r() * 50); gr.fillStyle = `rgb(${v},${v + 4},${v + 10})`; gr.fillRect(Math.floor(r() * 512), Math.floor(r() * 512), 3, 3); }
    gr.fillStyle = "rgba(60,64,72,0.55)"; gr.fillRect(150, 0, 26, 512); gr.fillRect(336, 0, 26, 512); // jejak ban
    gr.fillStyle = "rgba(240,230,180,0.7)"; for (let y = 0; y < 512; y += 64) gr.fillRect(252, y, 8, 32); // garis tengah pudar
  });
  roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping; roadTex.repeat.set(10, 1);
  const roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(120, 7), new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.9 }));
  roadMesh.rotation.x = -Math.PI / 2; roadMesh.position.set(0, 0.02, 0); roadMesh.receiveShadow = true;
  roadGroup.add(roadMesh);
  // trotoar (naik 0,12) + tumpukan salju di tepi jalan
  for (const s of [-1, 1]) {
    roadGroup.add(box(std("#b8bec8", 0.95, 0), 120, 0.12, 3, 0, 0.06, s * 5));
    const driftMat = std("#eef2f8", 0.95, 0);
    for (let x = -50; x <= 50; x += 10) {
      const drift = new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 6), driftMat);
      drift.scale.set(3.2, 0.35, 1.0); drift.position.set(x + (s > 0 ? 1 : -1), 0.1, s * 3.9);
      drift.castShadow = true; drift.receiveShadow = true; roadGroup.add(drift);
    }
  }
  // ---- gedung kota (BANYAK, kedua sisi, 2-5 lantai) ----
  const walls = ["#c8a878", "#a8b8c8", "#c8b8a8", "#9a8a7a", "#b8c8a8", "#d8c8b8"];
  const buildingSpots: [number, number, number, number, number][] = [
    [-14, 10.5, 9, 11, 0], [-6, 10.5, 8, 8, 1], [3, 10.5, 10, 14, 2], [12, 10.5, 9, 9, 3],
    [20, 10.5, 8, 12, 4], [-20, 10.5, 9, 10, 5], [28, 10.5, 10, 13, 0],
    [-14, -10.5, 9, 12, 1], [-5, -10.5, 8, 9, 2], [4, -10.5, 10, 15, 3], [13, -10.5, 9, 10, 4],
    [21, -10.5, 8, 11, 5], [-22, -10.5, 9, 13, 0], [29, -10.5, 10, 12, 1],
  ];
  for (const [bx, bz, bw, bh, si] of buildingSpots) {
    const b = buildBuilding(bw, bh, 7, walls[si % walls.length], si + Math.floor(bx));
    b.position.set(bx, 0, bz); b.rotation.y = bz > 0 ? 0 : Math.PI;
    cityGroup.add(b);
  }
  // ---- pohon birch bersalju (BANYAK, kedua sisi trotoar) ----
  for (let i = 0; i < 16; i++) {
    const x = -28 + i * 3.8;
    const t1 = buildBirch(3.2 + (i % 3) * 0.5, i + 1); t1.position.set(x, 0.12, 5.6); cityGroup.add(t1);
    const t2 = buildBirch(3.0 + (i % 2) * 0.6, i + 5); t2.position.set(x + 1.9, 0.12, -5.6); cityGroup.add(t2);
  }
  // semak bersalju + bangku
  for (let i = 0; i < 8; i++) {
    const x = -24 + i * 7;
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 8), std("#eef2f8", 0.95, 0));
    bush.scale.set(1.4, 0.7, 1); bush.position.set(x, 0.35, 6.0); bush.castShadow = true; cityGroup.add(bush);
  }
  for (const bx of [-12, 6, 18]) {
    cityGroup.add(box(std("#6d4c2f", 0.9, 0), 1.8, 0.08, 0.5, bx, 0.5, 6.1));
    cityGroup.add(box(std("#3a3630", 0.9, 0), 0.08, 0.45, 0.45, bx - 0.8, 0.25, 6.1));
    cityGroup.add(box(std("#3a3630", 0.9, 0), 0.08, 0.45, 0.45, bx + 0.8, 0.25, 6.1));
  }
  // ---- lampu jalan (tiang hitam tiap 8 m, kedua sisi) ----
  const lampPosts: THREE.Group[] = []; const lampGlows: THREE.Mesh[] = [];
  for (let x = -24; x <= 28; x += 8) {
    for (const s of [-1, 1]) {
      const { group, glow } = buildLamp();
      group.position.set(x, 0.12, s * 6.8); group.rotation.y = s > 0 ? Math.PI : 0;
      cityGroup.add(group); lampPosts.push(group); lampGlows.push(glow);
    }
  }
  // ---- mobil hero Lada biru gelap di [0,0,0] ----
  const { group: carGroup, wheels } = buildLada("#1f3a5f", true);
  carGroup.position.set(0, 0, 0);
  // Lampu kabin (10 Des 2026, perbaikan luminance render v2): interior Lada
  // terlalu gelap (mean ~95 saat kamera masuk kabin S5, lonjakan luminance
  // -85/dtk, gagal gerbang >40). PointLight hangat di tengah kabin
  // (y 1,32, di bawah atap) + jarak pendek 1,8 m supaya tidak bocor jauh
  // ke salju di bawah mobil; hanya menerangi dasbor/jok/setir (permukaan
  // menghadap ke atas). Bodi luar tidak terpengaruh (normal menghadap keluar).
  const cabinLight = new THREE.PointLight("#ffe8c8", 8, 1.8, 2);
  cabinLight.position.set(0, 1.32, 0);
  carGroup.add(cabinLight);
  roadGroup.add(carGroup);
  // ---- mobil latar maroon di [9,5,0,-0,5] ----
  const { group: car2Group } = buildLada("#7a2a2a", true);
  car2Group.position.set(9.5, 0, -0.5); car2Group.rotation.y = 0.06;
  roadGroup.add(car2Group);
  // ---- 7 mobil kota senja S7b (dengan dashcam + titik REC) ----
  // 2 tambahan di x=20 dan 28 — S7b menatap ke timur dari barat, jadi mobil
  // timur yang mengisi frame (5-6 mobil per frame, dihitung NDC 10 Des 2026);
  // mobil barat (-22..-6) ada di belakang kamera dan tidak pernah terlihat.
  const bgCars: THREE.Group[] = [];
  const bgColors = ["#8a8a8a", "#3a5a3a", "#c8c8c8", "#2a3a5a", "#6a4a2a", "#5a2a5a", "#b8a02a"];
  const bgSpots: [number, number, number][] = [[-14, 0.8, 0.1], [-6, -1.2, -0.05], [16, 1.0, 0.08], [24, -0.9, -0.06], [-22, -1.0, 0.12], [20, 0.9, -0.07], [28, 0.8, 0.03]];
  for (let i = 0; i < bgSpots.length; i++) {
    const { group } = buildLada(bgColors[i], false);
    group.position.set(bgSpots[i][0], 0, bgSpots[i][1]); group.rotation.y = bgSpots[i][2];
    // dashcam kecil + titik REC merah di kaca depan (di permukaan DALAM kaca,
    // x=0,8 — sama dengan dashcam hero; REC diperbesar 0,03 -> 0,06 m supaya
    // terbaca di fly-over)
    const recMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.2, 0.2) });
    const rec = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), recMat);
    rec.position.set(0.8, 1.28, 0); group.add(rec);
    const dc = box(std("#14141a", 0.4, 0.3), 0.09, 0.05, 0.04, 0.8, 1.22, 0);
    group.add(dc);
    roadGroup.add(group); bgCars.push(group);
  }
  // ---- dashcam hero di kaca depan [0,8,1,25,-0,1] ----
  const dc = buildDashcam();
  dc.group.position.set(0.8, 1.25, -0.1);
  // layar menghadap -x (pengemudi), lensa menghadap +x (jalan) — tanpa rotasi.
  roadGroup.add(dc.group);
  // ---- meteorit S2: bola api HDR + jejak asap ganda ----
  const meteorGroup = new THREE.Group();
  const fireballMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 3.2, 1.2) });
  const fireball = new THREE.Mesh(new THREE.SphereGeometry(3.0, 16, 12), fireballMat);
  fireball.position.set(-25, 40, -2); meteorGroup.add(fireball);
  const glowTex = ctex("meteorGlow", 256, 256, (gr) => {
    const grd = gr.createRadialGradient(128, 128, 10, 128, 128, 128);
    grd.addColorStop(0, "rgba(255,240,200,1)"); grd.addColorStop(0.4, "rgba(255,180,80,0.6)"); grd.addColorStop(1, "rgba(255,120,20,0)");
    gr.fillStyle = grd; gr.fillRect(0, 0, 256, 256);
  });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  glow.position.copy(fireball.position); meteorGroup.add(glow);
  // jejak asap ganda: dua pita panjang melintang (foto 05/06)
  const smokeTrails: THREE.Mesh[] = [];
  const smokeTex = ctex("smokeTrail", 512, 64, (gr, r) => {
    gr.clearRect(0, 0, 512, 64);
    for (let i = 0; i < 90; i++) {
      const x = r() * 512, y = 18 + r() * 28, rad = 8 + r() * 16;
      const grd = gr.createRadialGradient(x, y, 0, x, y, rad);
      grd.addColorStop(0, "rgba(235,232,225,0.85)"); grd.addColorStop(1, "rgba(235,232,225,0)");
      gr.fillStyle = grd; gr.beginPath(); gr.arc(x, y, rad, 0, 7); gr.fill();
    }
  });
  for (const off of [-1.2, 1.2]) {
    const trail = new THREE.Mesh(new THREE.PlaneGeometry(70, 5.0), new THREE.MeshBasicMaterial({ map: smokeTex, transparent: true, depthWrite: false, opacity: 0.9, side: THREE.DoubleSide }));
    trail.position.set(-8, 40 + off, -2); trail.rotation.y = 0.15; trail.rotation.z = 0.08; trail.rotation.x = -0.45;
    meteorGroup.add(trail); smokeTrails.push(trail);
  }
  meteorGroup.visible = false;
  roadGroup.add(meteorGroup);
  // ---- butiran salju (120, jatuh di sekitar kamera — diupdate world.ts) ----
  const snowFlakes: THREE.Mesh[] = [];
  const flakeMat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.85 });
  for (let i = 0; i < 120; i++) {
    const fl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), flakeMat);
    roadGroup.add(fl); snowFlakes.push(fl);
  }
  // ---- tumpukan salju di tepi jalan (snowDrifts dipakai world.ts? statis) ----
  const snowDrifts: THREE.Mesh[] = [];
  // ---- jejak ban di salju (strip gelap di belakang mobil) ----
  const tireTracks = new THREE.Mesh(new THREE.PlaneGeometry(14, 0.5), new THREE.MeshStandardMaterial({ color: "#5a6068", roughness: 0.95 }));
  tireTracks.rotation.x = -Math.PI / 2; tireTracks.position.set(-8, 0.03, 0.6);
  roadGroup.add(tireTracks);
  const tireTracks2 = tireTracks.clone(); tireTracks2.position.set(-8, 0.03, -0.6); roadGroup.add(tireTracks2);
  // ---- papan kosong (compat: boardMesh dipakai world.ts lama — di sini papan "DASHCAM" kecil di trotoar? tidak dipakai) ----
  const boardMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 0.01), new THREE.MeshBasicMaterial({ visible: false }));
  boardMesh.visible = false;
  root.add(roadGroup, cityGroup);
  return {
    roadGroup, cityGroup, carGroup, car2Group, bgCars,
    groundMesh, groundBase: base,
    dashcamGroup: dc.group, screenMesh: dc.screen, screenMat: dc.screenMat,
    recLight: dc.rec, recLightMat: dc.recMat,
    meteorGroup, fireball, fireballMat, smokeTrails,
    snowFlakes, snowDrifts, tireTracks, lampPosts, lampGlows,
    wheels, boardMesh,
  };
};
export const buildShip = buildRoad;
