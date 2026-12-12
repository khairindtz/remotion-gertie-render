// Video 183 Naked Mole-Rat Queen — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const SPEAKER=['zara','finn','zara','zara','finn','narr','narr','finn','zara','narr','finn','zara','narr','finn','zara','narr','finn','zara','narr','finn','zara','narr','zara','narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#c9a86a');
scene.fog=new THREE.Fog('#d8bc8a',36,120);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',2.6);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=1.22;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
const zara=SR.build({...base,jacket:'#0f7a6e',jacket2:'#0a5a50',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#f2cf2c'],hat:'cap',hatCol:'#f2cf2c'});
const finn=SR.build({...base,jacket:'#e86a10',jacket2:'#b84e08',style:'tunic',details:['tie','vestBtn','hanky','belt'],tieCol:'#1c3a5e',beltCol:'#3a2416',pattern:['vest','#8e1b22'],hat:'beret',hatCol:'#1c3a5e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const ALL=[zara,finn,...crowd];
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
let seed=183;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4a7a9e');gr.addColorStop(0.55,'#c9b078');gr.addColorStop(1,'#f0c884');g.fillStyle=gr;g.fillRect(0,0,w,h)});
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
// ===== Video 183 sets: A potongan burrow, B meja lab sel. Benda ref ref-photos/ =====
const texSoil=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a5a34';g.fillRect(0,0,w,h);
 const bands=['#7a4c28','#96683c','#6e4426','#a4764a','#835631'];
 for(let i=0;i<9;i++){g.fillStyle=bands[i%5];g.globalAlpha=0.75;g.fillRect(0,i*h/9,w,h/9)}
 g.globalAlpha=1;for(let i=0;i<2200;i++){g.fillStyle=['#5e3c20','#b08a58','#c9a876','#4e3018'][i%4];g.globalAlpha=0.5;g.fillRect(rnd()*w,rnd()*h,2+rnd()*7,2+rnd()*4)}
 g.globalAlpha=0.8;for(let i=0;i<46;i++){g.strokeStyle='#4e3018';g.lineWidth=2;g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);g.quadraticCurveTo(x+18-rnd()*36,y+22,x+8-rnd()*16,y+46);g.stroke()}g.globalAlpha=1},3,2);
const texSkin=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d9a08e';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=['#c98f7c','#e8b6a2','#bd8270','#e2ac96'][i%4];g.globalAlpha=0.45;g.fillRect(rnd()*w,rnd()*h,14+rnd()*42,5+rnd()*12)}
 g.globalAlpha=0.8;g.strokeStyle='#96604e';for(let i=0;i<110;i++){g.lineWidth=2+rnd()*2;g.beginPath();let y=rnd()*h;g.moveTo(0,y);g.bezierCurveTo(w*0.3,y+14-rnd()*28,w*0.7,y-12+rnd()*24,w,y+8-rnd()*16);g.stroke()}g.globalAlpha=1},2,1);
const texSav=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#a88a44';g.fillRect(0,0,w,h);
 for(let i=0;i<1800;i++){g.fillStyle=['#c2a452','#8a7034','#d8bc6e','#6e7a38'][i%4];g.globalAlpha=0.6;g.fillRect(rnd()*w,rnd()*h,3,10+rnd()*18)}g.globalAlpha=1},8,4);
const MM={soil:mat('#ffffff',1,0,texSoil),soilD:mat('#5e3c20',1),soilL:mat('#b08a58',1),dark:mat('#241408',1),
 skin:mat('#ffffff',0.62,0,texSkin),skinD:mat('#c98f7c',0.7),nose:mat('#b85a6e',0.55),tooth:mat('#f2e2c4',0.4),
 sav:mat('#ffffff',1,0,texSav),tuber:mat('#9a6a3a',0.95),tuber2:mat('#7a4c28',0.95),
 gold:mat('#e8b62c',0.3,0.85),red:mat('#d92323',0.35),green:mat('#2e7a3e',0.8),
 cell:mat('#e88aa8',0.45),cell2:mat('#c96a9e',0.45),nuc:mat('#6e2a7a',0.5),
 goo:new THREE.MeshStandardMaterial({color:'#2ee6c8',emissive:'#0a7a68',emissiveIntensity:0.55,roughness:0.25}),
 glass:new THREE.MeshStandardMaterial({color:'#cfeaf2',transparent:true,opacity:0.28,roughness:0.08}),
 steel:mat('#3a4248',0.45,0.7),steel2:mat('#8a9298',0.35,0.8),black:mat('#17141a',0.6),white:mat('#f6f0e2',0.7),
 wood:mat('#7a4c28',0.9),paper:mat('#fdf8ec',0.9),bench:mat('#4a5a62',0.6,0.2)};
