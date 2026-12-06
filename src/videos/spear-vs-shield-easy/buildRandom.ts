// Static scenery for Video 95 — "An Unstoppable Spear vs an Unbreakable Shield".
// TWO zones in ONE world (cameras never leave it, hard cuts only):
// - MARKET (x -12..12, z -10..14): stone street, SELLER's weapon stall at
//   (0,-0.6) facing south (wooden table + red cloth canopy + baskets +
//   spears + shields on display), houses with GREY CURVED TILE ROOFS +
//   white plaster walls along the north (z=-8.5) and sides (x=+-11), pine +
//   weeping willow trees, Taihu rocks, grass tufts, stone lanterns, red paper
//   lanterns on poles, a lock + key table at (3.5,-2.5) (S11), a spear rack
//   at (-5,-6) against the north houses (S12).
//   Refs: 09-12 (Pingyao/Nanxun streets, imbrex-tegula tile roofs, upturned
//   eaves), 18-19 (stall + bamboo baskets), 20-22 (pine/willow, Taihu rock),
//   24 (stone road), 01-04 (mao spears), 05-08 (rattan/tiger shields).
// - HAN FEI'S STUDY (x 14..26, z -8..6): wood floor, low desk at (20,-2)
//   with bamboo scrolls, a warm lantern, a shelf of scrolls on the wall.
//   Refs: bamboo scroll / brush (SCRIPT.md — Han Feizi); study furniture is
//   plain wood + paper, built from the same primitives as the market.
// Anti-flicker: floor/wall planes sit 0.05-0.1 m apart, never coplanar.
// Camera safety: no tall prop within 5 m of any camera path (cameras stay
// south of their subjects, looking north — the north houses sit at z<=-6.75,
// the study walls at x>=14 / z=6).
// HERO OBJECTS (refs 01-08): the mao spear (bronze leaf head 16-25 cm +
// wooden shaft 2-2.5 m + red tassel) and the dun shield (square curved wood
// + leather + lacquer + bronze boss, ~60-90 cm PERKIRAAN — see REFERENCES.md).
// The big hero spear + shield the SELLER holds are Fx cards (cast.ts) so
// they can cross above his head; the 3D rack spears + shields are the same
// shapes built in 3D for the S12 cutaway.
import * as THREE from "three";
import { Batch, V, lam, boxGeo, Kit, Ray } from "./build";
import { rng } from "./paint";

export type SlotSet = {
  fire: THREE.Group; flames: THREE.Mesh[]; embers: THREE.Mesh;
  grassMats: THREE.MeshLambertMaterial[];
};
export type ScientistSet = SlotSet;
export type RandomSet = SlotSet;
const M = (x: number, y: number, z: number, ry = 0) =>
  new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
const T = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);

