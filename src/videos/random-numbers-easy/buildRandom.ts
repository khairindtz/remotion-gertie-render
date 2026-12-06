// Static scenery for Video 90 — "Why Humans Can't Pick Random Numbers".
// THREE zones in ONE world (cameras never leave it, hard cuts only):
// - OFFICE 1990s (x -14..14, z -8..10): wooden floor, desk + chair + typewriter
//   + corded phone + mushroom lamp + paper stacks, filing cabinets, back wall
//   with a window onto the Arizona desert + saguaro, money bags flanking NELSON.
//   Refs: office-1990s.png (desk + typewriter + phone + lamp), arizona-saguaro.webp
//   (desert + saguaro), filing-cabinet.jpg, money-bag.jpg, check-signing.png.
// - STAGE (x -10..10, z -26..-12): raised platform + bright clean BLUE backdrop
//   wall, Benford bar chart (9 3D bars, heights = Benford %, ref benford-chart.png),
//   number line + long/short arrows. The S7 REAL/FAKE charts are Fx cards.
// - STREET (x -16..16, z 12..36): asphalt road + sidewalks, 4 buildings + 4
//   street trees + lamps, crowd standing room z 22..29.2. Ref crowd-street.jpg
//   (density + daytime crowd; the red London bus in the photo is NOT built).
// Anti-flicker: floor/wall planes sit 0.05-0.1 m apart, never coplanar.
// Camera safety: no tall prop within 5 m of any camera path (cameras stay
// south of their subjects, looking north — the office back wall is at z=-8,
// the stage backdrop at z=-26, street buildings at |x|>=11).
import * as THREE from "three";
import { Batch, V, lam, boxGeo, Kit, Ray } from "./build";
import { rng, planks } from "./paint";
import { BENFORD } from "./story";

export type RandomSet = {
  fire: THREE.Group; flames: THREE.Mesh[]; embers: THREE.Mesh;
  grassMats: THREE.MeshLambertMaterial[];
};
const M = (x: number, y: number, z: number, ry = 0) =>
  new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
const T = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);

