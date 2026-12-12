// bombardier-beetle — hutan lantai 3D + Brachinus crepitans ref beetle-0/1:
// oranye-merah, elitra biru-hitam beralur, antena bersegmen, 6 kaki beruas.
// Cutaway reaktor: gland berpasangan, reservoir 25%+10%, valve, ruang enzim.
// Spray = mist/uap berdenyut ke semut, BUKAN api.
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
export function textPlane(text:string,w:number,h:number,bg="#ffffff",fg="#1a2a12",sub="",accent="#c45a1e"){
 const cv=document.createElement("canvas");cv.width=640;cv.height=Math.round(640*h/w);const g=cv.getContext("2d")!;
 g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);g.fillStyle=accent;g.fillRect(0,0,cv.width,cv.height*0.14);
 g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";const lines=text.split("\n");
 const fs=Math.min(cv.width/(Math.max(...lines.map(l=>l.length))*0.60),cv.height/(lines.length+(sub?1.4:0.6)));
 g.font=`900 ${fs}px Arial, sans-serif`;
 lines.forEach((l,i)=>g.fillText(l,cv.width/2,cv.height*(sub?0.42:0.55)+(i-(lines.length-1)/2)*fs*1.08));
 if(sub){g.font=`700 ${fs*0.42}px Arial, sans-serif`;g.fillStyle=accent;g.fillText(sub,cv.width/2,cv.height*0.82);}
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.castShadow=false;return m;}
function board(text:string,w:number,h:number,bg:string,fg:string,sub="",accent="#c45a1e"){
 const grp=new THREE.Group();grp.add(box(w+0.12,h+0.12,0.08,std("#4a3a26",{roughness:0.8}),0,0,-0.05));
 const p=textPlane(text,w,h,bg,fg,sub,accent);p.position.z=0.01;grp.add(p);
 for(const sx of[-1,1])grp.add(cyl(0.035,0.045,1.0,std("#4a3a26"),sx*w*0.38,-h/2-0.45,-0.05,10));return grp;}
function tree(x:number,z:number,s:number,R:()=>number){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);
 const bark=std("#6a4a30",{roughness:0.95});g.add(cyl(0.16,0.26,2.6,bark,0,1.3,0,14));
 for(let i=0;i<5;i++){const a=R()*6.28;g.add(tube([[0,1.8+R()*0.5,0],[Math.cos(a)*0.7,2.4+R()*0.4,Math.sin(a)*0.7],[Math.cos(a)*1.15,2.8+R()*0.4,Math.sin(a)*1.15]],0.055,bark));}
 const gr=["#3e7a34","#4c8a3c","#5a9a44","#35702e"];
 for(let i=0;i<9;i++){const a=R()*6.28,rr=R()*1.05;g.add(ell(0.62+R()*0.4,std(gr[i%4],{roughness:0.9}),Math.cos(a)*rr,2.9+R()*0.8,Math.sin(a)*rr,1.15,0.82,1.15));}return g;}
function fern(x:number,z:number,s:number,R:()=>number){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);
 for(let i=0;i<9;i++){const a=i/9*6.28+R()*0.4;
  g.add(tube([[0,0.02,0],[Math.cos(a)*0.34,0.42+R()*0.2,Math.sin(a)*0.34],[Math.cos(a)*0.72,0.30+R()*0.18,Math.sin(a)*0.72]],0.035,std(i%2?"#3a8a44":"#4ca653",{roughness:0.75})));
  for(let k=1;k<=4;k++){const leaf=ell(0.09,std("#57b25e",{roughness:0.75}),Math.cos(a)*0.17*k,0.16+k*0.085,Math.sin(a)*0.17*k,1.7,0.32,0.7);leaf.rotation.y=-a;g.add(leaf);}}return g;}
