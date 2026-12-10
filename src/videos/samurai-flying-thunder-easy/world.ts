// Why Samurai Feared The Flying Thunder — EASY-RENDER world (SamuraiFlyingThunderEasy, 1080x1920, 30 fps, 2042 frames).
// SATU kamp samurai Jepang feodal dalam SATU dunia statis (buildSamuraiCamp):
// dinding kota + gerbang + menara jaga + kamp + tenda kapten + panggung cutaway.
// TEMPLATE UPGRADE (5 Des 2026, standar wajib): ACES + MSAA 4 + GTAO (N8AO)
// + shadow map 4096 + PMREM environment dari langit. Bloom thr 1,0.
// Anti-flicker: bidang lantai/dinding berjarak 0,05-0,1 m, tidak koplanar.
// BLOOM: sumber cahaya HARUS HDR (warna > 1,0) — api unggun + lampion + bola api.
// Malam bulan (silver): bulan TERLIHAT di langit (sunDisc sebagai bulan).
// Fajar (golden): matahari rendah di horizon (sunDisc + halo).
// Interior tenda / panggung malam (night): cakram matahari dimatikan total.
import * as THREE from "three";
import { V } from "./build";
import { buildSamuraiCamp } from "./buildRandom";
import type { SamuraiSet } from "./buildRandom";
import { ctex } from "./paint";
import { LIGHTS, LOOK, LightPreset } from "./lights";
import { TONE, CHAR, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx, stage } from "./cast";
import { FPS, SHOTS, camAt, ShotDef, lightAt,
  flashAt, shakeAt, floatEnv, rakaAt, tommyAt, samuraiAt, bigAt, smooth, BOMB_R,
  bombAt, katanaAt, hammerAt, explosionAt, fuseAt, smokeAt, fireAt } from "./story";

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
  private fireLight1: THREE.PointLight;
  private fireLight2: THREE.PointLight;
  private blastLight: THREE.PointLight;
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial;
  private fog = new THREE.Fog("#8a94a4", 30, 380);
  private sunDisc: THREE.Sprite; private sunHalo: THREE.Sprite;
  private sunCache = new Map<string, THREE.Vector3>();
  private pmrem: THREE.PMREMGenerator | null = null; private envRT: THREE.WebGLRenderTarget | null = null; private envKey = "";
  private clouds: THREE.Mesh[] = [];
  private set: SamuraiSet;
  private dummy = new THREE.Object3D();
  private frustum = new THREE.Frustum();
  private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();
  private upV = new THREE.Vector3(0, 1, 0);
  private tmpA = new THREE.Vector3(); private tmpB = new THREE.Vector3();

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
    // lampu hangat bergerak: lampion tenda (S3) / api unggun utama (luar) / panggung (S6)
    this.lantern = new THREE.PointLight("#ffb066", 10, 12, 1.8);
    this.lantern.position.set(0, 1.2, 4.5);
    // cahaya api unggun (flicker, jangkauan kamp)
    this.fireLight1 = new THREE.PointLight("#ff8a30", 22, 16, 1.8);
    this.fireLight1.position.set(0, 1.0, 4.5);
    this.fireLight2 = new THREE.PointLight("#ff8a30", 14, 12, 1.8);
    this.fireLight2.position.set(8, 1.0, 12);
    // cahaya ledakan (oranye, hanya saat ledakan)
    this.blastLight = new THREE.PointLight("#ff9a40", 0, 30, 1.6);
    this.blastLight.position.set(0, 2, 4.2);
    R.add(this.hemi, this.sun, this.sun.target, this.fill, this.fill.target, this.rim, this.rim.target,
      this.lantern, this.fireLight1, this.fireLight2, this.blastLight);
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

    // ---- static world: kamp samurai Jepang feodal (buildSamuraiCamp) ----
    this.set = buildSamuraiCamp(R, {}, []);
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
    // LEDAKAN (shakeAt, decay, amplitudo px dibagi zoom via pxW).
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
    this.rim.color.set(light === "silver" ? "#b9ccff" : "#ffd9a0"); // malam bulan: rim dingin; hangat/fajar: rim hangat
    const fl = flashAt(f);
    this.hemi.intensity = L.hemiI + fl * 1.2;
    this.sun.intensity = L.sunI + fl * 1.5;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...LOOK[light].bounce); TONE.uSat.value = LOOK[light].sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    // ---- sky, fog, moon/sun disc + halo, clouds ----
    const su = this.skyMat.uniforms;
    K.sky.c.forEach((h, i) => untone(h, su["c" + i].value));
    const e = K.sky.e.map((deg) => THREE.MathUtils.degToRad(deg));
    su.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position);
    untone(L.fog, this.fog.color);
    this.fog.near = L.fogNear;
    this.fog.far = L.fogFar;
    scene.fog = this.fog; scene.background = null;
    // BULAN (silver) / MATAHARI FAJAR (golden): cakram di langit searah
    // pandangan kamera, tinggi. Night (tenda/panggung): langit tidak terlihat.
    {
      const fwd = this.tmpA.subVectors(focus, cam.position).normalize();
      if (light === "silver") {
        this.sunDisc.visible = true; this.sunHalo.visible = false;
        (this.sunDisc.material as THREE.SpriteMaterial).color.setRGB(1.9, 2.0, 2.5);
        this.sunDisc.position.copy(cam.position).addScaledVector(fwd, 750).add(this.tmpB.set(0, 220, 0));
        this.sunDisc.scale.set(55, 55, 1);
      } else if (light === "golden") {
        this.sunDisc.visible = true; this.sunHalo.visible = true;
        (this.sunDisc.material as THREE.SpriteMaterial).color.setRGB(6.0, 4.4, 2.4);
        this.sunDisc.position.copy(cam.position).addScaledVector(fwd, 750).add(this.tmpB.set(0, 45, 0));
        this.sunDisc.scale.set(80, 80, 1);
        (this.sunHalo.material as THREE.SpriteMaterial).color.setRGB(1.0, 0.75, 0.45);
        this.sunHalo.position.copy(this.sunDisc.position);
        this.sunHalo.scale.set(260, 260, 1);
      } else {
        this.sunDisc.visible = false; this.sunHalo.visible = false;
      }
    }
    for (let i = 0; i < this.clouds.length; i++) {
      const m2 = this.clouds[i];
      m2.lookAt(cam.position.x, m2.position.y, cam.position.z);
      (m2.material as THREE.MeshBasicMaterial).color.set(light === "silver" ? "#c8ccd4" : light === "night" ? "#5a4a3a" : "#fff2d8");
      (m2.material as THREE.MeshBasicMaterial).opacity = light === "night" ? 0.5 : 0.9;
    }
    // ---- lampu hangat bergerak + api unggun flicker + cahaya ledakan ----
    {
      const fl2 = fireAt(f);
      if (id === 3) { // tenda kapten: lampion gantung
        this.lantern.position.set(-10, 2.2, -11);
        this.lantern.intensity = 12 * fl2;
      } else if (id === 6) { // panggung cutaway: lampu hangat di panggung
        this.lantern.position.set(12, 2.4, -10);
        this.lantern.intensity = 12 * fl2;
      } else if (light === "golden") {
        this.lantern.intensity = 0; // fajar: matahari yang menerangi
      } else { // luar malam: api unggun utama
        this.lantern.position.set(0, 1.2, 4.5);
        this.lantern.intensity = 10 * fl2;
      }
      this.fireLight1.intensity = (light === "golden" ? 4 : 22) * fl2;
      this.fireLight2.intensity = (light === "golden" ? 2 : 14) * fl2;
      const ex = explosionAt(f);
      this.blastLight.intensity = ex * 90;
    }
    // ---- BOM BESI HITAM (hero prop) ----
    {
      const b = bombAt(f);
      const bombG = this.set.bombGroup;
      bombG.visible = b.visible;
      if (b.visible) {
        if (id === 1) {
          // S1 hook: bom DI TANGAN Raka yang terulur (lengan "point"):
          // 0,38 m ke kanan layar, 0,87 m di atas sol (pola rol cat pink S4).
          // bombAt memakai group origin (pusat bola 0,16 di atas origin).
          const rak = rakaAt(f);
          const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
          bombG.position.set(rak[0] + right.x * 0.38, rak[1] + 0.87 - BOMB_R, rak[2] + right.z * 0.38);
        } else {
          bombG.position.set(b.pos[0], b.pos[1], b.pos[2]);
        }
        // putar bola pelan saat menggelinding (S2/S4): rotasi x sesuai jarak
        // FIX gate ronde 7: rotasi pada grup `spin` (pusat bola), BUKAN pada
        // bombG (titik kontak tanah) — dulu bola mengorbit dan tenggelam.
        const rolling = (id === 2 && f >= 290 && f < 330) || (id === 4 && f >= 716 && f < 785);
        if (rolling) {
          const dz = b.pos[2] - (id === 2 ? -4 : -5);
          this.set.bombSpin.rotation.x = dz / 0.16;
        } else {
          this.set.bombSpin.rotation.x = 0;
        }
        // bara sumbu: menyala saat S7a mendekati ledakan
        const fu = fuseAt(f);
        this.set.fuseEmber.visible = fu > 0.01;
        this.set.fuseEmber.scale.setScalar(0.5 + fu * 1.5);
      }
    }
    // ---- KATANA S5 (utuh -> patah f934) ----
    {
      const k = katanaAt(f);
      const katG = this.set.katanaGroup;
      const broG = this.set.katanaBrokenGroup;
      const tipG = this.set.katanaTipGroup;
      const sam = samuraiAt(f);
      const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
      // tangan samurai yang terulur ("strike"): 0,38 m kanan layar, 0,87 m di atas sol
      const hand = this.tmpB.set(sam[0] + right.x * 0.38, sam[1] + 0.87, sam[2] + right.z * 0.38);
      const yaw = Math.atan2(cam.position.x - sam[0], cam.position.z - sam[2]);
      if (k.visible && !k.broken) {
        katG.visible = true; broG.visible = false; tipG.visible = false;
        katG.position.copy(hand);
        // FIX gate ronde 7: roll dulu -0,5 (bilah menunjuk ATAS-kanan, menjauhi
        // bom — still s5-strike ronde 3). Roll +1,57 = bilah horizontal ke
        // KIRI layar, ujungnya menyentuh bom di tangan kanan (strike).
        katG.rotation.set(0, yaw, 1.57, "YXZ"); // bilah horizontal, menghantam bom
      } else if (k.visible && k.broken) {
        katG.visible = false; broG.visible = true; tipG.visible = true;
        broG.position.copy(hand);
        broG.rotation.set(0, yaw, -0.5, "YXZ");
        // ujung bilah tergeletak di tanah di samping bom
        tipG.position.set(0.85, 0.03, 5.0);
        tipG.rotation.set(0, 0.7, 0);
      } else {
        katG.visible = false; broG.visible = false; tipG.visible = false;
      }
    }
    // ---- PALU GODAM (S5 rendah di tangan Samurai Besar, S7a terangkat) ----
    {
      const h = hammerAt(f);
      const hamG = this.set.hammerGroup;
      hamG.visible = h.visible;
      if (h.visible) {
        const big = bigAt(f);
        const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
        // tangan terulur: 0,38 m kanan layar; terangkat: y 0,87 -> 1,9
        const handY = 0.87 + h.raise * 1.0;
        hamG.position.set(big[0] + right.x * 0.38, big[1] + handY, big[2] + right.z * 0.38);
        const yaw = Math.atan2(cam.position.x - big[0], cam.position.z - big[2]);
        // palu tegak saat rendah, miring ke atas saat terangkat penuh
        hamG.rotation.set(0, yaw, -h.raise * 0.9, "YXZ");
      }
    }
    // ---- BOLA API + ASAP LEDAKAN ----
    {
      const ex = explosionAt(f);
      const fb = this.set.fireballGroup;
      fb.visible = ex > 0.001;
      if (fb.visible) {
        // FIX gate ronde 5: skala maks 3,5 = bola 7 m, menutupi seluruh frame
        // (still s7b-blast). 1,9 = diameter ~3,8 m: ledakan besar tapi kamp +
        // dinding tetap terlihat di sekelilingnya.
        fb.scale.setScalar(0.001 + ex * 1.9);
        fb.position.set(0, 1.2 + ex * 0.8, 4.2);
        fb.rotation.y = f * 0.05;
      }
      const sm = smokeAt(f);
      const smG = this.set.smokeGroup;
      smG.visible = sm > 0.01;
      if (smG.visible) {
        smG.scale.setScalar(0.5 + sm * 1.2);
        ((smG.children[0] as THREE.Mesh).material as THREE.MeshLambertMaterial).opacity = 0.75 * sm;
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
