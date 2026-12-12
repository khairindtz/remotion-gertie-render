// tu-youyou Video 154 — lab 1969 + teks kuno 3D penuh ref foto nyata:
// gulungan Ge Hong (kolom vertikal + segel merah), sweet wormwood Artemisia
// annua (daun pakis terbagi + kuncup bulat), labu Erlenmeyer, bench lab +
// mikroskop, nyamuk Anopheles (kaki belang perut merah), panci rebus gagal
// vs ekstrak dingin eter, sel darah + parasit, medali Nobel.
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
 const fs=Math.min(cv.width/(Math.max(...lines.map(l=>l.length))*0.60),cv.height/(lines.length+(sub?1.4:0.6)));
 g.font=`900 ${fs}px Arial, sans-serif`;
 lines.forEach((l,i)=>g.fillText(l,cv.width/2,cv.height*(sub?0.42:0.55)+(i-(lines.length-1)/2)*fs*1.08));
 if(sub){g.font=`700 ${fs*0.42}px Arial, sans-serif`;g.fillStyle=accent;g.fillText(sub,cv.width/2,cv.height*0.82);}
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.castShadow=false;return m;}
function board(text:string,w:number,h:number,bg:string,fg:string,sub="",accent="#e8a81e"){
 const grp=new THREE.Group();grp.add(box(w+0.12,h+0.12,0.08,std("#5a4020",{roughness:0.85}),0,0,-0.05));
 const p=textPlane(text,w,h,bg,fg,sub,accent);p.position.z=0.01;grp.add(p);
 for(const sx of[-1,1])grp.add(cyl(0.035,0.045,1.0,std("#5a4020"),sx*w*0.38,-h/2-0.45,-0.05,10));return grp;}
function scrollTex(){
 const cv=document.createElement("canvas");cv.width=512;cv.height=640;const g=cv.getContext("2d")!;
 g.fillStyle="#f2e4c4";g.fillRect(0,0,512,640);
 g.fillStyle="#e8d8ae";for(let i=0;i<40;i++)g.fillRect(Math.random()*512,Math.random()*640,30,8);
 g.strokeStyle="#8a6a42";g.lineWidth=3;g.strokeRect(14,14,484,612);
 const chars="青蒿治瘧熱往來寒熱諸瘧方藥草本經方葛洪肘後備急";
 g.fillStyle="#2a2018";g.font="700 34px serif";g.textAlign="center";g.textBaseline="middle";
 for(let col=0;col<8;col++)for(let row=0;row<13;row++)g.fillText(chars[(col*13+row)%chars.length],452-col*58,62+row*44);
 g.strokeStyle="#b8a878";g.lineWidth=1;
 for(let col=0;col<=8;col++){g.beginPath();g.moveTo(481-col*58,24);g.lineTo(481-col*58,616);g.stroke();}
 g.fillStyle="#c8323a";g.fillRect(36,500,64,64);g.fillRect(36,420,48,48);
 g.fillStyle="#f7ecd2";g.font="700 30px serif";g.fillText("印",68,534);g.fillText("方",60,446);
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;return tex;}
function wormwood(h:number,R:()=>number){
 const g=new THREE.Group();const stemM=std("#5a7a3a",{roughness:0.9});
 for(let sI=0;sI<5;sI++){const lean=(R()-0.5)*0.7,x0=(R()-0.5)*0.3;
  g.add(tube([[x0,0,0],[x0+lean*0.4,h*0.55,(R()-0.5)*0.2],[x0+lean,h,(R()-0.5)*0.3]],0.022,stemM));
  for(let i=0;i<9;i++){const t=0.25+i*0.085,y=h*t,x=x0+lean*t;
   for(const sx of[-1,1]){
    const leaf=ell(0.16,std(i%2?"#4a9a4a":"#5ab85a",{roughness:0.85}),x+sx*0.17,y,(R()-0.5)*0.12,1.5,0.32,0.7);
    leaf.rotation.z=sx*-0.55;g.add(leaf);
    const leaf2=ell(0.11,std("#6ac86a",{roughness:0.85}),x+sx*0.3,y+0.07,0.05,1.4,0.3,0.6);
    leaf2.rotation.z=sx*-0.9;g.add(leaf2);}}
  for(let i=0;i<7;i++)g.add(sph(0.045,std("#e8d84a",{roughness:0.7}),x0+lean+(R()-0.5)*0.3,h-0.12+R()*0.22,(R()-0.5)*0.25));}
 return g;}
