// Video 189 Lake Retba Pink Salt — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
// dua kaki+sepatu, benda realistis (trough/truss/menara/kapal ref Wikimedia) grip benar, kamera crane/hero/OTS/ECU snap/whip/dolly Dutch. TANPA Tommy/Raka.
import * as THREE from 'three';
import { makeStickRig } from './stickrig.js';
import { makePost } from './post.js';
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
const SPEAKER=['awa','leo','awa','awa','leo','narr','narr','leo','awa','narr','leo','awa','narr','leo','awa','narr','narr','leo','awa','narr','leo','awa','narr','leo','awa','narr','leo','awa','narr','leo','awa','narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#b8c8d4');
scene.fog=new THREE.Fog('#d8c8b0',40,140);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.70;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
const awa=SR.build({...base,jacket:'#0f7a6e',jacket2:'#0a5a50',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#f2cf2c'],hat:'cap',hatCol:'#f2cf2c'});
const leo=SR.build({...base,jacket:'#e86a10',jacket2:'#b84e08',style:'tunic',details:['tie','vestBtn','hanky','belt'],tieCol:'#1c3a5e',beltCol:'#3a2416',pattern:['vest','#8e1b22'],hat:'beret',hatCol:'#1c3a5e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const ALL=[awa,leo,...crowd];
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
let seed=189;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#38607e');gr.addColorStop(0.55,'#a88a5e');gr.addColorStop(1,'#e0aa6e');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 for(let i=0;i<14;i++){const cl=new THREE.Group();cl.position.set(-60+rnd()*120,17+rnd()*10,-55-rnd()*30);scene.add(cl);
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
// ===== Video 189 sets ref ref-photos/: air mauve-pink, pirogue kayu, sekop panjang, keranjang saring, gundukan garam, dune =====
const texPink=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b85a72';g.fillRect(0,0,w,h);
 for(let i=0;i<1100;i++){g.fillStyle=['#d48a9a','#b0687c','#e8a8b4','#9a5a6e','#f2c4cc'][i%5];g.globalAlpha=i%5>=3?0.5:0.4;g.fillRect(rnd()*w,rnd()*h,i%5>=3?5:26,2)}g.globalAlpha=1},7,7);
const texGreenW=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#3e6a72';g.fillRect(0,0,w,h);
 for(let i=0;i<1000;i++){g.fillStyle=['#4e7e86','#2e545c','#8ab8bc','#cfe4e0'][i%4];g.globalAlpha=0.45;g.fillRect(rnd()*w,rnd()*h,i%4>=2?5:24,2)}g.globalAlpha=1},7,7);
const texSand=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d8bc8e';g.fillRect(0,0,w,h);
 for(let i=0;i<2000;i++){g.fillStyle=['#c8a876','#e8d0a2','#b89a68','#f2e2bc'][i%4];g.globalAlpha=0.55;g.fillRect(rnd()*w,rnd()*h,4,2)}g.globalAlpha=1},8,4);
const texSalt=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#f4efe2';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=['#ffffff','#e2dac6','#d0c6ac','#faf6ea'][i%4];g.globalAlpha=0.7;g.fillRect(rnd()*w,rnd()*h,3+rnd()*5,2+rnd()*3)}g.globalAlpha=1},3,2);
const texWoodP=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#8a6a4a';g.fillRect(0,0,w,h);
 for(let i=0;i<7;i++){g.fillStyle=['#7a5c3e','#9a7852','#6e5236'][i%3];g.globalAlpha=0.8;g.fillRect(0,i*h/7,w,h/7)}
 g.globalAlpha=0.6;g.strokeStyle='#4e3822';for(let i=0;i<90;i++){g.lineWidth=2;g.beginPath();let y=rnd()*h;g.moveTo(0,y);g.bezierCurveTo(w*0.3,y+6-rnd()*12,w*0.7,y-5+rnd()*10,w,y);g.stroke()}g.globalAlpha=1},2,1);
const MM={pink:mat('#ffffff',0.18,0.05,texPink),greenW:mat('#ffffff',0.2,0.05,texGreenW),sand:mat('#ffffff',1,0,texSand),
 salt:mat('#ffffff',0.92,0,texSalt),woodP:mat('#ffffff',0.9,0,texWoodP),wood:mat('#7a4c28',0.9),wood2:mat('#96602f',0.9),
 steel:mat('#4a5258',0.4,0.75),steel2:mat('#8a9298',0.35,0.8),black:mat('#17141a',0.6),white:mat('#f6f0e2',0.7),
 red:mat('#d92323',0.45),orange:mat('#e86a10',0.55),cell:mat('#d4743a',0.45),cell2:mat('#b44a5e',0.45),nuc:mat('#6e2a3a',0.5),
 goo:new THREE.MeshStandardMaterial({color:'#ff5a3a',emissive:'#a82a08',emissiveIntensity:0.6,roughness:0.25}),
 glass:new THREE.MeshStandardMaterial({color:'#cfeaf2',transparent:true,opacity:0.28,roughness:0.08}),
 green:mat('#2e7a3e',0.9),green2:mat('#4a9a4e',0.9),trunk:mat('#5a3a22',0.95),blue:mat('#1c5a8e',0.55,0.25),
 sack:mat('#e8e0cc',0.95),fish:mat('#9ab8c4',0.35,0.55),rice:mat('#e8a83a',0.8),yellow:mat('#f2cf2c',0.6)};
