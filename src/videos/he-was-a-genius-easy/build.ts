// Static scenery for He Was A Genius (Video 76, Global, Ricks Clips #2,
// True Toon Tales): a LUXURY RESTAURANT interior — warm wood floor + red
// carpet, cream walls + dark wood wainscot, 3 lattice windows (warm glass),
// 7 white-clothed tables with plates + wine glasses + bottles + LIT table
// lamps, chandelier, paintings, sideboard; a STEEL KITCHEN behind the east
// doorway — white tile, stove + burners + range hood, steel counters,
// marble island (the Wellington macro stage), pendant lamps, shelves full of
// plates + hanging pans, fridge. Reference: ref frames f-01 (man at table,
// lattice window, table lamps, wine bottles), f-09 (head chef, tall black
// toque, steel kitchen, white tile), f-13 (kitchen finale, white toques).
// Merged batches (one mesh per material). Reuses the template's Batch /
// quad / tri / boxGeo / addVeg / paint helpers. Tekstur PBR wajib: NO flat
// colours on any large surface (skill video-detail-referensi) — wood grain,
// plaster, tile + grout, brushed steel, marble veins, carpet weave, cloth.
// WORLD LAYOUT (metres, y=0 ground) — SAME coordinates as story.ts / cast.ts:
// - DINING ROOM: x -12..12, z -10..10, walls 4 m, ceiling slab at y=4
//   (castShadow=false so the sun still lights the interior, but the room
//   reads closed — no sky strip above the walls in wide shots).
// - North wall z=-10: 3 lattice windows at x -8, 0, 8 (sill y 0.9, top 3.1).
// - East wall x=12: kitchen doorway z -3..-1, opening y 0..2.6.
// - MAN'S TABLE: (0,0,0); man stands at (0,0,-0.9). 6 guest tables:
//   (-5,-5), (5,-5), (-6,5), (6,5), (-9.5,-1), (9,4).
// - Chandelier above the man's table (0,3.2,0). Red carpet x -2.2..2.2,
//   z -4.5..4.5. Sideboard on the south wall.
// - KITCHEN: x 12..20, z -8..6 (white tile floor + walls). Stove (15.5,-7.5).
//   Wellington island (15,-4), marble top y 0.95 (cast.ts macro card at
//   y 0.98). Pendant lamps over the island at (14,2.3,-4), (16,2.3,-4).
// - Sky / clouds / birds / sun are world.ts's job, not this file's.
// Camera safety: the man's table, the island and the stove are the subjects
// and are never gated; small extras (guest chairs, plants, sideboard props)
// are gated by the inTheWay() sight-line test (rays from world.ts).
// Anti-flicker: no coplanar planes (offsets 0.02-0.1 m).
// Budget EASY: total mesh < 60, no DOF / bloom / MSAA.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { D0 } from "./story";
import { rng, ctex, rep, planksHD } from "./paint";
import { NOINK } from "./ink";
import { twoTone } from "./shade";

export type Kit = Record<string, THREE.Object3D>;
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------------- materials (shared, cached) ----------------
const mats = new Map<string, THREE.Material>();
export const lam = (key: string, make: () => THREE.MeshLambertMaterialParameters) => {
  let m = mats.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(make())); mats.set(key, m); }
  return m;
};
const lamOf = new Map<string, THREE.MeshLambertMaterial>();
// the nature kit ships a teal palette; our plaza wants storybook greens and browns
const GREENS = ["#62ae4c", "#56a447", "#72b853"];
const RECOLOR: Record<string, string> = { grass: "#6aab4f", leafsDark: "#4a9142", woodBark: "#8a5a3c", woodInner: "#e8cfa4", wood: "#a8724a",
  woodDark: "#7a4f33", dirt: "#8a6a4a", stone: "#b7b4ad" };
/** Kenney GLB materials -> Lambert, so the whole world shares one lighting model */
const toLambert = (m: THREE.Material) => {
  let l = lamOf.get(m.uuid);
  if (!l) {
    const s = m as THREE.MeshStandardMaterial;
    const col = m.name === "leafsGreen" ? GREENS[lamOf.size % 3] : RECOLOR[m.name];
    l = twoTone(new THREE.MeshLambertMaterial({ color: col ? new THREE.Color(col) : s.color?.clone() ?? new THREE.Color("#ffffff"), map: s.map ?? null, side: s.side, alphaTest: s.alphaTest }));
    lamOf.set(m.uuid, l);
  }
  return l;
};

// ---------------- geometry pieces ----------------
const f32 = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute) => {
  const out = new Float32Array(a.count * a.itemSize);
  for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) out[i * a.itemSize + k] = a.getComponent(i, k);
  return new THREE.Float32BufferAttribute(out, a.itemSize);
};
/** quad a,b,c,d counter-clockwise seen from its front; uv (u0,v0) at a, (u1,v1) at c */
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
/** axis box from min to max, texture tiled every `tile` metres (0 = one image per face) */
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

/** collects pieces by material and merges them into one static mesh per material */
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
  addObject(o: THREE.Object3D, m: THREE.Matrix4) {
    o.updateMatrixWorld(true);
    o.traverse((c) => {
      const mesh = c as THREE.Mesh;
      if (!mesh.isMesh) return;
      this.add(mesh.geometry, toLambert(Array.isArray(mesh.material) ? mesh.material[0] : mesh.material), new THREE.Matrix4().multiplyMatrices(m, mesh.matrixWorld));
    });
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

// ---------------- set dressing around the lens ----------------
/** a sight line of the film: from the lens toward the shot's subject, `len` along d (d has unit forward component) */
export type Ray = { o: THREE.Vector3; d: THREE.Vector3; len: number; core: boolean };
let sight: Ray[] = [];
/** does any sight line pass through this box? (centre lines only for small props, so they can still frame a shot) */
const inTheWay = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, coreOnly = false) => {
  for (const { o, d, len, core } of sight) {
    if (coreOnly && !core) continue;
    let t0 = 0, t1 = len;
    for (const [oo, dd, a, b] of [[o.x, d.x, x0, x1], [o.y, d.y, y0, y1], [o.z, d.z, z0, z1]]) {
      if (Math.abs(dd) < 1e-9) { if (oo < a || oo > b) t0 = Infinity; continue; }
      const ta = (a - oo) / dd, tb = (b - oo) / dd;
      t0 = Math.max(t0, Math.min(ta, tb)); t1 = Math.min(t1, Math.max(ta, tb));
    }
    if (t0 <= t1) return true;
  }
  return false;
};

