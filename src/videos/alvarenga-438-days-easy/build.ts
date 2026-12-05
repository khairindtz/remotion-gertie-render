// Static scenery for Alvarenga (Video 85) — ONE ocean world.
// A 25-ft Mexican panga (white hull, blue interior, outboard motor, nets,
// bucket, oar, jerrycan, radio) floating in the Pacific; Costa Azul harbour
// (pier + houses + palms + crowd); Ebon Atoll (white sand, palms, turquoise
// lagoon, rocks); a big ship far away; a green sea turtle; the full moon;
// a Pacific-current map board (S7 cutaway); storm clouds; big swell waves
// with white foam. Reference photos studied 6 Des 2026:
// - panga: narrow open fibreglass boat, sharp flared bow, flat bottom, square
//   transom, white outside / blue inside, single outboard, 22-26 ft, beam ~6 ft
//   (boatbooker.com/blog/what-is-a-panga-boat/, wingssail.blogspot.com/1997/02/)
// - green sea turtle: teardrop carapace olive-brown, large paddle flippers,
//   small head (en.wikipedia.org/wiki/Green_sea_turtle)
// - Ebon Atoll: 22-islet coral atoll, deep lagoon, lush green islets, white
//   sand (en.wikipedia.org/wiki/Ebon_Atoll)
// - storm waves: 5 m significant, white crests, dark sky
//   (commons.wikimedia.org/wiki/File:Irminger-storm-waves_(OOI_582).png)
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { D0 } from "./story";
import { ctex, rep, water, planks, grass, stone } from "./paint";
import { NOINK } from "./ink";
import { twoTone } from "./shade";

export type Kit = Record<string, THREE.Object3D>;
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

const mats = new Map<string, THREE.Material>();
export const lam = (key: string, make: () => THREE.MeshLambertMaterialParameters) => {
  let m = mats.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(make())); mats.set(key, m); }
  return m;
};
const f32 = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute) => {
  const out = new Float32Array(a.count * a.itemSize);
  for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) out[i * a.itemSize + k] = a.getComponent(i, k);
  return new THREE.Float32BufferAttribute(out, a.itemSize);
};
export const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, u1 = 1, v1 = 1, u0 = 0, v0 = 0) => {
  const g = new THREE.BufferGeometry();
  const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(d, a)).normalize();
  g.setAttribute("position", new THREE.Float32BufferAttribute([a, b, c, a, c, d].flatMap((v) => [v.x, v.y, v.z]), 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 2, 3, 4, 5].flatMap(() => [n.x, n.y, n.z]), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1], 2));
  return g;
};
export const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => {
  const g = new THREE.BufferGeometry();
  const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize();
  g.setAttribute("position", new THREE.Float32BufferAttribute([a, b, c].flatMap((v) => [v.x, v.y, v.z]), 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 2].flatMap(() => [n.x, n.y, n.z]), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2));
  return g;
};
export const boxGeo = (min: THREE.Vector3, max: THREE.Vector3, tile = 0, bottom = false) => {
  const [x0, y0, z0] = [min.x, min.y, min.z], [x1, y1, z1] = [max.x, max.y, max.z];
  const t = (a: number) => (tile ? a / tile : 1);
  const w = x1 - x0, h = y1 - y0, d = z1 - z0;
  const faces = [
    quad(V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z1), t(w), t(h)),
    quad(V(x1, y0, z0), V(x0, y0, z0), V(x0, y1, z0), V(x1, y1, z0), t(w), t(h)),
    quad(V(x0, y0, z0), V(x0, y0, z1), V(x0, y1, z1), V(x0, y1, z0), t(d), t(h)),
    quad(V(x1, y0, z1), V(x1, y0, z0), V(x1, y1, z0), V(x1, y1, z1), t(d), t(h)),
    quad(V(x0, y1, z1), V(x1, y1, z1), V(x1, y1, z0), V(x0, y1, z0), t(w), t(d)),
  ];
  if (bottom) faces.push(quad(V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1), t(w), t(d)));
  return mergeGeometries(faces, false);
};
export class Batch {
  private g = new Map<THREE.Material, THREE.BufferGeometry[]>();
  add(geo: THREE.BufferGeometry, mat: THREE.Material, m?: THREE.Matrix4) {
    const src = geo.index ? geo.toNonIndexed() : geo;
    const x = new THREE.BufferGeometry();
    x.setAttribute("position", f32(src.attributes.position));
    if (src.attributes.normal) x.setAttribute("normal", f32(src.attributes.normal)); else x.computeVertexNormals();
    x.setAttribute("uv", src.attributes.uv ? f32(src.attributes.uv) : new THREE.Float32BufferAttribute(new Float32Array(src.attributes.position.count * 2), 2));
    if (m) x.applyMatrix4(m);
    const l = this.g.get(mat);
    if (l) l.push(x); else this.g.set(mat, [x]);
  }
  build(parent: THREE.Object3D, cast = true) {
    for (const [mat, list] of this.g) {
      const mesh = new THREE.Mesh(mergeGeometries(list, false), mat);
      mesh.castShadow = cast; mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
      parent.add(mesh);
    }
    this.g.clear();
  }
}
void D0;