function saltMound(parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const c=mesh(new THREE.ConeGeometry(1.05,1.5,22),MM.salt,0,0.75,0,g);
 for(let i=0;i<16;i++){const a=rnd()*6.28,rr=0.35+rnd()*0.75;const lump=sph(0.13+rnd()*0.14,MM.salt,Math.cos(a)*rr,1.5*(1-rr/1.15)*0.82,Math.sin(a)*rr,g);lump.scale.y=0.6}
 sph(0.16,MM.salt,0,1.52,0,g).scale.y=0.7;return g}
function boat(parent,x,y,z,ry=0,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 const hull=box(4.6,0.62,1.25,MM.woodP,0,0.31,0,g);
 const bow=mesh(new THREE.ConeGeometry(0.62,1.5,4),MM.woodP,2.95,0.31,0,g);bow.rotation.set(0,Math.PI/4,-Math.PI/2);bow.scale.set(1,1,0.55);
 const stern=mesh(new THREE.ConeGeometry(0.62,1.1,4),MM.woodP,-2.7,0.31,0,g);stern.rotation.set(0,Math.PI/4,Math.PI/2);stern.scale.set(1,1,0.55);
 box(4.7,0.09,1.38,MM.wood,0,0.66,0,g);box(4.2,0.08,0.95,MM.wood2,0,0.6,0,g);
 for(const bx of[-1.5,0,1.5])box(0.34,0.07,1.05,MM.wood,bx,0.72,0,g);
 const pile=sph(0.85,MM.salt,0.7,0.72,0,g);pile.scale.set(1.5,0.55,0.75);
 const pile2=sph(0.6,MM.salt,-1.1,0.7,0.1,g);pile2.scale.set(1.3,0.5,0.7);
 const pole=cyl(0.035,0.045,3.4,MM.wood,-0.4,1.15,0.55,g,8);pole.rotation.z=1.05;
 return g}
function sack(parent,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 const b=sph(0.42,MM.sack,0,0.42,0,g);b.scale.set(1,1.15,0.82);
 cyl(0.2,0.3,0.24,MM.sack,0,0.94,0,g,12);const tie=mesh(new THREE.TorusGeometry(0.21,0.035,8,16),MM.wood,0,0.86,0,g);tie.rotation.x=Math.PI/2;
 sph(0.2,MM.salt,0,1.06,0,g).scale.y=0.45;return g}
function dune(parent,x,y,z,s=1){const d=sph(6,MM.sand,x,y,z,parent);d.scale.set(1.6*s,0.32*s,0.7*s);d.castShadow=false;return d}
const boats=[],mounds=[];
const lake=new THREE.Group();scene.add(lake);
{box(22,0.5,3.8,MM.sand,0,-0.25,1.7,lake);
 const water=box(46,0.18,24,MM.pink,0,-0.30,-11.5,lake);water.castShadow=false;
 box(46,0.3,1.4,MM.salt,0,-0.28,-0.9,lake).castShadow=false;
 dune(lake,-11,-0.6,-24,1.15);dune(lake,2,-0.8,-27,1.4);dune(lake,14,-0.6,-24,1.1);
 for(const [x,z,s] of[[-13,-19,1.0],[-7,-20,0.8],[8,-20,0.95],[14,-19,0.8],[0,-21,0.7]])tree(lake,x,z,s,0.4);
 boats.push(boat(lake,-3.4,-0.28,-4.3,0.16,1.05));boats.push(boat(lake,3.9,-0.28,-5.9,-0.22,1.15));boats.push(boat(lake,0.2,-0.3,-10.5,0.05,1.25));
 mounds.push(saltMound(lake,-5.6,0,-1.15,1.15));mounds.push(saltMound(lake,5.9,0,-1.3,1.3));mounds.push(saltMound(lake,-8.2,0,0.4,0.85));mounds.push(saltMound(lake,8.4,0,0.2,0.9));
 sack(lake,-4.3,0,0.7,0.4);sack(lake,-3.6,0,0.25,-0.3);sack(lake,4.6,0,0.55,0.2);sack(lake,7.2,0,-0.5,0.7);
 board('LAKE RETBA',-6.9,3.2,-2.4,0.2,0.95,lake,'LAC ROSE');board('40% SALT',7.0,3.3,-2.4,-0.2,0.9,lake,'IN PLACES');
 board('SENEGAL',0,4.6,-9.5,0,1.05,lake,'NEAR DAKAR');
 // meja ikan + thieboudienne kanan
 const tbl=new THREE.Group();tbl.position.set(5.3,0,1.7);tbl.rotation.y=-0.35;lake.add(tbl);
 box(2.4,0.14,1.2,MM.wood,0,0.85,0,tbl);for(const [lx,lz] of[[-1.05,-0.45],[1.05,-0.45],[-1.05,0.45],[1.05,0.45]])box(0.14,0.85,0.14,MM.wood,lx,0.42,lz,tbl);
 for(let i=0;i<3;i++){const f=new THREE.Group();f.position.set(-0.65,0.98,-0.32+i*0.32);f.rotation.y=0.12*(i-1);tbl.add(f);
  const fb=sph(0.34,MM.fish,0,0,0,f);fb.scale.set(1.7,0.38,0.5);
  const tail=mesh(new THREE.ConeGeometry(0.16,0.34,4),MM.fish,-0.68,0,0,f);tail.rotation.z=Math.PI/2;tail.scale.z=0.35;
  sph(0.035,MM.black,0.42,0.05,0.13,f);const saltTop=sph(0.3,MM.salt,0,0.09,0,f);saltTop.scale.set(1.5,0.3,0.55)}
 const bowl=cyl(0.52,0.3,0.3,MM.blue,0.68,1.06,0,tbl,20);const rice=sph(0.46,MM.rice,0.68,1.22,0,tbl);rice.scale.y=0.42;
 for(let i=0;i<7;i++){const v=sph(0.09,i%2?MM.red:MM.green,0.68+(rnd()-0.5)*0.6,1.36,(rnd()-0.5)*0.5,tbl);v.scale.y=0.6}
 // jar shea butter kiri
 const jar=new THREE.Group();jar.position.set(-5.2,0,1.9);lake.add(jar);
 cyl(0.42,0.46,0.72,mat('#e8dcc0',0.5),0,0.36,0,jar,20);cyl(0.44,0.44,0.12,MM.wood2,0,0.78,0,jar,20);
 const butter=sph(0.34,mat('#f6e8c8',0.45),0,0.86,0,jar);butter.scale.y=0.4;
 board('SHEA BUTTER',-5.2,1.75,1.55,0.25,0.62,lake,'SKIN SHIELD');
 for(const px of[-9.5,9.8]){cyl(0.05,0.07,2.7,MM.wood,px,1.35,-0.6,lake,8);
  sph(0.16,new THREE.MeshStandardMaterial({color:'#ffe8b0',emissive:'#ffb45e',emissiveIntensity:1.5}),px,2.85,-0.6,lake).castShadow=false}}