/** merge several transformed geometries into one mesh (for the small hero props:
 *  tower railing, pump, mixer frame, work-table parts — one mesh per material) */
const mergedMesh = (parts: [THREE.BufferGeometry, THREE.Matrix4][], mat: THREE.Material) => {
  const geos = parts.map(([g, m]) => { const c = g.clone(); c.applyMatrix4(m); return c; });
  const mesh = new THREE.Mesh(mergeGeometries(geos, false)!, mat);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
};
const TX = (x: number, y: number, z: number) => new THREE.Matrix4().makeTranslation(x, y, z);

// ---------------- cartoon vegetation ----------------
// Kenney's faceted low-poly trees and box hedges -> rounded storybook shapes:
// clustered smooth spheres for canopies (the two-tone sun term gives each lobe
// a lit cap and a cool belly), tapered trunks, rounded-box hedges. Smooth
// normals mean the world ink draws clean silhouettes and lobe-to-lobe folds
// instead of a crease on every facet. NEVER a ball on a stick: every tree is
// a trunk + 3-5 layered canopy lobes.
type VegKind = "round" | "fat" | "tall" | "cone" | "bush" | "hedge";
const VEG: Record<string, VegKind> = {
  tree_oak: "round", tree_default: "round", tree_detailed: "round", tree_fat: "fat", "tree-high-round": "tall", tree: "tall",
  tree_cone: "cone", plant_bushLarge: "bush", plant_bushDetailed: "bush", plant_bush: "bush", hedge: "hedge",
};
const LEAF = ["#5aa83c", "#4c9a37", "#69b545", "#55a243", "#3f8f3c"];
/** canopy paint (equal px per metre on a unit sphere: 256 around x 128 pole to pole): light crown, darker belly,
 *  soft leaf-clump dabs (kept low contrast: the two-tone sun term does the main modelling) */
const leafTex = (i: number) => ctex("leafHD" + i, 256, 128, (g, r) => {
  const base = new THREE.Color(LEAF[i]), top = base.clone().offsetHSL(0.012, 0.03, 0.08), bot = base.clone().offsetHSL(-0.015, 0.0, -0.08);
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, "#" + top.getHexString()); gr.addColorStop(0.42, "#" + base.getHexString()); gr.addColorStop(1, "#" + bot.getHexString());
  g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
  for (let k = 0; k < 46; k++) {
    const x = r() * 256, y = 10 + r() * 108, rad = 5 + r() * 9, light = y < 64 ? r() < 0.7 : r() < 0.25;
    for (const ox of [-256, 0, 256]) {
      g.strokeStyle = light ? "rgba(225,255,170,0.22)" : "rgba(20,70,30,0.2)"; g.lineWidth = 2.5; g.lineCap = "round";
      g.beginPath(); g.arc(x + ox, y + rad * 0.6, rad, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    }
  }
});
const leafMat = (i: number) => lam("leafHD" + i, () => ({ map: leafTex(i) }));
const barkMat = () => lam("barkHD", () => ({ color: "#8f5d3b" }));
const vegGeo = new Map<string, THREE.BufferGeometry>();
const lobeGeo = (q: number) => {
  const k = "lobe" + q;
  let g = vegGeo.get(k);
  if (!g) { g = new THREE.SphereGeometry(1, [20, 14, 10][q], [14, 10, 7][q]); vegGeo.set(k, g); }
  return g;
};
const trunkGeo = () => {
  let g = vegGeo.get("trunk");
  if (!g) { g = new THREE.CylinderGeometry(0.6, 1, 1, 10, 1, true).translate(0, 0.5, 0); vegGeo.set("trunk", g); }
  return g;
};
/** rounded box (exact: inner box + radius), unit size along x, smooth normals; used for hedges */
const hedgeGeo = () => {
  let g = vegGeo.get("hedge");
  if (!g) {
    g = new THREE.BoxGeometry(1, 1, 1, 18, 10, 10);
    const p = g.attributes.position as THREE.BufferAttribute, n = g.attributes.normal as THREE.BufferAttribute;
    const R = [0.106, 0.29, 0.385], v = new THREE.Vector3(), e = new THREE.Vector3(), q = [0, 0, 0];
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      for (let a = 0; a < 3; a++) {
        const c = v.getComponent(a), lim = a === 1 && c < 0 ? 0.5 : 0.5 - R[a];
        q[a] = THREE.MathUtils.clamp(c, -lim, lim); e.setComponent(a, (c - q[a]) / R[a]);
      }
      const L = e.length();
      if (L < 1e-6) continue;
      e.divideScalar(L);
      p.setXYZ(i, q[0] + e.x * R[0], q[1] + e.y * R[1], q[2] + e.z * R[2]);
      const nn = new THREE.Vector3(e.x / R[0], e.y / R[1], e.z / R[2]).normalize();
      n.setXYZ(i, nn.x, nn.y, nn.z);
    }
    g.translate(0, 0.5, 0);
    vegGeo.set("hedge", g);
  }
  return g;
};
const yawQ = (a: number) => new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), a);
/** half-width of a cartoon plant of kind k and height h (for the sight-line test) */
const vegRad = (k: VegKind, h: number) => (k === "hedge" ? 1.7 : k === "bush" ? 0.85 * h : k === "tall" ? 0.2 * h : k === "cone" ? 0.27 * h : k === "fat" ? 0.44 * h : 0.39 * h);
/** add one cartoon plant to a batch: base at (x, y, z), height h, q = lobe detail (0 near .. 2 far) */
export const addVeg = (b: Batch, k: VegKind, x: number, y: number, z: number, h: number, seed: number, q = 0) => {
  const r = rng(Math.abs(Math.floor(seed)) % 200000 + 7), U = (a: number, c: number) => a + (c - a) * r();
  const leaf = leafMat(k === "cone" ? 4 : k === "hedge" ? 1 : Math.floor(r() * 4)), lobe = lobeGeo(q), yaw = r() * 6.28;
  const put = (px: number, py: number, pz: number, rad: number, sy = 0.9) =>
    b.add(lobe, leaf, new THREE.Matrix4().compose(V(x + px, y + py, z + pz), yawQ(r() * 6.28), V(rad, rad * sy, rad)));
  const trunk = (th: number, tr: number) =>
    b.add(trunkGeo(), barkMat(), new THREE.Matrix4().compose(V(x, y - 0.15, z), yawQ(yaw), V(tr, th + 0.15, tr)));
  const ring = (n: number, dist: number, r0: number, r1: number, cy: number, dy: number) => {
    const a0 = r() * 6.28;
    for (let i = 0; i < n; i++) {
      const a = a0 + (i * 6.28) / n + U(-0.35, 0.35), dd = dist * U(0.85, 1.12);
      put(Math.cos(a) * dd, cy + U(-dy, dy), Math.sin(a) * dd, U(r0, r1));
    }
  };
  if (k === "round" || k === "fat") {
    const f = k === "fat";
    trunk((f ? 0.4 : 0.48) * h, 0.055 * h);
    const cy = (f ? 0.58 : 0.64) * h;
    put(0, cy, 0, (f ? 0.29 : 0.26) * h);
    ring(f ? 5 : 4, (f ? 0.22 : 0.18) * h, (f ? 0.19 : 0.17) * h, (f ? 0.23 : 0.21) * h, cy - 0.05 * h, 0.04 * h);
    put(U(-0.05, 0.05) * h, cy + (f ? 0.15 : 0.17) * h, U(-0.05, 0.05) * h, (f ? 0.19 : 0.17) * h);
  } else if (k === "tall") {
    trunk(0.34 * h, 0.045 * h);
    put(0, 0.47 * h, 0, 0.17 * h, 1.3);
    put(U(-0.03, 0.03) * h, 0.65 * h, U(-0.03, 0.03) * h, 0.15 * h, 1.3);
    put(0, 0.82 * h, 0, 0.11 * h, 1.25);
    ring(3, 0.1 * h, 0.1 * h, 0.12 * h, 0.55 * h, 0.06 * h);
  } else if (k === "cone") {
    trunk(0.2 * h, 0.05 * h);
    put(0, 0.3 * h, 0, 0.26 * h, 0.62);
    put(0, 0.5 * h, 0, 0.2 * h, 0.66);
    put(0, 0.68 * h, 0, 0.14 * h, 0.75);
    put(0, 0.84 * h, 0, 0.08 * h, 1.0);
  } else if (k === "bush") {
    put(0, 0.46 * h, 0, 0.5 * h);
    ring(3, 0.42 * h, 0.32 * h, 0.38 * h, 0.32 * h, 0.04 * h);
  } else { // hedge segment, 3.3 m along local x
    b.add(hedgeGeo(), leaf, new THREE.Matrix4().compose(V(x, y - 0.06, z), new THREE.Quaternion(), V(3.3, h + 0.06, Math.max(0.9, h * 0.78))));
  }
};

