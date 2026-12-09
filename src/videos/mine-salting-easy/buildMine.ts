// Static scenery for Video 114 — "How Mine Salting Worked" (Busang, Kalimantan).
// ONE gold-mine world (y=0 jungle floor; cameras mostly south (+z) looking
// north — never inside a tree or a wall):
// - OPEN-PIT BENCHES on the hill NORTH (z -22..-36): 3 terraced rock benches
//   + dirt switchback road + hill mass behind (ref 01, Sunrise Dam).
// - TUNNEL (z -4..-22, x -3.5..3.5, 3.4 m high): rough stone walls + timber
//   supports every 2 m + steel rails + sleepers + mine cart + hanging lamps
//   (ref 02, Zloty Stok tunnel: drift ~2.5-3.5 m high, timber every ~1-1.5 m).
// - SAMPLE TABLE (5.5,7): wooden field desk + core box + magnifier + sample
//   bags + map + gold nugget (ref 03 drill core, ref 04 nugget).
// - INVESTOR OFFICE (-8,9): big table + 1993 papers + map + chart board
//   (-8,12.5) with a painted rising line (30c -> $250, 30M -> 60M -> 70M oz)
//   and a FALLING line for S14/S15.
// - SOUP TABLE (1.5,9.5): small table + awning + steaming bowl + golden spoon.
// - HELIPAD clearing east (17,0): dirt circle + Bell 206 LongRanger (ref 07:
//   slim body, big cockpit glass, 2-blade main rotor, skids).
// - KALIMANTAN FOREST: tall emergent trees (layered canopy blobs, 3 greens)
//   + bushes + dense grass blades + ferns (refs 06/08: 40-60 m emergents,
//   dense undergrowth).
// - HERO PROPS (3D volumetric): drill core (stone cylinder + gold vein,
//   ref 03), old double-barrel shotgun (ref 05: ~1.1 m, wood stock, dark
//   steel barrels), gold nugget (irregular, ref 04), hammer, syringe,
//   cigarette, wedding ring + shavings, soup bowl + spoon.
// Anti-flicker: floor/patch planes sit 0.05-0.1 m above the ground plane,
// never coplanar; camera safety: no tall prop within 5 m of any camera path.
import * as THREE from "three";
import { Batch, V, lam, boxGeo, Kit, Ray } from "./build";
import { rng, grass, ctex, stone } from "./paint";
import { NOINK } from "./ink";

export type MineSet = {
  fire: THREE.Group; flames: THREE.Mesh[]; embers: THREE.Mesh;
  grassMats: THREE.MeshLambertMaterial[];
  table: THREE.Group; officeTable: THREE.Group; soupTable: THREE.Group;
  chartRise: THREE.Group; chartFall: THREE.Group;
  coreGold: THREE.Group; corePlain: THREE.Group; coreMacro: THREE.Group;
  coreGlint: THREE.Mesh;
  shotgunRaka: THREE.Group; shotgunMiner: THREE.Group;
  burst: THREE.Group; burstMiner: THREE.Group;
  flecks: THREE.Group; flecksWest: THREE.Group;
  nugget: THREE.Group;
  heli: THREE.Group; rotor: THREE.Group; fallingFigure: THREE.Group;
  hammer: THREE.Group; fragments: THREE.Group;
  ring: THREE.Group; ringShavings: THREE.Group;
  syringe: THREE.Group; cigarette: THREE.Group; sampleBag: THREE.Group;
  soupBowl: THREE.Group; spoon: THREE.Group; steam: THREE.Group;
  cart: THREE.Group; lamps: THREE.Group;
  chairUp: THREE.Group; chairTipped: THREE.Group; scatteredPapers: THREE.Group;
  dustClouds: THREE.Group; lanternGlow: THREE.Mesh[];
};
const M = (x: number, y: number, z: number, ry = 0) =>
  new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);

const dirtTex = () => ctex("msDirt", 512, 512, (g, r) => {
  g.fillStyle = "#8a6a44"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    g.fillStyle = ["#7d5f3c", "#957848", "#77573a", "#9a7d55"][Math.floor(r() * 4)];
    g.beginPath(); g.ellipse(r() * 512, r() * 512, 1.5 + r() * 3, 1 + r() * 2.5, r() * 3, 0, 7); g.fill();
  }
  for (let i = 0; i < 90; i++) {
    g.strokeStyle = "rgba(60,40,20,0.3)"; g.lineWidth = 3;
    g.beginPath(); g.arc(r() * 512, r() * 512, 8 + r() * 7, r() * 3, r() * 3 + 2.2); g.stroke();
  }
});
const rockTex = () => ctex("msRock", 512, 512, (g, r) => {
  g.fillStyle = "#8a7a66"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1700; i++) {
    g.fillStyle = ["#6e6050", "#99876f", "#5d5044", "#a89a82", "#7d6c5a"][Math.floor(r() * 5)];
    const x = r() * 512, y = r() * 512, s = 6 + r() * 14;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + s, y + s * 0.3); g.lineTo(x + s * 0.7, y + s); g.lineTo(x - s * 0.3, y + s * 0.6); g.closePath(); g.fill();
  }
  g.strokeStyle = "rgba(40,30,20,0.45)"; g.lineWidth = 3;
  for (let i = 0; i < 26; i++) {
    const x = r() * 512, y = r() * 512;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 160, y + (r() - 0.5) * 160); g.stroke();
  }
});
const plankTex = () => ctex("msPlank", 256, 256, (g) => {
  for (let i = 0; i < 4; i++) {
    const y = i * 64;
    g.fillStyle = i % 2 ? "#8f6f45" : "#a37c4e"; g.fillRect(0, y, 256, 64);
    g.fillStyle = "rgba(28,17,7,0.8)"; g.fillRect(0, y, 256, 5);
    g.fillStyle = "rgba(255,235,200,0.14)"; g.fillRect(0, y + 5, 256, 3);
    g.strokeStyle = "rgba(60,40,18,0.3)"; g.lineWidth = 2;
    for (let s = 0; s < 3; s++) { const gy = y + 16 + s * 18; g.beginPath(); g.moveTo(0, gy); g.bezierCurveTo(80, gy + 3, 170, gy - 3, 256, gy); g.stroke(); }
    g.fillStyle = "rgba(28,17,7,0.55)"; g.fillRect(i % 2 ? 90 : 180, y, 4, 64);
    g.fillStyle = "rgba(30,20,10,0.7)";
    g.beginPath(); g.arc(14, y + 32, 3, 0, 7); g.fill();
    g.beginPath(); g.arc(242, y + 32, 3, 0, 7); g.fill();
  }
});
/** chart face: painted axes + line + numbers (diegetic world detail, not UI).
 *  `rising` = 30c -> $250 / 30M -> 60M -> 70M; falling = $250 -> ~0. */
