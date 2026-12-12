// eratosthenes Video 153 — Mesir kuno 3D penuh ref foto nyata: perpustakaan
// Aleksandria (kolom Serapeum), mercusuar Pharos bertingkat, Nil + felucca
// layar segitiga Aswan, obelisk granit, sumur Syene, tongkat gnomon +
// bayangan, sinar matahari sejajar, bola Bumi (diagram Eratosthenes).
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
 g.fillStyle=fg;textAlignFix(g);const lines=text.split("\n");
 const fs=Math.min(cv.width/(Math.max(...lines.map(l=>l.length))*0.60),cv.height/(lines.length+(sub?1.4:0.6)));
 g.font=`900 ${fs}px Arial, sans-serif`;
 lines.forEach((l,i)=>g.fillText(l,cv.width/2,cv.height*(sub?0.42:0.55)+(i-(lines.length-1)/2)*fs*1.08));
 if(sub){g.font=`700 ${fs*0.42}px Arial, sans-serif`;g.fillStyle=accent;g.fillText(sub,cv.width/2,cv.height*0.82);}
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.castShadow=false;return m;}
function textAlignFix(g:CanvasRenderingContext2D){g.textAlign="center";g.textBaseline="middle";}
function board(text:string,w:number,h:number,bg:string,fg:string,sub="",accent="#e8a81e"){
 const grp=new THREE.Group();grp.add(box(w+0.12,h+0.12,0.08,std("#5a4020",{roughness:0.85}),0,0,-0.05));
 const p=textPlane(text,w,h,bg,fg,sub,accent);p.position.z=0.01;grp.add(p);
 for(const sx of[-1,1])grp.add(cyl(0.035,0.045,1.0,std("#5a4020"),sx*w*0.38,-h/2-0.45,-0.05,10));return grp;}
function column(h:number,r:number,m:THREE.Material){
 const g=new THREE.Group();
 g.add(box(r*2.6,0.16,r*2.6,m,0,0.08,0));
 g.add(cyl(r*0.92,r,h,m,0,h/2+0.16,0,18));
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;g.add(cyl(r*0.16,r*0.16,h*0.96,std("#c8a878",{roughness:0.8}),Math.cos(a)*r*0.95,h/2+0.16,Math.sin(a)*r*0.95,6));}
 g.add(box(r*2.7,0.18,r*2.7,m,0,h+0.25,0));
 g.add(cyl(r*1.25,r*0.95,0.22,m,0,h+0.08,0,18));
 return g;}
function palm(h:number,R:()=>number){
 const g=new THREE.Group();const trunkM=std("#8a6a42",{roughness:0.95});
 let x=0,y=0;const lean=(R()-0.5)*0.35;
 for(let i=0;i<6;i++){const seg=cyl(0.09-i*0.008,0.11-i*0.008,h/6,trunkM,x,y+h/12,0,10);seg.rotation.z=lean*0.4;g.add(seg);x+=lean*h/6;y+=h/6;}
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;
  const fr=tube([[x,y,0],[x+Math.cos(a)*0.75,y+0.42,Math.sin(a)*0.75],[x+Math.cos(a)*1.35,y-0.05,Math.sin(a)*1.35]],0.045,std(i%2?"#2e8a4a":"#3aa85a",{roughness:0.85}));g.add(fr);}
 for(let i=0;i<5;i++)g.add(sph(0.09,std("#c86a1e",{roughness:0.7}),x+(R()-0.5)*0.3,y-0.12,(R()-0.5)*0.3));
 return g;}
function scrollStack(R:()=>number){
 const g=new THREE.Group();const pap=std("#f2e4c4",{roughness:0.9});
 for(let i=0;i<7;i++){const s=cyl(0.055,0.055,0.62,pap,(R()-0.5)*0.25,0.07+Math.floor(i/3)*0.11,(R()-0.5)*0.2,12);
  s.rotation.z=Math.PI/2;s.rotation.y=(R()-0.5)*0.5;g.add(s);
  const band=cyl(0.06,0.06,0.05,std("#c8323a",{roughness:0.7}),s.position.x,s.position.y,s.position.z,12);band.rotation.z=Math.PI/2;g.add(band);}
 return g;}
