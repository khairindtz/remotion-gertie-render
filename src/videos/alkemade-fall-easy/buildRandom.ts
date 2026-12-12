// alkemade-fall Video 160 — langit malam Jerman 1944 + hutan pinus salju 3D penuh ref foto nyata:
// Lancaster 4 mesin sayap rendah twin-fin turret ekor kaca (ref PA474 + rear turret Duxford),
// pinus batang coklat kanopi hijau gelap berlapis salju (ref pine-snow/pine-forest),
// chest parachute pack khaki (ref RAF Museum), sertifikat kertas + cap.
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
 const grp=new THREE.Group();grp.add(box(w+0.12,h+0.12,0.08,std("#2a3a4a",{roughness:0.85}),0,0,-0.05));
 const p=textPlane(text,w,h,bg,fg,sub,accent);p.position.z=0.01;grp.add(p);
 for(const sx of[-1,1])grp.add(cyl(0.035,0.045,1.0,std("#2a3a4a"),sx*w*0.38,-h/2-0.45,-0.05,10));return grp;}
function pine(R:()=>number,h:number){
 const g=new THREE.Group();
 g.add(cyl(0.09*h*0.14+0.05,0.13*h*0.14+0.07,h*0.34,std("#5a3a26",{roughness:0.95}),0,h*0.17,0,10));
 const greens=["#14402e","#1a5a3c","#0f3527","#20684a"];
 for(let i=0;i<4;i++){const t=i/3,rr=h*0.30*(1-t*0.62),y=h*(0.30+t*0.52);
  g.add(cone(rr,h*0.34,std(greens[i%4],{roughness:0.9}),0,y,0,14));
  const cap=cone(rr*0.82,h*0.20,std("#eef6ff",{roughness:0.85}),0,y+h*0.075,0,14);cap.castShadow=false;g.add(cap);}
 // ranting lentur bersalju menjulur
 for(let i=0;i<3;i++){const a=R()*Math.PI*2,y=h*(0.35+R()*0.4),len=h*(0.22+R()*0.15);
  g.add(tube([[0,y,0],[Math.cos(a)*len*0.6,y-0.08,Math.sin(a)*len*0.6],[Math.cos(a)*len,y-0.22,Math.sin(a)*len]],0.035,std("#4a3220",{roughness:0.95})));
  const sn=ell(0.16,std("#f2f8ff",{roughness:0.9}),Math.cos(a)*len*0.8,y-0.10,Math.sin(a)*len*0.8,1.6,0.35,0.8);sn.castShadow=false;g.add(sn);}
 return g;}
function flame(s:number){
 const g=new THREE.Group();
 const cols:[string,string,number][]=[["#e83a1e","#c81e08",1],["#f2761e","#e85a08",0.72],["#ffb81e","#ff9a08",0.46],["#ffe98a","#ffd84a",0.26]];
 cols.forEach(([c,e,k],i)=>{const f=cone(0.30*s*k,1.15*s*k,std(c,{emissive:e,emissiveIntensity:2.4,transparent:true,opacity:0.92,roughness:0.4}),0,0.5*s*k,0,12);
  f.rotation.z=(i-1.5)*0.14;f.castShadow=false;g.add(f);});
 return g;}
