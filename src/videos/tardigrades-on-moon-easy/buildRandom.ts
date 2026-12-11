// Moon set — Video 127 Tardigrades on the Moon.
// Ref: beresheet-model.jpg (segitiga putih, cakram hitam rim emas, panel surya
// biru, 4 kaki strut gelap kaki cakram, 2 bell perak, foil emas),
// tardigrade-white.jpg (segmen berkerut pucat, 4 pasang kaki berkuku),
// lunar-surface-apollo11.jpg (regolith abu-coklat, bayangan keras, langit hitam),
// earthrise.jpg (Bumi biru di langit hitam).
import * as THREE from "three";
import { lam, Kit, Ray } from "./build";
import { ctex } from "./paint";
import { TARDI_POS, LANDER_POS, LIBRARY_POS, EARTH_POS } from "./story";

export type ShibuyaSet = {
  plazaGroup: THREE.Group; platformGroup: THREE.Group; statueGroup: THREE.Group;
  hachiGroup: THREE.Group; hachiBody: THREE.Group; hachiHead: THREE.Group;
  hachiLegs: THREE.Group[]; hachiTail: THREE.Group; hachiEyes: THREE.Mesh[]; hachiLids: THREE.Mesh[];
  newspaperGroup: THREE.Group; uenoBagGroup: THREE.Group; smokeGroup: THREE.Group;
  gateSign: THREE.Mesh; timetableSign: THREE.Mesh;
};
export type BushSet = ShibuyaSet; export type PrisonSet = ShibuyaSet;
export type ShipSet = ShibuyaSet; export type RandomSet = ShibuyaSet;

let seed = 1272019;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const std = (color: string, rough = 0.6, metal = 0.1) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true; return m;
};
const strut = (mat: THREE.Material, a: [number,number,number], b: [number,number,number], r: number) => {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
  m.position.copy(va).add(vb).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), vb.clone().sub(va).normalize());
  m.castShadow = true; m.receiveShadow = true; return m;
};

