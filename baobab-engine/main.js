// Video 216 Baobab Pool Inside — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
// dua kaki+sepatu, benda realistis (trough/truss/menara/kapal ref Wikimedia) grip benar, kamera crane/hero/OTS/ECU snap/whip/dolly Dutch. TANPA Tommy/Raka.
import * as THREE from 'three';
import { makeStickRig } from './stickrig.js';
import { makePost } from './post.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const Q=new URLSearchParams(location.search);
const WW=+(Q.get('w')||540),HH=+(Q.get('h')||960);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const eio=x=>{x=clamp(x);return x<0.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const lerp=(a,b,k)=>a+(b-a)*k,V=(x,y,z)=>new THREE.Vector3(x,y,z),vl=(a,b,k)=>a.clone().lerp(b,k);
{const f=new FontFace('Anton','url(./film/Anton.ttf)');await f.load();document.fonts.add(f);}
const getJ=async u=>{const r=await fetch(u);return r.json()};
let WORDS=await getJ('./film/words.json'),LINES=await getJ('./film/lines.json');
const FL=LINES.map(l=>({start:l.start,end:l.end,text:l.text,words:[]}));
for(const w of WORDS){let i=FL.findIndex(l=>w.start>=l.start-0.06&&w.start<l.end+0.06);if(i<0)i=FL.length-1;FL[i].words.push({w:w.w,t:w.start,e:w.end});}
const L=i=>FL[i].start,DUR=FL[FL.length-1].end+0.25;
const SPEAKER=["maya", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya"];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#b8c4c0');
scene.fog=new THREE.Fog('#d8c09a',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
{const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new RoomEnvironment(),0.04).texture;scene.environmentIntensity=0.5;}
await post.addAO({aoRadius:1.1,distanceFalloff:0.9,intensity:2.4,color:new THREE.Color('#2a2018')});
renderer.toneMappingExposure=0.47;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
post.bloomPass.threshold=0.8;post.bloomPass.strength=0.45;
const IK='#17141a',EX=82;
const lidEyes=g=>{for(const sd of[-1,1]){g.save();g.beginPath();g.rect(sd*EX-60,-78,120,120);g.clip();g.fillStyle=IK;g.beginPath();g.ellipse(sd*EX+3,-70,27,32,0,0,7);g.fill();g.restore();g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.moveTo(sd*EX-36,-78);g.quadraticCurveTo(sd*EX,-84,sd*EX+38,-76);g.stroke();}};
const ringEyes=g=>{for(const sd of[-1,1]){g.fillStyle='#fff';g.strokeStyle=IK;g.lineWidth=20;g.beginPath();g.ellipse(sd*EX,-6,68,82,0,0,7);g.fill();g.stroke();g.fillStyle=IK;g.beginPath();g.arc(sd*EX,0,20,0,7);g.fill();}};
const brows=(g,tilt=0,y=-100)=>{g.strokeStyle=IK;g.lineWidth=32;g.lineCap='round';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*110,y+tilt*30);g.quadraticCurveTo(sd*180,y-14,sd*250,y-tilt*30);g.stroke();}};
const mFrownS=g=>{g.strokeStyle=IK;g.lineWidth=15;g.beginPath();g.moveTo(-22,100);g.quadraticCurveTo(2,84,26,102);g.stroke();};
const mOpen=(g,w=52,h=62,y=195)=>{g.fillStyle='#5c1212';g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.ellipse(0,y,w*0.75,h*0.55,0,0,7);g.fill();g.stroke();};
const mO=g=>{g.strokeStyle=IK;g.lineWidth=24;g.beginPath();g.ellipse(0,225,26,32,0,0,7);g.stroke();};
const mSmile=g=>{g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-70,190);g.quadraticCurveTo(0,250,70,190);g.stroke();};
const FACES={calm:g=>{lidEyes(g);mFrownS(g)},talk:g=>{ringEyes(g);brows(g,0.05,-150);mOpen(g)},
 wide:g=>{ringEyes(g);brows(g,-0.5,-150);mO(g)},shout:g=>{lidEyes(g);brows(g,0.7,-92);mOpen(g,80,95,180)},
 smug:g=>{lidEyes(g);brows(g,0.2,-86);g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-55,205);g.quadraticCurveTo(10,240,75,180);g.stroke();},
 grin:g=>{ringEyes(g);brows(g,-0.2,-150);mSmile(g)}};
