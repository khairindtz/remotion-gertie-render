// Dunia test gabungan: jalan 3D + bus kuning + penumpang kelihatan.
// Pola world.ts demo-10s-easy (template upgrade: ACES + shadow 4096 + PMREM
// env dari langit + GTAO/N8AO + MSAA 4 di komponen), disederhanakan jadi
// SATU shot siang: langit biru + matahari + awan + rumah + pohon + semak +
// jalan aspal + god rays + debu. Bus + penumpang digerakkan per frame di
// update(): bus maju, roda berputar sesuai jarak, bodi bergetar halus,
// penumpang napas + kedip (tidak ada karakter beku).
import * as THREE from "three";
import { Batch, V } from "./assets/world/batch";
import { makeSky, discTex, haloTex, cloudTex, hh } from "./assets/nature/terrain";
import { LIGHTS, LOOK } from "./assets/textures/lights";
import { TONE, CHAR, untone } from "./assets/textures/shade";
import { NOINK } from "./assets/textures/ink";
import { Pool, Actor } from "./assets/characters/cast-core";
import { bodySide, townsfolk, KID, type Outfit, type Expr } from "./assets/characters/toon";
import {
  buildBus, busPassengerPose, wheelRotation, rideBob, breathScaleY,
  isBlinkFrame, BUS, type BusUserData,
} from "./assets/aksi-benda";
import { easyHouse } from "./assets/houses/houses";
import { addVeg } from "./assets/nature/trees";
import { groundSlab } from "./assets/streets/streets";
import { camAt, FPS, busXAt, busDistanceAt, type V3 } from "./story";

/** matahari siang: dari depan-kanan-atas sisi kamera (+z), supaya muka
 *  bus + wajah penumpang yang menghadap kamera kena cahaya (bukan backlight). */
const SUN_DIR = new THREE.Vector3(0.45, 0.8, 0.6).normalize();

/** 4 kartu di bus: kursi 0 sopir + kursi 1-3 penumpang (3 penumpang, sesuai
 *  prioritas test). Outfit + ekspresi beda-beda supaya terbaca 4 orang. */
const RIDERS: { seat: number; outfit: Outfit; expr: Expr }[] = [
  { seat: 0, outfit: { jacket: "#2f5f8a", pants: "#3b3f52", boots: "#4a3426", hat: "cap", cap: "#ffb21a", skin: "#f5c9a0" }, expr: "neutral" },
  { seat: 1, outfit: townsfolk(1), expr: "smile" },
  { seat: 2, outfit: townsfolk(2), expr: "grin" },
  { seat: 3, outfit: { ...KID, jacket: "#2f9e4f" }, expr: "smile_closed" },
];