// SET B algae petri x+40
const algae=new THREE.Group();algae.position.x=40;scene.add(algae);const cells=[];let sunBall=null;
{box(18,0.5,5.2,MM.sand,0,-0.25,1.2,algae);box(30,9,1.2,mat('#a86a76',0.95),0,2.8,-5.2,algae);
 const dish=cyl(2.5,2.5,0.24,MM.glass,0.3,3.0,-3.6,algae,44);dish.rotation.x=Math.PI/2;dish.castShadow=false;
 mesh(new THREE.TorusGeometry(2.5,0.1,10,52),MM.steel2,0.3,3.0,-3.46,algae);
 const agar=cyl(2.36,2.36,0.1,mat('#c47a8a',0.5),0.3,3.0,-3.68,algae,44);agar.rotation.x=Math.PI/2;
 for(let i=0;i<30;i++){const a=rnd()*6.28,rr=Math.sqrt(rnd())*1.9;
  const cx=0.3+Math.cos(a)*rr,cy=3.0+Math.sin(a)*rr*0.92;
  const cell=sph(0.3+rnd()*0.14,i%2?MM.cell:MM.cell2,cx,cy,-3.42+rnd()*0.14,algae);cell.scale.z=0.55;
  const nuc=sph(0.13,MM.nuc,cx+0.05,cy+0.04,-3.2,algae);nuc.scale.z=0.5;
  const flag=cyl(0.012,0.012,0.55,MM.goo,cx+0.34,cy+0.2,-3.3,algae,5);flag.rotation.z=-0.9;flag.castShadow=false;
  cells.push({cell,nuc,ph:rnd()*6.28})}
 for(let i=0;i<8;i++){const pts=[];for(let k=0;k<=8;k++){const u=k/8;pts.push(V(-1.5+u*3.6,1.5+u*3.1+Math.sin(u*9+i)*0.3,-3.05))}
  const tube=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,0.03,7),MM.goo,0,0,0,algae);tube.castShadow=false}
 sunBall=sph(0.85,new THREE.MeshStandardMaterial({color:'#ffd76e',emissive:'#ff9a2e',emissiveIntensity:1.9}),5.6,6.1,-4.4,algae);sunBall.castShadow=false;
 for(let i=0;i<10;i++){const a=i/10*6.28;const ray=cyl(0.035,0.035,0.85,MM.yellow,5.6+Math.cos(a)*1.25,6.1+Math.sin(a)*1.25,-4.4,algae,6);ray.rotation.z=a+Math.PI/2;ray.castShadow=false}
 // kacamata hitam raksasa (analogi sunscreen)
 const shades=new THREE.Group();shades.position.set(-4.6,2.5,-2.6);shades.rotation.y=0.3;algae.add(shades);
 for(const sd of[-1,1]){const lens=box(1.05,0.72,0.09,MM.black,sd*0.62,0,0,shades);lens.rotation.y=sd*0.12}
 box(0.34,0.1,0.09,MM.black,0,0.14,0,shades);
 board('DUNALIELLA',4.9,4.1,-3.9,-0.15,0.9,algae,'SALINA');board('RED SUNSCREEN',-5.0,4.2,-3.9,0.15,0.85,algae,'PIGMENT');
 cyl(0.1,0.14,1.15,MM.steel,0.3,0.85,-3.6,algae,10);box(1.7,0.15,0.8,MM.steel,0.3,0.32,-3.6,algae)}
