// ship-two-centuries — world: satu dunia dek Warrimoo koheren (deck/chart/archive/payoff redress),
// ship / archive / signing = redress prop di dermaga yang sama, kapal Belanda
// + pulau + mercusuar selalu ada), kamera smootherstep tanpa wobble, cahaya
// terang hangat, ACES + MSAA4 + GTAO + shadow 4096 + PMREM (warisi template
// snake). Animasi prop per shot id + frame f; meriam TIDAK pernah menembak.
import * as THREE from "three";
import { V } from "./build";
import { buildJungle } from "./buildRandom";
import type { JungleSet } from "./buildRandom";
import { ctex } from "./paint";
import { LIGHTS, LOOK, LightPreset } from "./lights";
import { TONE, CHAR, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx, stage } from "./cast";
import { FPS, SHOTS, camAt, ShotDef, lightAt, smooth, clamp01 } from "./story";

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
const pop = (f: number, at: number, dur = 14) => {
  const u = clamp01((f - at) / dur);
  return u <= 0 ? 0.001 : 0.001 + 0.999 * (1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2) * smooth(u) / Math.max(0.001, smooth(1));
};
const smootherstepU = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const pulse = (f: number, at: number, dur = 26) => {
  const u = (f - at) / dur;
  return u < 0 || u > 1 ? 0 : Math.sin(u * Math.PI);
};