const big=f=>g=>{g.translate(0,-24);g.scale(1.42,1.22);f(g)};
const FT={};for(const k in FACES)FT[k]=SR.faceTex(big(FACES[k]),false,true);
const face=(c,m)=>{c.faceMesh.material.map=FT[m]||FT.calm};
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:0.6,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#17120e',flatCloth:true,noodle:true,mitten:true};
// inga=pahlawan engineer oranye hi-vis+cap, bram=peragu kapten navy+beret
const maya=SR.build({...base,jacket:'#1c6a4a',jacket2:'#124a32',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#f2cf2c'],hat:'boonie',hatCol:'#8a5a2a'});
const finn=SR.build({...base,jacket:'#e86a10',jacket2:'#b84e08',style:'tunic',details:['collar','belt'],beltCol:'#3a2416',pattern:['stripes','#ffffff'],hat:'cap',hatCol:'#1c5a8e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const guide=crowd[0];const ALL=[maya,finn,...crowd];
ALL.forEach((c,i)=>{c.root.scale.setScalar(0.8);c.phase=i*0.37;c.root.rotation.order='YXZ';face(c,'calm')});
ALL.forEach(c=>{const b=new THREE.Mesh(new THREE.CircleGeometry(0.55,24),new THREE.MeshBasicMaterial({color:'#0c1412',transparent:true,opacity:0.34,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=0.02;b.renderOrder=1;c.root.add(b)});
const Lw=(c,x,y,z)=>{c.root.updateMatrixWorld(true);return c.root.localToWorld(V(x,y,z))};
const dirW=(c,x,y,z)=>V(x,y,z).applyQuaternion(c.root.quaternion).normalize();
const arm=(c,s,target,hint)=>SR.limb(c,s+'Arm',s+'ForeArm',s+'Hand',target,hint||dirW(c,(s==='Left'?1:-1)*0.7,-0.6,-0.3));
function place(c,x,z,ry=0,y=0){c.root.visible=true;c.root.rotation.set(0,ry,0);c.root.position.set(x,y,z);c.root.updateMatrixWorld(true)}
function idle(c,t){SR.clipAt(c,'idle',t+c.phase*3);const f=dirW(c,0,0,1);SR.rotWorld(c.bone('LeftArm'),f,0.5);SR.rotWorld(c.bone('RightArm'),f,-0.5);SR.rotWorld(c.bone('LeftForeArm'),f,-0.3);SR.rotWorld(c.bone('RightForeArm'),f,0.3)}
function pointAt(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function wave(c,t){const s=Math.sin(t*9);arm(c,'Right',Lw(c,-0.55+0.12*s,2.0,0.12),dirW(c,-1,-0.2,-0.3));arm(c,'Left',Lw(c,0.55-0.12*s,2.0,0.12),dirW(c,1,-0.2,-0.3))}
const headC=c=>c.head.getWorldPosition(new THREE.Vector3());
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
let seed=199;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
// beton pucat berpanel (ref menara/piers), baja truss gelap, air kanal gelap, rumput floodplain
const texConcrete=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#c9c4b8';g.fillRect(0,0,w,h);
 for(let i=0;i<500;i++){g.fillStyle=['#b8b2a4','#d8d2c4','#a8a294'][i%3];g.globalAlpha=0.4;g.fillRect(rnd()*w,rnd()*h,20+rnd()*60,8+rnd()*24)}
 g.globalAlpha=0.65;g.strokeStyle='#8a8478';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(0,i*h/4);g.lineTo(w,i*h/4);g.stroke();g.beginPath();g.moveTo(i*w/4,0);g.lineTo(i*w/4,h);g.stroke()}g.globalAlpha=1},2,2);
const texGrass=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5a8a3e';g.fillRect(0,0,w,h);
 for(let i=0;i<1400;i++){g.fillStyle=['#6aa04a','#4a7a34','#7ab058','#8a9a4a'][i%4];g.globalAlpha=0.55;g.fillRect(rnd()*w,rnd()*h,3,9+rnd()*14)}g.globalAlpha=1},8,8);
const texWater=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#23444e';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=['#2e5a66','#1a343e','#7ab8c4','#cfe8dd'][i%4];g.globalAlpha=i%4>=2?0.5:0.4;g.fillRect(rnd()*w,rnd()*h,i%4>=2?4:18,2)}g.globalAlpha=1},6,6);
const texPave=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b0aa9c';g.fillRect(0,0,w,h);
 g.strokeStyle='#8a8474';g.lineWidth=3;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke();g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.stroke()}},4,4);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={concrete:mat('#ffffff',0.92,0,texConcrete),conc2:mat('#a8a294',0.95),steel:mat('#3a4248',0.5,0.65),steel2:mat('#565e64',0.45,0.7),
 pale:mat('#d8d2c2',0.7,0.15),water:mat('#ffffff',0.2,0.08,texWater),grass:mat('#ffffff',1,0,texGrass),pave:mat('#ffffff',0.95,0,texPave),
 wood:mat('#7a4c28',0.9),wood2:mat('#96602f',0.9),brass:mat('#b08a3a',0.35,0.8),glass:new THREE.MeshStandardMaterial({color:'#bfe0ea',transparent:true,opacity:0.3,roughness:0.1}),
 hull:mat('#8e1b22',0.55,0.3),hull2:mat('#1c3a5e',0.55,0.3),white:mat('#f2eee2',0.6),dark:mat('#22262a',0.8),
 green:mat('#2e7a3e',0.95),green2:mat('#4a9a4e',0.95),trunk:mat('#5a3a22',0.95),red:mat('#d93a2b',0.7),yellow:mat('#f2cf2c',0.7)};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=16)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,20,15),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3e7eb2');gr.addColorStop(0.55,'#c8d4b4');gr.addColorStop(1,'#f0c078');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 for(let i=0;i<7;i++){const cl=new THREE.Group();cl.position.set(-60+rnd()*120,17+rnd()*10,-55-rnd()*30);scene.add(cl);
  for(let k=0;k<5;k++){const s=sph(1.6+rnd()*1.8,mat('#ffffff',1),k*1.7-3.4,rnd()*0.7,rnd()*1.2,cl);s.scale.y=0.45;s.castShadow=false}}}
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#144a6a';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}
const flags=[];
function tree(parent,x,z,s=1,y=0){const tr=new THREE.Group();tr.position.set(x,y,z);tr.scale.setScalar(s);parent.add(tr);
 cyl(0.09,0.14,1.5,M.trunk,0,0.75,0,tr,8);
 for(let q=0;q<5;q++){const c1=sph(0.5+rnd()*0.35,q%2?M.green:M.green2,(rnd()-0.5)*1.0,1.8+q*0.34,(rnd()-0.5)*0.8,tr);c1.scale.y=1.12}
 return tr}
function railing(parent,x0,x1,y,z){const len=x1-x0;for(const dy of[0,0.42]){const r=cyl(0.03,0.03,len,M.steel2,(x0+x1)/2,y+dy,z,parent,8);r.rotation.z=Math.PI/2}
 for(let x=x0;x<=x1+0.01;x+=1.1)cyl(0.025,0.025,0.85,M.steel,x,y-0.0,z,parent,6)}





// ===== Video 216 sets ref ref-photos/: baobab batang silinder mulus abu-cokelat kemerahan, cabang akar mahkota datar, daun menjari, Avenue jalan tanah merah =====
const texGround=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#7a8a44';g.fillRect(0,0,w,h);
 for(let i=0;i<3200;i++){g.fillStyle=['#8a9a52','#6a7e3c','#a8a862','#c0aa6a','#7a6a44'][i%5];g.globalAlpha=0.55;g.fillRect(rnd()*w,rnd()*h,3,6+rnd()*11)}g.globalAlpha=1},8,8);
const texBark=canvasTex(256,512,(g,w,h)=>{g.fillStyle='#a88a76';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=['#b89a84','#987a66','#c4a68e','#8a7a6e'][i%4];g.globalAlpha=0.45;g.fillRect(rnd()*w,rnd()*h,4+rnd()*14,10+rnd()*36)}
 g.globalAlpha=0.35;g.strokeStyle='#6e5a4c';g.lineWidth=2;
 for(let i=0;i<40;i++){const x=rnd()*w;g.beginPath();g.moveTo(x,rnd()*h*0.5);g.lineTo(x+(rnd()-0.5)*18,h*0.5+rnd()*h*0.5);g.stroke()}g.globalAlpha=1},2,2);
