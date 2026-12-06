// Static scenery for Video 92 — "The Science Behind Slot Machines".
// FOUR zones in ONE world (cameras never leave it, hard cuts only):
// - CASINO (x -10..10, z -8..12): red patterned carpet, HERO slot machine at
//   (0,-0.6) facing south + chrome stool at (0,0.55) + side table with coin
//   cup, back row of 6 machines at z=-6, side rows at x=+-7.5 facing inward,
//   neon wall panels + pendant lamps, coin tray + vault + 10 house-edge coins.
//   Refs: slot-modern-front.jpg, slot-modern-row.jpg, slot-modern-side.jpg,
//   slot-button-panel.png, slot-reels-closeup.webp, casino-floor-rows.jpg,
//   casino-gaming-stool.jpg, player-slot-machine.jpg, vegas-neon-night.jpg.
// - SALOON 1895 (x 14..26, z -8..6): wood floor, bar counter along the north
//   wall, LIBERTY BELL on the counter at (20,-4.5) — cast-iron body, 3 brass
//   reels, big side lever, payout bell on top — FEY's workbench tools, window,
//   bottles, round table. Refs: liberty-bell-1895.jpg, liberty-bell-1895-alt.jpg,
//   sf-saloon-1890s.jpg, sf-saloon-1890s-alt.jpg, sf-saloon-bar.webp.
// - SCANNER LAB 2009 (x -26..-14, z -8..6): white floor, fMRI tube at
//   (-20,1.5) along z + patient bed + head coil, monitor on the north wall
//   at (-20,-5.5), desk, cables, ceiling light panel.
//   Refs: fmri-scanner.jpg, fmri-scanner-alt.jpg, brain-reward-diagram.jpg.
// - SKINNER LAB 1950s (x -26..-14, z 12..24): table at (-20,18) with the
//   Skinner box (lever + 3 lamps + food cup, open front so the white pigeon
//   Fx card shows inside), shelf with jars, wall clock.
//   Refs: skinner-box-pigeon.jpg, skinner-box-lab.jpg.
// - DOPAMINE SCALE (S10, on the casino floor): brass balance scale on a table
//   at (3.5,-2.5) — two pans with EQUAL coin stacks (fifty-fifty as objects).
// - VIRTUAL REEL STRIP (S5): the strip itself is an Fx card (cast.ts); the
//   casino floor under it is clear carpet (no props at z 2.5..5.5, x -4..4).
// Anti-flicker: floor/wall planes sit 0.05-0.1 m apart, never coplanar.
// Camera safety: no tall prop within 5 m of any camera path (cameras stay
// south of their subjects, looking north — the back wall is at z=-8,
// the saloon/lab back walls at z=-8 / z=24).
// HERO MACHINE (ref slot-modern-front.jpg + slot-button-panel.png): upright
// cabinet ~1.9 m tall, 0.6 m wide; top marquee with gold lamps; reel window
// (the reelFx card hangs on it, S1/S2/S4/S6/S11); sloped button panel with
// white BET buttons + red credit display + coin tray. The big red SPIN button
// is an Fx card (spinButtonFx, with the pressing finger) — NOT a 3D button,
// so the card and the cabinet never double up. Modern video slots have NO
// side lever (ref note) — the only lever is the Liberty Bell's (S3) and the
// S8 leverFx card.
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
  const b = new Batch(), r = rng(92);
  void kit; void rays; void r;
  // ---- materials (keys prefixed "sm" — lam() caches globally, must not
  // collide with other videos' keys) ----
  const groundM = lam("smGround", () => ({ color: "#1a1214" }));
  const carpetM = lam("smCarpet", () => ({ color: "#7a1a24" }));
  const carpetDarkM = lam("smCarpetDark", () => ({ color: "#5a1220" }));
  const carpetGoldM = lam("smCarpetGold", () => ({ color: "#c8a24a" }));
  const wallM = lam("smWall", () => ({ color: "#3a2a30" }));
  const wallDarkM = lam("smWallDark", () => ({ color: "#241a20" }));
  const woodM = lam("smWood", () => ({ color: "#6a4a2a" }));
  const woodDarkM = lam("smWoodDark", () => ({ color: "#4a3220" }));
  const woodLightM = lam("smWoodLight", () => ({ color: "#8a6a42" }));
  const labFloorM = lam("smLabFloor", () => ({ color: "#d8dce0" }));
  const labWallM = lam("smLabWall", () => ({ color: "#e8ecef" }));
  const labWall2M = lam("smLabWall2", () => ({ color: "#c8ccd2" }));
  const machineM = lam("smMachine", () => ({ color: "#1a1a22" }));
  const machineTrimM = lam("smMachineTrim", () => ({ color: "#c8a24a" }));
  const machineScreenM = lam("smMachineScreen", () => ({ color: "#fdf8ec" }));
  const machineDarkM = lam("smMachineDark", () => ({ color: "#2a2a30" }));
  const buttonWhiteM = lam("smButtonWhite", () => ({ color: "#e8e8e8" }));
  const displayM = lam("smDisplay", () => ({ color: "#ff3a2a", emissive: "#ff2a1a", emissiveIntensity: 1.6 }));
  const neonRedM = lam("smNeonRed", () => ({ color: "#ff2a3a", emissive: "#ff2a3a", emissiveIntensity: 1.8 }));
  const neonGoldM = lam("smNeonGold", () => ({ color: "#ffb52a", emissive: "#ff9a1a", emissiveIntensity: 1.8 }));
  const neonPinkM = lam("smNeonPink", () => ({ color: "#ff5aa8", emissive: "#ff4a98", emissiveIntensity: 1.8 }));
  const neonBlueM = lam("smNeonBlue", () => ({ color: "#3a8aff", emissive: "#2a7aff", emissiveIntensity: 1.6 }));
  const lampGlowM = lam("smLampGlow", () => ({ color: "#ffd98a", emissive: "#ffcf7a", emissiveIntensity: 2.0 }));
  const chromeM = lam("smChrome", () => ({ color: "#c8ccd2" }));
  const chromeDarkM = lam("smChromeDark", () => ({ color: "#8a8a92" }));
  const stoolSeatM = lam("smStoolSeat", () => ({ color: "#a01828" }));
  const coinGoldM = lam("smCoinGold", () => ({ color: "#e8c45a" }));
  const coinDarkM = lam("smCoinDark", () => ({ color: "#8a6a10" }));
  const brassM = lam("smBrass", () => ({ color: "#c8a24a" }));
  const bellBrassM = lam("smBellBrass", () => ({ color: "#d9b24a", emissive: "#8a6a10", emissiveIntensity: 0.4 }));
  const ironM = lam("smIron", () => ({ color: "#3a3a42" }));
  const ironDarkM = lam("smIronDark", () => ({ color: "#24242c" }));
  const leatherM = lam("smLeather", () => ({ color: "#5a3a1a" }));
  const paperM = lam("smPaper", () => ({ color: "#fdf8ec" }));
  const redM = lam("smRed", () => ({ color: "#d21f26" }));
  const mriWhiteM = lam("smMriWhite", () => ({ color: "#eef1f4" }));
  const mriBlueM = lam("smMriBlue", () => ({ color: "#3a6ab8" }));
  const vaultM = lam("smVault", () => ({ color: "#3a3f4a" }));
  const vaultDoorM = lam("smVaultDoor", () => ({ color: "#5a6068" }));
  const plantM = lam("smPlant", () => ({ color: "#2e6b2e" }));
  const plantM2 = lam("smPlant2", () => ({ color: "#4a8a3a" }));
  const potM = lam("smPot", () => ({ color: "#8a4a2a" }));
  const bottleGreenM = lam("smBottleGreen", () => ({ color: "#2a6a3a" }));
  const bottleAmberM = lam("smBottleAmber", () => ({ color: "#8a5a1a" }));
  const bottleClearM = lam("smBottleClear", () => ({ color: "#c8d8e8" }));
  const ceilLightM = lam("smCeilLight", () => ({ color: "#ffffff", emissive: "#ffffff", emissiveIntensity: 1.4 }));

  // ---- ground plane under all zones (no void strip between them) ----
  b.add(boxGeo(V(-30, -0.1, -30), V(30, -0.02, 40)), groundM);

  // ================= CASINO (x -10..10, z -8..12) =================
  // red carpet + gold border + diamond inlays (pattern reads from the high shots)
  b.add(boxGeo(V(-10, -0.02, -8), V(10, 0.02, 12), 4), carpetM);
  b.add(boxGeo(V(-10, 0.02, -8), V(10, 0.04, 12), 4), carpetDarkM);
  b.add(boxGeo(V(-9.7, 0.04, -7.7), V(9.7, 0.06, -7.4)), carpetGoldM); // north border
  b.add(boxGeo(V(-9.7, 0.04, 11.4), V(9.7, 0.06, 11.7)), carpetGoldM); // south border
  b.add(boxGeo(V(-9.7, 0.04, -7.7), V(-9.4, 0.06, 11.7)), carpetGoldM); // west border
  b.add(boxGeo(V(9.4, 0.04, -7.7), V(9.7, 0.06, 11.7)), carpetGoldM); // east border
  for (let i = 0; i < 6; i++) {
    const x = -7.5 + i * 3;
    const d = boxGeo(V(-0.5, 0, -0.5), V(0.5, 0.02, 0.5));
    b.add(d, carpetGoldM, new THREE.Matrix4().makeRotationY(Math.PI / 4).setPosition(x, 0.05, 0));
    b.add(d, carpetGoldM, new THREE.Matrix4().makeRotationY(Math.PI / 4).setPosition(x, 0.05, 8));
  }
  // casino walls (h 6): back z=-8, sides x=+-10, front z=12 (behind cameras)
  b.add(boxGeo(V(-10, 0, -8.3), V(10, 6, -8.0)), wallM);
  b.add(boxGeo(V(-10.3, 0, -8), V(-10.0, 6, 12)), wallDarkM);
  b.add(boxGeo(V(10.0, 0, -8), V(10.3, 6, 12)), wallDarkM);
  b.add(boxGeo(V(-10, 0, 11.7), V(10, 6, 12.0)), wallDarkM);
  // wainscot strip along the back wall (gold) + wall panels
  b.add(boxGeo(V(-10, 0, -7.98), V(10, 1.0, -7.9)), woodDarkM);
  b.add(boxGeo(V(-10, 0.95, -7.98), V(10, 1.05, -7.9)), brassM);
  // NEON: vertical strips + round rings on the back wall (emissive — bloom)
  for (let i = 0; i < 5; i++) {
    const x = -8 + i * 4;
    b.add(boxGeo(V(x - 0.09, 1.6, -7.95), V(x + 0.09, 4.6, -7.88)),
      i % 3 === 0 ? neonRedM : i % 3 === 1 ? neonGoldM : neonPinkM);
  }
  for (const [rx, rm] of [[-6, neonPinkM], [6, neonBlueM]] as const) {
    b.add(new THREE.TorusGeometry(0.55, 0.07, 8, 24), rm, M(rx, 3.4, -7.9));
  }
  // pendant lamps hanging over the casino floor (cord + shade + glowing bulb)
  for (const [lx, lz] of [[-4, 2], [0, 3], [4, 2]] as const) {
    b.add(new THREE.CylinderGeometry(0.015, 0.015, 1.6, 6), ironDarkM, M(lx, 4.6, lz));
    b.add(new THREE.ConeGeometry(0.42, 0.35, 12), brassM, M(lx, 3.7, lz));
    b.add(new THREE.SphereGeometry(0.14, 10, 8), lampGlowM, M(lx, 3.55, lz));
  }

  // ---- slot machine builder (local coords: front = +z, centre at floor) ----
  const slotMachine = (cx: number, cz: number, ry: number, hero: boolean) => {
    const place = (geo: THREE.BufferGeometry, mat: THREE.Material, lx: number, ly: number, lz: number, rry = 0) => {
      const m = new THREE.Matrix4().makeRotationY(ry).setPosition(cx, 0, cz);
      const lm = new THREE.Matrix4().makeRotationY(rry).setPosition(lx, ly, lz);
      m.multiply(lm);
      b.add(geo, mat, m);
    };
    // cabinet (upright, ~1.9 m tall, 0.6 m wide — ref slot-modern-front.jpg)
    place(boxGeo(V(-0.3, 0, -0.3), V(0.3, 1.9, 0.3)), machineM, 0, 0, 0);
    // gold side trim
    place(boxGeo(V(-0.32, 0.1, -0.28), V(-0.3, 1.85, 0.28)), machineTrimM, 0, 0, 0);
    place(boxGeo(V(0.3, 0.1, -0.28), V(0.32, 1.85, 0.28)), machineTrimM, 0, 0, 0);
    // top marquee (lit panel + lamp dots)
    place(boxGeo(V(-0.3, 1.62, 0.28), V(0.3, 1.9, 0.32)), hero ? neonGoldM : machineTrimM, 0, 0, 0);
    for (let i = 0; i < 5; i++) {
      place(new THREE.SphereGeometry(0.035, 8, 6), lampGlowM, -0.2 + i * 0.1, 1.95, 0.1);
    }
    // reel window recess (the reelFx card hangs on the front face, z +0.31)
    place(boxGeo(V(-0.26, 1.18, 0.28), V(0.26, 1.58, 0.31)), machineScreenM, 0, 0, 0);
    // button panel (sloped deck below the reels) + small white BET buttons
    place(boxGeo(V(-0.28, 0.82, 0.28), V(0.28, 1.02, 0.42)), machineDarkM, 0, 0, 0);
    for (const [bx] of [[-0.16], [-0.05]] as const) {
      place(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 10), buttonWhiteM, bx, 1.04, 0.36, 0);
    }
    // credit display (red glowing strip under the reels)
    place(boxGeo(V(-0.2, 1.06, 0.3), V(0.2, 1.14, 0.32)), displayM, 0, 0, 0);
    // coin tray (bottom front) + coin slot
    place(boxGeo(V(-0.22, 0.12, 0.28), V(0.22, 0.3, 0.42)), machineDarkM, 0, 0, 0);
    place(boxGeo(V(0.1, 0.32, 0.3), V(0.16, 0.4, 0.33)), chromeM, 0, 0, 0);
    if (hero) {
      // hero only: extra gold base plinth + side cup holder
      place(boxGeo(V(-0.34, 0, -0.34), V(0.34, 0.12, 0.34)), machineTrimM, 0, 0, 0);
      place(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 12), chromeDarkM, 0.42, 0.95, 0.1);
    }
  };
  // HERO machine at (0,-0.6), facing south (+z)
  slotMachine(0, -0.6, 0, true);
  // back row: 6 machines at z=-6, facing south
  for (const x of [-6, -4.5, -3, 3, 4.5, 6]) slotMachine(x, -6, 0, false);
  // side rows: 3 each side, facing inward (west row faces east, east row faces west)
  for (const z of [-2, 0.5, 3]) {
    slotMachine(-7.5, z, Math.PI / 2, false);
    slotMachine(7.5, z, -Math.PI / 2, false);
  }

  // ---- stools (ref casino-gaming-stool.jpg: round seat + chrome pole + base) ----
  const stool = (x: number, z: number) => {
    b.add(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 14), chromeDarkM, M(x, 0.02, z)); // base disc
    b.add(new THREE.CylinderGeometry(0.035, 0.035, 0.45, 8), chromeM, M(x, 0.25, z)); // pole
    b.add(new THREE.CylinderGeometry(0.24, 0.24, 0.07, 14), stoolSeatM, M(x, 0.49, z)); // seat (top 0.52)
    // NO backrest — casino gaming stools are backless (ref casino-gaming-stool.jpg),
    // and a backrest panel south of the sitter OCCLUDED the seated character's
    // torso from every south camera (found in stills v1: S1/S2/S8/S12/S14).
    b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), chromeM, M(x - 0.18, 0.75, z + 0.24));
    b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), chromeM, M(x + 0.18, 0.75, z + 0.24));
  };
  stool(0, 0.55); // JAKE's stool (seat under his butt — contact rule)
  stool(1.6, 1.0); // empty foreground stool (S1/S2 foreground layer, east side)
  for (const z of [-2, 0.5, 3]) { stool(-7.0, z); stool(7.0, z); } // side-row players' stools
  // side table + coin cup spot (foreground, S1/S2): round top + pole + base
  b.add(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 14), woodDarkM, M(0.9, 0.72, 1.6));
  b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 8), chromeM, M(0.9, 0.36, 1.6));
  b.add(new THREE.CylinderGeometry(0.2, 0.22, 0.03, 12), chromeDarkM, M(0.9, 0.02, 1.6));
  // potted plants at the casino corners (HARUS BANYAK green)
  const plant = (x: number, z: number) => {
    b.add(new THREE.CylinderGeometry(0.22, 0.18, 0.4, 10), potM, M(x, 0.2, z));
    b.add(new THREE.SphereGeometry(0.42, 10, 8), plantM, M(x, 0.75, z));
    b.add(new THREE.SphereGeometry(0.32, 10, 8), plantM2, M(x + 0.15, 0.95, z + 0.1));
    b.add(new THREE.SphereGeometry(0.28, 10, 8), plantM, M(x - 0.14, 0.92, z - 0.08));
  };
  plant(-9.2, -7.2); plant(9.2, -7.2); plant(-9.2, 11.2); plant(9.2, 11.2);
  // ---- house-edge vault + 10 coins (S13, near the hero machine) ----
  b.add(boxGeo(V(2.2, 0, 1.55), V(2.8, 0.6, 2.05)), vaultM);
  b.add(boxGeo(V(2.3, 0.1, 2.06), V(2.7, 0.5, 2.1)), vaultDoorM);
  b.add(boxGeo(V(2.42, 0.6, 1.7), V(2.58, 0.63, 1.9)), ironDarkM); // slot on top
  for (let i = 0; i < 9; i++) {
    b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 14), coinGoldM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0.9 + i * 0.16, 0.03, 1.8));
  }
  // the 1 coin that drops into the vault (standing in the slot)
  b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 14), coinDarkM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(2.5, 0.68, 1.8));

  // ================= SALOON 1895 (x 14..26, z -8..6) =================
  b.add(boxGeo(V(14, -0.02, -8), V(26, 0.02, 6), 4), woodM);
  b.add(boxGeo(V(14, 0.02, -8), V(26, 0.04, 6), 4), woodLightM);
  // plank seams on the wood floor
  for (let i = 0; i < 6; i++) {
    b.add(boxGeo(V(14, 0.04, -7 + i * 2.2), V(26, 0.05, -6.9 + i * 2.2)), woodDarkM);
  }
  // saloon walls (north z=-8, east x=26, west x=14, south z=6; h 5)
  b.add(boxGeo(V(14, 0, -8.3), V(26, 5, -8.0)), woodDarkM);
  b.add(boxGeo(V(25.7, 0, -8), V(26.0, 5, 6)), woodM);
  b.add(boxGeo(V(14.0, 0, -8), V(14.3, 5, 6)), woodM);
  b.add(boxGeo(V(14, 0, 5.7), V(26, 5, 6.0)), woodDarkM);
  // window on the north wall (warm evening light, ref sf-saloon-1890s.jpg)
  b.add(boxGeo(V(15.2, 1.6, -8.02), V(17.2, 3.6, -7.95)), lampGlowM);
  b.add(boxGeo(V(15.1, 1.5, -8.05), V(17.3, 1.65, -7.92)), woodDarkM);
  b.add(boxGeo(V(15.1, 3.5, -8.05), V(17.3, 3.65, -7.92)), woodDarkM);
  b.add(boxGeo(V(16.15, 1.5, -8.05), V(16.25, 3.65, -7.92)), woodDarkM);
  b.add(boxGeo(V(15.1, 2.5, -8.05), V(17.3, 2.6, -7.92)), woodDarkM);
  // bar counter along the north wall (z -5.2..-4.3) + brass foot rail + top
  b.add(boxGeo(V(17, 0, -5.2), V(23, 1.1, -4.3)), woodM);
  b.add(boxGeo(V(16.9, 1.1, -4.4), V(23.1, 1.16, -4.2)), woodLightM);
  b.add(boxGeo(V(16.9, 1.06, -4.42), V(23.1, 1.1, -4.38)), brassM);
  b.add(new THREE.CylinderGeometry(0.03, 0.03, 6.0, 8), brassM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(20, 0.18, -4.1));
  // back bar: shelves + bottles on the north wall
  for (const sy of [1.9, 2.6]) {
    b.add(boxGeo(V(17.5, sy, -7.9), V(22.5, sy + 0.06, -7.7)), woodDarkM);
  }
  for (let i = 0; i < 8; i++) {
    const bx = 17.8 + i * 0.55, by = i % 2 ? 2.66 : 1.96;
    b.add(new THREE.CylinderGeometry(0.06, 0.06, 0.32, 8), i % 3 === 0 ? bottleGreenM : i % 3 === 1 ? bottleAmberM : bottleClearM, M(bx, by + 0.16, -7.8));
    b.add(new THREE.CylinderGeometry(0.02, 0.03, 0.1, 6), ironDarkM, M(bx, by + 0.36, -7.8));
  }
  // mirror behind the bar (brass-framed, between the shelves)
  b.add(boxGeo(V(22.8, 1.8, -7.95), V(24.8, 3.4, -7.88)), brassM);
  b.add(boxGeo(V(22.9, 1.9, -7.97), V(24.7, 3.3, -7.9)), chromeM);
  // LIBERTY BELL on the counter at (20,-4.5) — ref liberty-bell-1895.jpg:
  // cast-iron countertop body, 3 brass reels on the front, side lever,
  // payout bell on top, coin slot.
  b.add(boxGeo(V(19.65, 1.16, -4.75), V(20.35, 1.66, -4.25)), ironM); // body
  b.add(boxGeo(V(19.6, 1.66, -4.8), V(20.4, 1.78, -4.2)), ironDarkM); // top plate
  b.add(boxGeo(V(19.6, 1.1, -4.8), V(20.4, 1.16, -4.2)), ironDarkM); // claw feet base
  for (let i = 0; i < 3; i++) {
    b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 12), bellBrassM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(19.8 + i * 0.2, 1.42, -4.24));
  }
  b.add(boxGeo(V(19.78, 1.6, -4.26), V(20.22, 1.66, -4.24)), paperM); // payout card
  b.add(boxGeo(V(19.9, 1.78, -4.5), V(20.1, 1.82, -4.4)), chromeM); // coin slot
  // the big side lever (chrome rod + black ball, right side)
  b.add(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 8), chromeM,
    new THREE.Matrix4().makeRotationZ(-0.5).setPosition(20.55, 1.55, -4.5));
  b.add(new THREE.SphereGeometry(0.06, 10, 8), ironDarkM, M(20.68, 1.8, -4.5));
  // the payout bell on top (brass dome)
  b.add(new THREE.SphereGeometry(0.09, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), bellBrassM, M(20, 1.78, -4.5));
  b.add(new THREE.SphereGeometry(0.03, 8, 6), brassM, M(20, 1.72, -4.5));
  // bar stools (3) + round table + chairs
  for (const sx of [18, 20, 22]) {
    b.add(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 12), leatherM, M(sx, 0.62, -3.6));
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8), woodDarkM, M(sx, 0.3, -3.6));
    b.add(new THREE.CylinderGeometry(0.18, 0.2, 0.03, 12), woodDarkM, M(sx, 0.02, -3.6));
  }
  b.add(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 14), woodM, M(23, 0.75, 2));
  b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 8), woodDarkM, M(23, 0.36, 2));
  b.add(boxGeo(V(22.2, 0.45, 2.6), V(22.8, 0.5, 3.2)), woodM); // chair seat
  b.add(boxGeo(V(22.2, 0.5, 3.15), V(22.8, 1.2, 3.22)), woodM); // chair back
  // workbench tools on the west wall (FEY's bench): pegboard + hammer + saw
  b.add(boxGeo(V(14.32, 1.2, -6), V(14.4, 3.0, -3)), woodLightM);
  b.add(boxGeo(V(14.42, 2.2, -5.5), V(14.5, 2.5, -5.0)), ironDarkM); // hammer head
  b.add(boxGeo(V(14.42, 1.9, -5.3), V(14.5, 2.2, -5.2)), woodM); // hammer handle
  b.add(boxGeo(V(14.42, 1.6, -4.6), V(14.5, 1.9, -3.8)), chromeM); // saw blade
  // oil lamp on the counter + sawdust on the floor
  b.add(new THREE.CylinderGeometry(0.07, 0.09, 0.18, 10), ironDarkM, M(17.6, 1.25, -4.5));
  b.add(new THREE.SphereGeometry(0.05, 8, 6), lampGlowM, M(17.6, 1.38, -4.5));
  for (let i = 0; i < 5; i++) {
    b.add(new THREE.CylinderGeometry(0.12 + (i % 3) * 0.05, 0.14 + (i % 3) * 0.05, 0.02, 10), woodLightM, M(19 + i * 0.4, 0.05, -2.2 + (i % 2) * 0.5));
  }

  // ================= SCANNER LAB 2009 (x -26..-14, z -8..6) =================
  b.add(boxGeo(V(-26, -0.02, -8), V(-14, 0.02, 6), 4), labFloorM);
  b.add(boxGeo(V(-26, 0, -8.3), V(-14, 4, -8.0)), labWallM);
  b.add(boxGeo(V(-26.3, 0, -8), V(-26.0, 4, 6)), labWall2M);
  b.add(boxGeo(V(-14.3, 0, -8), V(-14.0, 4, 6)), labWall2M);
  b.add(boxGeo(V(-26, 0, 5.7), V(-14, 4, 6.0)), labWallM);
  // fMRI tube at (-20,1.5) along z: white cylinder bore + bed + head coil
  b.add(new THREE.CylinderGeometry(0.95, 0.95, 2.2, 20), mriWhiteM,
    new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(-20, 0.95, 1.5));
  b.add(new THREE.CylinderGeometry(0.72, 0.72, 2.25, 20), ironDarkM,
    new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(-20, 0.95, 1.5));
  b.add(new THREE.TorusGeometry(0.72, 0.09, 8, 20), mriBlueM, M(-20, 0.95, 2.62));
  // patient bed sliding into the tube (white slab + legs)
  b.add(boxGeo(V(-20.45, 0.45, 0.2), V(-19.55, 0.62, 3.4)), mriWhiteM);
  b.add(boxGeo(V(-20.4, 0, 0.4), V(-20.3, 0.45, 0.6)), chromeDarkM);
  b.add(boxGeo(V(-19.7, 0, 0.4), V(-19.6, 0.45, 0.6)), chromeDarkM);
  b.add(boxGeo(V(-20.4, 0, 2.8), V(-20.3, 0.45, 3.0)), chromeDarkM);
  b.add(boxGeo(V(-19.7, 0, 2.8), V(-19.6, 0.45, 3.0)), chromeDarkM);
  // monitor on the north wall (the monitorFx card hangs on it) + stand + desk
  b.add(boxGeo(V(-20.9, 0.9, -5.65), V(-19.1, 2.1, -5.55)), ironDarkM);
  b.add(boxGeo(V(-20.8, 1.0, -5.55), V(-19.2, 2.0, -5.5)), machineDarkM);
  b.add(boxGeo(V(-20.15, 0.4, -5.6), V(-19.85, 0.9, -5.5)), chromeDarkM); // stand
  b.add(boxGeo(V(-22.5, 0.7, -5.9), V(-17.5, 0.76, -5.0)), woodLightM); // desk
  b.add(boxGeo(V(-22.4, 0, -5.8), V(-22.3, 0.7, -5.1)), woodDarkM);
  b.add(boxGeo(V(-17.6, 0, -5.8), V(-17.5, 0.7, -5.1)), woodDarkM);
  b.add(boxGeo(V(-18.6, 0.76, -5.6), V(-17.9, 0.8, -5.2)), machineDarkM); // keyboard
  // cables from the scanner to the wall (thin dark tubes along the floor)
  for (let i = 0; i < 3; i++) {
    b.add(new THREE.CylinderGeometry(0.02, 0.02, 3.2, 6), ironDarkM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(-21.2 + i * 0.25, 0.03, -2.5));
  }
  // ceiling light panel (bright, clinical)
  b.add(boxGeo(V(-21.5, 3.9, 0.5), V(-18.5, 3.95, 2.5)), ceilLightM);
  // wall poster (brain diagram colours, no text — a blue/orange chart)
  b.add(boxGeo(V(-24.5, 1.6, -7.98), V(-22.5, 3.0, -7.9)), paperM);
  b.add(boxGeo(V(-24.3, 1.9, -8.0), V(-23.3, 2.8, -7.92)), neonBlueM);
  b.add(boxGeo(V(-23.2, 2.2, -8.0), V(-22.7, 2.7, -7.92)), neonRedM);

  // ================= SKINNER LAB 1950s (x -26..-14, z 12..24) =================
  b.add(boxGeo(V(-26, -0.02, 12), V(-14, 0.02, 24), 4), labFloorM);
  b.add(boxGeo(V(-26, 0, 23.7), V(-14, 4, 24.0)), labWallM);
  b.add(boxGeo(V(-26.3, 0, 12), V(-26.0, 4, 24)), labWall2M);
  b.add(boxGeo(V(-14.3, 0, 12), V(-14.0, 4, 24)), labWall2M);
  // table at (-20,18) + Skinner box (open front — the pigeon Fx shows inside)
  b.add(boxGeo(V(-21.2, 0.72, 17.2), V(-18.8, 0.78, 18.8)), woodM);
  for (const [lx, lz] of [[-21.1, 17.3], [-18.9, 17.3], [-21.1, 18.7], [-18.9, 18.7]] as const) {
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 6), woodDarkM, M(lx, 0.36, lz));
  }
  // Skinner box: floor + back + sides + roof (front open, facing south)
  b.add(boxGeo(V(-20.35, 0.78, 17.75), V(-19.65, 0.84, 18.25)), woodDarkM); // floor
  b.add(boxGeo(V(-20.35, 0.78, 17.75), V(-19.65, 1.3, 17.8)), woodM); // back
  b.add(boxGeo(V(-20.35, 0.78, 17.75), V(-20.3, 1.3, 18.25)), woodM); // left side
  b.add(boxGeo(V(-19.7, 0.78, 17.75), V(-19.65, 1.3, 18.25)), woodM); // right side
  b.add(boxGeo(V(-20.35, 1.24, 17.75), V(-19.65, 1.3, 18.25)), woodM); // roof
  // lever + 3 lamps + food cup on the box back panel (ref skinner-box-pigeon.jpg)
  b.add(boxGeo(V(-20.15, 0.95, 17.82), V(-19.95, 1.05, 17.88)), chromeM); // lever
  for (let i = 0; i < 3; i++) {
    b.add(new THREE.SphereGeometry(0.035, 8, 6), i === 1 ? lampGlowM : chromeDarkM, M(-20.2 + i * 0.2, 1.15, 17.84));
  }
  b.add(new THREE.CylinderGeometry(0.07, 0.05, 0.06, 10), brassM, M(-19.85, 0.88, 17.95)); // food cup
  // food pellets (tiny pale spheres) in the cup + one on the box floor
  b.add(new THREE.SphereGeometry(0.02, 6, 4), paperM, M(-19.85, 0.93, 17.95));
  b.add(new THREE.SphereGeometry(0.02, 6, 4), paperM, M(-19.9, 0.86, 18.05));
  // shelf with jars on the north wall + wall clock (face only, no numerals)
  b.add(boxGeo(V(-23.5, 1.8, 23.6), V(-20.5, 1.86, 23.85)), woodDarkM);
  for (let i = 0; i < 4; i++) {
    b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.26, 10), i % 2 ? bottleClearM : bottleAmberM, M(-23.2 + i * 0.6, 1.99, 23.7));
  }
  b.add(new THREE.CylinderGeometry(0.3, 0.3, 0.05, 20), paperM,
    new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(-16, 2.6, 23.9));
  b.add(boxGeo(V(-16.02, 2.58, 23.88), V(-15.98, 2.72, 23.92)), ironDarkM); // minute hand
  b.add(boxGeo(V(-16.05, 2.6, 23.88), V(-15.95, 2.62, 23.92)), ironDarkM); // hour hand

  // ================= DOPAMINE SCALE (S10, casino floor at (3.5,-2.5)) =================
  // table + brass balance scale: pillar + beam + two pans with EQUAL coin stacks
  b.add(boxGeo(V(2.8, 0.72, -3.1), V(4.2, 0.78, -1.9)), woodM);
  for (const [lx, lz] of [[2.9, -3.0], [4.1, -3.0], [2.9, -2.0], [4.1, -2.0]] as const) {
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 6), woodDarkM, M(lx, 0.36, lz));
  }
  b.add(new THREE.CylinderGeometry(0.04, 0.06, 0.55, 10), brassM, M(3.5, 1.05, -2.5)); // pillar
  b.add(new THREE.CylinderGeometry(0.02, 0.02, 1.1, 8), brassM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(3.5, 1.32, -2.5)); // beam
  for (const px of [2.98, 4.02]) {
    b.add(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 6), brassM, M(px, 1.18, -2.5)); // hanger
    b.add(new THREE.CylinderGeometry(0.22, 0.12, 0.06, 14), brassM, M(px, 1.02, -2.5)); // pan
    for (let i = 0; i < 5; i++) { // EQUAL stacks: 5 coins each side (fifty-fifty)
      b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 12), coinGoldM, M(px, 1.07 + i * 0.022, -2.5));
    }
  }
  b.add(new THREE.SphereGeometry(0.05, 8, 6), brassM, M(3.5, 1.36, -2.5)); // finial

  // ---- neon glow bulbs above the hero machine (world.ts "fire" interface:
  // this video's warm light is the casino neon, not a campfire). Positioned
  // at the hero machine (0, 2.0, -0.6); world.ts moves the point light here
  // and scales intensity by neonAt(f). ----
  const fire = new THREE.Group();
  fire.visible = false;
  root.add(fire);
  const flameGeo = new THREE.SphereGeometry(0.09, 10, 8);
  const flameMat = new THREE.MeshBasicMaterial({ color: "#ffcf7a" });
  const flames: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const flm = new THREE.Mesh(flameGeo, flameMat);
    flm.position.set(-0.25 + i * 0.25, 2.0, -0.6);
    flm.layers.set(0);
    fire.add(flm);
    flames.push(flm);
  }
  const embers = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 10),
    new THREE.MeshBasicMaterial({ color: "#ff7a1a" }));
  embers.position.set(0, 1.95, -0.6);
  embers.layers.set(0);
  fire.add(embers);

  b.build(root);
  return { fire, flames, embers, grassMats: [] };
};
export const buildScientist = buildSlotMachines;
export const buildRandomNumbers = buildSlotMachines;