function lancaster(){
 const g=new THREE.Group();
 const camo=std("#3d4c33",{roughness:0.6,metalness:0.15}),dark=std("#1c1e22",{roughness:0.6,metalness:0.15});
 const glass=std("#9fd4e8",{roughness:0.15,metalness:0.3,transparent:true,opacity:0.75,emissive:"#3a6a8a",emissiveIntensity:0.5});
 // fuselage along +x (nose right), tail left with rear turret dome
 const body=cyl(0.40,0.30,3.7,camo,0,0,0,24);body.rotation.z=Math.PI/2;g.add(body);
 g.add(ell(0.40,dark,0,-0.16,0,4.4,0.62,0.92));
 g.add(ell(0.34,camo,1.82,0.02,0,1.0,0.92,0.92)); // nose
 const noseTurret=sph(0.24,glass,2.02,0.10,0);g.add(noseTurret);
 g.add(ell(0.30,glass,1.25,0.34,0,1.5,0.62,0.85)); // cockpit canopy
 const rearTurret=sph(0.30,glass,-1.95,0.05,0);g.add(rearTurret); // FN.20 rear turret (ref Duxford)
 for(const sz of[-1,1]){const gun=cyl(0.022,0.022,0.55,dark,-2.28,0.12,sz*0.10,8);gun.rotation.z=Math.PI/2-0.25;g.add(gun);}
 // main wing (span z) + 4 engines with props
 const wing=box(1.05,0.13,5.4,camo,0.25,-0.08,0);g.add(wing);
 for(const z of[-2.05,-0.85,0.85,2.05]){
  const nac=cyl(0.21,0.17,1.25,dark,0.35,-0.16,z,18);nac.rotation.z=Math.PI/2;g.add(nac);
  const prop=mesh(new THREE.CircleGeometry(0.44,28),std("#d8e2ea",{transparent:true,opacity:0.28,roughness:0.3,side:THREE.DoubleSide}),1.02,-0.16,z);
  prop.rotation.y=Math.PI/2;prop.castShadow=false;g.add(prop);
  const spin=cone(0.11,0.30,std("#c8a83a",{roughness:0.4}),1.05,-0.16,z,12);spin.rotation.z=-Math.PI/2;g.add(spin);}
 // tailplane + twin oval fins (Lancaster signature)
 g.add(box(0.62,0.09,2.1,camo,-1.72,0.10,0));
 for(const sz of[-1,1]){const fin=ell(0.34,camo,-1.78,0.42,sz*1.0,1.15,1.25,0.16);g.add(fin);
  const flash=box(0.30,0.34,0.03,std("#c8323a",{roughness:0.6}),-1.82,0.46,sz*1.06);g.add(flash);}
 // roundels fuselage side facing camera (+z)
 for(const [r,c] of [[0.24,"#1e3a7a"],[0.16,"#f2f2ea"],[0.085,"#c8323a"]] as [number,string][]){
  const disc=mesh(new THREE.CircleGeometry(r,24),std(c,{roughness:0.6}),-0.75,0.05,0.405);disc.castShadow=false;g.add(disc);}
 const finFlash=box(0.34,0.20,0.03,std("#f2d84a",{roughness:0.6}),-1.15,0.18,0.39);g.add(finFlash);
 // FIRE: starboard wing root + fuselage flames + smoke trail
 const f1=flame(1.15);f1.position.set(0.1,0.15,0.95);f1.rotation.z=-0.9;g.add(f1);
 const f2=flame(0.85);f2.position.set(-0.7,0.25,0.35);f2.rotation.z=-1.15;g.add(f2);
 const f3=flame(0.6);f3.position.set(-1.5,0.2,0.15);f3.rotation.z=-1.3;g.add(f3);
 for(let i=0;i<7;i++){const sm=ell(0.30+i*0.05,std("#3a3f46",{transparent:true,opacity:0.55-i*0.05,roughness:1}),-0.5-i*0.55,0.45+i*0.16,0.55,1.5,0.75,0.9);sm.castShadow=false;g.add(sm);}
 return g;}
function airman(){
 const g=new THREE.Group();
 const suit=std("#6a5136",{roughness:0.85}),skin=std("#f5c9a0",{roughness:0.6});
 g.add(ell(0.34,suit,0,0,0,0.85,1.35,0.7)); // torso flying suit
 g.add(sph(0.27,skin,0,0.62,0.05));
 const helmet=ell(0.29,std("#4a3a28",{roughness:0.8}),0,0.70,-0.03,1,0.78,1);g.add(helmet);
 g.add(box(0.44,0.10,0.06,std("#2a2a2a",{roughness:0.7}),0,0.66,0.27)); // goggles strap
 for(const sx of[-1,1]){
  g.add(tube([[sx*0.26,0.32,0],[sx*0.78,0.62,0.08],[sx*1.08,0.38,0.14]],0.105,suit)); // arms spread
  g.add(sph(0.11,skin,sx*1.12,0.36,0.15));
  g.add(tube([[sx*0.16,-0.42,0],[sx*0.52,-0.92,0.05],[sx*0.72,-1.32,0.1]],0.125,suit)); // legs
  g.add(box(0.16,0.24,0.30,std("#2a2018",{roughness:0.8}),sx*0.76,-1.44,0.16));} // flying boots
 g.add(box(0.52,0.12,0.44,std("#8a7a52",{roughness:0.9}),0,0.18,0)); // harness
 g.add(box(0.12,0.62,0.44,std("#8a7a52",{roughness:0.9}),0,-0.05,0));
 const scarf=tube([[0.1,0.48,0.18],[0.55,0.72,0.3],[0.95,0.62,0.36]],0.07,std("#f2e7cf",{roughness:0.9}));g.add(scarf);
 return g;}