function tardigrade(scale = 1, tint = "#dfbd94") {
  const g = new THREE.Group();
  const body = new THREE.Group(); body.position.y = 0.42; g.add(body);
  const skin = lam("tardiSkin" + tint, () => ({ color: tint }));
  const skin2 = lam("tardiSkin2" + tint, () => ({ color: "#d9ae84" }));
  const segZ = [0.52, 0.27, 0.0, -0.28, -0.54];
  const segR = [0.33, 0.42, 0.46, 0.42, 0.33];
  segZ.forEach((z, i) => {
    const s = mesh(new THREE.SphereGeometry(segR[i], 36, 26), i % 2 ? skin2 : skin, 0, 0, z);
    s.scale.set(1, 0.86, 0.92); body.add(s);
    // kerut segmen: torus tipis di batas segmen
    if (i < 4) {
      const ring = mesh(new THREE.TorusGeometry(segR[i] * 0.92, 0.022, 8, 32), skin2, 0, 0, z - 0.13);
      ring.scale.set(1, 0.86, 1); body.add(ring);
    }
  });
  const head = new THREE.Group(); head.position.set(0, 0.02, 0.78); body.add(head);
  const skull = mesh(new THREE.SphereGeometry(0.30, 36, 26), skin, 0, 0, 0); skull.scale.set(1, 0.9, 0.95); head.add(skull);
  const snout = mesh(new THREE.CylinderGeometry(0.10, 0.15, 0.20, 20), skin2, 0, -0.05, 0.30);
  snout.rotation.x = Math.PI / 2; head.add(snout);
  const mouth = mesh(new THREE.TorusGeometry(0.055, 0.018, 8, 20), std("#8a5a3a", 0.7), 0, -0.05, 0.40); head.add(mouth);
  const eyes: THREE.Mesh[] = []; const lids: THREE.Mesh[] = [];
  for (const sx of [-1, 1]) {
    const e = mesh(new THREE.SphereGeometry(0.045, 16, 12), std("#1a1210", 0.25), sx * 0.14, 0.10, 0.25);
    head.add(e); eyes.push(e);
    const lid = mesh(new THREE.SphereGeometry(0.05, 16, 12), skin2, sx * 0.14, 0.10, 0.245);
    lid.scale.set(1, 0.45, 0.6); lid.visible = false; head.add(lid); lids.push(lid);
    const cheek = mesh(new THREE.SphereGeometry(0.07, 16, 12), lam("tardiCheek", () => ({ color: "#f2a48f" })), sx * 0.22, -0.06, 0.20);
    cheek.scale.set(1, 0.7, 0.5); head.add(cheek);
  }
  const legs: THREE.Group[] = [];
  const legZ = [0.38, 0.12, -0.16, -0.44];
  for (const z of legZ) for (const sx of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sx * 0.34, -0.18, z);
    const upper = strut(skin, [0, 0, 0], [sx * 0.20, -0.25, 0.02], 0.062); leg.add(upper);
    const foot = mesh(new THREE.SphereGeometry(0.075, 18, 14), skin2, sx * 0.23, -0.28, 0.03);
    foot.scale.set(1, 0.75, 1.15); leg.add(foot);
    for (let c = -1; c <= 1; c++) {
      const claw = mesh(new THREE.ConeGeometry(0.022, 0.10, 8), std("#4a3426", 0.5),
        sx * 0.25 + c * 0.05, -0.33, 0.13);
      claw.rotation.x = Math.PI / 2.4; leg.add(claw);
    }
    body.add(leg); legs.push(leg);
  }
  const tail = new THREE.Group(); tail.position.set(0, 0, -0.78); body.add(tail);
  const tailBall = mesh(new THREE.SphereGeometry(0.20, 24, 18), skin2, 0, -0.04, -0.05);
  tailBall.scale.set(1, 0.85, 0.9); tail.add(tailBall);
  g.scale.setScalar(scale);
  return { g, body, head, legs, tail, eyes, lids };
}

