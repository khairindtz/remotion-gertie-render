// dung-beetle-milkyway Video 163 — savana malam Afrika Selatan 3D penuh ref foto nyata,
// gaya baru claude-3d-animated-shorts: set 3D menyala grade sinematik gelap-hangat.
// Kumbang hitam mengkilap elytra bergaris mendorong bola > badan kaki belakang kepala
// menunduk mundur (ref beetle-ball), topi kardus visor + transparan (ref cap-arena/
// clear-cap), arena lingkaran jalur lurus vs loopy, lengkung Milky Way akasia/quiver
// (ref milkyway-savanna), kubah planetarium + proyektor Zeiss (ref planetarium).
import * as THREE from "three";
const std=(c:string,o:Partial<THREE.MeshStandardMaterialParameters>={})=>new THREE.MeshStandardMaterial({color:c,roughness:0.72,metalness:0.03,...o});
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
 const grp=new THREE.Group();grp.add(box(w+0.12,h+0.12,0.08,std("#5a4020",{roughness:0.85}),0,0,-0.05));
 const p=textPlane(text,w,h,bg,fg,sub,accent);p.position.z=0.01;grp.add(p);
 for(const sx of[-1,1])grp.add(cyl(0.035,0.045,1.0,std("#5a4020"),sx*w*0.38,-h/2-0.45,-0.05,10));return grp;}
function beetleBody(s:number,cap:"none"|"cardboard"|"clear"="none"){
 const g=new THREE.Group();
 const shell=std("#17181f",{roughness:0.28,metalness:0.35});
 const shell2=std("#23242e",{roughness:0.32,metalness:0.3});
 g.add(ell(0.42*s,shell,0,0.42*s,0,1.25,0.82,0.92));
 for(let i=-2;i<=2;i++){
   const gr=mesh(new THREE.TorusGeometry(0.40*s,0.016*s,8,32),std("#3a3d4a",{roughness:0.4,metalness:0.3}),0.02*s,0.44*s,i*0.13*s);
   gr.rotation.y=Math.PI/2;gr.scale.set(1,0.82,1.2);g.add(gr);}
 g.add(ell(0.30*s,shell2,0.48*s,0.46*s,0,1.0,0.85,1.05));
 const head=new THREE.Group();head.position.set(0.78*s,0.34*s,0);head.rotation.z=-0.35;g.add(head);
 head.add(ell(0.20*s,shell,0,0,0,1.15,0.55,1.25));
 for(let i=0;i<5;i++){const t=cone(0.045*s,0.14*s,shell,0.20*s,-0.02*s,(i-2)*0.09*s,8);t.rotation.z=-Math.PI/2;head.add(t);}
 for(const sz of[-1,1]){
   head.add(sph(0.05*s,std("#05060a",{roughness:0.2}),0.08*s,0.08*s,sz*0.16*s));
   head.add(tube([[0.12*s,0.10*s,sz*0.10*s],[0.30*s,0.24*s,sz*0.20*s],[0.42*s,0.30*s,sz*0.26*s]],0.022*s,shell));
   head.add(ell(0.09*s,std("#4a3420",{roughness:0.7}),0.46*s,0.32*s,sz*0.28*s,1.2,0.45,0.8));}
 const legPos:[number,number][]=[[0.55,0.30],[0.15,0.38],[-0.35,0.36]];
 for(const sz of[-1,1])for(let li=0;li<3;li++){
   const [lx,lz]=legPos[li];
   const hip:[number,number,number]=[lx*s,0.34*s,sz*lz*s];
   const knee:[number,number,number]=[(lx+(li===2?-0.28:li===0?0.30:0.05))*s,0.52*s,sz*(lz+0.30)*s];
   const foot:[number,number,number]=[(lx+(li===2?-0.55:li===0?0.55:0.10))*s,0.03*s,sz*(lz+0.42)*s];
   g.add(tube([hip,knee,foot],0.045*s,shell));
   g.add(sph(0.07*s,shell2,...knee));}
 if(cap!=="none"){
   const capM=cap==="cardboard"?std("#8a7a5e",{roughness:0.95}):std("#cfe8f2",{roughness:0.15,transparent:true,opacity:0.45});
   const visor=box(0.95*s,0.05*s,0.72*s,capM,0.62*s,0.82*s,0);visor.rotation.z=-0.18;g.add(visor);
   g.add(box(0.30*s,0.16*s,0.66*s,cap==="cardboard"?std("#e8e2d2",{roughness:0.9}):capM,0.38*s,0.74*s,0));
   if(cap==="cardboard")g.add(box(0.34*s,0.05*s,0.68*s,std("#2a2a32",{roughness:0.8}),0.38*s,0.84*s,0));}
 return g;}