// mole-rat realistis ref: badan pink berkerut, kepala tumpul, mata kecil, gigi seri besar, kaki bercakar, ekor tipis
function moleRat(scale=1,queen=false){const g=new THREE.Group();g.scale.setScalar(scale);
 const body=mesh(new THREE.CapsuleGeometry(0.34,0.85,8,18),MM.skin,0,0.42,0,g);body.rotation.z=Math.PI/2;body.scale.set(1,1,0.92);
 const head=sph(0.34,MM.skin,0.66,0.48,0,g);head.scale.set(1.05,0.95,0.9);
 const snout=sph(0.2,MM.skinD,0.94,0.4,0,g);snout.scale.set(1,0.8,0.85);
 sph(0.07,MM.nose,1.1,0.46,0,g).scale.set(0.7,0.8,1.1);
 for(const sd of[-1,1]){sph(0.035,MM.black,0.82,0.62,sd*0.24,g); // mata kecil
  const ear=sph(0.07,MM.skinD,0.5,0.72,sd*0.26,g);ear.scale.set(0.6,1,0.35);
  const tooth=box(0.06,0.2,0.07,MM.tooth,1.0,0.2,sd*0.055,g);tooth.rotation.z=0.1; // gigi seri besar di luar bibir
  for(let k=0;k<5;k++){const wh=cyl(0.004,0.004,0.42,MM.white,1.12,0.42+(k-2)*0.05,sd*0.2,g,4);
   wh.rotation.set(sd*(0.9+k*0.12),0,1.25);wh.castShadow=false}}
 for(const [lx,lz] of[[0.48,0.26],[0.48,-0.26],[-0.52,0.28],[-0.52,-0.28]]){
  const leg=cyl(0.07,0.055,0.42,MM.skinD,lx,0.2,lz,g,10);leg.rotation.x=lz>0?-0.35:0.35;
  const foot=sph(0.11,MM.skinD,lx+0.06,0.045,lz*1.25,g);foot.scale.set(1.5,0.4,1.1);
  for(let k=0;k<4;k++){const cl=mesh(new THREE.ConeGeometry(0.018,0.11,6),MM.tooth,lx+0.2,0.04,lz*1.25+(k-1.5)*0.055,g);
   cl.rotation.z=-Math.PI/2.2}}
 let px=-0.78,py=0.42;for(let i=0;i<6;i++){const seg=cyl(0.035-i*0.004,0.03-i*0.004,0.3,MM.skinD,px-0.13,py-i*0.045,0,g,8);
  seg.rotation.z=Math.PI/2+0.32;px-=0.26;py-=0.09}
 for(let i=0;i<14;i++){const hair=cyl(0.004,0.004,0.16,MM.white,-0.6+rnd()*1.1,0.78,((rnd()-0.5)*0.4),g,4);
  hair.rotation.z=(rnd()-0.5)*0.7;hair.castShadow=false}
 if(queen){const band=cyl(0.21,0.23,0.16,MM.gold,0.62,0.86,0,g,18);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;mesh(new THREE.ConeGeometry(0.055,0.2,6),MM.gold,0.62+Math.cos(a)*0.19,1.04,Math.sin(a)*0.19,g)}
  sph(0.055,MM.red,0.83,0.86,0,g)}
 g.userData.baseY=0;return g}
const workers=[]; // {g,x0,range,sp,ph,y,z}
function addWorker(parent,x,y,z,scale,range,sp){const g=moleRat(scale);g.position.set(x,y,z);parent.add(g);
 workers.push({g,x0:x,range,sp,ph:rnd()*6.28,y,z});return g}
function chamber(parent,x,y,z,w,h){const c=sph(1,MM.dark,x,y,z,parent);c.scale.set(w/2,h/2,0.55);c.castShadow=false;
 const rim=mesh(new THREE.TorusGeometry(1,0.035,8,36),MM.soilD,x,y,z+0.42,parent);rim.scale.set(w/2,h/2,1);return c}
function tunnel(parent,x,y,z,len){const t=mesh(new THREE.CapsuleGeometry(0.42,len,6,14),MM.dark,x,y,z,parent);
 t.rotation.z=Math.PI/2;t.scale.set(1,1,0.6);t.castShadow=false;
 const lip=cyl(0.05,0.05,len+0.7,MM.soilL,x,y-0.44,z+0.3,parent,8);lip.rotation.z=Math.PI/2;return t}
function tuber(parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const b=sph(0.42,MM.tuber,0,0.34,0,g);b.scale.set(1.25,0.85,0.9);
 for(let i=0;i<9;i++)sph(0.07+rnd()*0.06,MM.tuber2,(rnd()-0.5)*0.8,0.2+rnd()*0.4,(rnd()-0.5)*0.55,g);
 for(let i=0;i<5;i++){const r=cyl(0.015,0.03,0.4,MM.tuber2,-0.5,0.18,(i-2)*0.13,g,6);r.rotation.z=1.1}
 const sprout=cyl(0.03,0.045,0.34,MM.green,0.18,0.78,0,g,8);sprout.rotation.z=-0.4;
 const leaf=sph(0.16,MM.green,0.34,0.95,0,g);leaf.scale.set(1.4,0.35,0.7);return g}
