// dung-beetle-milkyway — world savana malam gaya baru: karakter 3D rig kepala putih
// deadpan/badan pear/noodle/mitten (chars3d), set 3D menyala grade gelap-hangat,
// kamera smootherstep, ACES + MSAA4 + GTAO + shadow 4096 + PMREM.
import * as THREE from "three";
import { V } from "./build";
import { buildJungle } from "./buildRandom";
import type { JungleSet } from "./buildRandom";
import { ctex } from "./paint";
import { LIGHTS, LOOK, LightPreset } from "./lights";
import { TONE, CHAR, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx, stage } from "./cast";
import { FPS, SHOTS, camAt, ShotDef, lightAt, smooth, clamp01, castFor, rakaTalking, tommyTalking, rhubarbTalkAt } from "./story";
import { makePerson, OUTFITS } from "./chars3d";
import type { Person } from "./chars3d";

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
  private persons = new Map<string, Person>();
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
    for (const [who, outfit] of Object.entries(OUTFITS)) {
      const person = makePerson(outfit); person.group.visible = false; R.add(person.group);
      this.persons.set(who, person);
    }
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
    const a = SHOTS[id - 1].a;
    const u = Math.min(1, Math.max(0, (f - a) / Math.max(1, SHOTS[id - 1].b - a)));
    // sungai api biru: berdenyut hidup, membesar di hook/5m/payoff
    const bigShots = [1, 2, 3, 13, 14, 15];
    const flameScale = bigShots.includes(id) ? 1.12 : 0.96;
    S.beetle.scale.setScalar(flameScale * (1 + 0.02 * Math.sin(f * 0.21)));
    S.beetle.position.y = 0.02 * Math.abs(Math.sin(f * 0.14)); S.beetle.rotation.y = 0.05 * Math.sin(f * 0.03); S.beetle.position.x = 0.06 * Math.sin(f * 0.045);
    const capShot = [6,7,8,9].includes(id);
    S.head.position.set(capShot ? 0 : 2.05, 0, capShot ? -1.45 : -2.35);
    S.head.scale.setScalar((capShot ? 0.95 : 0.92) * (1 + 0.03 * Math.abs(Math.sin(f * 0.18))));
    S.head.rotation.z = 0.02 * Math.sin(f * 0.05);
    S.legs.forEach((leg, i) => {
      leg.scale.set(1, 1 + 0.06 * Math.abs(Math.sin(f * 0.24 + i * 1.7)), 1);
      leg.rotation.z = 0.015 * Math.sin(f * 0.17 + i * 2.0);
    });
    // semburan gas vent: kuat di because/600/5m
    const jetShots = [1, 2, 5, 11, 13, 14, 15];
    const jetScale = jetShots.includes(id) ? 1.0 + 0.05 * Math.abs(Math.sin(f * 0.22)) : 0.72;
    S.antennae.visible = true;
    S.antennae.scale.set(1, jetScale, 1);
    // percikan biru naik
    S.spray.visible = true;
    S.spray.position.y = 1.4 + 0.14 * Math.sin(f * 0.09);
    S.spray.rotation.y = 0.04 * Math.sin(f * 0.05);
    S.sparks.visible = true;
    S.sparks.scale.setScalar(0.9 + 0.25 * Math.abs(Math.sin(f * 0.24)));
    // plume gas putih naik perlahan
    S.steam.forEach((b, i) => { b.position.x += 0.004 + (i % 4) * 0.0012; if (b.position.x > 8.5) b.position.x = -8.5; });
    // tetes belerang cair dari pipa
    S.droplets.forEach((d, i) => {
      d.visible = true;
      d.position.y -= 0.010 + (i % 3) * 0.003;
      if (d.position.y < 2.2) d.position.y = 4.8;
    });
    S.droplet.visible = [13, 14].includes(id);
    S.droplet.position.x = 0; S.droplet.position.z = -2.6; S.droplet.position.y = 3.4 - 0.9 * ((f % 52) / 52);
    // cutaway vent
    const cutShots = [10, 11, 12];
    const rScale = cutShots.includes(id) ? Math.max(0.001, pop(f, a + 3)) : 0.001;
    S.reactor.visible = rScale > 0.01;
    S.reactor.scale.setScalar(rScale * 0.80); S.reactor.position.z = -3.55;
    S.reactor.rotation.y = 0.06 * Math.sin(f * 0.045);
    // pelampung peringatan danau asam
    const buoyShots = [6, 7, 8, 9];
    const vScale = buoyShots.includes(id) ? Math.max(0.001, pop(f, a + 4)) : 0.78;
    S.valve.visible = vScale > 0.01;
    S.valve.scale.setScalar(vScale);
    S.valve.position.set([6,7,8,9].includes(id) ? 0 : 1.95, 0, [6,7,8,9].includes(id) ? -1.15 : -0.75);
    S.valve.rotation.z = 0;
    // pikulan penambang: menonjol S11/12/14/15, goyang pikulan halus
    const carryShots = [1, 3, 4, 14, 15];
    S.ant.visible = true;
    S.ant.scale.setScalar(carryShots.includes(id) ? 1.08 : 0.94);
    S.ant.position.y = 0;
    S.ant.rotation.z = 0;
    const boardFor: Record<number, string> = { 1: "milkyway", 2: "because", 3: "rivals", 4: "straight", 5: "moonless", 6: "caps", 7: "caps", 8: "loopy", 9: "clearcap", 10: "planetarium", 11: "band", 12: "18stars", 13: "first", 14: "payoff", 15: "payoff" };
    for (const [k, b] of Object.entries(S.boards)) {
      b.visible = boardFor[id] === k;
      if (b.visible) b.scale.setScalar(Math.max(0.001, pop(f, a + 4)));
    }
    S.ferns.forEach((fern, i) => { fern.rotation.z = 0.004 * Math.sin(f * 0.05 + i * 1.3); });
    S.leaves.forEach((leaf, i) => {
      leaf.position.y -= 0.005 + (i % 4) * 0.0012;
      leaf.position.x += 0.006 * Math.sin(f * 0.07 + i * 2.1);
      if (leaf.position.y < 0.12) leaf.position.y = 4.2;
    });
    S.stars.visible = true; S.moon.visible = false; // moonless night
    S.lampGlows.forEach((l, i) => { const s = 1 + 0.18 * Math.sin(f * 0.3 + i * 1.9); l.scale.setScalar(s); });
    void u;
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
    this.hemi.color.set("#8aa8d8"); this.hemi.groundColor.set("#8a6238"); this.hemi.intensity = L.hemiI * 1.05; // grade gelap-hangat luma 100-130
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI;
    const Rr = THREE.MathUtils.clamp(dist * 1.15 + 7, 12, 95);
    this.sun.position.copy(focus).addScaledVector(sunDir, 220); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 20; sc.far = 480; sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    this.v.subVectors(focus, cam.position).normalize();
    this.fill.position.copy(cam.position); this.fill.target.position.copy(focus);
    this.fill.intensity = 0.58; this.fill.color.set("#ffd9a8");
    this.rim.position.copy(focus).addScaledVector(this.v, 150); this.rim.target.position.copy(focus);
    this.rim.intensity = 0.55;
    this.rim.color.set("#ffd9a0"); this.rim.intensity = 0.65;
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
    this.sunDisc.visible = false;
    this.sunHalo.visible = false;
    this.sunDisc.position.copy(cam.position).addScaledVector(sunDir, 800);
    this.sunDisc.scale.set(90, 90, 1);
    this.sunHalo.position.copy(cam.position).addScaledVector(sunDir, 790);
    this.sunHalo.scale.set(320, 320, 1);
    this.lantern.intensity = 0.85; this.lantern.color.set("#ffd9a0");

    this.animateSet(id, f);

    const right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
    const st = stage(id, t, f, { pos: cam.position, right });
    void st.places; // kartu 2.98D diganti karakter 3D gaya baru; fx blob tetap
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const seen = new Set<string>();
    const placePerson = (who: string, x: number, y: number, z: number, action: string, scaleMul: number) => {
      const person = this.persons.get(who); if (!person) return;
      seen.add(who);
      const duo = who === "raka" || who === "tommy";
      const sc = scaleMul * (duo ? 1.02 : 0.92);
      person.group.visible = true;
      person.group.position.set(x, y + 0.015 * Math.sin(f * 0.11 + x * 3), z);
      person.group.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z) + (duo ? (x < 0 ? 0.18 : -0.18) : 0);
      person.group.scale.setScalar(sc);
      const talk = (who === "raka" && rakaTalking(f)) || (who === "tommy" && tommyTalking(f)) ? rhubarbTalkAt(f) : 0;
      person.mouth.scale.set(1.1, 0.35 + talk * 0.9, 0.35);
      const blink = (f + (who === "raka" ? 0 : 47)) % 137 < 4 ? 0.15 : 1;
      person.eyes.forEach((e) => e.scale.set(0.85, 1.35 * blink, 0.4));
      person.head.rotation.y = 0.14 * Math.sin(f * 0.05 + x * 2) + (action === "shock" ? 0.22 * Math.sin(f * 0.3) : 0);
      person.head.rotation.z = action === "shock" ? 0.10 : 0.03 * Math.sin(f * 0.07 + x);
      person.bang.visible = action === "shock";
      if (person.bang.visible) person.bang.scale.setScalar(1 + 0.15 * Math.abs(Math.sin(f * 0.35)));
      const sway = 0.08 * Math.sin(f * 0.09 + x * 4);
      if (action === "point") { person.armR.rotation.z = -2.25 + sway; person.armR.rotation.x = -0.3; person.armL.rotation.z = 0.25; }
      else if (action === "wave") { person.armR.rotation.z = -2.7 + 0.45 * Math.sin(f * 0.35); person.armL.rotation.z = 0.3; }
      else if (action === "shock") { person.armR.rotation.z = -2.9; person.armL.rotation.z = 2.9; }
      else { person.armR.rotation.z = -0.18 + sway; person.armL.rotation.z = 0.18 - sway; }
      person.armR.rotation.x = action === "point" ? -0.3 : 0;
      person.armL.rotation.x = 0;
    };
    const cast = castFor(id);
    const duoMembers = cast.filter((m) => m.who === "raka" || m.who === "tommy");
    const duoSameSide = duoMembers.length === 2 && Math.sign(duoMembers[0].pos[0]) === Math.sign(duoMembers[1].pos[0]);
    for (const m of cast) {
      const duo = m.who === "raka" || m.who === "tommy";
      const mx = duo ? (duoSameSide ? (m.who === "raka" ? -0.62 : 0.62) : Math.sign(m.pos[0] || 1) * 0.62) : m.pos[0];
      placePerson(m.who, mx, m.pos[1], m.pos[2], m.action, duo ? 0.94 : 0.82);
    }
    if (SHOTS[id - 1].setup === "payoff") {
      const crewPos: [number, number][] = [[-2.9, -2.2], [-2.2, -2.9], [2.35, -2.85], [3.05, -2.1], [-3.7, -1.2]];
      crewPos.forEach(([x, z], k) => placePerson(`crew${k % 5}`, x, 0, z, k % 2 ? "wave" : "idle", 0.95));
    }
    for (const [who, person] of this.persons) if (!seen.has(who)) person.group.visible = false;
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
    for (const e2 of fused) e2.bind();
    void this.tmpA;
    return focus;
  }
}