const hh = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

// ---------------- textures ----------------
const sandTex = () => ctex("alvSand", 512, 512, (g, r) => {
  g.fillStyle = "#efe3c2"; g.fillRect(0, 0, 512, 512);
  // bold speckles + darker patches + ripple arcs so the sand reads at 20 m
  for (let i = 0; i < 900; i++) {
    g.fillStyle = ["#e2d2a8", "#f7efdb", "#d8c69a", "#fff8e2"][i % 4];
    const sz = 4 + r() * 8;
    g.fillRect(r() * 512, r() * 512, sz, sz * 0.7);
  }
  for (let i = 0; i < 24; i++) {
    g.fillStyle = "rgba(190,170,120,0.35)";
    g.beginPath(); g.ellipse(r() * 512, r() * 512, 30 + r() * 50, 18 + r() * 30, r() * 3, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = "rgba(200,180,130,0.5)"; g.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    const x = r() * 512, y = r() * 512;
    g.beginPath(); g.arc(x, y, 20 + r() * 30, 0.3, 2.4); g.stroke();
  }
});
const turtleTex = () => ctex("alvTurtle", 512, 512, (g) => {
  g.fillStyle = "#5a4a20"; g.fillRect(0, 0, 512, 512);
  // scutes: 6 cols x 5 rows of small rounded plates (not big petals)
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
    const cx = 48 + i * 84, cy = 56 + j * 96;
    g.fillStyle = (i + j) % 2 ? "#7a6a30" : "#6a5a28";
    g.beginPath(); g.roundRect(cx - 34, cy - 40, 68, 80, 14); g.fill();
    g.strokeStyle = "#2a2010"; g.lineWidth = 4; g.stroke();
    g.fillStyle = "rgba(220,200,120,0.35)";
    g.beginPath(); g.roundRect(cx - 20, cy - 26, 40, 52, 10); g.fill();
  }
  g.strokeStyle = "#8a7a3a"; g.lineWidth = 4;
  g.beginPath(); g.ellipse(256, 256, 244, 244, 0, 0, Math.PI * 2); g.stroke();
});
/** Pacific current map (S7 cutaway): blue ocean, Mexico (tan) left, Marshall
 *  Islands (green dots) right, dashed glowing current line, labels. */
const mapTex = () => ctex("alvMap", 1024, 640, (g) => {
  g.fillStyle = "#1a5a96"; g.fillRect(0, 0, 1024, 640);
  g.fillStyle = "#2a7ab8";
  for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((i * 173) % 1024, (i * 97) % 640, 30 + (i % 3) * 20, 0, Math.PI * 2); g.fill(); }
  // Mexico + Central America (left, tan)
  g.fillStyle = "#d8b078";
  g.beginPath(); g.moveTo(60, 180); g.lineTo(210, 150); g.lineTo(260, 230); g.lineTo(200, 320); g.lineTo(120, 340); g.lineTo(50, 260); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(200, 320); g.lineTo(260, 330); g.lineTo(300, 400); g.lineTo(240, 420); g.lineTo(200, 360); g.closePath(); g.fill();
  // Marshall Islands (right, green dots)
  g.fillStyle = "#4a9a4a";
  for (const [x, y, r] of [[880, 300, 14], [920, 280, 10], [850, 330, 9], [940, 320, 8], [900, 350, 7]] as const) {
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  // dashed glowing current line Mexico -> Marshalls
  g.strokeStyle = "#ffd23a"; g.lineWidth = 7; g.setLineDash([22, 16]);
  g.beginPath(); g.moveTo(260, 300);
  g.bezierCurveTo(450, 180, 650, 420, 880, 310); g.stroke();
  g.setLineDash([]);
  g.strokeStyle = "#fff3b0"; g.lineWidth = 2;
  g.beginPath(); g.moveTo(260, 300);
  g.bezierCurveTo(450, 180, 650, 420, 880, 310); g.stroke();
  // labels
  g.fillStyle = "#ffffff"; g.font = "bold 44px Arial"; g.textAlign = "center";
  g.fillText("MEXICO", 150, 420);
  // v4 (verifikasi render v85: "MARSHALL ISLA" terpotong — teks 44px di x=890
  // lebar ~430 px, meluber melewati kanvas 1024): font 34px, pusat x=820
  // (lebar ~330 px -> 655..985, utuh di dalam papan).
  g.font = "bold 34px Arial";
  g.fillText("MARSHALL ISLANDS", 820, 400);
  g.fillStyle = "#ffd23a"; g.font = "bold 40px Arial";
  g.fillText("6,700 MILES", 560, 120);
  g.fillStyle = "#ffffff"; g.font = "bold 34px Arial";
  g.fillText("THE CURRENT CARRIED HIM", 560, 560);
});

// ---------------- builders ----------------
/** the panga: plan-view outline (pointed bow +x, square transom -x) extruded
 *  0.9 m deep; white hull, blue interior floor + thwarts, outboard motor. */
