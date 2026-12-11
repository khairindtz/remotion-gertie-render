// The Dog Who Waited Nine Years — EASY-RENDER world (DogWaitedNineYearsEasy, 1080x1920, 30 fps, 2005 frames).
// SATU Stasiun Shibuya era 1920-an dalam SATU dunia statis (buildShibuya):
// plaza utama + gerbang tiket + bangunan stasiun bata merah + menara jam +
// peron + kereta uap 1920-an + alun-alun patung perunggu + Hachi 3D +
// koran 1932 + tas kulit Ueno + sakura berlapis.
// TEMPLATE UPGRADE (5 Des 2026, standar wajib): ACES + MSAA 4 + GTAO (N8AO)
// + shadow map 4096 + PMREM environment dari langit. Bloom thr 1,0.
// Anti-flicker: bidang tanah/batu berjarak 0,05-0,1 m, tidak koplanar.
// BLOOM: sumber cahaya HARUS HDR (warna > 1,0) — matahari golden hour +
// cakram matahari (terlihat di outdoor, tidak seperti interior penjara).
// Outdoor: matahari directional camera-relative (frozen per shot), shadow
// 4096, hemi + fill + rim. Golden hour hangat tapi TIDAK tercuci putih
// (kecerahan rata: mean luminance <~170, tidak ada lonjakan >40 antar detik).
// Transisi musim S4 (hujan -> salju -> cerah) + S7a (golden -> silver saat
// "Unluckily") diblend halus 20 f di blendedLight() — bukan hard cut.
import * as THREE from "three";
import { V } from "./build";
import { buildShibuya } from "./buildRandom";
import type { ShibuyaSet } from "./buildRandom";
import { ctex } from "./paint";
import { LIGHTS, LOOK, LightPreset, WorldLook } from "./lights";
import { TONE, CHAR, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx, stage } from "./cast";
import { FPS, SHOTS, camAt, ShotDef, lightAt,
  flashAt, shakeAt, floatEnv, rakaAt, uenoAt, smooth,
  hachiAt, hachiYawAt, hachiLieAt, newspaperAt, uenoBagAt, steamAt } from "./story";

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
  private set: ShibuyaSet;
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
    // lampu lapangan: point light hangat kecil di stasiun lapangan (malam
    // tidak dipakai — intensitas 0 di siang/golden hour, lihat update()).
    this.lantern = new THREE.PointLight("#ffb066", 0, 12, 1.8);
    this.lantern.position.set(0, 2.5, -1.5);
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

    // ---- static world: Stasiun Shibuya era 1920-an (buildShibuya) ----
    this.set = buildShibuya(R, {}, []);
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

  /** Cahaya + LOOK per frame dengan blend halus di jendela transisi:
   *  S4 hujan->salju f710-730, salju->cerah f770-790; S7a golden->silver
   *  f1545-1565 ("Unluckily"). Di luar jendela = preset murni lightAt. */
  private blendedLight(f: number): { L: LightPreset; K: WorldLook; light: string } {
    const light = lightAt(f);
    type LightKey = keyof typeof LIGHTS;
    const win = (a: number, b: number, from: LightKey, to: LightKey) =>
      f >= a && f < b ? { u: smooth((f - a) / (b - a)), from, to } : null;
    const w = win(710, 730, "rain", "silver") ?? win(770, 790, "silver", "golden") ?? win(1545, 1565, "golden", "silver");
    if (!w) return { L: LIGHTS[light], K: LOOK[light], light };
    const lerpHex = (a: string, b: string, u: number) => {
      const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
      const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
      return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * u).toString(16).padStart(2, "0")).join("");
    };
    const lv = (a: unknown, b: unknown, u: number): unknown => {
      if (typeof a === "number" && typeof b === "number") return a + (b - a) * u;
      if (typeof a === "string" && typeof b === "string" && a.startsWith("#") && b.startsWith("#")) return lerpHex(a, b, u);
      if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => lv(v, b[i], u));
      return u > 0.5 ? b : a;
    };
    const lp = (a: Record<string, unknown>, b: Record<string, unknown>, u: number) => {
      const o: Record<string, unknown> = {};
      for (const k of Object.keys(a)) o[k] = lv(a[k], b[k], u);
      return o;
    };
    return {
      L: lp(LIGHTS[w.from], LIGHTS[w.to], w.u) as unknown as LightPreset,
      K: lp(LOOK[w.from], LOOK[w.to], w.u) as unknown as WorldLook,
      light: w.u > 0.5 ? w.to : w.from,
    };
  }

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene, camF?: number) {
    const t = f / FPS, s = SHOTS[id - 1];
    const { L, K, light } = this.blendedLight(f);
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
    const sunDir = this.shotSun(id, s, L);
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
    this.rim.color.set(light === "silver" || light === "rain" ? "#b9ccff" : "#ffd9a0"); // silver/hujan: rim dingin; golden/day: rim hangat
    const fl = flashAt(f);
    this.hemi.intensity = L.hemiI + fl * 1.2;
    this.sun.intensity = L.sunI + fl * 1.5;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...K.bounce); TONE.uSat.value = K.sat;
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
      (m2.material as THREE.MeshBasicMaterial).color.set(light === "silver" || light === "rain" ? "#c8ccd4" : "#fff2d8");
      (m2.material as THREE.MeshBasicMaterial).opacity = 0.9;
    }
    // ---- lampu lapangan: mati di golden hour (intensitas 0) ----
    this.lantern.intensity = 0;
    // ---- HACHI 3D: posisi + arah + duduk/berjalan/berbaring ----
    {
      const h = hachiAt(f);
      const hg = this.set.hachiGroup;
      const walking = (f >= 139 && f < 316) || (f >= 1886 && f < 1976);
      const lieU = hachiLieAt(f);
      const stepPhase = f * 0.55;
      const bob = walking ? Math.abs(Math.sin(stepPhase)) * 0.03 : 0.008 * Math.sin(f * 0.12);
      hg.position.set(h[0], h[1] + bob, h[2]);
      hg.rotation.y = hachiYawAt(f);
      hg.rotation.z = walking ? Math.sin(stepPhase) * 0.03 : 0;
      // badan: duduk tegak (pitch -0,30) -> jalan datar (0) -> berbaring
      // (turun + pitch +0,35, r7: v1 +0,45 + body y -0,18 menenggelamkan
      // dada 8 cm ke DALAM tanah saat berbaring)
      const sitPitch = walking ? 0 : -0.30;
      this.set.hachiBody.rotation.x = sitPitch * (1 - lieU) + 0.35 * lieU;
      this.set.hachiBody.position.y = 0.40 - 0.12 * lieU;
      // kepala: duduk = menengadah waspada; jalan = bob pelan; berbaring =
      // kepala turun ke cakar (r7: 0,5 -> 0,35 — kepala menempel di cakar,
      // bukan menunduk ke tanah). Mata TERTUTUP saat berbaring (lids).
      this.set.hachiHead.rotation.x = lieU > 0.5 ? 0.35 : (walking ? 0.05 * Math.sin(stepPhase * 2) : 0.10 + 0.05 * Math.sin(f * 0.2));
      this.set.hachiHead.rotation.y = walking || lieU > 0.5 ? 0 : 0.15 * Math.sin(f * 0.15);
      const eyesShut = lieU > 0.5;
      for (const e2 of this.set.hachiEyes) e2.visible = !eyesShut;
      for (const l2 of this.set.hachiLids) l2.visible = eyesShut;
      // kaki: ayun diagonal saat jalan; depan tegak saat duduk; depan lurus ke depan saat berbaring; belakang terlipat
      for (let li = 0; li < this.set.hachiLegs.length; li++) {
        const leg = this.set.hachiLegs[li];
        const front = li < 2;
        const swing = walking ? Math.sin(stepPhase + (li % 2 === 0 ? 0 : Math.PI)) * 0.35 : 0;
        const rest = front ? 0 : -1.1;
        const lie = front ? -1.15 : -1.1;
        if (walking) leg.rotation.x = swing;
        else leg.rotation.x = lieU * lie + (1 - lieU) * rest;
      }
      // ekor: kibas saat jalan, goyang pelan saat duduk
      this.set.hachiTail.rotation.y = walking ? Math.sin(f * 0.4) * 0.3 : Math.sin(f * 0.1) * 0.06;
    }
    // ---- asap cerobong kereta: naik pelan saat kereta ada (S2/S3b) ----
    this.set.smokeGroup.position.y = 0.15 * Math.sin(f * 0.06) * (0.5 + steamAt(f));
    // ---- koran 1932 di tangan Raka (S5/S6): headline menghadap kamera.
    //  r7: koran DITURUNKAN ke dada (y 0,95 -> 0,72) + digeser ke samping
    //  (right 0,18 -> 0,30): v1 koran menutupi mulut/dagu Raka di S5
    //  (wajah tertutup prop sendiri). Kini wajah UTUH kelihatan, headline
    //  tetap terbaca di dada. ----
    {
      const np = newspaperAt(f);
      const ng = this.set.newspaperGroup;
      ng.visible = np.visible;
      if (np.visible) {
        const rak = rakaAt(f);
        const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
        ng.position.set(rak[0] + right.x * 0.30, rak[1] + 0.72, rak[2] + right.z * 0.30);
        ng.rotation.set(0.10, Math.atan2(cam.position.x - rak[0], cam.position.z - rak[2]), -0.08);
      }
    }
    // ---- tas kulit Ueno (S2): di sisi kiri Ueno saat berjalan ----
    {
      const bg = uenoBagAt(f);
      const ug = this.set.uenoBagGroup;
      ug.visible = bg.visible;
      if (bg.visible) {
        const uen = uenoAt(f);
        const right = this.tmpA.setFromMatrixColumn(cam.matrixWorld, 0);
        ug.position.set(uen[0] - right.x * 0.34, 0.55, uen[2] - right.z * 0.34);
        ug.rotation.set(0, Math.atan2(cam.position.x - uen[0], cam.position.z - uen[2]), 0);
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
    void this.dummy; void clamp01;
    return focus;
  }
}