// ---------------- restaurant textures (PBR wajib — warna datar DILARANG) ----------------
/** red carpet: deep red weave + darker border + gold trim lines */
const carpetTex = () => ctex("restCarpet", 512, 512, (g, r) => {
  g.fillStyle = "#8a2f2a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${120 + r() * 60},${30 + r() * 25},${25 + r() * 20},0.35)`; g.fillRect(r() * 512, r() * 512, 2, 2); }
  g.strokeStyle = "#6e211d"; g.lineWidth = 26; g.strokeRect(20, 20, 472, 472);
  g.strokeStyle = "#c9a24e"; g.lineWidth = 5; g.strokeRect(46, 46, 420, 420);
  g.strokeStyle = "rgba(201,162,78,0.7)"; g.lineWidth = 2; g.strokeRect(60, 60, 392, 392);
  // woven diamond motif in the middle band
  g.fillStyle = "rgba(201,162,78,0.55)";
  for (let x = 80; x < 512; x += 56) for (let y = 80; y < 512; y += 56) {
    g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 10, y); g.lineTo(x, y + 10); g.lineTo(x - 10, y); g.closePath(); g.fill();
  }
});
/** cream plaster: warm cream + fine noise + faint vertical streaks */
const creamPlasterTex = () => ctex("restPlaster", 512, 512, (g, r) => {
  g.fillStyle = "#efe3c8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3200; i++) { g.fillStyle = `rgba(${200 + r() * 40},${180 + r() * 35},${150 + r() * 30},0.25)`; g.fillRect(r() * 512, r() * 512, 2, 2); }
  for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(190,165,125,0.10)"; g.fillRect(r() * 512, 0, 3 + r() * 5, 512); }
  g.fillStyle = "rgba(255,248,230,0.35)"; g.fillRect(0, 0, 512, 60);
});
/** dark wood wainscot panels: vertical panels + grooves + top rail sheen */
const woodPanelTex = () => ctex("restPanel", 512, 512, (g, r) => {
  g.fillStyle = "#6e4b33"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 128) {
    g.fillStyle = "#5a3b28"; g.fillRect(x, 0, 6, 512);
    g.fillStyle = "#7d563d"; g.fillRect(x + 8, 0, 120, 512);
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(60,35,20,0.25)"; g.fillRect(x + 8 + r() * 110, r() * 512, 1.5, 20 + r() * 60); }
    g.strokeStyle = "rgba(40,22,12,0.6)"; g.lineWidth = 3; g.strokeRect(x + 14, 24, 100, 464);
  }
  g.fillStyle = "#8a6a44"; g.fillRect(0, 0, 512, 18); // top rail
  g.fillStyle = "rgba(255,220,170,0.25)"; g.fillRect(0, 0, 512, 5);
});
/** white kitchen tile: glossy white squares + grey grout + faint speckle */
const tileTex = () => ctex("restTile", 512, 512, (g, r) => {
  g.fillStyle = "#e8e4dc"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = "rgba(160,160,150,0.2)"; g.fillRect(r() * 512, r() * 512, 2, 2); }
  g.strokeStyle = "#a8a49c"; g.lineWidth = 4;
  for (let i = 0; i <= 4; i++) {
    g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke();
    g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke();
  }
  g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(0, 0, 128, 128);
});
/** brushed stainless steel: light grey + horizontal streaks */
const steelTex = () => ctex("restSteel", 512, 512, (g, r) => {
  g.fillStyle = "#b9bec4"; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    const v = 165 + Math.floor(r() * 40);
    g.fillStyle = `rgba(${v},${v + 4},${v + 10},0.5)`; g.fillRect(0, y, 512, 1);
  }
  for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(0, r() * 512, 512, 2 + r() * 4); }
});
/** white marble: pale base + grey veins */
const marbleTex = () => ctex("restMarble", 512, 512, (g, r) => {
  g.fillStyle = "#f2efe8"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 12; i++) {
    g.strokeStyle = `rgba(120,120,125,${0.25 + r() * 0.3})`; g.lineWidth = 1.5 + r() * 2;
    g.beginPath();
    let x = r() * 512, y = 0;
    g.moveTo(x, y);
    while (y < 512) { y += 40 + r() * 60; x += (r() - 0.5) * 120; g.lineTo(x, y); }
    g.stroke();
  }
  for (let i = 0; i < 800; i++) { g.fillStyle = "rgba(150,150,155,0.18)"; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** warm window glass: amber glow, brighter at the centre */
const glassWarmTex = () => ctex("restGlassWarm", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 110, 20, 128, 128, 180);
  gr.addColorStop(0, "#ffe9b0"); gr.addColorStop(0.6, "#ffcf7d"); gr.addColorStop(1, "#e8a04a");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(30, 20, 40, 216);
});
/** white tablecloth: white weave + faint check */
const clothTex = () => ctex("restCloth", 256, 256, (g, r) => {
  g.fillStyle = "#f7f2e8"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1200; i++) { g.fillStyle = "rgba(200,190,170,0.3)"; g.fillRect(r() * 256, r() * 256, 1.5, 1.5); }
  g.strokeStyle = "rgba(190,180,160,0.25)"; g.lineWidth = 1;
  for (let i = 0; i <= 8; i++) {
    g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, 256); g.stroke();
    g.beginPath(); g.moveTo(0, i * 32); g.lineTo(256, i * 32); g.stroke();
  }
});
/** small framed paintings: 3 variants (still life / landscape / portrait-ish),
 *  painted with a few bold shapes so they read in 1 s at a distance. */