const pangaGroup = (): THREE.Group => {
  const g = new THREE.Group();
  const hullWhite = lam("alvHullWhite", () => ({ color: "#f2f0e8" }));
  const hullBlue = lam("alvHullBlue", () => ({ color: "#2a6ab0" }));
  const woodM = lam("alvWood", () => ({ color: "#8a6a44" }));
  const woodDark = lam("alvWoodDark", () => ({ color: "#5a4632" }));
  const iron = lam("alvIron", () => ({ color: "#3a3a44" }));
  const shape = new THREE.Shape();
  shape.moveTo(-3.8, -0.95); shape.lineTo(2.6, -0.95);
  shape.quadraticCurveTo(3.6, -0.7, 3.9, 0); // pointed bow
  shape.quadraticCurveTo(3.6, 0.7, 2.6, 0.95); shape.lineTo(-3.8, 0.95); shape.closePath();
  const hullGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.85, bevelEnabled: false });
  hullGeo.rotateX(-Math.PI / 2); // extrusion (was +z) becomes vertical
  hullGeo.translate(0, -0.4, 0); // hull spans y -0.4 (in the water) .. 0.45 (gunwale)
  const hull = new THREE.Mesh(hullGeo, hullWhite);
  hull.castShadow = true; hull.receiveShadow = true;
  g.add(hull);
  // blue interior floor (just above the hull bottom)
  const inner = new THREE.Mesh(boxGeo(V(-3.7, 0.02, -0.8), V(3.3, 0.08, 0.8)), hullBlue);
  inner.receiveShadow = true; g.add(inner);
  // gunwale rim (blue stripe along the top edge)
  const rim = new THREE.Mesh(boxGeo(V(-3.8, 0.42, -0.98), V(3.5, 0.48, -0.9)), hullBlue);
  g.add(rim);
  const rim2 = rim.clone(); rim2.position.z = 1.88; g.add(rim2);
  // 3 thwarts (cross benches)
  for (const x of [-2.2, 0, 2.0] as const) {
    const th = new THREE.Mesh(boxGeo(V(x - 0.15, 0.3, -0.85), V(x + 0.15, 0.36, 0.85)), woodM);
    th.castShadow = true; g.add(th);
  }
  // outboard motor at the transom (dark engine + shaft + tiller)
  const motor = new THREE.Mesh(boxGeo(V(-4.25, 0.0, -0.28), V(-3.8, 0.7, 0.28)), iron);
  motor.castShadow = true; g.add(motor);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.7, 8), iron);
  shaft.position.set(-4.02, -0.05, 0); g.add(shaft);
  const tiller = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8), woodDark);
  tiller.rotation.z = Math.PI / 2 - 0.35; tiller.position.set(-3.6, 0.55, 0); g.add(tiller);
  // fishing net (coiled rope, tan torus stack) + bucket + oar + jerrycan + radio
  const netM = lam("alvNet", () => ({ color: "#c8b078" }));
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32 - i * 0.03, 0.05, 8, 20), netM);
    ring.rotation.x = Math.PI / 2; ring.position.set(1.4, 0.12 + i * 0.06, -0.45); g.add(ring);
  }
  const bucketM = lam("alvBucket", () => ({ color: "#c0353a" }));
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.3, 12), bucketM);
  bucket.position.set(-2.6, 0.2, 0.5); bucket.castShadow = true; g.add(bucket);
  const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.4, 8), woodM);
  oar.rotation.z = Math.PI / 2; oar.rotation.y = 0.12; oar.position.set(0.4, 0.5, 0.7); g.add(oar);
  const blade = new THREE.Mesh(boxGeo(V(1.5, 0.45, 0.62), V(1.95, 0.55, 0.78)), woodM);
  g.add(blade);
  const canM = lam("alvCan", () => ({ color: "#d8b45a" }));
  const can = new THREE.Mesh(boxGeo(V(-3.3, 0.08, 0.45), V(-2.95, 0.45, 0.8)), canM);
  g.add(can);
  const radioM = lam("alvRadio", () => ({ color: "#2a2a30" }));
  const radio = new THREE.Mesh(boxGeo(V(-1.0, 0.35, -0.7), V(-0.7, 0.55, -0.45)), radioM);
  g.add(radio);
  // rope coil at the bow
  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.045, 8, 18), netM);
  rope.rotation.x = Math.PI / 2; rope.position.set(3.0, 0.15, 0); g.add(rope);
  g.position.set(0, 0, 0); // group origin = waterline; deck (feet) at y≈0.08
  return g;
};

