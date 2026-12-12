// mimic-octopus Video 158 — dasar laut muara berlumpur Sulawesi 3D penuh ref foto nyata:
// gurita mimik belang coklat-putih lengan panjang tipis + tanduk mata (ref Mimic Octopus 1),
// bentuk lionfish lengan menyebar radial (ref Pterois Manado), sole pipih oval coklat
// (ref Solea), ular laut belang hitam (ref Banded Sea Snake), damselfish biru-kuning
// (ref Stegastes), pasir lumpur + liang + rumput laut + karang.
import * as THREE from "three";
const std=(c:string,o:Partial<THREE.MeshStandardMaterialParameters>={})=>new THREE.MeshStandardMaterial({color:c,roughness:0.65,metalness:0.04,...o});
function mesh(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0){const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;return q;}
const box=(w:number,h:number,d:number,m:THREE.Material,x=0,y=0,z=0)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(a:number,b:number,h:number,m:THREE.Material,x=0,y=0,z=0,s=20)=>mesh(new THREE.CylinderGeometry(a,b,h,s),m,x,y,z);
const sph=(r:number,m:THREE.Material,x=0,y=0,z=0)=>mesh(new THREE.SphereGeometry(r,28,20),m,x,y,z);
const cone=(r:number,h:number,m:THREE.Material,x=0,y=0,z=0,s=16)=>mesh(new THREE.ConeGeometry(r,h,s),m,x,y,z);
const tube=(p:[number,number,number][],r:number,m:THREE.Material)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>new THREE.Vector3(...q))),28,r,10,false),m);
const rng=(seed:number)=>{let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};};
const ell=(r:number,m:THREE.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number)=>{const q=sph(r,m,x,y,z);q.scale.set(sx,sy,sz);return q;};
export function textPlane(text:string,w:number,h:number,bg="#ffffff",fg="#101828",sub="",accent="#e8a81e"){
 const cv=document.createElement("canvas");cv.width=640;cv.height=Math.round(640*h/w);const g=cv.getContext("2d")!;
 g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);g.fillStyle=accent;g.fillRect(0,0,cv.width,cv.height*0.14);
 g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";const lines=text.split("\n");
 const fs=Math.min(cv.width/(Math.max(...lines.map(l=>l.length))*0.80),cv.height/(lines.length+(sub?1.4:0.6)));
 g.font=`900 ${fs}px Arial, sans-serif`;
 lines.forEach((l,i)=>g.fillText(l,cv.width/2,cv.height*(sub?0.42:0.55)+(i-(lines.length-1)/2)*fs*1.08));
 if(sub){g.font=`700 ${fs*0.42}px Arial, sans-serif`;g.fillStyle=accent;g.fillText(sub,cv.width/2,cv.height*0.82);}
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.castShadow=false;return m;}
function board(text:string,w:number,h:number,bg:string,fg:string,sub="",accent="#e8a81e"){
 const grp=new THREE.Group();grp.add(box(w+0.12,h+0.12,0.08,std("#3a5a52",{roughness:0.85}),0,0,-0.05));
 const p=textPlane(text,w,h,bg,fg,sub,accent);p.position.z=0.01;grp.add(p);
 for(const sx of[-1,1])grp.add(cyl(0.035,0.045,1.0,std("#3a5a52"),sx*w*0.38,-h/2-0.45,-0.05,10));return grp;}
const BROWN="#6a4226",CREAM="#f2e4c8",DARK="#2a1c10";
function bandedArm(pts:[number,number,number][],r:number,black=false){
 const g=new THREE.Group();const cols=black?[DARK,"#f2d84a",DARK,CREAM]:[BROWN,CREAM,BROWN,CREAM];
 g.add(tube(pts,r,std(cols[0],{roughness:0.55})));
 const curve=new THREE.CatmullRomCurve3(pts.map(q=>new THREE.Vector3(...q)));
 for(let i=1;i<9;i++){const p=curve.getPoint(i/9);
  const b=sph(r*1.12,std(cols[i%4],{roughness:0.55}),p.x,p.y,p.z);b.scale.set(1,0.72,1);g.add(b);}
 return g;}