export const buildShibuya = (root: THREE.Object3D, _kit: Kit, _rays: Ray[] = []): ShibuyaSet => {
  const plazaGroup = new THREE.Group(); const platformGroup = new THREE.Group(); const statueGroup = new THREE.Group();
  root.add(plazaGroup, platformGroup, statueGroup);

  // ---- regolith ----
  const groundTex = ctex("regolith127", 512, 512, (g) => {
    g.fillStyle = "#9a958c"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) {
      const v = 110 + Math.floor(rnd() * 90);
      g.fillStyle = `rgb(${v + 12},${v + 4},${v - 8})`;
      g.fillRect(rnd() * 512, rnd() * 512, 1 + rnd() * 3, 1 + rnd() * 3);
    }
    for (let i = 0; i < 260; i++) {
      g.fillStyle = "rgba(70,66,60,0.35)";
      g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 2 + rnd() * 7, 1 + rnd() * 3, rnd() * 3, 0, 7); g.fill();
    }
  });
  groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping; groundTex.repeat.set(26, 26);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(95, 64),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.96, metalness: 0 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; plazaGroup.add(ground);
  // dataran terang dekat hero (kontras, tidak tercuci)
  const pad = new THREE.Mesh(new THREE.CircleGeometry(9, 48), lam("regolithPad", () => ({ color: "#8f897d" })));
  pad.rotation.x = -Math.PI / 2; pad.position.y = 0.015; pad.receiveShadow = true; plazaGroup.add(pad);

  // kawah: rim torus pipih + lantai gelap
  const craterMat = lam("craterRim", () => ({ color: "#8d877c" }));
  const craterDark = lam("craterDark", () => ({ color: "#6e6a62" }));
  const craters: [number, number, number][] = [[-6,-9,2.6],[7,-11,3.4],[-11,-4,1.8],[10,-3,1.5],[-4,-15,4.2],[5,4.5,1.2],[-7,3,1.4],[13,-9,2.4],[-14,-11,3.2],[2,-19,5],[-16,2,2],[16,3,2.2],[0.5,-8.5,1.1],[-9,-18,3.6]];
  for (const [x, z, r] of craters) {
    const rim = mesh(new THREE.TorusGeometry(r, r * 0.16, 10, 40), craterMat, x, 0.02, z);
    rim.rotation.x = Math.PI / 2; rim.scale.set(1, 1, 0.45); plazaGroup.add(rim);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(r * 0.94, 36), craterDark);
    floor.rotation.x = -Math.PI / 2; floor.position.set(x, 0.02, z); floor.receiveShadow = true; plazaGroup.add(floor);
  }
  // batu BANYAK
  const rockMats = ["#8d877c", "#7c766b", "#a39c8f", "#6e6a62"].map((c, i) => lam("moonRock" + i, () => ({ color: c })));
  for (let i = 0; i < 240; i++) {
    const a = rnd() * Math.PI * 2, d = 2.2 + rnd() * rnd() * 42;
    const x = Math.cos(a) * d, z = Math.sin(a) * d - 4;
    if (Math.hypot(x, z + 1) < 2.4) continue;
    const s = 0.06 + rnd() * rnd() * 0.55;
    const rock = mesh(new THREE.DodecahedronGeometry(s, 0), rockMats[i % 4], x, s * 0.45, z);
    rock.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); rock.scale.y = 0.65 + rnd() * 0.5;
    plazaGroup.add(rock);
  }
  // bukit jauh ring
  const hillMat = lam("moonHill", () => ({ color: "#7f7a70" }));
  const hillMat2 = lam("moonHill2", () => ({ color: "#948e82" }));
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + rnd() * 0.15, d = 46 + rnd() * 22;
    const h = mesh(new THREE.SphereGeometry(7 + rnd() * 9, 24, 16), i % 2 ? hillMat : hillMat2,
      Math.cos(a) * d, -2.5 - rnd() * 2, Math.sin(a) * d - 8);
    h.scale.y = 0.32 + rnd() * 0.22; plazaGroup.add(h);
  }
  // jejak kaki duo
  const printMat = lam("footprint", () => ({ color: "#767168" }));
  for (let i = 0; i < 22; i++) {
    const p = new THREE.Mesh(new THREE.CircleGeometry(0.13, 18), printMat);
    p.rotation.x = -Math.PI / 2; p.scale.set(0.75, 1.5, 1);
    p.position.set(-0.7 + (i % 2) * 1.5 + Math.sin(i * 0.7) * 0.18, 0.028, 3.6 - i * 0.34);
    p.receiveShadow = true; plazaGroup.add(p);
  }
  // bintang
  {
    const n = 1100, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, e = Math.asin(rnd() * 0.98), d = 420;
      pos[i*3] = Math.cos(a) * Math.cos(e) * d; pos[i*3+1] = Math.sin(e) * d + 4; pos[i*3+2] = Math.sin(a) * Math.cos(e) * d;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#ffffff", size: 1.6, sizeAttenuation: false, fog: false }));
    plazaGroup.add(stars);
  }
  // Bumi (Earthrise ref)
  {
    const earthTex = ctex("earth127", 512, 256, (g) => {
      g.fillStyle = "#1c5fa8"; g.fillRect(0, 0, 512, 256);
      g.fillStyle = "#2e8b57";
      for (const [x, y, r] of [[110,80,52],[150,150,36],[270,70,44],[320,140,30],[410,95,40],[60,180,26],[460,170,28]] as const) {
        g.beginPath(); g.ellipse(x, y, r, r * 0.62, 0.4, 0, 7); g.fill();
      }
      g.fillStyle = "rgba(255,255,255,0.85)";
      for (let i = 0; i < 46; i++) { g.beginPath(); g.ellipse(rnd()*512, rnd()*256, 14+rnd()*36, 4+rnd()*8, rnd()*0.6-0.3, 0, 7); g.fill(); }
      g.fillRect(0, 0, 512, 16); g.fillRect(0, 240, 512, 16);
    });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(5.6, 48, 32),
      new THREE.MeshStandardMaterial({ map: earthTex, roughness: 0.55, emissive: "#0a2c50", emissiveIntensity: 0.35 }));
    earth.position.set(...EARTH_POS); earth.rotation.z = 0.18; plazaGroup.add(earth);
    const atmo = new THREE.Mesh(new THREE.SphereGeometry(5.85, 48, 32),
      new THREE.MeshBasicMaterial({ color: "#6db3ff", transparent: true, opacity: 0.16, fog: false }));
    atmo.position.copy(earth.position); plazaGroup.add(atmo);
  }

  // ---- Beresheet lander (ref model Habima) miring rusak ----
  const lander = new THREE.Group();
  lander.position.set(...LANDER_POS); lander.rotation.set(0.05, -0.55, 0.13);
  statueGroup.add(lander);
  const whitePanel = std("#f4f2ec", 0.42, 0.25);
  const blackTop = std("#17181c", 0.5, 0.4);
  const goldFoil = std("#d9a441", 0.32, 0.9);
  const darkStrut = std("#2c2e33", 0.45, 0.7);
  const silver = std("#c9ccd2", 0.28, 0.9);
  const bodyPrism = mesh(new THREE.CylinderGeometry(1.42, 1.08, 1.55, 3), whitePanel, 0, 1.95, 0);
  bodyPrism.rotation.y = Math.PI / 6; lander.add(bodyPrism);
  const topDisc = mesh(new THREE.CylinderGeometry(1.78, 1.78, 0.13, 40), blackTop, 0, 2.80, 0); lander.add(topDisc);
  const rimGold = mesh(new THREE.TorusGeometry(1.78, 0.045, 10, 48), goldFoil, 0, 2.80, 0);
  rimGold.rotation.x = Math.PI / 2; lander.add(rimGold);
  const lowerDeck = mesh(new THREE.CylinderGeometry(1.30, 1.30, 0.10, 3), blackTop, 0, 1.14, 0);
  lowerDeck.rotation.y = Math.PI / 6; lander.add(lowerDeck);
  // foil emas sisi bawah
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const foil = mesh(new THREE.BoxGeometry(1.15, 0.42, 0.05), goldFoil, Math.sin(a) * 0.92, 1.32, Math.cos(a) * 0.92);
    foil.rotation.y = a; lander.add(foil);
  }
  // panel surya biru tegak (ref)
  const solarTex = ctex("solar127", 256, 160, (g) => {
    g.fillStyle = "#0d2a6e"; g.fillRect(0, 0, 256, 160);
    g.fillStyle = "#1a4fae";
    for (let x = 4; x < 250; x += 30) for (let y = 4; y < 154; y += 26) g.fillRect(x, y, 26, 22);
    g.fillStyle = "rgba(140,200,255,0.5)"; g.fillRect(20, 10, 60, 140);
  });
  const solar = mesh(new THREE.BoxGeometry(1.75, 1.05, 0.06),
    new THREE.MeshStandardMaterial({ map: solarTex, roughness: 0.3, metalness: 0.55 }), -0.55, 3.42, -0.35);
  solar.rotation.set(-0.16, 0.35, 0.06); lander.add(solar);
  lander.add(strut(darkStrut, [-0.55, 2.85, -0.35], [-0.55, 3.05, -0.35], 0.045));
  // logo lingkaran biru di muka depan
  const logo = new THREE.Mesh(new THREE.CircleGeometry(0.34, 36), std("#1450a0", 0.4, 0.2));
  logo.position.set(0, 2.05, 1.06); lander.add(logo);
  const logoIn = new THREE.Mesh(new THREE.CircleGeometry(0.20, 36), std("#f4f2ec", 0.4, 0.2));
  logoIn.position.set(0.05, 2.10, 1.07); lander.add(logoIn);
  // 4 kaki strut + kaki cakram (satu kaki bengkok = crash)
  const feet: [number, number][] = [[-1.75, 1.55], [1.75, 1.55], [-1.75, -1.55], [1.75, -1.55]];
  feet.forEach(([fx, fz], i) => {
    const bent = i === 1;
    const top: [number,number,number] = [Math.sign(fx) * 1.05, 2.55, Math.sign(fz) * 0.85];
    const footPos: [number,number,number] = [fx, bent ? 0.34 : 0.07, fz];
    lander.add(strut(darkStrut, top, footPos, 0.085));
    lander.add(strut(darkStrut, [Math.sign(fx) * 0.55, 1.25, Math.sign(fz) * 0.45], footPos, 0.05));
    const foot = mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.07, 24), silver, footPos[0], footPos[1], footPos[2]);
    if (bent) foot.rotation.z = 0.5;
    lander.add(foot);
  });
  // 2 bell mesin perak
  for (const sx of [-0.34, 0.34]) {
    const bell = mesh(new THREE.CylinderGeometry(0.10, 0.30, 0.48, 24, 1, true), silver, sx, 0.82, 0.15);
    lander.add(bell);
    lander.add(strut(darkStrut, [sx, 1.12, 0.15], [sx, 0.98, 0.15], 0.05));
  }
  // antena kecil + cakram emas
  lander.add(strut(silver, [1.05, 2.85, -0.7], [1.05, 3.35, -0.7], 0.03));
  const dish = mesh(new THREE.CylinderGeometry(0.30, 0.10, 0.14, 24), goldFoil, 1.05, 3.42, -0.7);
  dish.rotation.z = -0.5; lander.add(dish);
  // puing foil + panel lepas di regolith sekitar lander
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2, d = 1.6 + rnd() * 3.4;
    const p = mesh(new THREE.BoxGeometry(0.16 + rnd() * 0.4, 0.03, 0.12 + rnd() * 0.3),
      i % 3 ? goldFoil : silver, LANDER_POS[0] + Math.cos(a) * d, 0.05, LANDER_POS[2] + Math.sin(a) * d);
    p.rotation.set(rnd() * 0.6 - 0.3, rnd() * 3, rnd() * 0.6 - 0.3);
    statueGroup.add(p);
  }
  // gundukan regolith menimbun kaki lander (kontak tanah)
  for (const [fx, fz] of feet) {
    const mound = mesh(new THREE.SphereGeometry(0.55, 20, 14), craterMat,
      LANDER_POS[0] + fx * 0.92, -0.28, LANDER_POS[2] + fz * 0.92);
    mound.scale.y = 0.55; statueGroup.add(mound);
  }

  // ---- Lunar Library statis: tumpukan cakram nikel + epoksi amber ----
  const nickel = lam("nickel127", () => ({ color: "#c8ced8" }));
  const epoxy = lam("epoxy127", () => ({ color: "#d99a3a" }));
  const libGroup = new THREE.Group(); libGroup.position.set(...LIBRARY_POS); libGroup.rotation.set(0.5, 0.4, 0.15);
  platformGroup.add(libGroup);
  for (let i = 0; i < 7; i++) {
    const disc = mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.035, 40), i % 2 ? epoxy : nickel, 0, i * 0.045, 0);
    libGroup.add(disc);
  }
  const libRock = mesh(new THREE.DodecahedronGeometry(0.5, 0), rockMats[1], LIBRARY_POS[0] + 0.15, 0.18, LIBRARY_POS[2] - 0.25);
  libRock.scale.y = 0.7; platformGroup.add(libRock);

  // tardigrada kecil-kecil dekat library (ribuan yang disegel — simbol)
  for (let i = 0; i < 6; i++) {
    const small = tardigrade(0.20 + rnd() * 0.08, i % 2 ? "#e8c9a8" : "#dfb98f");
    small.g.position.set(LIBRARY_POS[0] - 0.9 + rnd() * 1.8, 0.02, LIBRARY_POS[2] + 0.7 + rnd() * 0.9);
    small.g.rotation.y = rnd() * Math.PI * 2;
    platformGroup.add(small.g);
  }

  // ---- hero tardigrada ----
  const hero = tardigrade(1.05);
  hero.g.position.set(...TARDI_POS);
  root.add(hero.g);
  // bayangan kontak hero (blob gelap di tanah)
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.95, 32),
    new THREE.MeshBasicMaterial({ color: "#3c3a36", transparent: true, opacity: 0.38, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.set(TARDI_POS[0], 0.03, TARDI_POS[2]); blob.scale.set(1, 1.5, 1);
  root.add(blob);

  // library disc di tangan Raka (newspaperGroup repurpose)
  const newspaperGroup = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const d = mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.025, 40), i % 2 ? epoxy : nickel, 0, 0, i * 0.028);
    d.rotation.x = Math.PI / 2; newspaperGroup.add(d);
  }
  const libFace = new THREE.Mesh(new THREE.CircleGeometry(0.18, 40), new THREE.MeshBasicMaterial({ color: "#dfe6ee" }));
  libFace.position.z = 0.13; newspaperGroup.add(libFace);
  const libBack = libFace.clone(); libBack.position.z = -0.02; libBack.rotation.y = Math.PI; newspaperGroup.add(libBack);
  root.add(newspaperGroup);

  const uenoBagGroup = new THREE.Group(); uenoBagGroup.visible = false; root.add(uenoBagGroup);
  // debu crash (smokeGroup repurpose)
  const smokeGroup = new THREE.Group(); smokeGroup.position.set(LANDER_POS[0], 0.4, LANDER_POS[2]);
  for (let i = 0; i < 9; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.35 + rnd() * 0.4, 18, 14),
      new THREE.MeshStandardMaterial({ color: "#b8b2a6", transparent: true, opacity: 0.12, roughness: 1 }));
    puff.position.set((rnd() - 0.5) * 3.4, rnd() * 0.9, (rnd() - 0.5) * 3.4);
    smokeGroup.add(puff);
  }
  root.add(smokeGroup);

  // papan nama kecil BERESHEET di puing (terbaca, bukan UI)
  const signTex = ctex("beresheetSign127", 512, 160, (g) => {
    g.fillStyle = "#f4f2ec"; g.fillRect(0, 0, 512, 160);
    g.fillStyle = "#1450a0"; g.font = "900 72px Arial"; g.textAlign = "center";
    g.fillText("BERESHEET", 256, 82);
    g.fillStyle = "#333"; g.font = "700 40px Arial"; g.fillText("2019", 256, 136);
  });
  const gateSign = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.42),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.5, side: THREE.DoubleSide }));
  gateSign.position.set(LANDER_POS[0] - 1.9, 0.55, LANDER_POS[2] + 2.2); gateSign.rotation.set(-0.18, 0.5, 0.08);
  gateSign.castShadow = true; root.add(gateSign);
  const timetableSign = gateSign.clone(); timetableSign.visible = false; root.add(timetableSign);

  return {
    plazaGroup, platformGroup, statueGroup,
    hachiGroup: hero.g, hachiBody: hero.body, hachiHead: hero.head,
    hachiLegs: hero.legs, hachiTail: hero.tail, hachiEyes: hero.eyes, hachiLids: hero.lids,
    newspaperGroup, uenoBagGroup, smokeGroup, gateSign, timetableSign,
  };
};
export const buildBush = buildShibuya;
export const buildPrison = buildShibuya;
export const buildShip = buildShibuya;