function mushroom(x:number,z:number,s:number,cap:string){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);
 g.add(cyl(0.07,0.10,0.34,std("#f2e4cc",{roughness:0.8}),0,0.17,0,14));
 g.add(ell(0.24,std(cap,{roughness:0.55}),0,0.38,0,1.15,0.62,1.15));
 for(let i=0;i<6;i++){const a=i*1.05;g.add(ell(0.035,std("#ffffff"),Math.cos(a)*0.15,0.47,Math.sin(a)*0.15,1,0.4,1));}return g;}
export type ForestSet={beetle:THREE.Group;head:THREE.Group;antennae:THREE.Group;legs:THREE.Group[];ant:THREE.Group;
 spray:THREE.Group;steam:THREE.Mesh[];droplets:THREE.Mesh[];reactor:THREE.Group;valve:THREE.Group;droplet:THREE.Mesh;
 sparks:THREE.Group;boards:Record<string,THREE.Group>;ferns:THREE.Group[];leaves:THREE.Mesh[];
 stars:THREE.Points;moon:THREE.Mesh;lampGlows:THREE.Mesh[];};
export type JungleSet=ForestSet;
export function buildJungle(root:THREE.Object3D):ForestSet{
 const R=rng(1412026);
 const cv=document.createElement("canvas");cv.width=64;cv.height=512;const gg=cv.getContext("2d")!;
 const grad=gg.createLinearGradient(0,0,0,512);grad.addColorStop(0,"#bfe8f2");grad.addColorStop(0.45,"#8fd0a8");grad.addColorStop(1,"#4c8a5a");
 gg.fillStyle=grad;gg.fillRect(0,0,64,512);const bgTex=new THREE.CanvasTexture(cv);bgTex.colorSpace=THREE.SRGBColorSpace;
 const backdrop=new THREE.Mesh(new THREE.PlaneGeometry(70,34),new THREE.MeshBasicMaterial({map:bgTex,fog:false}));
 backdrop.position.set(0,7,-13);backdrop.castShadow=false;backdrop.receiveShadow=false;root.add(backdrop);
 for(let i=0;i<6;i++){const ray=mesh(new THREE.ConeGeometry(0.55+R()*0.5,11,12,1,true),
  new THREE.MeshBasicMaterial({color:"#fff2c8",transparent:true,opacity:0.10,depthWrite:false,side:THREE.DoubleSide}),-5+i*2+R(),5.4,-4.5-R()*2);
  ray.rotation.z=0.32;ray.castShadow=false;ray.receiveShadow=false;root.add(ray);}
 const ground=mesh(new THREE.CircleGeometry(30,48),std("#6a9a4e",{roughness:0.95}),0,0,-6);
 ground.rotation.x=-Math.PI/2;ground.castShadow=false;root.add(ground);
 const litter=mesh(new THREE.CircleGeometry(5.2,40),std("#9a7a4a",{roughness:0.95}),0,0.012,-0.6);
 litter.rotation.x=-Math.PI/2;litter.castShadow=false;root.add(litter);
 const leafCols=["#8a6a34","#a87a3a","#6a8a3e","#c49a4a","#7a4a2c"];
 for(let i=0;i<170;i++){const leaf=ell(0.07+R()*0.08,std(leafCols[i%5],{roughness:0.9}),-6+R()*12,0.03,-5+R()*8,1.8,0.16,0.9);
  leaf.rotation.y=R()*3.14;leaf.castShadow=false;root.add(leaf);}
 for(let i=0;i<60;i++){const x=-6+R()*12,z=-5+R()*8;if(Math.abs(x)<1.5&&z>-1.8&&z<1.6)continue;
  const moss=ell(0.14+R()*0.22,std(i%2?"#4c8a44":"#5a9a4e",{roughness:0.95}),x,0.05,z,1.3,0.4,1.1);moss.castShadow=false;root.add(moss);}
 const rockMats=["#8a8578","#6f7a6e","#9a9284"].map(c=>std(c,{roughness:0.95}));
 for(let i=0;i<44;i++){const x=-7+R()*14,z=-5.5+R()*8;if(Math.abs(x)<1.7&&z>-1.9&&z<1.8)continue;
  root.add(ell(0.12+R()*0.32,rockMats[i%3],x,0.07,z,1.35,0.6,1));}
 for(let i=0;i<220;i++){const x=-6.5+R()*13,z=-5+R()*8.5;if(Math.abs(x)<1.3&&z>-1.6&&z<1.5)continue;
  const h=0.22+R()*0.34;const blade=cone(0.028,h,std(i%3?"#4c9a44":"#67b854",{roughness:0.8}),x,h/2,z,6);
  blade.rotation.z=(R()-0.5)*0.35;blade.castShadow=false;root.add(blade);}
 const treePos:[number,number,number][]=[[-3.6,-3.4,1.25],[3.7,-3.5,1.3],[-2.2,-4.8,1.55],[2.3,-5.0,1.6],[-5.2,-2.2,1.1],[5.3,-2.3,1.15],[0,-6.2,1.85],[-4.4,-5.4,1.7],[4.5,-5.5,1.75],[-6.4,-4.2,1.5],[6.5,-4.3,1.55]];
 treePos.forEach(([x,z,s])=>root.add(tree(x,z,s,R)));
 for(let i=0;i<16;i++){const x=-6+R()*12,z=-4.6+R()*3.6;if(Math.abs(x)<2.0)continue;
  root.add(ell(0.42+R()*0.34,std(["#3e7a34","#4c8a3c","#35702e"][i%3],{roughness:0.9}),x,0.34,z,1.25,0.75,1.1));}
 const ferns:THREE.Group[]=[];
 const fernPos:[number,number,number][]=[[-2.3,-1.5,1.15],[2.45,-1.6,1.05],[-3.5,-0.5,0.95],[3.6,-0.6,1.0],[-1.85,0.85,0.8],[1.95,0.8,0.85],[-4.6,-2.4,1.3],[4.7,-2.5,1.35]];
 fernPos.forEach(([x,z,s])=>{const f=fern(x,z,s,R);ferns.push(f);root.add(f);});
 const log=cyl(0.30,0.34,3.4,std("#6a4a30",{roughness:0.95}),-2.9,0.30,-2.5,18);
 log.rotation.z=Math.PI/2;log.rotation.y=0.35;root.add(log);
 root.add(mushroom(-2.6,-1.7,0.9,"#c43a2a"));root.add(mushroom(-2.3,-1.9,0.65,"#e86a2a"));
 root.add(mushroom(2.8,-1.8,0.85,"#c43a2a"));root.add(mushroom(3.1,-2.0,0.6,"#e8a83a"));
 for(let i=0;i<36;i++){const x=-5.5+R()*11,z=-4+R()*6;if(Math.abs(x)<1.5&&z>-1.7&&z<1.5)continue;
  const stem=cyl(0.014,0.018,0.26,std("#3a7a34"),x,0.13,z,6);stem.castShadow=false;root.add(stem);
  const col=["#f2d84a","#f28ab8","#ffffff","#e87a4a"][i%4];
  for(let k=0;k<5;k++){const a=k*1.257;const petal=ell(0.045,std(col,{roughness:0.6}),x+Math.cos(a)*0.055,0.28,z+Math.sin(a)*0.055,1,0.4,1);petal.castShadow=false;root.add(petal);}
  root.add(sph(0.032,std("#e8a81e"),x,0.30,z));}
 const leaves:THREE.Mesh[]=[];
 for(let i=0;i<34;i++){const leaf=ell(0.07+R()*0.05,std(leafCols[i%5],{roughness:0.8}),-4.5+R()*9,R()*4.2,-3.5+R()*4.5,1.8,0.18,0.9);
  leaf.castShadow=false;leaves.push(leaf);root.add(leaf);}
 const heroLog=cyl(0.34,0.38,3.2,std("#8a6242",{roughness:0.95}),0,0.34,-1.05,18);heroLog.rotation.z=Math.PI/2;root.add(heroLog);
 for(let i=0;i<7;i++){const moss=ell(0.22,std("#4c8a44",{roughness:0.95}),-1.3+i*0.45,0.66,-1.0,1.3,0.35,1);root.add(moss);}
 // BEETLE HERO kepala kiri spray kanan
 const beetle=new THREE.Group();beetle.position.set(-0.20,1.12,-1.25);beetle.scale.setScalar(1.18);beetle.rotation.z=0.75;root.add(beetle);
 const orange=std("#c85a1e",{roughness:0.38}),orangeD=std("#a8481a",{roughness:0.42});
 const elytraM=std("#16283a",{roughness:0.28,metalness:0.25}),elytraL=std("#22425e",{roughness:0.3,metalness:0.25});
 beetle.add(ell(0.46,elytraM,0.28,0.16,0,1.45,0.72,0.92));
 beetle.add(ell(0.44,elytraL,0.26,0.24,0.10,1.38,0.55,0.72));
 const seam=box(1.18,0.035,0.035,std("#0a141e",{roughness:0.4}),0.28,0.46,0);seam.rotation.z=-0.06;beetle.add(seam);
 for(const sz of[-1,1])for(let i=1;i<=4;i++)
  beetle.add(tube([[-0.28,0.40-i*0.045,sz*i*0.085],[0.28,0.47-i*0.05,sz*i*0.09],[0.86,0.30-i*0.04,sz*i*0.075]],0.012,std("#2c4e6e",{roughness:0.35,metalness:0.2})));
 beetle.add(ell(0.20,orangeD,0.88,0.10,0,0.8,0.72,0.85));
 const nozzle=cone(0.085,0.22,std("#7a3410",{roughness:0.45}),1.06,0.10,0,14);nozzle.rotation.z=-Math.PI/2;beetle.add(nozzle);
 beetle.add(ell(0.27,orange,-0.42,0.14,0,1.05,0.85,0.9));
 beetle.add(ell(0.20,orangeD,-0.62,0.12,0,0.9,0.8,0.85));
 const head=new THREE.Group();head.position.set(-0.82,0.16,0);beetle.add(head);
 head.add(ell(0.21,orange,0,0,0,1.15,0.85,0.9));head.add(ell(0.11,orangeD,-0.20,-0.05,0,1.1,0.7,0.8));
 for(const sz of[-1,1]){
  head.add(ell(0.075,std("#0e1418",{roughness:0.15}),-0.06,0.07,sz*0.155,0.85,1,0.55));
  head.add(sph(0.022,std("#ffffff",{roughness:0.2}),-0.09,0.11,sz*0.19));
  head.add(tube([[-0.26,-0.08,sz*0.07],[-0.40,-0.12,sz*0.12],[-0.46,-0.06,sz*0.05]],0.022,std("#5a2c10")));
  head.add(tube([[-0.24,-0.12,sz*0.10],[-0.36,-0.20,sz*0.16]],0.016,orangeD));}
 const antennae=new THREE.Group();head.add(antennae);
 for(const sz of[-1,1]){
  antennae.add(tube([[-0.16,0.08,sz*0.08],[-0.55,0.30,sz*0.22],[-0.95,0.38,sz*0.34],[-1.30,0.30,sz*0.42]],0.020,orangeD));
  for(let i=1;i<=7;i++){const u=i/8;antennae.add(ell(0.034,i%2?orange:orangeD,-0.16-1.14*u,0.08+Math.sin(u*Math.PI)*0.30,sz*(0.08+0.34*u),1.5,0.8,0.8));}}
 const legs:THREE.Group[]=[];const legX=[-0.52,-0.08,0.42];
 for(const sz of[-1,1])legX.forEach((lx,i)=>{const leg=new THREE.Group();leg.position.set(lx,0.02,sz*0.24);beetle.add(leg);legs.push(leg);
  leg.add(tube([[0,0,0],[(i-1)*0.10,0.16,sz*0.30],[(i-1)*0.22,-0.34,sz*0.52],[(i-1)*0.34,-0.46,sz*0.62]],0.032,orange));
  leg.add(ell(0.07,orangeD,(i-1)*0.10,0.16,sz*0.30,1.3,0.8,0.8));
  for(let k=0;k<3;k++)leg.add(tube([[(i-1)*0.34,-0.46,sz*0.62],[(i-1)*0.34+(k-1)*0.07,-0.50,sz*(0.70+Math.abs(k-1)*0.02)]],0.011,orangeD));});
 // SEMUT PREDATOR
 const ant=new THREE.Group();ant.position.set(1.02,2.10,-1.0);ant.scale.setScalar(0.88);root.add(ant);
 const antM=std("#8a2c1a",{roughness:0.4}),antD=std("#5c1c10",{roughness:0.45});
 ant.add(ell(0.26,antD,0.34,0.10,0,1.35,0.9,0.9));ant.add(ell(0.16,antM,-0.02,0.06,0,1.15,0.85,0.85));
 ant.add(ell(0.20,antM,-0.38,0.14,0,1.05,0.95,0.95));
 for(const sz of[-1,1]){
  ant.add(ell(0.055,std("#0e1418",{roughness:0.15}),-0.46,0.22,sz*0.13,0.8,1,0.55));
  ant.add(tube([[-0.50,0.28,sz*0.08],[-0.72,0.52,sz*0.20],[-0.92,0.46,sz*0.30]],0.016,antD));
  ant.add(tube([[-0.56,0.02,sz*0.09],[-0.74,-0.04,sz*0.16],[-0.80,0.06,sz*0.07]],0.020,antD));
  [-0.14,0.02,0.20].forEach((lx,i)=>{ant.add(tube([[lx,-0.02,sz*0.14],[lx+(i-1)*0.08,0.12,sz*0.34],[lx+(i-1)*0.18,-0.28,sz*0.46]],0.022,antD));});}
 // SPRAY mist/uap
 const spray=new THREE.Group();spray.position.set(0.42,2.02,-1.05);spray.rotation.z=-0.12;root.add(spray);
 const sprayCone=mesh(new THREE.ConeGeometry(0.42,1.25,24,1,true),
  new THREE.MeshStandardMaterial({color:"#ffffff",transparent:true,opacity:0.52,roughness:0.15,depthWrite:false}),0.62,0,0);
 sprayCone.rotation.z=Math.PI/2;sprayCone.castShadow=false;spray.add(sprayCone);
 const steam:THREE.Mesh[]=[];const steamM=new THREE.MeshStandardMaterial({color:"#ffffff",transparent:true,opacity:0.82,roughness:0.2,depthWrite:false});
 for(let i=0;i<26;i++){const u=R();const s=sph(0.08+u*0.20,steamM,0.12+u*1.15,(R()-0.5)*(0.12+u*0.55),(R()-0.5)*(0.12+u*0.55));
  s.castShadow=false;steam.push(s);spray.add(s);}
 const droplets:THREE.Mesh[]=[];const dropM=new THREE.MeshStandardMaterial({color:"#ffe8c8",transparent:true,opacity:0.85,roughness:0.1});
 for(let i=0;i<30;i++){const u=R();const d=sph(0.018+R()*0.022,dropM,0.08+u*1.2,(R()-0.5)*(0.08+u*0.6),(R()-0.5)*(0.08+u*0.6));
  d.castShadow=false;droplets.push(d);spray.add(d);}
 // CUTAWAY REAKTOR
 const reactor=new THREE.Group();reactor.position.set(0,1.92,-2.05);reactor.scale.setScalar(0.001);root.add(reactor);
 const shell=ell(0.62,new THREE.MeshStandardMaterial({color:"#22425e",transparent:true,opacity:0.30,roughness:0.25,side:THREE.DoubleSide,depthWrite:false}),0,0,-0.12,1.65,0.95,1.05);
 shell.castShadow=false;reactor.add(shell);
 reactor.add(ell(0.30,orange,-1.02,0,-0.05,1.0,0.8,0.85));
 const valve=new THREE.Group();const sparks=new THREE.Group();
 const droplet=sph(0.075,std("#7fd4f2",{roughness:0.1,emissive:"#1e6a8a",emissiveIntensity:0.5}),0,0,0.28);droplet.castShadow=false;
 for(const sz of[-1,1]){const gy=sz*0.30;
  const res=ell(0.34,new THREE.MeshStandardMaterial({color:"#7fd4f2",transparent:true,opacity:0.42,roughness:0.12,depthWrite:false}),-0.42,gy,0.10,1.35,0.85,0.9);
  res.castShadow=false;reactor.add(res);
  reactor.add(ell(0.30,std("#2e9ec4",{roughness:0.2,emissive:"#0e4a66",emissiveIntensity:0.35}),-0.42,gy-0.05,0.10,1.3,0.72,0.85));
  for(let i=0;i<8;i++)reactor.add(sph(0.035,std("#dff6ff",{roughness:0.15}),-0.62+R()*0.42,gy+(R()-0.5)*0.24,0.30));
  reactor.add(tube([[0.02,gy,0.12],[0.24,gy,0.16],[0.40,gy,0.16]],0.055,std("#c9a876",{roughness:0.5})));
  reactor.add(ell(0.27,std("#e86a1e",{roughness:0.35,emissive:"#7a2c08",emissiveIntensity:0.45}),0.62,gy,0.14,1.05,0.95,0.95));
  reactor.add(ell(0.19,std("#ffd84a",{roughness:0.25,emissive:"#a86a08",emissiveIntensity:0.7}),0.62,gy,0.30,1,0.9,0.6));
  const noz=cone(0.09,0.30,std("#7a3410",{roughness:0.45}),0.98,gy,0.14,14);noz.rotation.z=-Math.PI/2;reactor.add(noz);
  for(let i=0;i<7;i++)sparks.add(sph(0.038,std(i%2?"#57d25e":"#ffe14d",{roughness:0.25,emissive:"#3a6a08",emissiveIntensity:0.6}),0.50+R()*0.26,gy+(R()-0.5)*0.30,0.42));}
 reactor.add(sparks);
 valve.position.set(0.20,0,0.30);
 valve.add(cyl(0.13,0.13,0.035,std("#f2d84a",{roughness:0.3,metalness:0.3}),0,0.10,0,20));
 valve.add(cyl(0.025,0.025,0.30,std("#8a6a34"),0,0,0,10));reactor.add(valve);reactor.add(droplet);
 const boards:Record<string,THREE.Group>={};
 const mkBoard=(key:string,text:string,sub:string,x:number,y:number,accent="#c45a1e")=>{
  const b=board(text,1.32,0.64,"#ffffff","#1a2a12",sub,accent);b.position.set(x*0.72,y+0.22,-2.15);boards[key]=b;root.add(b);};
 mkBoard("temp","100°C","BOILING SPRAY",-1.25,2.35,"#c42a1e");
 mkBoard("speed","10 m/s","SPRAY SPEED",1.25,2.35,"#e86a1e");
 mkBoard("tanks","25% + 10%","PEROXIDE MIX",0,2.75,"#0a7a9a");
 mkBoard("valve","ONE-WAY VALVE","ONE DROPLET",-1.2,2.35,"#d8a01e");
 mkBoard("enzymes","ENZYMES","IN REACTION CHAMBER",1.25,2.35,"#3a8a1e");
 mkBoard("hz","700 Hz","PULSES PER SECOND",-1.2,2.35,"#c42a1e");
 mkBoard("range","30 cm","AIMED AT ATTACKER",1.25,2.35,"#e86a1e");
 mkBoard("payoff","BOILING\nMACHINE GUN!","",0,2.95,"#c42a1e");
 const stars=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial());stars.visible=false;root.add(stars);
 const moon=sph(0.1,std("#ffffff"),0,-10,0);moon.visible=false;root.add(moon);
 return{beetle,head,antennae,legs,ant,spray,steam,droplets,reactor,valve,droplet,sparks,boards,ferns,leaves,stars,moon,lampGlows:[]};
}