const texSponge=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#e8d8b0';g.fillRect(0,0,w,h);
 for(let i=0;i<420;i++){g.fillStyle=['#d8c294','#f2e4c0','#c8ae7e'][i%3];g.globalAlpha=0.8;g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*9,3+rnd()*6,rnd()*3,0,7);g.fill()}g.globalAlpha=1},3,3);
const MM={ground:mat('#ffffff',1,0,texGround),bark:mat('#ffffff',0.62,0,texBark),bark2:mat('#9a7e6a',0.7),branch:mat('#8a6e5c',0.8),
 black:mat('#241e18',0.9),leaf:mat('#4e7e34',0.85),leaf2:mat('#689a44',0.85),leaf3:mat('#86b058',0.85),dry:mat('#c0aa6a',0.98),
 dry2:mat('#a89058',0.98),bush:mat('#5e7e42',0.95),bush2:mat('#749254',0.95),rock:mat('#968a7a',0.98),dirt:mat('#a85e34',1),
 dirt2:mat('#8e4e2c',1),sponge:mat('#ffffff',0.95,0,texSponge),
 waterCore:new THREE.MeshStandardMaterial({color:'#2e8ec4',roughness:0.15,metalness:0.05,transparent:true,opacity:0.88,envMapIntensity:1.5}),
 waterTop:new THREE.MeshStandardMaterial({color:'#7fd0ee',roughness:0.08,metalness:0.05,transparent:true,opacity:0.9,envMapIntensity:1.6}),
 petal:mat('#f6efdc',0.6),petal2:mat('#e8dcc0',0.65),pollen:mat('#f2cf2c',0.7),fruit:mat('#8a6a44',0.95),fruit2:mat('#6e5234',0.95),
 bat:mat('#4a3a34',0.9),batWing:mat('#6e5648',0.9),lemur:mat('#9a8a7a',0.9),lemur2:mat('#c8b8a4',0.9),
 steel:mat('#6a7278',0.35,0.8),wood:mat('#7a4c28',0.9),wood2:mat('#96602f',0.9),white:mat('#f6f0e2',0.7),orange:mat('#e86a10',0.65),
 blue:mat('#1c6ab0',0.5),glass:new THREE.MeshStandardMaterial({color:'#d8eef2',transparent:true,opacity:0.32,roughness:0.08,envMapIntensity:1.4}),
 dusk:mat('#7a5e7e',1),moon:mat('#f2e8c8',0.5)};
[MM.leaf,MM.leaf2,MM.leaf3,MM.batWing].forEach(m=>m.side=THREE.DoubleSide);
const leafDiscs=[],bats=[],moths=[],waterCores=[],flowers=[];
function palmate(parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.set(rnd()*0.8-0.4,rnd()*6.28,rnd()*0.8-0.4);parent.add(g);
 for(let i=0;i<7;i++){const a=(i-3)*0.42;const lf=mesh(new THREE.CircleGeometry(0.16,8),i%2?MM.leaf2:MM.leaf,Math.sin(a)*0.3,Math.cos(a)*0.16,0,g);
  lf.scale.set(0.42,1.7,1);lf.rotation.z=-a;lf.castShadow=false;leafDiscs.push({d:lf,ph:rnd()*6.28,rz:-a})}return g}
function baobab(parent,x,z,s=1,leafy=true){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=rnd()*6.28;parent.add(g);
 const H=5.4+rnd()*0.9;cyl(0.78,1.08,H,MM.bark,0,H/2,0,g,26);
 const flare=mesh(new THREE.ConeGeometry(1.32,0.85,26),MM.bark2,0,0.4,0,g);flare.rotation.x=Math.PI;
 const belly=sph(1.02,MM.bark,0,H*0.42,0,g);belly.scale.set(1,1.55,1);
 for(let i=0;i<7;i++){const a=i*0.9+rnd()*0.35,len=1.9+rnd()*0.8;
  const br=cyl(0.13,0.3,len,MM.branch,Math.cos(a)*0.85,H+len*0.3,Math.sin(a)*0.85,g,12);
  br.rotation.z=Math.cos(a)*0.78;br.rotation.x=-Math.sin(a)*0.78;
  const tipx=Math.cos(a)*1.75,tipz=Math.sin(a)*1.75,tipy=H+len*0.62;
  for(let k=0;k<3;k++){const a2=a+(k-1)*0.55;
   const sb=cyl(0.05,0.11,1.15,MM.branch,tipx+Math.cos(a2)*0.42,tipy+0.32,tipz+Math.sin(a2)*0.42,g,8);
   sb.rotation.z=Math.cos(a2)*0.85;sb.rotation.x=-Math.sin(a2)*0.85}
  if(leafy){const c=sph(0.78+rnd()*0.3,[MM.leaf,MM.leaf2,MM.bush][i%3],tipx,tipy+0.55,tipz,g);c.scale.y=0.5;
   palmate(g,tipx+0.4,tipy+0.75,tipz,0.9);palmate(g,tipx-0.35,tipy+0.7,tipz+0.3,0.75)}
  if(i%2===0){const fr=sph(0.17,MM.fruit,tipx*0.82,tipy-0.55,tipz*0.82,g);fr.scale.set(0.8,1.45,0.8);
   cyl(0.016,0.016,0.5,MM.branch,tipx*0.82,tipy-0.18,tipz*0.82,g,6)}}
 if(leafy){const top=sph(1.25,MM.leaf2,0,H+1.75,0,g);top.scale.y=0.42}
 const sh=mesh(new THREE.CircleGeometry(1.7,24),new THREE.MeshBasicMaterial({color:'#2a2412',transparent:true,opacity:0.3,depthWrite:false}),0,0.035,0,g);
 sh.rotation.x=-Math.PI/2;sh.castShadow=false;return g}
function grassTuft(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 for(let i=0;i<10;i++){const b=box(0.045,0.55+rnd()*0.5,0.02,[MM.dry,MM.dry2,MM.leaf3][i%3],(rnd()-0.5)*0.5,0.32,(rnd()-0.5)*0.4,g);
  b.rotation.z=(rnd()-0.5)*0.55;b.rotation.y=rnd()*3}return g}
