// Static scenery for Video 93 — "The Window That Breaks Japan's Gambling Law".
// FOUR zones in ONE world (cameras never leave it, hard cuts only):
// - PARLOR (x -10..10, z -8..14): red patterned carpet, HERO pachinko
//   machine at (0,-0.6) facing south + chrome stool at (0,0.55) + ball tray
//   with steel balls (small pile S2/S5, BIG mound S8 — toggled by world.ts),
//   back row of 6 machines at z=-6, side rows at x=+-7.5 facing inward,
//   glass double door + neon sign on the south wall (z=12, S1 hook),
//   prize counter on the east wall (x 8.4..9.0, z 1.5..5: rice cooker +
//   chocolate + cigarettes + shelves), neon wall panels + pendant lamps.
//   Refs: pachinko-machine-modern-front.jpg, pachinko-machine-modern-tokyo.jpg,
//   pachinko-playfield-modern.webp, pachinko-parlor-interior.jpg,
//   pachinko-parlor-aisle.jpg, player-sitting-machine97.jpg,
//   pachinko-balls-trays-red.jpg, prize-counter-display.jpg,
//   parlor-neon-exterior-king.jpg.
// - ALLEY + TUC WINDOW (x 14..26, z -8..6): night alley floor, parlor exit
//   door on the west wall (14, 0.5), TUC exchange booth at (20,-3) facing
//   south (window + stainless slot + yellow sign, NO text), street lamp,
//   neon wall signs, mini-shops table at (17.5,3.5) with 3 mini buildings.
//   Refs: exchange-window-tuc-ueno.jpg, exchange-counter-steel.jpg,
//   parlor-neon-exterior-kabukicho.jpg.
// - NIGHT STREET (x -26..-14, z -8..6): Tokyo night street — road + sidewalks
//   + crosswalk, neon building facades north + south with lit windows,
//   street lamps, 2 cars (complete: body/roof/windows/4 wheels/lights/
//   mirrors), pedestrians' sidewalk. Refs: parlor-neon-exterior-king.jpg,
//   parlor-neon-exterior-kabukicho.jpg.
// - CORINTH TABLE (x -26..-14, z 12..24): wooden table at (-20,18) with the
//   1920s Corinth board (tilted, brass pins + score holes + plunger) in warm
//   sepia light. Refs: corinth-board.jpg, corinth-board-alt.jpg.
// Anti-flicker: floor/wall planes sit 0.05-0.1 m apart, never coplanar.
// Camera safety: no tall prop within 5 m of any camera path (cameras stay
// south of their subjects, looking north — the parlor back wall is at z=-8,
// the south wall at z=12, the booth face at z=-2).
// HERO MACHINE (ref pachinko-machine-modern-front.jpg): upright cabinet
// ~1.85 m tall, 0.55 m wide; ROUND playfield Ø ~0.5 m behind glass (the
// pinfieldFx card hangs on it) + LCD screen above it (lcdFx card) + round
// white LAUNCH KNOB lower right (Ø ~8 cm, ref: kenop peluncur bundar) +
// ball tray below (red, full of 11 mm steel balls). Modern machines have NO
// side lever (ref note) — the only "lever" is the Corinth plunger (S16).
import * as THREE from "three";
import { Batch, V, lam, boxGeo, Kit, Ray } from "./build";
import { rng } from "./paint";

export type SlotSet = {
  fire: THREE.Group; flames: THREE.Mesh[]; embers: THREE.Mesh;
  grassMats: THREE.MeshLambertMaterial[];
  ballSmall: THREE.Group; ballBig: THREE.Group;
};
export type ScientistSet = SlotSet;
export type RandomSet = SlotSet;
const M = (x: number, y: number, z: number, ry = 0) =>
  new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
const T = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);

