// Static scenery for Video 91 — "The Scientist's Insane Time Test".
// FOUR zones in ONE world (cameras never leave it, hard cuts only):
// - ICE CAVE 1962 (x -8..8, z -12..10): blue layered ice walls, stalactites,
//   rock floor, cave mouth arch at z=8 (opening x -3..3), descent shaft at
//   (0, z 6) with a rope from a ledge y 8 to the floor. Refs:
//   scarasson-cave-diagram.png (shaft -130 m), ice-cave-blue-person.jpg +
//   ice-cave-blue-stream.jpg (blue layered ice), cave-mouth-alps.jpg +
//   cave-entrance-mountainside.jpg (mouth), sunlight-cave-beam.jpg.
// - CAMP (x -5..4, z -8..2): tent (ref cave-camp-tents.jpg), sleeping bag,
//   folding table + field telephone EE-8 (ref field-telephone-ee8.jpg) +
//   logbook, carbide lamp (ref carbide-lamp-alone.png), camp chair,
//   ice boulders, drips, stalactites. Warm lamp vs cold blue ice.
// - SURFACE (x -8..8, z 12..26): daylight, Tim's tent, Alps backdrop
//   (cones + snow caps), blue sky. Ref geologist-1960s-fieldwork.jpg.
// - TEXAS 1972 (x 14..26, z -6..6): red-earth floor, warm glowing tent
//   (ref cabinet-siffre-001.jpg), sleeping area + electrode rig
//   (ref siffre-reading-plato-electrodes.jpg), 48-hour dial above.
// - EXIT (z 8..18): sunlit rock apron, 3 tripod cameras, Alps behind.
// Anti-flicker: floor/wall planes sit 0.05-0.1 m apart, never coplanar.
// Camera safety: no tall prop within 5 m of any camera path (cameras stay
// south of their subjects, looking north — the back wall is at z=-12,
// the Texas backdrop at x=26, the Alps wall at z=26).
import * as THREE from "three";
import { Batch, V, lam, boxGeo, Kit, Ray } from "./build";
import { rng, planks } from "./paint";

export type ScientistSet = {
  fire: THREE.Group; flames: THREE.Mesh[]; embers: THREE.Mesh;
  grassMats: THREE.MeshLambertMaterial[];
};
export type RandomSet = ScientistSet;
const M = (x: number, y: number, z: number, ry = 0) =>
  new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
const T = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);