function bush(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 for(let i=0;i<5;i++){const b=sph(0.32+rnd()*0.2,i%2?MM.bush:MM.bush2,(rnd()-0.5)*0.8,0.3,(rnd()-0.5)*0.55,g);b.scale.y=0.62}return g}
function savanna(parent){box(38,0.5,22,MM.ground,0,-0.25,-4,parent);
 const road=box(2.6,0.07,17,MM.dirt,0.2,0.035,-3.5,parent);road.castShadow=false;
 const r2=box(0.5,0.08,17,MM.dirt2,-0.75,0.04,-3.5,parent);r2.castShadow=false;
 const r3=box(0.5,0.08,17,MM.dirt2,1.15,0.04,-3.5,parent);r3.castShadow=false;
 for(let i=0;i<22;i++){const p=sph(0.13+rnd()*0.3,MM.rock,-14+rnd()*28,0.07,-6+rnd()*7.5,parent);p.scale.y=0.55}
 for(let i=0;i<18;i++)grassTuft(parent,(i%2?1:-1)*(3.4+rnd()*9),-1.0-rnd()*5,0.65+rnd()*0.5);
 for(let i=0;i<10;i++)bush(parent,(i%2?1:-1)*(4.6+rnd()*8),-1.8-rnd()*4,0.85+rnd()*0.6)}
function flower(parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.03,0.045,0.85,MM.branch,0,0.55,0,g,8);
 for(let i=0;i<5;i++){const a=i*1.257;const p=sph(0.3,i%2?MM.petal:MM.petal2,Math.cos(a)*0.34,0,Math.sin(a)*0.34,g);
  p.scale.set(1.15,0.32,0.62);p.rotation.y=-a;p.rotation.z=Math.cos(a)*0.35}
 cyl(0.09,0.13,0.55,MM.pollen,0,-0.22,0,g,12);
 for(let i=0;i<12;i++){const a=rnd()*6.28;sph(0.045,MM.pollen,Math.cos(a)*0.16,-0.48-rnd()*0.12,Math.sin(a)*0.16,g)}
 sph(0.14,MM.petal2,0,0.1,0,g);flowers.push({g,ph:rnd()*6.28,y});return g}
function bat(parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const body=sph(0.24,MM.bat,0,0,0,g);body.scale.set(0.85,1.1,1.35);sph(0.16,MM.bat,0,0.2,0.3,g);
 for(const sd of[-1,1]){const ear=mesh(new THREE.ConeGeometry(0.07,0.2,8),MM.bat,sd*0.1,0.38,0.28,g);ear.rotation.z=-sd*0.3;
  sph(0.035,MM.black,sd*0.07,0.24,0.44,g)}
 const nose=sph(0.09,MM.batWing,0,0.12,0.44,g);nose.scale.set(1,0.75,0.8);
 const wings=[];
 for(const sd of[-1,1]){const wg=new THREE.Group();wg.position.set(sd*0.18,0.14,0);g.add(wg);
  const w1=box(0.85,0.03,0.42,MM.batWing,sd*0.45,0,-0.05,wg);w1.rotation.y=sd*0.25;
  const w2=box(0.7,0.03,0.34,MM.batWing,sd*1.05,0,-0.28,wg);w2.rotation.y=sd*0.65;wings.push({wg,sd})}
 bats.push({g,wings,cx:x,cy:y,cz:z,ph:rnd()*6.28,r:0.7+rnd()*0.7});return g}
function moth(parent,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
 const body=sph(0.09,MM.wood2,0,0,0,g);body.scale.set(0.7,0.7,1.8);const wings=[];
 for(const sd of[-1,1]){const wg=new THREE.Group();g.add(wg);
  const w=box(0.42,0.02,0.24,MM.petal2,sd*0.24,0.03,-0.05,wg);w.rotation.y=sd*0.3;wings.push({wg,sd})}
 moths.push({g,wings,cx:x,cy:y,cz:z,ph:rnd()*6.28});return g}
function lemur(parent,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
 const body=sph(0.34,MM.lemur,0,0.32,0,g);body.scale.set(0.85,1.05,0.8);sph(0.24,MM.lemur2,0,0.82,0.08,g);
 for(const sd of[-1,1]){sph(0.09,MM.lemur,sd*0.2,1.0,0.02,g);sph(0.05,MM.orange,sd*0.09,0.86,0.28,g);
  cyl(0.05,0.04,0.55,MM.lemur,sd*0.3,0.05,0.12,g,8)}
 const snout=sph(0.11,MM.lemur2,0,0.72,0.28,g);snout.scale.set(0.9,0.7,1.1);sph(0.04,MM.black,0,0.74,0.4,g);
 const tailPts=[V(0,0.15,-0.28),V(0.35,-0.25,-0.5),V(0.55,0.25,-0.42),V(0.45,0.75,-0.3)];
 mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts),24,0.07,8),MM.lemur,0,0,0,g);return g}
// SET A x0 Avenue siang
const setA=new THREE.Group();scene.add(setA);
{savanna(setA);baobab(setA,0,-8.6,1.25,true);baobab(setA,-6.4,-6.4,1.05,true);baobab(setA,6.6,-6.6,1.1,false);
 baobab(setA,-10.5,-9.5,1.2,false);baobab(setA,10.8,-9.8,1.15,true);baobab(setA,-13.5,-4.5,0.95,true);
 baobab(setA,13.8,-4.8,0.9,false);baobab(setA,-7.6,1.8,0.85,true);baobab(setA,7.9,1.6,0.9,false);
 board('RENALA',-6.9,3.9,-3.6,0.2,0.95,setA,'MOTHER OF THE FOREST');board('POOL INSIDE?!',7.1,3.9,-3.6,-0.2,0.95,setA,'IN A TREE?');
 board('AVENUE OF BAOBABS',0,7.4,-11.5,0,1.05,setA,'MADAGASCAR')}