export const buildSlotMachines = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): SlotSet => {
  const b = new Batch(), r = rng(95);
  void kit; void rays; void r;
  // ---- materials (keys prefixed "sp" — lam() caches globally, must not
  // collide with other videos' keys) ----
  const groundM = lam("spGround", () => ({ color: "#5a4a38" }));
  const stoneM = lam("spStone", () => ({ color: "#8a8578" }));
  const stoneDarkM = lam("spStoneDark", () => ({ color: "#6a6558" }));
  const stoneLightM = lam("spStoneLight", () => ({ color: "#a8a294" }));
  const grassM = lam("spGrass", () => ({ color: "#3a7a2e" }));
  const grassM2 = lam("spGrass2", () => ({ color: "#4a8a3a" }));
  const grassM3 = lam("spGrass3", () => ({ color: "#2e6b2e" }));
  const plasterM = lam("spPlaster", () => ({ color: "#efe6d0" }));
  const plaster2M = lam("spPlaster2", () => ({ color: "#e0d2b4" }));
  const tileM = lam("spTile", () => ({ color: "#5a5a62" }));
  const tileDarkM = lam("spTileDark", () => ({ color: "#3a3a42" }));
  const woodM = lam("spWood", () => ({ color: "#6a4a2a" }));
  const woodDarkM = lam("spWoodDark", () => ({ color: "#4a3220" }));
  const woodLightM = lam("spWoodLight", () => ({ color: "#8a6a42" }));
  const bambooM = lam("spBamboo", () => ({ color: "#c8b060" }));
  const clothRedM = lam("spClothRed", () => ({ color: "#a03028" }));
  const clothBlueM = lam("spClothBlue", () => ({ color: "#2a4a6a" }));
  const clothCreamM = lam("spClothCream", () => ({ color: "#e8dcc0" }));
  const lacquerM = lam("spLacquer", () => ({ color: "#7a2a1a" }));
  const lacquerGoldM = lam("spLacquerGold", () => ({ color: "#c8a24a" }));
  const bronzeM = lam("spBronze", () => ({ color: "#8a6a2a" }));
  const bronzeBrightM = lam("spBronzeBright", () => ({ color: "#c8a24a", emissive: "#6a4a10", emissiveIntensity: 0.5 }));
  const ironM = lam("spIron", () => ({ color: "#3a3a42" }));
  const ironDarkM = lam("spIronDark", () => ({ color: "#24242c" }));
  const leatherM = lam("spLeather", () => ({ color: "#5a3a1a" }));
  const paperM = lam("spPaper", () => ({ color: "#fdf8ec" }));
  const redM = lam("spRed", () => ({ color: "#d21f26" }));
  const tasselM = lam("spTassel", () => ({ color: "#c02020" }));
  const lanternRedM = lam("spLanternRed", () => ({ color: "#d21f26", emissive: "#ff5a2a", emissiveIntensity: 0.8 }));
  const lanternGoldM = lam("spLanternGold", () => ({ color: "#ffd98a", emissive: "#ffcf7a", emissiveIntensity: 1.2 }));
  const trunkM = lam("spTrunk", () => ({ color: "#4a3220" }));
  const pineM = lam("spPine", () => ({ color: "#2e5a2e" }));
  const pineM2 = lam("spPine2", () => ({ color: "#3a6a32" }));
  const willowM = lam("spWillow", () => ({ color: "#6a9a3a" }));
  const rockM = lam("spRock", () => ({ color: "#8a8a82" }));
  const rockDarkM = lam("spRockDark", () => ({ color: "#6a6a62" }));
  const basketM = lam("spBasket", () => ({ color: "#b89a5a" }));
  const basketDarkM = lam("spBasketDark", () => ({ color: "#8a6a3a" }));
  const coinGoldM = lam("spCoinGold", () => ({ color: "#e8c45a" }));
  const studyFloorM = lam("spStudyFloor", () => ({ color: "#7a5a38" }));
  const studyWallM = lam("spStudyWall", () => ({ color: "#c8b890" }));

  // ---- ground: dirt base under everything, stone street on top ----
  b.add(boxGeo(V(-30, -0.1, -30), V(30, -0.02, 40)), groundM);
  // stone street (x -12..12, z -10..14) + cobble strips (slightly raised, never coplanar)
  b.add(boxGeo(V(-12, -0.02, -10), V(12, 0.02, 14), 4), stoneM);
  b.add(boxGeo(V(-12, 0.02, -10), V(12, 0.04, 14), 4), stoneLightM);
  for (let i = 0; i < 8; i++) {
    b.add(boxGeo(V(-12, 0.04, -9 + i * 3), V(12, 0.05, -8.8 + i * 3)), stoneDarkM);
  }
  for (let i = 0; i < 6; i++) {
    b.add(boxGeo(V(-11 + i * 4.4, 0.04, -10), V(-10.8 + i * 4.4, 0.05, 14)), stoneDarkM);
  }
  // grass strips along the street edges (HARUS BANYAK grass, no bald patches)
  for (let i = 0; i < 10; i++) {
    const gx = -11.5 + (i % 2 ? 11.5 : -11.5) * 0 + (i % 2 ? 0 : 0);
    void gx;
  }
  const tuft = (x: number, z: number, s: number) => {
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + r() * 0.6, rr = 0.09 * s * (0.5 + r() * 0.5);
      b.add(new THREE.ConeGeometry(0.05 * s, 0.42 * s, 5),
        k % 3 === 0 ? grassM : k % 3 === 1 ? grassM2 : grassM3,
        M(x + Math.cos(a) * rr, 0.21 * s, z + Math.sin(a) * rr));
    }
  };
  for (let i = 0; i < 24; i++) {
    const side = i % 2 ? 1 : -1;
    tuft(side * (9.5 + r() * 1.5), -9 + i * 1.05, 0.9 + r() * 0.5);
  }
  for (let i = 0; i < 10; i++) tuft(-8 + r() * 16, 12.5 + r() * 1, 1 + r() * 0.4);
  for (let i = 0; i < 8; i++) tuft(-11 + r() * 22, -9.5 + r() * 0.8, 0.9 + r() * 0.4);
  // FIX (stills v1): S12a foreground (street south of the stall) was bare
  // pale stone — tufts + pebbles along the street's south edge.
  for (let i = 0; i < 7; i++) tuft(-6 + i * 1.8 + r() * 0.5, 3.5 + r() * 2.5, 0.8 + r() * 0.4);
  for (let i = 0; i < 5; i++) {
    const px = -5 + i * 2.4 + r() * 0.6, pz = 4 + r() * 2;
    b.add(new THREE.SphereGeometry(0.12 + r() * 0.08, 8, 6), stoneM, M(px, 0.06, pz));
  }

  // ---- Chinese house builder (white plaster walls + GREY curved tile roof
  // with upturned eaves, ref 09-12: imbrex-tegula tiles, ridge raised at the
  // ends). Local coords: front = +z, centre at floor. ----
  const chineseHouse = (cx: number, cz: number, ry: number, w: number, d: number, h: number) => {
    const place = (geo: THREE.BufferGeometry, mat: THREE.Material, lx: number, ly: number, lz: number, rry = 0) => {
      const m = new THREE.Matrix4().makeRotationY(ry).setPosition(cx, 0, cz);
      const lm = new THREE.Matrix4().makeRotationY(rry).setPosition(lx, ly, lz);
      m.multiply(lm);
      b.add(geo, mat, m);
    };
    const hw = w / 2, hd = d / 2, rh = d * 0.38;
    // plinth + walls (white plaster) + timber frame posts at the corners
    place(boxGeo(V(-hw - 0.07, -0.05, -hd - 0.07), V(hw + 0.07, 0.45, hd + 0.07), 2), stoneDarkM, 0, 0, 0);
    place(boxGeo(V(-hw, 0.4, -hd), V(hw, h, hd)), plasterM, 0, 0, 0);
    for (const [px, pz] of [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd]] as const) {
      place(boxGeo(V(px - 0.09, 0.4, pz - 0.09), V(px + 0.09, h, pz + 0.09)), woodDarkM, 0, 0, 0);
    }
    // door (dark wood, centre front) + step
    place(boxGeo(V(-0.55, 0.4, hd), V(0.55, 2.2, hd + 0.1)), woodDarkM, 0, 0, 0);
    place(boxGeo(V(-0.35, 0.4, hd + 0.02), V(0.35, 2.0, hd + 0.14)), woodM, 0, 0, 0);
    place(boxGeo(V(-0.8, 0.02, hd + 0.05), V(0.8, 0.22, hd + 0.6)), stoneM, 0, 0, 0);
    // windows (dark lattice) — 2 per floor front
    for (const wx of [-hw * 0.55, hw * 0.55]) {
      place(boxGeo(V(wx - 0.5, 1.3, hd), V(wx + 0.5, 2.3, hd + 0.08)), woodDarkM, 0, 0, 0);
      place(boxGeo(V(wx - 0.38, 1.42, hd + 0.02), V(wx + 0.38, 2.18, hd + 0.1)), ironDarkM, 0, 0, 0);
      place(boxGeo(V(wx - 0.04, 1.42, hd + 0.04), V(wx + 0.04, 2.18, hd + 0.12)), woodLightM, 0, 0, 0);
      place(boxGeo(V(wx - 0.38, 1.74, hd + 0.04), V(wx + 0.38, 1.82, hd + 0.12)), woodLightM, 0, 0, 0);
    }
    // roof: two sloped grey tile slabs + ridge beam + upturned eave corners
    const slope = (s: number) => {
      const m2 = new THREE.Matrix4().makeRotationY(ry).setPosition(cx, 0, cz);
      const lm = new THREE.Matrix4().compose(
        new THREE.Vector3(0, h + rh / 2 - 0.1, s * hd * 0.5),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(s * -0.62, 0, 0)),
        new THREE.Vector3(1, 1, 1));
      m2.multiply(lm);
      b.add(boxGeo(V(-hw - 0.5, -0.06, -hd * 0.62), V(hw + 0.5, 0.06, hd * 0.62)), tileM, m2);
      // tile rows (thin ridges across the slab)
      for (let i = 0; i < 5; i++) {
        const m3 = new THREE.Matrix4().makeRotationY(ry).setPosition(cx, 0, cz);
        const lm3 = new THREE.Matrix4().compose(
          new THREE.Vector3(0, h + rh / 2 - 0.1 + (i - 2) * 0.06, s * (hd * 0.5 + (i - 2) * 0.28)),
          new THREE.Quaternion().setFromEuler(new THREE.Euler(s * -0.62, 0, 0)),
          new THREE.Vector3(1, 1, 1));
        m3.multiply(lm3);
        b.add(boxGeo(V(-hw - 0.5, -0.02, -0.05), V(hw + 0.5, 0.05, 0.05)), tileDarkM, m3);
      }
    };
    slope(1); slope(-1);
    // ridge beam (raised, with upturned ends)
    place(boxGeo(V(-hw - 0.5, h + rh - 0.12, -0.18), V(hw + 0.5, h + rh + 0.12, 0.18)), tileDarkM, 0, 0, 0);
    for (const ex of [-hw - 0.55, hw + 0.55]) {
      place(boxGeo(V(ex - 0.08, h + rh + 0.05, -0.25), V(ex + 0.08, h + rh + 0.45, 0.25)), tileDarkM, 0, 0, 0);
    }
    // upturned eave corners (the signature curve — small angled boxes)
    for (const [ex, ez] of [[-hw - 0.45, hd + 0.45], [hw + 0.45, hd + 0.45], [-hw - 0.45, -hd - 0.45], [hw + 0.45, -hd - 0.45]] as const) {
      const m2 = new THREE.Matrix4().makeRotationY(ry).setPosition(cx, 0, cz);
      const lm = new THREE.Matrix4().compose(
        new THREE.Vector3(ex, h - 0.1, ez),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(ez > 0 ? -0.5 : 0.5, 0, ex > 0 ? 0.5 : -0.5)),
        new THREE.Vector3(1, 1, 1));
      m2.multiply(lm);
      b.add(boxGeo(V(-0.28, -0.04, -0.28), V(0.28, 0.04, 0.28)), tileDarkM, m2);
    }
  };
  // north row (behind the stall, facing south)
  chineseHouse(-9, -9.5, 0, 4.5, 3.5, 3.0);
  chineseHouse(-4.5, -9.5, 0, 4, 3.5, 3.2);
  chineseHouse(4.5, -9.5, 0, 4, 3.5, 3.0);
  chineseHouse(9, -9.5, 0, 4.5, 3.5, 3.4);
  // side rows (facing inward)
  chineseHouse(-11.5, -3, Math.PI / 2, 4, 3.5, 3.0);
  chineseHouse(-11.5, 4, Math.PI / 2, 4, 3.5, 3.2);
  chineseHouse(11.5, -3, -Math.PI / 2, 4, 3.5, 3.0);
  chineseHouse(11.5, 4, -Math.PI / 2, 4, 3.5, 3.2);

  // ---- trees: pine (ref 20, 22) + weeping willow (ref 20) ----
  const pine = (x: number, z: number, s: number) => {
    b.add(new THREE.CylinderGeometry(0.14 * s, 0.2 * s, 1.6 * s, 8), trunkM, M(x, 0.8 * s, z));
    b.add(new THREE.ConeGeometry(1.1 * s, 1.6 * s, 10), pineM, M(x, 2.2 * s, z));
    b.add(new THREE.ConeGeometry(0.85 * s, 1.4 * s, 10), pineM2, M(x + 0.1 * s, 3.1 * s, z));
    b.add(new THREE.ConeGeometry(0.6 * s, 1.2 * s, 10), pineM, M(x - 0.08 * s, 3.9 * s, z));
    // a flat-topped branch (Chinese pine reads flat-topped, ref 22)
    b.add(new THREE.CylinderGeometry(0.05 * s, 0.05 * s, 0.9 * s, 6), trunkM,
      new THREE.Matrix4().makeRotationZ(Math.PI / 2 - 0.3).setPosition(x + 0.5 * s, 2.6 * s, z));
    b.add(new THREE.SphereGeometry(0.55 * s, 8, 6), pineM2, M(x + 0.95 * s, 2.85 * s, z));
  };
  pine(-8.5, 7, 1.2); pine(8.5, 8, 1.1); pine(-10.5, -5, 1.0); pine(10.5, -5.5, 1.15);
  pine(-6, 11, 0.9); pine(6.5, 11.5, 1.0);
  const willow = (x: number, z: number, s: number) => {
    b.add(new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 1.8 * s, 8), trunkM, M(x, 0.9 * s, z));
    b.add(new THREE.SphereGeometry(1.1 * s, 10, 8), willowM, M(x, 2.6 * s, z));
    b.add(new THREE.SphereGeometry(0.8 * s, 10, 8), willowM, M(x + 0.5 * s, 2.2 * s, z + 0.3 * s));
    // drooping strands (thin cylinders hanging like a curtain, ref 20)
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2, px = x + Math.cos(a) * 0.95 * s, pz = z + Math.sin(a) * 0.95 * s;
      b.add(new THREE.CylinderGeometry(0.03 * s, 0.015 * s, 1.1 * s, 5), willowM, M(px, 1.9 * s, pz));
    }
  };
  willow(-7.5, 10.5, 1.1); willow(7.5, -8.5, 1.0);
  // Taihu rocks (ref 21: grey, pitted, taller than wide, standing upright)
  const taihu = (x: number, z: number, s: number) => {
    b.add(boxGeo(V(-0.35 * s, 0, -0.3 * s), V(0.35 * s, 1.5 * s, 0.3 * s)), rockM, M(x, 0, z, 0.3));
    b.add(new THREE.SphereGeometry(0.3 * s, 8, 6), rockDarkM, M(x + 0.2 * s, 1.5 * s, z));
    b.add(new THREE.SphereGeometry(0.22 * s, 8, 6), rockM, M(x - 0.25 * s, 0.9 * s, z + 0.15 * s));
    b.add(new THREE.SphereGeometry(0.18 * s, 8, 6), rockDarkM, M(x + 0.1 * s, 0.5 * s, z - 0.2 * s));
  };
  taihu(6.5, 9, 1.0); taihu(-6.5, 10, 0.85); taihu(10, 6, 0.7);

  // ---- stone lanterns (along the street) + red paper lanterns on poles ----
  const stoneLantern = (x: number, z: number) => {
    b.add(boxGeo(V(x - 0.22, 0, z - 0.22), V(x + 0.22, 0.25, z + 0.22)), rockDarkM);
    b.add(boxGeo(V(x - 0.1, 0.25, z - 0.1), V(x + 0.1, 1.0, z + 0.1)), rockM);
    b.add(boxGeo(V(x - 0.2, 1.0, z - 0.2), V(x + 0.2, 1.35, z + 0.2)), lanternGoldM);
    b.add(boxGeo(V(x - 0.28, 1.35, z - 0.28), V(x + 0.28, 1.45, z + 0.28)), rockDarkM);
    b.add(new THREE.ConeGeometry(0.3, 0.3, 4), rockM, M(x, 1.6, z, Math.PI / 4));
  };
  stoneLantern(-3.2, 3.2); stoneLantern(3.2, 3.2);
  const paperLantern = (x: number, z: number) => {
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 2.6, 6), woodDarkM, M(x, 1.3, z));
    b.add(new THREE.SphereGeometry(0.28, 12, 10), lanternRedM, M(x, 2.5, z));
    b.add(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 8), lanternGoldM, M(x, 2.8, z));
    b.add(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 8), lanternGoldM, M(x, 2.2, z));
    b.add(boxGeo(V(x - 0.02, 1.7, z - 0.02), V(x + 0.02, 2.2, z + 0.02)), tasselM);
  };
  paperLantern(-5, -2); paperLantern(5, -2); paperLantern(-5, 6); paperLantern(5, 6);

  // ================= SELLER'S WEAPON STALL (0,-0.6) =================
  // wooden table + cloth canopy on 4 poles + baskets + goods (refs 18-19)
  b.add(boxGeo(V(-0.9, 0.72, -1.0), V(0.9, 0.8, -0.2)), woodM); // table top
  for (const [lx, lz] of [[-0.8, -0.9], [0.8, -0.9], [-0.8, -0.3], [0.8, -0.3]] as const) {
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 6), woodDarkM, M(lx, 0.36, lz));
  }
  // canopy poles + red cloth roof (sloped, upturned corners)
  for (const [px, pz] of [[-1.0, -1.15], [1.0, -1.15], [-1.0, -0.05], [1.0, -0.05]] as const) {
    b.add(new THREE.CylinderGeometry(0.035, 0.035, 2.0, 6), bambooM, M(px, 1.0, pz));
  }
  {
    const m2 = new THREE.Matrix4().compose(
      new THREE.Vector3(0, 2.05, -0.6),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.12, 0, 0)),
      new THREE.Vector3(1, 1, 1));
    b.add(boxGeo(V(-1.25, -0.04, -0.75), V(1.25, 0.04, 0.75)), clothRedM, m2);
    b.add(boxGeo(V(-1.25, 1.98, -1.32), V(1.25, 2.02, -1.28)), clothBlueM); // valance strip
  }
  // baskets on + around the table (bamboo, anyaman rapat — ref 19)
  const basket = (x: number, y: number, z: number, s: number) => {
    b.add(new THREE.CylinderGeometry(0.22 * s, 0.17 * s, 0.28 * s, 12), basketM, M(x, y + 0.14 * s, z));
    b.add(new THREE.CylinderGeometry(0.23 * s, 0.23 * s, 0.04 * s, 12), basketDarkM, M(x, y + 0.3 * s, z));
    b.add(new THREE.SphereGeometry(0.12 * s, 8, 6), coinGoldM, M(x - 0.05 * s, y + 0.32 * s, z));
    b.add(new THREE.SphereGeometry(0.12 * s, 8, 6), coinGoldM, M(x + 0.07 * s, y + 0.32 * s, z + 0.04 * s));
  };
  basket(-0.6, 0.8, -0.7, 1); basket(0.65, 0.8, -0.75, 0.9);
  basket(-1.3, 0, -0.2, 1.1); basket(1.35, 0, -0.3, 1.0); basket(1.2, 0, 0.6, 0.9);
  // coins on the table (the seller's takings)
  for (let i = 0; i < 6; i++) {
    b.add(new THREE.CylinderGeometry(0.06, 0.06, 0.015, 10), coinGoldM,
      new THREE.Matrix4().setPosition(0.1 + i * 0.09, 0.81, -0.45 + (i % 2) * 0.12));
  }
  // a small crate + folded cloth on the table (S9 packing props stay on the stall)
  b.add(boxGeo(V(-0.85, 0.8, -0.95), V(-0.45, 1.05, -0.6)), woodLightM);
  b.add(boxGeo(V(0.0, 0.8, -0.95), V(0.5, 0.88, -0.55)), clothBlueM);

  // ---- 3D spears + shields on the stall (the hero pair are Fx cards) ----
  const spear3d = (x: number, z: number, lean: number, ry: number) => {
    // wooden shaft 2.2 m + bronze leaf head + red tassel (refs 01-04)
    const m2 = new THREE.Matrix4().compose(
      new THREE.Vector3(x, 0, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(lean, ry, 0)),
      new THREE.Vector3(1, 1, 1));
    b.add(new THREE.CylinderGeometry(0.025, 0.03, 2.2, 8), woodLightM,
      m2.clone().multiply(new THREE.Matrix4().makeTranslation(0, 1.1, 0)));
    b.add(new THREE.ConeGeometry(0.05, 0.32, 8), bronzeBrightM,
      m2.clone().multiply(new THREE.Matrix4().makeTranslation(0, 2.35, 0)));
    b.add(new THREE.ConeGeometry(0.09, 0.22, 8), tasselM,
      m2.clone().multiply(new THREE.Matrix4().makeTranslation(0, 2.12, 0)));
  };
  spear3d(-1.3, -1.15, 0.22, 0.3);
  spear3d(1.3, -1.15, -0.2, -0.3);
  const shield3d = (x: number, y: number, z: number, ry: number) => {
    // square curved dun shield: wood + leather + lacquer + bronze boss
    const m2 = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
    b.add(boxGeo(V(-0.32, -0.4, -0.03), V(0.32, 0.4, 0.03)), lacquerM, m2);
    b.add(boxGeo(V(-0.34, -0.42, -0.035), V(0.34, -0.36, 0.035)), lacquerGoldM, m2);
    b.add(boxGeo(V(-0.34, 0.36, -0.035), V(0.34, 0.42, 0.035)), lacquerGoldM, m2);
    b.add(new THREE.SphereGeometry(0.09, 10, 8), bronzeM, m2.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.05)));
  };
  shield3d(-0.75, 0.95, -0.95, 0.15);
  shield3d(0.75, 0.95, -0.95, -0.15);

  // ---- spear rack (S12) at (-5,-6): posts + crossbar + 5 spears + 2 shields ----
  b.add(new THREE.CylinderGeometry(0.05, 0.05, 1.8, 8), woodDarkM, M(-6.2, 0.9, -6));
  b.add(new THREE.CylinderGeometry(0.05, 0.05, 1.8, 8), woodDarkM, M(-3.8, 0.9, -6));
  b.add(new THREE.CylinderGeometry(0.04, 0.04, 2.4, 8), woodM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(-5, 1.7, -6));
  for (let i = 0; i < 5; i++) spear3d(-5.9 + i * 0.45, -6.1, 0.18, 0);
  shield3d(-6.3, 0.75, -5.9, 0.4);
  shield3d(-3.7, 0.75, -5.9, -0.4);

  // ---- lock + key table (S11) at (3.5,-2.5): plain wooden table ----
  b.add(boxGeo(V(2.9, 0.72, -3.0), V(4.1, 0.8, -2.0)), woodM);
  for (const [lx, lz] of [[3.0, -2.9], [4.0, -2.9], [3.0, -2.1], [4.0, -2.1]] as const) {
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 6), woodDarkM, M(lx, 0.36, lz));
  }

  // ---- neighbouring stalls (HARUS BANYAK: the market is crowded, not one stall) ----
  const neighbourStall = (x: number, z: number, ry: number, cloth: THREE.Material) => {
    const m2 = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z);
    const place = (geo: THREE.BufferGeometry, mat: THREE.Material, lx: number, ly: number, lz: number) => {
      const lm = new THREE.Matrix4().makeTranslation(lx, ly, lz);
      b.add(geo, mat, m2.clone().multiply(lm));
    };
    place(boxGeo(V(-0.8, 0.7, -0.4), V(0.8, 0.78, 0.4)), woodM, 0, 0, 0);
    for (const [lx, lz] of [[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]] as const) {
      place(new THREE.CylinderGeometry(0.035, 0.035, 0.7, 6), woodDarkM, lx, 0.35, lz);
    }
    place(boxGeo(V(-1.0, 1.9, -0.6), V(1.0, 1.96, 0.6)), cloth, 0, 0, 0);
    for (const [px, pz] of [[-0.9, -0.5], [0.9, -0.5], [-0.9, 0.5], [0.9, 0.5]] as const) {
      place(new THREE.CylinderGeometry(0.03, 0.03, 1.9, 6), bambooM, px, 0.95, pz);
    }
    place(new THREE.CylinderGeometry(0.2, 0.16, 0.26, 10), basketM, -0.4, 0.91, 0);
    place(new THREE.CylinderGeometry(0.2, 0.16, 0.26, 10), basketM, 0.4, 0.91, 0);
    place(new THREE.SphereGeometry(0.14, 8, 6), grassM2, -0.4, 1.06, 0);
    place(new THREE.SphereGeometry(0.14, 8, 6), redM, 0.4, 1.06, 0);
  };
  neighbourStall(-4.5, 5.5, 0.4, clothBlueM);
  neighbourStall(4.5, 5.5, -0.4, clothCreamM);
  neighbourStall(-7, -1.5, Math.PI / 2, clothCreamM);
  neighbourStall(7, -1.5, -Math.PI / 2, clothBlueM);

  // ================= HAN FEI'S STUDY (x 14..26, z -8..6) =================
  b.add(boxGeo(V(14, -0.02, -8), V(26, 0.02, 6), 4), studyFloorM);
  b.add(boxGeo(V(14, 0.02, -8), V(26, 0.04, 6), 4), woodLightM);
  // study walls (north z=-8, east x=26, west x=14, south z=6; h 4)
  b.add(boxGeo(V(14, 0, -8.3), V(26, 4, -8.0)), studyWallM);
  b.add(boxGeo(V(25.7, 0, -8), V(26.0, 4, 6)), studyWallM);
  b.add(boxGeo(V(14.0, 0, -8), V(14.3, 4, 6)), studyWallM);
  b.add(boxGeo(V(14, 0, 5.7), V(26, 4, 6.0)), studyWallM);
  // window on the north wall (warm evening light)
  b.add(boxGeo(V(15.2, 1.6, -8.02), V(17.2, 3.4, -7.95)), lanternGoldM);
  b.add(boxGeo(V(15.1, 1.5, -8.05), V(17.3, 1.65, -7.92)), woodDarkM);
  b.add(boxGeo(V(15.1, 3.3, -8.05), V(17.3, 3.45, -7.92)), woodDarkM);
  b.add(boxGeo(V(16.15, 1.5, -8.05), V(16.25, 3.45, -7.92)), woodDarkM);
  // low desk at (20,-2) + low stool behind it (Han Fei sits here, BACK to camera)
  b.add(boxGeo(V(19.2, 0.38, -2.5), V(20.8, 0.46, -1.5)), woodM);
  for (const [lx, lz] of [[19.3, -2.4], [20.7, -2.4], [19.3, -1.6], [20.7, -1.6]] as const) {
    b.add(new THREE.CylinderGeometry(0.035, 0.035, 0.38, 6), woodDarkM, M(lx, 0.19, lz));
  }
  // bamboo scroll unrolled on the desk (the Han Feizi) + rolled scrolls
  b.add(boxGeo(V(19.5, 0.46, -2.3), V(20.5, 0.5, -1.7)), paperM);
  b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.7, 8), bambooM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(20, 0.5, -2.32));
  b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.7, 8), bambooM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(20, 0.5, -1.68));
  b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8), bambooM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(20.3, 0.52, -1.85));
  // brush pot + ink stone on the desk
  b.add(new THREE.CylinderGeometry(0.07, 0.06, 0.14, 10), woodDarkM, M(19.45, 0.53, -1.8));
  b.add(boxGeo(V(20.55, 0.46, -2.2), V(20.75, 0.5, -2.0)), ironDarkM);
  // low stool (Han Fei's seat — visible + contact, back to camera; seat top
  // 0.50 matches the bodyBack "sit" geometry, same as the slot stool)
  b.add(boxGeo(V(19.7, 0.44, -1.15), V(20.3, 0.5, -0.75)), woodM);
  for (const [lx, lz] of [[19.75, -1.1], [20.25, -1.1], [19.75, -0.8], [20.25, -0.8]] as const) {
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 6), woodDarkM, M(lx, 0.22, lz));
  }
  // FIX (stills v1): the old shelf sat far east (x 21.5-24.5) and read as
  // nothing at 10 m — the study wall was a bare yellow void. Now two shelf
  // boards sit on the north wall directly BEHIND the desk, with a hanging
  // scroll, so the S10 frame has a detailed background.
  // shelf of scrolls on the north wall + warm lantern on a side table
  b.add(boxGeo(V(18.5, 1.7, -7.9), V(21.5, 1.76, -7.7)), woodDarkM);
  b.add(boxGeo(V(18.5, 2.6, -7.9), V(21.5, 2.66, -7.7)), woodDarkM);
  for (let i = 0; i < 5; i++) {
    b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 8), i % 2 ? bambooM : paperM,
      new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(18.9 + i * 0.5, 1.86, -7.8));
  }
  for (let i = 0; i < 4; i++) {
    b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 8), i % 2 ? paperM : bambooM,
      new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(19.1 + i * 0.55, 2.76, -7.8));
  }
  // hanging scroll on the north wall (west of the shelf)
  b.add(boxGeo(V(17.3, 1.9, -7.92), V(18.1, 3.3, -7.82)), paperM);
  b.add(boxGeo(V(17.25, 3.3, -7.94), V(18.15, 3.42, -7.8)), woodDarkM);
  b.add(boxGeo(V(17.55, 2.5, -7.94), V(17.85, 2.9, -7.8)), ironDarkM);
  // FIX (stills v2): the north wall was half-empty yellow — two more hanging
  // scrolls east of the shelf break the bare expanse in the S10 frame.
  for (const hx of [22.8, 24.2]) {
    b.add(boxGeo(V(hx - 0.4, 1.9, -7.92), V(hx + 0.4, 3.3, -7.82)), paperM);
    b.add(boxGeo(V(hx - 0.45, 3.3, -7.94), V(hx + 0.45, 3.42, -7.8)), woodDarkM);
    b.add(boxGeo(V(hx - 0.15, 2.5, -7.94), V(hx + 0.15, 2.9, -7.8)), ironDarkM);
  }
  b.add(boxGeo(V(22.5, 0.7, -3.5), V(23.3, 0.76, -2.7)), woodM);
  b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6), woodDarkM, M(22.9, 0.35, -3.1));
  b.add(new THREE.SphereGeometry(0.16, 10, 8), lanternGoldM, M(22.9, 0.95, -3.1));

  // ---- lantern glow above the stall (world.ts "fire" interface: this
  // video's warm light is the stall lantern, not a campfire). Positioned
  // at the stall (0, 2.0, -0.6); world.ts moves the point light here and
  // scales intensity by neonAt(f). ----
  // FIX (stills v1): the old "fire" group (3 small glow spheres + a flat
  // orange embers disc floating at y 2.0) read as a UFO hovering over the
  // stall. Now it is ONE hanging red paper lantern under the canopy, with a
  // small gold cap — world.ts still pulses it gently via neonAt(f).
  const fire = new THREE.Group();
  fire.visible = false;
  root.add(fire);
  const flameGeo = new THREE.SphereGeometry(0.18, 12, 10);
  const flameMat = new THREE.MeshBasicMaterial({ color: "#ff5a2a" });
  const flames: THREE.Mesh[] = [];
  const flm = new THREE.Mesh(flameGeo, flameMat);
  flm.position.set(0, 1.82, -0.6);
  flm.layers.set(0);
  fire.add(flm);
  flames.push(flm);
  const embers = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 10),
    new THREE.MeshBasicMaterial({ color: "#c8a24a" }));
  embers.position.set(0, 2.02, -0.6);
  embers.layers.set(0);
  fire.add(embers);

  b.build(root);
  return { fire, flames, embers, grassMats: [grassM, grassM2, grassM3] };
};
export const buildScientist = buildSlotMachines;
export const buildRandomNumbers = buildSlotMachines;
