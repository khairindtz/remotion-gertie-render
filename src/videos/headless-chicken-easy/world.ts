// The Chicken That Lived 18 Months Without a Head — EASY-RENDER world (HeadlessChickenEasy, 1080x1920, 30 fps, 1930 frames).
// SATU peternakan Fruita, Colorado 1945 dalam SATU dunia statis (buildBush):
// halaman utama + rumah petani + lumbung merah + kandang ayam + balok potong +
// ladang jagung + pohon cottonwood + Pegunungan Rocky +
// sideshow (tenda + meja ilmuwan + model otak ayam) + motel Phoenix +
// Mike 3D (ayam tanpa kepala) + kapak + pipet + majalah + spuit.
// TEMPLATE UPGRADE (5 Des 2026, standar wajib): ACES + MSAA 4 + GTAO (N8AO)
// + shadow map 4096 + PMREM environment dari langit. Bloom thr 1,0.
// Anti-flicker: bidang tanah/batu berjarak 0,05-0,1 m, tidak koplanar.
// BLOOM: sumber cahaya HARUS HDR (warna > 1,0) — matahari golden hour +
// cakram matahari (terlihat di outdoor, tidak seperti interior penjara).
// Outdoor: matahari directional camera-relative (frozen per shot), shadow
// 4096, hemi + fill + rim. Golden hour hangat tapi TIDAK tercuci putih
// (kecerahan rata: mean luminance <~170, tidak ada lonjakan >40 antar detik).
import * as THREE from "three";
import { V } from "./build";
import { buildBush } from "./buildRandom";
import type { BushSet } from "./buildRandom";
import { ctex } from "./paint";
import { LIGHTS, LOOK, LightPreset } from "./lights";
import { TONE, CHAR, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx, stage } from "./cast";
import { FPS, SHOTS, camAt, ShotDef, lightAt,
  flashAt, shakeAt, floatEnv, rakaAt, tommyAt, schaussAt, olsenAt, smooth,
  mikeAt, mikeYawAt, eyedropperAt, brainModelAt, gutCubeAt,
  magazineAt, syringeAt, axeAt, notebookAt } from "./story";

