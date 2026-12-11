// Static scenery Olympic Marathon 1904 (Video 131). Ref: ref-photos/ 18 foto
// (Hicks ditopang, Lorz, Oldsmobile Curved Dash 1904, Francis Field, pelari
// putih, Carvajal, telur, apel hijau, medali St Louis 1904, jalan tanah,
// sumur pompa, kerumunan boater, Ford Model A, Alice Roosevelt, boater).
// Satu dunia jalan tanah Missouri: rumput berbilah, pohon berlapis, pagar,
// tiang telegraf, rumah/lumbung, stadion bleachers+arch finis, kebun apel,
// sumur titik air, mobil touring 1904 volumetrik (roda jari-jari, lampu
// kuningan, jok kulit, setir tiller), medali emas, wreath laurel, botol
// brendi + telur. Semua prop 3D asli, kontak tanah + bayangan.
import * as THREE from "three";
import { Batch, lam, Kit, Ray } from "./build";
import { rng, ctex, rep, grassHD, planks, brick, smokeSoft } from "./paint";

export type MarathonSet = {
  groundGroup: THREE.Group; roadGroup: THREE.Group; stadiumGroup: THREE.Group;
  orchardGroup: THREE.Group; carGroup: THREE.Group; carWheels: THREE.Group[];
  medalGroup: THREE.Group; wreathGroup: THREE.Group; trayGroup: THREE.Group;
  appleGroup: THREE.Group; dustPuffs: THREE.Mesh[]; dustMat: THREE.MeshBasicMaterial;
};
export type RandomSet = MarathonSet;