function amphora(s:number,col:string){
 const g=new THREE.Group();const m=std(col,{roughness:0.75});
 g.add(ell(0.24*s,m,0,0.34*s,0,1,1.35,1));
 g.add(cyl(0.09*s,0.13*s,0.3*s,m,0,0.78*s,0,14));
 const rim=mesh(new THREE.TorusGeometry(0.11*s,0.03*s,8,20),m,0,0.93*s,0);rim.rotation.x=Math.PI/2;g.add(rim);
 for(const sx of[-1,1])g.add(tube([[sx*0.1*s,0.85*s,0],[sx*0.3*s,0.68*s,0],[sx*0.22*s,0.45*s,0]],0.03*s,m));
 g.add(cyl(0.12*s,0.16*s,0.08*s,m,0,0.04*s,0,14));
 return g;}
export type ForestSet={beetle:THREE.Group;head:THREE.Group;antennae:THREE.Group;legs:THREE.Group[];ant:THREE.Group;
 spray:THREE.Group;steam:THREE.Mesh[];droplets:THREE.Mesh[];reactor:THREE.Group;valve:THREE.Group;droplet:THREE.Mesh;
 sparks:THREE.Group;boards:Record<string,THREE.Group>;ferns:THREE.Group[];leaves:THREE.Mesh[];
 stars:THREE.Points;moon:THREE.Mesh;lampGlows:THREE.Mesh[];};