// SET C banjir x+80
const flood=new THREE.Group();flood.position.x=80;scene.add(flood);let floodWater=null,pumpFlow=[];
{box(22,0.5,5.2,MM.sand,0,-0.25,1.2,flood);
 floodWater=box(46,0.2,26,MM.greenW,0,0.12,-13,flood);floodWater.castShadow=false;
 dune(flood,-11,-0.4,-24,1.1);dune(flood,10,-0.5,-25,1.25);
 boats.push(boat(flood,-3.8,0.18,-6.2,0.3,1.05));boats.push(boat(flood,4.4,0.18,-8,-0.18,1.15));
 const fm1=saltMound(flood,-6.0,0,-1.2,0.75);fm1.scale.y=0.45;const fm2=saltMound(flood,6.4,0,-1.4,0.85);fm2.scale.y=0.5;
 board('2022 FLOODS',0,4.5,-9.5,0,1.05,flood,'PINK ERASED');board('NO SALT',-7.0,3.1,-2.4,0.2,0.9,flood,'NO PINK');
 // pompa + pipa ke laut
 const pump=new THREE.Group();pump.position.set(5.6,0,1.3);pump.rotation.y=-0.5;flood.add(pump);
 box(1.5,0.85,0.95,MM.red,0,0.55,0,pump);box(1.1,0.5,0.7,MM.black,0,1.2,0,pump);
 cyl(0.3,0.3,0.5,MM.steel2,-0.55,0.55,0.55,pump,16).rotation.x=Math.PI/2;
 for(const [lx,lz] of[[-0.6,-0.35],[0.6,-0.35],[-0.6,0.35],[0.6,0.35]]){const wh=cyl(0.3,0.3,0.16,MM.black,lx,0.3,lz,pump,16);wh.rotation.x=Math.PI/2}
 const pipePts=[V(80+5.2,0.75,0.9),V(80+3.4,0.45,-1.6),V(80+1.2,0.4,-4.4),V(80-0.8,0.42,-7.6),V(80-2.6,0.5,-11)];
 const pipe=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pipePts),40,0.17,12),MM.blue,0,0,0,scene);
 for(let i=0;i<7;i++){const drop=sph(0.13,MM.glass,0,0,0,scene);drop.castShadow=false;pumpFlow.push({drop,u:i/7,curve:new THREE.CatmullRomCurve3(pipePts)})}
 board('PUMP IT BACK',7.1,3.2,-2.2,-0.2,0.9,flood,'PIPES TO SEA');
 for(let i=0;i<22;i++){const rain=cyl(0.012,0.012,0.85,MM.glass,-11+rnd()*22,4.5+rnd()*3.5,-4-rnd()*8,flood,4);rain.rotation.z=0.28;rain.castShadow=false}}
// sekop panjang digenggam Awa (gagang kayu + bilah logam + garam)
const shovel=new THREE.Group();scene.add(shovel);
{const handle=cyl(0.04,0.045,2.5,MM.wood,0,0.55,0,shovel,10);
 const grip=mesh(new THREE.TorusGeometry(0.13,0.035,8,16),MM.wood2,0,1.86,0,shovel);
 const blade=box(0.44,0.62,0.05,MM.steel,0,-0.95,0,shovel);blade.rotation.x=0.18;
 const tip=mesh(new THREE.ConeGeometry(0.22,0.34,4),MM.steel,0,-1.38,0.05,shovel);tip.rotation.set(0,Math.PI/4,Math.PI);tip.scale.z=0.22;
 const heap=sph(0.22,MM.salt,0,-0.82,0.12,shovel);heap.scale.set(1.0,0.42,0.7)}
function holdShovel(c){shovel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.46).addScaledVector(sd,0.42);P.y=1.02+c.root.position.y;
 shovel.scale.setScalar(0.56);shovel.position.copy(P);shovel.rotation.set(0.22,c.root.rotation.y,0.20);
 arm(c,'Left',P.clone().add(V(0,0.28,0)),dirW(c,1,-0.4,0.3))}
// keranjang saring anyaman digenggam Leo
const basket=new THREE.Group();scene.add(basket);
{const rim=mesh(new THREE.TorusGeometry(0.52,0.05,9,26),MM.wood2,0,0.22,0,basket);rim.rotation.x=Math.PI/2;
 const bowl=cyl(0.52,0.3,0.46,mat('#b08a58',0.95),0,0,0,basket,20);
 for(let i=0;i<8;i++){const a=i/8*6.28;const rib=cyl(0.022,0.022,0.52,MM.wood,Math.cos(a)*0.44,0,Math.sin(a)*0.44,basket,6);rib.rotation.set(Math.sin(a)*0.42,0,-Math.cos(a)*0.42)}
 const saltIn=sph(0.44,MM.salt,0,0.2,0,basket);saltIn.scale.y=0.42;
 const h1=mesh(new THREE.TorusGeometry(0.3,0.03,8,18,Math.PI),MM.wood,0,0.24,0,basket)}
