// greenland-shark Video 152 — laut Arktik 3D penuh: keping es, gunung es,
// kapal riset merah (ref foto Science News), air teal terang, hiu Greenland
// ref foto nyata NOAA (badan gemuk abu-coklat berbintik, moncong tumpul bulat,
// mata kecil + copepod putih, 5 celah insang, sirip punggung kecil tanpa duri,
// sirip dada lebar membulat, ekor heteroserkal lobus atas lebih panjang).
// Cutaway lensa mata (inti terbentuk sebelum lahir, radiokarbon).
import * as THREE from "three";
const std=(c:string,o:Partial<THREE.MeshStandardMaterialParameters>={})=>new THREE.MeshStandardMaterial({color:c,roughness:0.55,metalness:0.05,...o});
function mesh(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0){const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;return q;}
const box=(w:number,h:number,d:number,m:THREE.Material,x=0,y=0,z=0)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(a:number,b:number,h:number,m:THREE.Material,x=0,y=0,z=0,s=20)=>mesh(new THREE.CylinderGeometry(a,b,h,s),m,x,y,z);
const sph=(r:number,m:THREE.Material,x=0,y=0,z=0)=>mesh(new THREE.SphereGeometry(r,28,20),m,x,y,z);
const cone=(r:number,h:number,m:THREE.Material,x=0,y=0,z=0,s=16)=>mesh(new THREE.ConeGeometry(r,h,s),m,x,y,z);
const tube=(p:[number,number,number][],r:number,m:THREE.Material)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>new THREE.Vector3(...q))),28,r,10,false),m);
const rng=(seed:number)=>{let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};};
const ell=(r:number,m:THREE.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number)=>{const q=sph(r,m,x,y,z);q.scale.set(sx,sy,sz);return q;};
export function textPlane(text:string,w:number,h:number,bg="#ffffff",fg="#12303e",sub="",accent="#0a6a9a"){
 const cv=document.createElement("canvas");cv.width=640;cv.height=Math.round(640*h/w);const g=cv.getContext("2d")!;
 g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);g.fillStyle=accent;g.fillRect(0,0,cv.width,cv.height*0.14);
 g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";const lines=text.split("\n");
 const fs=Math.min(cv.width/(Math.max(...lines.map(l=>l.length))*0.80),cv.height/(lines.length+(sub?1.4:0.6)));
 g.font=`900 ${fs}px Arial, sans-serif`;
 lines.forEach((l,i)=>g.fillText(l,cv.width/2,cv.height*(sub?0.42:0.55)+(i-(lines.length-1)/2)*fs*1.08));
 if(sub){g.font=`700 ${fs*0.42}px Arial, sans-serif`;g.fillStyle=accent;g.fillText(sub,cv.width/2,cv.height*0.82);}
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.castShadow=false;return m;}
function board(text:string,w:number,h:number,bg:string,fg:string,sub="",accent="#0a6a9a"){
 const grp=new THREE.Group();grp.add(box(w+0.12,h+0.12,0.08,std("#2e4a5a",{roughness:0.8}),0,0,-0.05));
 const p=textPlane(text,w,h,bg,fg,sub,accent);p.position.z=0.01;grp.add(p);
 for(const sx of[-1,1])grp.add(cyl(0.035,0.045,1.0,std("#2e4a5a"),sx*w*0.38,-h/2-0.45,-0.05,10));return grp;}
function iceberg(x:number,z:number,s:number,R:()=>number){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);
 const ice=std("#eaf6fc",{roughness:0.42}),ice2=std("#bfe2f2",{roughness:0.5});
 g.add(ell(1.1,ice,0,0.25,0,1.5,0.55,1.0));
 const peak=cone(0.85,2.1,ice,(R()-0.5)*0.5,1.15,0,7);peak.rotation.z=(R()-0.5)*0.3;g.add(peak);
 const peak2=cone(0.55,1.4,ice2,0.75,0.8,0.25,7);peak2.rotation.z=0.35;g.add(peak2);
 const peak3=cone(0.45,1.1,ice2,-0.8,0.65,-0.2,7);peak3.rotation.z=-0.4;g.add(peak3);
 g.add(ell(0.9,std("#7fc4de",{roughness:0.35,transparent:true,opacity:0.8}),0,-0.12,0,1.6,0.3,1.05));return g;}