function flask(s:number,liquid:string,fill=0.45){
 const g=new THREE.Group();const glass=std("#cfe8f2",{transparent:true,opacity:0.38,roughness:0.12,metalness:0.05});
 const body=cone(0.34*s,0.62*s,glass,0,0.31*s,0,24);body.castShadow=false;g.add(body);
 g.add(cyl(0.11*s,0.11*s,0.34*s,glass,0,0.76*s,0,18));
 const rim=mesh(new THREE.TorusGeometry(0.12*s,0.025*s,8,20),glass,0,0.93*s,0);rim.rotation.x=Math.PI/2;g.add(rim);
 const liq=cone(0.34*s*(0.35+fill*0.6),0.62*s*fill,std(liquid,{transparent:true,opacity:0.88,roughness:0.25,emissive:liquid,emissiveIntensity:0.25}),0,0.62*s*fill/2+0.02,0,24);
 liq.castShadow=false;g.add(liq);
 g.add(cyl(0.13*s,0.13*s,0.07*s,std("#f7f2df",{roughness:0.8}),0,0.97*s,0,14));return g;}
function bottle(s:number,col:string){
 const g=new THREE.Group();
 g.add(cyl(0.13*s,0.14*s,0.5*s,std(col,{transparent:true,opacity:0.85,roughness:0.3}),0,0.25*s,0,16));
 g.add(cyl(0.055*s,0.09*s,0.18*s,std(col,{transparent:true,opacity:0.85,roughness:0.3}),0,0.58*s,0,12));
 g.add(cyl(0.06*s,0.06*s,0.06*s,std("#5a4020"),0,0.69*s,0,12));
 g.add(box(0.17*s,0.2*s,0.02,std("#f7ecd2",{roughness:0.9}),0,0.27*s,0.135*s));return g;}
function bookStack(R:()=>number){
 const g=new THREE.Group();const cols=["#c8323a","#2a6ea8","#2a8a5a","#e8a81e","#7a4a8a","#a85a34"];
 for(let i=0;i<6;i++){const b=box(0.34+R()*0.12,0.075,0.46,std(cols[i%6],{roughness:0.8}),(R()-0.5)*0.06,0.04+i*0.08,(R()-0.5)*0.05);
  b.rotation.y=(R()-0.5)*0.35;g.add(b);
  g.add(box(0.3,0.055,0.42,std("#f7ecd2",{roughness:0.95}),b.position.x+0.02,b.position.y,b.position.z));}
 return g;}
export type ForestSet={beetle:THREE.Group;head:THREE.Group;antennae:THREE.Group;legs:THREE.Group[];ant:THREE.Group;
 spray:THREE.Group;steam:THREE.Mesh[];droplets:THREE.Mesh[];reactor:THREE.Group;valve:THREE.Group;droplet:THREE.Mesh;
 sparks:THREE.Group;boards:Record<string,THREE.Group>;ferns:THREE.Group[];leaves:THREE.Mesh[];
 stars:THREE.Points;moon:THREE.Mesh;lampGlows:THREE.Mesh[];};