const M4 = (x: number, y: number, z: number, ry = 0, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

const dirtTex = () => ctex("omDirt", 512, 512, (g, r) => {
  g.fillStyle = "#B08954"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 500; i++) { g.fillStyle = ["#9A7443", "#C49A63", "#8A6538", "#D2AC74"][Math.floor(r() * 4)];
    g.globalAlpha = 0.25 + r() * 0.4; g.beginPath(); g.ellipse(r() * 512, r() * 512, 6 + r() * 26, 4 + r() * 14, r() * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  for (let i = 0; i < 160; i++) { g.fillStyle = ["#8D8D8D", "#6E6E6E", "#C8B088"][Math.floor(r() * 3)];
    g.beginPath(); g.arc(r() * 512, r() * 512, 1.5 + r() * 3.5, 0, 7); g.fill(); }
});
const bannerTex = () => ctex("omBanner", 1024, 160, (g) => {
  g.fillStyle = "#FFF6E0"; g.fillRect(0, 0, 1024, 160);
  g.strokeStyle = "#B03A2E"; g.lineWidth = 10; g.strokeRect(8, 8, 1008, 144);
  g.fillStyle = "#7A1F1F"; g.font = "900 92px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("MARATHON 1904", 512, 84);
});
const signTex = () => ctex("omWaterSign", 512, 256, (g) => {
  g.fillStyle = "#F5EEDC"; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = "#5D4037"; g.lineWidth = 12; g.strokeRect(8, 8, 496, 240);
  g.fillStyle = "#1F4E79"; g.font = "900 96px Georgia, serif"; g.textAlign = "center";
  g.fillText("WATER", 256, 118); g.font = "700 52px Georgia, serif"; g.fillText("MILE 12", 256, 196);
});

export const buildMarathon = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): MarathonSet => {
  void kit; void rays;
  const r = rng(131);
  const groundGroup = new THREE.Group(), roadGroup = new THREE.Group(),
    stadiumGroup = new THREE.Group(), orchardGroup = new THREE.Group();
  root.add(groundGroup, roadGroup, stadiumGroup, orchardGroup);
  const grassM = lam("omGrass", () => ({ map: rep(grassHD(), 24, 14) }));
  const dirtM = lam("omDirtM", () => ({ map: rep(dirtTex(), 30, 2) }));
  const rutM = lam("omRut", () => ({ color: "#7A5A34" }));
  const trunkM = lam("omTrunk", () => ({ color: "#5D4037" }));
  const leafM = lam("omLeaf", () => ({ color: "#3E7C3A" }));
  const leaf2M = lam("omLeaf2", () => ({ color: "#57A047" }));
  const leaf3M = lam("omLeaf3", () => ({ color: "#2E6330" }));
  const woodM = lam("omWood", () => ({ map: planks() }));
  const woodDarkM = lam("omWoodDark", () => ({ color: "#6D4C41" }));
  const whiteM = lam("omWhite", () => ({ color: "#F7F2E4" }));
  const redM = lam("omRed", () => ({ color: "#A63A32" }));
  const roofM = lam("omRoof", () => ({ color: "#5A4632" }));
  const brickM = lam("omBrick", () => ({ map: brick() }));
  const stoneM = lam("omStone", () => ({ color: "#9A9186" }));
  const goldM = lam("omGold", () => ({ color: "#E8B83A" }));
  const brassM = lam("omBrass", () => ({ color: "#C9973F" }));
  const blackM = lam("omBlack", () => ({ color: "#1E1A16" }));
  const leatherM = lam("omLeather", () => ({ color: "#4A2E1E" }));
  const carBodyM = lam("omCarBody", () => ({ color: "#274E3D" }));
  const carTrimM = lam("omCarTrim", () => ({ color: "#8A2F2B" }));
  const glassM = lam("omGlass", () => ({ color: "#BFE3EA" }));
  const appleM = lam("omApple", () => ({ color: "#7CB342" }));
  const appleRedM = lam("omAppleRed", () => ({ color: "#C62828" }));
  const eggM = lam("omEgg", () => ({ color: "#FFF3D6" }));
  const bottleM = lam("omBottle", () => ({ color: "#5A2E14" }));
  const hillM = lam("omHill", () => ({ color: "#6FA85C" }));
  const bannerM = lam("omBannerM", () => ({ map: bannerTex() }));
  const signM = lam("omSignM", () => ({ map: signTex() }));

  const b = new Batch();
  const box = (mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) =>
    b.add(new THREE.BoxGeometry(w, h, d), mat, M4(x, y, z, ry, 1, 1, 1, rx, rz));
  const cyl = (mat: THREE.Material, rt: number, rb: number, h: number, x: number, y: number, z: number, seg = 14, rx = 0, rz = 0, ry = 0) =>
    b.add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, M4(x, y, z, ry, 1, 1, 1, rx, rz));
  const sph = (mat: THREE.Material, rad: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) =>
    b.add(new THREE.SphereGeometry(rad, 20, 14), mat, M4(x, y, z, 0, sx, sy, sz));
  const cone = (mat: THREE.Material, rad: number, h: number, x: number, y: number, z: number, seg = 14) =>
    b.add(new THREE.ConeGeometry(rad, h, seg), mat, M4(x, y, z));

  // ---- tanah + jalan ----
  { const g = new THREE.Mesh(new THREE.PlaneGeometry(140, 80), grassM);
    g.rotation.x = -Math.PI / 2; g.position.set(0, -0.02, -6); g.receiveShadow = true; groundGroup.add(g); }
  { const road = new THREE.Mesh(new THREE.PlaneGeometry(90, 4.6), dirtM);
    road.rotation.x = -Math.PI / 2; road.position.set(0, 0.0, -0.35); road.receiveShadow = true; roadGroup.add(road); }
  for (const rz of [-1.55, 0.85]) box(rutM, 90, 0.015, 0.34, 0, 0.012, rz);
  // rumput berbilah (kerucut kecil rapat di tepi jalan)
  for (let i = 0; i < 700; i++) {
    const x = -26 + r() * 52, side = r() > 0.5 ? 1 : -1, z = side * (2.3 + r() * 5) - 0.35;
    cone(r() > 0.5 ? leafM : leaf2M, 0.045, 0.22 + r() * 0.2, x, 0.11, z, 5);
  }
  // bukit latar
  for (const [x, z, s] of [[-30, -34, 16], [-8, -38, 20], [16, -36, 18], [36, -32, 14]] as const)
    sph(hillM, s, x, -s * 0.72, z, 1, 0.55, 0.6);
  // pohon berlapis sepanjang jalan
  const tree = (x: number, z: number, s: number, apples = false) => {
    cyl(trunkM, 0.09 * s, 0.16 * s, 1.7 * s, x, 0.85 * s, z, 10);
    cyl(trunkM, 0.05 * s, 0.08 * s, 1.0 * s, x + 0.35 * s, 1.9 * s, z, 8, 0, -0.6);
    cyl(trunkM, 0.05 * s, 0.08 * s, 0.9 * s, x - 0.32 * s, 1.85 * s, z + 0.1, 8, 0.3, 0.6);
    sph(leaf3M, 1.05 * s, x, 2.55 * s, z, 1, 0.88, 1);
    sph(leafM, 0.82 * s, x - 0.62 * s, 2.15 * s, z + 0.25 * s);
    sph(leaf2M, 0.78 * s, x + 0.66 * s, 2.25 * s, z - 0.15 * s);
    sph(leaf2M, 0.6 * s, x + 0.1 * s, 3.15 * s, z + 0.2 * s);
    if (apples) for (let i = 0; i < 26; i++) {
      const a = r() * Math.PI * 2, e = r() * 1.6 - 0.5, rad = (0.85 + r() * 0.35) * s;
      sph(r() > 0.35 ? appleM : appleRedM, 0.075 * s, x + Math.cos(a) * rad, 2.5 * s + Math.sin(e) * 0.75 * s, z + Math.sin(a) * rad * 0.8);
    }
  };
  for (let i = 0; i < 16; i++) { const x = -24 + i * 3.3 + (r() - 0.5); tree(x, -6.5 - r() * 3, 0.9 + r() * 0.7); }
  for (let i = 0; i < 10; i++) { const x = -22 + i * 4.6 + (r() - 0.5); if (Math.abs(x) > 4) tree(x, 6.8 + r() * 3, 0.85 + r() * 0.6); }
  // pagar kayu tepi jalan
  for (const z of [-3.1, 2.45]) {
    for (let x = -24; x <= 24; x += 2.4) box(woodDarkM, 0.11, 0.95, 0.11, x, 0.47, z);
    box(woodM, 49, 0.09, 0.05, 0, 0.82, z); box(woodM, 49, 0.09, 0.05, 0, 0.45, z);
  }
  // tiang telegraf + kabel
  for (let x = -21; x <= 21; x += 7) {
    cyl(woodDarkM, 0.07, 0.09, 5.2, x, 2.6, -4.6, 8);
    box(woodDarkM, 1.5, 0.09, 0.09, x, 4.85, -4.6);
  }
  box(blackM, 49, 0.02, 0.02, 0, 4.9, -4.6);
  // rumah + lumbung latar
  const house = (x: number, z: number, ry: number, wall: THREE.Material, w = 4.4) => {
    box(wall, w, 2.6, 3.4, x, 1.3, z, ry);
    box(roofM, w + 0.7, 0.16, 2.3, x, 3.15, z - 0.85, ry, 0.62);
    box(roofM, w + 0.7, 0.16, 2.3, x, 3.15, z + 0.85, ry, -0.62);
    box(woodDarkM, 0.8, 1.7, 0.08, x, 0.85, z + 1.74, ry);
    for (const dx of [-1.4, 1.4]) { box(whiteM, 0.85, 1.0, 0.07, x + dx, 1.6, z + 1.73, ry); box(glassM, 0.68, 0.84, 0.09, x + dx, 1.6, z + 1.74, ry); }
    box(brickM, 0.5, 1.4, 0.5, x + w / 3, 3.6, z - 0.4, ry);
  };
  house(-13, -13, 0.08, whiteM); house(9, -14.5, -0.06, brickM, 5.2); house(20, -12, 0.12, whiteM, 3.8);
  box(redM, 5.4, 3.2, 4, -21, 1.6, -12.5, 0.15);
  box(roofM, 6, 0.16, 2.8, -21, 3.85, -13.5, 0.15, 0.6); box(roofM, 6, 0.16, 2.8, -21, 3.85, -11.5, 0.15, -0.6);
  box(whiteM, 1.9, 2.3, 0.08, -21, 1.15, -10.45, 0.15);
  // sumur pompa titik air + papan WATER MILE 12 + ember + gayung
  cyl(stoneM, 0.55, 0.65, 0.8, -4.6, 0.4, -3.9, 16);
  cyl(blackM, 0.09, 0.11, 1.15, -4.6, 1.25, -3.9, 10);
  box(blackM, 0.7, 0.07, 0.07, -4.35, 1.72, -3.9, 0, 0, 0.35);
  cyl(woodDarkM, 0.3, 0.24, 0.42, -3.9, 0.21, -3.55, 14);
  box(woodDarkM, 0.09, 1.7, 0.09, -5.7, 0.85, -3.8); box(woodDarkM, 0.09, 1.7, 0.09, -4.3, 0.85, -3.8);
  { const s = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.75, 0.05), signM);
    s.position.set(-5.0, 1.55, -3.8); s.castShadow = true; roadGroup.add(s); }
  // batu + semak
  for (let i = 0; i < 60; i++) { const x = -25 + r() * 50, z = (r() > 0.5 ? 1 : -1) * (2.6 + r() * 6) - 0.35;
    sph(stoneM, 0.09 + r() * 0.16, x, 0.05, z, 1, 0.6, 1); }
  for (let i = 0; i < 36; i++) { const x = -25 + r() * 50, z = (r() > 0.5 ? 1 : -1) * (3 + r() * 6) - 0.35;
    sph(r() > 0.5 ? leafM : leaf3M, 0.32 + r() * 0.3, x, 0.28, z, 1, 0.75, 1); }

  // ---- stadion: bleachers + arch finis + bendera ----
  const sb = new Batch();
  const sbox = (mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) =>
    sb.add(new THREE.BoxGeometry(w, h, d), mat, M4(x, y, z, ry, 1, 1, 1, rx, rz));
  const scyl = (mat: THREE.Material, rt: number, rb: number, h: number, x: number, y: number, z: number, seg = 12) =>
    sb.add(new THREE.CylinderGeometry(rt, rb, h, seg), mat, M4(x, y, z));
  for (let row = 0; row < 5; row++) {
    sbox(woodM, 17, 0.28, 0.95, 0, 0.55 + row * 0.62, -6.4 - row * 0.95);
    for (let x = -8; x <= 8; x += 2.7) sbox(woodDarkM, 0.14, 0.55 + row * 0.62, 0.14, x, (0.55 + row * 0.62) / 2, -6.4 - row * 0.95);
  }
  sbox(roofM, 17.6, 0.14, 3.4, 0, 4.55, -9.2, 0, 0.28);
  for (const x of [-8.2, -2.8, 2.8, 8.2]) scyl(woodDarkM, 0.09, 0.09, 4.4, x, 2.2, -10.2);
  // arch finis di x=1.0 (garis finis), banner MARATHON 1904
  for (const z of [-2.5, 1.9]) { scyl(woodDarkM, 0.11, 0.13, 3.6, 1.0, 1.8, z); sb.add(new THREE.SphereGeometry(0.17, 14, 10), goldM, M4(1.0, 3.72, z)); }
  { const ban = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 4.7), bannerM);
    ban.position.set(1.0, 3.25, -0.3); ban.castShadow = true; stadiumGroup.add(ban); }
  sbox(whiteM, 0.14, 0.02, 4.6, 1.0, 0.02, -0.35);
  // bendera segitiga di tali arch
  for (let i = 0; i < 9; i++) {
    const z = -2.3 + i * 0.5;
    sb.add(new THREE.ConeGeometry(0.16, 0.42, 4), [redM, whiteM, lam("omBlue", () => ({ color: "#2E5A88" }))][i % 3],
      M4(1.0, 2.72, z, 0, 1, 1, 0.25, Math.PI, 0));
  }
  sb.build(stadiumGroup);

  // ---- kebun apel ----
  const ob = new Batch();
  void ob;
  tree(1.9, -3.4, 1.25, true); tree(-1.8, -3.8, 1.1, true); tree(4.6, -4.2, 1.0, true);
  tree(-4.4, -3.2, 0.95, true); tree(0.2, -6.2, 1.3, true);
  // keranjang apel jatuh
  cyl(woodM, 0.34, 0.26, 0.4, 1.15, 0.2, 0.55, 14);
  for (let i = 0; i < 9; i++) sph(i % 3 ? appleM : appleRedM, 0.085, 1.15 + (r() - 0.5) * 0.4, 0.44, 0.55 + (r() - 0.5) * 0.4);
  for (let i = 0; i < 12; i++) sph(appleM, 0.08, -0.5 + r() * 3.4, 0.08, -1.6 + r() * 2.6);
  b.build(roadGroup);
  // orchardGroup kosong sebagai penanda zona (pohon apel di roadGroup, selalu terlihat = latar sah)
  orchardGroup.visible = true;

  // ---- mobil touring 1904 (Oldsmobile Curved Dash / Ford A) ----
  const carGroup = new THREE.Group();
  const carWheels: THREE.Group[] = [];
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = carGroup) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  };
  // bodi: bak belakang melengkung + dasbor depan melengkung (curved dash)
  mesh(new THREE.BoxGeometry(1.9, 0.52, 1.25), carBodyM, -0.15, 0.78, 0);
  mesh(new THREE.CylinderGeometry(0.63, 0.63, 1.25, 20, 1, false, 0, Math.PI), carBodyM, 0.82, 0.78, 0)
    .rotation.set(Math.PI / 2, 0, Math.PI / 2);
  mesh(new THREE.BoxGeometry(2.0, 0.1, 1.32), carTrimM, -0.1, 1.06, 0);
  mesh(new THREE.BoxGeometry(0.7, 0.34, 1.05), blackM, 0.55, 0.48, 0); // mesin bawah dasbor
  // jok kulit + sandaran
  mesh(new THREE.BoxGeometry(0.85, 0.16, 1.12), leatherM, -0.35, 1.12, 0);
  const back = mesh(new THREE.BoxGeometry(0.16, 0.72, 1.12), leatherM, -0.82, 1.42, 0); back.rotation.z = 0.16;
  mesh(new THREE.BoxGeometry(0.5, 0.14, 1.0), leatherM, -1.05, 0.95, 0); // jok belakang kecil
  // lantai + fender lengkung di atas roda
  mesh(new THREE.BoxGeometry(2.3, 0.08, 1.3), woodDarkM, 0, 0.5, 0);
  for (const [wx, wz] of [[0.78, 0.68], [0.78, -0.68], [-0.85, 0.68], [-0.85, -0.68]] as const) {
    const f = mesh(new THREE.TorusGeometry(0.46, 0.07, 8, 18, Math.PI), carBodyM, wx, 0.44, wz);
    f.rotation.y = Math.PI / 2;
  }
  // roda jari-jari kayu + ban karet
  const wheel = (x: number, z: number, rad: number) => {
    const g = new THREE.Group(); g.position.set(x, rad, z); carGroup.add(g);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.045, 10, 28), blackM);
    tire.castShadow = true; g.add(tire);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(rad - 0.06, 0.03, 8, 24), woodDarkM); g.add(rim);
    for (let i = 0; i < 12; i++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, rad * 2 - 0.1, 6), woodM);
      sp.rotation.z = (i / 12) * Math.PI; g.add(sp);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 12), brassM);
    hub.rotation.x = Math.PI / 2; g.add(hub);
    carWheels.push(g); return g;
  };
  wheel(0.78, 0.68, 0.4); wheel(0.78, -0.68, 0.4); wheel(-0.85, 0.68, 0.44); wheel(-0.85, -0.68, 0.44);
  // lampu kuningan + klakson bulb + tiller kemudi + tuas
  for (const z of [0.52, -0.52]) {
    mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.2, 14), brassM, 1.02, 1.18, z).rotation.z = Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.085, 14, 10), glassM, 1.13, 1.18, z);
    mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 8), blackM, 0.95, 0.98, z);
  }
  const tiller = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.85, 8), blackM, 0.28, 1.25, 0.3);
  tiller.rotation.z = 0.7;
  mesh(new THREE.SphereGeometry(0.06, 12, 10), woodDarkM, -0.02, 1.52, 0.3);
  const horn = mesh(new THREE.ConeGeometry(0.09, 0.3, 14), brassM, 0.62, 1.28, -0.62); horn.rotation.z = -Math.PI / 2;
  mesh(new THREE.SphereGeometry(0.07, 12, 10), redM, 0.42, 1.28, -0.62);
  root.add(carGroup);

  // ---- medali emas + pita ----
  const medalGroup = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.045, 28), goldM);
  disc.rotation.x = Math.PI / 2; disc.castShadow = true; medalGroup.add(disc);
  const discIn = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.055, 24), brassM);
  discIn.rotation.x = Math.PI / 2; medalGroup.add(discIn);
  const star = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.05, 5), goldM);
  star.rotation.x = Math.PI / 2; star.position.z = 0.04; medalGroup.add(star);
  for (const s of [-1, 1]) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.42, 0.02), s < 0 ? redM : lam("omBlue2", () => ({ color: "#2E5A88" })));
    rib.position.set(s * 0.09, 0.38, -0.01); rib.rotation.z = s * 0.28; medalGroup.add(rib);
  }
  root.add(medalGroup);

  // ---- wreath laurel ----
  const wreathGroup = new THREE.Group();
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), i % 2 ? leafM : leaf2M);
    leaf.position.set(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0);
    leaf.scale.set(1.5, 0.55, 0.4); leaf.rotation.z = a + 0.7; leaf.castShadow = true;
    wreathGroup.add(leaf);
  }
  root.add(wreathGroup);

  // ---- nampan pelatih: botol brendi + gelas + telur ----
  const trayGroup = new THREE.Group();
  const tm = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; trayGroup.add(m); return m;
  };
  tm(new THREE.BoxGeometry(0.72, 0.05, 0.44), woodDarkM, 0, 0, 0);
  tm(new THREE.CylinderGeometry(0.085, 0.1, 0.34, 16), bottleM, -0.2, 0.2, 0);
  tm(new THREE.CylinderGeometry(0.03, 0.055, 0.18, 12), bottleM, -0.2, 0.45, 0);
  tm(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 10), brassM, -0.2, 0.56, 0);
  tm(new THREE.BoxGeometry(0.13, 0.16, 0.02), whiteM, -0.2, 0.2, 0.1);
  tm(new THREE.CylinderGeometry(0.055, 0.04, 0.13, 14), glassM, 0.02, 0.09, 0.08);
  for (let i = 0; i < 5; i++) {
    const e = tm(new THREE.SphereGeometry(0.055, 14, 12), eggM, 0.18 + (i % 3) * 0.11, 0.07, -0.08 + Math.floor(i / 3) * 0.13);
    e.scale.y = 1.3;
  }
  // botol kecil strychnine
  tm(new THREE.CylinderGeometry(0.045, 0.05, 0.15, 12), lam("omPoison", () => ({ color: "#2E5A4C" })), -0.02, 0.1, -0.12);
  tm(new THREE.BoxGeometry(0.07, 0.08, 0.015), whiteM, -0.02, 0.1, -0.065);
  root.add(trayGroup);

  // ---- tumpukan apel hijau (prop dekat Carvajal) ----
  const appleGroup = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    const a = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), i % 3 ? appleM : appleRedM);
    a.position.set((r() - 0.5) * 0.4, 0.085 + (i > 4 ? 0.13 : 0), (r() - 0.5) * 0.35);
    a.castShadow = true; appleGroup.add(a);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.07, 6), trunkM);
    stem.position.set(a.position.x, a.position.y + 0.1, a.position.z); appleGroup.add(stem);
  }
  root.add(appleGroup);

  // ---- kepul debu jalan ----
  const dustMat = new THREE.MeshBasicMaterial({ map: smokeSoft(), color: "#D8BC8E", transparent: true, opacity: 0.4, depthWrite: false });
  const dustPuffs: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), dustMat);
    p.visible = false; root.add(p); dustPuffs.push(p);
  }
  return { groundGroup, roadGroup, stadiumGroup, orchardGroup, carGroup, carWheels, medalGroup, wreathGroup, trayGroup, appleGroup, dustPuffs, dustMat };
};
export const buildChristmas = buildMarathon;