function iceShard(x:number,z:number,s:number,R:()=>number){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);
 for(let i=0;i<7;i++){const h=0.35+R()*0.75;const sh=cone(0.09+R()*0.08,h,std(i%2?"#dff2fa":"#a8d8ee",{roughness:0.4}),(R()-0.5)*0.5,h/2,(R()-0.5)*0.5,6);
  sh.rotation.z=(R()-0.5)*0.55;sh.rotation.x=(R()-0.5)*0.4;g.add(sh);}return g;}
function shark(bodyC:string,bellyC:string,R:()=>number){
 const g=new THREE.Group();const body=std(bodyC,{roughness:0.5}),belly=std(bellyC,{roughness:0.55});
 g.add(ell(0.52,body,0.05,0,0,1.85,0.78,0.82));
 g.add(ell(0.46,belly,0.02,-0.20,0.04,1.7,0.55,0.70));
 g.add(ell(0.44,body,0.55,0.10,0,1.35,0.62,0.68));
 for(let i=0;i<70;i++){const fx=-0.85+R()*1.9;const fy=0.30-Math.abs(fx)*0.10+(R()-0.5)*0.28;
  g.add(ell(0.035+R()*0.05,std(i%3?"#9aa39b":"#c8c4b4",{roughness:0.7}),fx,fy,(R()-0.5)*0.72,1.5,0.35,1));}
 const dorsal=ell(0.30,body,0.28,0.48,0,1.15,0.85,0.22);dorsal.rotation.z=-0.35;g.add(dorsal);
 const dorsal2=ell(0.20,body,0.95,0.34,0,1.1,0.8,0.2);dorsal2.rotation.z=-0.4;g.add(dorsal2);
 const anal=ell(0.18,body,0.95,-0.34,0,1.1,0.75,0.2);anal.rotation.z=0.4;g.add(anal);
 const ped=ell(0.34,body,1.18,0.02,0,1.25,0.52,0.48);g.add(ped);
 const upper=ell(0.40,body,1.62,0.34,0,1.15,1.05,0.20);upper.rotation.z=0.72;g.add(upper);
 const lower=ell(0.30,body,1.55,-0.28,0,1.05,0.85,0.20);lower.rotation.z=-0.65;g.add(lower);
 g.add(ell(0.10,std("#c8c4b4",{roughness:0.6}),1.86,0.62,0,1.2,0.7,0.3));
 const head=new THREE.Group();head.position.set(-0.92,0.02,0);g.add(head);
 head.add(ell(0.44,body,0,0,0,1.12,0.82,0.95));
 head.add(ell(0.36,body,-0.30,-0.02,0,1.0,0.72,0.88));
 head.add(ell(0.32,belly,-0.22,-0.22,0.02,1.05,0.5,0.8));
 for(const sz of[-1,1]){
  head.add(ell(0.052,std("#14181a",{roughness:0.2}),-0.34,0.14,sz*0.30,0.9,1,0.65));
  head.add(sph(0.016,std("#ffffff"),-0.38,0.18,sz*0.33));
  head.add(tube([[-0.36,0.12,sz*0.34],[-0.42,-0.02,sz*0.40],[-0.40,-0.20,sz*0.42]],0.020,std("#f2ead8",{roughness:0.6})));
  head.add(ell(0.045,std("#f2ead8",{roughness:0.6}),-0.40,-0.24,sz*0.42,0.8,1.5,0.8));
  head.add(ell(0.035,std("#2e3436",{roughness:0.6}),-0.05,0.30,sz*0.30,1.3,0.5,0.6));
  head.add(ell(0.030,std("#2e3436",{roughness:0.6}),-0.52,-0.10,sz*0.16,1.2,0.5,0.7));
 }
 for(let k=0;k<5;k++)for(const sz of[-1,1]){
  const slit=tube([[0.30+k*0.09,0.26,sz*0.38],[0.34+k*0.09,0,sz*0.44],[0.30+k*0.09,-0.26,sz*0.38]],0.016,std("#2e3436",{roughness:0.65}));
  head.add(slit);}
 head.add(tube([[-0.60,-0.20,0.22],[-0.66,-0.27,0],[-0.60,-0.20,-0.22]],0.018,std("#3a2e2a",{roughness:0.45})));
 const legs:THREE.Group[]=[];
 const finPos:[number,number,number][]=[[-0.55,1,0.62],[-0.55,-1,0.62],[0.62,1,0.42],[0.62,-1,0.42]];
 finPos.forEach(([lx,sz,fs])=>{const fin=new THREE.Group();fin.position.set(lx,-0.22,sz*0.34);g.add(fin);legs.push(fin);
  const blade=ell(0.34,body,0.02,-0.16,sz*0.30,1.25*fs+0.35,0.28,1.35*fs);blade.rotation.x=sz*0.5;blade.rotation.z=0.25;fin.add(blade);
  fin.add(ell(0.16,belly,0.05,-0.22,sz*0.44,1.1,0.22,1.0));});
 return{g,head,legs};}