export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actors: Actor[] = [];
  private bus: THREE.Group;
  private wheels: { m: THREE.Group; r: number }[];
  private hemi: THREE.HemisphereLight;
  private sun: THREE.DirectionalLight;
  private fill: THREE.DirectionalLight;
  private rim: THREE.DirectionalLight;
  private sky: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;
  private fog = new THREE.Fog("#b8d0ec", 25, 420);
  private sunDisc: THREE.Sprite;
  private sunHalo: THREE.Sprite;
  private clouds: THREE.Mesh[] = [];
  private shafts: THREE.Mesh[] = [];
  private dust: THREE.Points;
  private dustSeed: { x: number; y: number; z: number; ph: number; sp: number }[] = [];
  private pmrem: THREE.PMREMGenerator | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private envKey = "";
  private v = new THREE.Vector3();

  constructor() {
    const R = this.root;
    const L = LIGHTS.day, K = LOOK.day;
    // ---- langit gradien siang (5 stop LOOK.day; shader memakai 4 ambang
    // e[1..4] seperti demo — e[0]=0 hanya titik awal gradien) ----
    this.skyMat = makeSky(K.sky.c as [string, string, string, string, string],
      [K.sky.e[1], K.sky.e[2], K.sky.e[3], K.sky.e[4]] as [number, number, number, number]).material as THREE.ShaderMaterial;
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), this.skyMat);
    this.sky.renderOrder = -1;
    this.sky.frustumCulled = false;
    this.sky.layers.set(NOINK);
    R.add(this.sky);
    // ---- matahari (cakram HDR supaya bloom thr 1,0 menangkapnya) + halo ----
    this.sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: discTex(), color: new THREE.Color(2.6, 2.3, 1.6), fog: false, depthWrite: false }));
    this.sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: new THREE.Color(1, 1, 1), fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending }));
    this.sunDisc.renderOrder = -0.5;
    this.sunHalo.renderOrder = 5;
    for (const m of [this.sunDisc, this.sunHalo]) { m.frustumCulled = false; m.layers.set(NOINK); R.add(m); }
    // ---- cahaya: hemi + matahari bayangan 4096 + fill dingin + rim hangat ----
    this.hemi = new THREE.HemisphereLight("#cfe6ff", "#6c5c8c", L.hemiI);
    this.sun = new THREE.DirectionalLight("#fff0d6", L.sunI);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096);
    this.fill = new THREE.DirectionalLight("#9fb8ff", 0.35);
    this.rim = new THREE.DirectionalLight("#ffb066", 0.5);
    R.add(this.hemi, this.sun, this.sun.target, this.fill, this.fill.target, this.rim, this.rim.target);
    // ---- awan (billboard, putih siang) ----
    const ct = cloudTex();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4, d = 150 + (i % 3) * 60;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map: ct, transparent: true, opacity: 0.95, depthWrite: false, fog: false }));
      const w = 45 + (i % 3) * 12;
      m.position.set(Math.cos(a) * d, 48 + (i % 3) * 12, Math.sin(a) * d);
      m.scale.set(w, w / 2, 1);
      m.layers.set(NOINK);
      this.clouds.push(m);
      R.add(m);
    }
    // ---- dunia statis: tanah + jalan + garis tengah + rumah + pohon + semak ----
    {
      const b = new Batch();
      groundSlab(b, -40, 40, -30, 30, "#69a24e", "gGrass", 0); // rumput
      groundSlab(b, -40, 40, -2.2, 2.2, "#3a3a40", "gRoad", 0.02); // aspal
      for (let x = -38; x < 40; x += 4) groundSlab(b, x, x + 2, -0.15, 0.15, "#f2f2e8", "gDash", 0.04); // garis tengah
      // rumah (6 depan + 3 belakang jauh), menghadap jalan (+z)
      const houses: [number, number, number, number, number, number, number][] = [
        [-14, -10, 0, 4.5, 4, 3.2, 0], [-9, -10, 0, 4, 4, 3.0, 1], [-4, -10, 0, 5, 4.5, 3.6, 2],
        [2, -10, 0, 4, 4, 3.0, 3], [7, -10, 0, 4.5, 4, 3.4, 4], [12, -10, 0, 4, 4, 3.0, 5],
        [-10, -18, 0, 5, 5, 3.6, 1], [0, -18, 0, 5, 5, 3.8, 3], [10, -18, 0, 5, 5, 3.6, 0],
      ];
      for (const [x, z, yaw, w, d, h, si] of houses) easyHouse(b, x, z, yaw, w, d, h, si);
      // pohon berlapis di antara jalan dan rumah + semak tepi jalan (dunia padat tapi rapi)
      const kinds = ["round", "fat", "tall", "cone"] as const;
      for (let i = 0; i < 13; i++) {
        const x = -18 + i * 3 + hh(i, 2) * 1.2;
        addVeg(b, kinds[i % 4], x, 0, -7.5, 2.6 + hh(i, 5) * 1.8, i * 7 + 3);
      }
      for (let i = 0; i < 12; i++) {
        const x = -18 + i * 3.2;
        addVeg(b, "bush", x, 0, 3.1, 0.45 + hh(i, 9) * 0.35, i * 11 + 5);
        addVeg(b, "bush", x + 1.5, 0, -3.1, 0.4 + hh(i, 4) * 0.3, i * 13 + 8);
      }
      // semak foreground di antara kamera dan bus (bingkai tepi, tidak menutupi bus)
      addVeg(b, "bush", -7.5, 0, 2.6, 0.7, 21);
      addVeg(b, "bush", 7.0, 0, 2.6, 0.7, 33);
      b.build(R);
    }
    // ---- god rays: 3 kerucut aditif mengikuti titik tatap (seperti demo) ----
    {
      const shaftTex = (() => {
        const cv = document.createElement("canvas");
        cv.width = 64; cv.height = 256;
        const g2 = cv.getContext("2d")!;
        const gr = g2.createRadialGradient(32, 60, 0, 32, 128, 150);
        gr.addColorStop(0, "rgba(255,240,200,0.9)");
        gr.addColorStop(0.5, "rgba(255,240,200,0.35)");
        gr.addColorStop(1, "rgba(255,240,200,0)");
        g2.fillStyle = gr;
        g2.fillRect(0, 0, 64, 256);
        const t = new THREE.CanvasTexture(cv);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })();
      for (let i = 0; i < 3; i++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(1.1, 9, 12, 1, true),
          new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
        cone.layers.set(NOINK);
        cone.frustumCulled = false;
        this.shafts.push(cone);
        R.add(cone);
      }
    }
    // ---- debu halus melayang di berkas cahaya ----
    {
      const n = 40, pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        this.dustSeed.push({ x: hh(i, 3) * 4 - 2, y: 0.3 + hh(i, 5) * 2.2, z: hh(i, 7) * 4 - 2, ph: hh(i, 11) * Math.PI * 2, sp: 0.5 + hh(i, 13) });
        pos[i * 3] = this.dustSeed[i].x;
        pos[i * 3 + 1] = this.dustSeed[i].y;
        pos[i * 3 + 2] = this.dustSeed[i].z;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const dustMat = new THREE.PointsMaterial({ map: discTex(), color: "#fff2cc", size: 0.05, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
      this.dust = new THREE.Points(geo, dustMat);
      this.dust.layers.set(NOINK);
      this.dust.frustumCulled = false;
      R.add(this.dust);
    }
    // ---- bus kuning + 4 kartu penumpang (anak dari group bus — ikut bergerak) ----
    this.bus = buildBus();
    this.wheels = (this.bus.userData as BusUserData).wheels;
    R.add(this.bus);
    for (let i = 0; i < RIDERS.length; i++) this.actors.push(new Actor(this.bus));
  }

  /** PMREM environment dari langit (template upgrade) — regenerasi hanya bila
   *  light berubah; di sini selalu "day" jadi sekali saja. */
  public applySkyEnvironment(renderer: THREE.WebGLRenderer, scene: THREE.Scene, lightKey: string): void {
    if (this.envKey === lightKey && this.envRT) { scene.environment = this.envRT.texture; return; }
    this.pmrem ??= new THREE.PMREMGenerator(renderer);
    const skyScene = new THREE.Scene();
    const dome = this.sky.clone();
    dome.position.set(0, 0, 0);
    dome.layers.set(0);
    skyScene.add(dome);
    this.envRT?.dispose();
    this.envRT = this.pmrem.fromScene(skyScene, 0.04, 0.1, 2000);
    scene.environment = this.envRT.texture;
    this.envKey = lightKey;
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene): THREE.Vector3 {
    const t = f / FPS;
    const L = LIGHTS.day, K = LOOK.day;
    // ---- kamera (tracking mengikuti bus) + getar mikro ±1,8 px (pola demo) ----
    const c = camAt(f);
    cam.position.set(...c.pos);
    cam.up.set(0, 1, 0);
    cam.lookAt(...c.look);
    cam.rotateZ(c.roll ?? 0);
    cam.fov = c.fov;
    cam.near = 0.2;
    cam.far = 1500;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    const focus = V(...c.look), dist = cam.position.distanceTo(focus);
    {
      const pxW = (2 * dist * Math.tan((c.fov * Math.PI) / 180) / 2) / 1280;
      const amp = 1.8 * pxW;
      const nx = Math.sin(f * 0.11) * 0.6 + Math.sin(f * 0.023 + 1.7) * 0.4;
      const ny = Math.sin(f * 0.09 + 2.1) * 0.6 + Math.sin(f * 0.031 + 0.4) * 0.4;
      const rgt = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
      const upv = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 1);
      cam.position.addScaledVector(rgt, nx * amp).addScaledVector(upv, ny * amp);
      cam.updateMatrixWorld();
    }
    cam.layers.enable(NOINK);
    // ---- light rig (matahari tetap, bayangan mengikuti titik tatap) ----
    this.hemi.color.set(L.sky);
    this.hemi.groundColor.set(L.ground);
    this.hemi.intensity = L.hemiI;
    this.sun.color.set(L.sunCol);
    this.sun.intensity = L.sunI;
    const Rr = THREE.MathUtils.clamp(dist * 1.15 + 7, 12, 95);
    this.sun.position.copy(focus).addScaledVector(SUN_DIR, 220);
    this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 480;
    sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias;
    this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    this.v.subVectors(focus, cam.position).normalize();
    this.fill.position.copy(cam.position);
    this.fill.target.position.copy(focus);
    this.fill.intensity = 0.3;
    this.rim.position.copy(focus).addScaledVector(this.v, 150);
    this.rim.target.position.copy(focus);
    this.rim.intensity = 0.5;
    this.rim.color.set("#ffb066");
    TONE.uLitCol.value.set(...L.lit);
    TONE.uShadeCol.value.set(...L.shade);
    TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert;
    TONE.uSideK.value = L.sideK;
    TONE.uTerm.value = L.term;
    TONE.uBounce.value.set(...K.bounce);
    TONE.uSat.value = K.sat;
    CHAR.uCharTint.value.set(...L.charTint);
    CHAR.uCharShade.value = L.charShade;
    CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad;
    CHAR.uSideTint.value.set(...L.sideTint);
    // ---- langit, kabut, matahari, awan ----
    const su = this.skyMat.uniforms;
    K.sky.c.forEach((h, i) => untone(h, su["c" + i].value as THREE.Color));
    const e = K.sky.e.map((deg) => THREE.MathUtils.degToRad(deg));
    (su.e.value as THREE.Vector4).set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position);
    untone(L.fog, this.fog.color);
    this.fog.near = L.fogNear;
    this.fog.far = L.fogFar;
    scene.fog = this.fog;
    scene.background = null;
    this.sunDisc.position.copy(cam.position).addScaledVector(SUN_DIR, 900);
    this.sunDisc.scale.setScalar(2 * 900 * Math.tan(THREE.MathUtils.degToRad(1.7)));
    this.sunHalo.position.copy(this.sunDisc.position);
    this.sunHalo.scale.setScalar(2 * 900 * Math.tan(THREE.MathUtils.degToRad(24)));
    (this.sunHalo.material as THREE.SpriteMaterial).color.set(L.sunDisc).multiplyScalar(1.3);
    for (const m2 of this.clouds) {
      m2.lookAt(cam.position.x, m2.position.y, cam.position.z);
      (m2.material as THREE.MeshBasicMaterial).color.set("#fbf8f1");
    }
    // ---- god rays + debu mengikuti titik tatap ----
    for (let i = 0; i < this.shafts.length; i++) {
      const cone = this.shafts[i];
      const perp = V(-SUN_DIR.z, 0, SUN_DIR.x).normalize();
      cone.position.copy(focus).addScaledVector(SUN_DIR, 4).addScaledVector(perp, (i - 1) * 1.8);
      cone.quaternion.setFromUnitVectors(V(0, 1, 0), SUN_DIR);
      (cone.material as THREE.MeshBasicMaterial).opacity = 0.07;
    }
    {
      const dp = this.dust.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < this.dustSeed.length; i++) {
        const sd = this.dustSeed[i], tt = t * sd.sp + sd.ph;
        dp.setXYZ(i, focus.x + sd.x + Math.sin(tt * 0.5) * 0.3, focus.y + sd.y + Math.sin(tt * 0.3) * 0.2, focus.z + sd.z + Math.cos(tt * 0.4) * 0.3);
      }
      dp.needsUpdate = true;
    }
    // ---- BUS: maju + roda berputar sesuai jarak + getar bodi halus ----
    this.bus.position.set(busXAt(f), rideBob(t, 1.5), 0);
    const ang = wheelRotation(busDistanceAt(f), BUS.wheelR);
    for (const w of this.wheels) w.m.rotation.z = ang;
    // ---- PENUMPANG: kartu di kursi (anak bus), napas + kedip — hidup ----
    const blink = isBlinkFrame(f) ? 1 : 0;
    for (let i = 0; i < RIDERS.length; i++) {
      const r = RIDERS[i], a = this.actors[i], pose = busPassengerPose(r.seat);
      a.r = this.pool.req(`bus|${r.seat}|${blink}`, 720, 1200, 1.2, (p) =>
        bodySide(p, r.outfit, { mode: "ride", expr: r.expr, blink, seed: r.seat + 1 }));
      a.mesh.visible = true;
      a.mesh.position.set(pose.x, pose.y, pose.z);
      a.mesh.rotation.set(0, 0, 0);
      const sy = breathScaleY(t + r.seat * 0.7) * pose.scale;
      a.mesh.scale.set(pose.scale, sy, pose.scale);
    }
    this.pool.flush();
    for (const a of this.actors) a.bind();
    return focus;
  }
}