function octoHead(s:number,black=false){
 const g=new THREE.Group();
 for(let i=0;i<6;i++){const t=i/5,rr=0.34*s*(1-0.45*t*t);
  g.add(ell(rr,std(i%2?CREAM:(black?DARK:BROWN),{roughness:0.5}),0,(-0.02+i*0.15)*s,0,0.85,0.62,0.85));}
 for(const sx of[-1,1]){
  g.add(sph(0.085*s,std("#ffffff",{roughness:0.3}),sx*0.17*s,-0.08*s,0.24*s));
  g.add(sph(0.045*s,std("#101418",{roughness:0.25}),sx*0.17*s,-0.08*s,0.31*s));
  const horn=cone(0.05*s,0.22*s,std(CREAM,{roughness:0.6}),sx*0.19*s,0.16*s,0.1*s,10);horn.rotation.z=sx*-0.35;g.add(horn);}
 return g;}
function lionOctopus(){
 const g=new THREE.Group();g.add(octoHead(1.15));
 for(let i=0;i<8;i++){const a=(i/8)*Math.PI*2+0.2;
  const dx=Math.cos(a),dy=Math.sin(a);
  g.add(bandedArm([[dx*0.25,-0.25+dy*0.18,0],[dx*1.15,-0.6+dy*0.85,-0.08],[dx*1.95,-1.15+dy*1.15,-0.15]],0.075));
  const fin=ell(0.42,std("#e8b88a",{transparent:true,opacity:0.4,roughness:0.3,emissive:"#8a5a2a",emissiveIntensity:0.35}),dx*1.0,-0.55+dy*0.8,-0.22,1.5,0.55,0.16);
  fin.rotation.z=a;fin.castShadow=false;g.add(fin);}
 const ring=mesh(new THREE.TorusGeometry(1.85,0.022,10,64),std("#ffe14d",{emissive:"#c8a008",emissiveIntensity:1.1,roughness:0.4}),0,-0.35,-0.4);
 ring.castShadow=false;g.add(ring);return g;}
function soleOctopus(){
 const g=new THREE.Group();
 const body=ell(0.72,std("#8a6238",{roughness:0.55}),0,0.55,0,1.45,0.34,0.78);g.add(body);
 for(let i=0;i<6;i++){const band=ell(0.7,std(i%2?CREAM:BROWN,{roughness:0.55}),-0.75+i*0.3,0.56,0,0.16,0.36,0.8);g.add(band);}
 for(const sz of[-1,1]){const fringe=ell(0.66,std("#c8a878",{transparent:true,opacity:0.65,roughness:0.5}),0,0.5,sz*0.58,1.5,0.16,0.3);g.add(fringe);}
 for(const sx of[-1,1]){g.add(sph(0.07,std("#ffffff"),0.82,0.82,sx*0.16));g.add(sph(0.038,std("#101418"),0.88,0.84,sx*0.16));}
 for(let i=0;i<8;i++){const z=-0.42+i*0.12;
  g.add(bandedArm([[-0.85,0.52,z],[-1.45,0.42+Math.sin(i*1.7)*0.09,z*1.25],[-1.95,0.55+Math.cos(i*1.3)*0.1,z*1.45]],0.045));}
 return g;}
function snakeOctopus(){
 const g=new THREE.Group();
 const mound=ell(0.85,std("#a8845c",{roughness:0.95}),0,0.08,0,1.3,0.42,1);g.add(mound);
 const hole=ell(0.42,std("#241a10",{roughness:1}),0,0.34,0.18,1.15,0.4,0.8);hole.castShadow=false;g.add(hole);
 const head=octoHead(0.72,true);head.position.set(0,0.42,0.1);g.add(head);
 g.add(bandedArm([[0.15,0.45,0.15],[0.85,0.95,0.25],[1.45,0.75,0.3],[1.9,1.25,0.25]],0.085,true));
 g.add(bandedArm([[-0.15,0.45,0.15],[-0.85,0.8,0.25],[-1.45,1.15,0.3],[-1.9,0.7,0.25]],0.085,true));
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;
  g.add(bandedArm([[Math.cos(a)*0.3,0.38,0.15+Math.sin(a)*0.2],[Math.cos(a)*0.62,0.22,0.3+Math.sin(a)*0.3]],0.05,true));}
 return g;}