function acacia(parent,x,z,s=1,y=0){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const tr=cyl(0.09,0.16,1.9,MM.wood,0,0.95,0,g,8);tr.rotation.z=0.14;
 for(const sd of[-1,1]){const br=cyl(0.05,0.08,1.5,MM.wood,sd*0.55,2.15,0,g,8);br.rotation.z=sd*0.85}
 for(let i=0;i<5;i++){const c=sph(0.85,MM.green,(i-2)*0.62,2.75+((i%2)*0.14),(rnd()-0.5)*0.5,g);c.scale.set(1.25,0.34,1)}
 return g}
// SET A burrow cross-section
const burrow=new THREE.Group();scene.add(burrow);let queen=null,dragTuber=null,guard=null;
{const ledge=box(18,0.5,4.6,mat('#e0bc8e',1,0,texSoil),0,-0.25,1.0,burrow); // pijakan peneliti y=0
 const wall=box(26,7.6,1.4,MM.soil,0,2.2,-3.6,burrow);
 const sav=box(30,0.5,9,MM.sav,0,6.2,-6.5,burrow);sav.castShadow=false;
 const ground=box(40,0.4,16,MM.sav,0,-3.4,-10,burrow);ground.castShadow=false;
 for(const [x,z,s] of[[-8,-6,1.15],[-3.5,-7.5,0.9],[4.5,-7,1.25],[9,-6.2,0.95],[0.5,-8.6,0.8]])acacia(burrow,x,z,s,6.45);
 for(let i=0;i<26;i++){const gr=cyl(0.012,0.03,0.5+rnd()*0.4,MM.sav,-12+rnd()*24,6.65,-4.6-rnd()*2.5,burrow,5);gr.rotation.z=(rnd()-0.5)*0.5;gr.castShadow=false}
 for(let i=0;i<30;i++){const r=mesh(new THREE.DodecahedronGeometry(0.1+rnd()*0.3),MM.soilL,-11+rnd()*22,-0.6+rnd()*6.2,-2.82,burrow);r.scale.z=0.4}
 // ruang ratu tengah + kamar samping + terowongan bertingkat
 chamber(burrow,0.3,2.7,-3.05,5.2,2.9);
 chamber(burrow,-5.6,1.15,-3.05,3.2,2.0);chamber(burrow,6.3,1.3,-3.05,3.4,2.1);
 chamber(burrow,-4.6,4.55,-3.05,2.8,1.7);chamber(burrow,5.8,4.6,-3.05,3.0,1.7);
 tunnel(burrow,-3.4,3.85,-3.1,5.6);tunnel(burrow,4.2,3.8,-3.1,5.2);
 tunnel(burrow,-4.4,0.35,-3.1,6.4);tunnel(burrow,4.9,0.3,-3.1,5.6);
 tunnel(burrow,0.2,5.35,-3.1,9.5);
 queen=moleRat(1.5,true);queen.position.set(-0.4,1.8,-2.5);queen.rotation.y=2.75;burrow.add(queen);
 for(let i=0;i<3;i++){const pup=moleRat(0.42);pup.position.set(-1.15+i*0.7,1.66,-2.32);pup.rotation.y=-0.2+i*0.25;burrow.add(pup)}
 for(let i=0;i<2;i++){const male=moleRat(0.92);male.position.set(1.85+i*0.9,1.73,-2.65);male.rotation.y=Math.PI+0.25;burrow.add(male)}
 addWorker(burrow,-4.6,3.55,-2.7,0.8,2.4,0.55);addWorker(burrow,3.4,3.5,-2.7,0.85,2.2,0.48);
 addWorker(burrow,-5.2,0.08,-2.65,0.88,2.6,0.62);addWorker(burrow,5.6,0.05,-2.65,0.8,2.0,0.7);
 addWorker(burrow,-1.8,5.08,-2.7,0.72,3.4,0.5);addWorker(burrow,2.6,5.08,-2.7,0.72,3.0,0.44);
 addWorker(burrow,-5.9,0.82,-2.6,0.8,0.9,0.8);addWorker(burrow,6.5,0.95,-2.6,0.85,0.9,0.66);
 guard=moleRat(1.02);guard.position.set(-2.35,0.62,-2.45);guard.rotation.y=-0.5;burrow.add(guard);
 tuber(burrow,-6.1,0.75,-2.5,0.95);tuber(burrow,6.9,0.9,-2.5,0.8);tuber(burrow,-4.9,4.15,-2.55,0.7);
 dragTuber=tuber(burrow,3.2,-0.02,-2.15,0.85);
 board('THE QUEEN',-6.3,3.1,-1.9,0.18,0.95,burrow,'ONE MOTHER');
 board('300 WORKERS',6.5,3.2,-1.9,-0.18,0.9,burrow,'ONE COLONY');
 board('EAST AFRICA',-6.6,5.6,-2.2,0.15,0.85,burrow,'UNDERGROUND');
 for(const px of[-7.5,7.8]){cyl(0.05,0.07,2.7,MM.wood,px,1.35,-1.2,burrow,8);
  const lamp=sph(0.16,new THREE.MeshStandardMaterial({color:'#ffe8b0',emissive:'#ffb45e',emissiveIntensity:1.7}),px,2.85,-1.2,burrow);lamp.castShadow=false}}