export type JungleSet=ForestSet;
export function buildJungle(root:THREE.Object3D):ForestSet{
 const R=rng(1542026);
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
 const floor=mesh(new THREE.CircleGeometry(36,48),std("#c8a878",{roughness:0.95}),0,0,-3);
 floor.rotation.x=-Math.PI/2;floor.castShadow=false;root.add(floor);
 const court=mesh(new THREE.CircleGeometry(4.8,44),std("#5aa894",{roughness:0.9}),0,0.015,0.4);
 court.rotation.x=-Math.PI/2;court.scale.set(1.4,0.66,1);court.castShadow=false;root.add(court);
 for(let i=0;i<40;i++){const x=-4.8+R()*9.6,z=-2.8+R()*4.8;
  const tile=box(0.4+R()*0.35,0.025,0.32+R()*0.3,std(["#d8bc8c","#7ab8a4","#c8a878"][i%3],{roughness:0.95}),x,0.03,z);
  tile.rotation.y=R()*0.6;tile.castShadow=false;root.add(tile);}
 const wall=new THREE.Group();wall.position.set(0,0,-6.4);root.add(wall);
 wall.add(box(15,6.4,0.3,std("#f2e4c8",{roughness:0.92}),0,3.2,-0.4));
 wall.add(box(15,0.5,0.34,std("#2a8a7a",{roughness:0.8}),0,0.25,-0.38));
 for(let i=0;i<5;i++){const x=-5.6+i*2.8;
  wall.add(box(2.0,2.6,0.12,std("#bfe6ff",{emissive:"#7ac8f2",emissiveIntensity:0.55,roughness:0.2}),x,4.3,-0.2));
  wall.add(box(2.14,0.12,0.16,std("#5a6a72",{roughness:0.7}),x,5.64,-0.18));
  wall.add(box(2.14,0.12,0.16,std("#5a6a72",{roughness:0.7}),x,2.96,-0.18));
  wall.add(box(0.1,2.6,0.16,std("#5a6a72",{roughness:0.7}),x,4.3,-0.18));}
 for(const sx of[-1,1]){
  const shelf=new THREE.Group();shelf.position.set(sx*4.1,0,-4.6);shelf.rotation.y=sx*-0.18;root.add(shelf);
  for(const px of[-1.15,1.15])shelf.add(box(0.12,3.6,0.55,std("#7a5226",{roughness:0.9}),px,1.8,0));
  for(let rI=0;rI<4;rI++){shelf.add(box(2.5,0.09,0.6,std("#8a6238",{roughness:0.9}),0,0.45+rI*0.92,0));
   for(let i=0;i<6;i++){const x=-1.0+i*0.4;
    if(sx<0){const b=bottle(0.85,["#35a8c8","#e86a8a","#5ac86a","#e8a81e","#8a6ae8","#c8323a"][(i+rI)%6]);b.position.set(x,0.5+rI*0.92,0);shelf.add(b);}
    else if(i%2===0){const sc=cyl(0.075,0.075,0.62,std("#f2e4c4",{roughness:0.9}),x,0.58+rI*0.92,0,12);sc.rotation.z=Math.PI/2;shelf.add(sc);
     const band=cyl(0.08,0.08,0.06,std("#c8323a"),x,0.58+rI*0.92,0,12);band.rotation.z=Math.PI/2;shelf.add(band);}
    else shelf.add(box(0.16,0.52,0.38,std(["#c8323a","#2a6ea8","#2a8a5a"][i%3],{roughness:0.85}),x,0.76+rI*0.92,0));}}}
 for(const sx of[-1,1]){
  const bench=new THREE.Group();bench.position.set(sx*2.9,0,-2.5);bench.rotation.y=sx*-0.22;root.add(bench);
  bench.add(box(2.6,0.12,0.95,std("#e8e2d2",{roughness:0.6}),0,0.95,0));
  bench.add(box(2.5,0.85,0.85,std("#2a7a6e",{roughness:0.8}),0,0.45,0));
  for(let i=0;i<3;i++)bench.add(box(0.7,0.55,0.04,std("#1e5e54",{roughness:0.8}),-0.8+i*0.8,0.45,0.45));
  const f1=flask(1.05,sx<0?"#35c86a":"#35a8e8");f1.position.set(-0.85,1.01,0.05);bench.add(f1);
  const f2=flask(0.8,"#e8a81e",0.6);f2.position.set(-0.25,1.01,-0.15);bench.add(f2);
  for(let i=0;i<5;i++){const tt=cyl(0.045,0.045,0.42,std("#cfe8f2",{transparent:true,opacity:0.45,roughness:0.15}),0.35+i*0.14,1.22,0.18,10);
   tt.castShadow=false;bench.add(tt);
   bench.add(cyl(0.04,0.04,0.2,std(["#e83a6a","#35c86a","#35a8e8","#e8a81e","#8a6ae8"][i],{transparent:true,opacity:0.9}),0.35+i*0.14,1.11,0.18,10));}
  bench.add(box(0.85,0.07,0.3,std("#7a5226"),0.62,1.05,0.18));
  const mic=new THREE.Group();mic.position.set(1.0,1.01,-0.1);bench.add(mic);
  mic.add(box(0.34,0.07,0.24,std("#2a343c",{roughness:0.5,metalness:0.4}),0,0.04,0));
  const arm=cyl(0.035,0.045,0.55,std("#2a343c",{metalness:0.4,roughness:0.5}),-0.08,0.32,0,10);arm.rotation.z=0.35;mic.add(arm);
  const tubeM=cyl(0.05,0.06,0.5,std("#3a4a56",{metalness:0.5,roughness:0.4}),0.06,0.48,0,12);tubeM.rotation.z=0.5;mic.add(tubeM);
  mic.add(box(0.3,0.04,0.26,std("#4a5a66",{metalness:0.4}),0.02,0.18,0));}
 const ferns:THREE.Group[]=[];
 const potPos:[number,number,number][]=[[-4.3,-1.6,1.9],[-3.5,-0.6,1.5],[4.4,-1.5,1.8],[3.6,-0.5,1.4],[-5.0,-3.4,2.2],[5.1,-3.5,2.1]];
 for(const [x,z,h] of potPos){const g=new THREE.Group();g.position.set(x,0,z);
  g.add(cyl(0.34,0.26,0.5,std("#c86a3a",{roughness:0.85}),0,0.25,0,16));
  g.add(cyl(0.37,0.37,0.1,std("#a85a34",{roughness:0.85}),0,0.52,0,16));
  const w=wormwood(h,R);w.position.y=0.55;g.add(w);root.add(g);ferns.push(g);}
 for(let i=0;i<16;i++){const x=-6+R()*12,z=-3.6+R()*5;if(Math.abs(x)<1.7&&z>-1.4)continue;
  const g=new THREE.Group();g.position.set(x,0,z);g.add(bookStack(R));root.add(g);ferns.push(g);}
 for(let i=0;i<90;i++){const x=-6.5+R()*13,z=-3.2+R()*5.6;if(Math.abs(x)<1.7&&z>-1.4)continue;
  const h=0.2+R()*0.3;const blade=cone(0.026,h,std(i%3?"#5ab85a":"#8ac84a",{roughness:0.9}),x,h/2,z,6);
  blade.rotation.z=(R()-0.5)*0.45;blade.castShadow=false;root.add(blade);}
 const beetle=new THREE.Group();beetle.position.set(0,2.3,-4.55);root.add(beetle);
 const scroll=new THREE.Mesh(new THREE.PlaneGeometry(2.5,3.1),new THREE.MeshStandardMaterial({map:scrollTex(),roughness:0.9,side:THREE.DoubleSide}));
 scroll.castShadow=true;beetle.add(scroll);
 for(const sy of[-1,1]){const rod=cyl(0.09,0.09,2.85,std("#7a4a26",{roughness:0.8}),0,sy*1.62,0,14);
  rod.rotation.z=Math.PI/2;beetle.add(rod);
  for(const sx of[-1,1])beetle.add(sph(0.13,std("#e8a81e",{roughness:0.4,emissive:"#8a5a08",emissiveIntensity:0.4}),sx*1.48,sy*1.62,0));}
 const heroHerb=wormwood(1.7,R);heroHerb.position.set(-1.75,-2.3,0.55);beetle.add(heroHerb);
 beetle.add(cyl(0.36,0.28,0.52,std("#c86a3a",{roughness:0.85}),-1.75,-2.05,0.55,16));
 const ring=mesh(new THREE.TorusGeometry(1.7,0.022,10,64),std("#ffe14d",{emissive:"#c8a008",emissiveIntensity:1.1,roughness:0.4}),0,0,-0.15);
 ring.rotation.x=Math.PI/2.25;ring.position.z=-0.35;ring.castShadow=false;beetle.add(ring);
 const head=new THREE.Group();head.position.set(2.7,4.55,-4.9);root.add(head);
 const vial=flask(1.7,"#7ae88a",0.62);vial.position.y=-0.85;head.add(vial);
 const glow=sph(0.5,std("#b8ffc8",{emissive:"#4ae86a",emissiveIntensity:1.8,transparent:true,opacity:0.5}),0,-0.25,-0.2);
 glow.castShadow=false;head.add(glow);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;
  const mol=sph(0.11,std(i%2?"#35a8e8":"#e83a6a",{roughness:0.35,emissive:i%2?"#126a9a":"#9a1440",emissiveIntensity:0.7}),Math.cos(a)*0.95,Math.sin(a)*0.95,0);
  mol.castShadow=false;head.add(mol);
  const bond=cyl(0.025,0.025,0.95,std("#e8e2d2"),Math.cos(a)*0.48,Math.sin(a)*0.48,0,8);
  bond.rotation.z=a-Math.PI/2;bond.castShadow=false;head.add(bond);}
 const antennae=new THREE.Group();root.add(antennae);const legs:THREE.Group[]=[];
 const vaporM=std("#bfeaff",{emissive:"#5ac8f2",emissiveIntensity:1.4,transparent:true,opacity:0.06,roughness:0.2});
 for(const [tx,ty,tz] of [[-1.45,1.5,-2.6],[1.4,2.2,-2.5],[0,3.4,-3.4],[-0.7,1.9,-2.9]] as [number,number,number][]){
  const g=new THREE.Group();const len=3.4;
  const beam=cyl(0.018,0.03,len,vaporM,tx+len*0.16,ty+len*0.42,tz,10);beam.rotation.z=0.38;beam.castShadow=false;g.add(beam);
  const beam2=cyl(0.014,0.024,len*0.9,vaporM,tx+0.24+len*0.16,ty+len*0.42,tz+0.1,8);beam2.rotation.z=0.38;beam2.castShadow=false;g.add(beam2);
  antennae.add(g);legs.push(g);}
 const ant=new THREE.Group();ant.position.set(1.18,0,-1.25);root.add(ant);
 ant.add(cyl(0.55,0.62,0.5,std("#3a4a56",{metalness:0.5,roughness:0.45}),0,0.62,0,24));
 ant.add(cyl(0.58,0.58,0.09,std("#2a343c",{metalness:0.5,roughness:0.45}),0,0.9,0,24));
 const soup=cyl(0.5,0.5,0.06,std("#8a6a3a",{roughness:0.35,emissive:"#5a3a08",emissiveIntensity:0.4}),0,0.93,0,24);
 soup.castShadow=false;ant.add(soup);
 for(let i=0;i<9;i++){const b=sph(0.05+R()*0.05,std("#f2e4c4",{transparent:true,opacity:0.85}),(R()-0.5)*0.75,0.98+R()*0.1,(R()-0.5)*0.75);b.castShadow=false;ant.add(b);}
 for(const sx of[-1,1]){const hd=mesh(new THREE.TorusGeometry(0.16,0.035,8,20),std("#2a343c",{metalness:0.5}),sx*0.62,0.72,0);hd.rotation.y=Math.PI/2;ant.add(hd);}
 ant.add(cyl(0.42,0.5,0.34,std("#c8323a",{roughness:0.6}),0,0.18,0,20));
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2;
  const fl=cone(0.09,0.34,std("#ff9a2a",{emissive:"#e86a08",emissiveIntensity:2.2,transparent:true,opacity:0.92}),Math.cos(a)*0.3,0.42,Math.sin(a)*0.3,10);
  fl.castShadow=false;ant.add(fl);}
 const herbIn=wormwood(0.8,R);herbIn.position.set(0.15,0.9,0);herbIn.rotation.z=0.5;ant.add(herbIn);
 const valve=new THREE.Group();valve.position.set(-1.18,0,-1.5);root.add(valve);
 valve.add(box(1.15,0.14,0.9,std("#7a5226",{roughness:0.9}),0,0.07,0));
 const bigFlask=flask(1.85,"#7ae88a",0.55);bigFlask.position.set(-0.18,0.14,0);valve.add(bigFlask);
 const cond=cyl(0.09,0.09,1.25,std("#cfe8f2",{transparent:true,opacity:0.45,roughness:0.15}),0.42,1.55,0,14);
 cond.rotation.z=0.85;cond.castShadow=false;valve.add(cond);
 const condIn=cyl(0.045,0.045,1.15,std("#35c86a",{transparent:true,opacity:0.85,emissive:"#128a4a",emissiveIntensity:0.7}),0.42,1.55,0,10);
 condIn.rotation.z=0.85;condIn.castShadow=false;valve.add(condIn);
 const recv=flask(0.95,"#7ae88a",0.7);recv.position.set(0.78,0.14,0.1);valve.add(recv);
 for(let i=0;i<8;i++){const ice=box(0.16,0.16,0.16,std("#dff4ff",{transparent:true,opacity:0.85,roughness:0.2,emissive:"#8ac8e8",emissiveIntensity:0.5}),-0.55+R()*0.8,0.2+R()*0.25,0.42+R()*0.2);
  ice.rotation.set(R(),R(),R());ice.castShadow=false;valve.add(ice);}
 valve.add(cyl(0.035,0.045,1.5,std("#5a6a72",{metalness:0.5}),0.05,0.9,-0.32,10));
 const droplet=ell(0.09,std("#7ae88a",{emissive:"#2ecc71",emissiveIntensity:2.2}),-1.18,2.35,-1.5,0.75,1.7,0.75);
 droplet.castShadow=false;root.add(droplet);
 const reactor=new THREE.Group();reactor.position.set(0,1.55,-2.2);root.add(reactor);
 reactor.add(ell(0.95,std("#e83a4a",{roughness:0.45,emissive:"#8a1220",emissiveIntensity:0.45}),0,0,0,1.25,1,0.42));
 reactor.add(ell(0.55,std("#f28a96",{roughness:0.6}),0,0,0.3,1.25,1,0.3));
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2;
  const par=ell(0.14,std("#7a2a8a",{roughness:0.5,emissive:"#4a1260",emissiveIntensity:0.8}),Math.cos(a)*0.62,Math.sin(a)*0.5,0.42,1.3,0.8,0.6);
  par.castShadow=false;reactor.add(par);}
 reactor.add(sph(0.2,std("#5a1a6e",{emissive:"#3a0a4e",emissiveIntensity:0.9}),0,0,0.45));
 for(const rz of[0.7,-0.7]){const cr=box(1.5,0.16,0.06,std("#2ecc71",{emissive:"#128a4a",emissiveIntensity:1.2}),0,0,0.62);
  cr.rotation.z=rz;cr.castShadow=false;reactor.add(cr);}
 const moz=new THREE.Group();moz.position.set(3.55,2.5,-3.6);moz.rotation.y=-0.5;root.add(moz);
 const mozM=std("#6a5a42",{roughness:0.8});
 const abdomen=ell(0.32,std("#c8323a",{roughness:0.55,emissive:"#7a1220",emissiveIntensity:0.4}),0.55,-0.12,0,2.1,0.75,0.75);
 abdomen.rotation.z=-0.35;moz.add(abdomen);
 for(let i=0;i<5;i++){const seg=mesh(new THREE.TorusGeometry(0.2-i*0.018,0.028,8,20),std("#3a2c1c"),0.28+i*0.17,-0.04-i*0.06,0);
  seg.rotation.y=Math.PI/2;seg.rotation.x=0.35;moz.add(seg);}
 moz.add(ell(0.3,mozM,-0.15,0.08,0,1.25,1,1));moz.add(sph(0.19,mozM,-0.55,0.18,0));
 for(const sz of[-1,1])moz.add(sph(0.09,std("#1a1410",{roughness:0.3}),-0.66,0.26,sz*0.11));
 const prob=cyl(0.016,0.03,0.85,std("#2a2018"),-1.0,-0.05,0,8);prob.rotation.z=1.15;moz.add(prob);
 for(const sz of[-1,1]){
  const wing=ell(0.5,std("#dff4ff",{transparent:true,opacity:0.42,roughness:0.15}),0.15,0.42,sz*0.42,1.9,0.14,0.62);
  wing.rotation.set(sz*0.5,sz*-0.4,0.35);wing.castShadow=false;moz.add(wing);
  for(let lI=0;lI<3;lI++){const hipX=-0.3+lI*0.28;
   moz.add(tube([[hipX,-0.12,sz*0.18],[hipX-0.25+lI*0.2,-0.75,sz*0.75],[hipX-0.5+lI*0.45,-1.45,sz*0.95]],0.028,mozM));
   for(let bI=0;bI<3;bI++)moz.add(sph(0.045,std("#f2e4c4"),hipX-0.18-bI*0.14+lI*0.18,-0.55-bI*0.36,sz*(0.6+bI*0.15)));}}
 const medal=new THREE.Group();medal.position.set(-3.6,3.15,-4.2);root.add(medal);
 const disc=cyl(0.62,0.62,0.12,std("#f2c84a",{metalness:0.75,roughness:0.3,emissive:"#8a5a08",emissiveIntensity:0.55}),0,0,0,36);
 disc.rotation.x=Math.PI/2;medal.add(disc);
 const discIn=cyl(0.46,0.46,0.14,std("#ffe14d",{metalness:0.7,roughness:0.35,emissive:"#a87a08",emissiveIntensity:0.5}),0,0,0.01,36);
 discIn.rotation.x=Math.PI/2;medal.add(discIn);
 medal.add(sph(0.2,std("#e8a81e",{metalness:0.7,roughness:0.35}),0,0.05,0.1));
 medal.add(box(0.42,0.85,0.05,std("#2a6ea8",{roughness:0.8}),0,0.95,-0.05));
 medal.add(box(0.14,0.85,0.055,std("#ffe14d",{roughness:0.8}),0,0.95,-0.04));
 for(let i=0;i<9;i++){const x=-2.6+i*0.65,z=-0.95+Math.sin(i*1.4)*0.18;
  root.add(cyl(0.06,0.085,0.22,std(i%2?"#c8323a":"#2a8a7a",{roughness:0.7}),x,0.15,z,10));
  root.add(sph(0.05,std("#7ae88a",{emissive:"#2ecc71",emissiveIntensity:0.8}),x,0.27,z));}
 const bs1=bookStack(R);bs1.position.set(-2.2,0,0.6);root.add(bs1);
 const bs2=bookStack(R);bs2.position.set(2.35,0,0.8);root.add(bs2);
 for(const [x,z] of [[-2.65,0.15],[2.8,0.3],[-3.2,-0.85],[3.25,-1.0]] as [number,number][]){
  const b=bottle(1.25,["#35a8c8","#5ac86a","#e8a81e","#e86a8a"][Math.floor(R()*4)]);b.position.set(x,0,z);root.add(b);}
 const steam:THREE.Mesh[]=[];
 for(let i=0;i<14;i++){const s=ell(0.42,std("#ffffff",{transparent:true,opacity:0.55,roughness:1}),-7+R()*14,5.8+R()*1.8,-9+R()*3,1.5,0.42,1);
  s.castShadow=false;root.add(s);steam.push(s);}
 const spray=new THREE.Group();spray.position.set(0,1.6,-2.2);root.add(spray);
 for(let i=0;i<42;i++){const s=sph(0.026+R()*0.032,std("#b8ffc8",{emissive:"#4ae86a",emissiveIntensity:2.2}),-3.2+R()*6.4,R()*1.9,(R()-0.5)*1.2);s.castShadow=false;spray.add(s);}
 const sparks=new THREE.Group();sparks.position.set(0,0.7,-1.6);root.add(sparks);
 for(let i=0;i<20;i++){const s=sph(0.038,std("#fff2b8",{emissive:"#ffb81e",emissiveIntensity:2.6}),-2.8+R()*5.6,R()*1.3,(R()-0.5)*0.9);s.castShadow=false;sparks.add(s);}
 const droplets:THREE.Mesh[]=[];
 for(let i=0;i<9;i++){const d=ell(0.05,std("#7ae88a",{emissive:"#2ecc71",emissiveIntensity:1.8}),-2.4+R()*4.8,0.8+R()*1.6,-2.2+R()*0.8,0.8,1.5,0.8);d.castShadow=false;root.add(d);droplets.push(d);}
 const leaves:THREE.Mesh[]=[];
 for(let i=0;i<24;i++){const lf=ell(0.045,std("#5ab85a",{transparent:true,opacity:0.85}),-4+R()*8,0.4+R()*3.4,-3.2+R()*4.2,1.5,0.35,0.8);lf.castShadow=false;root.add(lf);leaves.push(lf);}
 const lampGlows:THREE.Mesh[]=[];
 for(const [x,y,z] of [[-2.2,2.2,-2.0],[2.2,2.2,-2.0],[-3.6,1.7,-3.4],[3.7,1.75,-3.5]] as [number,number,number][]){
  const lamp=sph(0.1,std("#ffd98a",{emissive:"#ffb84a",emissiveIntensity:2.2}),x,y,z);lamp.castShadow=false;root.add(lamp);lampGlows.push(lamp);
  root.add(cyl(0.03,0.04,y,std("#5a6a72",{metalness:0.4}),x,y/2,z,8));
  root.add(cone(0.24,0.22,std("#2a8a7a",{roughness:0.6}),x,y+0.14,z,16));}
 const boards:Record<string,THREE.Group>={};
 const mk=(k:string,t:string,sub:string,x:number,y:number,z:number,bg="#2a1e08",fg="#ffffff",ac="#e8a81e")=>{
  const b=board(t,1.2,0.78,bg,fg,sub,ac);b.position.set(x,y,z);root.add(b);boards[k]=b;};
 mk("recipe","1,600-YEAR\nOLD RECIPE!","",0,3.45,-2.75,"#340e0e","#ffe2a8","#e83a2a");
 mk("because","BECAUSE","BOILING KILLED IT",0.42,3.3,-2.75,"#0c2a4a","#bfe6ff","#35a8ff");
 mk("lab1969","CHINA 1969","MALARIA WINS?",0,3.4,-3.1,"#2a1e08","#ffe2a8");
 mk("gehong","GE HONG","SWEET WORMWOOD",-0.1,3.3,-2.75,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("folklore","FOLKLORE?","OR REAL CURE?",0.05,3.25,-2.6,"#2a2408","#f7e34a","#f2d81e");
 mk("boiled","BOILED...","IT FAILED",-0.05,3.25,-2.6,"#340e0e","#ffb8a8","#e83a2a");
 mk("heat","THE HEAT","BROKE IT APART",0,3.3,-2.75,"#340e0e","#ffb8a8","#e83a2a");
 mk("cold","EXTRACT\nCOLD + ETHER!","",-0.05,3.35,-2.75,"#0c2a34","#bff2ff","#12c8d8");
 mk("hundred","100%","PARASITES GONE",0,3.3,-2.75,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("selftest","TESTED ON","HERSELF FIRST",0.05,3.25,-2.75);
 mk("artemisinin","ARTEMISININ","21 RECOVERED",-0.1,3.3,-2.75,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("nobel","NOBEL 2015","NO DOCTORATE",0.1,3.3,-2.75,"#2a2408","#ffe14d","#f2c84a");
 mk("millions","MILLIONS","SAVED",0,3.35,-2.85,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("payoff","ONE OLD RECIPE\nMILLIONS SAVED","",0,3.4,-2.75,"#0c2a1a","#c8ffd8","#2ecc71");
 return{beetle,head,antennae,legs,ant,spray,steam,droplets,reactor,valve,droplet,sparks,boards,ferns,leaves,stars,moon,lampGlows};
}