// SET B x+40 penampang spons+air
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{savanna(setB);baobab(setB,-8.5,-7.5,1.1,true);baobab(setB,8.8,-7.8,1.05,false);baobab(setB,-12,-10,1.2,false);baobab(setB,12.4,-10.2,1.15,true);
 const cut=new THREE.Group();cut.position.set(0,0,-6.2);setB.add(cut);
 cyl(1.55,1.85,5.6,MM.bark,0,2.8,0,cut,30);box(2.5,4.9,0.35,MM.sponge,0,2.65,1.28,cut);
 const core=cyl(0.82,0.95,4.3,MM.waterCore,0,2.45,1.52,cut,26);core.scale.z=0.42;waterCores.push(core);
 const top=cyl(0.84,0.84,0.14,MM.waterTop,0,4.62,1.52,cut,26);top.scale.z=0.42;
 for(let i=0;i<26;i++){const px=(rnd()-0.5)*2.1,py=0.6+rnd()*4.2;
  if(Math.abs(px)>0.95){const pore=sph(0.09+rnd()*0.08,MM.waterTop,px,py,1.5,cut);pore.scale.z=0.4;pore.castShadow=false}}
 for(let i=0;i<7;i++){const a=i*0.9+rnd()*0.3,len=2.0+rnd()*0.7;
  const br=cyl(0.13,0.3,len,MM.branch,Math.cos(a)*0.95,5.6+len*0.3,Math.sin(a)*0.7,cut,12);
  br.rotation.z=Math.cos(a)*0.78;br.rotation.x=-Math.sin(a)*0.6;
  const c=sph(0.72,[MM.leaf,MM.leaf2,MM.bush][i%3],Math.cos(a)*1.95,6.9,Math.sin(a)*1.4,cut);c.scale.y=0.5}
 const rootPts=[V(-5.5,0.25,-4.4),V(-2.8,0.1,-4.15),V(0,0.3,-4.35),V(2.8,0.1,-4.15),V(5.5,0.28,-4.4)];
 mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rootPts),48,0.14,10),MM.branch,0,0,0,setB);
 for(const rx of[-4.2,-1.6,1.6,4.2])sph(0.15,MM.waterTop,rx,0.32,-4.05,setB);
 board('100,000 LITRES?',-6.9,3.9,-3.6,0.18,0.95,setB,'SOME HUGE ONES');board('GIANT SPONGE',7.0,3.9,-3.6,-0.18,0.95,setB,'NOT SOLID TIMBER');
 board('STORED RAINWATER',0,7.4,-11.5,0,1.0,setB,'FOR THE DROUGHT')}
// SET C x+80 bunga malam
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{savanna(setC);
 const duskWall=box(34,13,0.6,MM.dusk,0,5.2,-14.5,setC);duskWall.castShadow=false;
 const moonDisc=cyl(1.15,1.15,0.18,MM.moon,7.5,8.6,-14.0,setC,30);moonDisc.rotation.x=Math.PI/2;moonDisc.castShadow=false;
 for(let i=0;i<36;i++){const st=sph(0.06,MM.white,-15+rnd()*30,5.5+rnd()*5.5,-14.1,setC);st.castShadow=false}
 baobab(setC,-7.8,-7.2,1.15,false);baobab(setC,8.2,-7.4,1.1,false);baobab(setC,0,-10.5,1.3,false);
 baobab(setC,-12.5,-10,1.1,false);baobab(setC,12.8,-10.2,1.05,false);
 flower(setC,-2.9,3.5,-3.6,1.5);flower(setC,3.1,3.7,-3.8,1.6);flower(setC,0.2,4.6,-5.2,1.35);
 flower(setC,-5.4,4.2,-5.0,1.2);flower(setC,5.6,4.4,-5.2,1.25);
 bat(setC,-1.9,3.9,-3.2,1.15);bat(setC,2.3,4.1,-3.4,1.05);bat(setC,4.8,5.2,-4.8,0.9);
 moth(setC,-4.6,4.0,-4.0);moth(setC,4.8,4.2,-4.2);{const lm=lemur(setC,-4.7,2.55,-3.7);lm.scale.setScalar(1.35)}
 const perch=cyl(0.09,0.13,2.6,MM.branch,-4.7,2.45,-3.7,setC,10);perch.rotation.z=Math.PI/2.15;
 board('NIGHT SHIFT',-6.9,3.9,-3.4,0.18,0.95,setC,'BATS + MOTHS');board('ONE NIGHT ONLY',7.0,3.9,-3.4,-0.18,0.95,setC,'FLOWERS OPEN AT DUSK');
 board('POLLEN ON FACES',0,7.6,-11.8,0,1.0,setC,'NECTAR DRINKERS')}
// SET D x+120 berongga tua+kolaps
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{savanna(setD);baobab(setD,-9.5,-8,1.15,true);baobab(setD,9.8,-8.2,1.1,true);baobab(setD,-13,-10.5,1.2,false);baobab(setD,13.2,-10.6,1.15,false);
 const hollow=new THREE.Group();hollow.position.set(0,0,-6.6);setD.add(hollow);
 for(let i=0;i<6;i++){const a=i*1.047+0.35;
  const stem=cyl(0.52,0.68,5.2,MM.bark,Math.cos(a)*1.35,2.6,Math.sin(a)*1.35,hollow,18);
  stem.rotation.z=Math.cos(a)*0.06;stem.rotation.x=-Math.sin(a)*0.06}
 const cavity=cyl(1.05,1.15,4.6,MM.black,0,2.3,0.55,hollow,24);cavity.scale.z=0.8;
 const arch=mesh(new THREE.TorusGeometry(1.35,0.34,12,24),MM.bark2,0,5.15,0,hollow);arch.rotation.x=Math.PI/2;arch.scale.y=0.55;
 for(let i=0;i<6;i++){const a=i*1.05+0.2,len=1.8+rnd()*0.6;
  const br=cyl(0.11,0.26,len,MM.branch,Math.cos(a)*1.5,5.5+len*0.28,Math.sin(a)*1.2,hollow,11);
  br.rotation.z=Math.cos(a)*0.8;br.rotation.x=-Math.sin(a)*0.65;
  const c=sph(0.66,[MM.leaf,MM.leaf2][i%2],Math.cos(a)*2.6,6.7,Math.sin(a)*2.0,hollow);c.scale.y=0.5}
 const fallen=cyl(0.55,0.75,4.6,MM.bark2,-4.6,0.62,-2.9,setD,20);fallen.rotation.z=Math.PI/2.12;fallen.rotation.y=0.35;
 const fallenEnd=cyl(0.56,0.56,0.12,MM.sponge,-6.6,0.66,-2.3,setD,20);fallenEnd.rotation.z=Math.PI/2.12;fallenEnd.rotation.y=0.35;
 for(let i=0;i<8;i++){const chunk=sph(0.22+rnd()*0.25,MM.sponge,3.2+rnd()*3.4,0.18,-2.4-rnd()*1.6,setD);chunk.scale.y=0.6}
 const sprout=new THREE.Group();sprout.position.set(-3.6,0,-3.2);setD.add(sprout);
 cyl(0.07,0.11,1.1,MM.bark2,0,0.55,0,sprout,10);palmate(sprout,0,1.35,0,1.15);palmate(sprout,0.35,1.15,0.2,0.9);
 board('2,000+ YEARS?',-6.9,3.9,-3.6,0.18,0.95,setD,'RADIOCARBON SAMPLES');board('WHY COLLAPSE?',7.0,3.9,-3.6,-0.18,0.95,setD,'STILL DEBATED');
 board('HOLLOW GIANT',0,7.4,-11.5,0,1.0,setD,'FUSED OLD STEMS')}