export const buildScientist = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): ScientistSet => {
  const b = new Batch(), r = rng(91);
  void kit; void rays;
  // ---- materials (keys prefixed "st" — lam() caches globally, must not
  // collide with other videos' keys) ----
  const groundM = lam("stGround", () => ({ color: "#3a3f4a" }));
  const rockM = lam("stRock", () => ({ color: "#5a5f6e" }));
  const rockDarkM = lam("stRockDark", () => ({ color: "#33363f" }));
  const rockLightM = lam("stRockLight", () => ({ color: "#7a7f8e" }));
  const iceM = lam("stIce", () => ({ color: "#7fb8e8" }));
  const iceDeepM = lam("stIceDeep", () => ({ color: "#3a7ab8" }));
  const icePaleM = lam("stIcePale", () => ({ color: "#b8dcf5" }));
  const iceWhiteM = lam("stIceWhite", () => ({ color: "#dceefb" }));
  const snowM = lam("stSnow", () => ({ color: "#eef4fb" }));
  const floorM = lam("stFloor", () => ({ color: "#4a4f5e" }));
  const woodM = lam("stWood", () => ({ color: "#6a4a2a" }));
  const woodDarkM = lam("stWoodDark", () => ({ color: "#4a3220" }));
  const tentM = lam("stTent", () => ({ color: "#e86a2a" })); // orange tent (ref cave-camp-tents.jpg)
  const tentM2 = lam("stTent2", () => ({ color: "#c8501a" }));
  const tentGlowM = lam("stTentGlow", () => ({ color: "#ffb35e" }));
  const bagM = lam("stBag", () => ({ color: "#2a6a8a" }));
  const bagDarkM = lam("stBagDark", () => ({ color: "#1a4a62" }));
  const phoneM = lam("stPhone", () => ({ color: "#8a6a42" })); // EE-8 leather case (ref)
  const phoneDarkM = lam("stPhoneDark", () => ({ color: "#5a4226" }));
  const brassM = lam("stBrass", () => ({ color: "#c8a24a" }));
  const lampM = lam("stLamp", () => ({ color: "#3a3a42" }));
  const lampGlowM = lam("stLampGlow", () => ({ color: "#ffd98a" }));
  const paperM = lam("stPaper", () => ({ color: "#fdf8ec" }));
  const redM = lam("stRed", () => ({ color: "#d21f26" }));
  const chairM = lam("stChair", () => ({ color: "#7a5a34" }));
  const chairDarkM = lam("stChairDark", () => ({ color: "#3a2a1a" }));
  const ropeM = lam("stRope", () => ({ color: "#c8b898" }));
  const packM = lam("stPack", () => ({ color: "#5a6a3a" }));
  const packDarkM = lam("stPackDark", () => ({ color: "#3a4a26" }));
  const redEarthM = lam("stRedEarth", () => ({ color: "#8a5a3a" })); // Texas red earth
  const redEarthDarkM = lam("stRedEarthDark", () => ({ color: "#6a4226" }));
  const texTentM = lam("stTexTent", () => ({ color: "#d9a05a" })); // Texas canvas tent
  const texTentGlowM = lam("stTexTentGlow", () => ({ color: "#ffcf7a" }));
  const skyM = lam("stSky", () => ({ color: "#7fb2e0" }));
  const mtnM = lam("stMtn", () => ({ color: "#6a7a8a" }));
  const mtnSnowM = lam("stMtnSnow", () => ({ color: "#f2f6fb" }));
  const tripodM = lam("stTripod", () => ({ color: "#2a2a30" }));
  const camBodyM = lam("stCamBody", () => ({ color: "#1a1a22" }));
  const lensM = lam("stLens", () => ({ color: "#3a5a7a" }));
  const calM = lam("stCal", () => ({ color: "#f4efe2" }));
  const dialM = lam("stDial", () => ({ color: "#e8e0c8" }));

  // ---- ground plane under all zones (no void strip between them) ----
  b.add(boxGeo(V(-20, -0.1, -30), V(30, -0.02, 40)), groundM);

  // ================= ICE CAVE =================
  // rock floor (y=0.02 top skin, above the base plane)
  b.add(boxGeo(V(-8, -0.5, -12), V(8, 0.0, 10), 4), floorM);
  b.add(boxGeo(V(-8, 0.0, -12), V(8, 0.02, 10), 4), floorM);
  // back wall z=-12 (calendar hangs here) + side walls x=±8
  b.add(boxGeo(V(-8, 0, -12.3), V(8, 9, -12.0)), rockDarkM);
  b.add(boxGeo(V(-8.3, 0, -12), V(-8.0, 9, 10)), rockM);
  b.add(boxGeo(V(8.0, 0, -12), V(8.3, 9, 10)), rockM);
  // layered ice on the back wall: 3 horizontal blue bands (ref ice-cave-blue-stream.jpg)
  for (let i = 0; i < 3; i++) {
    const y0 = 0.5 + i * 2.2;
    b.add(boxGeo(V(-7.9, y0, -11.98), V(7.9, y0 + 1.9, -11.9)),
      i % 2 === 0 ? iceDeepM : iceM);
  }
  // ice wall panels on the side walls (layered blue, jutting out at angles)
  for (let i = 0; i < 5; i++) {
    const z0 = -10 + i * 4;
    b.add(boxGeo(V(-7.98, 0.4 + (i % 2) * 0.6, z0), V(-7.6, 5.5 - (i % 3) * 0.7, z0 + 2.6)), i % 2 ? iceM : iceDeepM);
    b.add(boxGeo(V(7.6, 0.4 + ((i + 1) % 2) * 0.6, z0 + 1), V(7.98, 5.2 - (i % 2) * 0.8, z0 + 3.4)), i % 2 ? iceDeepM : icePaleM);
  }
  // cave mouth arch at z=8: two rock pillars + lintel, opening x -3..3, h 4.2
  b.add(boxGeo(V(-8, 0, 7.7), V(-3, 7, 8.3)), rockM);
  b.add(boxGeo(V(3, 0, 7.7), V(8, 7, 8.3)), rockM);
  b.add(boxGeo(V(-3, 4.2, 7.7), V(3, 7, 8.3)), rockDarkM);
  // ice rim around the mouth opening (pale blue, dripping edge)
  b.add(boxGeo(V(-3.1, 4.0, 7.6), V(3.1, 4.35, 8.4)), icePaleM);
  for (let i = 0; i < 6; i++) {
    const x = -2.5 + i * 1.0;
    b.add(new THREE.ConeGeometry(0.12, 0.5 + (i % 3) * 0.25, 8), iceWhiteM,
      new THREE.Matrix4().makeRotationX(Math.PI).setPosition(x, 3.9, 8.0));
  }
  // ---- descent shaft at (0, z 6): ice walls + rope + ledge ----
  // NO side slabs flanking the rope (FIX stills-v1 6 Des): the two ice
  // slabs at x ±2.2, z 4..8, h 0..9 blocked EVERY camera near the shaft —
  // the S9 camera (az -15) sat 1.3 m from the west slab, which filled the
  // left half of the frame and hid SIFFRE's left half, and they would block
  // the S2 side camera too. The shaft reads fine without them: rope +
  // north wall + ledge + the cave itself. The north shaft wall stays (it
  // is behind SIFFRE's S9 position, 0.6 m clear of him).
  b.add(boxGeo(V(-2.4, 0, 3.7), V(2.4, 9, 4.0)), iceDeepM); // north shaft wall
  // ledge the rope hangs from (rock slab at y 7.5-8, z 5.5-6.5)
  b.add(boxGeo(V(-1.2, 7.5, 5.4), V(1.2, 8.0, 6.6)), rockM);
  // THE ROPE: vertical, x 0, z 6, y 0..7.8 — SIFFRE slides down it in S2
  b.add(new THREE.CylinderGeometry(0.035, 0.035, 7.8, 8), ropeM, M(0, 3.9, 6.0));
  // rope coil at the floor (SIFFRE's spare rope)
  for (let i = 0; i < 3; i++) {
    b.add(new THREE.TorusGeometry(0.28 - i * 0.05, 0.035, 6, 16), ropeM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(1.4, 0.05 + i * 0.07, 6.8));
  }
  // stalactites from the cave ceiling (y 5-6.5) — MANY, varied (ref ice cave)
  const stal = (x: number, z: number, len: number, rad: number, mat: THREE.Material) => {
    b.add(new THREE.ConeGeometry(rad, len, 8), mat,
      new THREE.Matrix4().makeRotationX(Math.PI).setPosition(x, 6.5 - len / 2, z));
  };
  stal(-5.5, -9, 1.8, 0.35, icePaleM); stal(-2.0, -10, 2.4, 0.45, iceM);
  stal(3.5, -9.5, 1.5, 0.3, iceWhiteM); stal(5.5, -7, 2.0, 0.4, iceDeepM);
  stal(-6.0, -4, 1.6, 0.32, iceM); stal(4.5, -5, 2.2, 0.42, icePaleM);
  stal(-3.5, -1, 1.4, 0.28, iceWhiteM); stal(6.0, -1, 1.9, 0.38, iceM);
  stal(-5.0, 2, 1.7, 0.34, iceDeepM); stal(2.5, 1, 1.3, 0.26, icePaleM);
  // stalagmites rising from the floor (paired with the ceiling, never floating)
  const stalag = (x: number, z: number, h: number, rad: number, mat: THREE.Material) => {
    b.add(new THREE.ConeGeometry(rad, h, 8), mat, M(x, h / 2, z));
  };
  stalag(-6.5, -8, 1.2, 0.4, iceM); stalag(5.0, -10, 1.6, 0.5, iceDeepM);
  stalag(-4.0, -6.5, 0.9, 0.32, icePaleM); stalag(6.5, -4, 1.3, 0.42, iceM);
  stalag(3.0, -8, 1.0, 0.35, iceWhiteM); stalag(-7.0, 0, 1.4, 0.45, iceDeepM);
  // ice boulders on the cave floor — MANY, round (es-puter round shapes)
  const boulder = (x: number, z: number, s: number, mat: THREE.Material) => {
    const g = new THREE.SphereGeometry(s, 12, 10);
    const m = M(x, s * 0.55, z); m.multiply(new THREE.Matrix4().makeScale(1, 0.7, 1));
    b.add(g, mat, m);
  };
  boulder(-5.5, -2, 0.55, iceM); boulder(4.0, -7, 0.7, iceDeepM); boulder(-1.5, -9, 0.5, icePaleM);
  boulder(6.0, 2, 0.6, iceM); boulder(-6.8, 4, 0.8, rockM); boulder(3.5, 3, 0.45, rockLightM);
  boulder(-3.0, 6, 0.5, iceWhiteM); boulder(5.5, 5, 0.65, rockM); boulder(1.0, -11, 0.6, iceDeepM);
  boulder(-7.2, -11, 0.7, rockDarkM);
  // rock boulders too (grey, contrast with the blue ice)
  boulder(-4.5, -10.5, 0.6, rockM); boulder(7.0, -8, 0.55, rockLightM); boulder(2.0, 5.5, 0.5, rockDarkM);
  // S3 foreground floor (the wide camp shot's lower half was bare dark floor
  // in stills-v1/v2): two low boulders ON the S3 camera's axis (from
  // (-3.2,3.8) toward (0,-3) the axis passes x -4.2..-4.8 at z 0..1.5 — the
  // first attempt at (-2.0,1.2)/(1.5,1.0) missed the frustum entirely).
  boulder(-4.2, 1.5, 0.4, iceM); boulder(-4.8, 0.2, 0.35, rockLightM);
  // drips: small pale ice cones on the floor under stalactites + a melt pool
  b.add(new THREE.CylinderGeometry(0.9, 1.1, 0.06, 16), icePaleM, M(-2.0, 0.05, -8.5));
  b.add(new THREE.CylinderGeometry(0.6, 0.75, 0.06, 14), iceWhiteM, M(4.5, 0.05, -3.5));

  // ================= CAMP =================
  // tent at (-3.2,-5): orange A-frame (ref cave-camp-tents.jpg) — two sloped
  // panels + ridge pole + guy ropes, door facing south (+z)
  {
    const tx = -3.2, tz = -5;
    const left = boxGeo(V(-1.1, 0, -0.9), V(0, 0.08, 0.9));
    const ml = new THREE.Matrix4().makeRotationZ(0.85).setPosition(tx - 0.55, 0.75, tz);
    b.add(left, tentM, ml);
    const right = boxGeo(V(0, 0, -0.9), V(1.1, 0.08, 0.9));
    const mr = new THREE.Matrix4().makeRotationZ(-0.85).setPosition(tx + 0.55, 0.75, tz);
    b.add(right, tentM2, mr);
    b.add(boxGeo(V(tx - 1.05, 0, -0.95), V(tx + 1.05, 0.06, -0.85)), tentM2); // back panel
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 6), woodDarkM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(tx, 1.45, tz));
    // guy ropes to pegs
    for (const [gx, gz] of [[-1.6, -0.9], [1.6, -0.9], [-1.6, 0.9], [1.6, 0.9]] as const) {
      b.add(new THREE.CylinderGeometry(0.012, 0.012, 1.1, 4), ropeM,
        new THREE.Matrix4().makeRotationZ(gx < 0 ? 0.7 : -0.7).setPosition(tx + gx * 0.75, 0.6, tz + gz * 0.75));
    }
    // door flap (open, dark inside)
    b.add(boxGeo(V(tx - 0.35, 0.02, 0.86), V(tx + 0.35, 0.9, 0.95)), tentM2);
  }
  // sleeping bag beside the tent (blue, lumpy — ref cave-bivouac-tents.jpg)
  {
    const sg = new THREE.SphereGeometry(0.45, 12, 8);
    const m = M(-1.6, 0.22, -5.2); m.multiply(new THREE.Matrix4().makeScale(1.6, 0.55, 1));
    b.add(sg, bagM, m);
    b.add(new THREE.SphereGeometry(0.3, 10, 8), bagDarkM, M(-1.6, 0.32, -4.3));
  }
  // ---- folding table at (1.6,-3): top + 4 legs + field phone + logbook ----
  b.add(boxGeo(V(0.9, 0.72, -3.6), V(2.3, 0.78, -2.4)), woodM);
  for (const [lx, lz] of [[1.0, -3.5], [2.2, -3.5], [1.0, -2.5], [2.2, -2.5]] as const) {
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 6), woodDarkM, M(lx, 0.36, lz));
  }
  // field telephone EE-8 on the table (ref field-telephone-ee8.jpg): leather
  // box + handset cradle + crank on the side + coiled cord to the wall
  b.add(boxGeo(V(1.75, 0.78, -3.3), V(2.2, 1.05, -2.85)), phoneM);
  b.add(boxGeo(V(1.8, 1.05, -3.25), V(2.15, 1.12, -2.9)), phoneDarkM); // handset
  b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 10), brassM,
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(2.22, 0.92, -3.05)); // crank
  for (let i = 0; i < 4; i++) {
    b.add(new THREE.TorusGeometry(0.045, 0.01, 6, 12), phoneDarkM, M(1.72, 0.8, -2.95 + i * 0.06));
  }
  // logbook open on the table (white pages + dark cover)
  b.add(boxGeo(V(1.0, 0.78, -3.35), V(1.55, 0.81, -2.95)), paperM);
  b.add(boxGeo(V(0.98, 0.77, -3.37), V(1.57, 0.79, -2.93)), woodDarkM);
  b.add(boxGeo(V(1.26, 0.81, -3.35), V(1.28, 0.83, -2.95)), woodDarkM); // spine
  // carbide lamp hanging above the table (ref carbide-lamp-alone.png):
  // metal cylinder + reflector dish + hook; the warm point light in world.ts
  // sits here (lampAt) — the lamp is the cave's warm heart.
  b.add(new THREE.CylinderGeometry(0.09, 0.11, 0.22, 10), lampM, M(1.6, 2.0, -3.0));
  b.add(new THREE.ConeGeometry(0.16, 0.12, 10), brassM,
    new THREE.Matrix4().makeRotationX(Math.PI).setPosition(1.6, 1.86, -3.0));
  b.add(new THREE.SphereGeometry(0.07, 10, 8), lampGlowM, M(1.6, 1.8, -3.0));
  b.add(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 6), ropeM, M(1.6, 2.35, -3.0));
  // second carbide lamp on a rock near the tent (warm pool of light)
  b.add(new THREE.CylinderGeometry(0.09, 0.11, 0.22, 10), lampM, M(-4.6, 0.35, -3.2));
  b.add(new THREE.SphereGeometry(0.07, 10, 8), lampGlowM, M(-4.6, 0.5, -3.2));
  b.add(boxGeo(V(-4.9, 0.02, -3.5), V(-4.3, 0.25, -2.9)), rockM);
  // ---- camp chair at (0.5,-2.2): seat + back NORTH of the sitter + 4 legs
  // (sitter faces SOUTH; the back never blocks his face from the cameras)
  b.add(boxGeo(V(0.22, 0.45, -2.45), V(0.78, 0.52, -1.95)), chairM);
  b.add(boxGeo(V(0.18, 0.52, -2.5), V(0.82, 1.25, -2.42)), chairM);
  for (const [lx, lz] of [[0.26, -2.4], [0.74, -2.4], [0.26, -2.0], [0.74, -2.0]] as const) {
    b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.45, 6), chairDarkM, M(lx, 0.225, lz));
  }
  // backpack + rope coil + food tins + canteen near the tent (HARUS BANYAK props)
  b.add(boxGeo(V(-4.6, 0.02, -5.8), V(-4.0, 0.55, -5.2)), packM);
  b.add(boxGeo(V(-4.55, 0.55, -5.75), V(-4.05, 0.62, -5.25)), packDarkM);
  for (let i = 0; i < 3; i++) {
    b.add(new THREE.TorusGeometry(0.24 - i * 0.04, 0.03, 6, 14), ropeM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(-2.2, 0.04 + i * 0.06, -6.5));
  }
  for (let i = 0; i < 4; i++) {
    b.add(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 10), brassM, M(-0.6 + i * 0.2, 0.08, -6.8));
  }
  b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.3, 10), lampM, M(0.2, 0.17, -6.5));
  // calendar board on the back wall (the Fx calendar card hangs on it, S6)
  b.add(boxGeo(V(-0.9, 1.2, -11.95), V(0.9, 2.9, -11.9)), calM);
  b.add(boxGeo(V(-0.95, 1.15, -11.97), V(0.95, 1.25, -11.88)), woodDarkM);
  // dial board: the 48-hour dial Fx hangs on a round board in Texas (built below)

  // ================= SURFACE (daylight, Tim's tent) =================
  // grassy rock apron + Tim's tent at (-4.2,21.5) + mountains backdrop z=26.
  // The tent sits 1.5 m behind Tim (-5.5, 20) so the S5b camera (north of
  // him, looking south) frames Tim + tent + Alps + sky (FIX stills-v1:
  // the old tent at (-3,18) was behind the old camera and never seen).
  b.add(boxGeo(V(-8, -0.05, 12), V(8, 0.0, 26), 4), lam("stGrass", () => ({ color: "#5a7a4a" })));
  b.add(boxGeo(V(-8, 0.0, 12), V(8, 0.03, 26), 4), lam("stGrass2", () => ({ color: "#6a8a52" })));
  {
    const tx = -4.2, tz = 21.5;
    const left = boxGeo(V(-1.1, 0, -0.9), V(0, 0.08, 0.9));
    b.add(left, tentM, new THREE.Matrix4().makeRotationZ(0.85).setPosition(tx - 0.55, 0.75, tz));
    const right = boxGeo(V(0, 0, -0.9), V(1.1, 0.08, 0.9));
    b.add(right, tentM2, new THREE.Matrix4().makeRotationZ(-0.85).setPosition(tx + 0.55, 0.75, tz));
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 6), woodDarkM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(tx, 1.45, tz));
  }
  // field phone on a crate next to Tim (-4.2, 20.6: 1.3 m east of him, in
  // the S5b frame to his left, behind him) — he holds the handset (the Fx
  // phone card sits at his hand); the crate + spare phone box ground the scene
  b.add(boxGeo(V(-4.6, 0.02, 20.4), V(-3.9, 0.5, 21.1)), woodM);
  b.add(boxGeo(V(-4.5, 0.5, 20.5), V(-4.0, 0.78, 21.0)), phoneM);
  // Alps backdrop: 5 cones with snow caps at z 24..30 + blue sky panel behind
  b.add(boxGeo(V(-14, 0, 25.5), V(14, 22, 25.8)), skyM);
  const mtn = (x: number, z: number, h: number, w: number) => {
    b.add(new THREE.ConeGeometry(w, h, 4), mtnM, M(x, h / 2, z, Math.PI / 4));
    b.add(new THREE.ConeGeometry(w * 0.38, h * 0.32, 4), mtnSnowM, M(x, h * 0.86, z, Math.PI / 4));
  };
  mtn(-9, 26.5, 16, 7); mtn(-3, 27.5, 20, 8); mtn(3.5, 26.5, 17, 7); mtn(9, 27.5, 14, 6); mtn(0, 28.5, 22, 9);
  // alpine rocks + pine trees flanking the surface area (HARUS BANYAK)
  boulder(-6.5, 13, 0.7, rockM); boulder(6.0, 13.5, 0.6, rockLightM); boulder(5.0, 20, 0.8, rockM);
  const pine = (x: number, z: number, h: number) => {
    b.add(new THREE.CylinderGeometry(0.12, 0.16, h * 0.3, 8), woodDarkM, M(x, h * 0.15, z));
    for (let i = 0; i < 3; i++) {
      b.add(new THREE.ConeGeometry(0.9 - i * 0.2, h * 0.35, 8), lam(`stPine${i}`, () => ({ color: "#2e6b2e" })),
        M(x, h * (0.35 + i * 0.25), z));
    }
  };
  pine(-6.5, 21, 3.2); pine(6.8, 22, 3.6); pine(-7.0, 16, 2.8); pine(7.2, 17, 3.0);

  // ================= TEXAS 1972 (x 14..26) =================
  // red-earth floor + warm canvas tent + sleeping area + electrode rig
  b.add(boxGeo(V(14, -0.05, -6), V(26, 0.0, 6), 4), redEarthM);
  b.add(boxGeo(V(14, 0.0, -6), V(26, 0.03, 6), 4), redEarthDarkM);
  // Texas back wall x=26 + side walls z=±6 (warm rock, not ice)
  b.add(boxGeo(V(25.7, 0, -6), V(26.0, 7, 6)), rockDarkM);
  b.add(boxGeo(V(14, 0, -6.3), V(26, 7, -6.0)), rockM);
  b.add(boxGeo(V(14, 0, 6.0), V(26, 7, 6.3)), rockM);
  // warm glowing tent at (20,-4) (ref cabinet-siffre-001.jpg: tent lit by a bulb)
  {
    const tx = 20, tz = -4;
    const left = boxGeo(V(-1.2, 0, -1.0), V(0, 0.08, 1.0));
    b.add(left, texTentGlowM, new THREE.Matrix4().makeRotationZ(0.85).setPosition(tx - 0.6, 0.8, tz));
    const right = boxGeo(V(0, 0, -1.0), V(1.2, 0.08, 1.0));
    b.add(right, texTentM, new THREE.Matrix4().makeRotationZ(-0.85).setPosition(tx + 0.6, 0.8, tz));
    b.add(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 6), woodDarkM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(tx, 1.55, tz));
    // bulb glow inside the tent door
    b.add(new THREE.SphereGeometry(0.12, 10, 8), lampGlowM, M(tx, 0.9, tz + 0.9));
  }
  // sleeping mat + blanket at (20,-2) — SIFFRE lies here as an Fx card (S7b)
  b.add(boxGeo(V(19.0, 0.03, -2.6), V(21.0, 0.08, -1.4)), bagM);
  b.add(boxGeo(V(19.1, 0.08, -2.5), V(20.9, 0.16, -1.9)), bagDarkM);
  // electrode rig: small box + cable coil beside the mat (ref electrodes photo)
  b.add(boxGeo(V(21.6, 0.03, -2.8), V(22.2, 0.5, -2.2)), phoneDarkM);
  b.add(new THREE.SphereGeometry(0.06, 8, 6), lampGlowM, M(21.9, 0.55, -2.5));
  for (let i = 0; i < 3; i++) {
    b.add(new THREE.TorusGeometry(0.2 - i * 0.04, 0.025, 6, 14), ropeM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(21.0, 0.05 + i * 0.05, -3.2));
  }
  // round dial board on the Texas wall (the 48-hour dial Fx hangs here, S7a)
  b.add(new THREE.CylinderGeometry(1.1, 1.1, 0.08, 24), dialM,
    new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(20, 2.2, 5.9));
  // Texas rocks + a cactus (Midnight Cave, Del Rio — desert, not ice)
  boulder(15.5, -5, 0.6, rockM); boulder(24.5, 4, 0.7, rockLightM); boulder(16.0, 5, 0.5, rockDarkM);
  b.add(new THREE.CylinderGeometry(0.14, 0.18, 1.6, 8), lam("stCactus", () => ({ color: "#3a7a3a" })), M(24.0, 0.8, -4.5));
  b.add(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 8), lam("stCactus", () => ({ color: "#3a7a3a" })),
    new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(23.6, 1.0, -4.5));

  // ================= EXIT (z 8..18, sunlit apron) =================
  // 3 tripod cameras at the crowd line (ref: press cameras, 1962)
  const tripod = (x: number, z: number) => {
    for (const [dx, dz] of [[-0.3, -0.2], [0.3, -0.2], [0, 0.35]] as const) {
      const leg = new THREE.CylinderGeometry(0.02, 0.02, 1.5, 6);
      const m = new THREE.Matrix4().makeRotationZ(dx * 0.9).multiply(new THREE.Matrix4().makeRotationX(-dz * 0.9));
      m.setPosition(x + dx * 0.5, 0.7, z + dz * 0.5);
      b.add(leg, tripodM, m);
    }
    b.add(boxGeo(V(x - 0.25, 1.4, z - 0.2), V(x + 0.25, 1.7, z + 0.2)), camBodyM);
    b.add(new THREE.CylinderGeometry(0.09, 0.12, 0.3, 10), lensM,
      new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(x, 1.55, z - 0.3));
  };
  tripod(-2.4, 13.0); tripod(2.4, 13.0); tripod(1.5, 15.2); // inside the S8 frame (|x| < 2.5 m at the crowd rows; wider = off-frame, brute-force). The third one moved off the centre aisle (was (0,15.8) — it sat exactly on SIFFRE's exit line, stills-v1) to the right wing, foreground.
  // sunlit rocks on the apron
  boulder(-6.0, 10, 0.7, rockLightM); boulder(6.5, 10.5, 0.6, rockM); boulder(-3.5, 17, 0.8, rockM);
  boulder(4.0, 17.5, 0.7, rockLightM);
  // S8 foreground (the exit wide's lower third was empty green lawn in
  // stills-v1/v2): two low boulders at the bottom corners, ON the S8
  // camera's frustum (at depth 2-2.5 m the half-width is only ~0.7 m, so
  // |x| must be < 0.7 — the first attempt at |x| 1.8-2.2 was off-frame).
  // Clear of the central aisle (SIFFRE's line) and of the S5b/S10 cameras.
  boulder(0.6, 18.5, 0.3, rockLightM); boulder(-0.55, 18.8, 0.3, rockM);
  // flat-topped rock at (-0.8, 4.9) — the thrown watch lies on it in S9
  // (top ~0.44 m, watch Fx at y 0.45). Without it the watch would sit on
  // the ground and fall below the frame (brute-force lesson).
  boulder(-0.8, 4.9, 0.35, rockLightM);

  // ---- carbide lamp flame group (world.ts interface; this video's "fire"
  // is the warm carbide lamp at the camp table + the Texas tent bulb).
  // Positioned at the camp lamp (1.6, 1.8, -3.0); world.ts moves the point
  // light by lampAt(f). ----
  const fire = new THREE.Group();
  fire.visible = false;
  root.add(fire);
  const flameGeo = new THREE.ConeGeometry(0.09, 0.28, 8);
  const flameMat = new THREE.MeshBasicMaterial({ color: "#ffcf7a" });
  const flames: THREE.Mesh[] = [];
  for (let i = 0; i < 2; i++) {
    const flm = new THREE.Mesh(flameGeo, flameMat);
    flm.position.set(1.6, 1.85 + i * 0.05, -3.0);
    flm.layers.set(0);
    fire.add(flm);
    flames.push(flm);
  }
  const embers = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 10),
    new THREE.MeshBasicMaterial({ color: "#ff7a1a" }));
  embers.position.set(1.6, 1.78, -3.0);
  embers.layers.set(0);
  fire.add(embers);

  b.build(root);
  return { fire, flames, embers, grassMats: [] };
};
export const buildRandomNumbers = buildScientist;