function holdBasket(c){basket.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.52).addScaledVector(sd,-0.18);P.y=0.92+c.root.position.y;
 basket.scale.setScalar(0.55);basket.position.copy(P);basket.rotation.set(-0.14,c.root.rotation.y,0.08);
 const grip=P.clone().addScaledVector(sd,-0.36);grip.y=1.06;
 arm(c,'Right',grip,dirW(c,-1,-0.3,0.4))}
let focus=V(0,1,0),dofAp=0.004,camDist=5,shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone();camDist=p.distanceTo(tg);window.__cam={p:p.toArray(),tg:tg.toArray(),fov,roll}}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<31?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
const camU=(t,li)=>{const p=prog(t,li);return 0.18*p+0.82*eio(p)};
function camCrane(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0022;look(vl(pa,pb,u),vl(ta,tb,u),lerp(60,54,u))}
function camHero(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0075;look(vl(pa,pb,u),vl(ta,tb,u),40)}
function camOTS(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.008;look(vl(pa,pb,u),vl(ta,tb,u),42)}
function shotDur(li){const a=li===0?0:L(li)-0.08,b=li<31?L(li+1)-0.08:DUR;return Math.max(0.5,b-a)}
function camSnap(t,li,pa,pb,ta,tb){const u=prog(t,li),s=1-Math.pow(1-clamp(u/0.22),3);dofAp=0.009;look(vl(pa,pb,camU(t,li)),vl(ta,tb,camU(t,li)),lerp(52,33,s))}
function camWhip(t,li,pa,pb,ta,tb){const u=prog(t,li),w0=0.40,w1=w0+0.28/shotDur(li);let w=clamp((u-w0)/(w1-w0));w=w*w*(3-2*w);const k=Math.min(1,w*0.9+0.1*camU(t,li));dofAp=0.006;look(vl(pa,pb,k),vl(ta,tb,k),43,Math.sin(w*Math.PI)*0.05)}
function camDollyZoom(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.007;look(vl(pa,pb,u),vl(ta,tb,u),lerp(47,32,u),0.055)}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;shovel.visible=false;basket.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(awa,x1,z1,ry1);place(leo,x2,z2,ry2)}
const CARDS=[['PINK LAKE?!',300,104,'#ffe36b'],['STRAWBERRY JUICE?',285,76,'#ffffff'],['RED SUNSCREEN',295,92,'#7ff2e2'],['40% SALT!',300,112,'#ffe36b'],
['SALTIER THAN SOUP?',285,76,'#ffffff'],['LAKE RETBA, SENEGAL',280,68,'#7ff2e2'],['DRY SEASON = PINK',290,84,'#ffe36b'],['STRAWBERRY LAKE?',290,84,'#ffffff'],
['JANUARY TO MARCH',290,84,'#7ff2e2'],['DUNALIELLA SALINA',285,76,'#ffe36b'],['ALGAE PAINTED IT?',290,84,'#ffffff'],['RED PIGMENT SHIELD',285,76,'#ffe36b'],
['LIKE SUNGLASSES',295,92,'#7ff2e2'],['FLOAT LIKE CORKS?',290,84,'#ffffff'],['DENSE BRINE LIFTS YOU',280,68,'#ffe36b'],['WAIST-DEEP HARVEST',285,76,'#7ff2e2'],
['SCRAPE THE SALT',295,92,'#ffe36b'],['OUCH! THAT BRINE!',290,84,'#ffffff'],['SHEA BUTTER SHIELD',285,76,'#7ff2e2'],['3,000 COLLECTORS',290,92,'#ffe36b'],
['MINING A PINK LAKE?',280,72,'#ffffff'],['38,000 TONNES A YEAR',280,72,'#ffe36b'],['SALT FOR THIEBOUDIENNE',272,62,'#7ff2e2'],['SEASONS THE DISH?',290,84,'#ffffff'],
['2022: PINK ERASED',290,84,'#ffe36b'],['FLOODWATER DILUTED IT',280,68,'#ffffff'],['NO SALT, NO PINK?',290,84,'#ffffff'],['JOBS VANISHED',295,92,'#ffe36b'],
['PIPES + PUMPS',295,92,'#7ff2e2'],['PUMPED BACK TO PINK?',280,72,'#ffffff'],['THE PINK RETURNED',290,84,'#ffe36b'],['SEASONS DINNER',295,92,'#7ff2e2']];