function burningParachute(){
 const g=new THREE.Group();
 const pack=box(1.15,0.78,0.42,std("#7a7a5e",{roughness:0.95}),0,0,0);g.add(pack); // chest pack (ref RAF Museum)
 g.add(box(0.55,0.30,0.06,std("#8f8f70",{roughness:0.95}),0,0.12,0.24));
 for(const sx of[-1,1]){g.add(tube([[sx*0.55,0.3,0],[sx*0.85,0,0],[sx*0.55,-0.35,0]],0.045,std("#5e5e46",{roughness:0.95})));
  const ring=mesh(new THREE.TorusGeometry(0.11,0.028,8,20),std("#c8ccd2",{metalness:0.7,roughness:0.35}),sx*0.30,-0.52,0.1);g.add(ring);}
 const canopy=ell(0.85,std("#f2e7cf",{roughness:0.9,transparent:true,opacity:0.92}),0,1.05,-0.15,1.35,0.55,0.9);g.add(canopy);
 for(let i=0;i<6;i++){const a=-1.1+i*0.44;
  g.add(tube([[Math.sin(a)*1.05,0.95,Math.cos(a)*0.4-0.1],[Math.sin(a)*0.5,0.45,0.05],[Math.sign(a||1)*0.3,-0.45,0.1]],0.018,std("#e8e2d2",{roughness:0.9})));}
 const f1=flame(0.95);f1.position.set(0.35,0.35,0.25);g.add(f1);
 const f2=flame(0.65);f2.position.set(-0.45,0.75,0.1);f2.rotation.z=0.4;g.add(f2);
 return g;}
function certificate(){
 const g=new THREE.Group();
 g.add(box(1.7,2.15,0.06,std("#f7efda",{roughness:0.9}),0,0,-0.04));
 const p=textPlane("CERTIFICATE\n18,000 FEET\nNO PARACHUTE",1.55,1.55,"#f7efda","#24304a","INVESTIGATED + CONFIRMED","#b8862a");
 p.position.set(0,0.22,0.01);g.add(p);
 const seal=cyl(0.24,0.24,0.07,std("#b81e2a",{roughness:0.45,emissive:"#7a0e18",emissiveIntensity:0.5}),0.48,-0.78,0.05,24);
 seal.rotation.x=Math.PI/2;g.add(seal);
 g.add(box(0.16,0.55,0.03,std("#1e3a7a",{roughness:0.7}),0.38,-1.18,0.02));
 g.add(box(0.16,0.55,0.03,std("#c8323a",{roughness:0.7}),0.58,-1.18,0.02));
 for(let i=0;i<3;i++)g.add(box(0.85-i*0.14,0.045,0.02,std("#8a94a4",{roughness:0.8}),-0.28,-0.62-i*0.17,0.02));
 return g;}
export type ForestSet={beetle:THREE.Group;head:THREE.Group;antennae:THREE.Group;legs:THREE.Group[];ant:THREE.Group;
 spray:THREE.Group;steam:THREE.Mesh[];droplets:THREE.Mesh[];reactor:THREE.Group;valve:THREE.Group;droplet:THREE.Mesh;
 sparks:THREE.Group;boards:Record<string,THREE.Group>;ferns:THREE.Group[];leaves:THREE.Mesh[];
 stars:THREE.Points;moon:THREE.Mesh;lampGlows:THREE.Mesh[];};
