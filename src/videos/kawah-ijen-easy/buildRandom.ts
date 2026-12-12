// kawah-ijen Video 150 — kawah malam 3D penuh ref foto nyata: sungai api biru
// elektrik di batu hitam, danau asam turquoise, dinding kawah curam abu,
// plume gas putih, pipa keramik vent, belerang kuning, keranjang anyaman +
// pikulan penambang. BUKAN lava biru: gas belerang 600C terbakar di udara.
import * as THREE from "three";
const std=(c:string,o:Partial<THREE.MeshStandardMaterialParameters>={})=>new THREE.MeshStandardMaterial({color:c,roughness:0.6,metalness:0.05,...o});
function mesh(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0){const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;return q;}
const box=(w:number,h:number,d:number,m:THREE.Material,x=0,y=0,z=0)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(a:number,b:number,h:number,m:THREE.Material,x=0,y=0,z=0,s=20)=>mesh(new THREE.CylinderGeometry(a,b,h,s),m,x,y,z);
const sph=(r:number,m:THREE.Material,x=0,y=0,z=0)=>mesh(new THREE.SphereGeometry(r,28,20),m,x,y,z);
const cone=(r:number,h:number,m:THREE.Material,x=0,y=0,z=0,s=16)=>mesh(new THREE.ConeGeometry(r,h,s),m,x,y,z);
const tube=(p:[number,number,number][],r:number,m:THREE.Material)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>new THREE.Vector3(...q))),28,r,10,false),m);
const rng=(seed:number)=>{let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};};
const ell=(r:number,m:THREE.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number)=>{const q=sph(r,m,x,y,z);q.scale.set(sx,sy,sz);return q;};
export function textPlane(text:string,w:number,h:number,bg="#ffffff",fg="#101828",sub="",accent="#1e9be0"){
 const cv=document.createElement("canvas");cv.width=640;cv.height=Math.round(640*h/w);const g=cv.getContext("2d")!;
 g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);g.fillStyle=accent;g.fillRect(0,0,cv.width,cv.height*0.14);
 g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";const lines=text.split("\n");
 const fs=Math.min(cv.width/(Math.max(...lines.map(l=>l.length))*0.60),cv.height/(lines.length+(sub?1.4:0.6)));
 g.font=`900 ${fs}px Arial, sans-serif`;
 lines.forEach((l,i)=>g.fillText(l,cv.width/2,cv.height*(sub?0.42:0.55)+(i-(lines.length-1)/2)*fs*1.08));
 if(sub){g.font=`700 ${fs*0.42}px Arial, sans-serif`;g.fillStyle=accent;g.fillText(sub,cv.width/2,cv.height*0.82);}
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.castShadow=false;return m;}
function board(text:string,w:number,h:number,bg:string,fg:string,sub="",accent="#1e9be0"){
 const grp=new THREE.Group();grp.add(box(w+0.12,h+0.12,0.08,std("#2a2118",{roughness:0.85}),0,0,-0.05));
 const p=textPlane(text,w,h,bg,fg,sub,accent);p.position.z=0.01;grp.add(p);
 for(const sx of[-1,1])grp.add(cyl(0.035,0.045,1.0,std("#2a2118"),sx*w*0.38,-h/2-0.45,-0.05,10));return grp;}
function flameTongue(h:number,r:number){
 const g=new THREE.Group();
 const outer=cone(r,h,std("#0a2ee0",{emissive:"#1440ff",emissiveIntensity:2.2,transparent:true,opacity:0.55,roughness:0.2}),0,h/2,0,14);
 const mid=cone(r*0.66,h*0.82,std("#1e7bff",{emissive:"#1e8bff",emissiveIntensity:2.8,transparent:true,opacity:0.75,roughness:0.2}),0,h*0.41,0,14);
 const core=cone(r*0.26,h*0.52,std("#9ad8ff",{emissive:"#7ac8ff",emissiveIntensity:3.0,transparent:true,opacity:0.9,roughness:0.2}),0,h*0.3,0,12);
 for(const m of[outer,mid,core]){m.castShadow=false;m.receiveShadow=false;g.add(m);}
 return g;}