/** a palm: leaning trunk (2 cylinders) + 7 drooping fronds + coconuts. */
const palmGroup = (x: number, z: number, s = 1, lean = 0.12): THREE.Group => {
  const g = new THREE.Group();
  const bark = lam("alvBark", () => ({ color: "#8a6a4a" }));
  const frondM = lam("alvFrond", () => ({ color: "#3a8a3a", side: THREE.DoubleSide }));
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.2 * s, 5.5 * s, 8), bark);
  trunk.position.set(0, 2.75 * s, 0); trunk.rotation.z = lean; trunk.castShadow = true;
  g.add(trunk);
  const topX = -Math.sin(lean) * 5.5 * s, topY = 5.5 * s * Math.cos(lean);
  // fronds: long tapered blades (ShapeGeometry), 8 drooping + 5 upright — not flat planks
  const frondShape = new THREE.Shape();
  frondShape.moveTo(0, 0); frondShape.lineTo(2.9, 0.14); frondShape.lineTo(3.0, 0); frondShape.lineTo(2.9, -0.14); frondShape.lineTo(0.1, -0.1); frondShape.closePath();
  const frondGeo = new THREE.ShapeGeometry(frondShape);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const fr = new THREE.Mesh(frondGeo, frondM);
    fr.scale.setScalar(s);
    fr.position.set(topX, topY, 0);
    fr.rotation.order = "YXZ";
    fr.rotation.y = -a; fr.rotation.z = -0.55; // droop down-out
    fr.rotation.x = 0.12;
    fr.castShadow = true;
    g.add(fr);
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.6;
    const fr = new THREE.Mesh(frondGeo, frondM);
    fr.scale.setScalar(s * 0.75);
    fr.position.set(topX, topY + 0.1 * s, 0);
    fr.rotation.order = "YXZ";
    fr.rotation.y = -a; fr.rotation.z = -0.12; // upright crown
    fr.castShadow = true;
    g.add(fr);
  }
  const nutM = lam("alvNut", () => ({ color: "#6a4a2a" }));
  for (let i = 0; i < 3; i++) {
    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.14 * s, 8, 6), nutM);
    nut.position.set(topX + (hh(i, 3) - 0.5) * 0.5 * s, topY - 0.3 * s, (hh(i, 5) - 0.5) * 0.5 * s);
    g.add(nut);
  }
  g.position.set(x, 0, z);
  return g;
};

/** a small harbour house: box + gable roof + door + windows. */
const houseGroup = (x: number, z: number, yaw: number, w: number, d: number, h: number, wall: string, roofC: string): THREE.Group => {
  const g = new THREE.Group();
  const wallM = lam("alvWall" + wall, () => ({ color: wall }));
  const roofM = lam("alvRoof" + roofC, () => ({ color: roofC }));
  const dark = lam("alvDark", () => ({ color: "#3a2a1a" }));
  const b = new Batch();
  b.add(boxGeo(V(-w / 2, 0, -d / 2), V(w / 2, h, d / 2)), wallM);
  b.add(tri(V(-w / 2, h, -d / 2), V(-w / 2, h, d / 2), V(-w / 2, h + d * 0.4, 0)), wallM);
  b.add(tri(V(w / 2, h, d / 2), V(w / 2, h, -d / 2), V(w / 2, h + d * 0.4, 0)), wallM);
  const o = 0.3;
  b.add(quad(V(-w / 2 - o, h - 0.1, d / 2 + o), V(w / 2 + o, h - 0.1, d / 2 + o), V(w / 2 + o, h + d * 0.4, 0), V(-w / 2 - o, h + d * 0.4, 0)), roofM);
  b.add(quad(V(w / 2 + o, h - 0.1, -d / 2 - o), V(-w / 2 - o, h - 0.1, -d / 2 - o), V(-w / 2 - o, h + d * 0.4, 0), V(w / 2 + o, h + d * 0.4, 0)), roofM);
  b.add(boxGeo(V(-0.5, 0, d / 2 - 0.02), V(0.5, 1.9, d / 2 + 0.06)), dark);
  b.add(boxGeo(V(-w / 2 + 0.6, 1.1, d / 2 - 0.02), V(-w / 2 + 1.5, 1.9, d / 2 + 0.06)), dark);
  b.add(boxGeo(V(w / 2 - 1.5, 1.1, d / 2 - 0.02), V(w / 2 - 0.6, 1.9, d / 2 + 0.06)), dark);
  b.build(g);
  g.position.set(x, 0, z); g.rotation.y = yaw;
  return g;
};

/** green sea turtle: teardrop carapace (olive, scute texture), small head,
 *  4 paddle flippers, tail — whole and recognisable in 1 second. */
const turtleGroup = (): THREE.Group => {
  const g = new THREE.Group();
  const shellM = new THREE.MeshLambertMaterial({ map: turtleTex() });
  const skinM = lam("alvTurtleSkin", () => ({ color: "#7a8a5a" }));
  const shell = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), shellM);
  shell.scale.set(0.85, 0.32, 1.15); shell.position.y = 0.12; shell.castShadow = true;
  g.add(shell);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), skinM);
  head.scale.set(1, 0.85, 1.25); head.position.set(0, 0.16, 1.2); g.add(head);
  const eyeM = lam("alvEye", () => ({ color: "#1a1a1a" }));
  for (const s of [-1, 1] as const) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), eyeM);
    eye.position.set(s * 0.08, 0.22, 1.36); g.add(eye);
  }
  // 4 paddle flippers (flattened, angled like oars)
  for (const [fx, fz, ry, rz] of [[-0.75, 0.75, 0.5, 0.5], [0.75, 0.75, -0.5, -0.5], [-0.7, -0.8, -0.4, 0.4], [0.7, -0.8, 0.4, -0.4]] as const) {
    const fl = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.07, 0.4), skinM);
    fl.position.set(fx, 0.05, fz); fl.rotation.y = ry; fl.rotation.z = rz; fl.castShadow = true;
    g.add(fl);
  }
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.35, 8), skinM);
  tail.rotation.x = -Math.PI / 2; tail.position.set(0, 0.1, -1.3); g.add(tail);
  g.position.set(2.2, 0.02, 1.8);
  g.scale.setScalar(0.7); // real green turtle ~1.0-1.5 m long, not 2.3 m
  return g;
};