// SET B lab sel x+40
const lab=new THREE.Group();lab.position.x=40;scene.add(lab);const cells=[];let gooStrands=[];
{box(18,0.5,4.6,MM.bench,0,-0.25,1.0,lab);
 box(26,8.5,1.2,mat('#7a8a8e',0.9),0,2.6,-4.4,lab);
 const benchTop=box(11,0.22,2.8,MM.wood,0,0.62,-2.9,lab);
 for(const [lx,lz] of[[-5.2,-4.1],[5.2,-4.1],[-5.2,-1.7],[5.2,-1.7]])box(0.24,0.62,0.24,MM.steel,lx,0.31,lz,lab);
 // petri raksasa tegak berisi sel berdesakan + untaian hyaluronan
 const dish=cyl(2.15,2.15,0.22,MM.glass,0.4,2.85,-3.3,lab,40);dish.rotation.x=Math.PI/2;dish.castShadow=false;
 const rimD=mesh(new THREE.TorusGeometry(2.15,0.09,10,48),MM.steel2,0.4,2.85,-3.18,lab);
 const agar=cyl(2.02,2.02,0.1,mat('#f2d8c8',0.7),0.4,2.85,-3.38,lab,40);agar.rotation.x=Math.PI/2;
 for(let i=0;i<34;i++){const a=rnd()*6.28,rr=Math.sqrt(rnd())*1.62;
  const cx=0.4+Math.cos(a)*rr,cy=2.85+Math.sin(a)*rr*0.92;
  const cell=sph(0.3+rnd()*0.13,i%2?MM.cell:MM.cell2,cx,cy,-3.18+rnd()*0.14,lab);cell.scale.z=0.55;
  const nuc=sph(0.13,MM.nuc,cx+0.05,cy+0.04,-2.98,lab);nuc.scale.z=0.5;
  cells.push({cell,nuc,ph:rnd()*6.28,s:cell.scale.x})}
 for(let i=0;i<9;i++){const pts=[];for(let k=0;k<=8;k++){const u=k/8;
   pts.push(V(-1.1+u*3.0,1.35+u*3.0+Math.sin(u*9+i)*0.34,-2.88+Math.sin(u*6+i*2)*0.08))}
  const tube=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,0.028,7),MM.goo,0,0,0,lab);
  tube.castShadow=false;gooStrands.push(tube)}
 cyl(0.09,0.13,1.0,MM.steel,0.4,0.95,-3.3,lab,10);box(1.5,0.14,0.7,MM.steel,0.4,0.48,-3.3,lab);
 // mikroskop realistis kiri
 const mic=new THREE.Group();mic.position.set(-4.3,0.73,-2.9);lab.add(mic);
 box(1.0,0.14,0.62,MM.black,0,0.07,0,mic);box(0.9,0.1,0.55,MM.steel,0,0.52,0.05,mic);
 const armM=cyl(0.07,0.09,1.15,MM.black,-0.34,0.72,-0.12,mic,10);armM.rotation.z=0.28;
 const tubeM=cyl(0.11,0.13,1.05,MM.steel2,0.02,1.28,0.02,mic,14);tubeM.rotation.z=0.5;
 cyl(0.07,0.07,0.24,MM.black,0.3,1.72,0.02,mic,10).rotation.z=0.5;
 cyl(0.16,0.16,0.08,MM.steel,-0.22,0.82,0.05,mic,16);
 sph(0.05,new THREE.MeshStandardMaterial({color:'#ffe8b0',emissive:'#ffb45e',emissiveIntensity:1.4}),0,0.3,0.05,mic).castShadow=false;
 // flask + botol asam + cabai kanan
 const flask=cyl(0.16,0.52,0.95,MM.glass,3.9,1.2,-3.1,lab,20);flask.castShadow=false;
 cyl(0.15,0.15,0.42,MM.glass,3.9,1.86,-3.1,lab,14).castShadow=false;
 cyl(0.4,0.48,0.5,mat('#2e9ec4',0.3),3.9,0.98,-3.1,lab,18);
 const bottle=cyl(0.3,0.3,0.95,mat('#7a4c1e',0.35),5.0,1.2,-2.8,lab,18);
 cyl(0.13,0.13,0.3,MM.black,5.0,1.82,-2.8,lab,12);
 const lab1=box(0.46,0.4,0.03,MM.paper,5.0,1.2,-2.48,lab);
 const chili=new THREE.Group();chili.position.set(4.55,0.85,-2.25);chili.rotation.z=-0.9;lab.add(chili);
 const ch=mesh(new THREE.ConeGeometry(0.17,1.05,14),MM.red,0,0,0,chili);ch.scale.z=0.8;ch.rotation.x=Math.PI;
 cyl(0.05,0.07,0.3,MM.green,0,0.62,0,chili,8);
 // rambu stop mini (traffic cop)
 cyl(0.035,0.035,1.15,MM.steel,-2.5,1.3,-2.2,lab,8);
 const oct=cyl(0.42,0.42,0.06,MM.red,-2.5,2.15,-2.2,lab,8);oct.rotation.x=Math.PI/2;
 board('STOP',-2.5,2.15,-2.12,0,0.34,lab);
 board('GIANT SUGAR',4.9,3.9,-3.6,-0.15,0.9,lab,'5x LARGER');
 board('2016',-5.2,3.8,-3.6,0.15,0.85,lab,'RARE CASES');
 const labRat=moleRat(0.95);labRat.position.set(-3.1,0.73,-1.95);labRat.rotation.y=-0.35;lab.add(labRat);
 lab.userData.rat=labRat;
 for(const px of[-7.5,7.8]){cyl(0.05,0.07,2.7,MM.steel,px,1.35,-1.2,lab,8);
  sph(0.16,new THREE.MeshStandardMaterial({color:'#dff4ff',emissive:'#9ad4ea',emissiveIntensity:1.5}),px,2.85,-1.2,lab).castShadow=false}}
