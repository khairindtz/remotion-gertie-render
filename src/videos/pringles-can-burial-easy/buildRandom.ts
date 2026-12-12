// Video 133 dunia: STORE lorong snack | LAB 1966 | HOME keluarga |
// STORE-EXT fasad+mobil | CEMETERY makam berbunga. Prop hero kaleng merah
// generik 3D (ref 01: silinder merah tinggi, rim tutup putih/perak, keripik
// emas saddle, teks ORIGINAL — tanpa logo merek besar). Semua prop volumetrik
// PBR, castShadow, kontak tanah/meja. Ref: REFERENCES.md.
import * as THREE from "three";
import { lam, Kit, Ray } from "./build";
import { ctex, rep, planks, grass, brick, plaster } from "./paint";

export type PringlesSet = {
  storeGroup: THREE.Group; labGroup: THREE.Group; homeGroup: THREE.Group;
  extGroup: THREE.Group; cemGroup: THREE.Group; groundGroup: THREE.Group;
  heroCan: THREE.Group; flavorGroup: THREE.Group; chipStack: THREE.Group;
  bagGroup: THREE.Group; urnGroup: THREE.Group; candleFlames: THREE.Mesh[];
};
export type ChristmasSet = PringlesSet;
export type RandomSet = PringlesSet;

const std = (color: string, rough = 0.65, metal = 0.05) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
const box = (mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; return m;
};
const cyl = (mat: THREE.Material, rt: number, rb: number, h: number, x: number, y: number, z: number, seg = 28) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
};
const sph = (mat: THREE.Material, r: number, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; m.receiveShadow = true; return m;
};
const cone = (mat: THREE.Material, r: number, h: number, x: number, y: number, z: number, seg = 18) => {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
};
const hh = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