export type JungleSet=ForestSet;
export function buildJungle(root:THREE.Object3D):ForestSet{
 const R=rng(1602026);
 const cv=document.createElement("canvas");cv.width=64;cv.height=512;const gg=cv.getContext("2d")!;
 const grad=gg.createLinearGradient(0,0,0,512);grad.addColorStop(0,"#081638");grad.addColorStop(0.42,"#12325e");grad.addColorStop(0.75,"#1e5a7e");grad.addColorStop(1,"#8fc4de");
 gg.fillStyle=grad;gg.fillRect(0,0,64,512);const bgTex=new THREE.CanvasTexture(cv);bgTex.colorSpace=THREE.SRGBColorSpace;
 const backdrop=new THREE.Mesh(new THREE.PlaneGeometry(90,44),new THREE.MeshBasicMaterial({map:bgTex,fog:false}));
 backdrop.position.set(0,9,-18);backdrop.castShadow=false;backdrop.receiveShadow=false;root.add(backdrop);
 const starGeo=new THREE.BufferGeometry();const sp:number[]=[];
 for(let i=0;i<320;i++)sp.push(-16+R()*32,1.2+R()*12,-13+R()*6);
 starGeo.setAttribute("position",new THREE.Float32BufferAttribute(sp,3));
 const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:"#ffffff",size:0.07,fog:false,transparent:true,opacity:0.95}));
 root.add(stars);
 const moon=sph(0.95,std("#fff6d8",{emissive:"#ffe9a8",emissiveIntensity:1.9,roughness:0.4}),5.8,10.2,-15);
 moon.castShadow=false;root.add(moon);
 const floor=mesh(new THREE.CircleGeometry(36,48),std("#cfdff0",{roughness:0.98}),0,0,-3);
 floor.rotation.x=-Math.PI/2;floor.castShadow=false;root.add(floor);
 const court=mesh(new THREE.CircleGeometry(5.2,44),std("#eef6ff",{roughness:0.95}),0,0.015,0.2);
 court.rotation.x=-Math.PI/2;court.scale.set(1.45,0.7,1);court.castShadow=false;root.add(court);
 for(let i=0;i<52;i++){const x=-7+R()*14,z=-4.2+R()*6.6;
  const mound=ell(0.42,std(i%2?"#e2eef9":"#f4faff",{roughness:0.98}),x,0.02,z,1.5+R(),0.16,0.55);
  mound.rotation.y=R()*0.9;mound.castShadow=false;root.add(mound);}
 const ferns:THREE.Group[]=[];
 // hutan pinus padat: baris belakang + samping + foreground (HARUS BANYAK, rapi)
 for(let i=0;i<19;i++){const x=-8.5+i*0.95+(R()-0.5)*0.3,z=-5.6-R()*2.2;
  const p=pine(R,3.4+R()*2.0);p.position.set(x,0,z);root.add(p);ferns.push(p);}
 for(const sx of[-1,1])for(let i=0;i<9;i++){
  const x=sx*(3.1+R()*2.9),z=-4.4+R()*4.6;
  const p=pine(R,2.4+R()*2.2);p.position.set(x,0,z);root.add(p);ferns.push(p);}
 for(let i=0;i<14;i++){const x=-6.5+R()*13,z=-3.6+R()*2.4;if(Math.abs(x)<2.1)continue;
  const p=pine(R,1.5+R()*1.4);p.position.set(x,0,z);root.add(p);ferns.push(p);}
 for(const sx of[-1,1]){const p=pine(R,3.1);p.position.set(sx*2.65,0,1.25);root.add(p);ferns.push(p);
  const p2=pine(R,2.0);p2.position.set(sx*3.3,0,0.35);root.add(p2);ferns.push(p2);}
 // kasur salju hero + lubang kanopi (ranting patah melingkar)
 const mattress=ell(1.05,std("#ffffff",{roughness:0.92,emissive:"#bcd8f2",emissiveIntensity:0.25}),0,0.10,-1.55,1.7,0.34,1.05);
 root.add(mattress);
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;
  const br=tube([[Math.cos(a)*0.5,1.15,-1.55+Math.sin(a)*0.4],[Math.cos(a)*1.25,0.85,-1.55+Math.sin(a)*0.85],[Math.cos(a)*1.85,0.35,-1.55+Math.sin(a)*1.15]],0.045,std("#4a3220",{roughness:0.95}));
  root.add(br);
  const sn=ell(0.20,std("#f2f8ff",{roughness:0.9}),Math.cos(a)*1.45,0.78,-1.55+Math.sin(a)*0.95,1.7,0.32,0.8);sn.castShadow=false;root.add(sn);}
 // penggaris 18 inci di kasur salju
 const ruler=box(0.16,1.15,0.06,std("#f2c84a",{roughness:0.6}),1.55,0.58,-1.35);root.add(ruler);
 for(let i=0;i<6;i++)root.add(box(0.10,0.03,0.02,std("#24304a"),1.55,0.16+i*0.17,-1.31));
 // 4 lilin memorial (hormat awak gugur) + glow
 const lampGlows:THREE.Mesh[]=[];
 for(let i=0;i<4;i++){const x=-1.35+i*0.9,z=-2.35;
  root.add(cyl(0.13,0.16,0.5,std("#f7efda",{roughness:0.7}),x,0.25,z,14));
  root.add(cyl(0.20,0.24,0.08,std("#8a6a3a",{roughness:0.6}),x,0.04,z,14));
  const glow=sph(0.11,std("#ffd98a",{emissive:"#ffb81e",emissiveIntensity:2.6}),x,0.62,z);glow.castShadow=false;root.add(glow);lampGlows.push(glow);}
 const beetle=new THREE.Group();beetle.position.set(0,2.75,-3.3);beetle.rotation.y=-0.42;beetle.add(lancaster());root.add(beetle);
 const head=new THREE.Group();head.position.set(0,3.35,-4.6);root.add(head);
 const halo=mesh(new THREE.TorusGeometry(2.15,0.035,10,72),std("#fff2b8",{emissive:"#ffdf7a",emissiveIntensity:1.5,transparent:true,opacity:0.8}),0,0,0);
 halo.castShadow=false;head.add(halo);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;
  const dot=sph(0.07,std("#ffffff",{emissive:"#cfe8ff",emissiveIntensity:1.6,transparent:true,opacity:0.9}),Math.cos(a)*2.15,Math.sin(a)*2.15,0);
  dot.castShadow=false;head.add(dot);}
 const antennae=new THREE.Group();root.add(antennae);const legs:THREE.Group[]=[];
 const streakM=std("#dff2ff",{emissive:"#9ac8e8",emissiveIntensity:1.2,transparent:true,opacity:0.16,roughness:0.2});
 for(const [tx,ty,tz] of [[-2.4,2.6,-3.4],[-0.8,3.2,-3.9],[0.9,3.0,-3.6],[2.5,2.5,-3.3]] as [number,number,number][]){
  const g=new THREE.Group();
  for(let k=0;k<3;k++){const beam=cyl(0.022,0.05,2.6,streakM,tx+(k-1)*0.34,ty,tz,8);beam.rotation.z=0.22;beam.castShadow=false;g.add(beam);}
  antennae.add(g);legs.push(g);}
 const ant=new THREE.Group();ant.position.set(1.9,1.15,-2.3);ant.add(burningParachute());root.add(ant);
 const valve=new THREE.Group();valve.position.set(-1.85,1.35,-2.35);valve.add(certificate());root.add(valve);
 const droplet=sph(0.13,std("#ffffff",{emissive:"#cfe8ff",emissiveIntensity:1.1,roughness:0.5}),-1.2,2.6,-1.6);
 droplet.castShadow=false;root.add(droplet);
 const reactor=new THREE.Group();reactor.position.set(0,2.0,-2.2);reactor.add(airman());root.add(reactor);
 const steam:THREE.Mesh[]=[];
 for(let i=0;i<12;i++){const holder=new THREE.Group();
  for(let k=0;k<4;k++){const puff=ell(0.55,std("#dbe9f6",{transparent:true,opacity:0.82,roughness:1}),k*0.62-0.9,(k%2)*0.18,(k%3-1)*0.22,1.5,0.62,0.9);
   puff.castShadow=false;holder.add(puff);}
  holder.position.set(-8+R()*16,4.4+R()*2.6,-8.5+R()*2.5);
  root.add(holder);steam.push(holder as unknown as THREE.Mesh);}
 const spray=new THREE.Group();spray.position.set(0,1.5,-2.0);root.add(spray);
 for(let i=0;i<60;i++){const s=sph(0.025+R()*0.04,std("#ffffff",{transparent:true,opacity:0.9,emissive:"#cfe8ff",emissiveIntensity:0.9}),-3.6+R()*7.2,R()*2.8,(R()-0.5)*1.6);s.castShadow=false;spray.add(s);}
 const sparks=new THREE.Group();sparks.position.set(0,2.6,-3.0);root.add(sparks);
 for(let i=0;i<26;i++){const s=sph(0.035,std("#ffb81e",{emissive:"#ff7a08",emissiveIntensity:2.6}),-2.6+R()*5.2,R()*1.6-0.5,(R()-0.5)*1.1);s.castShadow=false;sparks.add(s);}
 const droplets:THREE.Mesh[]=[];
 for(let i=0;i<12;i++){const d=sph(0.04+R()*0.035,std("#ffffff",{transparent:true,opacity:0.92,emissive:"#cfe8ff",emissiveIntensity:0.9}),-2.8+R()*5.6,0.6+R()*2.8,-2.6+R());d.castShadow=false;root.add(d);droplets.push(d);}
 const leaves:THREE.Mesh[]=[];
 for(let i=0;i<26;i++){const lf=ell(0.045,std("#ffffff",{transparent:true,opacity:0.92,emissive:"#cfe8ff",emissiveIntensity:0.7}),-4.2+R()*8.4,0.4+R()*3.8,-3.4+R()*4.4,1.3,0.5,0.8);lf.castShadow=false;root.add(lf);leaves.push(lf);}
 const boards:Record<string,THREE.Group>={};
 const mk=(k:string,t:string,sub:string,x:number,y:number,z:number,bg="#0a1e3a",fg="#ffffff",ac="#f2761e")=>{
  const b=board(t,1.35,0.82,bg,fg,sub,ac);b.position.set(x,y,z);root.add(b);boards[k]=b;};
 mk("hook","NO PARACHUTE!","FELL 5,500 METERS",0.55,3.84,-3.4,"#340e0e","#ffe2a8","#e83a2a");
 mk("because","BECAUSE","PINES + DEEP SNOW",0.3,3.37,-3.0,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("march","MARCH 1944","GERMANY, NIGHT",0,3.47,-3.4,"#0a1e3a","#bfe0ff","#356ae8");
 mk("burned","PARACHUTE\nBURNED","JUMP OR BURN",-0.3,3.37,-3.0,"#340e0e","#ffb8a8","#e83a2a");
 mk("feet","18,000 FEET?","INTO DARKNESS",0.3,3.37,-2.95,"#0a1e3a","#bfe0ff","#356ae8");
 mk("mph","ABOUT 120 MPH","UNCONSCIOUS",0,3.37,-3.0,"#1a1a08","#f2d84a","#f2d81e");
 mk("ground","GROUND?","WALKED AWAY?",0.3,3.32,-2.95,"#2a2408","#f7e34a","#f2d81e");
 mk("branches","BRANCHES BENT","SLOWED HIM DOWN",-0.3,3.37,-3.0,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("snow","18 INCHES","SNOW MATTRESS",0.3,3.32,-2.95,"#0c2a3a","#bff2ff","#12a8d8");
 mk("bones","NO BROKEN\nBONES","BRUISES + BURNS",0,3.42,-3.0,"#0c2a1a","#c8ffd8","#2ecc71");
 mk("hours","3 HOURS LATER","STARS THROUGH PINES",0,3.42,-3.1,"#0a1e3a","#ffe9a8","#e8a81e");
 mk("four","FOUR CREWMATES\nDIED","REMEMBER THEM",0,3.37,-3.1,"#1c2432","#e8e2d2","#c8a83a");
 mk("cert","OFFICIAL\nCERTIFICATE","GERMANS CONFIRMED IT",0,3.52,-3.1,"#2a2408","#ffe14d","#f2c84a");
 mk("payoff","PINES SLOWED\nSNOW SAVED","CERTIFIED TRUE",0,3.52,-3.1,"#0c2a1a","#c8ffd8","#2ecc71");
 return{beetle,head,antennae,legs,ant,spray,steam,droplets,reactor,valve,droplet,sparks,boards,ferns,leaves,stars,moon,lampGlows};
}