const discTex = () => ctex("sunDisc", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 58, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});
const haloTex = () => ctex("sunHalo", 256, 256, (g) => {
  const im = g.createImageData(256, 256);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
    const u = Math.hypot(x - 127.5, y - 127.5) / 128;
    const a = (0.55 * Math.exp(-((u / 0.25) ** 2)) + 0.35 * Math.exp(-((u / 0.6) ** 2))) * (1 - Math.min(1, Math.max(0, (u - 0.8) / 0.2)));
    const i = (y * 256 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = 255; im.data[i + 3] = Math.round(255 * Math.min(1, a));
  }
  g.putImageData(im, 0, 0);
});

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actors: Actor[] = [];
  private fxs: Fx[] = [];
  private hemi: THREE.HemisphereLight; private sun: THREE.DirectionalLight; private fill: THREE.DirectionalLight; private rim: THREE.DirectionalLight;
  private lantern: THREE.PointLight;
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial;
  private fog = new THREE.Fog("#8a94a4", 30, 380);
  private sunDisc: THREE.Sprite; private sunHalo: THREE.Sprite;
  private sunCache = new Map<string, THREE.Vector3>();
  private pmrem: THREE.PMREMGenerator | null = null; private envRT: THREE.WebGLRenderTarget | null = null; private envKey = "";
  private clouds: THREE.Mesh[] = [];
  private set: BushSet;
  private dummy = new THREE.Object3D();
  private frustum = new THREE.Frustum();
  private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();
  private upV = new THREE.Vector3(0, 1, 0);
  private tmpA = new THREE.Vector3(); private tmpB = new THREE.Vector3();
  private dropBase: THREE.Vector3 | null = null;

  constructor() {
    const R = this.root;
    // ---- sky + light ----
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() },
        c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
          vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el));
          c = mix(c, c2, smoothstep(e.x, e.y, el));
          c = mix(c, c3, smoothstep(e.y, e.z, el));
          c = mix(c, c4, smoothstep(e.z, e.w, el));
          gl_FragColor = vec4(c, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), this.skyMat);
    this.sky.renderOrder = -1; this.sky.frustumCulled = false; this.sky.layers.set(NOINK);
    R.add(this.sky);
    this.sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: discTex(), color: new THREE.Color(6.0, 4.4, 2.4), fog: false, depthWrite: false }));
    this.sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: new THREE.Color(1, 1, 1), fog: false, depthWrite: false, depthTest: true,
      transparent: true, blending: THREE.AdditiveBlending }));
    this.sunDisc.renderOrder = -0.5; this.sunHalo.renderOrder = 5;
    for (const m of [this.sunDisc, this.sunHalo]) { m.frustumCulled = false; m.layers.set(NOINK); R.add(m); }
    this.hemi = new THREE.HemisphereLight("#7a8698", "#4a4a44", 1.05);
    this.sun = new THREE.DirectionalLight("#f2d8a8", 1.1);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096); // TEMPLATE UPGRADE: 4096 shadow map
    this.fill = new THREE.DirectionalLight("#9fb8ff", 0.35);
    this.rim = new THREE.DirectionalLight("#ffb066", 0.5);
    // lampu motel: point light hangat kecil di pintu motel Phoenix —
    // menyala hanya di malam biru S9 (silver), mati di siang/golden hour.
    this.lantern = new THREE.PointLight("#ffb066", 0, 12, 1.8);
    this.lantern.position.set(9, 2.0, 1.2);
    R.add(this.hemi, this.sun, this.sun.target, this.fill, this.fill.target, this.rim, this.rim.target, this.lantern);
    // ---- 10 awan, selalu terlihat (billboard ke arah kamera) ----
    const cloudTex = (() => {
      const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128;
      const g = cv.getContext("2d")!;
      const blob = (x: number, y: number, r: number) => {
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.7, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      };
      blob(128, 78, 55); blob(78, 88, 42); blob(180, 88, 42); blob(128, 55, 38);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.35, d = 500 + (i % 3) * 120;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, opacity: 0.95, depthWrite: false, fog: false }));
      const w = 100 + (i % 4) * 20;
      m.position.set(Math.cos(a) * d, 110 + (i % 3) * 30, Math.sin(a) * d); m.scale.set(w, w / 2, 1);
      m.layers.set(NOINK);
      this.clouds.push(m); R.add(m);
    }

    // ---- static world: semak Australia golden hour (buildBush) ----
    this.set = buildBush(R, {}, []);
  }

  /** camera-relative sun, frozen per shot */
  private shotSun(id: number, s: ShotDef, L: LightPreset) {
    const key = id + ":" + L.az + ":" + L.el;
    let v = this.sunCache.get(key);
    if (v) return v;
    let fx = 0, fz = 0;
    for (let f = s.a; f < s.b; f += 3) {
      const c = camAt(f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1;
      fx += x / n; fz += z / n;
    }
    const n = Math.hypot(fx, fz) || 1; fx /= n; fz /= n;
    const ss = s as ShotDef & { sunAz?: number; sunEl?: number };
    const az = THREE.MathUtils.degToRad(ss.sunAz ?? L.az), el = THREE.MathUtils.degToRad(ss.sunEl ?? L.el);
    const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
    v = new THREE.Vector3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
    this.sunCache.set(key, v);
    return v;
  }

  private actor(i: number) {
    while (this.actors.length <= i) this.actors.push(new Actor(this.root));
    return this.actors[i];
  }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  /** PMREM environment from the sky dome itself (template upgrade: ACES + PMREM). */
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

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene, camF?: number) {
    const t = f / FPS, s = SHOTS[id - 1];
    const light = lightAt(f);
    const L = LIGHTS[light];
    // ---- camera ---- (camF: frame kamera — saat dissolve, shot yang
    // memudar memakai kamera BEKU di key akhirnya (camF = b shot lama),
    // sementara dunia tetap beranimasi di f.)
    const c = camAt(camF ?? f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(0);
    cam.fov = c.fov; cam.near = 0.2; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const focus = V(...c.look), dist = cam.position.distanceTo(focus);
    // MICRO-VIBRATION: ±1.8 px deterministic handheld drift.
    // ONETAKE: float dua-sinus WAJIB NOL di rest (floatEnv) + shake saat
    // "Unluckily" (shakeAt, decay, amplitudo px dibagi zoom via pxW).
    {
      const pxW = 2 * dist * Math.tan((c.fov * Math.PI / 180) / 2) / 1280;
      const amp = 1.8 * pxW * floatEnv(f);
      const nx = Math.sin(f * 0.11) * 0.6 + Math.sin(f * 0.023 + 1.7) * 0.4;
      const ny = Math.sin(f * 0.09 + 2.1) * 0.6 + Math.sin(f * 0.031 + 0.4) * 0.4;
      const sh = shakeAt(f);
      const rgt = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
      const upv = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 1);
      cam.position.addScaledVector(rgt, nx * amp + sh * pxW * 0.5).addScaledVector(upv, ny * amp + sh * pxW * 0.5);
      cam.updateMatrixWorld();
    }
    cam.layers.enable(NOINK);
    // ---- light rig ----
    const K = LOOK[light], sunDir = this.shotSun(id, s, L);
    this.hemi.color.set(L.sky); this.hemi.groundColor.set(L.ground); this.hemi.intensity = L.hemiI;
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI;
    const Rr = THREE.MathUtils.clamp(dist * 1.15 + 7, 12, 95);
    this.sun.position.copy(focus).addScaledVector(sunDir, 220); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 480; sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    this.v.subVectors(focus, cam.position).normalize();
    this.fill.position.copy(cam.position); this.fill.target.position.copy(focus);
    this.fill.intensity = 0.3;
    this.rim.position.copy(focus).addScaledVector(this.v, 150); this.rim.target.position.copy(focus);
    this.rim.intensity = 0.5;
    this.rim.color.set(light === "silver" ? "#b9ccff" : "#ffd9a0"); // S8 dingin: rim dingin; golden/day: rim hangat
    const fl = flashAt(f);
    this.hemi.intensity = L.hemiI + fl * 1.2;
    this.sun.intensity = L.sunI + fl * 1.5;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...LOOK[light].bounce); TONE.uSat.value = LOOK[light].sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    // ---- sky, fog, sun disc + halo, clouds ----
    // Outdoor golden hour: matahari TERLIHAT rendah di langit (cakram +
    // halo mengikuti arah matahari per shot).
    const su = this.skyMat.uniforms;
    K.sky.c.forEach((h, i) => untone(h, su["c" + i].value));
    const e = K.sky.e.map((deg) => THREE.MathUtils.degToRad(deg));
    su.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position);
    untone(L.fog, this.fog.color);
    this.fog.near = L.fogNear;
    this.fog.far = L.fogFar;
    scene.fog = this.fog; scene.background = null;
    {
      const sd = this.tmpA.copy(sunDir);
      this.sunDisc.visible = true;
      this.sunDisc.position.copy(cam.position).addScaledVector(sd, 800);
      this.sunDisc.scale.set(90, 90, 1);
      this.sunHalo.visible = true;
      this.sunHalo.position.copy(cam.position).addScaledVector(sd, 790);
      this.sunHalo.scale.set(320, 320, 1);
    }
    for (let i = 0; i < this.clouds.length; i++) {
      const m2 = this.clouds[i];
      m2.lookAt(cam.position.x, m2.position.y, cam.position.z);
      (m2.material as THREE.MeshBasicMaterial).color.set(light === "silver" ? "#c8ccd4" : "#fff2d8");
      (m2.material as THREE.MeshBasicMaterial).opacity = 0.9;
    }
    // ---- lampu motel: menyala hangat hanya di malam biru S9 (silver) ----
    this.lantern.intensity = light === "silver" ? 1.4 : 0;
    // ---- MIKE 3D: posisi + arah + waddle + neck bob/peck/stretch/choke ----
    {
      const w = mikeAt(f);
      const wg = this.set.mikeGroup;
      const walking = (f >= 1853 && f < 1930); // S11: berjalan ke kandang
      const stepPhase = f * 0.55; // langkah waddle pelan
      const bob = walking ? Math.abs(Math.sin(stepPhase)) * 0.025 : 0.008 * Math.sin(f * 0.12);
      wg.position.set(w[0], w[1] + bob, w[2]);
      wg.rotation.y = mikeYawAt(f);
      wg.rotation.z = walking ? Math.sin(stepPhase) * 0.05 : 0; // goyang waddle kiri-kanan
      // leher buntung: patuk berulang S3, regang ke pipet S4, tersedak S9
      const neck = this.set.mikeNeck;
      if (f >= 266 && f < 575) {
        neck.rotation.x = 0.45 + 0.35 * Math.sin(f * 0.55); // patuk: turun-naik
      } else if (f >= 583 && f < 749) {
        neck.rotation.x = -0.25 + 0.03 * Math.sin(f * 0.3); // regang ke pipet
      } else if (f >= 1542 && f < 1664) {
        neck.rotation.x = 0.3 + 0.15 * Math.sin(f * 1.2); // tersedak
        neck.rotation.y = 0.08 * Math.sin(f * 1.7);
      } else {
        neck.rotation.x = walking ? 0.05 * Math.sin(stepPhase * 2) : 0.04 * Math.sin(f * 0.15);
        neck.rotation.y = 0;
      }
      // kaki: ayun bergantian saat jalan (pasangan diagonal)
      for (let li = 0; li < this.set.mikeLegs.length; li++) {
        const leg = this.set.mikeLegs[li];
        leg.rotation.x = walking ? Math.sin(stepPhase + (li % 2 === 0 ? 0 : Math.PI)) * 0.35 : 0;
      }
    }
    // ---- pipet kaca di tangan (S1 Raka hook, S4 Lloyd memberi makan) ----
    {
      const dropper = eyedropperAt(f);
      const cg = this.set.eyedropperGroup;
      cg.visible = dropper.visible;
      if (dropper.visible) {
        const holder = f >= 583 ? olsenAt(f) : rakaAt(f);
        const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
        // tangan terulur: 0,20 m ke kanan layar, 0,70 m di atas sol; ujung pipet mengarah ke leher Mike
        cg.position.set(holder[0] + right.x * 0.20, holder[1] + 0.70, holder[2] + right.z * 0.20);
        cg.rotation.set(0.5, Math.atan2(cam.position.x - holder[0], cam.position.z - holder[2]), 0.15);
      }
    }
    // ---- tetes susu dari pipet ke kerongkongan Mike (S4, f640-700) ----
    {
      const dg = this.set.brainDrop;
      dg.visible = f >= 583 && f < 749;
      if (dg.visible) {
        if (!this.dropBase) this.dropBase = new THREE.Vector3(1.2, 0.55, 0.26);
        const u = gutCubeAt(f);
        // tetes jatuh dari ujung pipet (y 0,55) ke kerongkongan (y 0,42)
        dg.position.set(this.dropBase.x, this.dropBase.y - u * 0.13, this.dropBase.z);
        dg.scale.setScalar(1 + u * 0.4);
      }
    }
    // ---- model otak ayam di atas meja ilmuwan (S5/S6) ----
    {
      const brain = brainModelAt(f);
      this.set.brainModelGroup.visible = brain.visible;
    }
    // ---- majalah LIFE di tangan Raka (S7 "Miracle Mike") ----
    {
      const mag = magazineAt(f);
      const rg = this.set.magazineGroup;
      rg.visible = mag.visible;
      if (mag.visible) {
        const rak = rakaAt(f);
        const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
        // tangan kiri Raka: 0,20 m ke KIRI layar, 0,75 m di atas sol, sampul menghadap kamera
        rg.position.set(rak[0] - right.x * 0.20, rak[1] + 0.75, rak[2] - right.z * 0.20);
        rg.rotation.set(0.15, Math.atan2(cam.position.x - rak[0], cam.position.z - rak[2]), 0);
      }
    }
    // ---- buku catatan lapangan di tangan Raka (S5) ----
    {
      const nb = notebookAt(f);
      const ng = this.set.notebookGroup;
      ng.visible = nb.visible;
      if (nb.visible) {
        const rak = rakaAt(f);
        const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
        ng.position.set(rak[0] - right.x * 0.32, rak[1] + 0.8, rak[2] - right.z * 0.32);
        ng.rotation.set(0.3, Math.atan2(cam.position.x - rak[0], cam.position.z - rak[2]), -0.2);
      }
    }
    // ---- spuit tergeletak di meja ilmuwan (S5/S6) — BUKAN di motel S9:
    // narasi "the syringe was miles away, back at the sideshow" ----
    {
      const syr = syringeAt(f);
      const dg = this.set.syringeGroup;
      dg.visible = syr.visible;
      if (dg.visible) {
        dg.position.set(-8.55, 0.83, 1.45); // di atas meja kayu (baru z 1,3), di samping model otak
        dg.rotation.set(0, 0.5, 0);
      }
    }
    // ---- kapak Lloyd (S2 ayun di balok, lalu bersandar di balok sampai S4) ----
    {
      const axe = axeAt(f);
      const ag = this.set.axeGroup;
      ag.visible = axe.visible;
      if (axe.visible) {
        const lloyd = olsenAt(f);
        const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
        if (f < 180) {
          // kapak terangkat di tangan Lloyd (siap ayun)
          ag.position.set(lloyd[0] + right.x * 0.25, lloyd[1] + 1.25, lloyd[2] + right.z * 0.25);
          ag.rotation.set(0, Math.atan2(cam.position.x - lloyd[0], cam.position.z - lloyd[2]), -0.5);
        } else if (f < 204) {
          // ayun turun (flash f198-204 menutupi momen potong)
          const u = (f - 180) / 24;
          ag.position.set(lloyd[0] + right.x * 0.25, lloyd[1] + 1.25 - u * 0.35, lloyd[2] + right.z * 0.25);
          ag.rotation.set(0, Math.atan2(cam.position.x - lloyd[0], cam.position.z - lloyd[2]), -0.5 + u * 1.4);
        } else {
          // berbaring di atas balok potong (puncak balok y 0,552; kepala kapak
          // di atas balok, gagang menjulur ke timur — TIDAK melayang, TIDAK
          // menutupi wajah Lloyd (perbaikan still gate 11 Des putaran 2:
          // posisi lama (1,85, 0,75, -0,3) melayang 0,2 m + menutupi mulut)).
          ag.position.set(1.75, 0.58, -0.62);
          ag.rotation.set(0, 0.4, 1.5);
        }
      }
    }
    // ---- cast + effects ----
    const right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
    const st = stage(id, t, f, { pos: cam.position, right });
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const tint = "#ffffff";
    let ai = 0;
    const used: Actor[] = [];
    for (const p2 of st.places) {
      const sc2 = p2.scale ?? 1;
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p2.x, p2.y + 1.1 * sc2, p2.z), 3.5))) continue;
      const a = this.actor(ai++);
      const [w, h, k] = p2.size ?? [300, 500, 0.5];
      a.r = this.pool.req(p2.key, w, h, k, p2.draw, p2.pen);
      a.mesh.visible = true;
      a.mesh.position.set(p2.x, p2.y, p2.z);
      a.mesh.rotation.set(0, p2.yaw ?? Math.atan2(cam.position.x - p2.x, cam.position.z - p2.z), p2.roll ?? 0);
      const sy2 = (p2.sy ?? 1) * sc2, sx2 = sc2 * (1 - ((p2.sy ?? 1) - 1) * 0.5);
      a.mesh.scale.set(p2.mirror ? -sx2 : sx2, sy2, sc2);
      if (a.mat.emissiveMap) a.mat.emissive.set(tint);
      a.mesh.castShadow = L.actorShadow;
      used.push(a);
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    let fi = 0;
    const fused: Fx[] = [];
    for (const p2 of st.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p2.x, p2.y, p2.z), Math.max(p2.w, p2.h)))) continue;
      const e = this.fx(fi++);
      e.r = this.pool.req(p2.key, p2.cw, p2.ch, 1, p2.draw);
      e.use(!!p2.soft);
      e.mesh.visible = true;
      e.mesh.position.set(p2.x, p2.y, p2.z);
      if (p2.flat) e.mesh.rotation.set(-Math.PI / 2 + (p2.tilt ?? 0), 0, p2.rot ?? 0);
      else { e.mesh.quaternion.copy(cam.quaternion); e.mesh.rotateZ(p2.rot ?? 0); }
      e.mesh.scale.set(p2.w, p2.h, 1);
      fused.push(e);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush();
    for (const a of used) a.bind();
    for (const e of fused) e.bind();
    void this.dummy; void tommyAt; void clamp01;
    return focus;
  }
}