// Label kaleng generik: merah, oval krem, keripik emas, ORIGINAL.
const canTex = (base: string, word: string) => ctex("can" + base + word, 512, 512, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  const gr = g.createLinearGradient(0, 0, 512, 0);
  gr.addColorStop(0, "rgba(0,0,0,0.28)"); gr.addColorStop(0.35, "rgba(255,255,255,0.20)");
  gr.addColorStop(0.6, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,0.30)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  // oval krem + kumis generik sederhana (bukan logo persis)
  g.fillStyle = "#FFF6E8"; g.beginPath(); g.ellipse(256, 170, 78, 68, 0, 0, 7); g.fill();
  g.fillStyle = "#2B2118";
  g.beginPath(); g.arc(222, 150, 10, 0, 7); g.arc(290, 150, 10, 0, 7); g.fill();
  g.beginPath(); g.ellipse(256, 198, 62, 26, 0, 0, 7); g.fill();
  g.fillStyle = "#FFF6E8"; g.beginPath(); g.ellipse(256, 186, 20, 12, 0, 0, 7); g.fill();
  // keripik emas saddle di kanan oval
  for (let i = 0; i < 4; i++) {
    g.save(); g.translate(392, 120 + i * 62); g.rotate(-0.5 + i * 0.25);
    g.fillStyle = ["#F2C14E", "#E8A93D", "#F6CE68", "#E8A93D"][i];
    g.beginPath(); g.ellipse(0, 0, 52, 34, 0, 0, 7); g.fill();
    g.fillStyle = "rgba(160,90,20,0.35)";
    g.beginPath(); g.ellipse(-8, -6, 34, 18, 0, 0, 7); g.fill(); g.restore();
  }
  g.fillStyle = "#FFFFFF"; g.font = "900 37px Arial"; g.textAlign = "center";
  g.fillText(word, 256, 330);
  g.font = "700 30px Arial"; g.fillText("STACKED CRISPS", 256, 378);
  g.fillStyle = "rgba(255,255,255,0.9)"; g.fillRect(0, 452, 512, 14);
});
export const makeCan = (h = 0.85, base = "#D92323", word = "ORIGINAL", held = false) => {
  const grp = new THREE.Group();
  const r = h * 0.33;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40),
    new THREE.MeshStandardMaterial({ map: canTex(base, word), roughness: 0.38, metalness: 0.12 }));
  body.position.y = h / 2; body.castShadow = true; body.receiveShadow = true;
  const lid = cyl(std("#E8E4DA", 0.3, 0.55), r * 1.04, r * 1.04, h * 0.055, 0, h + h * 0.027, 0, 40);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, h * 0.022, 12, 44), std("#C9C9C9", 0.25, 0.8));
  rim.rotation.x = Math.PI / 2; rim.position.y = h + h * 0.055; rim.castShadow = true;
  const baseDisc = cyl(std("#B8B8B8", 0.3, 0.8), r * 0.98, r * 0.98, h * 0.03, 0, h * 0.015, 0, 40);
  grp.add(body, lid, rim, baseDisc);
  if (held) {
    // FIX v6: jari 3D melingkar menutup sisi depan kaleng + bayangan
    // kontak gelap di bawah jari (gerbang prop dipegang).
    const skin = std("#E8A878", 0.6);
    const shadowM = new THREE.MeshStandardMaterial({ color: "#2A0E04", transparent: true, opacity: 0.38, roughness: 1 });
    for (const side of [-1, 1]) {
      const cs = new THREE.Mesh(new THREE.SphereGeometry(h * 0.24, 18, 12), shadowM);
      cs.position.set(side * r * 0.94, h * 0.52, r * 0.66); cs.scale.set(0.34, 1.05, 0.22); grp.add(cs);
      for (let i = 0; i < 4; i++) {
        const finger = new THREE.Mesh(new THREE.CapsuleGeometry(h * 0.072, h * 0.20, 4, 10), skin);
        finger.position.set(side * r * 0.96, h * (0.34 + i * 0.13), r * 0.84);
        finger.rotation.z = Math.PI / 2 - side * 0.18; finger.rotation.y = -side * 0.45;
        finger.castShadow = true; finger.receiveShadow = true; grp.add(finger);
      }
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(h * 0.075, h * 0.17, 4, 10), skin);
      thumb.position.set(side * r * 0.72, h * 0.30, r * 0.92);
      thumb.rotation.z = Math.PI / 2 + side * 0.7; thumb.castShadow = true; grp.add(thumb);
    }
  }
  return grp;
};
const chip = (x: number, y: number, z: number, s = 1, ry = 0) => {
  const m = sph(std("#F0BE4F", 0.55), 0.16 * s, x, y, z, 1, 0.16, 0.78);
  m.rotation.y = ry; m.rotation.z = 0.18; return m;
};
const tree = (x: number, z: number, s = 1, warm = false) => {
  const g = new THREE.Group();
  g.add(cyl(std("#6B4A2F", 0.9), 0.14 * s, 0.2 * s, 1.6 * s, x, 0.8 * s, z));
  const greens = warm ? ["#5E9E4A", "#74B45A", "#8FC46A"] : ["#4A9142", "#5FA84E", "#74B45A"];
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4, rr = (i === 0 ? 0 : 0.75) * s;
    g.add(sph(std(greens[i % 3], 0.85), (i === 0 ? 1.15 : 0.72) * s,
      x + Math.cos(a) * rr, (2.1 + (i % 3) * 0.45) * s, z + Math.sin(a) * rr, 1, 0.82, 1));
  }
  return g;
};
const flowers = (x: number, z: number, n = 14, spread = 0.8) => {
  const g = new THREE.Group();
  const cols = ["#E4572E", "#F2C14E", "#E88BB0", "#FFFFFF", "#9B7EDE"];
  for (let i = 0; i < n; i++) {
    const fx = x + (hh(i, x) - 0.5) * spread * 2, fz = z + (hh(i, z + 9) - 0.5) * spread;
    g.add(cyl(std("#3E7A34", 0.9), 0.012, 0.016, 0.34, fx, 0.17, fz, 6));
    g.add(sph(std(cols[i % 5], 0.6), 0.07, fx, 0.38, fz, 1, 0.75, 1));
    g.add(sph(std("#FFF3B0", 0.6), 0.03, fx, 0.43, fz));
  }
  return g;
};
const grassBlades = (cx: number, cz: number, w: number, d: number, n = 500) => {
  const geo = new THREE.ConeGeometry(0.035, 0.34, 5);
  const inst = new THREE.InstancedMesh(geo, std("#5FA84E", 0.9), n);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < n; i++) {
    e.set((hh(i, 1) - 0.5) * 0.5, hh(i, 2) * 3, (hh(i, 3) - 0.5) * 0.5); q.setFromEuler(e);
    const s = 0.7 + hh(i, 4) * 0.9;
    m4.compose(new THREE.Vector3(cx + (hh(i, 5) - 0.5) * w, 0.15 * s, cz + (hh(i, 6) - 0.5) * d),
      q, new THREE.Vector3(s, s, s));
    inst.setMatrixAt(i, m4);
  }
  inst.receiveShadow = true;
  return inst;
};