export const buildRandomNumbers = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): RandomSet => {
  const b = new Batch(), r = rng(90);
  void kit; void rays;
  // ---- materials (keys prefixed "rn" — lam() caches globally, must not
  // collide with the beach template's keys) ----
  const floorM = lam("rnFloor", () => ({ map: planks(), color: "#b98a5a" }));
  const wallM = lam("rnWall", () => ({ color: "#e8dcc0" }));
  const wallPanelM = lam("rnWallPanel", () => ({ color: "#a8855a" }));
  const deskM = lam("rnDesk", () => ({ color: "#6a4a2a" }));
  const deskDarkM = lam("rnDeskDark", () => ({ color: "#4a3220" }));
  const chairM = lam("rnChair", () => ({ color: "#7a4a2a" }));
  const chairDarkM = lam("rnChairDark", () => ({ color: "#3a2a1a" }));
  const typeM = lam("rnTypewriter", () => ({ color: "#3a7a7a" }));
  const typeCreamM = lam("rnTypeCream", () => ({ color: "#e8e0c8" }));
  const phoneM = lam("rnPhone", () => ({ color: "#f0ead8" }));
  const lampM = lam("rnLamp", () => ({ color: "#e8703a" }));
  const paperM = lam("rnPaper", () => ({ color: "#fdf8ec" }));
  const cabinetM = lam("rnCabinet", () => ({ color: "#7a8a7a" }));
  const redM = lam("rnRed", () => ({ color: "#d21f26" }));
  const goldM = lam("rnGold", () => ({ color: "#e8c45a" }));
  const bagM = lam("rnBag", () => ({ color: "#b89a6a" }));
  const bagDarkM = lam("rnBagDark", () => ({ color: "#8a6a3a" }));
  const skyM = lam("rnSky", () => ({ color: "#7fb2e0" }));
  const sandM = lam("rnSand", () => ({ color: "#e8c88a" }));
  const mesaM = lam("rnMesa", () => ({ color: "#b8704a" }));
  const saguaroM = lam("rnSaguaro", () => ({ color: "#3a7a3a" }));
  const plantM = lam("rnPlant", () => ({ color: "#2e6b2e" }));
  const potM = lam("rnPot", () => ({ color: "#a8542a" }));
  const stageFloorM = lam("rnStageFloor", () => ({ color: "#8a9ab0" }));
  const backdropM = lam("rnBackdrop", () => ({ color: "#2f6fd0" }));
  const curtainM = lam("rnCurtain", () => ({ color: "#2a63b8" })); // v2: was #1a3a6a dark navy — read as a black monolith at the stage edge in S6; now a clear mid-blue, close to the backdrop
  const lineM = lam("rnLine", () => ({ color: "#f4f8ff" }));
  const arrowGreenM = lam("rnArrowGreen", () => ({ color: "#2e7d32" }));
  const arrowRedM = lam("rnArrowRed", () => ({ color: "#c62828" }));
  const roadM = lam("rnRoad", () => ({ color: "#4a4a52" }));
  const walkM = lam("rnWalk", () => ({ color: "#b8b0a0" }));
  const buildM1 = lam("rnBuild1", () => ({ color: "#d9a05a" }));
  const buildM2 = lam("rnBuild2", () => ({ color: "#a85a4a" }));
  const buildM3 = lam("rnBuild3", () => ({ color: "#7a8aa8" }));
  const buildM4 = lam("rnBuild4", () => ({ color: "#c2b49a" }));
  const roofM = lam("rnRoof", () => ({ color: "#5a3a2a" }));
  const winM = lam("rnWin", () => ({ color: "#b8d0ec" }));
  const trunkM = lam("rnTrunk", () => ({ color: "#6a4a2a" }));
  const leafM = lam("rnLeaf", () => ({ color: "#2f8a3e" }));
  const leafM2 = lam("rnLeaf2", () => ({ color: "#3fa34e" }));
  const lampPostM = lam("rnLampPost", () => ({ color: "#2a2a30" }));
  const rugM = lam("rnRug", () => ({ color: "#8c3b4a" }));

  // ---- ground plane under all three zones (no void strip between them) ----
  b.add(boxGeo(V(-20, -0.1, -30), V(20, -0.02, 40)), lam("rnGround", () => ({ color: "#6a7a5a" })));
  // ---- office south wall at z=10 (door gap x -1.5..1.5): the street cameras
  // look north past the crowd and must see a building face, not an open room ----
  b.add(boxGeo(V(-14, 0, 10.0), V(-1.5, 4, 10.3)), wallM);
  b.add(boxGeo(V(1.5, 0, 10.0), V(14, 4, 10.3)), wallM);
  b.add(boxGeo(V(-1.5, 2.2, 10.0), V(1.5, 4, 10.3)), wallM);

  // ================= OFFICE =================
  // wooden floor (y=0.02 top skin, above the base plane)
  b.add(boxGeo(V(-14, -0.5, -8), V(14, 0.0, 10), 4), floorM);
  b.add(boxGeo(V(-14, 0.0, -8), V(14, 0.02, 10), 4), floorM);
  // rug under the desk area
  b.add(boxGeo(V(-3, 0.03, 0.5), V(3, 0.05, 6.5)), rugM);
  // back wall z=-8 with a WINDOW (x -3..3, y 1.2..3.2): built as 4 segments
  b.add(boxGeo(V(-14, 0, -8.3), V(-3, 4, -8.0)), wallM);
  b.add(boxGeo(V(3, 0, -8.3), V(14, 4, -8.0)), wallM);
  b.add(boxGeo(V(-3, 0, -8.3), V(3, 1.2, -8.0)), wallM);
  b.add(boxGeo(V(-3, 3.2, -8.3), V(3, 4, -8.0)), wallM);
  // wood panelling strip along the wall base (ref office-1990s.png)
  b.add(boxGeo(V(-14, 0.02, -7.98), V(14, 1.0, -7.92)), wallPanelM);
  // window frame (4 thin bars around the opening)
  b.add(boxGeo(V(-3.1, 1.1, -8.05), V(3.1, 1.25, -7.95)), deskDarkM);
  b.add(boxGeo(V(-3.1, 3.15, -8.05), V(3.1, 3.3, -7.95)), deskDarkM);
  b.add(boxGeo(V(-3.1, 1.1, -8.05), V(-2.95, 3.3, -7.95)), deskDarkM);
  b.add(boxGeo(V(2.95, 1.1, -8.05), V(3.1, 3.3, -7.95)), deskDarkM);
  b.add(boxGeo(V(-0.08, 1.1, -8.05), V(0.08, 3.3, -7.95)), deskDarkM);
  // desert behind the window (z=-9.5): blue sky + sand + mesas + 2 saguaros
  b.add(boxGeo(V(-8, 0, -8.6), V(8, 5, -8.5)), skyM);
  b.add(boxGeo(V(-8, 0, -8.55), V(8, 1.1, -8.45)), sandM);
  b.add(boxGeo(V(-7, 1.1, -8.55), V(-3, 2.0, -8.45)), mesaM);
  b.add(boxGeo(V(2, 1.1, -8.55), V(6.5, 1.8, -8.45)), mesaM);
  const saguaro = (x: number, h: number) => {
    b.add(new THREE.CylinderGeometry(0.22, 0.28, h, 10), saguaroM, M(x, 1.1 + h / 2, -8.45));
    // arms: vertical cylinders joined by a horizontal elbow
    b.add(new THREE.CylinderGeometry(0.13, 0.13, 0.9, 8), saguaroM, M(x - 0.55, 1.1 + h * 0.55, -8.45));
    b.add(new THREE.CylinderGeometry(0.13, 0.13, 0.9, 8), saguaroM, M(x + 0.55, 1.1 + h * 0.65, -8.45));
    b.add(boxGeo(V(x - 0.65, 1.1 + h * 0.55 - 0.1, -8.55), V(x - 0.1, 1.1 + h * 0.55 + 0.1, -8.35)), saguaroM);
    b.add(boxGeo(V(x + 0.1, 1.1 + h * 0.65 - 0.1, -8.55), V(x + 0.65, 1.1 + h * 0.65 + 0.1, -8.35)), saguaroM);
  };
  saguaro(-2.2, 2.6); saguaro(3.4, 2.1);

  // ---- desk at (0, 2.0): top + 2 pedestals + drawer fronts + modesty panel ----
  b.add(boxGeo(V(-1.7, 0.74, 1.3), V(1.7, 0.8, 2.7)), deskM);
  b.add(boxGeo(V(-1.7, 0.0, 1.35), V(-1.15, 0.74, 2.65)), deskDarkM);
  b.add(boxGeo(V(1.15, 0.0, 1.35), V(1.7, 0.74, 2.65)), deskDarkM);
  for (let i = 0; i < 3; i++) {
    const y0 = 0.12 + i * 0.2;
    b.add(boxGeo(V(-1.68, y0, 1.32), V(-1.17, y0 + 0.14, 1.34)), deskM);
    b.add(boxGeo(V(1.17, y0, 1.32), V(1.68, y0 + 0.14, 1.34)), deskM);
  }
  b.add(boxGeo(V(-1.15, 0.1, 2.55), V(1.15, 0.7, 2.65)), deskDarkM);
  // ---- chair at (0, 0.6), sitter facing SOUTH (+z): seat under him, back
  // NORTH of him (smaller z — north is -z). The back is BEHIND the sitter,
  // never between him and the south cameras (lesson from the S2/S10 stills).
  // v2: back moved to z 0.30..0.38 (right behind the sitter's back, not 0.44 m
  // behind him where it read as a floating brown slab) + widened to ±0.32 so
  // it peeks out on both sides of the seated torso and the sitting contact reads.
  b.add(boxGeo(V(-0.28, 0.45, 0.35), V(0.28, 0.52, 0.85)), chairM);
  b.add(boxGeo(V(-0.32, 0.52, 0.30), V(0.32, 1.25, 0.38)), chairM);
  for (const [lx, lz] of [[-0.24, 0.4], [0.24, 0.4], [-0.24, 0.8], [0.24, 0.8]] as const) {
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.45, 6), chairDarkM, M(lx, 0.225, lz));
  }
  // ---- typewriter at (-1.1, 0.8, 1.4), desk north edge — teal body + cream keys + roller + paper
  // (ref office-1990s.png: electric typewriter, teal/cream)
  // v2b: shifted +0.25 in x (was -1.35) so it stays in the S2 frame at the close end of the push-in.
  b.add(boxGeo(V(-1.4, 0.8, 1.2), V(-0.8, 0.98, 1.6)), typeM);
  b.add(boxGeo(V(-1.35, 0.98, 1.25), V(-0.85, 1.04, 1.55)), typeCreamM);
  b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.55, 10), chairDarkM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(-1.1, 1.06, 1.28));
  {
    // SMALL paper tab (0.3 x 0.22 m, just above the roller): the v1 sheet was
    // 0.4 x 0.45 m and, from the S2 camera, stood right in front of NELSON's face.
    const paper = boxGeo(V(-0.15, 0, -0.01), V(0.15, 0.22, 0.01));
    const m = new THREE.Matrix4().makeRotationX(-0.25).setPosition(-1.1, 1.08, 1.26);
    b.add(paper, paperM, m);
  }
  // ---- corded phone at (1.2, 0.8, 2.4) — cream base + handset + coiled cord ----
  b.add(boxGeo(V(1.05, 0.8, 2.28), V(1.35, 0.9, 2.52)), phoneM);
  {
    const hs = boxGeo(V(-0.16, 0, -0.05), V(0.16, 0.06, 0.05));
    const m = new THREE.Matrix4().makeRotationY(0.4).setPosition(1.2, 0.93, 2.4);
    b.add(hs, phoneM, m);
  }
  for (let i = 0; i < 4; i++) {
    b.add(new THREE.TorusGeometry(0.05, 0.012, 6, 12), phoneM,
      M(1.42, 0.82, 2.35 - i * 0.05, 0));
  }
  // ---- mushroom lamp at (1.35, 0.8, 1.6) — orange shade (ref office-1990s.png) ----
  b.add(new THREE.CylinderGeometry(0.09, 0.11, 0.03, 10), chairDarkM, M(1.35, 0.82, 1.6));
  b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 6), chairDarkM, M(1.35, 0.97, 1.6));
  b.add(new THREE.CylinderGeometry(0.05, 0.22, 0.18, 12), lampM, M(1.35, 1.2, 1.6));
  // ---- paper stacks on the desk ----
  for (const [px, pz, n] of [[-1.5, 2.3, 5], [0.9, 2.5, 4], [1.35, 1.6, 3]] as const) { // v2b: west stack moved to (-1.5, 2.3) — clear of the shifted typewriter
    for (let i = 0; i < n; i++) {
      b.add(boxGeo(V(px - 0.16, 0.8 + i * 0.012, pz - 0.11), V(px + 0.16, 0.81 + i * 0.012, pz + 0.11)), paperM);
    }
  }
  // ---- red ledger under the S2 clipboard (v2): the desk check is tilted 20°
  // toward the camera on a clipboard; its raised north edge rests on this
  // ledger so the board never floats (no floating props — skill rule).
  b.add(boxGeo(V(-0.5, 0.8, 1.32), V(-0.15, 0.94, 1.5)), redM);
  // ---- filing cabinets at (±8, -4) + paper spilling on top (ref filing-cabinet.jpg) ----
  for (const cx of [-8, 8] as const) {
    b.add(boxGeo(V(cx - 0.5, 0, -4.3), V(cx + 0.5, 1.8, -3.7)), cabinetM);
    for (let i = 0; i < 4; i++) {
      const y0 = 0.15 + i * 0.42;
      b.add(boxGeo(V(cx - 0.45, y0, -3.72), V(cx + 0.45, y0 + 0.34, -3.7)), deskDarkM);
      b.add(boxGeo(V(cx - 0.08, y0 + 0.12, -3.74), V(cx + 0.08, y0 + 0.2, -3.68)), chairDarkM);
    }
    for (let i = 0; i < 3; i++) {
      b.add(boxGeo(V(cx - 0.3 + i * 0.05, 1.8 + i * 0.012, -4.1 + i * 0.04), V(cx + 0.25, 1.81 + i * 0.012, -3.9)), paperM);
    }
  }
  // ---- wall clock on the back wall (5.5, 2.8, -7.95) ----
  b.add(new THREE.CylinderGeometry(0.35, 0.35, 0.06, 20), paperM,
    new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(5.5, 2.8, -7.95));
  b.add(boxGeo(V(5.48, 2.78, -7.9), V(5.52, 3.05, -7.88)), chairDarkM);
  b.add(boxGeo(V(5.5, 2.78, -7.9), V(5.72, 2.82, -7.88)), chairDarkM);
  // ---- money bags flanking NELSON's legs (±0.85, z 0.0) + gold coins
  // (ref money-bag.jpg: cloth sack + $100 bills + gold coins) ----
  const moneyBag = (x: number, z: number) => {
    const sack = new THREE.SphereGeometry(0.35, 12, 10);
    const m = M(x, 0.26, z); m.multiply(new THREE.Matrix4().makeScale(1, 0.8, 1));
    b.add(sack, bagM, m);
    b.add(new THREE.ConeGeometry(0.12, 0.25, 8), bagDarkM, M(x, 0.6, z));
    for (let i = 0; i < 6; i++) {
      const a = r() * Math.PI * 2, rr = 0.4 + r() * 0.25;
      b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 10), goldM,
        M(x + Math.sin(a) * rr, 0.03, z + Math.cos(a) * rr));
    }
    // $100 bills peeking out of the sack top
    b.add(boxGeo(V(x - 0.12, 0.5, z - 0.06), V(x + 0.12, 0.56, z + 0.06)), paperM);
  };
  moneyBag(-0.65, 0.0); moneyBag(0.65, 0.1);
  // ---- potted plants in the office corners ----
  for (const [px, pz] of [[-6, -6], [6, -6]] as const) {
    b.add(new THREE.CylinderGeometry(0.25, 0.18, 0.4, 10), potM, M(px, 0.2, pz));
    for (const [ox, oy, oz, rr] of [[0, 0.7, 0, 0.4], [-0.25, 0.55, 0.1, 0.3], [0.25, 0.6, -0.1, 0.32]] as const) {
      const s = new THREE.SphereGeometry(rr, 10, 8);
      const m = M(px + ox, oy, pz + oz); m.multiply(new THREE.Matrix4().makeScale(1, 1.2, 1));
      b.add(s, plantM, m);
    }
  }
  // ---- red threshold line: REMOVED from the static world (v2 root fix,
  // 6 Des 2026) — as a 3D box it leaked into EVERY desk shot (S1/S2/S4: a red
  // bar across the desk). It now lives as an S3-only flat Fx card
  // (thresholdLineFx in cast.ts), so it appears ONLY in S3.
  // (the old line was: boxGeo(V(-1.6, 0.81, 1.7), V(1.6, 0.84, 1.8)), redM)

  // ================= STAGE =================
  // raised platform + bright clean BLUE backdrop wall (S5-S7 are BRIGHT, not dark)
  b.add(boxGeo(V(-10, -0.05, -26), V(10, 0.15, -12), 4), stageFloorM);
  b.add(boxGeo(V(-10, 0, -26.3), V(10, 10, -26.0)), backdropM);
  b.add(boxGeo(V(-10, 0, -26.0), V(-8.5, 6, -25.2)), curtainM);
  b.add(boxGeo(V(8.5, 0, -26.0), V(10, 6, -25.2)), curtainM);
  // ---- Benford bar chart (S5): 9 bars at x -2.8+i*0.7, z=-22, heights pct*0.12
  // (ref benford-chart.png: bar 1 tallest ~30%, bar 9 shortest ~5%) ----
  const barCols = ["#1b7a6e", "#2a8a7a", "#3a9a6a", "#5aa84e", "#8ab84e", "#c2a84e", "#d98a3a", "#e8703a", "#d21f26"];
  for (let i = 0; i < 9; i++) {
    const hgt = BENFORD[i] * 0.12, bx = -2.8 + i * 0.7;
    b.add(boxGeo(V(bx - 0.275, 0.15, -22.3), V(bx + 0.275, 0.15 + hgt, -21.7)),
      lam(`rnBar${i}`, () => ({ color: barCols[i] })));
  }
  b.add(boxGeo(V(-3.4, 0.15, -22.35), V(3.4, 0.22, -21.65)), lineM);
  // ---- number line (S6): white line x -3.5..3.5 at z=-19 + tick marks ----
  b.add(boxGeo(V(-3.0, 0.16, -19.15), V(3.5, 0.19, -18.85)), lineM);
  for (let i = 0; i <= 8; i++) {
    const tx = -3.0 + i * (6.5 / 8);
    b.add(boxGeo(V(tx - 0.02, 0.16, -19.3), V(tx + 0.02, 0.3, -18.7)), lineM);
  }
  // long arrow 1->2 (green, x -3.5..-0.5, pointing +x) vs short arrow 9->1
  // (red, x 2.6..3.5, pointing -x, back toward 1)
  // v2 (root fix 6 Des 2026): both arrows TALLER (0.20 m, not 0.10) and WIDER
  // (0.24 m) so they read from the low S6 camera instead of being edge-on
  // slivers; the SHORT arrow is now 0.9 m shaft + 0.65 m cone (was 0.5 + 0.45)
  // — still clearly shorter than the long one (~2:1) but BIG and visible.
  b.add(boxGeo(V(-3.0, 0.16, -19.12), V(-0.85, 0.36, -18.88)), arrowGreenM);
  b.add(new THREE.ConeGeometry(0.26, 0.6, 4), arrowGreenM,
    new THREE.Matrix4().makeRotationZ(-Math.PI / 2).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 4)).setPosition(-0.5, 0.26, -19.0));
  b.add(boxGeo(V(2.6, 0.16, -19.12), V(3.5, 0.36, -18.88)), arrowRedM);
  b.add(new THREE.ConeGeometry(0.3, 0.65, 4), arrowRedM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 4)).setPosition(2.3, 0.26, -19.0));
  // potted plants flanking the stage
  for (const [px, pz] of [[-8.5, -13], [8.5, -13]] as const) {
    b.add(new THREE.CylinderGeometry(0.3, 0.22, 0.5, 10), potM, M(px, 0.4, pz));
    const s = new THREE.SphereGeometry(0.5, 10, 8);
    const m = M(px, 1.0, pz); m.multiply(new THREE.Matrix4().makeScale(1, 1.2, 1));
    b.add(s, plantM, m);
  }

  // ================= STREET =================
  // asphalt road + sidewalks
  b.add(boxGeo(V(-16, -0.05, 12), V(16, 0.0, 36), 8), roadM);
  b.add(boxGeo(V(-16, 0.0, 12), V(-11, 0.08, 36)), walkM);
  b.add(boxGeo(V(11, 0.0, 12), V(16, 0.08, 36)), walkM);
  // dashed centre line along the road
  for (let z = 13; z < 36; z += 2) {
    b.add(boxGeo(V(-0.08, 0.02, z), V(0.08, 0.04, z + 1)), lineM);
  }
  // ---- 4 buildings (simple towers + flat roofs + window strips), |x| >= 11 ----
  const building = (x: number, z: number, w: number, h: number, mat: THREE.Material) => {
    b.add(boxGeo(V(x - w / 2, 0, z - 2), V(x + w / 2, h, z + 2)), mat);
    b.add(boxGeo(V(x - w / 2 - 0.2, h, z - 2.2), V(x + w / 2 + 0.2, h + 0.3, z + 2.2)), roofM);
    const rows = Math.floor(h / 2.2);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < 3; col++) {
        const wx = x - w / 2 + 0.8 + col * (w - 1.6) / 2;
        // windows face the road (inner face)
        const zf = x < 0 ? z + 2.01 : z - 2.01;
        b.add(boxGeo(V(wx - 0.35, 1.4 + row * 2.2, Math.min(zf, zf + 0.02)), V(wx + 0.35, 2.2 + row * 2.2, Math.max(zf, zf + 0.02))), winM);
      }
    }
  };
  building(-13.5, 16, 4.5, 8, buildM1);
  building(-13.5, 28, 4.5, 6.5, buildM2);
  building(13.5, 16, 4.5, 7, buildM3);
  building(13.5, 28, 4.5, 9, buildM4);
  // ---- 4 street trees (trunk + layered round canopy, ref es-puter round shapes) ----
  const streetTree = (x: number, z: number) => {
    b.add(new THREE.CylinderGeometry(0.14, 0.2, 2.2, 8), trunkM, M(x, 1.1, z));
    for (const [ox, oy, oz, rr, m] of [[0, 2.8, 0, 1.1, leafM], [-0.6, 2.4, 0.2, 0.8, leafM2], [0.6, 2.5, -0.2, 0.85, leafM], [0, 3.5, 0, 0.75, leafM2]] as const) {
      const s = new THREE.SphereGeometry(rr, 10, 8);
      const mm = M(x + ox, oy, z + oz); mm.multiply(new THREE.Matrix4().makeScale(1, 0.8, 1));
      b.add(s, m, mm);
    }
  };
  streetTree(-9.5, 14); streetTree(9.5, 14); streetTree(-9.5, 30); streetTree(9.5, 30);
  // ---- 2 street lamps ----
  for (const [lx, lz] of [[-10.5, 20], [10.5, 32]] as const) {
    b.add(new THREE.CylinderGeometry(0.06, 0.08, 4.5, 8), lampPostM, M(lx, 2.25, lz));
    b.add(boxGeo(V(lx - 0.5, 4.4, lz - 0.1), V(lx + 0.1, 4.55, lz + 0.1)), lampPostM);
    b.add(new THREE.SphereGeometry(0.16, 10, 8), lam("rnLampGlow", () => ({ color: "#fff2cc" })), M(lx - 0.55, 4.35, lz));
  }

  // ---- dummy fire group (world.ts interface; this video has no fire) ----
  const fire = new THREE.Group();
  fire.visible = false;
  root.add(fire);
  const embers = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.12, 10),
    new THREE.MeshBasicMaterial({ color: "#883311" }));
  embers.position.set(0, -10, 0);
  embers.layers.set(0);
  fire.add(embers);

  b.build(root);
  return { fire, flames: [], embers, grassMats: [] };
};