const paintingTex = (v: number) => ctex("restPaint" + v, 256, 192, (g) => {
  if (v === 0) { // still life: fruit bowl on a table
    g.fillStyle = "#3a5a7a"; g.fillRect(0, 0, 256, 192);
    g.fillStyle = "#8a6a44"; g.fillRect(0, 140, 256, 52);
    g.fillStyle = "#c8352c"; g.beginPath(); g.arc(100, 120, 26, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#e8702c"; g.beginPath(); g.arc(140, 110, 24, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#f2c230"; g.beginPath(); g.arc(120, 88, 20, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#4c9a37"; g.fillRect(118, 60, 6, 26);
    g.fillStyle = "#e8e4dc"; g.beginPath(); g.ellipse(120, 140, 70, 14, 0, 0, Math.PI * 2); g.fill();
  } else if (v === 1) { // landscape: hills + sun + lake
    g.fillStyle = "#ffd9a0"; g.fillRect(0, 0, 256, 192);
    g.fillStyle = "#f2c230"; g.beginPath(); g.arc(200, 40, 24, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#5aa83c"; g.beginPath(); g.moveTo(0, 120); g.lineTo(90, 70); g.lineTo(180, 120); g.lineTo(256, 80); g.lineTo(256, 192); g.lineTo(0, 192); g.fill();
    g.fillStyle = "#3a6ab5"; g.fillRect(0, 150, 256, 42);
    g.fillStyle = "#ffffff"; g.fillRect(40, 158, 60, 4); g.fillRect(150, 170, 70, 4);
  } else { // portrait-ish: vase + flowers
    g.fillStyle = "#7a4a5a"; g.fillRect(0, 0, 256, 192);
    g.fillStyle = "#e8e4dc"; g.beginPath(); g.ellipse(128, 150, 34, 42, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#3a6ab5"; g.fillRect(124, 108, 8, 44);
    for (const [fx, fy, col] of [[100, 70, "#c8352c"], [128, 55, "#f2c230"], [156, 70, "#e8706a"], [114, 88, "#f5f2ea"], [142, 88, "#c8352c"]] as const) {
      g.fillStyle = col; g.beginPath(); g.arc(fx, fy, 14, 0, Math.PI * 2); g.fill();
    }
    g.strokeStyle = "#4c9a37"; g.lineWidth = 4;
    g.beginPath(); g.moveTo(128, 108); g.lineTo(100, 70); g.moveTo(128, 108); g.lineTo(156, 70); g.stroke();
  }
});

// ---------------- shared materials ----------------
const woodFloorMat = () => lam("restFloorWood", () => ({ map: rep(planksHD(), 1, 1) }));
const carpetMat = () => lam("restCarpet", () => ({ map: carpetTex() }));
const plasterMat = () => lam("restPlaster", () => ({ map: creamPlasterTex() }));
const panelMat = () => lam("restPanel", () => ({ map: woodPanelTex() }));
const tileMat = () => lam("restTile", () => ({ map: tileTex() }));
const steelMat = () => lam("restSteel", () => ({ map: steelTex() }));
const marbleMat = () => lam("restMarble", () => ({ map: marbleTex() }));
const clothMat = () => lam("restCloth", () => ({ map: clothTex(), side: THREE.DoubleSide }));
const darkWoodMat = () => lam("restDarkWood", () => ({ color: "#5a3b28" }));
const brassMat = () => lam("restBrass", () => ({ color: "#c9a24e" }));
const ironMat2 = () => lam("restIron", () => ({ color: "#3a3a40" }));
const plateMat = () => lam("restPlate", () => ({ color: "#f7f2e8" }));
const bottleMat = () => lam("restBottle", () => ({ color: "#2a4a2a" }));
const glassMat = () => lam("restGlassBlue", () => ({ color: "#cfe4f2" }));
const warmGlowMat = new THREE.MeshBasicMaterial({ color: "#ffe9b0" });
const windowGlassMat = new THREE.MeshBasicMaterial({ map: glassWarmTex() });

/** axis box helper (Batch) */
const addBox = (b: Batch, mat: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tile = 0) =>
  b.add(boxGeo(V(x0, y0, z0), V(x1, y1, z1), tile), mat);

/** dining-room wall with 3 lattice windows (sill 0.9, top 3.1) — built from
 *  segments so the window holes are real openings, not painted on. */
const northWall = (b: Batch) => {
  const m = plasterMat();
  const wins = [-8, 0, 8], hw = 0.9; // half width
  let x = -12;
  for (const wx of wins) {
    addBox(b, m, x, 0, -10.3, wx - hw, 4, -10); // full-height pier
    addBox(b, m, wx - hw, 0, -10.3, wx + hw, 0.9, -10); // below sill
    addBox(b, m, wx - hw, 3.1, -10.3, wx + hw, 4, -10); // above window
    x = wx + hw;
  }
  addBox(b, m, x, 0, -10.3, 12, 4, -10);
  // lattice windows: wood frame + mullion grid + warm glass + sill
  const wood = darkWoodMat();
  for (const wx of wins) {
    addBox(b, wood, wx - hw - 0.06, 0.84, -10.18, wx + hw + 0.06, 0.9, -10.02); // sill
    addBox(b, wood, wx - hw - 0.06, 0.9, -10.18, wx - hw, 3.16, -10.02); // left jamb
    addBox(b, wood, wx + hw, 0.9, -10.18, wx + hw + 0.06, 3.16, -10.02); // right jamb
    addBox(b, wood, wx - hw - 0.06, 3.1, -10.18, wx + hw + 0.06, 3.16, -10.02); // head
    b.add(quad(V(wx - hw, 0.9, -10.06), V(wx + hw, 0.9, -10.06), V(wx + hw, 3.1, -10.06), V(wx - hw, 3.1, -10.06)), windowGlassMat);
    for (let i = -1; i <= 1; i++) // vertical mullions
      addBox(b, wood, wx + i * 0.6 - 0.025, 0.9, -10.1, wx + i * 0.6 + 0.025, 3.1, -10.04);
    for (let i = 0; i < 3; i++) { // horizontal mullions
      const wy = 1.35 + i * 0.55;
      addBox(b, wood, wx - hw, wy - 0.025, -10.1, wx + hw, wy + 0.025, -10.04);
    }
  }
};

/** one dining chair: seat + back + 4 legs, facing `yaw` */
const chair = (b: Batch, x: number, z: number, yaw: number) => {
  if (inTheWay(x - 0.3, x + 0.3, 0, 1.1, z - 0.3, z + 0.3, true)) return;
  const wood = darkWoodMat();
  const M = (px: number, py: number, pz: number) => new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z).multiply(new THREE.Matrix4().makeTranslation(px, py, pz));
  b.add(boxGeo(V(-0.23, 0.42, -0.23), V(0.23, 0.47, 0.23)), wood, M(0, 0, 0));
  b.add(boxGeo(V(-0.23, 0.47, -0.25), V(0.23, 1.05, -0.2)), wood, M(0, 0, 0));
  for (const [lx, lz] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]] as const)
    b.add(boxGeo(V(lx - 0.025, 0, lz - 0.025), V(lx + 0.025, 0.44, lz + 0.025)), wood, M(0, 0, 0));
};

