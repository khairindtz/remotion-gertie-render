// Static scenery for Video 111 — "This Shape Saved Roller Coasters".
// ONE amusement-park world (y=0; cameras mostly south (+z) looking north):
// - 1895 FAIRGROUND WEST (x -32..0): wooden CIRCLE loop (R 3.75 m) at
//   (-12,3.75,-8) — two wood rails + trestle supports + flag on top; FLIP
//   FLAP entrance sign + CLOSED sign (S7); ticket booth, stalls, fences,
//   lamps, bunting; 1895-dress crowd (cast.ts).
// - MODERN PARK EAST (x 6..30): steel CLOTHOID loop (teardrop 9.6 wide x 12
//   high) at (14,0,-8) — white tubular rails (TubeGeometry) + blue columns +
//   cross-ties; modern crowd (cast.ts).
// - ONE APPROACH TRACK (z=-8, x -30..30): two steel rails + sleepers — the
//   train runs ONE path: straight + circle loop + straight + clothoid loop
//   + straight (story.ts trainPathAt).
// - COASTER TRAIN (3 cars, 3D volumetric): steel body + bogies + wheels on
//   the rails + lap bars; riders sit IN the cars (cast.ts, mode "sit").
// - WORKSHOP SHED (26,0,4, open front faces south): table + blueprint +
//   wire loop models (circle vs teardrop) + old computer (green screen) +
//   warm lamp.
// - HIGHWAY (z=26, asphalt + dashed line): red sedan drives it (S15).
// - RAILWAY (z=-26, rails + sleepers): locomotive + 2 cars (S16 golden).
// - GROUND: grass + blade grass + layered trees + bushes + rocks + hills.
// Anti-flicker: floor/patch planes sit 0.05-0.1 m above the ground plane,
// never coplanar; camera safety: no tall prop within 5 m of any camera path
// (cameras stay south of the loops, looking north).
import * as THREE from "three";
import { Batch, V, lam, boxGeo, prop, Kit, Ray } from "./build";
import { rng, grass, grassHD, ctex, planks } from "./paint";
import {
  CIRCLE_C, CIRCLE_R, CLOTHOID_C, CLOTHOID_PTS, CLOTHOID_LEN,
  WORKSHOP, TABLE_POS, SIGN_POS, HIGHWAY_Z, RAILWAY_Z,
  clothoidPointAt, clothoidTangentAt, trainPathAt,
} from "./story";
import { NOINK } from "./ink";

export type CoasterCar = { group: THREE.Group; wheels: THREE.Mesh[] };
export type CoasterSet = {
  fire: THREE.Group;
  grassMats: THREE.MeshLambertMaterial[];
  trainCars: CoasterCar[];
  sedan: THREE.Group; sedanWheels: THREE.Mesh[];
  railway: THREE.Group; railwayWheels: THREE.Mesh[];
  closedSign: THREE.Group;
  diagramLine: THREE.Mesh; diagramDot: THREE.Mesh;
  computerScreen: THREE.Mesh; lampGlow: THREE.Mesh;
  loopDust: THREE.Group; trackDust: THREE.Group;
  flag: THREE.Mesh;
};
export type RaceSet = CoasterSet;
export type HanSet = CoasterSet;
export type ScientistSet = CoasterSet;
export type RandomSet = CoasterSet;
const M = (x: number, y: number, z: number, ry = 0) =>
  new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);

const signTex = (line1: string, line2: string, bg = "#f7f5ef", fg = "#1a1a1a") =>
  ctex(`sign-${line1}-${line2}`, 512, 256, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
    g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, 492, 236);
    g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "900 84px Georgia, serif"; g.fillText(line1, 256, 96);
    g.font = "900 84px Georgia, serif"; g.fillText(line2, 256, 178);
  });
const blueprintTex = () => ctex("blueprint", 512, 384, (g) => {
  g.fillStyle = "#eef2f5"; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = "#2f5fb5"; g.lineWidth = 4;
  g.beginPath(); g.arc(150, 190, 90, 0, Math.PI * 2); g.stroke(); // circle loop
  g.beginPath(); g.moveTo(150, 280); g.lineTo(150, 330); g.moveTo(60, 280); g.lineTo(240, 280); g.stroke();
  g.beginPath(); // teardrop loop
  g.moveTo(360, 330); g.bezierCurveTo(430, 330, 445, 260, 420, 190);
  g.bezierCurveTo(400, 130, 380, 100, 360, 100);
  g.bezierCurveTo(340, 100, 320, 130, 300, 190);
  g.bezierCurveTo(275, 260, 290, 330, 360, 330); g.stroke();
  g.fillStyle = "#2f5fb5"; g.font = "bold 26px Georgia, serif"; g.textAlign = "center";
  g.fillText("CIRCLE 1895", 150, 60); g.fillText("CLOTHOID 1976", 360, 60);
});
const ticketsTex = () => ctex("tickets", 512, 128, (g) => {
  g.fillStyle = "#c0353a"; g.fillRect(0, 0, 512, 128);
  g.fillStyle = "#f7f5ef"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "900 64px Georgia, serif"; g.fillText("TICKETS", 256, 64);
});