// senter logam digenggam mitten Zara
const torch=new THREE.Group();scene.add(torch);
{const body=cyl(0.055,0.065,0.5,MM.steel,0,0,0,torch,14);body.rotation.x=Math.PI/2;
 const head=cyl(0.11,0.065,0.18,MM.black,0,0,-0.32,torch,16);head.rotation.x=Math.PI/2;
 const lens=cyl(0.095,0.095,0.03,new THREE.MeshStandardMaterial({color:'#fff2c4',emissive:'#ffcf6e',emissiveIntensity:2.2}),0,0,-0.42,torch,16);lens.rotation.x=Math.PI/2;
 const ring=mesh(new THREE.TorusGeometry(0.068,0.016,8,18),MM.red,0,0,0.14,torch)}
function holdTorch(c){torch.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.42).addScaledVector(sd,0.4);P.y=1.06;
 torch.scale.setScalar(0.85);torch.position.copy(P);torch.rotation.set(0.55,c.root.rotation.y+0.5,0.85);
 arm(c,'Left',P.clone(),dirW(c,1,-0.4,0.3))}
// clipboard kayu+kertas+klip digenggam Finn
const clip=new THREE.Group();scene.add(clip);
{box(0.62,0.85,0.045,MM.wood,0,0,0,clip);box(0.54,0.76,0.02,MM.paper,0,-0.02,0.035,clip);
 box(0.3,0.09,0.06,MM.steel2,0,0.44,0.03,clip);
 for(let i=0;i<5;i++)box(0.42,0.035,0.012,mat('#8a9aa2',0.8),0,0.24-i*0.13,0.05,clip)}
function holdClip(c){clip.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.5).addScaledVector(sd,-0.2);P.y=0.98;
 clip.scale.setScalar(0.68);clip.position.copy(P);clip.rotation.set(-0.18,c.root.rotation.y,0.06);
 const grip=P.clone().addScaledVector(sd,-0.24);grip.y=0.78;
 arm(c,'Right',grip,dirW(c,-1,-0.3,0.4))}
let focus=V(0,1,0),dofAp=0.004,camDist=5,shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone();camDist=p.distanceTo(tg);window.__cam={p:p.toArray(),tg:tg.toArray(),fov,roll}}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<23?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
const camU=(t,li)=>{const p=prog(t,li);return 0.18*p+0.82*eio(p)};
function camCrane(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0022;look(vl(pa,pb,u),vl(ta,tb,u),lerp(60,54,u))}
function camHero(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0075;look(vl(pa,pb,u),vl(ta,tb,u),40)}
function camOTS(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.008;look(vl(pa,pb,u),vl(ta,tb,u),42)}
function shotDur(li){const a=li===0?0:L(li)-0.08,b=li<23?L(li+1)-0.08:DUR;return Math.max(0.5,b-a)}
function camSnap(t,li,pa,pb,ta,tb){const u=prog(t,li),s=1-Math.pow(1-clamp(u/0.22),3);dofAp=0.009;look(vl(pa,pb,camU(t,li)),vl(ta,tb,camU(t,li)),lerp(52,33,s))}
function camWhip(t,li,pa,pb,ta,tb){const u=prog(t,li),w0=0.40,w1=w0+0.28/shotDur(li);let w=clamp((u-w0)/(w1-w0));w=w*w*(3-2*w);const k=Math.min(1,w*0.9+0.1*camU(t,li));dofAp=0.006;look(vl(pa,pb,k),vl(ta,tb,k),43,Math.sin(w*Math.PI)*0.05)}
function camDollyZoom(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.007;look(vl(pa,pb,u),vl(ta,tb,u),lerp(47,32,u),0.055)}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;torch.visible=false;clip.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(zara,x1,z1,ry1);place(finn,x2,z2,ry2)}
shot(0,t=>{hideAll();duo(-0.85,0.45,1.15,-0.55,0.3,-0.55);idle(zara,t);idle(finn,t);pointAt(zara,V(0.7,2.4,-2.6));face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);
 camHero(t,0,V(-0.1,0.95,5.4),V(-0.12,1.08,4.75),V(0.1,1.95,-1.9),V(0.12,2.05,-2.2));shadowR=11;cardAt=['MAMMAL QUEEN?!',300,96,'#ffe36b']});
