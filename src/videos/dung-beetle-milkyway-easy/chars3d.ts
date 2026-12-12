// Karakter 3D gaya baru claude-3d-animated-shorts: kepala putih round deadpan,
// badan pear, lengan/kaki noodle tabung melengkung, mitten putih berjempol,
// outline tinta cokelat gelap (shell tipis), topi boonie/cap. Rig prosedural:
// grup head/armL/armR/legL/legR dianimasikan world.ts (pose point/wave/shock/idle,
// mulut bicara, napas, kedip via skala mata).
import * as THREE from "three";
const std=(c:string,o:Partial<THREE.MeshStandardMaterialParameters>={})=>new THREE.MeshStandardMaterial({color:c,roughness:0.82,metalness:0.0,...o});
function mesh(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0){const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;return q;}
const ell=(r:number,m:THREE.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number)=>{const q=mesh(new THREE.SphereGeometry(r,32,24),m,x,y,z);q.scale.set(sx,sy,sz);return q;};
const tube=(p:[number,number,number][],r:number,m:THREE.Material)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>new THREE.Vector3(...q))),24,r,10,false),m);
const INK="#2a1612";
export type Person={group:THREE.Group;head:THREE.Group;armL:THREE.Group;armR:THREE.Group;mouth:THREE.Mesh;eyes:THREE.Mesh[];bang:THREE.Group};
export type Outfit3D={shirt:string;shirt2:string;pants:string;hat:"boonie"|"cap"|"beret";hatCol:string;scarf:string;vest?:boolean};
function inkShell(src:THREE.Mesh,scale=1.045){
  const m=new THREE.Mesh(src.geometry,new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide}));
  m.position.copy(src.position);m.rotation.copy(src.rotation);
  m.scale.set(src.scale.x*scale,src.scale.y*scale,src.scale.z*scale);return m;}