/** big ship far away: dark hull + white superstructure + red funnel + masts. */
const shipGroup = (): THREE.Group => {
  const g = new THREE.Group();
  const hullM = lam("alvShipHull", () => ({ color: "#2a3a4a" }));
  const whiteM = lam("alvShipWhite", () => ({ color: "#e8e4da" }));
  const funnelM = lam("alvFunnel", () => ({ color: "#c0353a" }));
  const b = new Batch();
  b.add(boxGeo(V(-14, 0, -2.5), V(14, 3.2, 2.5)), hullM);
  b.add(boxGeo(V(-6, 3.2, -1.8), V(6, 6.5, 1.8)), whiteM);
  b.add(boxGeo(V(-3, 6.5, -1.2), V(3, 8.5, 1.2)), whiteM);
  b.add(boxGeo(V(8, 3.2, -1), V(10.5, 8, 1)), funnelM);
  b.build(g);
  for (const mx of [-11, 11] as const) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 7, 8), hullM);
    mast.position.set(mx, 9, 0); g.add(mast);
  }
  // containers on deck (colourful, recognisable)
  const contCols = ["#c0353a", "#2a6ab0", "#d8b45a", "#3a8a3a"];
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(boxGeo(V(-12 + i * 3.2, 3.2, -1.6), V(-9.4 + i * 3.2, 5.2, 1.6)), lam("alvCont" + i, () => ({ color: contCols[i % 4] })));
    g.add(c);
  }
  // bridge windows (dark row on the white superstructure) + radar bar on top
  const winM = lam("alvShipWin", () => ({ color: "#1a2a3a" }));
  for (let i = 0; i < 5; i++) {
    const w = new THREE.Mesh(boxGeo(V(-5 + i * 2.1, 4.6, 1.82), V(-3.6 + i * 2.1, 5.6, 1.9)), winM);
    g.add(w);
  }
  const radar = new THREE.Mesh(boxGeo(V(-1.2, 8.5, -0.15), V(1.2, 8.8, 0.15)), whiteM);
  g.add(radar);
  // v4 (verifikasi render v85: kapal seperti balok mainan kecil di horizon):
  // dipindah (-28,-70) -> (-22,-54) + skala 0,55 -> 0,85 (panjang ~24 m,
  // terbaca sebagai kapal besar, bukan balok).
  g.position.set(-22, 0, -54); g.rotation.y = 0.35; g.scale.setScalar(0.85); // far away: ~24 m long on screen
  return g;
};

/** Pacific current map board (S7): wooden frame + posts + painted map + raft. */
const mapBoardGroup = (): THREE.Group => {
  const g = new THREE.Group();
  const frameM = lam("alvFrame", () => ({ color: "#6a4a2a" }));
  const mapM = new THREE.MeshLambertMaterial({ map: mapTex() });
  const board = new THREE.Mesh(new THREE.PlaneGeometry(8, 5), mapM);
  board.position.set(0, 2.6, 0); g.add(board);
  const b = new Batch();
  b.add(boxGeo(V(-4.15, 0, -0.08), V(4.15, 0.15, 0.08)), frameM);
  b.add(boxGeo(V(-4.15, 5.05, -0.08), V(4.15, 5.2, 0.08)), frameM);
  b.add(boxGeo(V(-4.15, 0, -0.08), V(-4.0, 5.2, 0.08)), frameM);
  b.add(boxGeo(V(4.0, 0, -0.08), V(4.15, 5.2, 0.08)), frameM);
  b.add(boxGeo(V(-3.6, -1.2, -0.12), V(-3.3, 0, 0.12)), frameM);
  b.add(boxGeo(V(3.3, -1.2, -0.12), V(3.6, 0, 0.12)), frameM);
  b.build(g);
  g.position.set(0, 0, -14);
  return g;
};
/** mini panga (0.6 m) that drifts along the dashed line on the map. */
const mapBoatGroup = (): THREE.Group => {
  const g = new THREE.Group();
  const white = lam("alvMiniWhite", () => ({ color: "#f2f0e8" }));
  const blue = lam("alvMiniBlue", () => ({ color: "#2a6ab0" }));
  const shape = new THREE.Shape();
  shape.moveTo(-0.3, -0.09); shape.lineTo(0.2, -0.09);
  shape.quadraticCurveTo(0.3, -0.06, 0.32, 0); shape.quadraticCurveTo(0.3, 0.06, 0.2, 0.09);
  shape.lineTo(-0.3, 0.09); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.09, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2); geo.translate(0, 0.09, 0);
  const hull = new THREE.Mesh(geo, white); g.add(hull);
  const inner = new THREE.Mesh(boxGeo(V(-0.28, 0.05, -0.07), V(0.24, 0.08, 0.07)), blue);
  g.add(inner);
  return g;
};