// SET D pasar ikan x+120 (anti-monoton)
const market=new THREE.Group();market.position.x=120;scene.add(market);
{box(24,0.5,6,MM.sand,0,-0.25,1.2,market);box(40,0.3,16,MM.pink,0,-0.42,-11,market).castShadow=false;
 dune(market,-12,-0.6,-20,1.1);dune(market,12,-0.6,-21,1.2);
 for(const mx of[-4.6,0,4.6]){const st=new THREE.Group();st.position.set(mx,0,-3.6);market.add(st);
  box(3.6,0.16,1.6,MM.wood,0,1.02,0,st);
  for(const [px,pz] of [[-1.65,0.65],[1.65,0.65],[-1.65,-0.65],[1.65,-0.65]])cyl(0.06,0.07,2.9,MM.wood,px,1.45,pz,st,8);
  const awn=box(4.0,0.09,2.2,mx===0?MM.red:MM.blue,0,2.95,0,st);awn.rotation.x=0.15;
  for(let i=0;i<4;i++){const f=new THREE.Group();f.position.set(-1.25+i*0.82,1.22,0.25);f.rotation.y=0.15*(i-1.5);st.add(f);
   const fb=sph(0.32,MM.fish,0,0,0,f);fb.scale.set(1.7,0.38,0.5);
   const tail=mesh(new THREE.ConeGeometry(0.15,0.32,4),MM.fish,-0.62,0,0,f);tail.rotation.z=Math.PI/2;tail.scale.z=0.35;
   const saltTop=sph(0.28,MM.salt,0,0.09,0,f);saltTop.scale.set(1.5,0.3,0.55)}
  sack(st,-1.5,0,1.15,0.3);sack(st,1.55,0,1.05,-0.4)}
 board('SALT MARKET',-5.4,3.1,-2.6,0.25,0.9,market,'FOR FISH');
 board('THIEBOUDIENNE',5.5,3.05,-2.6,-0.25,0.85,market,'NATIONAL DISH');
 mounds.push(saltMound(market,-7.6,0,-0.8,1.1));mounds.push(saltMound(market,7.8,0,-0.9,1.2));}