shot(1,t=>{hideAll();duo(-1.15,-0.6,0.85,-0.1,-0.5,-0.35);idle(zara,t);idle(finn,t);face(finn,'smug');face(zara,'calm');holdTorch(zara);holdClip(finn);pointAt(finn,V(0.7,2.6,-2.6),'Left');
 camOTS(t,1,V(2.05,1.6,2.8),V(1.8,1.55,2.2),V(-0.5,1.5,-2.2),V(-0.55,1.55,-2.5));shadowR=10;bangAt=headC(finn).add(V(0.3,0.5,0));cardAt=['NO QUEENS?!',300,100,'#ffffff']});
shot(2,t=>{hideAll();place(zara,-1.5,-0.2,0.6);idle(zara,t);face(zara,'grin');pointAt(zara,V(0.7,2.5,-2.6));holdTorch(zara);
 place(finn,1.25,-0.7,-0.75);idle(finn,t);face(finn,'wide');holdClip(finn);
 camSnap(t,2,V(1.1,2.3,5.6),V(0.75,2.2,4.3),V(0.3,2.5,-3),V(0.35,2.55,-3.3));shadowR=11;cardAt=['A KINGDOM UNDERGROUND',285,68,'#7ff2e2']});
shot(3,t=>{hideAll();duo(-1.6,0.6,1.35,0.1,0.3,-0.5);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');pointAt(zara,V(-4,3.6,-2.7));holdTorch(zara);holdClip(finn);
 camCrane(t,3,V(0.4,6.0,11.2),V(0.1,3.2,7.6),V(0.4,2.2,-3.4),V(0.5,2.1,-3.8));shadowR=16;cardAt=['300 WORKERS!',300,104,'#ffe36b']});
shot(4,t=>{hideAll();duo(-1.35,-0.4,0.9,-0.1,0.55,-0.85);idle(zara,t);idle(finn,t);face(finn,'wide');face(zara,'grin');holdTorch(zara);holdClip(finn);
 camWhip(t,4,V(-2.7,1.5,4.0),V(2.05,1.5,3.8),V(-1.2,1.4,-1.2),V(0.75,1.4,-1.2));shadowR=10;cardAt=['ONE MOTHER?',300,100,'#ffffff']});
shot(5,t=>{hideAll();duo(-1.6,0.6,1.35,0.1,0.3,-0.5);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');pointAt(zara,V(-5,5.4,-3));holdTorch(zara);holdClip(finn);
 camCrane(t,5,V(0.6,7.6,12),V(0.2,3.6,8),V(0.2,2.6,-3.8),V(0.3,2.4,-4.2));shadowR=17;cardAt=['EAST AFRICA',300,104,'#7ff2e2']});
shot(6,t=>{hideAll();duo(-1.2,-0.5,0.85,-0.1,-0.55,2.5);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(2.4,1.6,-2.7));
 camHero(t,6,V(-0.2,1.1,5.2),V(-0.25,1.2,4.5),V(0.4,1.9,-2.2),V(0.45,1.95,-2.5));shadowR=11;cardAt=['ONLY THE QUEEN BREEDS',285,72,'#ffe36b']});
shot(7,t=>{hideAll();duo(-0.95,-0.7,0.9,-0.15,-0.5,-0.35);idle(zara,t);idle(finn,t);face(finn,'shout');face(zara,'calm');holdTorch(zara);holdClip(finn);pointAt(finn,V(-5,0.4,-2.7),'Left');
 camOTS(t,7,V(2.05,1.6,2.8),V(1.8,1.55,2.2),V(-0.5,1.4,-2.2),V(-0.55,1.45,-2.5));shadowR=10;bangAt=headC(finn).add(V(0.32,0.55,0));cardAt=['DIG AND BABYSIT?',295,84,'#ffffff']});
shot(8,t=>{hideAll();duo(-1.5,0.5,1.3,0.0,0.3,-0.5);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');pointAt(zara,V(3.4,0.4,-2.4));holdTorch(zara);holdClip(finn);
 crowd.slice(0,2).forEach((c,i)=>{place(c,3.1+i*1.05,-1.5-i*0.4,-0.5);idle(c,t);face(c,'wide')});
 camHero(t,8,V(0.1,1.0,5.1),V(0,1.1,4.45),V(0.2,1.75,-2.1),V(0.25,1.8,-2.4));shadowR=12;cardAt=['DIG, GUARD, CARRY',295,84,'#7ff2e2']});
shot(9,t=>{hideAll();duo(-1.4,-0.4,1.0,-0.6,0.55,-0.75);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(-8,3.8,-3));
 camCrane(t,9,V(-3.6,4.8,10),V(3.4,3.6,8.6),V(-1,2.4,-3.8),V(1.2,2.3,-4.2));shadowR=17;cardAt=['KILOMETRES OF TUNNELS',285,68,'#7ff2e2']});