export type PattimuraSet = {
  boat: THREE.Group; swells: THREE.Mesh[]; foamBoat: THREE.Mesh; foamShore: THREE.Mesh;
  turtle: THREE.Group; ship: THREE.Group; moon: THREE.Group;
  mapBoard: THREE.Group; mapBoat: THREE.Group; stormClouds: THREE.Group;
  harbour: THREE.Group; atoll: THREE.Group; bolt: THREE.Group;
  grassMats: THREE.MeshLambertMaterial[];
};

export const buildFuture = (root: THREE.Object3D, _kit: Kit, _rays: unknown[] = []): PattimuraSet => {
  void _kit; void _rays;
  // ---- ocean: huge water plane + crest texture ----
  const waterTex = water();
  rep(waterTex, 60, 60);
  const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(900, 900),
    new THREE.MeshLambertMaterial({ map: waterTex }), // texture colour as-is (no dark multiply)
  );
  ocean.rotation.x = -Math.PI / 2; ocean.position.y = -0.02; ocean.receiveShadow = true;
  root.add(ocean);
  // ---- big swell waves (flattened spheres, crest-white tops) ----
  // v5 (verifikasi render v2: ombak S3 mulus tanpa buih): crest kini material
  // BASIC terang (bukan Lambert — di bawah cahaya badai yang redup, Lambert
  // #cfeef8 jadi abu-abu gelap dan tidak terbaca sebagai buih) + menunggangi
  // puncak swell (userData.isCrest/swellSY dibaca world.ts).
  const swellM = lam("alvSwell", () => ({ color: "#2a7ab8" }));
  const crestM = new THREE.MeshBasicMaterial({ color: "#e8f8ff", fog: true });
  const swells: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.3, d = 14 + (i % 4) * 9;
    const swellSY = 1.6 + hh(i, 5) * 1.2;
    const s = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), swellM);
    s.scale.set(9 + hh(i, 3) * 6, swellSY, 5 + hh(i, 7) * 3);
    s.position.set(Math.cos(a) * d, -0.4, Math.sin(a) * d - 6);
    s.rotation.y = a;
    swells.push(s); root.add(s);
    const crest = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), crestM);
    crest.scale.set(8 + hh(i, 3) * 5, 0.5, 4 + hh(i, 7) * 2.5);
    // duduk DI ATAS puncak swell (puncak = −0,4 + swellSY), bukan di y tetap
    crest.position.set(Math.cos(a) * d, -0.4 + swellSY - 0.15, Math.sin(a) * d - 6);
    crest.rotation.y = a;
    crest.userData.isCrest = true; crest.userData.swellSY = swellSY;
    swells.push(crest); root.add(crest);
  }
  // ---- foam rings: around the boat + around the atoll shore ----
  const foamM = new THREE.MeshBasicMaterial({ color: "#e8f8ff", transparent: true, opacity: 0.85, depthWrite: false });
  const foamBoat = new THREE.Mesh(new THREE.RingGeometry(4.2, 5.6, 40), foamM);
  foamBoat.rotation.x = -Math.PI / 2; foamBoat.position.y = 0.03; root.add(foamBoat);
  const foamShore = new THREE.Mesh(new THREE.RingGeometry(20.5, 23.5, 48), foamM.clone());
  foamShore.rotation.x = -Math.PI / 2; foamShore.position.set(0, 0.03, -55); root.add(foamShore);
  // ---- the panga ----
  const boat = pangaGroup();
  root.add(boat);
  // ---- harbour (Costa Azul): pier + houses + palms + crates + beached boats ----
  const harbour = new THREE.Group();
  {
    const b = new Batch();
    const pierM = lam("alvPier", () => ({ map: planks() }));
    // pier deck (planks) + posts
    b.add(boxGeo(V(-12, 0.25, -10), V(12, 0.45, -6.5)), pierM);
    for (let x = -11; x <= 11; x += 2.5) for (const z of [-9.5, -7] as const) {
      b.add(boxGeo(V(x - 0.12, -0.4, z - 0.12), V(x + 0.12, 0.3, z + 0.12)), lam("alvPost", () => ({ color: "#5a4632" })));
    }
    b.build(harbour);
    const wallCols = ["#e8d8b0", "#d8a878", "#b8d0c8", "#e8b8a0", "#c8b8d8", "#f0e0c0"];
    const roofCols = ["#a84a3a", "#8a5a3a", "#4a6a8a", "#b03a3a", "#6a4a3a", "#a84a3a"];
    // v4 (verifikasi render v85: cuma ~3,5 rumah + 3 palem terbaca — desa
    // terlalu lebar untuk frustum 9:16 S2): dirapatkan ke x -13,5..13,5 (jarak
    // 5,4 m, lebar 4,5-6 m) dan z -20 supaya 6 rumah + 7 palem masuk frame
    // (kamera S2 juga mundur + fov 70; camtest-v4: rumah5/palem6 sempat keluar
    // 6-30 px -> dipersempit lagi).
    for (let i = 0; i < 6; i++) {
      harbour.add(houseGroup(-13.5 + i * 5.4, -20 - (i % 2) * 1, (hh(i, 3) - 0.5) * 0.3, 4.5 + hh(i, 5) * 1.5, 4.5, 3 + hh(i, 7) * 1.2, wallCols[i], roofCols[i]));
    }
    // palms along the shore
    for (let i = 0; i < 7; i++) harbour.add(palmGroup(-11.5 + i * 3.83, -15 - (i % 3) * 2, 0.9 + hh(i, 11) * 0.4, (hh(i, 13) - 0.5) * 0.3));
    // crates + barrels on the pier
    const crateM = lam("alvCrate", () => ({ color: "#a8724a" }));
    for (let i = 0; i < 5; i++) {
      const c = new THREE.Mesh(boxGeo(V(0, 0, 0), V(0.8, 0.8, 0.8)), crateM);
      c.position.set(-9 + i * 2.2, 0.45, -7.5 - (i % 2) * 0.8); c.rotation.y = hh(i, 3); c.castShadow = true;
      harbour.add(c);
    }
    const barrelM = lam("alvBarrel", () => ({ color: "#3a5a8a" }));
    for (let i = 0; i < 4; i++) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 12), barrelM);
      bar.position.set(7 + i * 1.1, 0.9, -8.5); bar.castShadow = true; harbour.add(bar);
    }
    // two beached pangas beside the pier
    for (const [bx, bz, yaw] of [[-14, -4, 0.4], [14, -3.5, -0.5]] as const) {
      const bp = pangaGroup();
      bp.position.set(bx, 0.4, bz); bp.rotation.y = yaw; // beached: hull bottom on the sand
      harbour.add(bp);
    }
    // fishing nets piled on the pier
    const netM = lam("alvNetPile", () => ({ color: "#c8b078" }));
    for (let i = 0; i < 3; i++) {
      const pile = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), netM);
      pile.scale.y = 0.5; pile.position.set(-6 + i * 1.4, 0.7, -9); harbour.add(pile);
    }
  }
  root.add(harbour);
  // ---- Ebon Atoll: sand disc + lagoon ring + palms + rocks + bushes ----
  const atoll = new THREE.Group();
  {
    const sand = new THREE.Mesh(new THREE.CircleGeometry(20, 48), new THREE.MeshLambertMaterial({ map: sandTex() }));
    sand.rotation.x = -Math.PI / 2; sand.position.set(0, 0.15, -55); sand.receiveShadow = true;
    atoll.add(sand);
    const lagoon = new THREE.Mesh(
      new THREE.RingGeometry(20, 45, 48),
      new THREE.MeshLambertMaterial({ color: "#3ad8d8", transparent: true, opacity: 0.85 }),
    );
    lagoon.rotation.x = -Math.PI / 2; lagoon.position.set(0, 0.02, -55);
    atoll.add(lagoon);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.4, d = 8 + hh(i, 3) * 9;
      atoll.add(palmGroup(Math.cos(a) * d, -55 + Math.sin(a) * d, 1.0 + hh(i, 5) * 0.5, (hh(i, 7) - 0.5) * 0.35));
    }
    const rockM = lam("alvRock", () => ({ color: "#8a8a80" }));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.9, d = 15 + hh(i, 3) * 4;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6 + hh(i, 5) * 0.7, 0), rockM);
      rock.scale.y = 0.6; rock.position.set(Math.cos(a) * d, 0.3, -55 + Math.sin(a) * d);
      rock.rotation.y = hh(i, 7) * 3; rock.castShadow = true;
      atoll.add(rock);
    }
    const bushM = lam("alvBush", () => ({ color: "#2a7a3a" }));
    for (let i = 0; i < 10; i++) {
      let a = (i / 10) * Math.PI * 2 + 0.2, d = 5 + hh(i, 3) * 12;
      let bx = Math.cos(a) * d, bz = -55 + Math.sin(a) * d;
      // v5 (verifikasi render v2: bush2 (a≈1,46, d≈14) mendarat 2,3 m dari
      // kamera S9 — gumpalan gelap memenuhi pojok kanan bawah f1700/f1770/
      // f1850): semak yang terlalu dekat dengan kamera S9 digeser sudutnya
      // +0,6 rad menjauhi kamera.
      if (Math.hypot(bx - 0.5, bz + 39) < 4.5) { a += 0.6; bx = Math.cos(a) * d; bz = -55 + Math.sin(a) * d; }
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.8 + hh(i, 5) * 0.7, 10, 8), bushM);
      bush.scale.y = 0.7; bush.position.set(bx, 0.4, bz);
      bush.castShadow = true;
      atoll.add(bush);
    }
    // grass tufts on the sand (real-grass blades look: thin cones, 2 greens)
    const g1 = lam("alvGrass1", () => ({ color: "#4a9a3a" }));
    const g2 = lam("alvGrass2", () => ({ color: "#6ab84a" }));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + 0.7, d = 4 + hh(i, 3) * 14;
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 6), i % 2 ? g1 : g2);
      tuft.position.set(Math.cos(a) * d, 0.5, -55 + Math.sin(a) * d);
      atoll.add(tuft);
    }
  }
  root.add(atoll);
  // ---- sea turtle, big ship, moon, map board + mini boat ----
  const turtle = turtleGroup();
  root.add(turtle);
  const ship = shipGroup();
  root.add(ship);
  const moon = new THREE.Group();
  {
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 32),
      new THREE.MeshBasicMaterial({ color: "#fff8dc", fog: false }),
    );
    moon.add(disc);
    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(7, 32),
      new THREE.MeshBasicMaterial({ color: "#fff8dc", transparent: true, opacity: 0.25, fog: false, depthWrite: false }),
    );
    halo.position.z = -0.1;
    moon.add(halo);
    // craters (grey dots on the disc)
    const craterM = new THREE.MeshBasicMaterial({ color: "#d8d0b8", fog: false });
    for (const [cx, cy, cr] of [[-1.5, 1, 0.7], [1.2, -0.8, 0.9], [0.3, 1.8, 0.5], [-0.5, -1.6, 0.6]] as const) {
      const c = new THREE.Mesh(new THREE.CircleGeometry(cr, 16), craterM);
      c.position.set(cx, cy, 0.05); moon.add(c);
    }
    moon.position.set(-25, 28, -90);
  }
  root.add(moon);
  const mapBoard = mapBoardGroup();
  root.add(mapBoard);
  const mapBoat = mapBoatGroup();
  root.add(mapBoat);
  // ---- storm clouds: dark puff spheres high around the boat ----
  const stormClouds = new THREE.Group();
  {
    const darkM = lam("alvStormCloud", () => ({ color: "#4a4a58" }));
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2, d = 40 + hh(i, 3) * 30;
      for (let j = 0; j < 3; j++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(8 + hh(i + j, 5) * 6, 10, 8), darkM);
        puff.scale.y = 0.45;
        puff.position.set(Math.cos(a) * d + (j - 1) * 9, 32 + hh(i, 7) * 8, Math.sin(a) * d - 10);
        stormClouds.add(puff);
      }
    }
  }
  root.add(stormClouds);
  // ---- lightning bolt (S3 storm): jagged branched bolt, NOT a full-frame
  //  white flash (v4, verifikasi render v85: kilat f420 = flash putih penuh
  //  frame). Dibangun di origin; posisi + hadap kamera diatur world.ts saat
  //  flashAt(f) > 0; cabang kecil di tengah menambah bentuk petir bercabang.
  const bolt = new THREE.Group();
  {
    const boltM = new THREE.MeshBasicMaterial({ color: "#ffffff", fog: false, transparent: true, opacity: 0.95 });
    const boltM2 = new THREE.MeshBasicMaterial({ color: "#cfe4ff", fog: false, transparent: true, opacity: 0.7 });
    const pts: [number, number][] = [[0, 6], [0.9, 3.2], [-0.7, 0.4], [0.8, -2.6], [-0.3, -6]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const len = Math.hypot(x1 - x0, y1 - y0);
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.35, len, 0.1), boltM);
      seg.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0);
      seg.rotation.z = Math.atan2(x1 - x0, y1 - y0);
      bolt.add(seg);
    }
    // branch: short zigzag off the middle joint
    const bpts: [number, number][] = [[-0.7, 0.4], [-2.2, -0.8], [-3.0, -2.4]];
    for (let i = 0; i < bpts.length - 1; i++) {
      const [x0, y0] = bpts[i], [x1, y1] = bpts[i + 1];
      const len = Math.hypot(x1 - x0, y1 - y0);
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.22, len, 0.1), boltM2);
      seg.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0);
      seg.rotation.z = Math.atan2(x1 - x0, y1 - y0);
      bolt.add(seg);
    }
    bolt.visible = false;
  }
  root.add(bolt);
  // ---- extra sea birds' perches: driftwood + buoys near the boat (density) ----
  // v5 (verifikasi render v2: bola merah SETENGAH lingkaran di horizon f150/
  // f841/f920 — pelampung bola r=0,35 di y=0,1: setengahnya tenggelam, terbaca
  // seperti bola merah melayang): bola dinaikkan (pusat y=0,36 — lingkaran
  // PENUH di atas garis air) + tiang penanda supaya terbaca sebagai pelampung.
  const buoyM = lam("alvBuoy", () => ({ color: "#c0353a" }));
  const buoyMastM = lam("alvBuoyMast", () => ({ color: "#3a3a44" }));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.8, d = 10 + i * 3;
    const bx = Math.cos(a) * d, bz = Math.sin(a) * d;
    const buoy = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), buoyM);
    buoy.position.set(bx, 0.36, bz);
    root.add(buoy);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6), buoyMastM);
    mast.position.set(bx, 0.95, bz);
    root.add(mast);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), buoyM);
    tip.position.set(bx, 1.32, bz);
    root.add(tip);
  }
  void grass; void stone;
  return {
    boat, swells, foamBoat, foamShore, turtle, ship, moon,
    mapBoard, mapBoat, stormClouds, harbour, atoll, bolt, grassMats: [],
  };
};