function dungBall(r:number,R:()=>number){
 const g=new THREE.Group();
 g.add(sph(r,std("#7a5a34",{roughness:1}),0,0,0));
 for(let i=0;i<46;i++){
   const th=R()*Math.PI*2,ph=Math.acos(2*R()-1);
   const fleck=ell(0.05+R()*0.07,std(["#9a7a48","#5e4426","#b89a62","#6e7a3a"][i%4],{roughness:1}),
     r*0.97*Math.sin(ph)*Math.cos(th),r*0.97*Math.cos(ph),r*0.97*Math.sin(ph)*Math.sin(th),1.4,0.6,1);
   fleck.castShadow=false;g.add(fleck);}
 for(let i=0;i<16;i++){const th=R()*Math.PI*2,ph=Math.acos(2*R()-1);
   const straw=cyl(0.012,0.012,0.30,std("#d8b86a",{roughness:1}),r*0.95*Math.sin(ph)*Math.cos(th),r*0.95*Math.cos(ph),r*0.95*Math.sin(ph)*Math.sin(th),5);
   straw.rotation.set(R()*3,R()*3,R()*3);straw.castShadow=false;g.add(straw);}
 return g;}
function acacia(s:number,R:()=>number){
 const g=new THREE.Group();const bark=std("#4a3420",{roughness:0.95});
 g.add(tube([[0,0,0],[0.12*s,1.1*s,0],[0.05*s,1.9*s,0]],0.13*s,bark));
 for(const a of[-0.9,-0.45,0,0.45,0.9])
   g.add(tube([[0.05*s,1.85*s,0],[a*1.1*s,2.45*s,(R()-0.5)*0.5*s],[a*1.7*s,2.75*s,(R()-0.5)*0.7*s]],0.06*s,bark));
 for(let i=0;i<7;i++)
   g.add(ell(0.85*s,std(["#3e6e34","#4a7a3a","#355e2e"][i%3],{roughness:0.95}),(i-3)*0.55*s,2.85*s+(i%2)*0.12*s,(R()-0.5)*0.7*s,1.25,0.34,1.05));
 return g;}
function quiverTree(s:number){
 const g=new THREE.Group();const bark=std("#c8a878",{roughness:0.9});
 g.add(cyl(0.20*s,0.30*s,1.5*s,bark,0,0.75*s,0,12));
 for(const a of[-0.7,-0.3,0.25,0.65]){
   g.add(tube([[0,1.4*s,0],[a*0.8*s,2.1*s,0],[a*1.15*s,2.55*s,0]],0.10*s,bark));
   g.add(ell(0.42*s,std("#4a6e3e",{roughness:0.95}),a*1.2*s,2.75*s,0,1,0.85,1));}
 return g;}
export type ForestSet={beetle:THREE.Group;head:THREE.Group;antennae:THREE.Group;legs:THREE.Group[];ant:THREE.Group;
 spray:THREE.Group;steam:THREE.Mesh[];droplets:THREE.Mesh[];reactor:THREE.Group;valve:THREE.Group;droplet:THREE.Mesh;
 sparks:THREE.Group;boards:Record<string,THREE.Group>;ferns:THREE.Group[];leaves:THREE.Mesh[];
 stars:THREE.Points;moon:THREE.Mesh;lampGlows:THREE.Mesh[];};