export function makePerson(o:Outfit3D):Person{
  const g=new THREE.Group();
  const white=std("#ffffff",{roughness:0.9});
  // badan pear: lebar di bawah
  const body=ell(0.46,std(o.shirt),0,1.02,0,0.92,1.18,0.78);g.add(inkShell(body,1.05),body);
  const belly=ell(0.40,std(o.shirt),0,0.78,0.02,1.02,0.92,0.84);g.add(belly);
  if(o.vest){const v=ell(0.47,std(o.shirt2),0,1.08,0.015,0.94,1.05,0.80);v.scale.z=0.80;g.add(v);
    const inner=ell(0.30,std(o.shirt),0,1.12,0.30,0.72,1.15,0.45);g.add(inner);}
  else { // garis pola baju
    for(let i=0;i<3;i++){const stripe=mesh(new THREE.TorusGeometry(0.44-i*0.035,0.028,8,36),std(o.shirt2),0,0.82+i*0.30,0);
      stripe.rotation.x=Math.PI/2;stripe.scale.set(0.95,0.82,1);g.add(stripe);}}
  // kancing + kerah + syal menempel permukaan
  for(let i=0;i<3;i++)g.add(ell(0.035,std("#f2d84a",{roughness:0.5}),0,1.28-i*0.24,0.375-i*0.02,1,1,0.5));
  const collar=mesh(new THREE.TorusGeometry(0.24,0.07,10,28),std(o.scarf),0,1.52,0);collar.rotation.x=Math.PI/2.15;g.add(collar);
  g.add(ell(0.09,std(o.scarf),0.10,1.34,0.36,0.8,1.5,0.45));
  // kantong
  g.add(ell(0.13,std(o.shirt2),-0.24,0.86,0.34,1,0.85,0.4));
  // kaki noodle + sepatu kecil gelap
  for(const sx of[-1,1]){
    g.add(tube([[sx*0.20,0.62,0],[sx*0.26,0.34,0.03],[sx*0.24,0.10,0.02]],0.085,std("#2b2230")));
    const shoe=ell(0.13,std("#1c1410",{roughness:0.6}),sx*0.24,0.07,0.10,1,0.55,1.55);g.add(shoe);}
  // lengan noodle dalam grup pivot bahu + mitten putih berjempol
  const mkArm=(sx:number)=>{
    const arm=new THREE.Group();arm.position.set(sx*0.40,1.38,0);
    arm.add(tube([[0,0,0],[sx*0.20,-0.34,0.05],[sx*0.26,-0.66,0.10]],0.075,std("#3a2418")));
    const cuff=ell(0.10,std(o.shirt2),sx*0.05,-0.10,0.01,1.15,1.3,1.15);arm.add(cuff);
    const mitten=ell(0.13,white,sx*0.28,-0.76,0.12,0.95,1.15,0.55);arm.add(inkShell(mitten,1.10),mitten);
    const thumb=ell(0.06,white,sx*0.17,-0.68,0.16,0.8,1.25,0.55);thumb.rotation.z=sx*0.6;arm.add(thumb);
    g.add(arm);return arm;};
  const armL=mkArm(-1),armR=mkArm(1);
  // kepala putih round agak lebar, ukuran sama semua karakter
  const head=new THREE.Group();head.position.set(0,1.92,0);g.add(head);
  const skull=ell(0.42,white,0,0,0,1.08,0.98,0.95);head.add(inkShell(skull,1.045),skull);
  // cel shadow lembut sisi kepala
  head.add(ell(0.40,std("#e8e4da",{roughness:0.95}),0.14,-0.06,-0.10,1.02,0.92,0.90));
  head.children[head.children.length-1].position.z=-0.06;
  // wajah deadpan: mata oval kecil rapat tinggi + kelopak datar berat + frown kecil
  const eyes:THREE.Mesh[]=[];
  for(const sx of[-1,1]){
    const eye=ell(0.045,std("#14100e",{roughness:0.4}),sx*0.13,0.10,0.395,0.85,1.35,0.4);head.add(eye);eyes.push(eye);
    const lid=ell(0.075,white,sx*0.13,0.175,0.385,1.25,0.55,0.4);head.add(lid);
    const brow=mesh(new THREE.BoxGeometry(0.15,0.028,0.02),std(INK),sx*0.13,0.225,0.40);brow.rotation.z=sx*-0.08;head.add(brow);}
  const mouth=ell(0.042,std("#14100e",{roughness:0.4}),0,-0.14,0.40,1.5,0.42,0.35);head.add(mouth);
  const frown=mesh(new THREE.TorusGeometry(0.075,0.016,8,20,Math.PI),std(INK),0,-0.155,0.405);
  frown.rotation.z=0;frown.rotation.x=0;head.add(frown);
  // topi
  if(o.hat==="boonie"){
    const brim=mesh(new THREE.CylinderGeometry(0.58,0.62,0.045,32),std(o.hatCol),0,0.30,0);head.add(brim);
    head.add(ell(0.36,std(o.hatCol),0,0.38,0,1.05,0.72,1.0));
    const band=mesh(new THREE.CylinderGeometry(0.385,0.40,0.10,32),std(o.scarf),0,0.32,0);head.add(band);
  }else if(o.hat==="cap"){
    head.add(ell(0.44,std(o.hatCol),0,0.20,-0.02,1.08,0.72,1.0));
    const peak=ell(0.30,std(o.hatCol),0,0.24,0.52,1.15,0.22,1.0);head.add(peak);
    head.add(ell(0.07,std(o.scarf),0,0.50,-0.02,1,0.7,1));
  }else{
    const beret=ell(0.46,std(o.hatCol),0.06,0.34,0,1.15,0.42,1.05);beret.rotation.z=-0.12;head.add(beret);
    head.add(ell(0.05,std(o.hatCol),0.06,0.52,0,1,1.2,1));}
  // bubble "!" reaksi
  const bang=new THREE.Group();bang.position.set(0.62,0.55,0.25);bang.visible=false;head.add(bang);
  const bcv=document.createElement("canvas");bcv.width=128;bcv.height=128;const bg2=bcv.getContext("2d")!;
  bg2.font="900 96px Arial";bg2.textAlign="center";bg2.textBaseline="middle";
  bg2.lineWidth=16;bg2.strokeStyle="#000000";bg2.strokeText("!",64,66);bg2.fillStyle="#ffe14d";bg2.fillText("!",64,66);
  const btex=new THREE.CanvasTexture(bcv);btex.colorSpace=THREE.SRGBColorSpace;
  const bmesh=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.42),new THREE.MeshBasicMaterial({map:btex,transparent:true}));
  bang.add(bmesh);
  return {group:g,head,armL,armR,mouth,eyes,bang};
}
export const OUTFITS:Record<string,Outfit3D>={
  raka:{shirt:"#1fa88a",shirt2:"#14665a",pants:"#33424e",hat:"boonie",hatCol:"#c8a878",scarf:"#e86a1e"}, // Maya pahlawan peneliti
  tommy:{shirt:"#e86a1e",shirt2:"#b84a12",pants:"#7a5a34",hat:"cap",hatCol:"#e8d8a8",scarf:"#35a8ff"}, // Ben peragu
  phillips:{shirt:"#a85a34",shirt2:"#7a3e22",pants:"#5a4232",hat:"beret",hatCol:"#5a2a3a",scarf:"#c8323a",vest:true},
  nav:{shirt:"#2a6e8a",shirt2:"#1c4e66",pants:"#4a4232",hat:"cap",hatCol:"#c85a34",scarf:"#e8a81e",vest:true},
  crew0:{shirt:"#5a6e3a",shirt2:"#42522a",pants:"#4a4232",hat:"cap",hatCol:"#f4f1e8",scarf:"#c02020"},
  crew1:{shirt:"#f4f1e8",shirt2:"#5a6e3a",pants:"#2e3440",hat:"boonie",hatCol:"#8a9a5a",scarf:"#ffffff"},
  crew2:{shirt:"#5a2a3a",shirt2:"#3e1c28",pants:"#3a2c3c",hat:"beret",hatCol:"#2a2a32",scarf:"#f2d060"},
  crew3:{shirt:"#2a4a3a",shirt2:"#1c362a",pants:"#22304f",hat:"cap",hatCol:"#f4f1e8",scarf:"#2a8a5a"},
  crew4:{shirt:"#6a4a2c",shirt2:"#4e341e",pants:"#3a2c1c",hat:"boonie",hatCol:"#a8845e",scarf:"#7a2a8a"},
};