export const buildChristmas = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): PringlesSet => {
  void kit; void rays;
  const storeGroup = new THREE.Group(), labGroup = new THREE.Group(),
    homeGroup = new THREE.Group(), extGroup = new THREE.Group(),
    cemGroup = new THREE.Group(), groundGroup = new THREE.Group();
  root.add(storeGroup, labGroup, homeGroup, extGroup, cemGroup, groundGroup);
  const candleFlames: THREE.Mesh[] = [];

  const tileM = lam("pbTile", () => ({ map: rep(ctex("pbTileT", 256, 256, (g) => {
    g.fillStyle = "#E9E2D4"; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "#B8AC96"; g.lineWidth = 5;
    g.strokeRect(0, 0, 128, 128); g.strokeRect(128, 0, 128, 128);
    g.strokeRect(0, 128, 128, 128); g.strokeRect(128, 128, 128, 128);
  }), 10, 10) }));
  const grassM = lam("pbGrass", () => ({ map: rep(grass(), 14, 14), color: "#A9BE96" }));
  const woodM = lam("pbWood", () => ({ map: planks() }));
  const wallM = lam("pbWall", () => ({ map: rep(plaster(), 4, 2), color: "#E8D9BC" }));
  const labWallM = lam("pbLabWall", () => ({ map: rep(plaster(), 4, 2), color: "#9C8464" }));
  const labTileM = lam("pbLabTile", () => ({ map: rep(ctex("pbTileT", 256, 256, (g) => {
    g.fillStyle = "#E9E2D4"; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "#B8AC96"; g.lineWidth = 5;
    g.strokeRect(0, 0, 128, 128); g.strokeRect(128, 0, 128, 128);
    g.strokeRect(0, 128, 128, 128); g.strokeRect(128, 128, 128, 128);
  }), 10, 10), color: "#8E8272" }));
  const brickM = lam("pbBrick", () => ({ map: rep(brick(), 6, 3) }));

  // ---------- STORE: lorong snack dua sisi penuh ----------
  {
    const g = storeGroup;
    const floor = box(tileM, 16, 0.1, 20, 0, -0.05, 0, 0); g.add(floor);
    g.add(box(wallM, 16, 5.5, 0.3, 0, 2.75, -8.2)); // dinding belakang
    g.add(box(std("#FFF8EC", 0.9), 16, 0.25, 20, 0, 5.2, 0)); // plafon
    for (let i = 0; i < 5; i++) { // lampu fluorescent HDR-ish
      const lamp = box(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.5, 1.25) }),
        2.6, 0.08, 0.5, 0, 5.0, -6 + i * 3);
      g.add(lamp);
    }
    const prodCols = ["#D92323", "#2E7D32", "#F2A007", "#2456A6", "#7A3B8F", "#E4572E", "#0E7C86", "#C2185B"];
    for (const side of [-1, 1]) {
      const sx = side * 2.55;
      g.add(box(std("#8A94A6", 0.4, 0.6), 0.14, 3.4, 13, sx + side * 0.55, 1.7, -1)); // punggung rak
      for (let lvl = 0; lvl < 4; lvl++) {
        const y = 0.45 + lvl * 0.78;
        g.add(box(std("#D8DEE8", 0.35, 0.5), 1.05, 0.07, 13, sx, y, -1));
        g.add(box(std("#F2C14E", 0.6), 0.05, 0.14, 13, sx - side * 0.53, y + 0.05, -1)); // strip harga
        for (let i = 0; i < 17; i++) {
          const z = -6.6 + i * 0.72, c = prodCols[(i + lvl * 3 + (side > 0 ? 2 : 0)) % 8];
          if ((i + lvl) % 3 === 0) {
            const can = makeCan(0.52, c, lvl % 2 ? "CRISPS" : "ORIGINAL");
            can.position.set(sx, y + 0.04, z); can.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
            g.add(can);
          } else {
            g.add(box(std(c, 0.6), 0.5, 0.58, 0.42, sx, y + 0.33, z));
            g.add(box(std("#FFFFFF", 0.6), 0.52, 0.16, 0.44, sx, y + 0.45, z));
          }
        }
      }
    }
    // papan lorong + endcap + keranjang + kasir jauh
    const sign = box(std("#26355D", 0.6), 2.2, 0.55, 0.1, 0, 3.9, -5.5); g.add(sign);
    const signTex = ctex("pbSign", 512, 128, (gg) => {
      gg.fillStyle = "#26355D"; gg.fillRect(0, 0, 512, 128);
      gg.fillStyle = "#FFFFFF"; gg.font = "900 62px Arial"; gg.textAlign = "center";
      gg.fillText("SNACKS", 256, 86);
    });
    const signFace = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 0.52),
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 }));
    signFace.position.set(0, 3.9, -5.44); g.add(signFace);
    g.add(box(std("#C9D2DE", 0.4, 0.5), 2.4, 0.9, 0.9, 0, 0.45, -6.8)); // endcap
    for (let i = 0; i < 5; i++) {
      const can = makeCan(0.55, prodCols[i], "ORIGINAL");
      can.position.set(-0.9 + i * 0.45, 0.9, -6.8); g.add(can);
    }
    // FIX v6: pedestal hero DIHAPUS — kaleng hero dipegang Raka, bukan
    // dipajang di pedestal (cacat file 09:06).
    // keranjang belanja
    const basket = new THREE.Group();
    basket.add(box(std("#D92323", 0.5), 0.55, 0.34, 0.4, 0, 0.2, 0));
    basket.add(box(std("#8A94A6", 0.35, 0.6), 0.5, 0.05, 0.05, 0, 0.45, -0.18));
    basket.position.set(-1.35, 0, 1.7); basket.rotation.y = 0.4; g.add(basket);
  }

  // ---------- LAB 1966 ----------
  {
    const g = labGroup, cx = -30;
    g.add(box(labTileM, 18, 0.1, 16, cx, -0.05, 0));
    g.add(box(labWallM, 18, 6, 0.3, cx, 3, -4.6));
    g.add(box(labWallM, 0.3, 6, 14, cx - 6.5, 3, 0));
    g.add(box(wallM, 0.3, 6, 14, cx + 6.5, 3, 0));
    // jendela terang
    for (let i = 0; i < 3; i++) {
      g.add(box(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 1.2, 1.0) }),
        1.7, 2.4, 0.08, cx - 3.6 + i * 3.6, 3.4, -4.42));
      g.add(box(std("#6B7A8A", 0.4, 0.5), 1.85, 0.1, 0.12, cx - 3.6 + i * 3.6, 4.65, -4.4));
      g.add(box(std("#6B7A8A", 0.4, 0.5), 1.85, 0.1, 0.12, cx - 3.6 + i * 3.6, 2.15, -4.4));
    }
    // bangku lab + kabinet
    g.add(box(woodM, 6.4, 0.16, 1.5, cx, 1.02, -1.7));
    g.add(box(std("#7A8A99", 0.5, 0.4), 6.2, 0.9, 1.3, cx, 0.5, -1.7));
    for (let i = 0; i < 5; i++) g.add(box(std("#5E6E7E", 0.5, 0.4), 0.06, 0.7, 1.34, cx - 2.5 + i * 1.25, 0.5, -1.7));
    // gelas kimia: flask, beaker, tabung, botol rak
    const glassM = new THREE.MeshStandardMaterial({ color: "#BFE3F2", roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.55 });
    const liqCols = ["#3E9BE9", "#E4572E", "#57B25E", "#F2C14E"];
    for (let i = 0; i < 7; i++) {
      const x = cx - 2.7 + i * 0.9;
      if (i % 2) {
        g.add(cone(glassM, 0.2, 0.42, x, 1.31, -1.85));
        g.add(cyl(glassM, 0.07, 0.07, 0.3, x, 1.62, -1.85, 16));
        g.add(cone(std(liqCols[i % 4], 0.3), 0.15, 0.22, x, 1.22, -1.85));
      } else {
        g.add(cyl(glassM, 0.16, 0.16, 0.4, x, 1.3, -1.85, 20));
        g.add(cyl(std(liqCols[i % 4], 0.3), 0.14, 0.14, 0.24, x, 1.22, -1.85, 20));
      }
    }
    for (let lvl = 0; lvl < 3; lvl++) {
      g.add(box(woodM, 7.5, 0.09, 0.55, cx, 2.0 + lvl * 0.85, -4.15));
      for (let i = 0; i < 11; i++) {
        const x = cx - 3.4 + i * 0.68;
        g.add(cyl(std(liqCols[(i + lvl) % 4], 0.35), 0.13, 0.13, 0.42, x, 2.26 + lvl * 0.85, -4.15, 14));
        g.add(cyl(std("#3B2F2F", 0.6), 0.06, 0.06, 0.1, x, 2.52 + lvl * 0.85, -4.15, 10));
      }
    }
    // papan paten: diagram tabung
    const patTex = ctex("pbPatent", 512, 640, (gg) => {
      gg.fillStyle = "#F7EFDA"; gg.fillRect(0, 0, 512, 640);
      gg.strokeStyle = "#4A3B2A"; gg.lineWidth = 6; gg.strokeRect(24, 24, 464, 592);
      gg.fillStyle = "#4A3B2A"; gg.font = "900 44px Arial"; gg.textAlign = "center";
      gg.fillText("PATENT 1966", 256, 92);
      gg.strokeStyle = "#8A2A2A"; gg.lineWidth = 8;
      gg.strokeRect(196, 140, 120, 360);
      gg.beginPath(); gg.ellipse(256, 140, 60, 18, 0, 0, 7); gg.stroke();
      for (let i = 0; i < 7; i++) {
        gg.strokeStyle = "#C98A2B"; gg.lineWidth = 7;
        gg.beginPath(); gg.ellipse(256, 190 + i * 44, 44, 15, 0, 0, 7); gg.stroke();
      }
      gg.fillStyle = "#4A3B2A"; gg.font = "700 30px Arial";
      gg.fillText("STACKED · SEALED · SAFE", 256, 566);
    });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.88),
      new THREE.MeshStandardMaterial({ map: patTex, roughness: 0.8 }));
    board.position.set(cx + 4.4, 2.3, -4.4); board.castShadow = true; g.add(board);
    g.add(box(woodM, 1.62, 2.0, 0.07, cx + 4.4, 2.3, -4.46));
    // bangku + meja samping + kertas
    for (const dx of [-2.2, 2.2]) {
      g.add(cyl(std("#8A5A3C", 0.7), 0.34, 0.34, 0.09, cx + dx, 0.72, 0.4, 20));
      g.add(cyl(std("#5E6E7E", 0.4, 0.6), 0.05, 0.05, 0.7, cx + dx, 0.36, 0.4, 10));
    }
    g.add(box(std("#FFFFFF", 0.9), 0.7, 0.03, 0.95, cx - 1.9, 1.12, -1.35, 0.3));
    g.add(box(std("#FFFFFF", 0.9), 0.7, 0.03, 0.95, cx + 2.0, 1.12, -1.4, -0.2));
  }

  // ---------- HOME keluarga ----------
  {
    const g = homeGroup, cx = -30, cz = 25;
    g.add(box(woodM, 18, 0.1, 16, cx, -0.05, cz));
    g.add(box(lam("pbHomeWall", () => ({ map: rep(plaster(), 4, 2), color: "#F6D9B8" })), 18, 6, 0.3, cx, 3, cz - 4.8));
    g.add(box(std("#B84A39", 0.95), 6.5, 0.05, 4.2, cx, 0.03, cz + 0.6)); // karpet
    g.add(box(std("#D98E6A", 0.95), 5.6, 0.06, 3.4, cx, 0.04, cz + 0.6));
    // sofa
    g.add(box(std("#3E6E8E", 0.9), 4.6, 0.75, 1.25, cx, 0.55, cz - 2.6));
    g.add(box(std("#35607E", 0.9), 4.6, 1.15, 0.4, cx, 1.25, cz - 3.15));
    g.add(box(std("#35607E", 0.9), 0.5, 1.0, 1.3, cx - 2.45, 0.85, cz - 2.6));
    g.add(box(std("#35607E", 0.9), 0.5, 1.0, 1.3, cx + 2.45, 0.85, cz - 2.6));
    for (let i = 0; i < 3; i++) g.add(box(std(["#F2C14E", "#E4572E", "#7FB069"][i], 0.95),
      0.72, 0.72, 0.22, cx - 1.4 + i * 1.4, 1.15, cz - 2.85, (i - 1) * 0.15));
    // meja kopi + foto keluarga + lampu
    g.add(box(woodM, 2.4, 0.1, 1.1, cx, 0.55, cz - 0.9));
    for (const dx of [-1.05, 1.05]) g.add(box(woodM, 0.12, 0.55, 0.9, cx + dx, 0.27, cz - 0.9));
    for (let i = 0; i < 3; i++) {
      g.add(box(woodM, 1.05, 1.3, 0.08, cx - 3.4 + i * 3.4, 3.6, cz - 4.6));
      g.add(box(std(["#A8C6E8", "#F2D8A8", "#B8D8B0"][i], 0.85), 0.88, 1.12, 0.09, cx - 3.4 + i * 3.4, 3.6, cz - 4.58));
      g.add(sph(std("#FFE0BD", 0.8), 0.2, cx - 3.55 + i * 3.4, 3.75, cz - 4.5));
      g.add(sph(std("#FFE0BD", 0.8), 0.16, cx - 3.15 + i * 3.4, 3.62, cz - 4.5));
    }
    for (const dx of [-4.6, 4.6]) {
      g.add(cyl(std("#5E4A2F", 0.5, 0.4), 0.05, 0.07, 1.7, cx + dx, 0.85, cz - 2.4, 10));
      const shade = cone(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.05, 0.55) }),
        0.42, 0.55, cx + dx, 1.95, cz - 2.4, 20);
      g.add(shade); candleFlames.push(shade as unknown as THREE.Mesh);
    }
    g.add(tree(cx + 5.6, cz - 3.4, 0.75, true));
    g.add(flowers(cx - 5.4, cz - 3.2, 10, 0.5));
  }

  // ---------- STORE-EXT fasad + mobil ----------
  {
    const g = extGroup, cz = 25;
    g.add(box(lam("pbAsphalt", () => ({ map: rep(ctex("pbAsph", 256, 256, (gg, r) => {
      gg.fillStyle = "#5A6068"; gg.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 500; i++) { gg.fillStyle = r() > 0.5 ? "#6A7078" : "#4A5058";
        gg.fillRect(r() * 256, r() * 256, 3, 3); }
    }), 12, 12) })), 30, 0.1, 22, 0, -0.05, cz + 3));
    g.add(box(brickM, 17, 6.4, 0.5, 0, 3.2, cz - 5.2));
    g.add(box(std("#F2E4C8", 0.8), 17.4, 0.5, 0.9, 0, 6.55, cz - 5.2));
    const signTex = ctex("pbPharm", 1024, 160, (gg) => {
      gg.fillStyle = "#FFFFFF"; gg.fillRect(0, 0, 1024, 160);
      gg.fillStyle = "#C1272D"; gg.font = "italic 900 104px Georgia"; gg.textAlign = "center";
      gg.fillText("Pharmacy", 512, 116);
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 1.17),
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 }));
    sign.position.set(0, 5.3, cz - 4.92); g.add(sign);
    for (let i = 0; i < 5; i++) {
      g.add(box(std("#A8CCE8", 0.15, 0.3), 2.4, 2.9, 0.12, -6 + i * 3, 2.1, cz - 4.9));
      g.add(box(std("#FFFFFF", 0.5), 2.55, 0.14, 0.16, -6 + i * 3, 3.62, cz - 4.9));
    }
    g.add(box(std("#C1272D", 0.7), 17, 0.35, 1.5, 0, 3.95, cz - 4.35)); // awning
    for (let i = 0; i < 6; i++) g.add(box(std("#FFFFFF", 0.8), 0.18, 0.02, 4.6, -6.5 + i * 2.6, 0.02, cz + 4.5));
    // mobil keluarga (bodi/kabin/kaca/roda/lampu/bemper/spion)
    const car = new THREE.Group();
    const carM = std("#3E6EAE", 0.28, 0.45);
    car.add(box(carM, 3.9, 0.62, 1.72, 0, 0.62, 0));
    car.add(box(carM, 2.1, 0.62, 1.58, -0.15, 1.2, 0));
    car.add(box(std("#BFE0F2", 0.12, 0.3), 1.95, 0.5, 1.62, -0.15, 1.22, 0));
    car.add(box(std("#2A2E35", 0.6), 0.25, 0.28, 1.78, 2.02, 0.42, 0));
    car.add(box(std("#2A2E35", 0.6), 0.25, 0.28, 1.78, -2.02, 0.42, 0));
    for (const [wx, wz] of [[-1.3, 0.88], [1.3, 0.88], [-1.3, -0.88], [1.3, -0.88]] as const) {
      const wheel = cyl(std("#1C1C22", 0.85), 0.36, 0.36, 0.24, wx, 0.36, wz, 24);
      wheel.rotation.x = Math.PI / 2; car.add(wheel);
      const hub = cyl(std("#C9C9C9", 0.3, 0.7), 0.17, 0.17, 0.26, wx, 0.36, wz, 18);
      hub.rotation.x = Math.PI / 2; car.add(hub);
    }
    for (const dz of [-0.58, 0.58]) {
      car.add(sph(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.3, 0.8) }), 0.11, 1.98, 0.72, dz));
      car.add(box(std("#C1272D", 0.4), 0.06, 0.16, 0.3, -1.97, 0.72, dz));
      car.add(box(carM, 0.3, 0.16, 0.08, 0.75, 1.18, dz > 0 ? 0.92 : -0.92));
    }
    car.position.set(4.6, 0, cz + 2.6); car.rotation.y = -0.32; g.add(car);
    const car2 = car.clone(); car2.position.set(-5.4, 0, cz + 3.4); car2.rotation.y = 0.15; g.add(car2);
    g.add(tree(-8.5, cz - 2.5, 1.1, true)); g.add(tree(8.5, cz - 2.5, 1.0, true));
    g.add(grassBlades(0, cz - 3.4, 18, 1.6, 260));
    g.add(flowers(-7.5, cz - 3.6, 16, 1.4)); g.add(flowers(7.5, cz - 3.6, 16, 1.4));
  }

  // ---------- CEMETERY ----------
  {
    const g = cemGroup, cx = 30;
    g.add(box(grassM, 34, 0.1, 30, cx, -0.05, 2));
    g.add(box(lam("pbPath", () => ({ map: rep(ctex("pbPathT", 256, 256, (gg, r) => {
      gg.fillStyle = "#D8C8A8"; gg.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 260; i++) { gg.fillStyle = r() > 0.5 ? "#C8B490" : "#E8D8B8";
        gg.beginPath(); gg.ellipse(r() * 256, r() * 256, 7, 5, r() * 3, 0, 7); gg.fill(); }
    }), 2, 10) })), 2.2, 0.06, 22, cx, 0.02, 3));
    const stoneM = std("#B9BDC4", 0.85), stoneM2 = std("#9AA0A8", 0.9);
    // makam hero + nisan BAUR
    const heroTex = ctex("pbBaur", 512, 640, (gg) => {
      gg.fillStyle = "#C4C9D1"; gg.fillRect(0, 0, 512, 640);
      gg.strokeStyle = "#7A808A"; gg.lineWidth = 8; gg.strokeRect(30, 30, 452, 580);
      gg.fillStyle = "#3E4652"; gg.textAlign = "center";
      gg.font = "900 84px Georgia"; gg.fillText("BAUR", 256, 220);
      gg.font = "700 44px Georgia"; gg.fillText("1918 — 2008", 256, 320);
      gg.font = "italic 700 40px Georgia"; gg.fillText("He designed", 256, 430);
      gg.fillText("the tube.", 256, 490);
    });
    const heroStone = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.65, 0.18),
      [stoneM, stoneM, stoneM, stoneM,
       new THREE.MeshStandardMaterial({ map: heroTex, roughness: 0.85 }), stoneM]);
    heroStone.position.set(cx, 0.95, -1.7); heroStone.castShadow = true; heroStone.receiveShadow = true;
    g.add(heroStone);
    g.add(sph(stoneM, 0.63, cx, 1.78, -1.7, 1, 0.42, 0.16));
    g.add(box(stoneM2, 1.7, 0.22, 0.7, cx, 0.11, -1.7));
    g.add(box(std("#6E9E52", 0.95), 2.5, 0.14, 3.4, cx, 0.07, -0.1)); // petak makam
    // barisan nisan lain
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i < 7; i++) {
        const x = cx - 9 + i * 3 + (row % 2) * 1.2, z = -4.5 - row * 2.6;
        if (Math.abs(x - cx) < 1.8 && row === 0) continue;
        const h = 0.85 + hh(i * 7 + row, 3) * 0.55;
        g.add(box(row % 2 ? stoneM2 : stoneM, 0.78, h, 0.14, x, h / 2 + 0.08, z, (hh(i, row) - 0.5) * 0.12));
        g.add(sph(row % 2 ? stoneM2 : stoneM, 0.39, x, h + 0.08, z, 1, 0.45, 0.2));
        g.add(box(stoneM2, 1.05, 0.14, 0.5, x, 0.07, z));
        if (i % 2 === 0) g.add(flowers(x + 0.55, z + 0.55, 6, 0.4));
      }
    }
    for (const [tx, tz, ts] of [[cx - 8, -3, 1.5], [cx + 8, -3.5, 1.4], [cx - 6, -10, 1.8],
      [cx + 6.5, -10.5, 1.7], [cx - 11, 2, 1.3], [cx + 11, 2.5, 1.35]] as const)
      g.add(tree(tx, tz, ts, true));
    for (let i = 0; i < 10; i++)
      g.add(sph(std("#4E8A42", 0.9), 0.55 + hh(i, 8) * 0.4, cx - 10 + i * 2.2, 0.42, -6.8 - (i % 3), 1, 0.72, 1));
    g.add(grassBlades(cx, 0, 24, 16, 900));
    g.add(flowers(cx - 1.5, 0.9, 18, 0.7)); g.add(flowers(cx + 1.5, 0.9, 18, 0.7));
    // pagar besi rendah
    for (let i = 0; i < 15; i++) {
      g.add(cyl(std("#3E4652", 0.45, 0.6), 0.035, 0.035, 0.95, cx - 10.5 + i * 1.5, 0.48, 6.5, 8));
      g.add(sph(std("#3E4652", 0.45, 0.6), 0.07, cx - 10.5 + i * 1.5, 1.0, 6.5));
    }
    g.add(box(std("#3E4652", 0.45, 0.6), 21.5, 0.07, 0.07, cx, 0.82, 6.5));
  }

  // ---------- Prop hero + varian (diposisi world.ts per segmen) ----------
  const heroCan = makeCan(0.9, "#D92323", "ORIGINAL", true);
  root.add(heroCan);
  const flavorGroup = new THREE.Group();
  const flavors: [string, string][] = [["#2E7D32", "SOUR CREAM"], ["#7A4A21", "BARBECUE"],
    ["#D92323", "ORIGINAL"], ["#F2A007", "CHEESE"], ["#2456A6", "RANCH"]];
  flavors.forEach(([c, w], i) => {
    const can = makeCan(0.72, c, w);
    can.position.set(-1.35 + i * 0.68, 0.92, -0.55);
    flavorGroup.add(can);
  });
  flavorGroup.add(box(woodM, 4.0, 0.1, 1.0, 0, 0.87, -0.55));
  for (const dx of [-1.85, 1.85]) flavorGroup.add(box(woodM, 0.12, 0.87, 0.9, dx, 0.44, -0.55));
  root.add(flavorGroup);

  const chipStack = new THREE.Group();
  for (let i = 0; i < 9; i++) chipStack.add(chip(0, 0.06 + i * 0.075, 0, 1.15, i * 0.35));
  const openCan = makeCan(0.8, "#D92323", "ORIGINAL");
  openCan.position.set(0.85, 0, 0.15); chipStack.add(openCan);
  for (let i = 0; i < 5; i++) chipStack.add(chip(-0.75 + i * 0.32, 0.05, 0.75, 0.95, i));
  root.add(chipStack);

  const bagGroup = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const bag = sph(std(["#F2A007", "#2456A6", "#2E7D32", "#C2185B"][i], 0.45),
      0.42, -1.1 + i * 0.72, 0.34, 0, 1, 1.25, 0.42);
    bag.rotation.z = (i - 1.5) * 0.22; bagGroup.add(bag);
    bagGroup.add(box(std("#FFFFFF", 0.6), 0.5, 0.18, 0.05, -1.1 + i * 0.72, 0.48, 0.2));
    for (let k = 0; k < 4; k++)
      bagGroup.add(chip(-1.3 + i * 0.72 + hh(k, i) * 0.45, 0.04, 0.55 + hh(k, i + 4) * 0.3, 0.62, k * 1.4));
  }
  root.add(bagGroup);

  const urnGroup = new THREE.Group();
  for (const dx of [-0.95, 0.95]) {
    urnGroup.add(cyl(std("#8A94A6", 0.25, 0.75), 0.16, 0.22, 0.5, dx, 0.42, 0, 24));
    urnGroup.add(sph(std("#A8B2C2", 0.22, 0.8), 0.19, dx, 0.72, 0, 1, 0.62, 1));
    urnGroup.add(cyl(std("#6E788A", 0.3, 0.7), 0.24, 0.28, 0.1, dx, 0.12, 0, 24));
    urnGroup.add(sph(std("#F2C14E", 0.3, 0.6), 0.06, dx, 0.86, 0));
  }
  root.add(urnGroup);

  return { storeGroup, labGroup, homeGroup, extGroup, cemGroup, groundGroup,
    heroCan, flavorGroup, chipStack, bagGroup, urnGroup, candleFlames };
};
export const buildPringles = buildChristmas;