export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actors: Actor[] = [];
  private fxs: Fx[] = [];
  private hemi: THREE.HemisphereLight; private sun: THREE.DirectionalLight;
  private fill: THREE.DirectionalLight; private rim: THREE.DirectionalLight;
  private lantern: THREE.PointLight;
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial;
  private fog = new THREE.Fog("#8a94a4", 30, 380);
  private sunDisc: THREE.Sprite; private sunHalo: THREE.Sprite;
  private sunCache = new Map<string, THREE.Vector3>();
  private pmrem: THREE.PMREMGenerator | null = null; private envRT: THREE.WebGLRenderTarget | null = null; private envKey = "";
  private set: JungleSet;
  private frustum = new THREE.Frustum();
  private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();
  private tmpA = new THREE.Vector3();

  constructor() {
    const R = this.root;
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
    this.hemi = new THREE.HemisphereLight("#bcd4ea", "#6a6255", 1.15);
    this.sun = new THREE.DirectionalLight("#fff0d6", 1.6);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096);
    this.fill = new THREE.DirectionalLight("#cfe0ff", 0.45);
    this.rim = new THREE.DirectionalLight("#ffd9a0", 0.55);
    this.lantern = new THREE.PointLight("#fff0d6", 0.5, 22, 1.8);
    this.lantern.position.set(0, 4.6, 1.5);
    R.add(this.hemi, this.sun, this.sun.target, this.fill, this.fill.target, this.rim, this.rim.target, this.lantern);
    this.set = buildJungle(R);
  }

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
    const az = THREE.MathUtils.degToRad(L.az), el = THREE.MathUtils.degToRad(L.el);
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

  private animateSet(id: number, f: number) {
    const S = this.set;
    const a = SHOTS[id - 1].a, len = Math.max(1, SHOTS[id - 1].b - a);
    const u = clamp01((f - a) / len);
    // shrimp hidup: bobbing air, kepala, mata tangkai, antena
    S.shrimp.position.y = 0.86 + 0.035 * Math.sin(f * 0.07);
    S.shrimp.rotation.z = 0.02 * Math.sin(f * 0.05);
    S.head.rotation.z = 0.06 * Math.sin(f * 0.06);
    S.head.rotation.y = 0.14 * Math.sin(f * 0.045);
    S.eyeL.rotation.z = 0.16 * Math.sin(f * 0.11);
    S.eyeR.rotation.z = -0.16 * Math.sin(f * 0.11 + 1.4);
    S.antennae.rotation.z = 0.05 * Math.sin(f * 0.09);
    // pukulan club kanan: cock -> extend cepat (peak u~0.38) -> retract
    const punchShots = [1, 3, 6, 8, 9, 12, 17, 18, 19];
    const slowShots = [3, 12];
    let ext = 0;
    if (punchShots.includes(id)) {
      const pu = slowShots.includes(id) ? u : clamp01(u * 1.7);
      ext = pu < 0.38 ? smootherstepU(pu / 0.38) : 1 - smootherstepU((pu - 0.38) / 0.62);
    }
    S.clubR.rotation.z = -1.05 * ext + 0.05 * Math.sin(f * 0.08);
    S.clubR.rotation.x = -0.55 * ext;
    S.clubR.position.x = 0.26 + 0.34 * ext;
    S.clubR.position.z = 0.30 + 0.30 * ext;
    S.clubL.rotation.z = 0.08 * Math.sin(f * 0.08 + 2);
    // cangkang: goyang saat kena, retak 1 (club) lalu retak 2 (kavitasi)
    const hit = punchShots.includes(id) ? pulse(f, a + Math.round(len * (slowShots.includes(id) ? 0.38 : 0.23)), 16) : 0;
    S.shell.rotation.z = 0.10 * hit * Math.sin(f * 0.9);
    S.shell.position.x = 0.86 + 0.07 * hit;
    S.crack1.visible = [1, 3, 8, 9, 12, 17, 18, 19].includes(id) && u > (slowShots.includes(id) ? 0.36 : 0.20);
    S.crack2.visible = [1, 3, 12, 13, 15, 17, 18, 19].includes(id) && u > (slowShots.includes(id) ? 0.58 : 0.42);
    if (id >= 16 && id !== 16) { S.crack1.visible = true; }
    // ledakan kavitasi + ring gelombang sesudah pukulan
    const burstShots = [1, 3, 10, 12, 13, 15, 18, 19];
    const bu = burstShots.includes(id) ? clamp01((u - (slowShots.includes(id) ? 0.52 : 0.34)) / 0.4) : 0;
    const bScale = bu <= 0 || bu >= 1 ? 0.001 : Math.sin(bu * Math.PI) * 1.25;
    S.burst.visible = bScale > 0.01;
    S.burst.scale.setScalar(Math.max(0.001, bScale));
    S.burst.rotation.z = f * 0.02;
    S.ring.visible = bu > 0 && bu < 1;
    S.ring.scale.setScalar(0.4 + bu * 1.9);
    (S.ring.material as { opacity: number }).opacity = 0.75 * (1 - bu);
    // papan angka per shot
    const boardFor: Record<number, string> = { 5: "gforce", 6: "speed", 7: "spring", 9: "impact", 10: "cav", 13: "micro", 15: "bubble", 18: "twice", 19: "twice" };
    for (const [k, b] of Object.entries(S.boards)) {
      b.visible = boardFor[id] === k;
      if (b.visible) b.scale.setScalar(Math.max(0.001, pop(f, a + 4)));
    }
    S.spring.visible = id === 7;
    if (S.spring.visible) { S.spring.scale.setScalar(0.85 * Math.max(0.001, pop(f, a + 6))); S.spring.rotation.y = 0.5 * Math.sin(f * 0.06); }
    S.glass.visible = id === 8;
    if (S.glass.visible) S.glass.scale.setScalar(Math.max(0.001, pop(f, a + 6)));
    S.crab.position.x = -1.28 + 0.16 * Math.sin(f * 0.03);
    S.crab.rotation.y = 0.25 * Math.sin(f * 0.04);
    // ikan berenang, kelp bergoyang, gelembung naik
    S.fish.forEach((fish, i) => {
      const dir = i % 2 ? 1 : -1;
      fish.position.x += dir * 0.006;
      if (fish.position.x > 6.5) fish.position.x = -6.5;
      if (fish.position.x < -6.5) fish.position.x = 6.5;
      fish.position.y += 0.004 * Math.sin(f * 0.12 + i * 1.7);
      fish.rotation.y = dir > 0 ? 0 : Math.PI;
      fish.rotation.z = 0.08 * Math.sin(f * 0.3 + i);
    });
    S.kelp.forEach((k, i) => { k.rotation.z = 0.05 * Math.sin(f * 0.05 + i * 1.3); });
    S.bubbles.forEach((b, i) => {
      b.position.y += 0.008 + (i % 5) * 0.0016;
      b.position.x += 0.003 * Math.sin(f * 0.1 + i * 2.1);
      if (b.position.y > 4.8) b.position.y = 0.15;
    });
    S.stars.visible = false; S.moon.visible = false;
  }

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene, camF?: number) {
    const t = f / FPS, s = SHOTS[id - 1];
    const light = lightAt(f);
    const L = LIGHTS[light];
    const c = camAt(camF ?? f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(0);
    cam.fov = c.fov; cam.near = 0.2; cam.far = 1500; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const focus = V(...c.look), dist = cam.position.distanceTo(focus);
    cam.layers.enable(NOINK);
    const K = LOOK[light], sunDir = this.shotSun(id, s, L);
    this.hemi.color.set("#ffe4c4"); this.hemi.groundColor.set("#8a7a68"); this.hemi.intensity = Math.max(L.hemiI, 1.2);
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI;
    const Rr = THREE.MathUtils.clamp(dist * 1.15 + 7, 12, 95);
    this.sun.position.copy(focus).addScaledVector(sunDir, 220); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 480; sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    this.v.subVectors(focus, cam.position).normalize();
    this.fill.position.copy(cam.position); this.fill.target.position.copy(focus);
    this.fill.intensity = 0.75;
    this.rim.position.copy(focus).addScaledVector(this.v, 150); this.rim.target.position.copy(focus);
    this.rim.intensity = 0.55;
    this.rim.color.set(light === "silver" ? "#b9ccff" : "#ffd9a0");
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...LOOK[light].bounce); TONE.uSat.value = LOOK[light].sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    const su = this.skyMat.uniforms;
    K.sky.c.forEach((h, i) => untone(h, su["c" + i].value));
    const e = K.sky.e.map((deg) => THREE.MathUtils.degToRad(deg));
    su.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position);
    untone(L.fog, this.fog.color);
    this.fog.near = Math.max(L.fogNear, 40);
    this.fog.far = L.fogFar;
    scene.fog = this.fog; scene.background = null;
    this.sunDisc.visible = light !== "night";
    this.sunHalo.visible = light !== "night";
    this.sunDisc.position.copy(cam.position).addScaledVector(sunDir, 800);
    this.sunDisc.scale.set(90, 90, 1);
    this.sunHalo.position.copy(cam.position).addScaledVector(sunDir, 790);
    this.sunHalo.scale.set(320, 320, 1);
    this.lantern.intensity = light === "night" ? 1.6 : light === "silver" ? 0.35 : 0.95;

    this.animateSet(id, f);

    const right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
    const st = stage(id, t, f, { pos: cam.position, right });
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    let ai = 0;
    const used: Actor[] = [];
    for (const p2 of st.places) {
      const sc2 = p2.scale ?? 1;
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p2.x, p2.y + 1.1 * sc2, p2.z), 3.5))) continue;
      const a2 = this.actor(ai++);
      const [w, h, k] = p2.size ?? [300, 500, 0.5];
      a2.r = this.pool.req(p2.key, w, h, k, p2.draw, p2.pen);
      a2.mesh.visible = true;
      a2.mesh.position.set(p2.x, p2.y, p2.z);
      a2.mesh.rotation.set(0, p2.yaw ?? Math.atan2(cam.position.x - p2.x, cam.position.z - p2.z), p2.roll ?? 0);
      const sy2 = (p2.sy ?? 1) * sc2, sx2 = sc2 * (1 - ((p2.sy ?? 1) - 1) * 0.5);
      a2.mesh.scale.set(p2.mirror ? -sx2 : sx2, sy2, sc2);
      a2.mesh.castShadow = L.actorShadow;
      used.push(a2);
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    let fi = 0;
    const fused: Fx[] = [];
    for (const p2 of st.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p2.x, p2.y, p2.z), Math.max(p2.w, p2.h)))) continue;
      const e2 = this.fx(fi++);
      e2.r = this.pool.req(p2.key, p2.cw, p2.ch, 1, p2.draw);
      e2.use(!!p2.soft);
      e2.mesh.visible = true;
      e2.mesh.position.set(p2.x, p2.y, p2.z);
      if (p2.flat) e2.mesh.rotation.set(-Math.PI / 2 + (p2.tilt ?? 0), 0, p2.rot ?? 0);
      else { e2.mesh.quaternion.copy(cam.quaternion); e2.mesh.rotateZ(p2.rot ?? 0); }
      e2.mesh.scale.set(p2.w, p2.h, 1);
      fused.push(e2);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush();
    for (const a2 of used) a2.bind();
    for (const e2 of fused) e2.bind();
    void this.tmpA;
    return focus;
  }
}