// buah baobab digenggam Noro
const fruitProp=new THREE.Group();scene.add(fruitProp);
{const fr=sph(0.24,MM.fruit,0,0,0,fruitProp);fr.scale.set(0.82,1.5,0.82);
 for(let i=0;i<14;i++){const a=rnd()*6.28,y=(rnd()-0.5)*0.55;
  const dot=sph(0.035,MM.fruit2,Math.cos(a)*0.18,y,Math.sin(a)*0.18,fruitProp);dot.castShadow=false}
 cyl(0.025,0.035,0.42,MM.branch,0,0.52,0,fruitProp,8);sph(0.05,MM.branch,0,0.74,0,fruitProp);
 // jari mitten putih MENUTUP tangkai penuh: kluster jari+ jempol mengelilingi stem di y0.48,
 // stem lewat tengah genggaman (depan tertutup jari, bukan mitten melayang di samping tangkai)
 const gripM=mat('#ffffff',0.55);
 for(const [gx,gz,gr] of [[0,0.05,0.058],[0.048,0.018,0.052],[-0.048,0.018,0.052],[0.028,-0.042,0.05],[-0.028,-0.042,0.05],[0,0.01,0.064]]){
  const fg=sph(gr,gripM,gx,0.48,gz,fruitProp);fg.scale.set(1,1.25,1)}}
function holdFruit(c){fruitProp.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 // buah ditarik DALAM jangkauan lengan noodle (sd0.62->0.38,f0.5->0.42): target tangan lama
 // di luar reach IK sehingga mitten berhenti sebelum tangkai; kini target = tengah stem persis
 const P=c.root.position.clone().addScaledVector(f,0.42).addScaledVector(sd,0.38);P.y=1.04;
 fruitProp.scale.setScalar(0.62);fruitProp.position.copy(P);fruitProp.rotation.set(0.08,c.root.rotation.y,0.14);
 arm(c,'Left',P.clone().add(V(0,0.30,0)),dirW(c,1,-0.4,0.3))}
// botol air digenggam Leo
const bottle=new THREE.Group();scene.add(bottle);
{cyl(0.16,0.18,0.62,MM.glass,0,0,0,bottle,18);cyl(0.14,0.16,0.42,MM.waterCore,0,-0.07,0,bottle,18);
 cyl(0.07,0.12,0.2,MM.glass,0,0.4,0,bottle,14);cyl(0.085,0.085,0.11,MM.blue,0,0.55,0,bottle,14);
 box(0.3,0.2,0.02,MM.white,0,-0.02,0.175,bottle);box(0.22,0.07,0.025,MM.orange,0,0.02,0.18,bottle)}
function holdBottle(c){bottle.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.48).addScaledVector(sd,-0.3);P.y=1.08;
 bottle.scale.setScalar(0.62);bottle.position.copy(P);bottle.rotation.set(-0.06,c.root.rotation.y,-0.1);
 arm(c,'Right',P.clone().add(V(0,-0.05,0)),dirW(c,-1,-0.3,0.4))}
const stick=new THREE.Group();scene.add(stick);
{cyl(0.035,0.045,2.5,MM.wood,0,0,0,stick,10);sph(0.075,MM.wood2,0,1.28,0,stick);cyl(0.05,0.06,0.3,MM.black,0,-1.28,0,stick,8)}
function holdStick(c){stick.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.4).addScaledVector(sd,0.42);P.y=1.1;
 stick.scale.setScalar(0.6);stick.position.copy(P);stick.rotation.set(0.1,c.root.rotation.y,0.14);
 arm(c,'Left',P.clone().add(V(0,0.16,0)),dirW(c,1,-0.4,0.3))}