function sulfurChunk(s:number,R:()=>number){
 const g=new THREE.Group();const cols=["#f2d81e","#e8c81a","#f7e34a","#d9b81c"];
 for(let i=0;i<5;i++){const c=ell(0.16*s,std(cols[i%4],{roughness:0.75,flatShading:true}),(R()-0.5)*0.4*s,0.10*s+i*0.05*s,(R()-0.5)*0.34*s,1.3,0.75,1.05);c.rotation.set(R()*0.6,R()*3,R()*0.6);g.add(c);}
 return g;}
function basket(s:number,R:()=>number){
 const g=new THREE.Group();
 const weave=std("#a8793e",{roughness:0.9});
 g.add(cyl(0.34*s,0.26*s,0.42*s,weave,0,0.21*s,0,18));
 for(let i=0;i<4;i++){const ring=mesh(new THREE.TorusGeometry((0.285+i*0.02)*s,0.022*s,8,24),std(i%2?"#8a5f2c":"#c09a58",{roughness:0.9}),0,(0.08+i*0.11)*s,0);ring.rotation.x=Math.PI/2;g.add(ring);}
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const st=box(0.035*s,0.44*s,0.02*s,std("#7a5226",{roughness:0.9}),Math.cos(a)*0.315*s,0.21*s,Math.sin(a)*0.315*s);st.rotation.y=-a;g.add(st);}
 const rim=mesh(new THREE.TorusGeometry(0.345*s,0.03*s,8,24),std("#6a4520",{roughness:0.9}),0,0.43*s,0);rim.rotation.x=Math.PI/2;g.add(rim);
 const load=sulfurChunk(0.95*s,R);load.position.y=0.40*s;g.add(load);
 return g;}
function rock(x:number,z:number,s:number,R:()=>number,col="#2c2c30"){
 const r=ell(0.5,std(col,{roughness:0.95,flatShading:true}),x,0.16*s,z,1.4*s,0.62*s,1.05*s);
 r.rotation.set(R()*0.4,R()*3,R()*0.4);return r;}
export type ForestSet={beetle:THREE.Group;head:THREE.Group;antennae:THREE.Group;legs:THREE.Group[];ant:THREE.Group;
 spray:THREE.Group;steam:THREE.Mesh[];droplets:THREE.Mesh[];reactor:THREE.Group;valve:THREE.Group;droplet:THREE.Mesh;
 sparks:THREE.Group;boards:Record<string,THREE.Group>;ferns:THREE.Group[];leaves:THREE.Mesh[];
 stars:THREE.Points;moon:THREE.Mesh;lampGlows:THREE.Mesh[];};