shot(10,t=>{hideAll();duo(-1.0,-0.7,0.9,-0.15,-0.5,-0.35);idle(zara,t);idle(finn,t);face(finn,'wide');face(zara,'calm');holdTorch(zara);holdClip(finn);
 camDollyZoom(t,10,V(1.9,1.45,2.8),V(2.45,1.6,4.3),V(0,1.4,-1.6),V(-0.1,1.45,-1.8));shadowR=10;bangAt=headC(finn).add(V(0.32,0.55,0));cardAt=['THIRTY YEARS?!',295,92,'#ffe36b']});
shot(11,t=>{hideAll();duo(-0.95,-0.3,1.05,-0.7,0.45,-0.65);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(0.7,2.6,-2.6));
 camHero(t,11,V(0.15,1.0,4.8),V(0.02,1.12,4.15),V(0.15,1.8,-2),V(0.18,1.85,-2.3));shadowR=11;cardAt=['10x A MOUSE',305,104,'#ffe36b']});
shot(12,t=>{hideAll();duo(38.6,-0.3,40.95,-0.8,0.6,-0.7);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(40.4,2.9,-3.2));
 camWhip(t,12,V(37.7,1.8,4.1),V(42.3,1.8,3.9),V(38.9,1.9,-1.8),V(40.6,1.9,-1.8));shadowR=12;cardAt=['ALMOST NEVER CANCER',285,72,'#ffe36b']});
shot(13,t=>{hideAll();duo(38.8,-0.5,40.9,-0.15,0.55,-0.3);idle(zara,t);idle(finn,t);face(finn,'wide');face(zara,'calm');holdTorch(zara);holdClip(finn);
 camOTS(t,13,V(42.15,1.7,2.9),V(41.85,1.65,2.25),V(39.6,1.6,-2.2),V(39.55,1.65,-2.5));shadowR=11;bangAt=headC(finn).add(V(0.3,0.5,0));cardAt=['NOT IMMUNE?',300,96,'#ffffff']});
shot(14,t=>{hideAll();duo(38.7,-0.3,40.95,-0.8,0.6,-0.7);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(34.8,3.8,-3.6));
 camHero(t,14,V(40.1,1.05,4.9),V(40,1.15,4.25),V(40,1.85,-2.1),V(40,1.9,-2.4));shadowR=12;cardAt=['RARE CASES: 2016',290,84,'#7ff2e2']});
shot(15,t=>{hideAll();duo(38.6,0.4,41.0,-0.1,0.5,-0.7);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(40.4,2.9,-3.1));
 camSnap(t,15,V(39.5,2.7,5.6),V(39.8,2.55,4.3),V(40.3,2.85,-3),V(40.35,2.9,-3.3));shadowR=12;cardAt=['GIANT SUGAR 5x',295,92,'#7ff2e2']});
shot(16,t=>{hideAll();duo(38.8,-0.5,40.9,-0.15,0.55,-0.3);idle(zara,t);idle(finn,t);face(finn,'wide');face(zara,'calm');holdTorch(zara);holdClip(finn);pointAt(finn,V(40.4,2.9,-3.1),'Left');
 camOTS(t,16,V(42.15,1.7,2.9),V(41.85,1.65,2.25),V(39.6,1.7,-2.4),V(39.55,1.75,-2.7));shadowR=11;bangAt=headC(finn).add(V(0.3,0.5,0));cardAt=['SUGAR STOPS TUMORS?',285,76,'#ffffff']});
shot(17,t=>{hideAll();duo(38.7,-0.3,40.95,-0.8,0.6,-0.7);idle(zara,t);idle(finn,t);face(zara,'shout');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(40.4,2.9,-3.1));
 camSnap(t,17,V(41.5,2.9,5.6),V(41.1,2.75,4.3),V(40.4,2.85,-3),V(40.4,2.9,-3.3));shadowR=12;cardAt=['STOP DIVIDING!',295,96,'#ffe36b']});
shot(18,t=>{hideAll();duo(38.6,0.4,41.0,-0.1,0.5,-0.7);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(40.4,2.9,-3.1));
 camCrane(t,18,V(40.5,5.4,10.8),V(40.1,3.1,7.4),V(40.2,2.4,-3.6),V(40.2,2.45,-4));shadowR=15;cardAt=['CONTACT INHIBITION',285,76,'#7ff2e2']});
shot(19,t=>{hideAll();duo(38.8,-0.4,40.9,-0.1,0.55,-0.85);idle(zara,t);idle(finn,t);face(finn,'grin');face(zara,'calm');holdTorch(zara);holdClip(finn);pointAt(finn,V(37.5,2.15,-2.2),'Left');
 camWhip(t,19,V(37.9,1.7,4.0),V(42.2,1.7,3.8),V(38.9,1.6,-1.6),V(40.6,1.6,-1.6));shadowR=11;cardAt=['TINY TRAFFIC COP',290,84,'#ffffff']});