/** one coaster car: red steel body + nose + 2 bench seats + lap bar +
 *  under-bogie + 4 flanged wheels (spin in world.ts). Faces +z (forward). */
const buildCoasterCar = (bodyCol: string): CoasterCar => {
  const g = new THREE.Group();
  const bodyMat = lam("ccBody" + bodyCol, () => ({ color: bodyCol }));
  const darkMat = lam("ccDark", () => ({ color: "#23232a" }));
  const steelMat = lam("ccSteel", () => ({ color: "#8a8f96" }));
  const seatMat = lam("ccSeat", () => ({ color: "#2f5f6a" }));
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 1.9), bodyMat);
  body.position.y = 0.62; body.castShadow = true; body.receiveShadow = true; g.add(body);
  const nose = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.3, 0.4), bodyMat);
  nose.position.set(0, 0.55, 1.05); nose.castShadow = true; g.add(nose);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.08, 1.92), lam("ccStripe", () => ({ color: "#f7f5ef" })));
  stripe.position.y = 0.82; g.add(stripe);
  for (const dz of [-0.45, 0.35]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.5), seatMat);
    seat.position.set(0, 0.9, dz); seat.castShadow = true; g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 0.1), seatMat);
    back.position.set(0, 1.1, dz - 0.28); back.castShadow = true; g.add(back);
  }
  // lap bar: horizontal bar across the front bench + two side posts
  const barMat = steelMat;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.2, 8), barMat);
  bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.05, 0.1); bar.castShadow = true; g.add(bar);
  for (const sx of [-0.58, 0.58]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 8), barMat);
    post.position.set(sx, 0.9, 0.1); g.add(post);
  }
  // under-bogie + wheels (axles along x; wheels spin about x in world.ts)
  const bogie = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.25, 1.4), darkMat);
  bogie.position.y = 0.3; bogie.castShadow = true; g.add(bogie);
  const wheels: THREE.Mesh[] = [];
  const wheelGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.08, 16);
  wheelGeo.rotateZ(Math.PI / 2); // axle along x
  for (const [wx, wz] of [[-0.55, 0.6], [0.55, 0.6], [-0.55, -0.6], [0.55, -0.6]] as const) {
    const w = new THREE.Mesh(wheelGeo, darkMat);
    w.position.set(wx, 0.16, wz); w.castShadow = true; g.add(w); wheels.push(w);
  }
  return { group: g, wheels };
};

/** one tree: trunk + 4 layered foliage spheres, each its OWN green (light
 *  top, darker sides) and spread apart so the lobes read separately.
 *  (stills v2: one shared colour + heavily overlapping blobs read as a
 *  single ball-on-a-stick.) */
const buildTree = (h: number, r: () => number): THREE.Group => {
  const g = new THREE.Group();
  const trunkMat = lam("treeTrunk", () => ({ color: "#6a4a2f" }));
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * h / 3, 0.22 * h / 3, h * 0.55, 8), trunkMat);
  trunk.position.y = h * 0.275; trunk.castShadow = true; g.add(trunk);
  const blobs: [number, number, number, number, string][] = [
    [0, h * 0.72, 0, h * 0.28, "#5d8a3a"],
    [-h * 0.24, h * 0.58, 0.05, h * 0.22, "#4a7a35"],
    [h * 0.24, h * 0.60, -0.05, h * 0.22, "#4a7a35"],
    [0, h * 0.90, 0, h * 0.20, "#6a9a45"],
  ];
  for (let bi = 0; bi < blobs.length; bi++) {
    const [x, y, z, rad, col] = blobs[bi];
    const leafMat = lam("treeLeaf" + Math.round(h * 10) + "b" + bi, () => ({ color: col }));
    const b = new THREE.Mesh(new THREE.SphereGeometry(rad, 12, 10), leafMat);
    b.position.set(x, y, z); b.castShadow = true; g.add(b);
  }
  return g;
};