function fish(colA:string,colB:string,s=1){
 const g=new THREE.Group();
 g.add(ell(0.3*s,std(colA,{roughness:0.45}),0,0,0,1.5,0.85,0.42));
 g.add(ell(0.28*s,std(colB,{roughness:0.45}),-0.08*s,-0.1*s,0,1.35,0.6,0.44));
 const tail=cone(0.2*s,0.34*s,std(colB,{roughness:0.5}),-0.52*s,0,0,4);tail.rotation.z=Math.PI/2;tail.scale.z=0.3;g.add(tail);
 const fin=cone(0.14*s,0.26*s,std(colB,{roughness:0.5}),0.02*s,0.3*s,0,4);fin.scale.z=0.3;g.add(fin);
 for(const sz of[-1,1])g.add(sph(0.045*s,std("#101418"),0.3*s,0.08*s,sz*0.11*s));
 return g;}
function coral(R:()=>number,col:string,h:number){
 const g=new THREE.Group();const m=std(col,{roughness:0.8});
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2,x=Math.cos(a)*0.22,z=Math.sin(a)*0.22;
  g.add(tube([[0,0,0],[x,h*0.6,z],[x*1.7,h*(0.8+R()*0.4),z*1.7]],0.055,m));
  g.add(sph(0.075,std("#ffffff",{roughness:0.6,emissive:col,emissiveIntensity:0.35}),x*1.7,h*(0.85+R()*0.35),z*1.7));}
 g.add(ell(0.3,m,0,0.08,0,1.2,0.5,1.2));return g;}
function seagrass(R:()=>number,h:number){
 const g=new THREE.Group();
 for(let i=0;i<11;i++){const x=(R()-0.5)*0.55,z=(R()-0.5)*0.4,lean=(R()-0.5)*0.5;
  g.add(tube([[x,0,z],[x+lean*0.4,h*0.55,z],[x+lean,h*(0.8+R()*0.35),z]],0.028,std(i%3?"#2a9a6a":"#4ac88a",{roughness:0.85})));}
 return g;}
export type ForestSet={beetle:THREE.Group;head:THREE.Group;antennae:THREE.Group;legs:THREE.Group[];ant:THREE.Group;
 spray:THREE.Group;steam:THREE.Mesh[];droplets:THREE.Mesh[];reactor:THREE.Group;valve:THREE.Group;droplet:THREE.Mesh;
 sparks:THREE.Group;boards:Record<string,THREE.Group>;ferns:THREE.Group[];leaves:THREE.Mesh[];
 stars:THREE.Points;moon:THREE.Mesh;lampGlows:THREE.Mesh[];};