shot(20,t=>{hideAll();duo(38.7,-0.3,40.95,-0.8,0.6,-0.7);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'wide');holdTorch(zara);holdClip(finn);pointAt(zara,V(44.7,1.1,-2.5));
 camHero(t,20,V(40.2,1.05,4.9),V(40.1,1.15,4.25),V(40.3,1.8,-2.1),V(40.35,1.85,-2.4));shadowR=12;cardAt=['ACID? CHILI? BARELY.',285,76,'#ffe36b']});
shot(21,t=>{hideAll();duo(38.8,-0.5,40.9,-0.15,0.55,-0.3);idle(zara,t);idle(finn,t);face(finn,'wide');face(zara,'calm');holdTorch(zara);holdClip(finn);pointAt(finn,V(36.9,1.1,-2),'Left');
 camOTS(t,21,V(42.15,1.7,2.9),V(41.85,1.65,2.25),V(39.6,1.55,-2.2),V(39.55,1.6,-2.5));shadowR=11;cardAt=['A PINCH STILL HURTS',285,76,'#ffffff']});
shot(22,t=>{hideAll();duo(-0.95,-0.3,1.05,-0.7,0.45,-0.65);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'grin');holdTorch(zara);holdClip(finn);pointAt(zara,V(0.7,2.5,-2.6));
 crowd.slice(0,4).forEach((c,i)=>{place(c,-3.7+i*1.2,-1.6-(i%2)*0.7,0.1);idle(c,t);face(c,'grin');wave(c,t+i*0.22)});
 camCrane(t,22,V(0,2.6,7.0),V(0,5.0,11.2),V(0,2.2,-3.6),V(0,2.1,-4.2));shadowR=16;cardAt=['A CANCER SHIELD',295,92,'#ffe36b']});
shot(23,t=>{hideAll();duo(-0.85,0.5,1.05,0.0,0.2,-0.4);idle(zara,t);idle(finn,t);face(zara,'grin');face(finn,'grin');wave(zara,t);holdClip(finn);
 crowd.forEach((c,i)=>{place(c,-3.8+i*1.3,-0.9-(i%2)*1.0,0.12);idle(c,t);face(c,'grin');wave(c,t+i*0.22)});
 camCrane(t,23,V(0,2.5,6.8),V(0,5.2,11.4),V(0,2.2,-3.6),V(0,2.1,-4.4));shadowR=17;cardAt=['RULED BY A QUEEN',290,84,'#7ff2e2']});
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['mammal','ant','queen','queens','because','crowded','tunnels','colony','kingdom','hundred','workers','mother','africa','naked','mole-rats','underground','bees','breeds','males','digs','babysits','guard','carry','food','burrows','kilometres','thirty','years','ten','mouse','almost','never','cancer','immune','rare','sixteen','cells','giant','sugar','five','tumor','stop','dividing','contact','inhibition','traffic','acid','chili','nerves','pinch','hurt','numb','shield','subscribe']);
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
const CHARMAP={zara,finn};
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
 if(talking(li,t)){if(sp==='zara'&&zara.root.visible)face(zara,'talk');if(sp==='finn'&&finn.root.visible)face(finn,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 // pekerja menyusuri terowongan bolak-balik, ratu bernapas/berbalik, umbi diseret
 for(const w of workers){const u=Math.sin(t*w.sp+w.ph);w.g.position.x=w.x0+u*w.range;
  w.g.position.y=w.y+Math.abs(Math.sin(t*7+w.ph))*0.035;
  w.g.rotation.y=(Math.cos(t*w.sp+w.ph)>=0?0:Math.PI)+Math.sin(t*2+w.ph)*0.06}
 if(queen){queen.rotation.y=2.75+Math.sin(t*0.55)*0.14;queen.position.y=1.8+Math.sin(t*1.7)*0.02}
 if(guard)guard.rotation.y=-0.5+Math.sin(t*1.1)*0.3;
 if(dragTuber){const u=Math.sin(t*0.62+1.2);dragTuber.position.x=3.2+u*1.7;dragTuber.rotation.z=u*0.08}
 // sel berdenyut membelah; baris18+ berhenti (contact inhibition), goo berdenyut
 const dividing=li<17?1:Math.max(0,1-prog(t,17));
 for(const c of cells){const p=1+Math.sin(t*3.2+c.ph)*0.09*dividing;c.cell.scale.set(p,p,0.55);c.nuc.scale.set(p,p,0.5)}
 gooStrands.forEach((g2,k)=>{g2.material.emissiveIntensity=0.45+0.25*Math.sin(t*2.4+k)});
 if(lab.userData.rat)lab.userData.rat.rotation.y=-0.35+Math.sin(t*0.8)*0.2;

 const f=focus.clone();const texel=(2*shadowR)/4096;f.x=Math.round(f.x/texel)*texel;f.y=Math.round(f.y/texel)*texel;f.z=Math.round(f.z/texel)*texel; // texel snap: shadow edges must not crawl
 sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camDist;post.bokeh.uniforms.aperture.value=dofAp;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