/** one set dining table: wood top + white cloth + 2 plates + 2 wine glasses +
 *  wine bottle + LIT table lamp. Chairs only where the caller asks. */
const diningTable = (b: Batch, x: number, z: number, yaw = 0) => {
  const wood = darkWoodMat();
  const M = (px: number, py: number, pz: number) => new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z).multiply(new THREE.Matrix4().makeTranslation(px, py, pz));
  // top + cloth (cloth overhangs the top by 0.05, skirt hangs to y 0.42)
  b.add(boxGeo(V(-0.8, 0.7, -0.45), V(0.8, 0.76, 0.45)), wood, M(0, 0, 0));
  b.add(boxGeo(V(-0.85, 0.74, -0.5), V(0.85, 0.79, 0.5)), clothMat(), M(0, 0, 0));
  for (const s of [-1, 1] as const) {
    b.add(quad(V(-0.85, 0.42, s * 0.5), V(0.85, 0.42, s * 0.5), V(0.85, 0.76, s * 0.5), V(-0.85, 0.76, s * 0.5)), clothMat(), M(0, 0, 0));
    b.add(quad(V(s * 0.85, 0.42, -0.5), V(s * 0.85, 0.42, 0.5), V(s * 0.85, 0.76, 0.5), V(s * 0.85, 0.76, -0.5)), clothMat(), M(0, 0, 0));
  }
  // 4 legs
  for (const [lx, lz] of [[-0.7, -0.35], [0.7, -0.35], [-0.7, 0.35], [0.7, 0.35]] as const)
    b.add(boxGeo(V(lx - 0.04, 0, lz - 0.04), V(lx + 0.04, 0.72, lz + 0.04)), wood, M(0, 0, 0));
  // 2 plates + 2 wine glasses + wine bottle (on the cloth, y 0.79)
  for (const px of [-0.45, 0.45]) {
    b.add(new THREE.CylinderGeometry(0.14, 0.11, 0.025, 20), plateMat(), M(px, 0.8, -0.12));
    b.add(new THREE.CylinderGeometry(0.015, 0.015, 0.14, 8), glassMat(), M(px, 0.88, 0.18));
    b.add(new THREE.CylinderGeometry(0.055, 0.035, 0.09, 12), glassMat(), M(px, 0.97, 0.18));
  }
  b.add(new THREE.CylinderGeometry(0.05, 0.05, 0.26, 12), bottleMat(), M(-0.15, 0.92, 0.22));
  b.add(new THREE.CylinderGeometry(0.018, 0.022, 0.09, 8), bottleMat(), M(-0.15, 1.09, 0.22));
  // LIT table lamp (LEFT side, x -0.62 — GATE FIX 5 Des 2026: lampu di tengah-belakang
  // menutupi dagu/dada pria di CU S1/S3 (still hook/press); di sisi kiri ia membingkai,
  // bukan menghalangi. Brass base + stem + warm shade + glowing bulb)
  b.add(new THREE.CylinderGeometry(0.06, 0.075, 0.03, 12), brassMat(), M(-0.62, 0.805, -0.28));
  b.add(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 8), brassMat(), M(-0.62, 0.93, -0.28));
  b.add(new THREE.CylinderGeometry(0.07, 0.1, 0.13, 14, 1, true), warmGlowMat, M(-0.62, 1.1, -0.28));
  b.add(new THREE.SphereGeometry(0.045, 10, 8), warmGlowMat, M(-0.62, 1.06, -0.28));
};