export type JungleSet=ForestSet;
export function buildJungle(root:THREE.Object3D):ForestSet{
 const R=rng(1532026);
 const cv=document.createElement("canvas");cv.width=64;cv.height=512;const gg=cv.getContext("2d")!;
 const grad=gg.createLinearGradient(0,0,0,512);grad.addColorStop(0,"#2e7bd8");grad.addColorStop(0.5,"#7ac2f2");grad.addColorStop(0.82,"#ffe2a8");grad.addColorStop(1,"#f7c878");
 gg.fillStyle=grad;gg.fillRect(0,0,64,512);const bgTex=new THREE.CanvasTexture(cv);bgTex.colorSpace=THREE.SRGBColorSpace;
 const backdrop=new THREE.Mesh(new THREE.PlaneGeometry(90,44),new THREE.MeshBasicMaterial({map:bgTex,fog:false}));
 backdrop.position.set(0,9,-18);backdrop.castShadow=false;backdrop.receiveShadow=false;root.add(backdrop);
 const starGeo=new THREE.BufferGeometry();const sp:number[]=[];
 for(let i=0;i<60;i++)sp.push(-22+R()*44,6+R()*12,-16+R()*3);
 starGeo.setAttribute("position",new THREE.Float32BufferAttribute(sp,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:"#ffffff",size:0.06,fog:false,transparent:true,opacity:0.5}));
 root.add(stars);
 const moon=sph(0.7,std("#fff2c8",{emissive:"#ffdf8a",emissiveIntensity:1.6,roughness:0.4}),6.8,9.2,-15);
 moon.castShadow=false;root.add(moon);
 // tanah pasir + halaman batu
 const floor=mesh(new THREE.CircleGeometry(36,48),std("#e8c88a",{roughness:0.98}),0,0,-3);
 floor.rotation.x=-Math.PI/2;floor.castShadow=false;root.add(floor);
 const court=mesh(new THREE.CircleGeometry(4.8,44),std("#d8b078",{roughness:0.92}),0,0.015,0.4);
 court.rotation.x=-Math.PI/2;court.scale.set(1.4,0.66,1);court.castShadow=false;root.add(court);
 for(let i=0;i<36;i++){const x=-4.6+R()*9.2,z=-2.6+R()*4.6;
  const tile=box(0.55+R()*0.5,0.025,0.45+R()*0.4,std(["#e2bc82","#cfa96e","#e8cc96"][i%3],{roughness:0.95}),x,0.03,z);
  tile.rotation.y=R()*0.6;tile.castShadow=false;root.add(tile);}
 // bukit pasir jauh
 for(let i=0;i<9;i++){const x=-14+i*3.6+R(),z=-11-R()*3,h=1.6+R()*1.8;
  const dune=ell(2.6,std(i%2?"#eac98e":"#dfba7c",{roughness:1,flatShading:true}),x,0,z,1.5,h/2.6,0.8);root.add(dune);}
 // perpustakaan: kolonnade + pedimen + rak gulungan
 const stone=std("#e6d2a8",{roughness:0.85}),stone2=std("#d8bc8c",{roughness:0.88});
 const lib=new THREE.Group();lib.position.set(-2.9,0,-5.2);root.add(lib);
 lib.add(box(4.6,0.35,1.6,stone2,0,0.17,0));
 lib.add(box(4.3,3.4,0.35,std("#c8a878",{roughness:0.9}),0,2.05,-0.65));
 for(let i=0;i<5;i++){const c=column(3.1,0.21,stone);c.position.set(-1.85+i*0.925,0.35,0.35);lib.add(c);}
 lib.add(box(4.7,0.34,1.7,stone,0,3.85,0));
 const ped=cone(2.55,0.95,stone2,0,4.5,-0.1,4);ped.rotation.y=Math.PI/4;ped.scale.set(1.35,1,0.42);lib.add(ped);
 lib.add(sph(0.24,std("#e8a81e",{emissive:"#a86a08",emissiveIntensity:0.5,roughness:0.4}),0,4.35,0.45));
 for(let rI=0;rI<3;rI++)for(let i=0;i<8;i++){
  const s=cyl(0.07,0.07,0.5,std(["#f2e4c4","#e8d8b0","#f7ecd2"][i%3],{roughness:0.9}),-1.55+i*0.44,1.15+rI*0.72,-0.42,10);
  s.rotation.x=Math.PI/2;lib.add(s);}
 for(let rI=0;rI<3;rI++)lib.add(box(3.7,0.07,0.3,std("#7a5226",{roughness:0.9}),0,0.92+rI*0.72,-0.42));
 // mercusuar Pharos bertingkat (ref Thiersch)
 const ph=new THREE.Group();ph.position.set(4.15,0,-7.6);root.add(ph);
 ph.add(box(1.9,0.5,1.9,stone2,0,0.25,0));
 ph.add(box(1.35,2.6,1.35,stone,0,1.8,0));
 for(let i=0;i<8;i++)ph.add(box(0.16,0.3,0.06,std("#3a4a5a",{roughness:0.6}),-0.45+(i%3)*0.45,1.0+Math.floor(i/3)*0.8,0.69));
 ph.add(box(1.6,0.28,1.6,stone2,0,3.25,0));
 const oct=cyl(0.52,0.62,1.5,stone,0,4.15,0,8);ph.add(oct);
 ph.add(cyl(0.72,0.72,0.2,stone2,0,5.0,0,16));
 ph.add(cyl(0.34,0.44,0.9,stone,0,5.55,0,12));
 const fire=cone(0.3,0.85,std("#ff9a2a",{emissive:"#e86a08",emissiveIntensity:2.2,transparent:true,opacity:0.9}),0,6.45,0,12);
 fire.castShadow=false;ph.add(fire);
 ph.add(sph(0.17,std("#2a6ea8",{roughness:0.5}),0,6.05,0.42));
 // Nil + felucca layar segitiga (ref Aswan)
 const nile=mesh(new THREE.CircleGeometry(4.6,44),std("#1e8ac8",{roughness:0.16,metalness:0.08,emissive:"#0a4a72",emissiveIntensity:0.5}),4.6,0.06,-3.4);
 nile.rotation.x=-Math.PI/2;nile.scale.set(1.25,0.6,1);nile.castShadow=false;root.add(nile);
 for(let i=0;i<18;i++){const rip=mesh(new THREE.TorusGeometry(0.1+R()*0.22,0.013,6,24),std("#bfeaff",{transparent:true,opacity:0.7,emissive:"#7ac8f2",emissiveIntensity:0.7}),2.2+R()*4.6,0.1,-4.6+R()*2.4);
  rip.rotation.x=Math.PI/2;rip.scale.set(1.8,1,1);rip.castShadow=false;root.add(rip);}
 const fel=new THREE.Group();fel.position.set(3.35,0.1,-3.15);fel.rotation.y=-0.35;root.add(fel);
 const hull=ell(0.85,std("#7a4a26",{roughness:0.8}),0,0.16,0,1.5,0.34,0.42);fel.add(hull);
 fel.add(box(2.0,0.09,0.5,std("#a8793e",{roughness:0.85}),0,0.34,0));
 fel.add(cyl(0.035,0.045,2.5,std("#5a4020"),-0.15,1.55,0,8));
 const yard=cyl(0.028,0.028,2.7,std("#5a4020"),0.25,1.95,0,8);yard.rotation.z=0.72;fel.add(yard);
 const sailShape=new THREE.Shape();sailShape.moveTo(-0.15,0.45);sailShape.lineTo(-0.15,2.75);sailShape.lineTo(1.35,0.6);sailShape.closePath();
 const sail=new THREE.Mesh(new THREE.ShapeGeometry(sailShape),new THREE.MeshStandardMaterial({color:"#fff6e2",roughness:0.85,side:THREE.DoubleSide}));
 sail.castShadow=true;fel.add(sail);
 // obelisk granit Syene (ref Aswan)
 const ob=new THREE.Group();ob.position.set(2.75,0,-2.15);root.add(ob);
 ob.add(box(0.72,0.4,0.72,stone2,0,0.2,0));
 const shaft=box(0.42,2.9,0.42,std("#b8a894",{roughness:0.7,flatShading:true}),0,1.85,0);ob.add(shaft);
 const pyr=cone(0.34,0.5,std("#e8a81e",{emissive:"#8a5a08",emissiveIntensity:0.45,roughness:0.4,flatShading:true}),0,3.55,0,4);
 pyr.rotation.y=Math.PI/4;ob.add(pyr);
 for(let i=0;i<5;i++)ob.add(box(0.2,0.07,0.03,std("#6a5a42",{roughness:0.8}),0,0.9+i*0.5,0.23));
 // palem + batu + rumput kering (ferns sway)
 const ferns:THREE.Group[]=[];
 const palmPos:[number,number,number][]=[[-4.3,-2.6,3.4],[-3.6,-1.4,2.7],[4.5,-1.7,3.1],[-5.1,-4.2,3.9],[5.4,-4.6,3.6],[-1.9,-4.9,2.9]];
 for(const [x,z,h] of palmPos){const p=palm(h,R);p.position.set(x,0,z);root.add(p);ferns.push(p);}
 for(let i=0;i<30;i++){const x=-6.5+R()*13,z=-4.8+R()*6.6;if(Math.abs(x)<1.6&&z>-1.5&&z<1.7)continue;
  const g=new THREE.Group();g.position.set(x,0,z);
  const r=ell(0.32,std(["#c8a878","#b89868","#d8bc8c"][i%3],{roughness:0.95,flatShading:true}),0,0.13,0,1.35,0.6,1.05);
  r.rotation.y=R()*3;g.add(r);root.add(g);ferns.push(g);}
 for(let i=0;i<110;i++){const x=-6.5+R()*13,z=-3.4+R()*6;if(Math.abs(x)<1.6&&z>-1.4)continue;
  const h=0.22+R()*0.34;const blade=cone(0.026,h,std(i%3?"#c8a84a":"#8aa84a",{roughness:0.9}),x,h/2,z,6);
  blade.rotation.z=(R()-0.5)*0.45;blade.castShadow=false;root.add(blade);}
 // bola Bumi raksasa (beetle) + benua
 const beetle=new THREE.Group();beetle.position.set(0,2.3,-4.7);root.add(beetle);
 const earth=sph(1.28,std("#1e7bd8",{roughness:0.42,emissive:"#0a3a72",emissiveIntensity:0.35}),0,0,0);
 beetle.add(earth);
 const contM=std("#3aa85a",{roughness:0.8}),contM2=std("#e8c878",{roughness:0.85});
 const conts:[number,number,number,number][]=[[-0.55,0.55,1.18,0.5],[0.35,0.15,1.32,0.42],[0.75,-0.55,1.12,0.36],[-0.85,-0.35,1.05,0.4],[0.05,0.95,1.0,0.34],[-0.25,-0.85,1.08,0.3]];
 conts.forEach(([x,y,z,s],i)=>{const c=ell(s,i%2?contM2:contM,x,y,z,1.25,0.8,0.42);c.lookAt(x*3,y*3,z*3);beetle.add(c);});
 for(let i=0;i<10;i++){const a=R()*Math.PI*2,y=(R()-0.5)*2.0;
  const cl=ell(0.3,std("#ffffff",{transparent:true,opacity:0.85,roughness:1}),Math.cos(a)*1.2,y*0.9,Math.sin(a)*1.2,1.1,0.35,0.55);
  cl.castShadow=false;beetle.add(cl);}
 const ring=mesh(new THREE.TorusGeometry(1.46,0.035,10,64),std("#ffe14d",{emissive:"#c8a008",emissiveIntensity:1.1,roughness:0.4}),0,0,0);
 ring.rotation.x=Math.PI/2.25;ring.castShadow=false;beetle.add(ring);
 // matahari (head) + sinar sejajar (antennae/legs)
 const head=new THREE.Group();head.position.set(2.85,4.85,-5.2);root.add(head);
 const sunBall=sph(0.62,std("#ffd94a",{emissive:"#ffb81e",emissiveIntensity:2.6,roughness:0.3}),0,0,0);
 sunBall.castShadow=false;head.add(sunBall);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;
  const ray=cone(0.09,0.62,std("#ffcf3a",{emissive:"#e8a008",emissiveIntensity:1.8,transparent:true,opacity:0.9}),Math.cos(a)*0.92,Math.sin(a)*0.92,0,8);
  ray.rotation.z=a-Math.PI/2;ray.castShadow=false;head.add(ray);}
 const antennae=new THREE.Group();root.add(antennae);
 const legs:THREE.Group[]=[];
 const rayM=std("#ffe98a",{emissive:"#ffcf3a",emissiveIntensity:2.0,transparent:true,opacity:0.34,roughness:0.2});
 // sinar sejajar miring sama: dari atas-kanan ke dua tongkat + sumur
 const rayTargets:[number,number,number][]=[[-1.55,0.75,-1.6],[1.45,2.15,-1.2],[0,3.3,-3.4],[-0.8,1.4,-2.4]];
 for(const [tx,ty,tz] of rayTargets){
  const g=new THREE.Group();
  const len=3.9;const beam=cyl(0.022,0.034,len,rayM,tx+len*0.19,ty+len*0.44,tz,10);
  beam.rotation.z=0.42;beam.castShadow=false;g.add(beam);
  const beam2=cyl(0.018,0.03,len*0.92,rayM,tx+0.22+len*0.19,ty+len*0.44,tz+0.1,8);
  beam2.rotation.z=0.42;beam2.castShadow=false;g.add(beam2);
  antennae.add(g);legs.push(g);}
 // tongkat gnomon Aleksandria + bayangan (ant)
 const ant=new THREE.Group();ant.position.set(1.28,0,-1.15);root.add(ant);
 ant.add(cyl(0.34,0.42,0.18,stone2,0,0.09,0,20));
 ant.add(cyl(0.045,0.06,2.15,std("#6a4a26",{roughness:0.8}),0,1.22,0,12));
 ant.add(sph(0.11,std("#e8a81e",{emissive:"#8a5a08",emissiveIntensity:0.6,roughness:0.4}),0,2.36,0));
 const shadowWedge=box(0.34,0.02,1.25,std("#4a3a26",{transparent:true,opacity:0.55,roughness:1}),-0.32,0.035,0.42);
 shadowWedge.rotation.y=0.5;shadowWedge.castShadow=false;ant.add(shadowWedge);
 const arc=mesh(new THREE.TorusGeometry(0.62,0.028,8,32,0.9),std("#e83a2a",{emissive:"#a81408",emissiveIntensity:0.9}),0,1.75,0.12);
 arc.rotation.z=2.25;arc.castShadow=false;ant.add(arc);
 // sumur Syene (valve) + tongkat tanpa bayangan
 const valve=new THREE.Group();valve.position.set(-1.32,0,-1.55);root.add(valve);
 valve.add(cyl(0.62,0.72,0.78,stone2,0,0.39,0,22));
 valve.add(cyl(0.5,0.5,0.1,std("#2a2018",{roughness:1}),0,0.72,0,22));
 const water=cyl(0.46,0.46,0.05,std("#35c8e8",{emissive:"#128ab8",emissiveIntensity:1.3,roughness:0.15}),0,0.62,0,22);
 water.castShadow=false;valve.add(water);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;
  valve.add(box(0.3,0.22,0.16,stone,Math.cos(a)*0.64,0.82,Math.sin(a)*0.64));}
 valve.add(cyl(0.04,0.055,1.7,std("#6a4a26",{roughness:0.8}),0.95,0.85,0.25,12));
 valve.add(sph(0.09,std("#e8a81e",{emissive:"#8a5a08",emissiveIntensity:0.6}),0.95,1.76,0.25));
 valve.add(cyl(0.3,0.36,0.14,stone2,0.95,0.07,0.25,18));
 const droplet=ell(0.09,std("#ffe14d",{emissive:"#ffb81e",emissiveIntensity:2.2}),-1.32,2.2,-1.55,0.75,1.7,0.75);
 droplet.castShadow=false;root.add(droplet);
 // geometri wedge (reactor): irisan lingkaran + sudut pusat
 const reactor=new THREE.Group();reactor.position.set(0,1.5,-2.15);root.add(reactor);
 const wedgeShape=new THREE.Shape();wedgeShape.moveTo(0,-0.85);
 wedgeShape.absarc(0,-0.85,1.55,Math.PI/2-0.42,Math.PI/2+0.42,false);wedgeShape.lineTo(0,-0.85);
 const wedge=new THREE.Mesh(new THREE.ShapeGeometry(wedgeShape),
  new THREE.MeshStandardMaterial({color:"#ffe9b8",transparent:true,opacity:0.88,roughness:0.7,side:THREE.DoubleSide}));
 wedge.castShadow=false;reactor.add(wedge);
 reactor.add(sph(0.09,std("#e83a2a",{emissive:"#a81408",emissiveIntensity:1.0}),0,-0.85,0.06));
 for(const sx of[-1,1]){
  const stick=cyl(0.03,0.04,0.85,std("#6a4a26"),sx*0.6,0.95,0.06,10);stick.rotation.z=-sx*0.4;reactor.add(stick);
  const beam=cyl(0.025,0.035,1.5,rayM,sx*0.6+0.32,1.75,0.06,8);beam.rotation.z=0.42;beam.castShadow=false;reactor.add(beam);}
 const arc2=mesh(new THREE.TorusGeometry(0.42,0.03,8,32,0.84),std("#e83a2a",{emissive:"#a81408",emissiveIntensity:1.0}),0,-0.85,0.08);
 arc2.rotation.z=Math.PI/2-0.42;arc2.castShadow=false;reactor.add(arc2);
 // penanda langkah surveyor + gulungan + amphora
 for(let i=0;i<9;i++){const x=-2.6+i*0.65,z=-0.95+Math.sin(i*1.4)*0.18;
  const mk2=cyl(0.06,0.085,0.22,std(i%2?"#c8323a":"#2a6ea8",{roughness:0.7}),x,0.15,z,10);root.add(mk2);
  root.add(sph(0.05,std("#ffe14d",{emissive:"#c8a008",emissiveIntensity:0.8}),x,0.27,z));}
 const sc1=scrollStack(R);sc1.position.set(-2.15,0,0.55);root.add(sc1);
 const sc2=scrollStack(R);sc2.position.set(2.3,0,0.75);root.add(sc2);
 const sc3=scrollStack(R);sc3.position.set(-0.95,0,-2.7);root.add(sc3);
 for(const [x,z,s,c] of [[-2.6,0.1,1,"#c86a3a"],[2.75,0.25,0.85,"#a85a34"],[-3.15,-0.9,0.9,"#c88a4a"],[3.2,-1.05,1.05,"#b86a3a"]] as [number,number,number,string][]){
  const a=amphora(s,c);a.position.set(x,0,z);root.add(a);}
 // awan (steam) + debu emas (spray/sparks/leaves/droplets)
 const steam:THREE.Mesh[]=[];
 for(let i=0;i<14;i++){
  const s=ell(0.42,std("#ffffff",{transparent:true,opacity:0.62,roughness:1}),-7+R()*14,5.6+R()*2.0,-10+R()*3,1.5,0.42,1);
  s.castShadow=false;root.add(s);steam.push(s);}
 const spray=new THREE.Group();spray.position.set(0,1.6,-2.2);root.add(spray);
 for(let i=0;i<42;i++){const s=sph(0.026+R()*0.032,std("#ffe98a",{emissive:"#ffcf3a",emissiveIntensity:2.4}),-3.2+R()*6.4,R()*1.9,(R()-0.5)*1.2);s.castShadow=false;spray.add(s);}
 const sparks=new THREE.Group();sparks.position.set(0,0.7,-1.6);root.add(sparks);
 for(let i=0;i<20;i++){const s=sph(0.038,std("#fff2b8",{emissive:"#ffb81e",emissiveIntensity:2.6}),-2.8+R()*5.6,R()*1.3,(R()-0.5)*0.9);s.castShadow=false;sparks.add(s);}
 const droplets:THREE.Mesh[]=[];
 for(let i=0;i<9;i++){const d=ell(0.05,std("#ffe14d",{emissive:"#ffb81e",emissiveIntensity:1.8}),-2.4+R()*4.8,0.8+R()*1.6,-2.2+R()*0.8,0.8,1.5,0.8);d.castShadow=false;root.add(d);droplets.push(d);}
 const leaves:THREE.Mesh[]=[];
 for(let i=0;i<24;i++){const lf=ell(0.04,std("#d8b86a",{transparent:true,opacity:0.8}),-4+R()*8,0.4+R()*3.4,-3.2+R()*4.2,1.4,0.4,1);lf.castShadow=false;root.add(lf);leaves.push(lf);}
 const lampGlows:THREE.Mesh[]=[];
 for(const [x,y,z] of [[-2.2,1.6,-1.9],[2.2,1.6,-1.9],[-3.4,1.2,-3.2],[3.5,1.25,-3.3]] as [number,number,number][]){
  const lamp=sph(0.09,std("#ffd98a",{emissive:"#ffb84a",emissiveIntensity:2.2}),x,y,z);lamp.castShadow=false;root.add(lamp);lampGlows.push(lamp);
  root.add(cyl(0.03,0.04,y,std("#5a4020",{roughness:0.9}),x,y/2,z,8));}
 const boards:Record<string,THREE.Group>={};
 const mk=(k:string,t:string,sub:string,x:number,y:number,z:number,bg="#2a1e08",fg="#ffffff",ac="#e8a81e")=>{
  const b=board(t,1.55,0.92,bg,fg,sub,ac);b.position.set(x,y,z);root.add(b);boards[k]=b;};
 mk("onestick","ONE STICK","WHOLE EARTH",0,3.05,-2.7);
 mk("because","BECAUSE","ROUND EARTH",0,3.05,-2.7,"#0c2a4a","#bfe6ff","#35a8ff");
 mk("alexandria","ALEXANDRIA","240 BC",0,3.15,-3.1,"#2a1e08","#ffe2a8");
 mk("well","SYENE WELL","SUN STRAIGHT DOWN",0,3.0,-2.7,"#0c2a34","#bff2ff","#12c8d8");
 mk("noshadow","NO SHADOW","AT SYENE",1.0,2.85,-2.4,"#2a2408","#f7e34a","#f2d81e");
 mk("shadow","SHADOW!","AT ALEXANDRIA",-1.0,2.85,-2.4);
 mk("deg72","7.2 DEGREES","SHADOW LEAN",0,3.05,-2.7,"#340e0e","#ffb8a8","#e83a2a");
 mk("fiftieth","1 / 50","OF A CIRCLE",0,3.05,-2.7,"#0c2a4a","#bfe6ff","#35a8ff");
 mk("stadia5000","5,000 STADIA","PACED STEP BY STEP",0,3.0,-2.7);
 mk("x50","x 50","250,000 STADIA",0,3.05,-2.7,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("km40000","40,000 KM","REMARKABLY CLOSE",0,3.05,-2.7,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("debated","DEBATED","STADION LENGTH",0,3.0,-2.7,"#2a1030","#e8c8ff","#b86ae8");
 mk("parallel","PARALLEL RAYS","CURVED EARTH",0,3.1,-2.9,"#0c2a4a","#bfe6ff","#35a8ff");
 mk("payoff","ONE STICK","THE WHOLE EARTH",0,3.05,-2.7,"#0c2a1a","#c8ffd8","#2ecc71");
 return{beetle,head,antennae,legs,ant,spray,steam,droplets,reactor,valve,droplet,sparks,boards,ferns,leaves,stars,moon,lampGlows};
}