export const buildPachinko = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): SlotSet => {
  const b = new Batch(), r = rng(93);
  void kit; void rays; void r;
  // ---- materials (keys prefixed "pw" — lam() caches globally, must not
  // collide with other videos' keys) ----
  const groundM = lam("pwGround", () => ({ color: "#2a1a18" }));
  const carpetM = lam("pwCarpet", () => ({ color: "#8a2028" }));
  const carpetDarkM = lam("pwCarpetDark", () => ({ color: "#5a1220" }));
  const carpetGoldM = lam("pwCarpetGold", () => ({ color: "#c8a24a" }));
  const wallM = lam("pwWall", () => ({ color: "#6a4a3a" }));
  const wallDarkM = lam("pwWallDark", () => ({ color: "#4a3230" }));
  const woodM = lam("pwWood", () => ({ color: "#6a4a2a" }));
  const woodDarkM = lam("pwWoodDark", () => ({ color: "#5a4028" }));
  const woodLightM = lam("pwWoodLight", () => ({ color: "#8a6a42" }));
  const woodTableM = lam("pwWoodTable", () => ({ color: "#7a5230" }));
  const asphaltM = lam("pwAsphalt", () => ({ color: "#2a2a30" }));
  const sidewalkM = lam("pwSidewalk", () => ({ color: "#5a5a62" }));
  const crosswalkM = lam("pwCrosswalk", () => ({ color: "#d8d8d8" }));
  const machineM = lam("pwMachine", () => ({ color: "#23233a" }));
  const machineTrimM = lam("pwMachineTrim", () => ({ color: "#c8a24a" }));
  const machineScreenM = lam("pwMachineScreen", () => ({ color: "#fdf8ec" }));
  const machineDarkM = lam("pwMachineDark", () => ({ color: "#3a3a44" }));
  const machineBlueM = lam("pwMachineBlue", () => ({ color: "#32448a" }));
  const machineRedM = lam("pwMachineRed", () => ({ color: "#8a1a20" }));
  const knobWhiteM = lam("pwKnobWhite", () => ({ color: "#f4f1ea" }));
  const trayRedM = lam("pwTrayRed", () => ({ color: "#c0353a" }));
  const trayYellowM = lam("pwTrayYellow", () => ({ color: "#e8c45a" }));
  const ballSteelM = lam("pwBallSteel", () => ({ color: "#c8ccd2" }));
  const ballDarkM = lam("pwBallDark", () => ({ color: "#8a8a92" }));
  const displayM = lam("pwDisplay", () => ({ color: "#ff3a2a", emissive: "#ff2a1a", emissiveIntensity: 1.6 }));
  const neonRedM = lam("pwNeonRed", () => ({ color: "#ff2a3a", emissive: "#ff2a3a", emissiveIntensity: 1.8 }));
  const neonGoldM = lam("pwNeonGold", () => ({ color: "#ffb52a", emissive: "#ff9a1a", emissiveIntensity: 1.8 }));
  const neonPinkM = lam("pwNeonPink", () => ({ color: "#ff5aa8", emissive: "#ff4a98", emissiveIntensity: 1.8 }));
  const neonBlueM = lam("pwNeonBlue", () => ({ color: "#3a8aff", emissive: "#2a7aff", emissiveIntensity: 1.6 }));
  const neonGreenM = lam("pwNeonGreen", () => ({ color: "#3aff8a", emissive: "#2aff7a", emissiveIntensity: 1.6 }));
  const neonCyanM = lam("pwNeonCyan", () => ({ color: "#3ad8e8", emissive: "#2ac8d8", emissiveIntensity: 1.6 }));
  const lampGlowM = lam("pwLampGlow", () => ({ color: "#ffd98a", emissive: "#ffcf7a", emissiveIntensity: 2.0 }));
  const windowLitM = lam("pwWindowLit", () => ({ color: "#ffd98a", emissive: "#ffcf7a", emissiveIntensity: 1.2 }));
  const windowDarkM = lam("pwWindowDark", () => ({ color: "#2a3442" }));
  const chromeM = lam("pwChrome", () => ({ color: "#c8ccd2" }));
  const chromeDarkM = lam("pwChromeDark", () => ({ color: "#8a8a92" }));
  const stoolSeatM = lam("pwStoolSeat", () => ({ color: "#a01828" }));
  const brassM = lam("pwBrass", () => ({ color: "#c8a24a" }));
  const bellBrassM = lam("pwBellBrass", () => ({ color: "#d9b24a", emissive: "#8a6a10", emissiveIntensity: 0.4 }));
  const ironM = lam("pwIron", () => ({ color: "#3a3a42" }));
  const ironDarkM = lam("pwIronDark", () => ({ color: "#24242c" }));
  const paperM = lam("pwPaper", () => ({ color: "#fdf8ec" }));
  const redM = lam("pwRed", () => ({ color: "#d21f26" }));
  const whiteM = lam("pwWhite", () => ({ color: "#f4f1ea" }));
  const riceCookerM = lam("pwRiceCooker", () => ({ color: "#f4f1ea" }));
  const chocM = lam("pwChoc", () => ({ color: "#5a3a1a" }));
  const cigM = lam("pwCig", () => ({ color: "#e8e8e8" }));
  const plantM = lam("pwPlant", () => ({ color: "#2e6b2e" }));
  const plantM2 = lam("pwPlant2", () => ({ color: "#4a8a3a" }));
  const potM = lam("pwPot", () => ({ color: "#8a4a2a" }));
  const glassDarkM = lam("pwGlassDark", () => ({ color: "#3a4a5a" }));
  const boothYellowM = lam("pwBoothYellow", () => ({ color: "#f2c230", emissive: "#c89a10", emissiveIntensity: 0.5 }));
  const boothWallM = lam("pwBoothWall", () => ({ color: "#d8d2c2" }));
  const boothRoofM = lam("pwBoothRoof", () => ({ color: "#3a3a42" }));
  const steelSlotM = lam("pwSteelSlot", () => ({ color: "#b8bcc2" }));
  const carRedM = lam("pwCarRed", () => ({ color: "#a01828" }));
  const carBlueM = lam("pwCarBlue", () => ({ color: "#1a3a6e" }));
  const carGlassM = lam("pwCarGlass", () => ({ color: "#1a2a3a" }));
  const tireM = lam("pwTire", () => ({ color: "#1a1a1a" }));
  const headlightM = lam("pwHeadlight", () => ({ color: "#fff2cc", emissive: "#ffe9a8", emissiveIntensity: 2.2 }));
  const taillightM = lam("pwTaillight", () => ({ color: "#ff2a2a", emissive: "#ff1a1a", emissiveIntensity: 1.6 }));
  const buildingM = lam("pwBuilding", () => ({ color: "#3a3442" }));
  const building2M = lam("pwBuilding2", () => ({ color: "#2e2a38" }));
  const building3M = lam("pwBuilding3", () => ({ color: "#42384a" }));
  const roofM = lam("pwRoof", () => ({ color: "#24202c" }));
  const corinthWoodM = lam("pwCorinthWood", () => ({ color: "#a8724a" }));
  const corinthDarkM = lam("pwCorinthDark", () => ({ color: "#6a4a2a" }));
  const ceilLightM = lam("pwCeilLight", () => ({ color: "#ffffff", emissive: "#ffffff", emissiveIntensity: 1.4 }));

  // ---- ground plane under all zones (no void strip between them) ----
  b.add(boxGeo(V(-30, -0.1, -30), V(30, -0.02, 40)), groundM);

  // ================= PARLOR (x -10..10, z -8..14) =================
  // red carpet + gold border + diamond inlays (pattern reads from the high shots)
  b.add(boxGeo(V(-10, -0.02, -8), V(10, 0.02, 14), 4), carpetM);
  b.add(boxGeo(V(-10, 0.02, -8), V(10, 0.04, 14), 4), carpetDarkM);
  b.add(boxGeo(V(-9.7, 0.04, -7.7), V(9.7, 0.06, -7.4)), carpetGoldM); // north border
  b.add(boxGeo(V(-9.7, 0.04, 13.4), V(9.7, 0.06, 13.7)), carpetGoldM); // south border
  b.add(boxGeo(V(-9.7, 0.04, -7.7), V(-9.4, 0.06, 13.7)), carpetGoldM); // west border
  b.add(boxGeo(V(9.4, 0.04, -7.7), V(9.7, 0.06, 13.7)), carpetGoldM); // east border
  for (let i = 0; i < 6; i++) {
    const x = -7.5 + i * 3;
    const d = boxGeo(V(-0.5, 0, -0.5), V(0.5, 0.02, 0.5));
    b.add(d, carpetGoldM, new THREE.Matrix4().makeRotationY(Math.PI / 4).setPosition(x, 0.05, 0));
    b.add(d, carpetGoldM, new THREE.Matrix4().makeRotationY(Math.PI / 4).setPosition(x, 0.05, 8));
  }
  // parlor walls (h 6): back z=-8, sides x=+-10, front z=12 (with the glass
  // double door at x -1..1, y 0..2.2 + lintel above)
  b.add(boxGeo(V(-10, 0, -8.3), V(10, 6, -8.0)), wallM);
  b.add(boxGeo(V(-10.3, 0, -8), V(-10.0, 6, 14)), wallDarkM);
  b.add(boxGeo(V(10.0, 0, -8), V(10.3, 6, 14)), wallDarkM);
  b.add(boxGeo(V(-10, 0, 11.7), V(-1, 6, 12.0)), wallDarkM); // front wall, west of door
  b.add(boxGeo(V(1, 0, 11.7), V(10, 6, 12.0)), wallDarkM); // front wall, east of door
  b.add(boxGeo(V(-1, 2.2, 11.7), V(1, 6, 12.0)), wallDarkM); // lintel above door
  // glass double door (dark glass + frame + handles) + neon sign above it
  b.add(boxGeo(V(-1, 0, 11.9), V(-0.06, 2.2, 12.0)), glassDarkM);
  b.add(boxGeo(V(0.06, 0, 11.9), V(1, 2.2, 12.0)), glassDarkM);
  b.add(boxGeo(V(-1.05, 0, 11.85), V(-0.95, 2.2, 12.0)), ironDarkM);
  b.add(boxGeo(V(0.95, 0, 11.85), V(1.05, 2.2, 12.0)), ironDarkM);
  b.add(boxGeo(V(-1, 2.15, 11.85), V(1, 2.25, 12.0)), ironDarkM);
  b.add(boxGeo(V(-0.12, 0.9, 11.82), V(-0.06, 1.3, 11.88)), chromeM); // left handle
  b.add(boxGeo(V(0.06, 0.9, 11.82), V(0.12, 1.3, 11.88)), chromeM); // right handle
  // vertical neon strips flanking the door (S1 hook: the sign above the door
  // is hidden behind KENJI's head from the south camera — these strips ARE
  // in frame at the left/right edges, warm glow around the hook)
  b.add(boxGeo(V(-2.1, 0.6, 11.88), V(-1.8, 2.4, 11.95)), neonPinkM);
  b.add(boxGeo(V(1.8, 0.6, 11.88), V(2.1, 2.4, 11.95)), neonGoldM);
  // neon sign above the door (pink panel + gold border + 3 neon bars, NO text)
  b.add(boxGeo(V(-1.6, 2.5, 11.75), V(1.6, 3.3, 11.9)), neonPinkM);
  b.add(boxGeo(V(-1.7, 2.4, 11.78), V(1.7, 2.5, 11.88)), neonGoldM);
  b.add(boxGeo(V(-1.7, 3.3, 11.78), V(1.7, 3.4, 11.88)), neonGoldM);
  for (let i = 0; i < 3; i++) {
    b.add(boxGeo(V(-1.2 + i * 0.8, 2.7, 11.88), V(-0.6 + i * 0.8, 3.1, 11.92)), i === 1 ? neonGoldM : neonCyanM);
  }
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
  // pendant lamps hanging over the parlor floor (cord + shade + glowing bulb)
  for (const [lx, lz] of [[-4, 2], [0, 3], [4, 2]] as const) {
    b.add(new THREE.CylinderGeometry(0.015, 0.015, 1.6, 6), ironDarkM, M(lx, 4.6, lz));
    b.add(new THREE.ConeGeometry(0.42, 0.35, 12), brassM, M(lx, 3.7, lz));
    b.add(new THREE.SphereGeometry(0.14, 10, 8), lampGlowM, M(lx, 3.55, lz));
  }

  // ---- pachinko machine builder (local coords: front = +z, centre at floor) ----
  // Ref: pachinko-machine-modern-front.jpg (Galaxy Express 999: round
  // playfield, LCD "999", blue LED lamps, white knob lower right, ball tray
  // below) + pachinko-machine-modern-tokyo.jpg.
  const pachinkoMachine = (cx: number, cz: number, ry: number, hero: boolean) => {
    const place = (geo: THREE.BufferGeometry, mat: THREE.Material, lx: number, ly: number, lz: number, rry = 0) => {
      const m = new THREE.Matrix4().makeRotationY(ry).setPosition(cx, 0, cz);
      const lm = new THREE.Matrix4().makeRotationY(rry).setPosition(lx, ly, lz);
      m.multiply(lm);
      b.add(geo, mat, m);
    };
    // cabinet (upright, ~1.85 m tall, 0.55 m wide)
    place(boxGeo(V(-0.275, 0, -0.3), V(0.275, 1.85, 0.3)), hero ? machineM : machineBlueM, 0, 0, 0);
    // gold side trim
    place(boxGeo(V(-0.295, 0.1, -0.28), V(-0.275, 1.8, 0.28)), machineTrimM, 0, 0, 0);
    place(boxGeo(V(0.275, 0.1, -0.28), V(0.295, 1.8, 0.28)), machineTrimM, 0, 0, 0);
    // top marquee (lit panel + lamp dots)
    place(boxGeo(V(-0.275, 1.62, 0.28), V(0.275, 1.85, 0.32)), hero ? neonGoldM : machineTrimM, 0, 0, 0);
    for (let i = 0; i < 5; i++) {
      place(new THREE.SphereGeometry(0.035, 8, 6), lampGlowM, -0.2 + i * 0.1, 1.9, 0.1);
    }
    // LCD recess (the lcdFx card hangs on the front face, z +0.34 local)
    place(boxGeo(V(-0.25, 1.31, 0.28), V(0.25, 1.53, 0.31)), machineDarkM, 0, 0, 0);
    // ROUND playfield recess: gold torus ring + cream disc (the pinfieldFx
    // card hangs on the front face, z +0.33 local)
    place(new THREE.TorusGeometry(0.27, 0.02, 8, 32), machineTrimM, 0, 1.0, 0.3);
    place(new THREE.CircleGeometry(0.26, 32), machineScreenM, 0, 1.0, 0.295);
    // control panel below the playfield (sloped deck) + small white buttons
    place(boxGeo(V(-0.26, 0.78, 0.28), V(0.26, 0.92, 0.4)), machineDarkM, 0, 0, 0);
    for (const [bx] of [[-0.14], [-0.04]] as const) {
      place(new THREE.CylinderGeometry(0.028, 0.028, 0.03, 10), knobWhiteM, bx, 0.94, 0.36, 0);
    }
    // LAUNCH KNOB (ref: kenop peluncur bundar Ø ~8 cm, kanan bawah) — white
    // cylinder sticking out of the lower-right of the panel, axis along z.
    place(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 14), knobWhiteM, 0.22, 0.9, 0.33, Math.PI / 2);
    place(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 14), chromeDarkM, 0.22, 0.9, 0.3, Math.PI / 2);
    // credit display (red glowing strip under the LCD)
    place(boxGeo(V(-0.18, 1.24, 0.3), V(0.18, 1.3, 0.32)), displayM, 0, 0, 0);
    // ball tray (red plastic, front bottom, sticks out toward the player)
    place(boxGeo(V(-0.2, 0.12, 0.28), V(0.2, 0.28, 0.55)), trayRedM, 0, 0, 0);
    place(boxGeo(V(-0.17, 0.24, 0.3), V(0.17, 0.28, 0.52)), machineDarkM, 0, 0, 0);
    // ball return slot (chrome, right of the tray)
    place(boxGeo(V(0.1, 0.3, 0.3), V(0.16, 0.38, 0.33)), chromeM, 0, 0, 0);
    if (hero) {
      // hero only: extra gold base plinth
      place(boxGeo(V(-0.31, 0, -0.34), V(0.31, 0.12, 0.34)), machineTrimM, 0, 0, 0);
    }
  };
  // HERO machine at (0,-0.6), facing south (+z)
  pachinkoMachine(0, -0.6, 0, true);
  // back row: 6 machines at z=-6, facing south
  for (const x of [-6, -4.5, -3, 3, 4.5, 6]) pachinkoMachine(x, -6, 0, false);
  // side rows: 3 each side, facing inward (west row faces east, east row faces west).
  // EAST row stays NORTH of the prize counter (z 1.5..5): its z=3 machine sat
  // exactly between the S9 camera and KENJI and hid him (stills v1).
  for (const z of [-2, 0.5, 3]) pachinkoMachine(-7.5, z, Math.PI / 2, false);
  for (const z of [-4.5, -2, 0.5]) pachinkoMachine(7.5, z, -Math.PI / 2, false);

  // ---- ball tray steel balls (11 mm, chrome) — two piles, toggled by world.ts ----
  // Small pile (S2/S5: a few balls in the tray); big mound (S8: the jackpot
  // mountain). Tray interior: x -0.17..0.17, z -0.28..-0.05 (world), top y 0.28.
  const ballSmall = new THREE.Group();
  const ballBig = new THREE.Group();
  const ballGeo = new THREE.SphereGeometry(0.02, 8, 6);
  const ballMesh = (x: number, y: number, z: number) => {
    const m = new THREE.Mesh(ballGeo, ballSteelM);
    m.position.set(x, y, z);
    return m;
  };
  for (let i = 0; i < 12; i++) {
    const x = -0.12 + (i % 4) * 0.08, z = -0.22 + Math.floor(i / 4) * 0.07;
    ballSmall.add(ballMesh(x, 0.3, z));
  }
  for (let layer = 0; layer < 3; layer++) {
    const n = 16 - layer * 5, y = 0.3 + layer * 0.035;
    for (let i = 0; i < n; i++) {
      const x = -0.14 + (i % 4) * 0.09, z = -0.24 + Math.floor(i / 4) * 0.08;
      ballBig.add(ballMesh(x, y, z));
    }
  }
  root.add(ballSmall, ballBig);

  // ---- stools (ref player-sitting-machine97.jpg + pachinko-parlor-
  // interior.jpg: round seat + chrome pole + base, BACKLESS — a backrest
  // panel south of the sitter OCCLUDED the seated character's torso from
  // every south camera (Video 92 stills v1 lesson). ----
  const stool = (x: number, z: number) => {
    b.add(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 14), chromeDarkM, M(x, 0.02, z)); // base disc
    b.add(new THREE.CylinderGeometry(0.035, 0.035, 0.45, 8), chromeM, M(x, 0.25, z)); // pole
    b.add(new THREE.CylinderGeometry(0.24, 0.24, 0.07, 14), stoolSeatM, M(x, 0.49, z)); // seat (top 0.52)
  };
  stool(0, 0.55); // KENJI's stool (seat under his butt — contact rule)
  stool(1.6, 1.0); // empty foreground stool (S2 foreground layer, east side)
  for (const z of [-2, 0.5, 3]) stool(-7.0, z); // west side-row stools
  for (const z of [-4.5, -2, 0.5]) stool(7.0, z); // east side-row stools (north of the counter)
  // side table (foreground, S2): round top + pole + base
  b.add(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 14), woodDarkM, M(0.9, 0.72, 1.6));
  b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 8), chromeM, M(0.9, 0.36, 1.6));
  b.add(new THREE.CylinderGeometry(0.2, 0.22, 0.03, 12), chromeDarkM, M(0.9, 0.02, 1.6));
  // potted plants at the parlor corners (HARUS BANYAK green)
  const plant = (x: number, z: number) => {
    b.add(new THREE.CylinderGeometry(0.22, 0.18, 0.4, 10), potM, M(x, 0.2, z));
    b.add(new THREE.SphereGeometry(0.42, 10, 8), plantM, M(x, 0.75, z));
    b.add(new THREE.SphereGeometry(0.32, 10, 8), plantM2, M(x + 0.15, 0.95, z + 0.1));
    b.add(new THREE.SphereGeometry(0.28, 10, 8), plantM, M(x - 0.14, 0.92, z - 0.08));
  };
  plant(-9.2, -7.2); plant(9.2, -7.2); plant(-9.2, 11.2); plant(9.2, 11.2);

  // ---- PRIZE COUNTER (east wall, x 8.4..9.0, z 1.5..5.0) ----
  // Ref: prize-counter-display.jpg (glass display + household prizes).
  b.add(boxGeo(V(8.4, 0, 1.5), V(9.0, 1.05, 5.0)), woodDarkM); // counter body
  b.add(boxGeo(V(8.35, 1.05, 1.45), V(9.05, 1.12, 5.05)), woodLightM); // top slab
  b.add(boxGeo(V(8.4, 0.1, 1.6), V(9.0, 0.2, 4.9)), brassM); // gold trim
  // shelves on the east wall behind the counter (x 9.7..10, z 1..5.5)
  for (const sy of [1.8, 2.6, 3.4]) {
    b.add(boxGeo(V(9.7, sy, 1.0), V(9.95, sy + 0.06, 5.5)), woodDarkM);
  }
  // prizes on the shelves: chocolate boxes, cigarette cartons, small appliances
  for (let i = 0; i < 6; i++) {
    const pz = 1.4 + i * 0.6, py = 1.86 + (i % 2) * 0.8;
    b.add(boxGeo(V(9.72, py, pz - 0.18), V(9.93, py + 0.28, pz + 0.18)), i % 3 === 0 ? chocM : i % 3 === 1 ? cigM : redM);
  }
  // RICE COOKER (white, big, on the counter — the prize nobody wants, S9)
  b.add(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 16), riceCookerM, M(8.7, 1.27, 2.3));
  b.add(new THREE.SphereGeometry(0.22, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), riceCookerM, M(8.7, 1.42, 2.3));
  b.add(boxGeo(V(8.62, 1.32, 2.48), V(8.78, 1.4, 2.52)), redM); // red button
  // chocolate + cigarette cartons on the counter
  b.add(boxGeo(V(8.55, 1.12, 3.7), V(8.85, 1.3, 4.0)), chocM);
  b.add(boxGeo(V(8.55, 1.12, 4.15), V(8.85, 1.28, 4.45)), cigM);
  b.add(boxGeo(V(8.55, 1.12, 4.5), V(8.85, 1.26, 4.7)), redM);

  // ---- neon glow bulbs above the hero machine (world.ts "fire" interface:
  // this video's warm light is the parlor neon, not a campfire). Positioned
  // at the hero machine (0, 2.0, -0.6); world.ts moves the point light here
  // and scales intensity by neonAt(f). ----
  const fire = new THREE.Group();
  fire.visible = false;
  root.add(fire);
  const flameGeo = new THREE.SphereGeometry(0.05, 10, 8);
  const flameMat = new THREE.MeshBasicMaterial({ color: "#ff9a1a" });
  const flames: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const flm = new THREE.Mesh(flameGeo, flameMat);
    flm.position.set(-0.25 + i * 0.25, 1.92, -0.6);
    flm.layers.set(0);
    fire.add(flm);
    flames.push(flm);
  }
  // mounting rail for the three bulbs (was a wide disc — read as a UFO)
  const embers = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.12),
    new THREE.MeshBasicMaterial({ color: "#ff7a1a" }));
  embers.position.set(0, 1.88, -0.6);
  embers.layers.set(0);
  fire.add(embers);

  // ================= ALLEY + TUC WINDOW (x 14..26, z -8..6) =================
  b.add(boxGeo(V(14, -0.02, -8), V(26, 0.02, 6), 4), asphaltM); // alley floor
  b.add(boxGeo(V(14, 0.02, 2.5), V(26, 0.04, 6), 4), sidewalkM); // south sidewalk strip
  // alley walls: west (x=14, parlor exit door at z 0.5), north (z=-8), east (x=26)
  b.add(boxGeo(V(13.7, 0, -8), V(14.0, 5, 6)), wallDarkM);
  b.add(boxGeo(V(14, 0, -8.3), V(26, 5, -8.0)), wallM);
  b.add(boxGeo(V(25.7, 0, -8), V(26.0, 5, 6)), wallDarkM);
  // parlor exit door on the west wall (glass + frame, S11 start)
  b.add(boxGeo(V(13.9, 0, -0.4), V(14.05, 2.1, 1.4)), glassDarkM);
  b.add(boxGeo(V(13.88, 0, -0.5), V(14.02, 2.2, -0.4)), ironDarkM);
  b.add(boxGeo(V(13.88, 0, 1.4), V(14.02, 2.2, 1.5)), ironDarkM);
  b.add(boxGeo(V(13.88, 2.1, -0.5), V(14.02, 2.25, 1.5)), ironDarkM);
  // TUC EXCHANGE BOOTH at (20,-3), facing south — ref exchange-window-
  // tuc-ueno.jpg (small booth, glass window, stainless slot below, yellow
  // sign). Booth: x 19..21, z -4..-2, h 2.6.
  b.add(boxGeo(V(19, 0, -4), V(21, 2.6, -2)), boothWallM); // booth body
  b.add(boxGeo(V(18.8, 2.6, -4.2), V(21.2, 2.75, -1.8)), boothRoofM); // roof overhang
  b.add(boxGeo(V(19.3, 1.2, -2.02), V(20.7, 2.2, -1.95)), glassDarkM); // window (dark inside)
  b.add(boxGeo(V(19.25, 1.15, -2.05), V(20.75, 1.25, -1.92)), ironDarkM); // window sill
  b.add(boxGeo(V(19.25, 2.15, -2.05), V(20.75, 2.25, -1.92)), ironDarkM); // window top
  // stainless slot tray below the window (ref exchange-counter-steel.jpg)
  b.add(boxGeo(V(19.7, 0.92, -2.1), V(20.3, 1.02, -1.9)), steelSlotM);
  b.add(boxGeo(V(19.72, 1.02, -2.08), V(20.28, 1.06, -1.92)), chromeDarkM);
  // yellow sign panel above the window (NO text — yellow + black border +
  // small circle logo, like the TUC yellow board)
  b.add(boxGeo(V(19.2, 2.3, -2.02), V(20.8, 2.55, -1.95)), boothYellowM);
  b.add(boxGeo(V(19.2, 2.3, -2.03), V(20.8, 2.36, -1.96)), ironDarkM);
  b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 12), ironDarkM,
    new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(20, 2.43, -1.94));
  // street lamp in the alley (warm light, S11/S12 foreground)
  b.add(new THREE.CylinderGeometry(0.05, 0.06, 3.2, 8), ironDarkM, M(16.5, 1.6, 4.5));
  b.add(new THREE.SphereGeometry(0.14, 10, 8), lampGlowM, M(16.5, 3.3, 4.5));
  b.add(new THREE.CylinderGeometry(0.05, 0.06, 3.2, 8), ironDarkM, M(23, 1.6, 4.5));
  b.add(new THREE.SphereGeometry(0.14, 10, 8), lampGlowM, M(23, 3.3, 4.5));
  // neon wall signs in the alley (emissive bars + rings, NO text)
  b.add(boxGeo(V(21.5, 2.0, -7.95), V(23.5, 2.6, -7.88)), neonRedM);
  b.add(boxGeo(V(15.5, 2.2, -7.95), V(17.0, 2.5, -7.88)), neonBlueM);
  b.add(new THREE.TorusGeometry(0.4, 0.06, 8, 24), neonPinkM, M(24.5, 3.2, -7.9));
  // ---- MINI-SHOPS TABLE (S14): wooden table at (17.5,3.5) + 3 mini
  // buildings in a row along x (parlor / booth / parlor), table top y 0.78.
  b.add(boxGeo(V(15.9, 0.74, 2.7), V(19.1, 0.78, 4.3)), woodTableM);
  for (const [lx, lz] of [[16.1, 2.9], [18.9, 2.9], [16.1, 4.1], [18.9, 4.1]] as const) {
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.74, 6), woodDarkM, M(lx, 0.37, lz));
  }
  const miniParlor = (mx: number, mz: number) => {
    b.add(boxGeo(V(mx - 0.22, 0.78, mz - 0.15), V(mx + 0.22, 1.18, mz + 0.15)), buildingM);
    b.add(boxGeo(V(mx - 0.22, 1.18, mz - 0.15), V(mx + 0.22, 1.24, mz + 0.15)), roofM);
    b.add(boxGeo(V(mx - 0.2, 1.0, mz + 0.15), V(mx + 0.2, 1.08, mz + 0.17)), neonPinkM); // neon band
    b.add(boxGeo(V(mx - 0.1, 0.78, mz + 0.15), V(mx + 0.1, 1.0, mz + 0.17)), glassDarkM); // door
    for (let i = 0; i < 3; i++) {
      b.add(boxGeo(V(mx - 0.18 + i * 0.14, 0.88, mz + 0.15), V(mx - 0.08 + i * 0.14, 0.98, mz + 0.17)), windowLitM);
    }
  };
  miniParlor(16.6, 3.5);
  miniParlor(18.4, 3.5);
  // mini booth (middle): small yellow-signed booth
  b.add(boxGeo(V(17.35, 0.78, 3.35), V(17.65, 1.08, 3.65)), boothWallM);
  b.add(boxGeo(V(17.3, 1.08, 3.3), V(17.7, 1.12, 3.7)), boothRoofM);
  b.add(boxGeo(V(17.38, 0.95, 3.65), V(17.62, 1.05, 3.67)), boothYellowM);

  // ================= NIGHT STREET (x -26..-14, z -8..6) =================
  b.add(boxGeo(V(-26, -0.02, -8), V(-14, 0.02, 6), 4), asphaltM); // street ground
  b.add(boxGeo(V(-26, 0.02, 3.0), V(-14, 0.04, 5.5)), sidewalkM); // south sidewalk
  b.add(boxGeo(V(-26, 0.02, -3.5), V(-14, 0.04, -1.0)), sidewalkM); // north sidewalk
  // crosswalk stripes (x -21..-19, z -1..3)
  for (let i = 0; i < 4; i++) {
    b.add(boxGeo(V(-21 + i * 0.55, 0.04, -1), V(-20.6 + i * 0.55, 0.05, 3)), crosswalkM);
  }
  // north buildings (z -7..-4, h 6-9) with neon facades + lit windows
  const northB = [[-25, -4, 7, buildingM, neonRedM], [-21.5, -4, 9, building2M, neonBlueM], [-17.5, -4, 6, building3M, neonGoldM], [-15, -4, 8, buildingM, neonPinkM]] as const;
  for (const [bx, bz, bh, bm, nm] of northB) {
    b.add(boxGeo(V(bx, 0, -7), V(bx + 3.2, bh, bz)), bm);
    b.add(boxGeo(V(bx, bh, -7), V(bx + 3.2, bh + 0.15, bz)), roofM);
    b.add(boxGeo(V(bx + 0.3, bh - 0.9, bz - 0.02), V(bx + 2.9, bh - 0.3, bz + 0.02)), nm); // neon band
    for (let wy = 1.5; wy < bh - 1; wy += 1.6) {
      for (let wx = 0.5; wx < 3; wx += 1.1) {
        b.add(boxGeo(V(bx + wx, wy, bz - 0.02), V(bx + wx + 0.6, wy + 0.9, bz + 0.02)), (wx + wy) % 3 === 0 ? windowDarkM : windowLitM);
      }
    }
  }
  // south buildings (z 5..7.5, h 5-7) — behind the S17 camera, golden neon
  const southB = [[-25, 5, 6, building2M, neonGoldM], [-20.5, 5, 7, buildingM, neonRedM], [-16, 5, 5, building3M, neonCyanM]] as const;
  for (const [bx, bz, bh, bm, nm] of southB) {
    b.add(boxGeo(V(bx, 0, bz), V(bx + 3.8, bh, 7.5)), bm);
    b.add(boxGeo(V(bx, bh, bz), V(bx + 3.8, bh + 0.15, 7.5)), roofM);
    b.add(boxGeo(V(bx + 0.3, bh - 0.9, bz - 0.02), V(bx + 3.5, bh - 0.3, bz + 0.02)), nm);
    for (let wy = 1.5; wy < bh - 1; wy += 1.6) {
      for (let wx = 0.5; wx < 3.5; wx += 1.2) {
        b.add(boxGeo(V(bx + wx, wy, bz - 0.02), V(bx + wx + 0.6, wy + 0.9, bz + 0.02)), (wx + wy) % 3 === 0 ? windowDarkM : windowLitM);
      }
    }
  }
  // street lamps (S15/S17 foreground + light)
  for (const [lx, lz] of [[-24, 4.8], [-16, 4.8], [-22, -2.2], [-18, -2.2]] as const) {
    b.add(new THREE.CylinderGeometry(0.05, 0.06, 3.4, 8), ironDarkM, M(lx, 1.7, lz));
    b.add(new THREE.SphereGeometry(0.15, 10, 8), lampGlowM, M(lx, 3.5, lz));
  }
  // ---- cars (complete: body + cabin + windows + 4 wheels + lights +
  // mirrors — skill: mobil harus bagus dan seperti nyata) ----
  const car = (cx: number, cz: number, ry: number, mat: THREE.Material) => {
    const place = (geo: THREE.BufferGeometry, m: THREE.Material, lx: number, ly: number, lz: number, rz = 0) => {
      const mm = new THREE.Matrix4().makeRotationY(ry).setPosition(cx, 0, cz);
      const lm = new THREE.Matrix4().makeRotationZ(rz).setPosition(lx, ly, lz);
      mm.multiply(lm);
      b.add(geo, m, mm);
    };
    place(boxGeo(V(-0.9, 0.25, -2.1), V(0.9, 0.75, 2.1)), mat, 0, 0, 0); // body
    place(boxGeo(V(-0.8, 0.75, -1.0), V(0.8, 1.25, 1.0)), mat, 0, 0, 0); // cabin
    place(boxGeo(V(-0.82, 0.8, -0.9), V(0.82, 1.2, 0.9)), carGlassM, 0, 0, 0); // windows
    place(boxGeo(V(-0.82, 0.8, 1.0), V(0.82, 1.2, 1.05)), carGlassM, 0, 0, 0); // windshield
    place(boxGeo(V(-0.82, 0.8, -1.05), V(0.82, 1.2, -1.0)), carGlassM, 0, 0, 0); // rear window
    for (const [wx, wz] of [[-0.85, -1.3], [0.85, -1.3], [-0.85, 1.3], [0.85, 1.3]] as const) {
      // wheels: cylinder axis Y rotated 90° about Z -> axle along X (across the car)
      place(new THREE.CylinderGeometry(0.32, 0.32, 0.2, 14), tireM, wx, 0.32, wz, Math.PI / 2);
    }
    place(boxGeo(V(-0.6, 0.45, 2.12), V(-0.2, 0.6, 2.16)), headlightM, 0, 0, 0); // headlights
    place(boxGeo(V(0.2, 0.45, 2.12), V(0.6, 0.6, 2.16)), headlightM, 0, 0, 0);
    place(boxGeo(V(-0.6, 0.5, -2.16), V(-0.2, 0.65, -2.12)), taillightM, 0, 0, 0);
    place(boxGeo(V(0.2, 0.5, -2.16), V(0.6, 0.65, -2.12)), taillightM, 0, 0, 0);
    place(boxGeo(V(-0.95, 0.85, 0.6), V(-0.85, 0.95, 0.8)), chromeM, 0, 0, 0); // mirrors
    place(boxGeo(V(0.85, 0.85, 0.6), V(0.95, 0.95, 0.8)), chromeM, 0, 0, 0);
  };
  car(-22, 1.0, Math.PI / 2, carRedM); // facing east along the road
  car(-17, 0.2, -Math.PI / 2, carBlueM); // facing west

  // ================= CORINTH TABLE (x -26..-14, z 12..24) =================
  b.add(boxGeo(V(-26, -0.02, 12), V(-14, 0.02, 24), 4), woodM); // wooden floor
  // table at (-20,18): top y 0.74..0.78
  b.add(boxGeo(V(-21.2, 0.74, 17.2), V(-18.8, 0.78, 18.8)), woodTableM);
  for (const [lx, lz] of [[-21.1, 17.3], [-18.9, 17.3], [-21.1, 18.7], [-18.9, 18.7]] as const) {
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 0.74, 6), woodDarkM, M(lx, 0.37, lz));
  }
  // Corinth board (ref corinth-board.jpg): wooden board ~0.7 x 0.5 m, tilted
  // ~20° (north edge up), brass pins + score holes + plunger. Built as a
  // group rotated about X so pins/holes sit on the tilted face.
  const corinth = new THREE.Group();
  corinth.position.set(-20, 1.0, 18);
  corinth.rotation.x = -0.35; // north edge up
  const boardGeo = new THREE.BoxGeometry(0.7, 0.5, 0.03);
  const board = new THREE.Mesh(boardGeo, corinthWoodM);
  corinth.add(board);
  const boardRim = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.54, 0.02), corinthDarkM);
  boardRim.position.z = -0.012;
  corinth.add(boardRim);
  // brass pins (small cylinders on the face, +z local)
  const pinGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.03, 6);
  for (let rI = 0; rI < 5; rI++) {
    for (let cI = 0; cI < 6; cI++) {
      const pin = new THREE.Mesh(pinGeo, bellBrassM);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(-0.25 + cI * 0.1, 0.12 - rI * 0.09, 0.025);
      corinth.add(pin);
    }
  }
  // score holes (dark circles on the face)
  const holeGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.006, 12);
  for (let i = 0; i < 5; i++) {
    const hole = new THREE.Mesh(holeGeo, ironDarkM);
    hole.rotation.x = Math.PI / 2;
    hole.position.set(-0.24 + i * 0.12, -0.18, 0.018);
    corinth.add(hole);
  }
  // plunger (wooden, at the south end of the board)
  const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 8), woodDarkM);
  plunger.rotation.x = Math.PI / 2;
  plunger.position.set(0.28, -0.2, 0.04);
  corinth.add(plunger);
  root.add(corinth);
  // wedge under the board's north edge (holds the tilt)
  b.add(boxGeo(V(-20.3, 0.78, 17.75), V(-19.7, 1.1, 17.95)), woodDarkM);
  // warm sepia lamp over the table (S16 light source)
  b.add(new THREE.CylinderGeometry(0.015, 0.015, 1.2, 6), ironDarkM, M(-20, 3.4, 18));
  b.add(new THREE.ConeGeometry(0.35, 0.3, 12), brassM, M(-20, 2.75, 18));
  b.add(new THREE.SphereGeometry(0.12, 10, 8), lampGlowM, M(-20, 2.62, 18));

  b.build(root);
  return { fire, flames, embers, grassMats: [], ballSmall, ballBig };
};
export const buildSlotMachines = buildPachinko;
export const buildScientist = buildPachinko;
export const buildRandomNumbers = buildPachinko;