let focus=V(0,1,0),dofAp=0.004,camDist=5,shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone();camDist=p.distanceTo(tg);window.__cam={p:p.toArray(),tg:tg.toArray(),fov,roll}}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<35?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
const camU=(t,li)=>{const p=prog(t,li);return 0.18*p+0.82*eio(p)};
function camCrane(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0022;look(vl(pa,pb,u),vl(ta,tb,u),lerp(60,54,u))}
function camHero(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0075;look(vl(pa,pb,u),vl(ta,tb,u),40)}
function camOTS(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.008;look(vl(pa,pb,u),vl(ta,tb,u),42)}
function shotDur(li){const a=li===0?0:L(li)-0.08,b=li<35?L(li+1)-0.08:DUR;return Math.max(0.5,b-a)}
function camSnap(t,li,pa,pb,ta,tb){const u=prog(t,li),s=1-Math.pow(1-clamp(u/0.22),3);dofAp=0.009;look(vl(pa,pb,camU(t,li)),vl(ta,tb,camU(t,li)),lerp(52,33,s))}
function camWhip(t,li,pa,pb,ta,tb){const u=prog(t,li),w0=0.40,w1=w0+0.28/shotDur(li);let w=clamp((u-w0)/(w1-w0));w=w*w*(3-2*w);const k=Math.min(1,w*0.9+0.1*camU(t,li));dofAp=0.006;look(vl(pa,pb,k),vl(ta,tb,k),43,Math.sin(w*Math.PI)*0.05)}
function camDollyZoom(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.007;look(vl(pa,pb,u),vl(ta,tb,u),lerp(47,32,u),0.055)}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;stick.visible=false;fruitProp.visible=false;bottle.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(maya,x1,z1,ry1);place(finn,x2,z2,ry2)}
const CARDS=[["POOL INSIDE?!", 300, 120, "#ffe36b"], ["COMPLETELY DRY?!", 285, 72, "#ffffff"], ["SPONGY WOOD", 300, 104, "#7ff2e2"], ["UPSIDE-DOWN GIANT", 285, 72, "#ffe36b"], ["100,000 LITRES?!", 285, 72, "#ffffff"], ["ESTIMATES VARY", 300, 104, "#7ff2e2"], ["SIX IN MADAGASCAR", 285, 72, "#ffe36b"], ["RENALA", 300, 120, "#ffffff"], ["RESPECT THE NAME", 285, 72, "#7ff2e2"], ["ROOTS IN THE SKY", 285, 72, "#ffe36b"], ["DROP ITS LEAVES?", 285, 72, "#ffffff"], ["LOSE LESS WATER", 285, 72, "#7ff2e2"], ["GIANT SPONGE", 300, 104, "#ffe36b"], ["NOT SOLID TIMBER?", 285, 72, "#ffffff"], ["WATER-FILLED TISSUE", 285, 64, "#7ff2e2"], ["NEW LEAVES FIRST", 285, 72, "#ffe36b"], ["BEFORE PAYDAY!", 300, 104, "#ffffff"], ["REFILL THE TRUNK", 285, 72, "#7ff2e2"], ["ONE-NIGHT FLOWERS", 285, 72, "#ffe36b"], ["AFTER DARK?!", 300, 104, "#ffffff"], ["BATS + MOTHS + LEMURS", 285, 56, "#7ff2e2"], ["POLLEN ON FACES", 285, 72, "#ffe36b"], ["NIGHT SHIFT", 300, 104, "#ffffff"], ["FAR FEWER SEEDS", 285, 72, "#7ff2e2"], ["2,000+ YEARS OLD", 285, 72, "#ffe36b"], ["COUNT THE RINGS?", 285, 72, "#ffffff"], ["RADIOCARBON DATING", 285, 64, "#7ff2e2"], ["EMPTY CAVITY", 300, 104, "#ffe36b"], ["WHY COLLAPSED?", 300, 104, "#ffffff"], ["STILL DEBATED", 300, 104, "#7ff2e2"], ["SIZE + DECAY TOO", 285, 72, "#ffe36b"], ["NOT PROVEN ALONE?", 285, 72, "#ffffff"], ["PROTECT THE GIANTS", 285, 64, "#7ff2e2"], ["MOTHER OF THE FOREST", 285, 56, "#ffe36b"], ["POOL + SPONGE!", 300, 104, "#ffffff"], ["MIGHTY RENALA", 300, 104, "#ffe36b"]];
const OFFS=[0, 0, 0, 0, 40, 40, 0, 0, 0, 0, 0, 40, 40, 40, 40, 40, 40, 40, 80, 80, 80, 80, 80, 80, 120, 120, 120, 120, 120, 120, 120, 120, 120, 0, 0, 0]
const TYPES=["hero", "whip", "snap", "crane", "ots", "dolly", "hero", "whip", "ots", "crane", "hero", "snap", "dolly", "whip", "hero", "snap", "whip", "snap", "crane", "hero", "ots", "crane", "whip", "hero", "ots", "whip", "hero", "crane", "ots", "hero", "crane", "whip", "dolly", "crane", "hero", "crane"]
for(let li=0;li<36;li++){const off=OFFS[li],type=TYPES[li];
 shot(li,t=>{hideAll();const sp=SPEAKER[li];
  duo(off-0.95,0.45,off+1.1,-0.35,0.1,-0.16);if(li===0)place(finn,off+3.8,-0.9,-0.16);idle(maya,t);idle(finn,t);if(off===120||off===80){place(guide,off-3.4,0.25,0.45);idle(guide,t);face(guide,'calm');holdStick(guide)}else if(li===35){place(guide,off+2.55,0.15,-0.5);idle(guide,t);face(guide,'grin');wave(guide,t+0.4)}
  face(maya,sp==='maya'?'grin':'wide');face(finn,sp==='finn'?'wide':'calm');
  if(li===35){wave(maya,t);face(maya,'grin');face(finn,'grin')}else{pointAt(maya,V(off+0.4,2.2,-4.5));}
  holdFruit(maya);if(li!==35)holdBottle(finn);
  if(li===33||li===35){crowd.slice(1).forEach((c,i)=>{place(c,off-3.9+i*1.35,-0.9-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');if(li===35)wave(c,t+i*0.22)})}
  // HOOK li0 (0-2,94dtk) framing khusus gerbang 60-70%: kamera hero jauh lebih dekat ke Noro
  // (dz 5,4->4,65 push-in 4,25, target setinggi dada) => karakter ~61%->68% tinggi frame,
  // topi di bawah kartu, wajah utuh, dua kaki+sepatu tetap di dalam frame di atas tepi bawah.
  if(li===0){camHero(t,li,V(off-0.80,1.02,4.45),V(off-0.82,1.08,4.05),V(off-0.88,1.14,0),V(off-0.90,1.18,0));dofAp=0.0032}
  else if(type==='hero')camHero(t,li,V(off-0.1,0.95,5.4),V(off-0.12,1.08,4.7),V(off+0.1,1.95,-2),V(off+0.12,2.05,-2.3));
  else if(type==='ots')camOTS(t,li,V(off+2.1,1.6,2.9),V(off+1.85,1.55,2.25),V(off-0.5,1.5,-2.2),V(off-0.55,1.55,-2.5));
  else if(type==='snap')camSnap(t,li,V(off+1.0,2.5,5.8),V(off+0.7,2.35,4.4),V(off+0.3,2.7,-3.2),V(off+0.32,2.75,-3.5));
  else if(type==='crane')camCrane(t,li,V(off+0.5,4.2,8.2),V(off+0.1,2.7,6.1),V(off+0.3,1.65,-3.2),V(off+0.4,1.6,-3.6));
  else if(type==='whip')camWhip(t,li,V(off-2.7,1.6,4.1),V(off+2.1,1.6,3.9),V(off-1.1,1.5,-1.4),V(off+0.8,1.5,-1.4));
  else camDollyZoom(t,li,V(off+1.9,1.45,2.9),V(off+2.5,1.6,4.4),V(off,1.4,-1.6),V(off-0.1,1.45,-1.8));
  shadowR=type==='crane'?16:11;
  if(sp==='finn')bangAt=headC(finn).add(V(0.32,0.55,0));
  cardAt=CARDS[li];});}
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(["pool", "swimming", "trunk", "dry", "because", "spongy", "rainwater", "droughts", "baobab", "madagascar", "africa", "hundred", "thousand", "litres", "estimates", "species", "six", "renala", "mother", "forest", "respect", "branches", "roots", "sky", "leaves", "water", "tissue", "sponge", "solid", "timber", "stored", "flush", "savings", "refill", "dusk", "flowers", "night", "pollinates", "bats", "moths", "lemurs", "pollen", "nectar", "seeds", "african", "rings", "radiocarbon-date", "hollow", "cavity", "collapsed", "debate", "drought", "decay", "climate", "protecting", "subscribe"]);
function caption(t){let w=null,i=-1;for(let k=0;k<ALLW.length;k++)if(t>=ALLW[k].t-0.02){w=ALLW[k];i=k}
 if(!w)return;const nx=ALLW[i+1],end=nx?Math.min(nx.t-0.02,w.e+0.35):w.e+0.35;if(t>end)return;
 const txt=w.w.replace(/["“”]/g,'');const S=WW/1080,p=backOut((t-w.t+0.02)/0.12);
 og.save();og.translate(WW/2,HH*0.79);og.scale(S*(0.82+0.18*p),S*(0.82+0.18*p));
 og.font='104px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';
 const k=Math.min(1,840/og.measureText(txt).width);og.scale(k,k);og.lineWidth=22;og.strokeStyle='#000';og.strokeText(txt,0,0);
 og.fillStyle=KEYWORDS.has(txt.toLowerCase().replace(/[^a-z-]/g,''))?'#ffe14d':'#ffffff';og.fillText(txt,0,0);og.restore()}
function cardDraw(t){if(!cardAt)return;const[text,y,sz,colr]=cardAt;const S=WW/1080;og.save();og.translate(WW/2,y*S);og.scale(S,S);og.rotate(-0.03);
 og.font=`${sz}px Anton, sans-serif`;og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';og.lineWidth=sz*0.2;og.strokeStyle='#000';og.strokeText(text,0,0);og.fillStyle=colr;og.fillText(text,0,0);og.restore()}
function bangDraw(t){if(!bangAt)return;const p=bangAt.clone().project(camera);if(p.z>1)return;const x=(p.x+1)/2*WW,y=(1-p.y)/2*HH,S=WW/1080,s=1+0.08*Math.sin(t*30);
 og.save();og.translate(x,y);og.scale(S*s,S*s);og.font='120px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineWidth=18;og.strokeStyle='#000';og.strokeText('!',0,0);og.fillStyle='#ffe14d';og.fillText('!',0,0);og.restore()}
// Gerbang dialog 02:38: pembicara medium-closeup, wajah utuh margin aman.
const CHARMAP={maya,finn};
function dialogueFrame(t){const li=lineAt(t),sp=SPEAKER[li],c=CHARMAP[sp];window.__speaker=null;if(!c||!c.root.visible)return;
 c.root.updateMatrixWorld(true);const head=headC(c);const cam0=camera.position.clone(),fov=camera.fov;
 const tanF=Math.tan(fov*Math.PI/360),dNeed=0.48/(0.25*2*tanF*(WW/HH));
 const dir=cam0.clone().sub(head);const dist=dir.length();dir.normalize();dir.y=clamp(dir.y,-0.12,0.42);dir.normalize();
 camera.updateMatrixWorld(true);const hn0=head.clone().project(camera);
 // NO-GETAR (Kondo 13 Des 2026): boolean threshold reframe snapped wide<->close on alternate
 // frames. Continuous seek-safe blend instead: weight eases in over the line and scales
 // with how far the shot camera is from dialogue distance. No snap. (pola svalbard-vault)
 const excess=clamp((dist-dNeed*0.75)/(dNeed*0.35));
 const edge=clamp((Math.abs(hn0.x)-0.42)/0.3);
 // li0 hook: framing authored 60-70% di shot; dialogue blend dimatikan agar tidak menarik
 // target ke kepala dan mengecilkan/menggeser karakter keluar gerbang hook.
 const w=li===0?0:eio(clamp(prog(t,li)/0.22))*clamp(Math.max(excess,edge))*0.92;
 const need=w>0.02;
 if(need){const pos=head.clone().addScaledVector(dir,Math.min(dist,dNeed));pos.y=Math.max(pos.y,head.y-0.55);
  const upper=head.clone();upper.y-=0.30;look(vl(cam0,pos,w),vl(focus,upper,w),fov,(window.__cam&&window.__cam.roll)||0)}
 camera.updateMatrixWorld(true);const right=V(1,0,0).applyQuaternion(camera.quaternion);
 const a=head.clone().addScaledVector(right,-0.24).project(camera),bb=head.clone().addScaledVector(right,0.24).project(camera);
 const top=head.clone();top.y+=0.26;const tp=top.project(camera),fp=c.root.position.clone().project(camera),hn=head.clone().project(camera);
 const toCam=camera.position.clone().sub(head).normalize();
 window.__speaker={li,sp,faceWidthPct:+(Math.abs(bb.x-a.x)/2*100).toFixed(1),bodyHeightPct:+(Math.abs(tp.y-fp.y)/2*100).toFixed(1),
  headNdc:[+hn.x.toFixed(3),+hn.y.toFixed(3)],dist:+camera.position.distanceTo(head).toFixed(2),
  facingDot:+dirW(c,0,0,1).dot(toCam).toFixed(2),reframed:need}}
window.__auditAt=t=>{let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);dialogueFrame(t);return{shot:i,cam:window.__cam,speaker:window.__speaker}};
function render(t){
 let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);dialogueFrame(t);
 const li=lineAt(t),sp=SPEAKER[li];
 if(talking(li,t)){if(sp==='maya'&&maya.root.visible)face(maya,'talk');if(sp==='finn'&&finn.root.visible)face(finn,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 for(const l of leafDiscs){l.d.rotation.set(Math.sin(t*2.6+l.ph)*0.3,l.rz+Math.sin(t*1.9+l.ph)*0.25,l.rz+Math.cos(t*2.2+l.ph)*0.18)}
 for(const b of bats){const a=t*0.55+b.ph;b.g.position.set(b.cx+Math.cos(a)*b.r,b.cy+Math.sin(t*1.7+b.ph)*0.28,b.cz+Math.sin(a)*b.r*0.55);b.g.rotation.y=-a;const flap=Math.sin(t*9+b.ph)*0.65;for(const w of b.wings)w.wg.rotation.z=w.sd*flap}
 for(const m of moths){m.g.position.set(m.cx+Math.sin(t*1.3+m.ph)*0.55,m.cy+Math.sin(t*2.6+m.ph)*0.3,m.cz+Math.cos(t*1.1+m.ph)*0.35);m.g.rotation.y=Math.sin(t*1.3+m.ph)*0.8;const flap=Math.sin(t*16+m.ph)*0.7;for(const w of m.wings)w.wg.rotation.z=w.sd*flap}
 for(const f of flowers){f.g.rotation.z=Math.sin(t*1.4+f.ph)*0.07;f.g.position.y=f.y+Math.sin(t*1.1+f.ph)*0.06}
 for(const wc of waterCores){const s=1+Math.sin(t*1.6)*0.012;wc.scale.set(s,1,0.42*s)}
 const f=focus.clone();const texel=(2*shadowR)/4096;f.x=Math.round(f.x/texel)*texel;f.y=Math.round(f.y/texel)*texel;f.z=Math.round(f.z/texel)*texel; // texel snap: shadow edges must not crawl
 sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camDist;post.bokeh.uniforms.aperture.value=dofAp;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