const chartTex = (rising: boolean) => ctex(rising ? "msChartRise" : "msChartFall", 1024, 512, (g) => {
  g.fillStyle = "#f2ede2"; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = "#2a2018"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(60, 450); g.lineTo(980, 450); g.moveTo(60, 450); g.lineTo(60, 40); g.stroke();
  g.strokeStyle = "#8a8578"; g.lineWidth = 2;
  for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(60, 450 - i * 80); g.lineTo(980, 450 - i * 80); g.stroke(); }
  g.lineWidth = 12; g.lineCap = "round"; g.lineJoin = "round";
  g.strokeStyle = rising ? "#c0353a" : "#2f5fb5";
  g.beginPath();
  if (rising) {
    g.moveTo(80, 420); g.lineTo(300, 400); g.lineTo(520, 300); g.lineTo(740, 160); g.lineTo(950, 70);
  } else {
    g.moveTo(80, 90); g.lineTo(300, 120); g.lineTo(520, 240); g.lineTo(740, 360); g.lineTo(950, 430);
  }
  g.stroke();
  g.fillStyle = "#1a1210"; g.font = "bold 44px sans-serif"; g.textAlign = "center";
  if (rising) {
    g.fillText("30c", 100, 480); g.fillText("$250", 930, 40);
    g.fillText("30M oz", 300, 470); g.fillText("60M", 560, 470); g.fillText("70M", 800, 470);
  } else {
    g.fillText("$250", 100, 60); g.fillText("0", 930, 480);
    g.fillText("40,000 lost", 520, 480);
  }
  g.font = "bold 34px sans-serif"; g.fillStyle = "#6a5a44";
  g.fillText(rising ? "BRE-X  SHARES" : "BRE-X  COLLAPSE", 512, 500);
});
const mapTex = () => ctex("msMap", 512, 384, (g, r) => {
  g.fillStyle = "#e8dcc0"; g.fillRect(0, 0, 512, 384);
  g.fillStyle = "#7ab84a";
  for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(80 + r() * 350, 60 + r() * 260, 40 + r() * 60, 26 + r() * 40, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = "#2f5fb5"; g.lineWidth = 8;
  g.beginPath(); g.moveTo(0, 300); g.bezierCurveTo(150, 260, 300, 330, 512, 290); g.stroke();
  g.strokeStyle = "#8a5a2a"; g.lineWidth = 4; g.setLineDash([14, 10]);
  g.beginPath(); g.moveTo(60, 60); g.lineTo(450, 320); g.stroke(); g.setLineDash([]);
  g.fillStyle = "#c0353a"; g.beginPath(); g.arc(330, 190, 16, 0, 7); g.fill();
  g.fillStyle = "#1a1210"; g.font = "bold 30px sans-serif"; g.textAlign = "center";
  g.fillText("BUSANG", 330, 150);
});

/** one drill core (ref 03): stone cylinder + bright gold vein running along
 *  it + gold speckles. Local space: the core lies along +x, length 1.1 m,
 *  radius 0.045 m (NQ core ~47.6 mm diameter — scaled up ~2x so it reads on
 *  camera, the way a hero prop should). `gold` = the vein + speckles glow;
 *  `plain` = the same stone with NO gold (the Freeport test core). */
const buildCore = (gold: boolean, scale = 1): { group: THREE.Group; glint: THREE.Mesh } => {
  const group = new THREE.Group();
  const stoneM = lam("msCoreStone", () => ({ color: "#8a8078" }));
  const stoneDarkM = lam("msCoreStoneD", () => ({ color: "#5d564e" }));
  const goldM = new THREE.MeshStandardMaterial({ color: "#e8b820", metalness: 0.9, roughness: 0.25, emissive: "#6a4a00", emissiveIntensity: gold ? 1.2 : 0 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 1.1, 20).rotateZ(Math.PI / 2), stoneM);
  group.add(body);
  // cut rings (drill marks) along the core
  for (let i = 0; i < 5; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.059, 0.004, 6, 20), stoneDarkM);
    ring.position.x = -0.4 + i * 0.2; ring.rotation.y = Math.PI / 2; group.add(ring);
  }
  let glint: THREE.Mesh;
  if (gold) {
    // gold vein: a thin bright seam along the top of the core + speckles
    const vein = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.0, 6).rotateZ(Math.PI / 2), goldM);
    vein.position.set(0, 0.055, 0.015); vein.rotation.x = 0.4; group.add(vein);
    const vein2 = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.7, 6).rotateZ(Math.PI / 2), goldM);
    vein2.position.set(0.1, 0.05, -0.025); vein2.rotation.x = -0.5; group.add(vein2);
    for (let i = 0; i < 8; i++) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.013, 6, 5), goldM);
      const a = (i / 8) * Math.PI * 2;
      sp.position.set(-0.45 + i * 0.13, Math.cos(a) * 0.055, Math.sin(a) * 0.055);
      group.add(sp);
    }
  }
  // glint star (a small bright disc that world.ts pulses with glintAt)
  const glintM = new THREE.MeshBasicMaterial({ color: "#fff3b0", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  glint = new THREE.Mesh(new THREE.CircleGeometry(0.09, 12), glintM);
  glint.position.set(0.1, 0.06, 0.03);
  glint.layers.set(NOINK);
  group.add(glint);
  group.scale.setScalar(scale);
  return { group, glint };
};

/** old double-barrel shotgun (ref 05): ~1.1 m, two dark steel barrels +
 *  wooden stock + trigger. Local space: barrels along +x, muzzle at +x. */
const buildShotgun = (): THREE.Group => {
  const group = new THREE.Group();
  const steelM = lam("msSteel", () => ({ color: "#3a3a42" }));
  const woodM = lam("msGunWood", () => ({ color: "#6a4a2a" }));
  const brassM = lam("msGunBrass", () => ({ color: "#c8a24a" }));
  for (const s of [-1, 1]) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.72, 10).rotateZ(Math.PI / 2), steelM);
    barrel.position.set(0.28, 0, s * 0.026); group.add(barrel);
    const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 10).rotateZ(Math.PI / 2), brassM);
    muzzle.position.set(0.64, 0, s * 0.026); group.add(muzzle);
  }
  // wooden stock: tapered box from the breech back + butt plate
  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.09), woodM);
  stock.position.set(-0.18, -0.01, 0); stock.rotation.z = -0.06; group.add(stock);
  const butt = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.1), woodM);
  butt.position.set(-0.4, -0.05, 0); butt.rotation.z = 0.12; group.add(butt);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.07, 0.08), woodM);
  grip.position.set(-0.08, -0.05, 0); grip.rotation.z = 0.3; group.add(grip);
  // trigger + guard
  const guard = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 6, 12, Math.PI), steelM);
  guard.position.set(-0.02, -0.05, 0); guard.rotation.z = Math.PI; group.add(guard);
  const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.04, 0.012), steelM);
  trigger.position.set(-0.02, -0.045, 0); group.add(trigger);
  return group;
};