export type JungleSet=ForestSet;
export function buildJungle(root:THREE.Object3D):ForestSet{
 const R=rng(1502026);
 const cv=document.createElement("canvas");cv.width=64;cv.height=512;const gg=cv.getContext("2d")!;
 const grad=gg.createLinearGradient(0,0,0,512);grad.addColorStop(0,"#050a1e");grad.addColorStop(0.55,"#0a1430");grad.addColorStop(1,"#16224a");
 gg.fillStyle=grad;gg.fillRect(0,0,64,512);const bgTex=new THREE.CanvasTexture(cv);bgTex.colorSpace=THREE.SRGBColorSpace;
 const backdrop=new THREE.Mesh(new THREE.PlaneGeometry(80,40),new THREE.MeshBasicMaterial({map:bgTex,fog:false}));
 backdrop.position.set(0,8,-16);backdrop.castShadow=false;backdrop.receiveShadow=false;root.add(backdrop);
 const starGeo=new THREE.BufferGeometry();const sp:number[]=[];
 for(let i=0;i<420;i++)sp.push(-22+R()*44,3.5+R()*15,-15+R()*3);
 starGeo.setAttribute("position",new THREE.Float32BufferAttribute(sp,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:"#dfeaff",size:0.07,fog:false}));
 root.add(stars);
 const moon=sph(0.85,std("#eef2ff",{emissive:"#cdd8ff",emissiveIntensity:0.9,roughness:0.4}),7.5,9.5,-14.5);
 moon.castShadow=false;root.add(moon);
 const floor=mesh(new THREE.CircleGeometry(34,48),std("#26262e",{roughness:0.98}),0,0,-3);
 floor.rotation.x=-Math.PI/2;floor.castShadow=false;root.add(floor);
 const ledge=mesh(new THREE.CircleGeometry(4.6,40),std("#45424e",{roughness:0.95}),0,0.015,0.6);
 ledge.rotation.x=-Math.PI/2;ledge.scale.set(1.35,0.62,1);ledge.castShadow=false;root.add(ledge);
 for(let i=0;i<14;i++){
  const x=-4.5+R()*9,z=-3.6+R()*2.6;
  const crack=box(0.5+R()*1.1,0.02,0.07,std("#2e9bff",{emissive:"#1e7bff",emissiveIntensity:2.4}),x,0.03,z);
  crack.rotation.y=R()*3;crack.castShadow=false;root.add(crack);}
 for(let i=0;i<26;i++){
  const a=Math.PI*(0.08+0.84*i/25);
  const rr=13.5+Math.sin(i*2.7)*1.4;
  const x=Math.cos(a)*rr*1.25,z=-4-Math.sin(a)*rr*0.72;
  const h=4.2+((i*37)%5)*0.9;
  const wall=cone(3.4+((i*13)%3)*0.8,h,std(["#3a3a42","#45424a","#33313a","#4c463e"][i%4],{roughness:0.98,flatShading:true}),x,h/2-0.4,z,7);
  wall.rotation.y=i*0.7;root.add(wall);
  const shoulder=rock(x,z+0.8,2.2,R,"#3f3c44");shoulder.position.y=h*0.42;root.add(shoulder);}
 const lake=mesh(new THREE.CircleGeometry(4.4,44),std("#12a8b8",{roughness:0.14,metalness:0.1,emissive:"#0a5a6e",emissiveIntensity:0.7}),-2.1,0.10,-4.7);
 lake.rotation.x=-Math.PI/2;lake.scale.set(1.45,0.72,1);lake.castShadow=false;root.add(lake);
 const lake2=mesh(new THREE.CircleGeometry(3.2,40),std("#2ec8d8",{roughness:0.12,transparent:true,opacity:0.75,emissive:"#128a9e",emissiveIntensity:0.75}),-2.0,0.14,-4.5);
 lake2.rotation.x=-Math.PI/2;lake2.scale.set(1.4,0.68,1);lake2.castShadow=false;root.add(lake2);
 for(let i=0;i<26;i++){const x=-7.6+R()*8.4,z=-8.2+R()*3.4;
  const rip=mesh(new THREE.TorusGeometry(0.12+R()*0.26,0.014,6,24),std("#bff2ff",{transparent:true,opacity:0.65,emissive:"#7ad8f2",emissiveIntensity:0.8}),x,0.18,z);
  rip.rotation.x=Math.PI/2;rip.scale.set(1.7,1,1);rip.castShadow=false;root.add(rip);}
 const steam:THREE.Mesh[]=[];
 for(let i=0;i<16;i++){
  const s=sph(0.34+R()*0.4,std("#e8ecf2",{transparent:true,opacity:0.34,roughness:1}),-5.6+R()*1.2,0.7+i*0.34,-5.4+R()*0.7);
  s.scale.set(1.25,0.8,1);s.castShadow=false;root.add(s);steam.push(s);}
 for(let i=0;i<10;i++){
  const s=sph(0.26+R()*0.3,std("#dfe6ee",{transparent:true,opacity:0.26,roughness:1}),3.9+R()*1.0,0.6+i*0.3,-4.6+R()*0.6);
  s.castShadow=false;root.add(s);steam.push(s);}
 const pipeM=std("#9a8a76",{roughness:0.7});
 for(let i=0;i<4;i++){
  const p=cyl(0.13,0.16,2.5,pipeM,3.1+i*0.55,0.75,-3.9-i*0.28,14);
  p.rotation.z=1.05;p.rotation.y=0.25;root.add(p);
  const mouth=cyl(0.17,0.17,0.16,std("#6a5a46",{roughness:0.8}),2.05+i*0.55,0.32,-3.82-i*0.28,14);
  mouth.rotation.z=1.05;root.add(mouth);
  root.add(ell(0.13,std("#c8321e",{emissive:"#8a1408",emissiveIntensity:0.9,roughness:0.35}),1.95+i*0.55,0.16,-3.78-i*0.28,1.25,0.55,1));}
 for(let i=0;i<12;i++){const x=-5.5+R()*11,z=-3.9+R()*3.2;if(Math.abs(x)<1.7&&z>-1.6)continue;
  const sc=sulfurChunk(0.8+R()*0.9,R);sc.position.set(x,0.02,z);root.add(sc);}
 const ferns:THREE.Group[]=[];
 for(let i=0;i<42;i++){const x=-7+R()*14,z=-4.6+R()*6.4;if(Math.abs(x)<1.5&&z>-1.4&&z<1.6)continue;
  const g=new THREE.Group();g.position.set(x,0,z);g.add(rock(0,0,0.55+R()*1.0,R,["#2c2c30","#38363e","#2a2826"][i%3]));root.add(g);ferns.push(g);}
 for(let i=0;i<90;i++){const x=-7+R()*14,z=-1.8+R()*4.4;if(Math.abs(x)<1.5&&z>-1.2)continue;
  const h=0.2+R()*0.32;const blade=cone(0.026,h,std(i%3?"#4a5a34":"#6a7a3e",{roughness:0.9}),x,h/2,z,6);
  blade.rotation.z=(R()-0.5)*0.4;blade.castShadow=false;root.add(blade);}
 const beetle=new THREE.Group();beetle.position.set(0,0.05,-2.1);root.add(beetle);
 const legs:THREE.Group[]=[];
 for(let i=0;i<26;i++){
  const t=i/25;const x=-3.4+t*6.8;const z=Math.sin(t*9.0)*0.42;
  const h=0.75+Math.sin(t*Math.PI)*1.15+((i*29)%4)*0.16;
  const fl=flameTongue(h,0.30+((i*17)%3)*0.07);fl.position.set(x,0,z);beetle.add(fl);
  if(i%6===0)legs.push(fl);}
 const flow=tube([[-3.5,0.07,0.25],[-1.8,0.07,-0.3],[0,0.07,0.3],[1.8,0.07,-0.28],[3.5,0.07,0.2]],0.13,
  std("#2e9bff",{emissive:"#1e7bff",emissiveIntensity:2.8,roughness:0.25}));
 flow.castShadow=false;beetle.add(flow);
 const head=flameTongue(1.9,0.42);head.position.set(0.4,0,-0.15);beetle.add(head);
 const antennae=new THREE.Group();antennae.position.set(-1.5,0.05,-2.6);root.add(antennae);
 for(let i=0;i<5;i++){const fl=flameTongue(1.5+i*0.28,0.24);fl.position.set(i*0.72,0,Math.sin(i*2.1)*0.3);antennae.add(fl);}
 const spray=new THREE.Group();spray.position.set(0,0.9,-2.1);root.add(spray);
 for(let i=0;i<44;i++){const s=sph(0.028+R()*0.035,std("#7ad8ff",{emissive:"#35a8ff",emissiveIntensity:3}),-3.2+R()*6.4,R()*1.5,(R()-0.5)*0.9);s.castShadow=false;spray.add(s);}
 const sparks=new THREE.Group();sparks.position.set(0,0.35,-2.0);root.add(sparks);
 for(let i=0;i<20;i++){const s=sph(0.04,std("#bfe6ff",{emissive:"#7ac8ff",emissiveIntensity:3.2}),-2.6+R()*5.2,R()*0.9,(R()-0.5)*0.7);s.castShadow=false;sparks.add(s);}
 const droplets:THREE.Mesh[]=[];
 for(let i=0;i<9;i++){const d=ell(0.055,std("#e86a1e",{emissive:"#a83a08",emissiveIntensity:1.2}),1.95+(i%4)*0.55,0.5+R()*0.8,-3.78-(i%4)*0.28,0.8,1.5,0.8);d.castShadow=false;root.add(d);droplets.push(d);}
 const droplet=ell(0.09,std("#f2a81e",{emissive:"#c86a08",emissiveIntensity:1.4}),2.2,1.15,-2.4,0.8,1.6,0.8);root.add(droplet);
 const reactor=new THREE.Group();reactor.position.set(1.55,0.55,-1.55);root.add(reactor);
 reactor.add(box(1.15,1.05,0.72,std("#3a3630",{roughness:0.95}),0,0,0));
 reactor.add(box(0.9,0.3,0.76,std("#f2d81e",{roughness:0.8}),0,-0.42,0.01));
 const rflame=flameTongue(1.15,0.3);rflame.position.set(-0.22,0.5,0.1);reactor.add(rflame);
 const rpipe=cyl(0.1,0.12,1.25,pipeM,0.38,0.42,0.12,12);rpipe.rotation.z=0.85;reactor.add(rpipe);
 reactor.add(ell(0.14,std("#c8321e",{emissive:"#8a1408",emissiveIntensity:1}),0.82,-0.12,0.14,1.2,0.7,1));
 const valve=new THREE.Group();valve.position.set(-1.55,0.32,-2.75);root.add(valve);
 valve.add(cyl(0.3,0.36,0.42,std("#e83a2a",{roughness:0.5}),0,0,0,16));
 valve.add(box(0.64,0.13,0.64,std("#ffffff",{roughness:0.5}),0,0.02,0));
 valve.add(cyl(0.035,0.035,0.7,std("#2a2a2e"),0,0.5,0,8));
 valve.add(box(0.42,0.26,0.03,std("#f2d81e",{roughness:0.6}),0.22,0.72,0));
 const ant=new THREE.Group();ant.position.set(1.5,0.02,-0.95);root.add(ant);
 const pole=cyl(0.035,0.035,2.15,std("#6a4a26",{roughness:0.85}),0,1.02,0,10);pole.rotation.z=Math.PI/2;ant.add(pole);
 for(const sx of[-1,1]){const b=basket(1.05,R);b.position.set(sx*0.82,0.42,0);ant.add(b);
  ant.add(tube([[sx*0.82,1.02,0],[sx*0.82,0.92,0.18],[sx*0.82,0.86,0]],0.018,std("#3a2c1c")));}
 const bL=basket(0.95,R);bL.position.set(-2.25,0.02,-0.75);root.add(bL);
 const bR=basket(0.85,R);bR.position.set(2.7,0.02,0.55);root.add(bR);
 const lampGlows:THREE.Mesh[]=[];
 for(const [x,y,z] of [[-1.9,1.5,-1.2],[1.9,1.5,-1.2],[-3.1,1.1,-2.8],[3.2,1.15,-2.9]] as [number,number,number][]){
  const lamp=sph(0.09,std("#ffd98a",{emissive:"#ffb84a",emissiveIntensity:2.6}),x,y,z);lamp.castShadow=false;root.add(lamp);lampGlows.push(lamp);
  root.add(cyl(0.03,0.04,y,std("#2a2118",{roughness:0.9}),x,y/2,z,8));}
 const leaves:THREE.Mesh[]=[];
 for(let i=0;i<26;i++){const lf=ell(0.035,std("#c8ccd4",{transparent:true,opacity:0.7}),-4+R()*8,0.4+R()*3.6,-3.4+R()*4.4,1.4,0.4,1);lf.castShadow=false;root.add(lf);leaves.push(lf);}
 const boards:Record<string,THREE.Group>={};
 const mk=(k:string,t:string,sub:string,x:number,y:number,z:number,bg="#0e1a34",fg="#ffffff",ac="#35a8ff")=>{
  const b=board(t,1.55,0.92,bg,fg,sub,ac);b.position.set(x,y,z);root.add(b);boards[k]=b;};
 mk("notlava","NOT\nBLUE LAVA","SULFUR GAS FIRE",0,2.92,-2.55);
 mk("gas600","600°C","SULFUR GAS",-1.02,2.72,-2.3,"#0e1a34","#7ad8ff");
 mk("flame5m","5 METERS","BLUE FLAMES",1.02,2.72,-2.3,"#0e1a34","#7ad8ff");
 mk("liquid","LIQUID\nSULFUR","STILL BURNING",0,2.88,-2.5);
 mk("yellow","YELLOW\nSULFUR","WHEN COOL",1.0,2.72,-2.25,"#2a2408","#f7e34a","#f2d81e");
 mk("acid","ACID LAKE","WORLD'S LARGEST",-1.02,2.72,-2.9,"#062a34","#bff2ff","#12c8d8");
 mk("ph0","pH ~ 0","NEVER SWIM",-1.0,2.72,-2.7,"#340e0e","#ffb8a8","#e83a2a");
 mk("miners","SULFUR\nMINERS","HEAVY BASKETS",1.0,2.72,-2.4,"#241a0c","#ffe2a8","#e8a81e");
 mk("dark","ONLY IN\nDARKNESS","BLUE FIRE",0,2.92,-2.55);
 mk("respect","RESPECT\nIJEN","RESPECT MINERS",0,2.92,-2.55,"#0c2a1a","#c8ffd8","#2ecc71");
 return{beetle,head,antennae,legs,ant,spray,steam,droplets,reactor,valve,droplet,sparks,boards,ferns,leaves,stars,moon,lampGlows};
}