export type ForestSet={beetle:THREE.Group;head:THREE.Group;antennae:THREE.Group;legs:THREE.Group[];ant:THREE.Group;
 spray:THREE.Group;steam:THREE.Mesh[];droplets:THREE.Mesh[];reactor:THREE.Group;valve:THREE.Group;droplet:THREE.Mesh;
 sparks:THREE.Group;boards:Record<string,THREE.Group>;ferns:THREE.Group[];leaves:THREE.Mesh[];
 stars:THREE.Points;moon:THREE.Mesh;lampGlows:THREE.Mesh[];};
export type JungleSet=ForestSet;
export function buildJungle(root:THREE.Object3D):ForestSet{
 const R=rng(1522026);
 const cv=document.createElement("canvas");cv.width=64;cv.height=512;const gg=cv.getContext("2d")!;
 const grad=gg.createLinearGradient(0,0,0,512);grad.addColorStop(0,"#bfe6f7");grad.addColorStop(0.42,"#e8f6fc");grad.addColorStop(0.62,"#8fd0e4");grad.addColorStop(1,"#2e8aae");
 gg.fillStyle=grad;gg.fillRect(0,0,64,512);const bgTex=new THREE.CanvasTexture(cv);bgTex.colorSpace=THREE.SRGBColorSpace;
 const backdrop=new THREE.Mesh(new THREE.PlaneGeometry(70,34),new THREE.MeshBasicMaterial({map:bgTex,fog:false}));
 backdrop.position.set(0,7,-13);backdrop.castShadow=false;backdrop.receiveShadow=false;root.add(backdrop);
 for(let i=0;i<6;i++){const ray=mesh(new THREE.ConeGeometry(0.55+R()*0.5,11,12,1,true),
  new THREE.MeshBasicMaterial({color:"#fff6d8",transparent:true,opacity:0.10,depthWrite:false,side:THREE.DoubleSide}),-5+i*2+R(),5.4,-4.5-R()*2);
  ray.rotation.z=0.32;ray.castShadow=false;ray.receiveShadow=false;root.add(ray);}
 const iceGround=mesh(new THREE.CircleGeometry(30,48),std("#eef8fd",{roughness:0.5}),0,0,-2);
 iceGround.rotation.x=-Math.PI/2;iceGround.castShadow=false;root.add(iceGround);
 const snowPatch=mesh(new THREE.CircleGeometry(6.5,40),std("#ffffff",{roughness:0.65}),0,0.012,-1.2);
 snowPatch.rotation.x=-Math.PI/2;snowPatch.scale.set(1.4,0.55,1);snowPatch.castShadow=false;root.add(snowPatch);
 const waterM=std("#1e7fae",{roughness:0.16,metalness:0.08,transparent:true,opacity:0.95});
 const water=box(26,0.10,7.5,waterM,0,0.26,-5.2);water.castShadow=false;root.add(water);
 const water2=box(26,0.08,3.4,std("#35a8c8",{roughness:0.14,transparent:true,opacity:0.9}),0,0.30,-3.3);water2.castShadow=false;root.add(water2);
 const shallow=box(7.5,0.05,2.6,std("#5cc8dc",{roughness:0.14,transparent:true,opacity:0.55}),0,0.20,-0.55);shallow.castShadow=false;root.add(shallow);
 for(let i=0;i<46;i++){const x=-6+R()*12,z=-6.5+R()*5.4;
  const rip=mesh(new THREE.TorusGeometry(0.10+R()*0.22,0.012,6,24),std("#eafcff",{roughness:0.2,transparent:true,opacity:0.8}),x,0.36,z);
  rip.rotation.x=Math.PI/2;rip.scale.set(1.6,1,1);rip.castShadow=false;root.add(rip);}
 for(let i=0;i<40;i++){const x=-6.5+R()*13,z=-6.4+R()*5.6;if(Math.abs(x)<1.7&&z>-2.6)continue;
  const floe=cyl(0.22+R()*0.42,0.30+R()*0.46,0.10+R()*0.08,std(i%2?"#ffffff":"#dff2fa",{roughness:0.5}),x,0.34,z,7);
  floe.rotation.y=R()*3;floe.scale.set(1.35,1,1);root.add(floe);}
 for(let i=0;i<120;i++){const x=-6.5+R()*13,z=-2.8+R()*6;if(Math.abs(x)<1.3&&z>-1.6&&z<1.5)continue;
  const s=0.05+R()*0.13;root.add(ell(s,std(i%3?"#ffffff":"#cfeaf6",{roughness:0.7}),x,s*0.5,z,1.4,0.6,1.1));}
 const bergPos:[number,number,number][]=[[-3.9,-4.6,1.15],[4.0,-4.7,1.25],[-2.2,-6.0,1.5],[2.4,-6.2,1.55],[-5.6,-3.2,1.0],[5.7,-3.3,1.05],[0.2,-7.4,1.8],[-4.8,-6.6,1.6],[4.9,-6.7,1.65]];
 bergPos.forEach(([x,z,s])=>root.add(iceberg(x,z,s,R)));
 const ferns:THREE.Group[]=[];
 const shardPos:[number,number,number][]=[[-2.3,-1.7,1.1],[2.45,-1.8,1.0],[-3.5,-0.7,0.9],[3.6,-0.8,0.95],[-1.9,0.85,0.75],[2.0,0.8,0.8],[-4.6,-2.5,1.25],[4.7,-2.6,1.3]];
 shardPos.forEach(([x,z,s])=>{const f=iceShard(x,z,s,R);ferns.push(f);root.add(f);});
 const ship=new THREE.Group();ship.position.set(-3.35,0.30,-4.9);ship.rotation.y=0.42;ship.scale.setScalar(0.78);root.add(ship);
 ship.add(box(3.1,0.62,1.05,std("#c42a22",{roughness:0.55}),0,0.31,0));
 ship.add(box(3.2,0.16,1.12,std("#8a1a14",{roughness:0.6}),0,0.06,0));
 const bow=cone(0.52,1.1,std("#c42a22",{roughness:0.55}),1.95,0.31,0,4);bow.rotation.z=-Math.PI/2;bow.rotation.y=Math.PI/4;ship.add(bow);
 ship.add(box(1.7,0.85,0.92,std("#f4f6f8",{roughness:0.5}),-0.35,1.05,0));
 ship.add(box(1.3,0.62,0.84,std("#ffffff",{roughness:0.5}),-0.45,1.78,0));
 for(let i=0;i<5;i++)ship.add(box(0.17,0.20,0.04,std("#1e3a4a",{roughness:0.3}),-0.95+i*0.27,1.86,0.44));
 for(let i=0;i<6;i++)ship.add(box(0.15,0.17,0.04,std("#1e3a4a",{roughness:0.3}),-1.05+i*0.28,1.12,0.48));
 ship.add(cyl(0.05,0.06,1.5,std("#3a3f44"),-0.45,2.8,0,10));
 ship.add(box(0.75,0.06,0.06,std("#3a3f44"),-0.45,3.35,0));
 ship.add(cyl(0.16,0.20,0.75,std("#2e3438"),-1.25,1.85,0,12));
 ship.add(box(0.5,0.34,0.5,std("#e86a1e",{roughness:0.55}),0.85,0.80,0.2));
 ship.add(cyl(0.035,0.035,1.15,std("#3a3f44"),1.35,1.15,-0.3,8));
 const flag=box(0.42,0.26,0.02,std("#1e9a5a",{roughness:0.6}),-0.22,3.42,0);ship.add(flag);
 const hero=shark("#46545c","#93a5a8",R);
 const beetle=hero.g;beetle.position.set(0,0.72,0.45);beetle.scale.setScalar(0.62);beetle.rotation.z=0.04;root.add(beetle);
 const head=hero.head;const legs=hero.legs;
 const sparks=new THREE.Group();sparks.position.set(-1.28,0.18,0.42);beetle.add(sparks);
 sparks.add(ell(0.07,std("#ffe14d",{roughness:0.3,emissive:"#a86a08",emissiveIntensity:0.8}),0,0,0,1,1,1));
 for(let i=0;i<22;i++){const a=R()*6.28,rr=0.10+R()*0.17;
  const dot=sph(0.018,std(i%2?"#ffe14d":"#7fd4ff",{roughness:0.2,emissive:i%2?"#a86a08":"#0e4a66",emissiveIntensity:0.9}),Math.cos(a)*rr,Math.sin(a)*rr,(R()-0.5)*0.2);
  dot.castShadow=false;sparks.add(dot);}
 const antennae=new THREE.Group();antennae.position.set(0,0,0.1);beetle.add(antennae);
 for(let i=0;i<4;i++){const ring=mesh(new THREE.TorusGeometry(0.62,0.014,8,40),
  std("#e8dcc0",{roughness:0.8}),-0.75+i*0.55,0,0);
  ring.rotation.y=Math.PI/2;ring.scale.set(1,1.15,1);antennae.add(ring);
  for(let k=0;k<6;k++){const a=k/6*6.28;antennae.add(tube([[-0.75+i*0.55,Math.sin(a)*0.71,Math.cos(a)*0.62],[-0.20+i*0.55,Math.sin(a+0.5)*0.71,Math.cos(a+0.5)*0.62]],0.008,std("#e8dcc0",{roughness:0.8})));}}
 const second=shark("#3e4c52","#84969a",R);
 const ant=second.g;ant.position.set(1.15,0.48,-1.05);ant.scale.setScalar(0.40);ant.rotation.y=0.22;root.add(ant);
 const spray=new THREE.Group();spray.position.set(-1.05,0.85,0.95);root.add(spray);
 for(let i=0;i<22;i++){const c=sph(0.020+R()*0.018,std(i%3?"#dff6ff":"#ffe14d",{roughness:0.3,emissive:"#2a5a6e",emissiveIntensity:0.4}),(R()-0.5)*1.1,(R()-0.5)*0.8,(R()-0.5)*0.4);
  c.castShadow=false;spray.add(c);}
 const steam:THREE.Mesh[]=[];const bubM=new THREE.MeshStandardMaterial({color:"#eafcff",transparent:true,opacity:0.65,roughness:0.1});
 for(let i=0;i<24;i++){const s=sph(0.020+R()*0.034,bubM,-1.8+R()*3.6,0.35+R()*0.8,-1.7+R()*1.1);s.castShadow=false;steam.push(s);root.add(s);}
 const droplets:THREE.Mesh[]=[];const dropM=new THREE.MeshStandardMaterial({color:"#ffffff",transparent:true,opacity:0.95,roughness:0.4});
 for(let i=0;i<26;i++){const d=sph(0.013+R()*0.016,dropM,(R()-0.5)*3.4,0.7+R()*2.2,-0.9+(R()-0.5)*1.4);d.castShadow=false;droplets.push(d);root.add(d);}
 const reactor=new THREE.Group();reactor.position.set(-0.62,2.55,-2.05);reactor.scale.setScalar(0.001);root.add(reactor);
 reactor.add(box(2.7,1.65,0.16,std("#123a4e",{roughness:0.6}),0,0,-0.30));
 reactor.add(box(2.5,1.45,0.10,std("#cfeef8",{roughness:0.5}),0,0,-0.20));
 reactor.add(ell(0.52,std("#46545c",{roughness:0.5}),-0.55,0.02,0,1.05,1,0.72));
 reactor.add(ell(0.30,std("#f4f8fa",{roughness:0.35}),-0.72,0.05,0.22,1,1,0.55));
 reactor.add(ell(0.24,std("#bfe8f8",{roughness:0.2,transparent:true,opacity:0.85,emissive:"#2a6a8a",emissiveIntensity:0.35}),-0.72,0.05,0.30,1,1,0.5));
 reactor.add(ell(0.15,std("#7fd4ff",{roughness:0.2,emissive:"#0e6a9a",emissiveIntensity:0.8}),-0.72,0.05,0.38,1,1,0.5));
 reactor.add(ell(0.085,std("#ffe14d",{roughness:0.2,emissive:"#a86a08",emissiveIntensity:1.1}),-0.72,0.05,0.44,1,1,0.6));
 reactor.add(tube([[-0.78,0.16,0.40],[-0.86,0.0,0.46],[-0.84,-0.20,0.46]],0.022,std("#f2ead8",{roughness:0.6})));
 for(let i=0;i<5;i++)reactor.add(ell(0.16-i*0.022,std(i%2?"#7fd4ff":"#ffe14d",{roughness:0.3,emissive:"#0e4a66",emissiveIntensity:0.5}),0.55,0.10,0.02+i*0.03,1,1,0.45));
 reactor.add(tube([[0.05,-0.48,0.05],[0.55,-0.48,0.05],[1.05,-0.48,0.05]],0.028,std("#123a4e",{roughness:0.5})));
 for(let i=0;i<5;i++)reactor.add(sph(0.045,std(i===0?"#ffe14d":"#35a8c8",{roughness:0.3,emissive:"#0e4a66",emissiveIntensity:0.5}),0.08+i*0.24,-0.48,0.08));
 const lbl=textPlane("EYE LENS",1.15,0.34,"#ffffff","#123a4e","","#0a6a9a");lbl.position.set(0,0.62,0.02);reactor.add(lbl);
 const lbl2=textPlane("1624",0.55,0.26,"#ffe14d","#123a4e","","#c42a22");lbl2.position.set(0.10,-0.72,0.02);reactor.add(lbl2);
 const valve=new THREE.Group();valve.position.set(0.46,1.04,0.55);root.add(valve);
 const goldM=std("#f2c81e",{roughness:0.28,metalness:0.55,emissive:"#6a4a08",emissiveIntensity:0.4});
 const medRing=mesh(new THREE.TorusGeometry(0.30,0.055,12,40),goldM,0,0,0);valve.add(medRing);
 valve.add(ell(0.22,std("#bfe8f8",{roughness:0.2,transparent:true,opacity:0.9,emissive:"#2a6a8a",emissiveIntensity:0.4}),0,0,0.02,1,1,0.55));
 valve.add(ell(0.10,std("#ffe14d",{roughness:0.2,emissive:"#a86a08",emissiveIntensity:1.0}),0,0,0.10,1,1,0.6));
 for(let i=0;i<8;i++){const a=i/8*6.28;valve.add(sph(0.035,goldM,Math.cos(a)*0.40,Math.sin(a)*0.40,0));}
 const droplet=sph(0.075,std("#ffe14d",{roughness:0.25,emissive:"#a86a08",emissiveIntensity:0.9}),0,0,0);
 droplet.position.set(-0.55,1.45,-0.9);droplet.castShadow=false;root.add(droplet);
 const boards:Record<string,THREE.Group>={};
 const mkBoard=(key:string,text:string,sub:string,x:number,y:number,accent="#0a6a9a")=>{
  const b=board(text,1.16,0.60,"#ffffff","#12303e",sub,accent);b.position.set(x*0.52,y+0.22,-2.15);boards[key]=b;root.add(b);};
 mkBoard("born","BORN AROUND\n1624?","ALMOST 400 YEARS",-1.25,2.35,"#c42a22");
 mkBoard("proof","FOUR\nCENTURIES?","SHOW ME PROOF",1.25,2.35,"#7a4a8a");
 mkBoard("lens","EYE LENS\n392 YEARS","ESTIMATED AGE",1.25,2.35,"#0a6a9a");
 mkBoard("arctic","GREENLAND\nSHARK","FREEZING ARCTIC",0,2.75,"#1e7fae");
 mkBoard("growth","1 CM /\nYEAR","GROWS SO SLOWLY",-1.2,2.35,"#1e9a5a");
 mkBoard("mature","MATURE AT\n~156","FEMALES, ESTIMATED",1.25,2.35,"#c45a1e");
 mkBoard("norings","NO BONY\nRINGS","SOFT SKELETON",-1.2,2.35,"#5a6e7a");
 mkBoard("radio","RADIO-\nCARBON","LENS PROTEINS",1.25,2.35,"#0a6a9a");
 mkBoard("birthcert","BIRTH\nCERTIFICATE","INSIDE ITS EYE",-1.2,2.35,"#c42a8a");
 mkBoard("est392","ESTIMATED\n392 YEARS","LARGEST FEMALE",0,2.75,"#c42a22");
 mkBoard("plusminus","± 120\nYEARS","HONEST ESTIMATE",1.25,2.35,"#7a4a8a");
 mkBoard("range","272 ...\nOR 512?","THE FULL RANGE",-1.2,2.35,"#c45a1e");
 mkBoard("record","LONGEST-\nLIVED","VERTEBRATE KNOWN",0,2.75,"#1e9a5a");
 mkBoard("bycatch","DIED AS\nBYCATCH","ACCIDENTAL CATCH",-1.2,2.35,"#8a2a2a");
 mkBoard("protect","PROTECT\nSLOW LIVES","BORN AROUND 1624",0,2.95,"#1e9a5a");
 const stars=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial());stars.visible=false;root.add(stars);
 const moon=sph(0.1,std("#ffffff"),0,-10,0);moon.visible=false;root.add(moon);
 const leaves:THREE.Mesh[]=[];
 for(let i=0;i<30;i++){const flake=ell(0.020+R()*0.018,std("#ffffff",{roughness:0.8}),-4.5+R()*9,R()*4.2,-3.5+R()*4.5,1.4,0.35,1.4);
  flake.castShadow=false;leaves.push(flake);root.add(flake);}
 return{beetle,head,antennae,legs,ant,spray,steam,droplets,reactor,valve,droplet,sparks,boards,ferns,leaves,stars,moon,lampGlows:[]};
}