export const buildCoasterPark = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): CoasterSet => {
  void kit; void rays;
  const r = rng(111);
  // ---- ground: grass + dirt fairground + paths (0.05 above grass, never coplanar) ----
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 160),
    new THREE.MeshLambertMaterial({ map: grassHD(), color: "#ffffff" }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, -10); ground.receiveShadow = true;
  ground.layers.set(NOINK); root.add(ground);
  const dirtMat = lam("dirt", () => ({ map: grass(), color: "#b99a6a" }));
  const dirt = new THREE.Mesh(new THREE.PlaneGeometry(70, 7), dirtMat);
  dirt.rotation.x = -Math.PI / 2; dirt.position.set(0, 0.05, -8); dirt.receiveShadow = true; root.add(dirt);
  const fair = new THREE.Mesh(new THREE.PlaneGeometry(34, 12), dirtMat);
  fair.rotation.x = -Math.PI / 2; fair.position.set(-12, 0.06, 0); fair.receiveShadow = true; root.add(fair);
  const modern = new THREE.Mesh(new THREE.PlaneGeometry(26, 10), dirtMat);
  modern.rotation.x = -Math.PI / 2; modern.position.set(14, 0.06, 0); modern.receiveShadow = true; root.add(modern);
  // highway asphalt (z=26) + dashed centre line
  const asphalt = new THREE.Mesh(new THREE.PlaneGeometry(70, 4.4),
    lam("asphalt", () => ({ color: "#3a3a40" })));
  asphalt.rotation.x = -Math.PI / 2; asphalt.position.set(0, 0.07, HIGHWAY_Z); asphalt.receiveShadow = true; root.add(asphalt);
  const dashMat = lam("dash", () => ({ color: "#f7f5ef" }));
  for (let x = -32; x < 32; x += 4) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(2, 0.18), dashMat);
    d.rotation.x = -Math.PI / 2; d.position.set(x, 0.08, HIGHWAY_Z); root.add(d);
  }
  // railway ballast (z=-26)
  const ballast = new THREE.Mesh(new THREE.PlaneGeometry(70, 3),
    lam("ballast", () => ({ color: "#6a6258" })));
  ballast.rotation.x = -Math.PI / 2; ballast.position.set(0, 0.07, RAILWAY_Z); ballast.receiveShadow = true; root.add(ballast);

  // ---- blade grass: instanced crossed blades, dense but neat (HARUS BANYAK) ----
  // (stills v2: one dark #4a7a35 read as black pins — 3 lighter greens, one
  // per blade via setColorAt, wider blades.)
  {
    const bladeGeo = new THREE.PlaneGeometry(0.09, 0.5);
    bladeGeo.translate(0, 0.25, 0);
    const bladeMat = lam("blade", () => ({ color: "#ffffff", side: THREE.DoubleSide }));
    const bladeCols = ["#7cb84e", "#5f9c3d", "#a9bf4e"].map((c) => new THREE.Color(c));
    const N = 2600;
    const inst = new THREE.InstancedMesh(bladeGeo, bladeMat, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3();
    let placed = 0, guard = 0;
    while (placed < N && guard++ < N * 8) {
      const x = -40 + r() * 80, z = -34 + r() * 58;
      if (Math.abs(z + 8) < 1.2) continue; // keep the track corridor clear
      if (Math.abs(z - HIGHWAY_Z) < 2.6 || Math.abs(z - RAILWAY_Z) < 2) continue;
      if (Math.hypot(x - WORKSHOP[0], z - WORKSHOP[2]) < 5) continue;
      e.set((r() - 0.5) * 0.3, r() * Math.PI, (r() - 0.5) * 0.3);
      q.setFromEuler(e); sc.setScalar(0.7 + r() * 0.9);
      m4.compose(V(x, 0, z), q, sc);
      inst.setMatrixAt(placed, m4);
      inst.setColorAt(placed, bladeCols[Math.floor(r() * 3)]);
      placed++;
    }
    inst.count = placed; inst.castShadow = false; inst.receiveShadow = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    root.add(inst);
  }
  // ---- layered trees + bushes + rocks + hills ----
  const treeSpots: [number, number, number][] = [];
  for (let i = 0; i < 26; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = -38 + i * 3.1 + r() * 2;
    const z = side < 0 ? -20 - r() * 12 : 12 + r() * 10;
    treeSpots.push([x, z, 3.2 + r() * 2.2]);
  }
  treeSpots.push([-30, -14, 4.5], [30, -16, 4.2], [-33, 8, 3.8], [33, 10, 4.0], [0, -18, 5.0]);
  for (const [x, z, h] of treeSpots) {
    const t = buildTree(h, r);
    t.position.set(x, 0, z); t.rotation.y = r() * Math.PI * 2;
    root.add(t);
  }
  const bushMat = lam("bush", () => ({ color: "#3f6b2e" }));
  for (let i = 0; i < 22; i++) {
    const x = -36 + r() * 72, z = -30 + r() * 50;
    if (Math.abs(z + 8) < 1.5 || Math.abs(z - HIGHWAY_Z) < 3 || Math.abs(z - RAILWAY_Z) < 2.5) continue;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.5 + r() * 0.5, 10, 8), bushMat);
    b.scale.y = 0.7; b.position.set(x, 0.3, z); b.castShadow = true; root.add(b);
  }
  const rockMat = lam("rock", () => ({ color: "#8a8578" }));
  for (let i = 0; i < 14; i++) {
    const x = -36 + r() * 72, z = -30 + r() * 48;
    if (Math.abs(z + 8) < 1.5) continue;
    const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3 + r() * 0.5, 0), rockMat);
    rk.position.set(x, 0.2, z); rk.rotation.set(r() * 3, r() * 3, 0); rk.castShadow = true; root.add(rk);
  }
  const hillMat = lam("hill", () => ({ color: "#5d8a3a" }));
  for (const [x, z, sx, sy] of [[-55, -55, 30, 8], [0, -62, 40, 10], [55, -55, 30, 8], [-60, 20, 26, 7], [60, 22, 26, 7]] as const) {
    const h = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), hillMat);
    h.scale.set(sx, sy, 14); h.position.set(x, 0, z); root.add(h);
  }
  // ---- approach track (z=-8, x -30..30): two steel rails + sleepers ----
  const railMat = lam("steelRail", () => ({ color: "#9aa0a8" }));
  const tieMat = lam("tie", () => ({ color: "#5a4632" }));
  for (const dz of [-0.55, 0.55]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(60, 0.09, 0.12), railMat);
    rail.position.set(0, 0.09, -8 + dz); rail.castShadow = true; root.add(rail);
  }
  for (let x = -29.5; x <= 29.5; x += 1.1) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 1.5), tieMat);
    tie.position.set(x, 0.04, -8); tie.receiveShadow = true; root.add(tie);
  }
  // ---- CIRCLE LOOP 1895 (wooden): two wood rails (torus) + ties + trestles + flag ----
  const woodMat = lam("loopWood", () => ({ map: planks(), color: "#a08050" }));
  const woodDark = lam("loopWoodDark", () => ({ color: "#6a4a2f" }));
  const loopGroup = new THREE.Group();
  loopGroup.position.set(CIRCLE_C[0], CIRCLE_C[1], CIRCLE_C[2]);
  for (const dz of [-0.55, 0.55]) {
    const rail = new THREE.Mesh(new THREE.TorusGeometry(CIRCLE_R, 0.08, 10, 64), woodMat);
    rail.position.z = dz; rail.castShadow = true; loopGroup.add(rail);
  }
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 16) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 1.3), woodDark);
    tie.position.set(Math.cos(a) * CIRCLE_R, Math.sin(a) * CIRCLE_R, 0);
    tie.rotation.z = a + Math.PI / 2; loopGroup.add(tie);
  }
  // trestle supports: posts + diagonal struts from the ground to the loop.
  // NO post at 90 deg (dead-centre): it would bisect the S6 slam shot.
  for (let a = Math.PI / 6; a < Math.PI * 2; a += Math.PI / 3) {
    if (Math.abs(a - Math.PI / 2) < 0.01) continue;
    const px = Math.cos(a) * CIRCLE_R, py = Math.sin(a) * CIRCLE_R;
    if (py < 0.5) continue;
    for (const dz of [-0.55, 0.55]) {
      // post spans from the ground (local y=-R) up to the loop point (local y=py)
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, py + CIRCLE_R, 0.22), woodDark);
      post.position.set(px, (py - CIRCLE_R) / 2, dz);
      post.castShadow = true; loopGroup.add(post);
    }
    // diagonal strut: from the ground (0.75*px, -R) up to the loop point (px, py)
    const ax = px * 0.75, ay = -CIRCLE_R, bx = px, by = py;
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.14, len, 0.14), woodDark);
    brace.position.set((ax + bx) / 2, (ay + by) / 2, 0);
    brace.rotation.z = -Math.atan2(dx, dy);
    brace.castShadow = true; loopGroup.add(brace);
  }
  root.add(loopGroup);
  // flag on top of the circle loop
  const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 8), woodDark);
  flagPole.position.set(CIRCLE_C[0], CIRCLE_C[1] + CIRCLE_R + 0.6, CIRCLE_C[2]); flagPole.castShadow = true; root.add(flagPole);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.55),
    lam("flagRed", () => ({ color: "#c0353a", side: THREE.DoubleSide })));
  flag.position.set(CIRCLE_C[0] + 0.47, CIRCLE_C[1] + CIRCLE_R + 0.95, CIRCLE_C[2]);
  flag.castShadow = true; root.add(flag);
  // ---- CLOTHOID LOOP 1976 (steel teardrop): white tubular rails + blue columns + ties ----
  const clothoidCurve = new THREE.CatmullRomCurve3(
    CLOTHOID_PTS.map(([x, y, z]) => new THREE.Vector3(CLOTHOID_C[0] + x, CLOTHOID_C[1] + y, CLOTHOID_C[2] + z)),
    true, "centripetal",
  );
  const steelWhite = lam("steelWhite", () => ({ color: "#f2f4f6" }));
  const steelBlue = lam("steelBlue", () => ({ color: "#2f5fb5" }));
  for (const dz of [-0.55, 0.55]) {
    const pts = clothoidCurve.getPoints(120).map((p) => new THREE.Vector3(p.x, p.y, p.z + dz));
    const c = new THREE.CatmullRomCurve3(pts, true, "centripetal");
    const tube = new THREE.Mesh(new THREE.TubeGeometry(c, 120, 0.09, 10, true), steelWhite);
    tube.castShadow = true; root.add(tube);
  }
  for (let u = 0; u < 1; u += 1 / 28) {
    const p = clothoidPointAt(u), tg = clothoidTangentAt(u);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 1.3), steelBlue);
    tie.position.set(p[0], p[1], p[2]);
    tie.rotation.z = Math.atan2(tg[1], tg[0]) + Math.PI / 2;
    root.add(tie);
  }
  for (let u = 0.06; u < 1; u += 0.12) {
    const p = clothoidPointAt(u);
    if (p[1] < 1.2) continue;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, p[1], 8), steelBlue);
    col.position.set(p[0], p[1] / 2, p[2]); col.castShadow = true; root.add(col);
  }
  // ---- FLIP FLAP sign + CLOSED sign (canvas textures, not mirrored) ----
  const signGroup = new THREE.Group();
  // NARROW board (stills v2b: the 3.4 m board's blank left sliver kept
  // entering the S6 slam frame — a 1.8 m board at x=-8.7 clears the S6
  // camera axis + flip-shake at the slam, then sweeps through the tail
  // fully visible and readable).
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 0.12),
    lam("signBoard", () => ({ map: signTex("FLIP", "FLAP"), color: "#ffffff" })));
  board.position.y = 1.35; board.castShadow = true; signGroup.add(board);
  for (const sx of [-0.75, 0.75]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.9, 0.18), woodDark);
    post.position.set(sx, 0.95, 0); post.castShadow = true; signGroup.add(post);
  }
  signGroup.position.set(SIGN_POS[0], 0, SIGN_POS[2]);
  signGroup.rotation.y = -0.25; // face slightly south-west (S3 camera), not due south
  root.add(signGroup);
  const closedSign = new THREE.Group();
  const cboard = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.0, 0.1),
    lam("closedBoard", () => ({ map: signTex("CLOSED", ""), color: "#ffffff" })));
  cboard.position.y = 1.6; cboard.castShadow = true; closedSign.add(cboard);
  for (const sx of [-0.9, 0.9]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.8, 0.14), woodDark);
    post.position.set(sx, 0.8, 0); post.castShadow = true; closedSign.add(post);
  }
  closedSign.position.set(-9.6, 0, -5.6);
  closedSign.visible = false; root.add(closedSign);
  // ---- fairground: ticket booth, stalls, fences, lamps, bunting, benches ----
  const booth = new THREE.Group();
  const boothBody = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 2.0),
    lam("booth", () => ({ color: "#e8dcc0" })));
  boothBody.position.y = 1.3; boothBody.castShadow = true; booth.add(boothBody);
  const boothRoof = new THREE.Mesh(new THREE.ConeGeometry(2.0, 1.0, 4),
    lam("boothRoof", () => ({ color: "#c0353a" })));
  boothRoof.position.y = 3.1; boothRoof.rotation.y = Math.PI / 4; boothRoof.castShadow = true; booth.add(boothRoof);
  const boothSign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.55),
    lam("boothSign", () => ({ map: ticketsTex(), color: "#ffffff" })));
  boothSign.position.set(0, 2.3, 1.02); booth.add(boothSign);
  booth.position.set(-19, 0, 1.5); booth.rotation.y = 0.3; root.add(booth);
  for (const [sx, sz, col] of [[-4, 2.5, "#2f5fb5"], [20, 2.5, "#c0353a"]] as const) {
    const stall = new THREE.Group();
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.0, 1.2), lam("stall" + col, () => ({ color: "#e8dcc0" })));
    counter.position.y = 0.5; counter.castShadow = true; stall.add(counter);
    const awn = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.08, 1.6), lam("awn" + col, () => ({ color: col })));
    awn.position.y = 2.2; awn.rotation.x = 0.15; awn.castShadow = true; stall.add(awn);
    for (const px of [-1.2, 1.2]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8), woodDark);
      post.position.set(px, 1.1, 0.6); stall.add(post);
    }
    stall.position.set(sx, 0, sz); stall.rotation.y = sx < 0 ? 0.2 : -0.2; root.add(stall);
  }
  // white picket fence along the fairground front (z=4.5, x -22..-2 + 6..22)
  const fenceMat = lam("fence", () => ({ color: "#f7f5ef" }));
  for (const [x0, x1] of [[-22, -2], [6, 22]] as const) {
    for (let x = x0; x <= x1; x += 0.9) {
      const picket = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.9, 0.05), fenceMat);
      picket.position.set(x, 0.45, 4.5); picket.castShadow = true; root.add(picket);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 0.9, 0.08, 0.05), fenceMat);
    rail.position.set((x0 + x1) / 2, 0.7, 4.5); root.add(rail);
  }
  // lamp posts (warm globes) along the fairground + modern park
  const lampGlowMat = lam("lampGlow", () => ({ color: "#ffe9b0", emissive: "#ffdf8a" }));
  for (const [x, z] of [[-18, 3.5], [-6, 3.5], [8, 3.5], [20, 3.5]] as const) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.8, 8), woodDark);
    post.position.set(x, 1.4, z); post.castShadow = true; root.add(post);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), lampGlowMat);
    globe.position.set(x, 2.9, z); root.add(globe);
  }
  // bunting: triangle flags on a string between two posts over the fairground
  // — NORTH of the loop (z=-13, behind it): the S2/S6/S12 tracking cameras
  // sit at z 2..6 looking north, so bunting at z=3.8 crossed the lens as
  // giant triangles + a string across the frame (stills v1). Behind the loop
  // it reads as background decoration, never between camera and subject.
  {
    const bunting = new THREE.Group();
    const lineMat = lam("buntLine", () => ({ color: "#3b3f52" }));
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 16, 6), lineMat);
    line.rotation.z = Math.PI / 2; line.position.set(0, 3.5, 0); bunting.add(line);
    const cols = ["#c0353a", "#f2c200", "#2f5fb5", "#3f8f3c"];
    for (let i = 0; i < 12; i++) {
      const tri = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.4, 3),
        lam("bunt" + (i % 4), () => ({ color: cols[i % 4], side: THREE.DoubleSide })));
      tri.position.set(-7.3 + i * 1.33, 3.3, 0); tri.rotation.x = Math.PI; bunting.add(tri);
    }
    bunting.position.set(-12, 0, -13); root.add(bunting);
  }
  // benches
  for (const [x, z, ry] of [[-16, 4.0, 0.1], [10, 4.0, -0.1]] as const) {
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.5), woodMat);
    seat.position.y = 0.45; seat.castShadow = true; bench.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 0.08), woodMat);
    back.position.set(0, 0.75, -0.22); back.castShadow = true; bench.add(back);
    for (const sx of [-0.8, 0.8]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.4), woodDark);
      leg.position.set(sx, 0.22, 0); bench.add(leg);
    }
    bench.position.set(x, 0, z); bench.rotation.y = ry; root.add(bench);
  }
  // ---- COASTER TRAIN: 3 cars (posed in world.ts from trainCarsAt) ----
  const trainCars: CoasterCar[] = [];
  for (let k = 0; k < 3; k++) {
    const car = buildCoasterCar(k === 0 ? "#c0353a" : k === 1 ? "#2f5fb5" : "#3f8f3c");
    car.group.visible = true; root.add(car.group); trainCars.push(car);
  }
  // ---- SEDAN (S15 highway): red 1970s sedan, faces +x ----
  const sedan = new THREE.Group();
  const sedanBody = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.65, 1.6),
    lam("sedanBody", () => ({ color: "#a02828" })));
  sedanBody.position.y = 0.55; sedanBody.castShadow = true; sedan.add(sedanBody);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.6, 1.45),
    lam("sedanCabin", () => ({ color: "#8a2020" })));
  cabin.position.set(-0.2, 1.15, 0); cabin.castShadow = true; sedan.add(cabin);
  const winMat = lam("sedanWin", () => ({ color: "#2a3540" }));
  for (const [wx, wz] of [[-0.2, 0.74], [-0.2, -0.74]] as const) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 0.04), winMat);
    win.position.set(wx, 1.15, wz); sedan.add(win);
  }
  // chrome bumpers + grille + headlights + taillights + mirrors + hubcaps
  // (stills v1: a plain red box with dark discs — a real sedan needs these).
  const chromeMat = lam("sedanChrome", () => ({ color: "#c8ccd2" }));
  for (const bx of [1.85, -1.85]) {
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 1.66), chromeMat);
    bumper.position.set(bx, 0.32, 0); bumper.castShadow = true; sedan.add(bumper);
  }
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 1.0), chromeMat);
  grille.position.set(1.82, 0.62, 0); sedan.add(grille);
  const lightMat = lam("sedanLight", () => ({ color: "#fff2b0", emissive: "#ffedb0" }));
  for (const wz of [0.55, -0.55]) {
    const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 12), lightMat);
    hl.rotation.z = Math.PI / 2; hl.position.set(1.82, 0.62, wz); sedan.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.22), lam("sedanTail", () => ({ color: "#c02020" })));
    tl.position.set(-1.82, 0.62, wz); sedan.add(tl);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.06), chromeMat);
    mirror.position.set(0.75, 1.05, wz > 0 ? 0.82 : -0.82); sedan.add(mirror);
  }
  const hubMat = lam("sedanHub", () => ({ color: "#b9bec6" }));
  const sedanWheels: THREE.Mesh[] = [];
  const sedanWheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.22, 16);
  sedanWheelGeo.rotateX(Math.PI / 2); // axle along z (car faces +x)
  const tireMat = lam("tire", () => ({ color: "#1a1a1a" }));
  for (const [wx, wz] of [[1.15, 0.8], [1.15, -0.8], [-1.15, 0.8], [-1.15, -0.8]] as const) {
    const w = new THREE.Mesh(sedanWheelGeo, tireMat);
    w.position.set(wx, 0.35, wz); w.castShadow = true; sedan.add(w); sedanWheels.push(w);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.24, 12), hubMat);
    hub.rotation.x = Math.PI / 2; hub.position.set(wx, 0.35, wz); sedan.add(hub);
  }
  sedan.visible = false; root.add(sedan);
  // ---- RAILWAY TRAIN (S16 golden): locomotive + 2 cars, faces +x, on z=-26 ----
  const railway = new THREE.Group();
  const locoMat = lam("loco", () => ({ color: "#23232a" }));
  const loco = new THREE.Group();
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.6, 14), locoMat);
  boiler.rotation.z = Math.PI / 2; boiler.position.set(0.6, 0.9, 0); boiler.castShadow = true; loco.add(boiler);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.4, 1.5), locoMat);
  cab.position.set(-1.3, 1.1, 0); cab.castShadow = true; loco.add(cab);
  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.8, 10), locoMat);
  chimney.position.set(1.7, 1.6, 0); loco.add(chimney);
  const cow = new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.8, 4), lam("cow", () => ({ color: "#8a2020" })));
  cow.rotation.set(0, Math.PI / 4, -Math.PI / 2); cow.position.set(2.1, 0.4, 0); loco.add(cow);
  railway.add(loco);
  for (let k = 0; k < 2; k++) {
    const car = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 1.4),
      lam("railCar" + k, () => ({ color: k === 0 ? "#5d3a1a" : "#3f5a2e" })));
    car.position.set(-3.4 - k * 3.0, 0.85, 0); car.castShadow = true; railway.add(car);
  }
  const railwayWheels: THREE.Mesh[] = [];
  const rwGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.14, 12);
  rwGeo.rotateX(Math.PI / 2);
  for (const wx of [1.4, 0.2, -1.2, -3.4, -4.6, -6.4, -7.6] as const) {
    for (const wz of [0.7, -0.7]) {
      const w = new THREE.Mesh(rwGeo, tireMat);
      w.position.set(wx, 0.3, wz); railway.add(w); railwayWheels.push(w);
    }
  }
  // railway rails + sleepers
  for (const dz of [-0.7, 0.7]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(60, 0.1, 0.12), railMat);
    rail.position.set(0, 0.12, RAILWAY_Z + dz); rail.castShadow = true; root.add(rail);
  }
  for (let x = -29.5; x <= 29.5; x += 1.1) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 1.9), tieMat);
    tie.position.set(x, 0.05, RAILWAY_Z); root.add(tie);
  }
  railway.visible = false; root.add(railway);
  // ---- WORKSHOP SHED (26,0,4): floor + back/side walls + slanted roof, open front south ----
  const shed = new THREE.Group();
  const shedFloor = new THREE.Mesh(new THREE.BoxGeometry(7, 0.12, 6),
    lam("shedFloor", () => ({ map: planks(), color: "#b99a6a" })));
  shedFloor.position.y = 0.06; shedFloor.receiveShadow = true; shed.add(shedFloor);
  const wallMat = lam("shedWall", () => ({ map: planks(), color: "#c9b088" }));
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(7, 3.2, 0.15), wallMat);
  backWall.position.set(0, 1.6, -3); backWall.castShadow = true; shed.add(backWall);
  for (const sx of [-3.5, 3.5]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.2, 6), wallMat);
    side.position.set(sx, 1.6, 0); side.castShadow = true; shed.add(side);
  }
  const shedRoof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.12, 6.6),
    lam("shedRoof", () => ({ color: "#8a5a3a" })));
  shedRoof.position.set(0, 3.4, 0); shedRoof.rotation.x = 0.08; shedRoof.castShadow = true; shed.add(shedRoof);
  // workbench table (TABLE_POS = shed-local (0,0,-1.8) since shed centre is (26,0,4))
  const table = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 1.2), woodMat);
  top.position.y = 0.85; top.castShadow = true; table.add(top);
  for (const [lx, lz] of [[-1.2, -0.5], [1.2, -0.5], [-1.2, 0.5], [1.2, 0.5]] as const) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.1), woodDark);
    leg.position.set(lx, 0.42, lz); table.add(leg);
  }
  const blueprint = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.82),
    lam("blueprintMat", () => ({ map: blueprintTex(), color: "#ffffff" })));
  blueprint.rotation.x = -Math.PI / 2; blueprint.position.set(-0.55, 0.91, 0); table.add(blueprint);
  // wire loop models on the table: small circle (wood) + small teardrop (steel).
  // Big enough to read in the S11 macro (stills v1: r 0.28 / scale 0.055 were
  // specks; the orbit camera filled the frame with bare tabletop).
  // SIDE BY SIDE in x (stills v2: both at x=0.45, one behind the other —
  // the teardrop hid the circle; the S11 contrast never read).
  const modelCircle = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.025, 8, 32), woodDark);
  modelCircle.position.set(-0.35, 1.22, -0.28); modelCircle.castShadow = true; table.add(modelCircle);
  const modelTeardropPts = CLOTHOID_PTS.map(([x, y]) => new THREE.Vector3(x * 0.07, y * 0.07, 0));
  const modelTeardropCurve = new THREE.CatmullRomCurve3(modelTeardropPts, true, "centripetal");
  const modelTeardrop = new THREE.Mesh(new THREE.TubeGeometry(modelTeardropCurve, 48, 0.02, 8, true), steelBlue);
  modelTeardrop.position.set(0.65, 0.92, 0.3); modelTeardrop.castShadow = true; table.add(modelTeardrop);
  // glowing diagram line (S11): travels the teardrop model — a small bright sphere + tube segment
  const diagramLine = new THREE.Mesh(new THREE.TubeGeometry(modelTeardropCurve, 48, 0.025, 8, true),
    lam("diagramLine", () => ({ color: "#ffe14d", emissive: "#ffdf3a" })));
  diagramLine.position.copy(modelTeardrop.position);
  diagramLine.visible = false; table.add(diagramLine);
  const diagramDot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8),
    lam("diagramDot", () => ({ color: "#ffe14d", emissive: "#ffdf3a" })));
  diagramDot.visible = false; table.add(diagramDot);
  // old computer: beige box + green screen + keyboard
  const comp = new THREE.Group();
  const compBody = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.4),
    lam("compBody", () => ({ color: "#c9c2ae" })));
  compBody.position.y = 0.22; compBody.castShadow = true; comp.add(compBody);
  const computerScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.32),
    lam("compScreen", () => ({ color: "#1a5a2a", emissive: "#2aff66" })));
  computerScreen.position.set(0, 0.24, 0.21); comp.add(computerScreen);
  const keys = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.18),
    lam("compKeys", () => ({ color: "#3a3a3a" })));
  keys.position.set(0, 0.02, 0.3); comp.add(keys);
  comp.position.set(1.05, 0.9, -0.3); comp.rotation.y = -0.35; table.add(comp);
  // warm lamp on the table
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.3, 8), woodDark);
  lampBase.position.set(1.05, 1.05, 0.35); table.add(lampBase);
  const lampGlow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), lampGlowMat);
  lampGlow.position.set(1.05, 1.24, 0.35); table.add(lampGlow);
  const lampLight = new THREE.PointLight("#ffb066", 6, 6, 1.8);
  lampLight.position.set(1.05, 1.3, 0.35); table.add(lampLight);
  table.position.set(TABLE_POS[0], 0, TABLE_POS[2]); table.rotation.y = 0; root.add(table);
  shed.position.set(WORKSHOP[0], 0, WORKSHOP[2]); root.add(shed);
  // ---- loop dust (S6 slam, at the circle loop bottom) + track dust (S12 clothoid) ----
  const makeDust = (x: number, z: number): THREE.Group => {
    const g = new THREE.Group();
    // soft tan puffs (stills v2: r 0.18-0.36 / opacity 0.32 read as flat
    // rocks under the train — bigger, fluffier, more visible, still low
    // and flat so they never hide the train).
    const dustMat = lam("dustPuff", () => ({ color: "#c8b898", transparent: true, opacity: 0.45 }));
    for (let i = 0; i < 14; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.3 + r() * 0.3, 8, 6), dustMat);
      puff.position.set((r() - 0.5) * 3.0, 0.15 + r() * 0.7, (r() - 0.5) * 1.8);
      puff.scale.y = 0.45; g.add(puff);
    }
    g.position.set(x, 0, z); g.visible = false; root.add(g);
    return g;
  };
  const loopDust = makeDust(CIRCLE_C[0], -8);
  const trackDust = makeDust(CLOTHOID_C[0], -8);
  const fire = new THREE.Group(); fire.visible = false; root.add(fire);
  return {
    fire, grassMats: [], trainCars, sedan, sedanWheels, railway, railwayWheels,
    closedSign, diagramLine, diagramDot, computerScreen, lampGlow, loopDust, trackDust, flag,
  };
};
export const buildRaceTrack = buildCoasterPark;
export const buildHanPalace = buildCoasterPark;
export const buildSlotMachines = buildCoasterPark;
export const buildScientist = buildCoasterPark;
export const buildRandomNumbers = buildCoasterPark;