export type JungleSet=ForestSet;
export function buildJungle(root:THREE.Object3D):ForestSet{
 const R=rng(1632026);
 const cv=document.createElement("canvas");cv.width=64;cv.height=512;const gg=cv.getContext("2d")!;
 const grad=gg.createLinearGradient(0,0,0,512);grad.addColorStop(0,"#101e4a");grad.addColorStop(0.42,"#1c3468");grad.addColorStop(0.72,"#2e5480");grad.addColorStop(0.92,"#a87444");grad.addColorStop(1,"#c89058");
 gg.fillStyle=grad;gg.fillRect(0,0,64,512);const bgTex=new THREE.CanvasTexture(cv);bgTex.colorSpace=THREE.SRGBColorSpace;
 const backdrop=new THREE.Mesh(new THREE.PlaneGeometry(90,44),new THREE.MeshBasicMaterial({map:bgTex,fog:false}));
 backdrop.position.set(0,9,-18);backdrop.castShadow=false;backdrop.receiveShadow=false;root.add(backdrop);
 const starGeo=new THREE.BufferGeometry();const sp:number[]=[];
 for(let i=0;i<420;i++)sp.push(-24+R()*48,3.2+R()*15,-16+R()*3);
 starGeo.setAttribute("position",new THREE.Float32BufferAttribute(sp,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:"#ffffff",size:0.09,fog:false,transparent:true,opacity:0.95}));
 root.add(stars);
 const moon=sph(0.7,std("#fff2c8",{emissive:"#ffdf8a",emissiveIntensity:1.8,roughness:0.4}),6.8,9.2,-15);
 moon.castShadow=false;moon.visible=false;root.add(moon);
 const antennae=new THREE.Group();antennae.position.set(0,7.6,-14.5);antennae.rotation.z=-0.52;root.add(antennae);
 const legs:THREE.Group[]=[];
 const bandM=std("#e8ecff",{emissive:"#b8c4ff",emissiveIntensity:1.5,transparent:true,opacity:0.15,roughness:0.3});
 for(let i=0;i<5;i++){const strip=box(30,1.5-i*0.18,0.1,bandM,0,(i-2)*0.55,0);strip.castShadow=false;strip.receiveShadow=false;antennae.add(strip);}
 for(let c=0;c<4;c++){
   const cl=new THREE.Group();cl.position.set(-9+c*6,(R()-0.5)*1.6,0.2);antennae.add(cl);legs.push(cl);
   for(let i=0;i<60;i++){
     const s=sph(0.05+R()*0.09,std(["#ffffff","#ffe9c8","#c8d8ff","#ffd8e8"][i%4],{emissive:"#d8e2ff",emissiveIntensity:2.2}),(R()-0.5)*7,(R()-0.5)*2.4,(R()-0.5)*0.4);
     s.castShadow=false;s.receiveShadow=false;cl.add(s);}
   const dust=ell(1.6,std("#2a3468",{transparent:true,opacity:0.55,roughness:1}),(R()-0.5)*3,(R()-0.5)*0.8,0.35,2.4,0.35,0.4);
   dust.castShadow=false;cl.add(dust);}
 const floor=mesh(new THREE.CircleGeometry(36,48),std("#b89058",{roughness:0.98}),0,0,-3);
 floor.rotation.x=-Math.PI/2;floor.castShadow=false;root.add(floor);
 const court=mesh(new THREE.CircleGeometry(4.8,44),std("#c8a068",{roughness:0.95}),0,0.015,0.2);
 court.rotation.x=-Math.PI/2;court.scale.set(1.4,0.66,1);court.castShadow=false;root.add(court);
 for(let i=0;i<60;i++){const x=-6+R()*12,z=-3.4+R()*5.4;
  const tile=ell(0.16+R()*0.22,std(["#c8a068","#b89058","#a87e4e","#96703e"][i%4],{roughness:0.98}),x,0.015,z,1.3,0.12,1);
  tile.castShadow=false;root.add(tile);}
 const trail=box(0.16,0.02,4.6,std("#ffe14d",{emissive:"#c8a008",emissiveIntensity:1.2,transparent:true,opacity:0.75}),0.55,0.035,-0.6);
 trail.castShadow=false;root.add(trail);
 for(let i=0;i<9;i++){const dot=sph(0.055,std("#fff2b8",{emissive:"#ffcf5a",emissiveIntensity:1.8}),0.55,0.06,-2.5+i*0.48);dot.castShadow=false;root.add(dot);}
 const beetle=new THREE.Group();beetle.position.set(0,0,-2.75);root.add(beetle);
 const ball=dungBall(0.88,R);ball.position.set(0.62,0.88,0);beetle.add(ball);
 const hero=beetleBody(1.55);hero.position.set(-0.78,0.52,0.15);hero.rotation.z=0.42;hero.rotation.y=-0.25;beetle.add(hero);
 beetle.add(tube([[-0.35,1.05,0.55],[0.05,1.45,0.62],[0.38,1.30,0.55]],0.07,std("#17181f",{roughness:0.3,metalness:0.3})));
 beetle.add(tube([[-0.35,1.05,-0.35],[0.05,1.50,-0.42],[0.40,1.35,-0.38]],0.07,std("#17181f",{roughness:0.3,metalness:0.3})));
 const ring=mesh(new THREE.TorusGeometry(1.95,0.025,10,72),std("#ffe14d",{emissive:"#c8a008",emissiveIntensity:1.1,roughness:0.4}),0.1,1.15,-0.55);
 ring.rotation.x=Math.PI/2.3;ring.castShadow=false;beetle.add(ring);
 const head=new THREE.Group();head.position.set(2.05,0,-2.35);root.add(head);
 const ball2=dungBall(0.62,R);ball2.position.set(0,0.62,0);head.add(ball2);
 const capped=beetleBody(1.05,"cardboard");capped.position.set(-0.18,1.18,0);capped.rotation.y=-0.5;head.add(capped);
 const clearB=beetleBody(0.8,"clear");clearB.position.set(1.05,0.82,0.55);clearB.rotation.y=0.7;head.add(clearB);
 const ball3=dungBall(0.44,R);ball3.position.set(1.25,0.44,0.75);head.add(ball3);
 const ant=new THREE.Group();ant.position.set(-2.15,0,-2.15);root.add(ant);
 ant.add(ell(0.85,std("#6e4e2c",{roughness:1}),0,0.42,0,1.35,0.72,1.1));
 ant.add(ell(0.55,std("#7a5a34",{roughness:1}),0.55,0.62,0.25,1.2,0.8,1));
 ant.add(ell(0.45,std("#5e4426",{roughness:1}),-0.6,0.55,-0.2,1.1,0.75,1));
 for(let i=0;i<22;i++){const f=ell(0.09,std(["#9a7a48","#b89a62","#6e7a3a"][i%3],{roughness:1}),(R()-0.5)*1.7,0.55+R()*0.55,(R()-0.5)*1.1,1.4,0.6,1);f.castShadow=false;ant.add(f);}
 const rival1=beetleBody(0.85);rival1.position.set(0.95,0.28,0.75);rival1.rotation.y=2.6;ant.add(rival1);
 const rival2=beetleBody(0.7);rival2.position.set(-1.05,0.22,0.65);rival2.rotation.y=0.9;ant.add(rival2);
 const rival3=beetleBody(0.6);rival3.position.set(0.15,0.95,-0.35);rival3.rotation.y=-1.2;ant.add(rival3);
 const valve=new THREE.Group();valve.position.set(1.95,0,-0.75);root.add(valve);
 valve.add(cyl(1.05,1.12,0.16,std("#e8d2a8",{roughness:0.95}),0,0.08,0,40));
 const rimA=mesh(new THREE.TorusGeometry(1.06,0.045,10,48),std("#f2ead8",{roughness:0.85}),0,0.17,0);rimA.rotation.x=Math.PI/2;valve.add(rimA);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;
   const tick=box(0.05,0.03,0.18,std("#8a6238"),Math.cos(a)*0.92,0.175,Math.sin(a)*0.92);tick.rotation.y=-a;valve.add(tick);}
 valve.add(tube([[0,0.19,0],[0.45,0.19,0.28],[0.92,0.19,0.55]],0.022,std("#2ecc71",{emissive:"#128a4a",emissiveIntensity:0.9})));
 const loopyPts:[number,number,number][]=[];
 for(let i=0;i<=40;i++){const t=i/40;loopyPts.push([Math.sin(t*14)*0.55*(0.3+t*0.7),0.19,Math.cos(t*11)*0.5*(0.3+t*0.7)-t*0.35]);}
 valve.add(tube(loopyPts,0.02,std("#e83a2a",{emissive:"#a01808",emissiveIntensity:0.8})));
 const miniBall=dungBall(0.16,R);miniBall.position.set(0,0.32,0);valve.add(miniBall);
 const mini=beetleBody(0.34,"cardboard");mini.position.set(-0.28,0.16,0.12);mini.rotation.y=0.8;valve.add(mini);
 const reactor=new THREE.Group();reactor.position.set(0,0,-3.1);root.add(reactor);
 const dome=mesh(new THREE.SphereGeometry(3.1,40,20,0,Math.PI*2,0,Math.PI/2),
   std("#24407e",{roughness:0.6,side:THREE.DoubleSide,emissive:"#16265e",emissiveIntensity:0.55,transparent:true,opacity:0.62}),0,0.55,-0.4);
 dome.castShadow=false;reactor.add(dome);
 for(let i=0;i<90;i++){const th=R()*Math.PI*2,ph=R()*Math.PI*0.46;
   const s=sph(0.028+R()*0.03,std("#ffffff",{emissive:"#d8e2ff",emissiveIntensity:2.4}),
     3.02*Math.sin(ph)*Math.cos(th),0.55+3.02*Math.cos(ph),-0.4+3.02*Math.sin(ph)*Math.sin(th));
   s.castShadow=false;reactor.add(s);}
 for(let i=0;i<42;i++){const t=i/41;
   const s=sph(0.06+R()*0.07,std(["#ffffff","#ffe9c8","#c8d8ff"][i%3],{emissive:"#d8e2ff",emissiveIntensity:2.6}),
     -2.4+t*4.8,2.9-Math.abs(t-0.5)*1.5,-1.15+Math.sin(t*Math.PI)*0.5);
   s.castShadow=false;reactor.add(s);}
 reactor.add(cyl(0.16,0.24,0.85,std("#2a2e3a",{roughness:0.45,metalness:0.5}),0,0.42,0.55,14));
 const projBar=cyl(0.09,0.09,1.15,std("#3a4050",{roughness:0.4,metalness:0.55}),0,1.15,0.55,12);projBar.rotation.z=0.9;reactor.add(projBar);
 for(const sx of[-1,1]){
   reactor.add(sph(0.30,std("#232833",{roughness:0.35,metalness:0.5}),sx*0.48,1.15+sx*0.42,0.55));
   for(let i=0;i<8;i++){const lens=sph(0.045,std("#bfe6ff",{emissive:"#5ac8f2",emissiveIntensity:2.0}),
     sx*0.48+Math.cos(i/8*6.28)*0.26,1.15+sx*0.42+Math.sin(i/8*6.28)*0.26,0.82);lens.castShadow=false;reactor.add(lens);}}
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2;
   const s=sph(0.085,std("#fff2b8",{emissive:"#ffcf5a",emissiveIntensity:2.8}),Math.cos(a)*2.45,2.35+Math.sin(a)*0.85,-1.7);
   s.castShadow=false;reactor.add(s);}
 for(let rI=0;rI<2;rI++)for(let i=0;i<5;i++){
   const seat=new THREE.Group();seat.position.set(-1.9+i*0.95,0,1.15+rI*0.62);reactor.add(seat);
   seat.add(box(0.62,0.14,0.55,std("#2a4a7a",{roughness:0.85}),0,0.42,0));
   seat.add(box(0.62,0.72,0.13,std("#24407e",{roughness:0.85}),0,0.82,0.30));
   seat.add(box(0.55,0.42,0.45,std("#1c3464",{roughness:0.9}),0,0.21,0));}
 const droplet=ell(0.09,std("#ffe9a8",{emissive:"#ffcf5a",emissiveIntensity:2.0}),0,3.1,-2.6,0.7,1.8,0.7);
 droplet.castShadow=false;root.add(droplet);
 const ferns:THREE.Group[]=[];
 const treePos:[number,number,number][]=[[-4.7,-3.4,1.15],[4.8,-3.5,1.2],[-3.6,-4.6,0.9],[3.7,-4.7,0.95],[-6.2,-2.2,1.3],[6.3,-2.3,1.25]];
 treePos.forEach(([x,z,s],i)=>{const t=i%2?quiverTree(s):acacia(s,R);t.position.set(x,0,z);t.rotation.y=R()*0.8-0.4;root.add(t);ferns.push(t);});
 for(let i=0;i<16;i++){const x=-6.5+R()*13,z=-3.8+R()*4.6;if(Math.abs(x)<2.0&&z>-2.2)continue;
  const g=new THREE.Group();g.position.set(x,0,z);
  g.add(ell(0.42,std(["#4a7a3a","#5a8a42","#3e6e34"][i%3],{roughness:0.95}),0,0.34,0,1.25,0.8,1.05));
  g.add(ell(0.30,std("#6a9a4a",{roughness:0.95}),0.32,0.26,0.14,1.1,0.75,1));
  root.add(g);ferns.push(g);}
 for(let i=0;i<150;i++){const x=-7+R()*14,z=-3.6+R()*6.2;if(Math.abs(x)<1.7&&z>-1.5)continue;
  const h=0.22+R()*0.42;const blade=cone(0.03,h,std(["#c8a84a","#a8b84a","#7ab85a","#e0c06a"][i%4],{roughness:0.95}),x,h/2,z,6);
  blade.rotation.z=(R()-0.5)*0.5;blade.castShadow=false;root.add(blade);}
 for(let i=0;i<20;i++){const x=-6.5+R()*13,z=-3.4+R()*5.4;if(Math.abs(x)<1.8&&z>-1.8)continue;
  root.add(ell(0.14+R()*0.2,std(["#a89078","#8a7458","#c0a888"][i%3],{roughness:1}),x,0.10,z,1.3,0.65,1));}
 const steam:THREE.Mesh[]=[];
 for(let i=0;i<12;i++){const s=ell(0.5,std("#c8d4f2",{transparent:true,opacity:0.32,roughness:1}),-8+R()*16,6.2+R()*2.4,-10+R()*3,2.2,0.4,1);
  s.castShadow=false;s.receiveShadow=false;root.add(s);steam.push(s);}
 const spray=new THREE.Group();spray.position.set(0,1.4,-2.0);root.add(spray);
 for(let i=0;i<44;i++){const s=sph(0.026+R()*0.032,std("#ffe9a8",{emissive:"#ffb84a",emissiveIntensity:2.2}),-3.4+R()*6.8,R()*2.0,(R()-0.5)*1.4);s.castShadow=false;spray.add(s);}
 const sparks=new THREE.Group();sparks.position.set(0,0.8,-1.5);root.add(sparks);
 for(let i=0;i<22;i++){const s=sph(0.038,std("#fff2b8",{emissive:"#ffb81e",emissiveIntensity:2.6}),-3+R()*6,R()*1.5,(R()-0.5)*1.0);s.castShadow=false;sparks.add(s);}
 const droplets:THREE.Mesh[]=[];
 for(let i=0;i<9;i++){const d=ell(0.045,std("#d8e6ff",{emissive:"#8ab8ff",emissiveIntensity:1.9}),-3+R()*6,2.6+R()*2.2,-3.4+R()*1.2,0.6,1.9,0.6);d.castShadow=false;root.add(d);droplets.push(d);}
 const leaves:THREE.Mesh[]=[];
 for(let i=0;i<24;i++){const lf=ell(0.04,std("#ffe9a8",{emissive:"#c8982a",emissiveIntensity:1.2,transparent:true,opacity:0.9}),-4+R()*8,0.4+R()*3.0,-3.2+R()*4.2,1.3,0.5,0.8);lf.castShadow=false;root.add(lf);leaves.push(lf);}
 const lampGlows:THREE.Mesh[]=[];
 for(const [x,y,z] of [[-2.5,1.9,-1.7],[2.6,1.9,-1.7],[-3.9,1.5,-3.0],[4.0,1.55,-3.1]] as [number,number,number][]){
  const lamp=sph(0.11,std("#ffd98a",{emissive:"#ffb84a",emissiveIntensity:2.6}),x,y,z);lamp.castShadow=false;root.add(lamp);lampGlows.push(lamp);
  root.add(cyl(0.03,0.04,y,std("#5a4020"),x,y/2,z,8));
  root.add(cone(0.26,0.24,std("#2a4a7a",{roughness:0.7}),x,y+0.16,z,16));}
 const tripod=new THREE.Group();tripod.position.set(-2.9,0,-0.9);tripod.rotation.y=0.5;root.add(tripod);
 for(let i=0;i<3;i++){const a=i/3*Math.PI*2;tripod.add(tube([[0,1.25,0],[Math.cos(a)*0.42,0,Math.sin(a)*0.42]],0.028,std("#2a2e3a",{metalness:0.5,roughness:0.4})));}
 tripod.add(box(0.42,0.28,0.55,std("#232833",{roughness:0.45,metalness:0.4}),0,1.42,0));
 const lensC=cyl(0.085,0.085,0.22,std("#10131c",{roughness:0.3}),0,1.42,0.42,14);lensC.rotation.x=Math.PI/2;tripod.add(lensC);
 const lensG=cyl(0.06,0.06,0.04,std("#5ac8f2",{emissive:"#2a9ad8",emissiveIntensity:1.6}),0,1.42,0.55,14);lensG.rotation.x=Math.PI/2;tripod.add(lensG);
 root.add(box(0.85,0.45,0.55,std("#c85a34",{roughness:0.8}),3.05,0.23,-0.95));
 root.add(box(0.7,0.38,0.48,std("#2a6e8a",{roughness:0.8}),-3.35,0.19,-1.9));
 const boards:Record<string,THREE.Group>={};
 const mk=(k:string,t:string,sub:string,x:number,y:number,z:number,bg="#0c1e3e",fg="#ffffff",ac="#e8a81e")=>{
  const b=board(t,1.25,0.8,bg,fg,sub,ac);b.position.set(x,y,z);root.add(b);boards[k]=b;};
 mk("milkyway","MILKY WAY\nNAVIGATOR!","",0,3.55,-2.8,"#0c1e3e","#ffe9a8","#5ac8f2");
 mk("because","BECAUSE","STRAIGHT, NO MOON",0.42,3.15,-2.8,"#0c2a4a","#bfe6ff","#35a8ff");
 mk("rivals","ESCAPE THE\nRIVALS!","",0,3.5,-3.05,"#340e0e","#ffb8a8","#e83a2a");
 mk("backward","BACKWARD!","HIND LEGS DRIVE",0,3.42,-2.8,"#2a1e08","#ffe2a8");
 mk("straight","STRAIGHT\nESCAPE","",0,3.42,-2.8,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("moonless","NO MOON","STILL ON COURSE",0,3.42,-2.8,"#0c1e3e","#d8e6ff","#8ab8ff");
 mk("caps","CARDBOARD\nCAPS","",0,3.42,-2.8,"#2a1e08","#ffe2a8");
 mk("loopy","LOOPY\nPATHS!","",0.05,3.42,-2.7,"#340e0e","#ffb8a8","#e83a2a");
 mk("clearcap","CLEAR CAP","NO CHANGE",0,3.42,-2.8,"#0c2a34","#bff2ff","#12c8d8");
 mk("onestar","ONE STAR?","",0,3.42,-2.8,"#2a2408","#f7e34a","#f2d81e");
 mk("planetarium","PLANETARIUM","SKIES ON / OFF",0,3.55,-2.9,"#141e4e","#d8e6ff","#8ab8ff");
 mk("band","MILKY WAY\nBAND ONLY","",0,3.55,-2.9,"#0c1e3e","#ffe9a8","#5ac8f2");
 mk("18stars","18 STARS","NOT ENOUGH",0.05,3.5,-2.9,"#340e0e","#ffb8a8","#e83a2a");
 mk("first","FIRST EVER\nDOCUMENTED","",0,3.5,-2.85,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("payoff","STRAIGHT UNDER\nTHE MILKY WAY","",0,3.55,-2.8,"#0c1e3e","#ffe9a8","#5ac8f2");
 return{beetle,head,antennae,legs,ant,spray,steam,droplets,reactor,valve,droplet,sparks,boards,ferns,leaves,stars,moon,lampGlows};
}