// ===== ANTI-MONOTON VARIETY DIRECTOR (14 Des 2026, poin 15 skill) =====
try{dialogueFrame=function(t,li){window.__speaker=null}}catch(e){}
try{director=function(t,li){if(typeof updateBlobs==='function')updateBlobs()}}catch(e){}
function vPoint(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function vAct(c,act,t,off){if(act==='walk')SR.clipAt(c,'walk',t*1.55+c.phase*2);
 else if(act==='run')SR.clipAt(c,'run',t*1.7+c.phase*2);
 else if(act==='sneak')SR.clipAt(c,'sneak_pose',0.45+Math.sin(t*2.2+c.phase)*0.12);
 else if(act==='agree')SR.clipAt(c,'agree',t*0.9+c.phase);
 else if(act==='shake')SR.clipAt(c,'headShake',t*0.9+c.phase);
 else if(act==='sad')SR.clipAt(c,'sad_pose',0.5);
 else idle(c,t);
 if(act==='wave')wave(c,t);
 if(act==='point')vPoint(c,V(off+0.6,2.35,-4.6));
 if(act==='pointL')vPoint(c,V(off-2.6,2.1,-4.2),'Left');}
const VPLAN=[[0,'hero'],[0,'dutch'],[40,'insert'],[0,'insert'],[0,'close2'],[0,'wide'],[0,'high'],[0,'ots'],[0,'profile'],[40,'insert'],[40,'dutch'],[40,'ecu'],[40,'orbit'],[0,'float'],[0,'high'],[0,'waist'],[0,'work'],[0,'dutch'],[0,'sideL'],[0,'crowd'],[0,'wide'],[0,'profile'],[120,'insert'],[120,'ots'],[80,'dutch'],[80,'wide'],[80,'close2'],[80,'work'],[80,'insert'],[80,'sideR'],[0,'profile'],[0,'payoff']];
function vStage(li){return t=>{hideAll();
 const off=VPLAN[li][0],mode=VPLAN[li][1],sp=SPEAKER[li];
 const H=awa,D=leo,S=(sp==='leo')?D:H,O=(S===H)?D:H;
 const u=prog(t,li),eu=eio(u);
 let sx=-0.55,sz=0.45,sry=0.3,sy=0,srx=0,ox=1.05,oz=-0.7,ory=-0.5,oy=0,orx=0;
 let pa=[-0.2,0.85,4.3],pb=[-0.25,1.0,3.6],ta=[-0.35,1.45,-1],tb=[-0.4,1.5,-1.2],fov=44,fovB=null,roll=0;
 let sAct='idle',oAct='idle',crowdN=0,crowdWave=false;
 if(mode==='heroR'){sx=0.6;sry=-0.32;ox=-1.1;oz=-0.75;ory=0.55;pa=[0.25,0.85,4.3];pb=[0.3,1.0,3.6];ta=[0.4,1.45,-1];tb=[0.45,1.5,-1.2]}
 else if(mode==='ecu'){sx=0.6;sz=0.35;sry=-0.28;ox=-1.7;oz=-1.5;ory=0.65;oAct='shake';pa=[1.55,1.78,2.75];pb=[1.2,1.66,2.12];ta=[0.5,1.38,-0.6];tb=[0.52,1.42,-0.8];fov=38}
 else if(mode==='wide'){sx=-1.9;sz=-1.7;sry=0.55;sAct='walk';ox=1.7;oz=-2.4;ory=-0.6;oAct='walk';crowdN=4;pa=[0,5.4,9.0];pb=[0,3.5,7.0];ta=[0,1.15,-3.4];tb=[0,1.25,-3.8];fov=52}
 else if(mode==='ots'){ox=1.0;oz=1.78;ory=2.95;sx=-0.6;sz=-0.95;sry=0.35;sAct='point';pa=[0.42,1.82,4.05];pb=[0.26,1.7,3.42];ta=[-0.55,1.42,-1.3];tb=[-0.6,1.45,-1.5];fov=42}
 else if(mode==='profile'){sx=-1.95+u*2.3;sz=-0.55;sry=1.35;sAct='walk';ox=-3.2+u*2.3;oz=-1.65;ory=1.35;oAct='walk';pa=[-1.65+u*2.3,1.42,4.75];pb=[-1.45+u*2.3,1.36,4.35];ta=[sx+0.15,1.35,-1];tb=[sx+0.3,1.38,-1.2];fov=44}
 else if(mode==='high'){sx=0.78;sz=-1.3;sry=-0.3;sAct='pointL';ox=-1.42;oz=-2.6;ory=0.7;oAct='walk';pa=[0.35,6.7,3.3];pb=[-0.45,5.6,4.5];ta=[0,0.45,-2.1];tb=[-0.1,0.6,-2.3];fov=50}
 else if(mode==='low'){sx=-0.45;sz=0.28;sry=0.28;ox=1.5;oz=-1.85;ory=-0.7;oAct='shake';pa=[-1.05,0.3,3.55];pb=[-0.72,0.44,2.92];ta=[-0.25,1.66,-1];tb=[-0.3,1.7,-1.2];fov=46}
 else if(mode==='orbit'){sx=0;sz=-0.85;sry=0.18;sAct='point';ox=1.95;oz=-2.1;ory=-0.85;oy=-0.36;oAct='sneak';const a=lerp(-0.78,0.62,eu);pa=[Math.sin(a)*4.55,1.98,Math.cos(a)*4.55-0.8];pb=pa;ta=[0,1.35,-1.25];tb=ta;fov=44}
 else if(mode==='dutch'){sx=0.92;sz=0.35;sry=-0.36;sAct='shake';ox=-1.55;oz=-1.25;ory=0.65;oAct='point';pa=[0.28,1.55,4.12];pb=[0.42,1.4,3.36];ta=[0.56,1.45,-1];tb=[0.6,1.48,-1.2];fov=42;roll=0.1}
 else if(mode==='insert'){sx=-1.78;sz=-0.3;sry=0.95;sAct='point';ox=1.88;oz=-0.72;ory=-0.9;oAct='shake';pa=[0.98,1.22,2.35];pb=[0.76,1.1,1.52];ta=[0.55,1.16,-3.4];tb=[0.5,1.12,-3.6];fov=40}
 else if(mode==='climb'){sx=-1.18;sz=-1.72;sry=0.45;sy=1.18;sAct='point';ox=1.02;oz=0.22;ory=-0.55;oAct='shake';pa=[-0.25,0.68,4.25];pb=[-0.45,0.85,3.6];ta=[-0.72,2.05,-1.65];tb=[-0.78,2.1,-1.8];fov=45}
 else if(mode==='work'){sx=-0.78;sz=-0.35;sry=0.42;sy=-0.36;sAct='sneak';ox=1.18;oz=-0.92;ory=-0.62;oAct='pointL';pa=[-1.95,0.88,3.45];pb=[-1.6,0.98,2.9];ta=[-0.42,0.95,-0.85];tb=[-0.46,1.0,-1.05];fov=44}
 else if(mode==='crowd'){sx=-0.65;sz=0.5;sry=0.3;ox=0.95;oz=-0.45;ory=-0.55;oAct='walk';crowdN=6;pa=[3.95,2.75,5.75];pb=[3.05,2.32,4.95];ta=[-0.4,1.3,-1.7];tb=[-0.45,1.35,-1.9];fov=48}
 else if(mode==='payoff'){sx=-0.65;sz=0.42;sry=0.25;sAct='wave';ox=0.88;oz=-0.2;ory=-0.45;oAct='wave';crowdN=6;crowdWave=true;pa=[0,2.0,6.6];pb=[0,3.45,9.45];ta=[0,1.45,-2.4];tb=[0,1.4,-3.1];fov=50}
 else if(mode==='close2'){sx=-0.92;sz=0.55;sry=0.55;ox=1.02;oz=0.4;ory=-0.62;oAct='shake';pa=[0,1.64,3.22];pb=[0,1.58,2.66];ta=[0,1.46,-0.5];tb=[0,1.48,-0.7];fov=40}
 else if(mode==='swim'){if(sp==='narr'){sx=-0.75;sz=-0.7;sy=0.42;srx=-1.16;sry=0.12;ox=0.95;oz=-2.3;oy=0.42;orx=-1.16;ory=-0.1}
   else{sx=-0.55;sz=-0.25;sy=-0.58;sry=0.3;ox=1.12;oz=-2.15;oy=0.42;orx=-1.16;ory=-0.12}
   pa=[-1.75,0.78,3.65];pb=[-1.25,0.92,2.95];ta=[-0.15,0.92,-1.45];tb=[-0.2,0.95,-1.65];fov=46}
 else if(mode==='float'){sx=-0.55;sz=-0.85;sy=0.12;srx=-1.24;sry=0.15;ox=1.35;oz=-0.5;ory=-0.6;oAct='pointL';pa=[-1.85,1.05,3.5];pb=[-1.45,1.18,2.9];ta=[-0.2,0.72,-1.5];tb=[-0.25,0.75,-1.7];fov=45}
 else if(mode==='waist'){sx=-0.72;sz=-0.55;sry=0.42;sy=-0.8;sAct='sneak';ox=1.25;oz=-1.15;ory=-0.62;oy=-0.55;pa=[-1.95,0.95,3.5];pb=[-1.6,1.05,2.95];ta=[-0.4,0.82,-0.95];tb=[-0.44,0.86,-1.15];fov=44}
 else if(mode==='back'){sx=-0.42;sz=-0.35-u*1.7;sry=3.02;sAct='walk';ox=1.28;oz=0.32;ory=-0.52;oAct='shake';pa=[0.35,1.92,4.85];pb=[0.12,2.24,4.25];ta=[-0.32,1.3,-2.1];tb=[-0.36,1.32,-2.5];fov=46}
 else if(mode==='sideL'){sx=-3.72;sz=0.5;sry=0.42;ox=-1.72;oz=-0.92;ory=0.62;oAct='point';pa=[-2.68,1.52,4.65];pb=[-2.92,1.42,3.85];ta=[-3.5,1.26,-0.65];tb=[-3.55,1.3,-0.85];fov=44}
 else if(mode==='sideR'){sx=3.72;sz=0.5;sry=-0.42;ox=1.72;oz=-0.92;ory=-0.62;oAct='pointL';pa=[2.68,1.52,4.65];pb=[2.92,1.42,3.85];ta=[3.5,1.26,-0.65];tb=[3.55,1.3,-0.85];fov=44}
 place(S,off+sx,sz,sry,sy);place(O,off+ox,oz,ory,oy);
 if(srx)S.root.rotation.x=srx;if(orx)O.root.rotation.x=orx;
 S.root.updateMatrixWorld(true);O.root.updateMatrixWorld(true);
 vAct(S,sAct,t,off);vAct(O,oAct,t,off);
 face(H,sp==='awa'?'grin':(sp==='narr'?'grin':'calm'));
 face(D,sp==='leo'?'shout':'wide');
 if(!['payoff','insert','float'].includes(mode)){if(S===awa)holdShovel(awa);else holdBasket(leo)}
 if(!['payoff','ots','float'].includes(mode)){if(O===awa)holdShovel(awa);else holdBasket(leo)}
 if(crowdN)crowd.slice(0,crowdN).forEach((c,i)=>{place(c,off-3.7+i*1.18,-1.35-(i%2)*1.05,0.28);face(c,i%2?'grin':'calm');
   if(crowdWave)wave(c,t+i*0.22);else SR.clipAt(c,'walk',t*1.45+i*0.8)});
 
 const C=a=>V(off+a[0],a[1],a[2]);
 look(vl(C(pa),C(pb),eu),vl(C(ta),C(tb),eu),fovB===null?fov:lerp(fov,fovB,eu),roll);
 shadowR=(mode==='wide'||mode==='payoff'||mode==='high')?16:11;
 if(sp==='leo')bangAt=headC(D).add(V(0.34,0.54,0));
 cardAt=CARDS[li];
}}
for(let li=0;li<VPLAN.length;li++)shot(li,vStage(li));

const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['pink','salt','because','algae','sunscreen','forty','percent','retba','dakar','senegal','atlantic','dry','sunlight','january','march','dunaliella','salina','pigment','sun','sunglasses','float','corks','brine','harvesters','waist-deep','boats','scrape','crust','shea','butter','thousand','collectors','tonnes','fishermen','preserve','thieboudienne','national','floods','erased','floodwater','diluted','mounds','jobs','pipes','pumped','salinity','rosy','subscribe']);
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
const CHARMAP={awa,leo};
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
 const w=eio(clamp(prog(t,li)/0.22))*clamp(Math.max(excess,edge))*0.92;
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
 if(talking(li,t)){if(sp==='awa'&&awa.root.visible)face(awa,'talk');if(sp==='leo'&&leo.root.visible)face(leo,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 texPink.offset.set((t*0.008)%1,(t*0.005)%1);texGreenW.offset.set((t*0.01)%1,0);
 boats.forEach((b,i)=>{b.position.y=(i<3?-0.28:0.18)+Math.sin(t*1.15+i*1.7)*0.045;b.rotation.z=Math.sin(t*0.9+i)*0.016});
 for(const c of cells){const p=1+Math.sin(t*3.1+c.ph)*0.09;c.cell.scale.set(p,p,0.55);c.nuc.scale.set(p,p,0.5)}
 if(sunBall)sunBall.scale.setScalar(1+Math.sin(t*2.2)*0.05);
 if(floodWater)floodWater.position.y=0.12+Math.sin(t*1.3)*0.03;
 for(const f of pumpFlow){const u=(f.u+t*0.11)%1;f.drop.position.copy(f.curve.getPoint(u))}

 const f=focus.clone();const texel=(2*shadowR)/4096;f.x=Math.round(f.x/texel)*texel;f.y=Math.round(f.y/texel)*texel;f.z=Math.round(f.z/texel)*texel; // texel snap: shadow edges must not crawl
 sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camDist;post.bokeh.uniforms.aperture.value=dofAp;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