/** chandelier above the man's table: chain + brass ring + 6 candle arms */
const chandelier = (b: Batch) => {
  const brass = brassMat();
  b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 8), ironMat2(), TX(0, 3.75, 0));
  b.add(new THREE.TorusGeometry(0.5, 0.045, 8, 28).rotateX(Math.PI / 2), brass, TX(0, 3.2, 0));
  b.add(new THREE.TorusGeometry(0.28, 0.035, 8, 20).rotateX(Math.PI / 2), brass, TX(0, 3.35, 0));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const px = 0.5 * Math.cos(a), pz = 0.5 * Math.sin(a);
    b.add(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 6), brass, TX(px, 3.32, pz));
    b.add(new THREE.SphereGeometry(0.045, 10, 8), warmGlowMat, TX(px, 3.44, pz));
    b.add(new THREE.SphereGeometry(0.03, 8, 6), glassMat(), TX(px * 0.8, 3.05, pz * 0.8)); // crystal drop
  }
  b.add(new THREE.SphereGeometry(0.09, 12, 10), brass, TX(0, 3.2, 0));
};

/** wall sconce: arm out from the wall + bracket + warm shade + glowing bulb
 *  (local +z points into the room; the caller puts local z=0 on the wall face) */
const sconce = (b: Batch, x: number, y: number, z: number, yaw: number) => {
  const M = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
  b.add(new THREE.CylinderGeometry(0.015, 0.015, 0.1, 8).rotateX(Math.PI / 2), brassMat(), M.clone().multiply(TX(0, -0.08, 0.035)));
  b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 8), brassMat(), M.clone().multiply(TX(0, -0.08, 0.06)));
  b.add(new THREE.CylinderGeometry(0.06, 0.09, 0.12, 12, 1, true), warmGlowMat, M.clone().multiply(TX(0, 0.06, 0.08)));
  b.add(new THREE.SphereGeometry(0.04, 10, 8), warmGlowMat, M.clone().multiply(TX(0, 0.02, 0.08)));
};

// ---------------- kitchen ----------------
/** stove at (15.5,-7.5): steel body + 4 burners + oven door + range hood */
const stove = (b: Batch) => {
  const steel = steelMat(), iron = ironMat2();
  addBox(b, steel, 14.5, 0, -7.9, 16.5, 0.88, -7.1);
  addBox(b, iron, 14.6, 0.88, -7.85, 16.4, 0.92, -7.15); // cooktop
  for (const [bx, bz] of [[15.0, -7.65], [16.0, -7.65], [15.0, -7.35], [16.0, -7.35]] as const)
    b.add(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 16), iron, TX(bx, 0.93, bz));
  // oven door (south face) + handle + control strip
  addBox(b, iron, 14.7, 0.15, -7.12, 16.3, 0.7, -7.08);
  addBox(b, steel, 14.7, 0.68, -7.14, 16.3, 0.72, -7.06);
  addBox(b, steel, 14.6, 0.78, -7.85, 16.4, 0.88, -7.8);
  // range hood: canopy + chimney up to the ceiling
  addBox(b, steel, 14.3, 2.2, -7.95, 16.7, 2.45, -6.95);
  addBox(b, steel, 14.9, 2.45, -7.7, 16.1, 4.0, -7.2);
  // a pot on the back burner (cast.ts pan sits at y 1.02, z -7.1 — keep clear)
  b.add(new THREE.CylinderGeometry(0.16, 0.14, 0.16, 16), steel, TX(16.0, 1.0, -7.65));
};
/** north counters + upper shelves with plates + faucet */
const northCounters = (b: Batch) => {
  const steel = steelMat();
  addBox(b, steel, 12.5, 0, -7.9, 14.3, 0.9, -7.2);
  addBox(b, steel, 16.7, 0, -7.9, 19.5, 0.9, -7.2);
  // upper shelves (wood) with stacked plates + pots
  const wood = darkWoodMat();
  for (const sy of [1.9, 2.5]) {
    addBox(b, wood, 12.6, sy, -7.85, 19.4, sy + 0.06, -7.35);
    for (let i = 0; i < 6; i++) {
      const px = 13.2 + i * 1.15;
      b.add(new THREE.CylinderGeometry(0.13, 0.11, 0.05, 14), plateMat(), TX(px, sy + 0.09, -7.6));
      b.add(new THREE.CylinderGeometry(0.13, 0.11, 0.05, 14), plateMat(), TX(px, sy + 0.14, -7.6));
    }
    b.add(new THREE.CylinderGeometry(0.16, 0.13, 0.2, 14), steel, TX(18.6, sy + 0.16, -7.6));
  }
  // faucet over the right counter (thin bent tubes)
  b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 8), steel, TX(18.2, 1.15, -7.75));
  b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 8).rotateX(Math.PI / 2), steel, TX(18.2, 1.4, -7.6));
  b.add(new THREE.CylinderGeometry(0.015, 0.015, 0.14, 8), steel, TX(18.2, 1.33, -7.45));
};
/** Wellington island (15,-4): steel base + marble top (top y 0.97) */
const island = (b: Batch) => {
  addBox(b, steelMat(), 13.9, 0, -4.6, 16.1, 0.9, -3.4);
  addBox(b, marbleMat(), 13.8, 0.9, -4.7, 16.2, 0.97, -3.3);
  // lower shelf with pots
  addBox(b, steelMat(), 14.0, 0.25, -4.5, 16.0, 0.3, -3.5);
  b.add(new THREE.CylinderGeometry(0.14, 0.12, 0.18, 12), steelMat(), TX(14.4, 0.39, -4.0));
  b.add(new THREE.CylinderGeometry(0.12, 0.1, 0.14, 12), ironMat2(), TX(15.6, 0.37, -4.0));
};
/** pendant lamp over the island: cord from the ceiling + shade + warm bulb */
const pendant = (b: Batch, x: number, z: number) => {
  b.add(new THREE.CylinderGeometry(0.012, 0.012, 1.55, 8), ironMat2(), TX(x, 3.22, z));
  b.add(new THREE.CylinderGeometry(0.05, 0.22, 0.22, 16, 1, true), brassMat(), TX(x, 2.35, z));
  b.add(new THREE.SphereGeometry(0.06, 10, 8), warmGlowMat, TX(x, 2.28, z));
};
/** east-wall shelves + hanging pans + fridge */
const eastWall = (b: Batch) => {
  const steel = steelMat(), wood = darkWoodMat();
  for (const sy of [1.7, 2.3, 2.9]) {
    addBox(b, wood, 19.55, sy, -5.5, 19.95, sy + 0.06, 3.5);
    for (let i = 0; i < 5; i++) {
      const pz = -4.8 + i * 1.9;
      b.add(new THREE.CylinderGeometry(0.12, 0.1, 0.16, 12), steel, TX(19.75, sy + 0.14, pz));
    }
  }
  // hanging rail + 3 pans above the island (y 2.0, x 14.2..15.8, z -4):
  // pans hang VERTICALLY (disc facing the room) on short hooks
  b.add(new THREE.CylinderGeometry(0.02, 0.02, 1.8, 8).rotateZ(Math.PI / 2), ironMat2(), TX(15, 2.0, -4));
  for (let i = 0; i < 3; i++) {
    const px = 14.3 + i * 0.7;
    b.add(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 16).rotateX(Math.PI / 2), ironMat2(), TX(px, 1.82, -4));
    b.add(boxGeo(V(px - 0.015, 1.97, -4.015), V(px + 0.015, 2.02, -3.985)), ironMat2());
  }
  // fridge: tall steel box + handles on the west face (door faces the kitchen)
  addBox(b, steel, 19.0, 0, 4.4, 19.9, 2.2, 5.8);
  addBox(b, ironMat2(), 18.94, 0.9, 4.5, 19.0, 1.6, 4.56);
  addBox(b, ironMat2(), 18.94, 0.9, 5.64, 19.0, 1.6, 5.7);
};