/** Bell 206 LongRanger (ref 07): slim body, big cockpit glass, 2-blade main
 *  rotor, tail boom + fin, skids. Faces +x; origin = ground under the body
 *  centre. The rotor group pivots on the mast (world.ts spins it). */
const buildHeli = (): { group: THREE.Group; rotor: THREE.Group } => {
  const group = new THREE.Group();
  const whiteM = lam("msHeliWhite", () => ({ color: "#f2ede2" }));
  const blueM = lam("msHeliBlue", () => ({ color: "#2f5fb5" }));
  const darkM = lam("msHeliDark", () => ({ color: "#2a2418" }));
  const glassM = new THREE.MeshStandardMaterial({ color: "#1a2a3a", metalness: 0.4, roughness: 0.1, transparent: true, opacity: 0.75 });
  // body: rounded cabin + nose
  const cabin = new THREE.Mesh(new THREE.SphereGeometry(0.85, 18, 14), whiteM);
  cabin.scale.set(1.5, 1, 1.05); cabin.position.set(0.2, 1.5, 0); group.add(cabin);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 12), whiteM);
  nose.scale.set(1.1, 0.9, 0.95); nose.position.set(1.35, 1.45, 0); group.add(nose);
  // cockpit glass: big dark bubble over the front
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.72, 16, 12), glassM);
  glass.scale.set(1.05, 0.75, 0.95); glass.position.set(1.15, 1.55, 0); group.add(glass);
  // blue stripe along the body
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.18, 18).rotateZ(Math.PI / 2), blueM);
  stripe.position.set(0.2, 1.5, 0); stripe.scale.set(1, 1, 1.02); group.add(stripe);
  // tail boom: long tapered tube + vertical fin + tail rotor
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 3.4, 10).rotateZ(Math.PI / 2 - 0.08), whiteM);
  boom.position.set(-2.4, 1.75, 0); group.add(boom);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.08), blueM);
  fin.position.set(-3.9, 2.1, 0); fin.rotation.z = -0.25; group.add(fin);
  const tailRotor = new THREE.Group();
  tailRotor.position.set(-3.85, 2.0, 0.18);
  for (const s of [0, Math.PI]) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.75, 0.02), darkM);
    blade.rotation.z = s; tailRotor.add(blade);
  }
  group.add(tailRotor);
  // skids: two tubes + struts
  for (const s of [-1, 1]) {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.4, 8).rotateZ(Math.PI / 2), darkM);
    skid.position.set(0.2, 0.12, s * 0.75); group.add(skid);
    for (const sx of [-0.9, 0.9]) {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.62, 6), darkM);
      strut.position.set(sx, 0.42, s * 0.72); strut.rotation.x = s * 0.25; group.add(strut);
    }
  }
  // main rotor: mast + hub + 2 long blades (pivot = rotor group)
  const rotor = new THREE.Group();
  rotor.position.set(0.2, 2.55, 0);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.35, 8), darkM);
  mast.position.y = 0.1; rotor.add(mast);
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), darkM);
  hub.position.y = 0.28; rotor.add(hub);
  for (const s of [-1, 1]) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 0.28), darkM);
    blade.position.set(s * 2.8, 0.28, 0); rotor.add(blade);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.035, 0.29), blueM);
    tip.position.set(s * 5.4, 0.28, 0); rotor.add(tip);
  }
  group.add(rotor);
  return { group, rotor };
};