export type JungleSet=ForestSet;
export function buildJungle(root:THREE.Object3D):ForestSet{
 const R=rng(1582026);
 const cv=document.createElement("canvas");cv.width=64;cv.height=512;const gg=cv.getContext("2d")!;
 const grad=gg.createLinearGradient(0,0,0,512);grad.addColorStop(0,"#12a8c8");grad.addColorStop(0.45,"#3ac8e0");grad.addColorStop(0.8,"#8ae0d8");grad.addColorStop(1,"#c8e8b8");
 gg.fillStyle=grad;gg.fillRect(0,0,64,512);const bgTex=new THREE.CanvasTexture(cv);bgTex.colorSpace=THREE.SRGBColorSpace;
 const backdrop=new THREE.Mesh(new THREE.PlaneGeometry(90,44),new THREE.MeshBasicMaterial({map:bgTex,fog:false}));
 backdrop.position.set(0,9,-18);backdrop.castShadow=false;backdrop.receiveShadow=false;root.add(backdrop);
 const starGeo=new THREE.BufferGeometry();const sp:number[]=[];
 for(let i=0;i<90;i++)sp.push(-14+R()*28,0.5+R()*8,-9+R()*6);
 starGeo.setAttribute("position",new THREE.Float32BufferAttribute(sp,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:"#ffffff",size:0.05,fog:false,transparent:true,opacity:0.55}));
 root.add(stars);
 const moon=sph(0.9,std("#fff6d8",{emissive:"#ffe9a8",emissiveIntensity:1.8,roughness:0.4}),5.5,9.5,-15);
 moon.castShadow=false;root.add(moon);
 const floor=mesh(new THREE.CircleGeometry(36,48),std("#b89468",{roughness:0.98}),0,0,-3);
 floor.rotation.x=-Math.PI/2;floor.castShadow=false;root.add(floor);
 const court=mesh(new THREE.CircleGeometry(5.2,44),std("#d8bc8c",{roughness:0.95}),0,0.015,0.2);
 court.rotation.x=-Math.PI/2;court.scale.set(1.45,0.7,1);court.castShadow=false;root.add(court);
 for(let i=0;i<46;i++){const x=-6+R()*12,z=-3.6+R()*6;
  const ripple=ell(0.4,std(i%2?"#c8a878":"#e2cda0",{roughness:0.98}),x,0.03,z,1.5+R(),0.1,0.45);
  ripple.rotation.y=R()*0.8;ripple.castShadow=false;root.add(ripple);}
 for(let i=0;i<14;i++){const x=-6.5+R()*13,z=-4+R()*5.5;if(Math.abs(x)<1.8&&z>-1.6)continue;
  const mound=ell(0.5+R()*0.4,std("#a8845c",{roughness:0.98}),x,0.06,z,1.25,0.42,1);root.add(mound);
  const hole=ell(0.2,std("#241a10",{roughness:1}),x,0.3,z+0.15,1.1,0.35,0.8);hole.castShadow=false;root.add(hole);}
 const ferns:THREE.Group[]=[];
 const coralCols=["#e86a8a","#f28a4a","#8a6ae8","#e83a6a","#f2c84a","#35b8a8"];
 for(const sx of[-1,1])for(let i=0;i<6;i++){
  const x=sx*(3.4+R()*2.6),z=-4.6+R()*3.4;
  const rock=ell(0.75+R()*0.5,std("#7a8a8c",{roughness:0.95}),x,0.25,z,1.25,0.75,1);root.add(rock);
  const c=coral(R,coralCols[(i+(sx>0?3:0))%6],0.9+R()*0.8);c.position.set(x,0.55,z);root.add(c);ferns.push(c);
  const sg=seagrass(R,1.1+R()*0.9);sg.position.set(sx*(2.6+R()*2.8),0,-1.2-R()*2.6);root.add(sg);ferns.push(sg);}
 for(let i=0;i<22;i++){const x=-6.5+R()*13,z=-3.8+R()*5.8;if(Math.abs(x)<1.7&&z>-1.4)continue;
  const sg=seagrass(R,0.7+R()*0.9);sg.position.set(x,0,z);root.add(sg);ferns.push(sg);}
 for(let i=0;i<70;i++){const x=-6.5+R()*13,z=-3.4+R()*5.8;if(Math.abs(x)<1.6&&z>-1.3)continue;
  const h=0.25+R()*0.45;const blade=cone(0.03,h,std(i%3?"#2a9a6a":"#5ac86a",{roughness:0.9}),x,h/2,z,6);
  blade.rotation.z=(R()-0.5)*0.5;blade.castShadow=false;root.add(blade);}
 for(let i=0;i<26;i++){const x=-5.5+R()*11,z=-3+R()*5;if(Math.abs(x)<1.6&&z>-1.2)continue;
  if(i%3===0){const star=new THREE.Group();star.position.set(x,0.06,z);star.rotation.y=R()*3;
   for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const arm=ell(0.16,std(i%2?"#f28a4a":"#e86a8a",{roughness:0.8}),Math.cos(a)*0.2,0,Math.sin(a)*0.2,1.5,0.35,0.6);arm.rotation.y=-a;star.add(arm);}
   root.add(star);}
  else if(i%3===1){const shell=ell(0.16,std(i%2?"#f7e8d8":"#f2c8d8",{roughness:0.6}),x,0.07,z,1.25,0.55,1);root.add(shell);}
  else{const ur=sph(0.15,std("#2a2a3a",{roughness:0.7}),x,0.13,z);root.add(ur);
   for(let k=0;k<8;k++){const a=k/8*Math.PI*2;const spk=cone(0.018,0.24,std("#3a3a4e"),x+Math.cos(a)*0.16,0.2,z+Math.sin(a)*0.16,5);spk.rotation.z=Math.cos(a)*0.9;root.add(spk);}}}
 for(const sx of[-1,1]){const fg=seagrass(R,1.5);fg.position.set(sx*2.15,0,1.15);root.add(fg);ferns.push(fg);
  const fc=coral(R,sx<0?"#e86a8a":"#f28a4a",0.85);fc.position.set(sx*2.5,0,0.55);root.add(fc);ferns.push(fc);}
 const beetle=new THREE.Group();beetle.position.set(0,2.35,-3.15);beetle.add(lionOctopus());root.add(beetle);
 const head=new THREE.Group();head.position.set(0,3.1,-5.2);root.add(head);
 const halo=mesh(new THREE.TorusGeometry(2.35,0.035,10,72),std("#fff2b8",{emissive:"#ffdf7a",emissiveIntensity:1.5,transparent:true,opacity:0.75}),0,0,0);
 halo.castShadow=false;head.add(halo);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;
  const dot=sph(0.07,std("#ffffff",{emissive:"#bfefff",emissiveIntensity:1.4,transparent:true,opacity:0.85}),Math.cos(a)*2.35,Math.sin(a)*2.35,0);
  dot.castShadow=false;head.add(dot);}
 const antennae=new THREE.Group();root.add(antennae);const legs:THREE.Group[]=[];
 const rayM=std("#dff8ff",{emissive:"#9ae4ff",emissiveIntensity:1.3,transparent:true,opacity:0.10,roughness:0.2});
 for(const [tx,ty,tz] of [[-2.6,2.2,-3.6],[-0.9,2.8,-4.2],[0.9,2.6,-3.8],[2.7,2.1,-3.5]] as [number,number,number][]){
  const g=new THREE.Group();const len=4.6;
  const beam=cyl(0.05,0.34,len,rayM,tx+len*0.14,ty+len*0.44,tz,12);beam.rotation.z=0.30;beam.castShadow=false;g.add(beam);
  antennae.add(g);legs.push(g);}
 const ant=new THREE.Group();ant.position.set(1.95,0,-2.25);ant.add(soleOctopus());root.add(ant);
 const valve=new THREE.Group();valve.position.set(-1.95,0,-2.25);valve.add(snakeOctopus());root.add(valve);
 const droplet=sph(0.11,std("#dff8ff",{transparent:true,opacity:0.55,emissive:"#9ae4ff",emissiveIntensity:1.2,roughness:0.15}),-1.18,2.35,-1.5);
 droplet.castShadow=false;root.add(droplet);
 const reactor=new THREE.Group();reactor.position.set(0,2.0,-2.35);root.add(reactor);
 for(let i=0;i<7;i++){const f=fish("#1246c8","#f2d81e",0.85);
  f.position.set(-1.5+i*0.5,Math.sin(i*1.6)*0.35,(i%3-1)*0.3);f.rotation.y=i<3?0.25:-0.25;reactor.add(f);}
 const steam:THREE.Mesh[]=[];
 for(let i=0;i<12;i++){const f=fish(i%2?"#35a8e8":"#f28a4a",i%2?"#bfe6ff":"#ffe2a8",0.7+R()*0.5);
  const holder=new THREE.Group();holder.add(f);holder.position.set(-8+R()*16,3.6+R()*2.2,-8.5+R()*2.5);
  root.add(holder);steam.push(holder as unknown as THREE.Mesh);}
 const spray=new THREE.Group();spray.position.set(0,1.4,-2.2);root.add(spray);
 for(let i=0;i<46;i++){const s=sph(0.025+R()*0.045,std("#eafcff",{transparent:true,opacity:0.6,emissive:"#9ae4ff",emissiveIntensity:1.4}),-3.4+R()*6.8,R()*2.4,(R()-0.5)*1.4);s.castShadow=false;spray.add(s);}
 const sparks=new THREE.Group();sparks.position.set(0,0.8,-1.6);root.add(sparks);
 for(let i=0;i<22;i++){const s=sph(0.035,std("#fff2b8",{emissive:"#ffb81e",emissiveIntensity:2.2}),-3+R()*6,R()*1.8,(R()-0.5)*1);s.castShadow=false;sparks.add(s);}
 const droplets:THREE.Mesh[]=[];
 for(let i=0;i<10;i++){const d=sph(0.05+R()*0.04,std("#eafcff",{transparent:true,opacity:0.6,emissive:"#9ae4ff",emissiveIntensity:1.3}),-2.6+R()*5.2,0.6+R()*2,-2.4+R());d.castShadow=false;root.add(d);droplets.push(d);}
 const leaves:THREE.Mesh[]=[];
 for(let i=0;i<24;i++){const lf=ell(0.045,std("#bfefff",{transparent:true,opacity:0.8,emissive:"#7ac8e8",emissiveIntensity:0.8}),-4+R()*8,0.4+R()*3.4,-3.4+R()*4.4,1.4,0.5,0.8);lf.castShadow=false;root.add(lf);leaves.push(lf);}
 const lampGlows:THREE.Mesh[]=[];
 for(const [x,y,z] of [[-2.4,0.75,-2.2],[2.45,0.8,-2.1],[-3.8,1.0,-3.6],[3.85,1.05,-3.5]] as [number,number,number][]){
  const anem=new THREE.Group();anem.position.set(x,0,z);
  anem.add(cyl(0.2,0.26,y,std("#e86a8a",{roughness:0.8}),0,y/2,0,14));
  for(let k=0;k<9;k++){const a=k/9*Math.PI*2;
   anem.add(tube([[0,y,0],[Math.cos(a)*0.22,y+0.22,Math.sin(a)*0.22]],0.035,std("#f2a8c8",{roughness:0.7})));}
  root.add(anem);
  const glow=sph(0.1,std("#ffd9ec",{emissive:"#ff9ac8",emissiveIntensity:1.8}),x,y+0.24,z);glow.castShadow=false;root.add(glow);lampGlows.push(glow);}
 const boards:Record<string,THREE.Group>={};
 const mk=(k:string,t:string,sub:string,x:number,y:number,z:number,bg="#06283a",fg="#ffffff",ac="#12c8d8")=>{
  const b=board(t,1.25,0.8,bg,fg,sub,ac);b.position.set(x,y,z);root.add(b);boards[k]=b;};
 mk("hook","3 ANIMALS?!","ONE OCTOPUS",0,3.82,-3.0,"#340e0e","#ffe2a8","#e83a2a");
 mk("because","BECAUSE","COPIES VENOMOUS HUNTERS",0.3,3.72,-3.0,"#06283a","#bfefff","#12c8d8");
 mk("sulawesi","SULAWESI 1998","MUDDY SAND",0,3.77,-3.4,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("lion","LIONFISH?","ARMS = POISON SPINES",0,3.77,-3.0,"#340e0e","#ffb8a8","#e83a2a");
 mk("flat","FLAT FISH?","DEFINITELY REAL?",0.35,3.67,-2.9,"#2a2408","#f7e34a","#f2d81e");
 mk("sole","POISONOUS SOLE","STILL THE OCTOPUS",0.3,3.67,-2.9,"#0c2a34","#bff2ff","#12c8d8");
 mk("leaf","8 ARMS","ONE LEAF SHAPE",0.3,3.67,-2.9,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("snakes","2 SEA SNAKES?","BANDED + VENOMOUS",-0.3,3.67,-2.9,"#1a1a08","#f2d84a","#f2d81e");
 mk("same","SAME OCTOPUS!","6 HIDE, 2 WAVE",-0.3,3.67,-2.9,"#340e0e","#ffe2a8","#e83a2a");
 mk("damsel","DAMSELFISH","ATTACKED IT!",0,3.72,-3.0,"#0a1e4a","#bfe0ff","#356ae8");
 mk("costume","RIGHT COSTUME","PREDATORS BACK AWAY",0,3.72,-3.0,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("verified","15 REPORTED","ONLY 3 VERIFIED",0,3.72,-3.0,"#2a2408","#ffe14d","#f2c84a");
 mk("acting","BRILLIANT ACTING","MUDDY STAGE",0,3.72,-3.0,"#06283a","#bfefff","#12c8d8");
 mk("payoff","3 ANIMALS\n1 OCTOPUS","",0,3.82,-3.0,"#0c2a1a","#c8ffd8","#2ecc71");
 return{beetle,head,antennae,legs,ant,spray,steam,droplets,reactor,valve,droplet,sparks,boards,ferns,leaves,stars,moon,lampGlows};
}