// ---------------- dining-room dressing ----------------
/** sideboard on the south wall + bottles + painting above it */
const sideboard = (b: Batch) => {
  const wood = darkWoodMat();
  addBox(b, wood, -4.2, 0, 9.35, -1.2, 0.88, 9.85);
  addBox(b, wood, -4.3, 0.88, 9.3, -1.1, 0.94, 9.9);
  for (const [bx, h, mat] of [[-3.8, 0.34, bottleMat()], [-3.0, 0.28, brassMat()], [-2.2, 0.4, bottleMat()], [-1.6, 0.26, plateMat()]] as const)
    b.add(new THREE.CylinderGeometry(0.06, 0.06, h, 12), mat, TX(bx, 0.94 + h / 2, 9.6));
  // fruit bowl on the sideboard
  b.add(new THREE.CylinderGeometry(0.16, 0.08, 0.07, 16), plateMat(), TX(-2.7, 0.98, 9.6));
  for (const [fx, fz, col] of [[-2.75, 9.55, "#c8352c"], [-2.65, 9.65, "#f2c230"], [-2.7, 9.6, "#e8702c"]] as const)
    b.add(new THREE.SphereGeometry(0.045, 10, 8), lam("restFruit" + col, () => ({ color: col })), TX(fx, 1.04, fz));
};
/** framed painting on a wall (quad + wood frame), facing into the room */
const painting = (b: Batch, x: number, y: number, z: number, yaw: number, v: number, w = 1.1, h = 0.85) => {
  const M = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
  const frame = darkWoodMat();
  const hw = w / 2 + 0.05, hh = h / 2 + 0.05;
  b.add(boxGeo(V(-hw, -hh, -0.03), V(hw, hh, 0.0)), frame, M);
  b.add(quad(V(-w / 2, -h / 2, 0.005), V(w / 2, -h / 2, 0.005), V(w / 2, h / 2, 0.005), V(-w / 2, h / 2, 0.005)),
    lam("restPaintMat" + v, () => ({ map: paintingTex(v) })), M);
};

/** potted plant: terracotta pot + bushy green top (addVeg "bush") */
const pottedPlant = (b: Batch, x: number, z: number, seed: number) => {
  if (inTheWay(x - 0.4, x + 0.4, 0, 1.0, z - 0.4, z + 0.4, true)) return;
  b.add(new THREE.CylinderGeometry(0.22, 0.17, 0.4, 14), lam("restPot", () => ({ color: "#a85a3a" })), TX(x, 0.2, z));
  addVeg(b, "bush", x, 0.38, z, 0.55, seed);
};

export type RestaurantSet = {
  chandelier: THREE.Group;
  island: THREE.Group;
  stove: THREE.Group;
};

/** build the whole restaurant. Returns the hero pieces (kept as groups so
 *  world.ts can hold them; they are static — always visible). The man's
 *  table, the island and the stove are the subjects and are never gated.
 *  Small extras (guest chairs, plants) are gated by the sight lines. */