export const buildMine = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): MineSet => {
  const b = new Batch(), r = rng(114);
  void kit; void rays;
  // ---- materials (keys prefixed "ms" — lam() caches globally, must not collide) ----
  const grassM = lam("msGrass", () => ({ map: grass() }));
  const dirtM = lam("msDirtM", () => ({ map: dirtTex() }));
  const rockM = lam("msRockM", () => ({ map: rockTex() }));
  const stoneM = lam("msStoneM", () => ({ map: stone() }));
  const woodM = lam("msWood", () => ({ color: "#7a5a34" }));
  const woodDarkM = lam("msWoodDark", () => ({ color: "#5a4026" }));
  const woodLightM = lam("msWoodLight", () => ({ color: "#a8885a" }));
  const plankM = lam("msPlankM", () => ({ map: plankTex() }));
  const ironM = lam("msIron", () => ({ color: "#3a3a42" }));
  const leafM = lam("msLeaf", () => ({ color: "#4a8a3a" }));
  const trunkM = lam("msTrunk", () => ({ color: "#6a4a2a" }));
  const hillM = lam("msHill", () => ({ color: "#4a7a3c" }));
  const goldM = new THREE.MeshStandardMaterial({ color: "#e8b820", metalness: 0.9, roughness: 0.25, emissive: "#6a4a00", emissiveIntensity: 0.5 });

  const strut = (p1: [number, number, number], p2: [number, number, number], rad: number, mat: THREE.Material) => {
    const a = new THREE.Vector3(...p1), c = new THREE.Vector3(...p2);
    const dir = c.clone().sub(a), len = dir.length();
    const geo = new THREE.CylinderGeometry(rad, rad, len, 6);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    const m = new THREE.Matrix4().compose(a.clone().add(c).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
    b.add(geo, mat, m);
  };

  // ================= GROUND =================
  b.add(boxGeo(V(-160, -0.5, -160), V(160, -0.02, 160), 8), grassM);
  b.add(boxGeo(V(-25, -0.02, 5), V(25, 0.06, 7.5), 5), dirtM); // dirt road
  b.add(boxGeo(V(-13, -0.02, 7), V(-3, 0.05, 14), 5), dirtM); // office dirt patch
  b.add(boxGeo(V(3, -0.02, 5.5), V(8, 0.05, 9.5), 5), dirtM); // sample-area dirt patch
  b.add(boxGeo(V(10, -0.02, -7), V(24, 0.05, 7), 5), dirtM); // helipad clearing
  // helipad ring (painted circle, flat on the dirt)
  {
    const ringGeo = new THREE.TorusGeometry(4.5, 0.18, 6, 40).rotateX(Math.PI / 2);
    b.add(ringGeo, lam("msHeliRing", () => ({ color: "#f7f5ee" })), M(17, 0.07, 0));
  }

  // ---- grass tufts (HARUS BANYAK): DENSE clusters of tapered, leaning
  // blades (3 greens) along the road edges, the mouth, the tables, the
  // helipad rim and the S18 finale foreground.
  {
    const bladeGeo = new THREE.ConeGeometry(0.03, 1, 5).translate(0, 0.5, 0);
    const bladeMats = [
      lam("msBlade", () => ({ color: "#6fb84a" })),
      lam("msBlade2", () => ({ color: "#8fd45a" })),
      lam("msBlade3", () => ({ color: "#6fbf4a" })),
    ];
    const tuft = (x: number, z: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const bx = x + (r() - 0.5) * 0.3, bz = z + (r() - 0.5) * 0.3;
        const s = 0.28 + r() * 0.22;
        const m = new THREE.Matrix4().makeRotationY(r() * 6.28)
          .multiply(new THREE.Matrix4().makeRotationX((r() - 0.5) * 0.7))
          .multiply(new THREE.Matrix4().makeRotationZ((r() - 0.5) * 0.7));
        m.setPosition(bx, 0, bz);
        m.scale(new THREE.Vector3(s * (0.8 + r() * 0.5), s, s * (0.8 + r() * 0.5)));
        b.add(bladeGeo, bladeMats[Math.floor(r() * 3)], m);
      }
    };
    const zones: [number, number, number, number, number][] = [
      [-25, 25, 7.6, 9.2, 150], [-25, 25, 3.6, 4.8, 120],
      [-6, 6, -3.5, -1, 90], [3, 9, 9.6, 11, 70], [-13, -3, 14.2, 15.5, 80],
      [9, 25, -7.5, -6, 60], [9, 25, 7, 8.5, 60],
      [-8, 10, 4, 8, 70], // S18 finale foreground (dense, in front of the camera)
      [-30, 30, 15, 17, 100],
    ];
    for (const [x0, x1, z0, z1, n] of zones) {
      for (let i = 0; i < n; i++) tuft(x0 + r() * (x1 - x0), z0 + r() * (z1 - z0), 8 + Math.floor(r() * 4));
    }
    // ferns near the tunnel mouth: tall fronds (flattened cones, 2 greens)
    const fernM = lam("msFern", () => ({ color: "#2f7a2a" }));
    const fernM2 = lam("msFern2", () => ({ color: "#4a9a3a" }));
    for (let i = 0; i < 26; i++) {
      const fx = (r() < 0.5 ? -1 : 1) * (4.5 + r() * 2.5), fz = -3.5 + r() * 2;
      for (let k = 0; k < 5; k++) {
        const frond = new THREE.ConeGeometry(0.09, 1.1 + r() * 0.5, 5);
        frond.translate(0, 0.55, 0);
        const m = new THREE.Matrix4().makeRotationY((k / 5) * Math.PI * 2 + r())
          .multiply(new THREE.Matrix4().makeRotationX(0.5 + r() * 0.3));
        m.setPosition(fx + (r() - 0.5) * 0.4, 0, fz + (r() - 0.5) * 0.4);
        b.add(frond, k % 2 ? fernM : fernM2, m);
      }
    }
  }
  // ---- rocks (HARUS BANYAK): flattened grey boulders at the field edges + pit ----
  for (let i = 0; i < 26; i++) {
    const x = (r() - 0.5) * 120, z = -14 - r() * 16;
    const s = 0.25 + r() * 0.55;
    b.add(new THREE.SphereGeometry(0.5, 10, 8), rockM,
      new THREE.Matrix4().compose(V(x, 0.05, z), new THREE.Quaternion(), V(s, s * 0.6, s)));
  }
  for (let i = 0; i < 14; i++) {
    const x = -12 + r() * 24, z = 12 + r() * 4;
    const s = 0.15 + r() * 0.3;
    b.add(new THREE.SphereGeometry(0.5, 10, 8), rockM,
      new THREE.Matrix4().compose(V(x, 0.02, z), new THREE.Quaternion(), V(s, s * 0.55, s)));
  }

  // ================= OPEN-PIT BENCHES (hill north, z -22..-36) =================
  // 3 terraced rock benches (ref 01: benches ~10-15 m tall, stepped walls,
  // not vertical) + a dirt switchback road + the hill mass behind.
  for (let i = 0; i < 3; i++) {
    const z0 = -24 - i * 4, top = 2.5 * (i + 1);
    b.add(boxGeo(V(-22, 0, z0 - 4), V(22, top, z0), 4), i % 2 ? rockM : stoneM);
    b.add(boxGeo(V(-22, top - 0.15, z0 - 0.1), V(22, top, z0 + 0.1)), dirtM); // bench-top dirt road strip
    // bench face: darker seam under each step edge
    b.add(boxGeo(V(-22, top - 0.5, z0 - 0.06), V(22, top - 0.35, z0 + 0.06)), woodDarkM);
  }
  b.add(new THREE.SphereGeometry(1, 20, 12), hillM,
    new THREE.Matrix4().compose(V(0, -0.5, -64), new THREE.Quaternion(), V(55, 55 * 0.19, 30)));
  b.add(new THREE.SphereGeometry(1, 20, 12), hillM,
    new THREE.Matrix4().compose(V(-45, -0.5, -48), new THREE.Quaternion(), V(30, 30 * 0.2, 15)));
  b.add(new THREE.SphereGeometry(1, 20, 12), hillM,
    new THREE.Matrix4().compose(V(45, -0.5, -48), new THREE.Quaternion(), V(30, 30 * 0.2, 15)));

  // ================= TUNNEL (z -4..-22, x -3.5..3.5, 3.4 m high) =================
  // floor (rock, +0.06 above the grass), walls + ceiling (stone texture,
  // tiled 4 m so the rock grains stay square), end wall (dark, deep).
  b.add(boxGeo(V(-3.5, -0.02, -22), V(3.5, 0.06, -4), 4), dirtM);
  b.add(boxGeo(V(-4.2, 0, -22), V(-3.5, 3.4, -4), 4), rockM); // west wall
  b.add(boxGeo(V(3.5, 0, -22), V(4.2, 3.4, -4), 4), rockM); // east wall
  b.add(boxGeo(V(-4.2, 3.0, -22), V(4.2, 3.4, -4), 4), rockM); // ceiling
  b.add(boxGeo(V(-4.2, 0, -22.6), V(4.2, 3.4, -22), 4), lam("msTunnelEnd", () => ({ color: "#3a2e24" }))); // deep end (dark)
  // mouth frame: stone pillars + wooden lintel at z -4
  b.add(boxGeo(V(-4.6, 0, -4.6), V(-3.9, 3.8, -3.8), 2), stoneM);
  b.add(boxGeo(V(3.9, 0, -4.6), V(4.6, 3.8, -3.8), 2), stoneM);
  b.add(boxGeo(V(-4.6, 3.4, -4.6), V(4.6, 3.9, -3.8), 2), woodDarkM);
  // timber supports every 2 m (ref 02: posts + lintel beams, ~1-1.5 m apart)
  for (let z = -5; z >= -21; z -= 2) {
    b.add(boxGeo(V(-3.3, 0, z - 0.12), V(-3.05, 2.8, z + 0.12)), woodM);
    b.add(boxGeo(V(3.05, 0, z - 0.12), V(3.3, 2.8, z + 0.12)), woodM);
    b.add(boxGeo(V(-3.3, 2.65, z - 0.12), V(3.3, 2.9, z + 0.12)), woodDarkM);
  }
  // rails (steel, x +-0.6) + sleepers every 0.9 m
  for (const xr of [-0.6, 0.6]) {
    b.add(boxGeo(V(xr - 0.04, 0.06, -20), V(xr + 0.04, 0.14, -4.5)), ironM);
  }
  for (let z = -20; z <= -4.5; z += 0.9) {
    b.add(boxGeo(V(-0.95, 0.02, z - 0.09), V(0.95, 0.08, z + 0.09)), woodDarkM);
  }
  // hanging lamps every ~6 m: cord + warm bulb (emissive) — world.ts adds the
  // point light; the bulbs themselves glow via emissive material.
  const lamps = new THREE.Group();
  {
    const bulbM = new THREE.MeshStandardMaterial({ color: "#ffd9a0", emissive: "#ff9a2a", emissiveIntensity: 2.2 });
    const cageM = lam("msLampCage", () => ({ color: "#2a2018" }));
    for (const lz of [-6, -12, -18]) {
      const lamp = new THREE.Group();
      lamp.position.set(0, 2.6, lz);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6), cageM);
      cord.position.y = 0.2; lamp.add(cord);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), bulbM);
      lamp.add(bulb);
      const cage = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.015, 6, 12), cageM);
      cage.rotation.x = Math.PI / 2; cage.position.y = -0.05; lamp.add(cage);
      lamps.add(lamp);
    }
  }
  root.add(lamps);
  // mine cart on the rails (wooden tub + iron wheels + frame)
  const cart = new THREE.Group();
  cart.position.set(0, 0, -14);
  {
    const tubM = lam("msCartWood", () => ({ color: "#8a5a34" }));
    const tub = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 1.5), tubM);
    tub.position.y = 0.62; cart.add(tub);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 1.6), woodDarkM);
    rim.position.y = 0.92; cart.add(rim);
    // ore inside: lumpy rock pile
    for (let i = 0; i < 5; i++) {
      const lump = new THREE.Mesh(new THREE.SphereGeometry(0.16 + r() * 0.08, 8, 6), rockM);
      lump.position.set((r() - 0.5) * 0.7, 0.98, (r() - 0.5) * 1.0);
      lump.scale.y = 0.6; cart.add(lump);
    }
    for (const [wx, wz] of [[-0.6, -0.55], [0.6, -0.55], [-0.6, 0.55], [0.6, 0.55]] as const) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12).rotateX(Math.PI / 2), ironM);
      wheel.position.set(wx, 0.16, wz); cart.add(wheel);
    }
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 1.3), ironM);
    frame.position.y = 0.34; cart.add(frame);
  }
  root.add(cart);

  // ================= SAMPLE TABLE (5.5,7) =================
  const table = new THREE.Group();
  table.position.set(5.5, 0, 7);
  {
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 1.05), plankM);
    top.position.y = 0.85; table.add(top);
    for (const [lx, lz] of [[-0.75, -0.42], [0.75, -0.42], [-0.75, 0.42], [0.75, 0.42]] as const) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.1), woodDarkM);
      leg.position.set(lx, 0.42, lz); table.add(leg);
    }
    // core box: wooden tray with dividers + 3 short core pieces inside
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.3), woodLightM);
    box.position.set(-0.3, 0.95, -0.3); table.add(box);
    for (let i = 0; i < 3; i++) {
      const piece = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.28, 10).rotateZ(Math.PI / 2), stoneM);
      piece.position.set(-0.6 + i * 0.3, 1.0, -0.3); table.add(piece);
    }
    // magnifier: brass ring + glass lens, lying on the table
    const mag = new THREE.Group();
    mag.position.set(0.55, 0.92, 0.25); mag.rotation.x = -Math.PI / 2 + 0.15;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 8, 20), lam("msBrass", () => ({ color: "#c8a24a" })));
    mag.add(ring);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.085, 20),
      new THREE.MeshStandardMaterial({ color: "#cfe8f2", transparent: true, opacity: 0.4, roughness: 0.05, metalness: 0.1, side: THREE.DoubleSide }));
    mag.add(lens);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 6), woodDarkM);
    handle.position.y = -0.16; mag.add(handle);
    table.add(mag);
    // sample bags: 2 small cloth sacks + a paper map
    for (const [bx, bz] of [[0.35, -0.32], [0.62, -0.28]] as const) {
      const bag = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), lam("msBag", () => ({ color: "#c8b898" })));
      bag.scale.set(1, 1.3, 1); bag.position.set(bx, 0.98, bz); table.add(bag);
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 10), woodDarkM);
      tie.position.set(bx, 1.08, bz); tie.rotation.x = Math.PI / 2; table.add(tie);
    }
    const map = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.4),
      new THREE.MeshLambertMaterial({ map: mapTex() }));
    map.rotation.x = -Math.PI / 2; map.rotation.z = 0.2; map.position.set(-0.45, 0.905, 0.28); table.add(map);
  }
  root.add(table);

  // ---- hero props on/around the sample table (posed by world.ts) ----
  const { group: coreGold, glint: coreGlint } = buildCore(true, 1);
  coreGold.visible = false; root.add(coreGold);
  const { group: corePlain } = buildCore(false, 1);
  corePlain.visible = false; root.add(corePlain);
  const { group: coreMacro } = buildCore(true, 1.6);
  coreMacro.visible = false; root.add(coreMacro);
  // gold nugget (ref 04): irregular lumpy gold, on the table next to the core
  const nugget = new THREE.Group();
  {
    const n1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 1), goldM);
    n1.scale.set(1.3, 0.8, 1); n1.position.y = 0.05; nugget.add(n1);
    const n2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 1), goldM);
    n2.position.set(0.08, 0.03, 0.03); n2.scale.set(1.2, 0.7, 1); nugget.add(n2);
    const n3 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.04, 1), goldM);
    n3.position.set(-0.07, 0.03, -0.04); nugget.add(n3);
  }
  nugget.position.set(6.15, 0.91, 7.35); nugget.visible = false;
  root.add(nugget);
  // shotgun props (posed by world.ts: Raka's in S1, the miner's in S5)
  const shotgunRaka = buildShotgun(); shotgunRaka.visible = false; root.add(shotgunRaka);
  const shotgunMiner = buildShotgun(); shotgunMiner.visible = false; root.add(shotgunMiner);
  // gold-dust burst: ~46 small gold spheres in a cone from the muzzle to the
  // wall (world.ts scales the cone by burstAt). Two instances: S1 (east wall)
  // and S5 (west wall).
  const mkBurst = () => {
    const g = new THREE.Group();
    // solid gold-yellow (not the reflective metal goldM — that reads white
    // against the bright sky, like soap bubbles; v2 still S1).
    const burstGoldM = new THREE.MeshStandardMaterial({ color: "#f2c200", metalness: 0.2, roughness: 0.45, emissive: "#a87800", emissiveIntensity: 0.9 });
    for (let i = 0; i < 46; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.012 + r() * 0.013, 6, 5), burstGoldM);
      const a = r() * Math.PI * 2, rr = r() * 0.25, d = 0.1 + r() * 0.9;
      p.position.set(d, (r() - 0.5) * 0.25 + Math.sin(a) * rr * 0.4, Math.cos(a) * rr);
      p.layers.set(NOINK);
      g.add(p);
    }
    // a bright muzzle flash ball at the cone base (a sphere, not a disc —
    // the S1 gun stands nearly vertical, so a disc would be edge-on).
    // v3: r 0.10 + additive over bright sky bloomed into a pale balloon —
    // small + orange so it reads as a flash, not a bubble.
    const flash = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10),
      new THREE.MeshBasicMaterial({ color: "#ff9a2a", transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
    flash.position.set(0.05, 0, 0);
    flash.layers.set(NOINK);
    g.add(flash);
    g.visible = false;
    return g;
  };
  const burst = mkBurst(); root.add(burst);
  const burstMiner = mkBurst(); root.add(burstMiner);
  // gold flecks stuck in the tunnel walls after the blast (the wall "becomes
  // a gold mine"): small gold dots on the east wall (S1) + west wall (S5).
  const mkFlecks = (wallX: number, zc: number) => {
    const g = new THREE.Group();
    for (let i = 0; i < 26; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.015 + r() * 0.02, 6, 5), goldM);
      p.position.set(wallX, 0.9 + r() * 1.1, zc + (r() - 0.5) * 1.6);
      g.add(p);
    }
    g.visible = false;
    return g;
  };
  const flecks = mkFlecks(3.48, -5.5); root.add(flecks); // east wall, S1 impact
  const flecksWest = mkFlecks(-3.48, -7.5); root.add(flecksWest); // west wall, S5 impact
  // hammer (S16): handle + head, pivots at the grip (world.ts rotates it down)
  const hammer = new THREE.Group();
  {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.55, 8), woodM);
    handle.position.y = 0.27; hammer.add(handle);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.09), ironM);
    head.position.y = 0.55; hammer.add(head);
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.09, 0.09), lam("msHammerFace", () => ({ color: "#8a8a92" })));
    face.position.set(0.09, 0.55, 0); hammer.add(face);
  }
  hammer.visible = false; root.add(hammer);
  // core fragments (appear after the smash, f>=1832)
  const fragments = new THREE.Group();
  {
    for (let i = 0; i < 7; i++) {
      const frag = new THREE.Mesh(new THREE.IcosahedronGeometry(0.03 + r() * 0.03, 0), stoneM);
      frag.position.set(5.5 + (r() - 0.5) * 0.7, 0.93, 7 + (r() - 0.5) * 0.5);
      frag.rotation.set(r() * 3, r() * 3, r() * 3);
      fragments.add(frag);
      if (i < 3) {
        const gold = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 5), goldM);
        gold.position.copy(frag.position).y += 0.03;
        fragments.add(gold);
      }
    }
  }
  fragments.visible = false; root.add(fragments);
  // wedding ring + shavings (S16 insert): small gold torus + gold specks
  // falling into a sample bag.
  const ring = new THREE.Group();
  {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 8, 20), goldM);
    band.rotation.x = Math.PI / 2; ring.add(band);
  }
  ring.position.set(5.9, 0.92, 6.7); ring.visible = false; root.add(ring);
  const ringShavings = new THREE.Group();
  {
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.006 + r() * 0.006, 5, 4), goldM);
      s.position.set(5.9 + (r() - 0.5) * 0.16, 0.95 + r() * 0.12, 6.7 + (r() - 0.5) * 0.16);
      s.layers.set(NOINK);
      ringShavings.add(s);
    }
  }
  ringShavings.visible = false; root.add(ringShavings);
  // syringe (S6 insert b): barrel + plunger + needle, lying across the core
  const syringe = new THREE.Group();
  {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 10),
      new THREE.MeshStandardMaterial({ color: "#cfe8f2", transparent: true, opacity: 0.6, roughness: 0.1 }));
    barrel.rotation.z = Math.PI / 2; syringe.add(barrel);
    const goldLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.1, 8), goldM);
    goldLiquid.rotation.z = Math.PI / 2; syringe.add(goldLiquid);
    const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.001, 0.09, 6), ironM);
    needle.rotation.z = Math.PI / 2; needle.position.x = 0.12; syringe.add(needle);
    const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.07, 6), ironM);
    plunger.rotation.z = Math.PI / 2; plunger.position.x = -0.11; syringe.add(plunger);
  }
  syringe.visible = false; root.add(syringe);
  // cigarette (S6 insert c): thin white cylinder, gold dust at its tip
  const cigarette = new THREE.Group();
  {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 8),
      lam("msCig", () => ({ color: "#f7f5ee" })));
    stick.rotation.z = Math.PI / 2; cigarette.add(stick);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.02, 8), goldM);
    tip.rotation.z = Math.PI / 2; tip.position.x = 0.07; cigarette.add(tip);
    const ash = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 5), lam("msAsh", () => ({ color: "#8a8578" })));
    ash.position.set(-0.07, 0, 0); cigarette.add(ash);
  }
  cigarette.visible = false; root.add(cigarette);
  // sample bag for the ring shavings (small open cloth sack)
  const sampleBag = new THREE.Group();
  {
    const bag = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.14, 10), lam("msBag2", () => ({ color: "#c8b898" })));
    bag.position.y = 0.07; sampleBag.add(bag);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 12), woodDarkM);
    rim.position.y = 0.14; rim.rotation.x = Math.PI / 2; sampleBag.add(rim);
  }
  sampleBag.position.set(6.05, 0.9, 6.7); sampleBag.visible = false; root.add(sampleBag);

  // ================= INVESTOR OFFICE (-8,9) =================
  const officeTable = new THREE.Group();
  officeTable.position.set(-8, 0, 9);
  {
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 1.3), plankM);
    top.position.y = 0.85; officeTable.add(top);
    for (const [lx, lz] of [[-1.2, -0.55], [1.2, -0.55], [-1.2, 0.55], [1.2, 0.55]] as const) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 0.12), woodDarkM);
      leg.position.set(lx, 0.42, lz); officeTable.add(leg);
    }
    // papers: white sheets + a big map + a telephone (black box + handset)
    for (let i = 0; i < 6; i++) {
      const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4),
        lam("msPaper", () => ({ color: "#f7f5ee" })));
      paper.rotation.x = -Math.PI / 2; paper.rotation.z = (r() - 0.5) * 0.8;
      paper.position.set(-0.9 + i * 0.36, 0.915 + i * 0.002, (r() - 0.5) * 0.7);
      officeTable.add(paper);
    }
    const map = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.5),
      new THREE.MeshLambertMaterial({ map: mapTex() }));
    map.rotation.x = -Math.PI / 2; map.rotation.z = -0.15; map.position.set(0.3, 0.915, 0.1); officeTable.add(map);
    const phone = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.16), ironM);
    phone.position.set(-1.1, 0.96, 0.45); officeTable.add(phone);
    const handset = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.06), ironM);
    handset.position.set(-1.1, 1.02, 0.45); officeTable.add(handset);
  }
  root.add(officeTable);
  // chart boards (two faces: rising for S8/S9, falling for S14/S15)
  // FIX 10 Des 06:36 WIB (cacat render v1): muka grafik HARUS menghadap
  // kantor (utara, -z) — semua kamera kantor (S8 wide, S9 tracking, S15)
  // berdiri di utara papan (z < 12,5) dan melihat ke selatan. Sebelumnya
  // face di z +0,06 (menghadap selatan) sehingga yang terlihat hanya
  // punggung kotak cokelat polos: S9 4 detik penuh dinding cokelat, S8/S15
  // "pita tanah" = punggung papan. Putar grup 180° supaya face ke utara.
  const mkChart = (rising: boolean) => {
    const g = new THREE.Group();
    g.position.set(-8, 0, 12.5);
    g.rotation.y = Math.PI;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.9, 0.1), woodDarkM);
    frame.position.y = 1.6; g.add(frame);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 2.6),
      new THREE.MeshLambertMaterial({ map: chartTex(rising) }));
    face.position.set(0, 1.6, 0.06); g.add(face);
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.6, 0.12), woodDarkM);
      leg.position.set(s * 2.8, 0.8, -0.2); leg.rotation.x = 0.15; g.add(leg);
    }
    g.visible = false;
    return g;
  };
  const chartRise = mkChart(true); root.add(chartRise);
  const chartFall = mkChart(false); chartFall.rotation.z = 0.06; root.add(chartFall);
  // chairs: one upright (S8) + one tipped over (S14/S15) + scattered papers
  const mkChair = () => {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), woodM);
    seat.position.y = 0.48; g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.06), woodM);
    back.position.set(0, 0.8, -0.24); g.add(back);
    for (const [lx, lz] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]] as const) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 0.06), woodDarkM);
      leg.position.set(lx, 0.24, lz); g.add(leg);
    }
    return g;
  };
  const chairUp = mkChair(); chairUp.position.set(-6.5, 0, 10.5); root.add(chairUp);
  const chairTipped = mkChair();
  chairTipped.position.set(-9.5, 0.3, 10.8); chairTipped.rotation.z = Math.PI / 2 - 0.15; chairTipped.rotation.x = 0.2;
  chairTipped.visible = false; root.add(chairTipped);
  const scatteredPapers = new THREE.Group();
  {
    for (let i = 0; i < 10; i++) {
      const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4),
        lam("msPaper2", () => ({ color: "#f7f5ee" })));
      paper.rotation.x = -Math.PI / 2; paper.rotation.z = r() * 6.28;
      paper.position.set(-10 + r() * 4.5, 0.075, 8 + r() * 3.5);
      scatteredPapers.add(paper);
    }
  }
  scatteredPapers.visible = false; root.add(scatteredPapers);

  // ================= SOUP TABLE (1.5,9.5) — warm kitchen corner =================
  const soupTable = new THREE.Group();
  soupTable.position.set(1.5, 0, 9.5);
  {
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.09, 0.9), plankM);
    top.position.y = 0.82; soupTable.add(top);
    for (const [lx, lz] of [[-0.58, -0.38], [0.58, -0.38], [-0.58, 0.38], [0.58, 0.38]] as const) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.82, 0.09), woodDarkM);
      leg.position.set(lx, 0.41, lz); soupTable.add(leg);
    }
    // awning: 4 posts + a warm cloth roof over the table (kitchen corner)
    for (const [lx, lz] of [[-0.7, -0.5], [0.7, -0.5], [-0.7, 0.5], [0.7, 0.5]] as const) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 6), woodDarkM);
      post.position.set(lx, 0.8, lz); soupTable.add(post);
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 1.3), lam("msAwning", () => ({ color: "#c47f2a", side: THREE.DoubleSide })));
    roof.position.y = 1.65; roof.rotation.z = 0.06; soupTable.add(roof);
    // hanging warm lamp under the awning
    const bulbM = new THREE.MeshStandardMaterial({ color: "#ffd9a0", emissive: "#ff9a2a", emissiveIntensity: 2.0 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), bulbM);
    bulb.position.set(0.3, 1.45, 0); soupTable.add(bulb);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 6), ironM);
    cord.position.set(0.3, 1.56, 0); soupTable.add(cord);
  }
  root.add(soupTable);
  // soup bowl: wide bowl + orange soup surface + golden spoon resting in it
  const soupBowl = new THREE.Group();
  {
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      lam("msBowl", () => ({ color: "#2f5fb5" })));
    bowl.scale.y = 0.8; bowl.position.y = 0.1; soupBowl.add(bowl);
    const soup = new THREE.Mesh(new THREE.CircleGeometry(0.19, 18),
      lam("msSoup", () => ({ color: "#e8862a" })));
    soup.rotation.x = -Math.PI / 2; soup.position.y = 0.1; soupBowl.add(soup);
    // soup swirl: a lighter spiral line on the surface
    const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.008, 6, 20), lam("msSwirl", () => ({ color: "#f2b04a" })));
    swirl.rotation.x = Math.PI / 2; swirl.position.y = 0.105; soupBowl.add(swirl);
  }
  soupBowl.position.set(1.5, 0.87, 9.5); soupBowl.visible = false; root.add(soupBowl);
  const spoon = new THREE.Group();
  {
    const bowlPart = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), goldM);
    bowlPart.scale.set(1.3, 0.5, 1); spoon.add(bowlPart);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 6), goldM);
    handle.rotation.z = Math.PI / 2; handle.position.x = 0.13; spoon.add(handle);
  }
  spoon.position.set(1.62, 0.98, 9.42); spoon.rotation.z = -0.5; spoon.visible = false; root.add(spoon);
  // steam: soft white puffs above the bowl (world.ts animates their rise)
  const steam = new THREE.Group();
  {
    const puffM = lam("msSteam", () => ({ color: "#ffffff", transparent: true, opacity: 0.35 }));
    for (let i = 0; i < 8; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.04 + r() * 0.03, 8, 6), puffM);
      p.position.set(1.5 + (r() - 0.5) * 0.16, 1.0 + r() * 0.4, 9.5 + (r() - 0.5) * 0.16);
      p.layers.set(NOINK);
      steam.add(p);
    }
  }
  steam.visible = false; root.add(steam);

  // ================= HELICOPTER (17,0) =================
  const { group: heli, rotor } = buildHeli();
  heli.position.set(17, 0, 0); heli.rotation.y = -0.45;
  root.add(heli);
  // falling figure: a small dark stickman silhouette (far, no detail) —
  // posed by world.ts from fallAt; hidden outside S13.
  const fallingFigure = new THREE.Group();
  {
    const figM = lam("msFallFig", () => ({ color: "#1a1210" }));
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.5, 4, 8), figM);
    body.position.y = 0.35; fallingFigure.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), figM);
    head.position.y = 0.85; fallingFigure.add(head);
    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 6), figM);
      arm.position.set(s * 0.25, 0.5, 0); arm.rotation.z = s * 0.8; fallingFigure.add(arm);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.45, 6), figM);
      leg.position.set(s * 0.08, -0.15, 0); leg.rotation.z = s * 0.2; fallingFigure.add(leg);
    }
  }
  fallingFigure.visible = false; root.add(fallingFigure);

  // ---- layered trees + bushes (NOT "ball on a stick": forked trunk + 3-5
  // stacked canopy blobs in 3 DIFFERENT greens, offset so the crown reads
  // as layered foliage). Kalimantan emergents: 8-14 m tall.
  {
    const leafMats = [
      lam("msLeaf1", () => ({ color: "#2f6a24" })),
      lam("msLeaf2", () => ({ color: "#4a8a34" })),
      lam("msLeaf3", () => ({ color: "#6aa844" })),
    ];
    const mkTree = (tx: number, tz: number, h: number, ty = 0) => {
      const tree = new THREE.Group();
      tree.position.set(tx, ty, tz);
      const s = h / 6;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.26 * s, 3.4 * s, 8), trunkM);
      trunk.position.y = 1.7 * s; tree.add(trunk);
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * s, 0.14 * s, 1.6 * s, 6), trunkM);
      branch.position.set(0.5 * s, 3.0 * s, 0); branch.rotation.z = -0.5; tree.add(branch);
      const branch2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * s, 0.12 * s, 1.4 * s, 6), trunkM);
      branch2.position.set(-0.45 * s, 2.9 * s, 0.2 * s); branch2.rotation.z = 0.55; tree.add(branch2);
      const blobs: [number, number, number, number, number][] = [
        [0, 4.2, 0, 1.15, 0], [-0.8, 4.9, 0.3, 0.85, 1], [0.8, 5.0, -0.3, 0.8, 2],
        [0, 5.6, 0, 0.7, 1], [-0.45, 3.8, -0.45, 0.75, 2], [0.5, 3.9, 0.45, 0.7, 0],
        [0, 4.6, 0.6, 0.55, 1],
      ];
      for (const [bx, by, bz, br, mi] of blobs) {
        const blob = new THREE.Mesh(new THREE.SphereGeometry(br * s, 12, 9), leafMats[mi]);
        blob.scale.set(1.15, 0.8, 1.15);
        blob.position.set(bx * s, by * s, bz * s);
        tree.add(blob);
      }
      root.add(tree);
    };
    const treeSpots: [number, number, number, number?][] = [
      // south band (behind the tables/office, the S2/S8/S18 background)
      [-28, 22, 9], [-18, 24, 11], [-8, 23, 8], [2, 24, 12], [12, 22, 9], [22, 24, 10], [30, 22, 8],
      [-34, 28, 10], [-24, 30, 12], [-12, 29, 9], [0, 30, 13], [12, 29, 10], [24, 30, 11], [34, 28, 9],
      // north band (on the hill slope, the S13/S18 skyline — base y on the hill)
      [-30, -40, 12, 4], [-15, -42, 14, 5], [0, -41, 12, 5], [15, -42, 13, 5], [30, -40, 11, 4],
      // east + west flanks
      [28, -12, 10], [32, 4, 12], [28, 14, 9], [-30, -12, 11], [-34, 2, 10], [-28, 12, 9],
      [36, -20, 12], [-38, -20, 11], [40, 10, 10], [-40, 8, 12],
      // a few near the helipad clearing rim (never ON the pad)
      [24, -6, 9], [10, -6, 10], [24, 6, 8], [12, 6, 9],
    ];
    for (const [tx, tz, th, ty] of treeSpots) mkTree(tx, tz, th, ty ?? 0);
    // bushes: 3 blobs in 2 greens, low and wide
    const bushSpots: [number, number][] = [
      [-14, 16], [8, 16], [18, 14], [-20, 12], [26, 10], [-26, 6], [6, -2], [-6, 13],
      [12, -8], [-12, -2], [30, -4], [-32, -4], [20, 12], [-4, 18],
      // tall mid-ground bushes (S15 background, z 15-18: break up the wide
      // flat brown ground band behind the office table)
      [-11, 16.5], [-1, 17.5], [-6, 15.5],
    ];
    for (const [bx, bz] of bushSpots) {
      const bush = new THREE.Group();
      bush.position.set(bx, 0, bz);
      const tall = bz >= 15.5 && bz <= 18;
      const blobs: [number, number, number, number][] = tall
        ? [[0, 0.7, 0, 0.9], [-0.6, 0.55, 0.2, 0.65], [0.6, 0.6, -0.2, 0.68], [0, 1.2, 0, 0.55]]
        : [[0, 0.35, 0, 0.55], [-0.4, 0.28, 0.15, 0.4], [0.4, 0.3, -0.15, 0.42]];
      for (const [ox, oy, oz, br] of blobs) {
        const blob = new THREE.Mesh(new THREE.SphereGeometry(br, 10, 8), leafMats[1]);
        blob.scale.set(1.3, 0.75, 1.3);
        blob.position.set(ox, oy, oz);
        bush.add(blob);
      }
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), leafMats[2]);
      top.scale.set(1.2, 0.7, 1.2); top.position.set(0.1, 0.55, 0); bush.add(top);
      root.add(bush);
    }
  }

  b.build(root);
  // shadows: batched meshes already cast; give the direct groups shadows too
  // — except transparent things (dust, glass, steam) which must never cast.
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const mat = m.material as THREE.Material;
    m.castShadow = !(mat as THREE.MeshLambertMaterial).transparent;
    m.receiveShadow = true;
  });
  // the gold bursts / steam / glints must NOT cast (tiny + transparent).
  for (const g of [burst, burstMiner, steam, coreGlint]) {
    g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.castShadow = false; });
  }
  const fire = new THREE.Group();
  const embers = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), lam("msDust", () => ({ color: "#b89a6a", transparent: true, opacity: 0.28 })));
  root.add(fire);
  // dust clouds (compat field: reused as the tunnel-dust group)
  const dustClouds = new THREE.Group();
  {
    const puffM = lam("msDustP", () => ({ color: "#c2a878", transparent: true, opacity: 0.10 }));
    for (let i = 0; i < 40; i++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.03 + r() * 0.04, 8, 6), puffM);
      p.position.set((r() - 0.5) * 5, 0.08 + r() * 1.2, -8 + (r() - 0.5) * 6);
      p.scale.y = 0.4;
      p.layers.set(NOINK);
      dustClouds.add(p);
    }
  }
  dustClouds.visible = false;
  root.add(dustClouds);
  return {
    fire, flames: [], embers, grassMats: [],
    table, officeTable, soupTable, chartRise, chartFall,
    coreGold, corePlain, coreMacro, coreGlint,
    shotgunRaka, shotgunMiner, burst, burstMiner, flecks, flecksWest,
    nugget, heli, rotor, fallingFigure, hammer, fragments,
    ring, ringShavings, syringe, cigarette, sampleBag,
    soupBowl, spoon, steam, cart, lamps,
    chairUp, chairTipped, scatteredPapers,
    dustClouds, lanternGlow: [],
  };
};