export const buildRestaurant = (root: THREE.Object3D, kit: Kit, rays: Ray[] = []): RestaurantSet => {
  const b = new Batch(), r = rng(76);
  sight = rays;
  void kit;

  // ---- base slab under the whole building (unseen, stops z-fighting) ----
  addBox(b, lam("restBase", () => ({ color: "#8a7a68" })), -13.2, -0.5, -11.2, 21.2, 0, 7.2);

  // ---- floors: wood dining room + red carpet + white tile kitchen ----
  b.add(boxGeo(V(-12, 0, -10), V(12, 0.03, 10), 2), woodFloorMat());
  b.add(boxGeo(V(-2.2, 0.03, -4.5), V(2.2, 0.05, 4.5), 1), carpetMat());
  b.add(boxGeo(V(12, 0, -8), V(20, 0.03, 6), 1), tileMat());

  // ---- walls: dining room (plaster) + kitchen (tile) ----
  northWall(b);
  addBox(b, plasterMat(), -12, 0, 10, 12, 4, 10.3); // south wall
  addBox(b, plasterMat(), -12.3, 0, -10, -12, 4, 10); // west wall
  // east wall with the kitchen doorway (opening z -3..-1, y 0..2.6)
  addBox(b, plasterMat(), 12, 0, -10, 12.3, 4, -3);
  addBox(b, plasterMat(), 12, 2.6, -3, 12.3, 4, -1); // lintel over the door
  addBox(b, plasterMat(), 12, 0, -1, 12.3, 4, 10);
  // kitchen doorway frame + door swung open into the kitchen
  addBox(b, darkWoodMat(), 11.94, 0, -3.06, 12.36, 2.66, -2.94);
  addBox(b, darkWoodMat(), 11.94, 0, -0.94, 12.36, 2.66, -1.06);
  addBox(b, darkWoodMat(), 11.94, 2.6, -3.06, 12.36, 2.72, -0.94);
  {
    const doorM = new THREE.Matrix4().makeRotationY(-1.1).setPosition(12.15, 0, -1.2);
    b.add(boxGeo(V(-0.45, 0, -0.03), V(0.45, 2.5, 0.03)), darkWoodMat(), doorM);
  }
  addBox(b, tileMat(), 12, 0, -8.3, 20, 4, -8); // kitchen north wall
  addBox(b, tileMat(), 12, 0, 6, 20, 4, 6.3); // kitchen south wall
  addBox(b, tileMat(), 20, 0, -8, 20.3, 4, 6); // kitchen east wall

  // ---- wainscot (y 0.03..0.9) + chair rail along the dining walls ----
  const panel = panelMat();
  addBox(b, panel, -12, 0.03, -9.97, 12, 0.9, -9.94); // north (below the sills)
  addBox(b, panel, -12, 0.03, 9.94, 12, 0.9, 9.97); // south
  addBox(b, panel, -11.97, 0.03, -10, -11.94, 0.9, 10); // west
  addBox(b, panel, 11.94, 0.03, -10, 11.97, 0.9, -3); // east, north of the door
  addBox(b, panel, 11.94, 0.03, -1, 11.97, 0.9, 10); // east, south of the door
  addBox(b, darkWoodMat(), -12, 0.9, -9.98, 12, 0.97, -9.92); // chair rails
  addBox(b, darkWoodMat(), -12, 0.9, 9.92, 12, 0.97, 9.98);
  addBox(b, darkWoodMat(), -11.98, 0.9, -10, -11.92, 0.97, 10);
  addBox(b, darkWoodMat(), 11.92, 0.9, -10, 11.98, 0.97, 10);

  // ---- 7 dining tables (HARUS BANYAK) + chairs ----
  diningTable(b, 0, 0, 0); // MAN'S TABLE (the subject — never gated)
  chair(b, -1.25, 0, Math.PI / 2); // man's chair (west side)
  chair(b, 1.25, 0, -Math.PI / 2); // east side
  diningTable(b, -5, -5, 0.2);
  diningTable(b, 5, -5, -0.15);
  diningTable(b, -6, 5, 0.1);
  diningTable(b, 6, 5, -0.2);
  diningTable(b, -9.5, -1, Math.PI / 2);
  diningTable(b, 9, 4, -Math.PI / 2);
  // 2 chairs per guest table (gated by the sight lines)
  const GUEST_CHAIRS: [number, number, number][] = [
    [-5, -3.9, Math.PI], [-5, -6.1, 0], [5, -3.9, Math.PI], [5, -6.1, 0],
    [-6, 6.1, 0], [-6, 3.9, Math.PI], [6, 6.1, 0], [6, 3.9, Math.PI],
    [-9.5, 0.1, -Math.PI / 2], [-9.5, -2.1, Math.PI / 2], [9, 5.1, 0], [9, 2.9, Math.PI],
  ];
  GUEST_CHAIRS.forEach(([cx, cz, cy]) => chair(b, cx, cz, cy));

  // ---- chandelier, sconces, paintings, sideboard, plants ----
  chandelier(b);
  sconce(b, -12.0, 2.4, -5, Math.PI / 2);
  sconce(b, -12.0, 2.4, 5, Math.PI / 2);
  sconce(b, 12.0, 2.4, -5, -Math.PI / 2);
  sconce(b, 12.0, 2.4, 5, -Math.PI / 2);
  sconce(b, -6, 2.4, 10.0, Math.PI);
  sconce(b, 6, 2.4, 10.0, Math.PI);
  painting(b, -11.97, 2.3, -5, Math.PI / 2, 0);
  painting(b, -11.97, 2.3, 5, Math.PI / 2, 1);
  painting(b, -6, 2.3, 9.97, Math.PI, 2);
  painting(b, 6, 2.3, 9.97, Math.PI, 0, 1.3, 1.0);
  sideboard(b);
  pottedPlant(b, -11.2, -9.2, 760);
  pottedPlant(b, 11.2, 9.2, 761);
  pottedPlant(b, -11.2, 9.2, 762);
  void r;

  // ---- kitchen: stove + counters + island + pendants + shelves + fridge ----
  stove(b);
  northCounters(b);
  island(b);
  pendant(b, 14, -4);
  pendant(b, 16, -4);
  eastWall(b);
  b.build(root);

  // ---- ceiling slab (castShadow=false: the sun still lights the interior,
  // but no sky strip shows above the walls in wide shots) ----
  const ceil = new THREE.Mesh(
    new THREE.BoxGeometry(32.6, 0.08, 20.6),
    lam("restCeil", () => ({ map: creamPlasterTex() })),
  );
  ceil.position.set(4, 4.02, 0);
  ceil.castShadow = false; ceil.receiveShadow = true;
  root.add(ceil);

  // ---- hero pieces as groups (static; world.ts holds the references) ----
  const chandG = new THREE.Group(); chandG.position.set(0, 0, 0); root.add(chandG);
  const islandG = new THREE.Group(); islandG.position.set(15, 0, -4); root.add(islandG);
  const stoveG = new THREE.Group(); stoveG.position.set(15.5, 0, -7.5); root.add(stoveG);
  sight = [];
  return { chandelier: chandG, island: islandG, stove: stoveG };
};
