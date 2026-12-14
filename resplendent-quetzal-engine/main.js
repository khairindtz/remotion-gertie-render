// Video 265 Resplendent Quetzal — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const L=i=>FL[i].start,DUR=FL[FL.length-1].end+1.1; // tail callback hold >=90dtk
const SPEAKER=["maya", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya"];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#8fc0d8');
scene.fog=new THREE.Fog('#b8ccb0',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.90;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
const maya=SR.build({...base,jacket:'#0e7a5a',jacket2:'#0a5a42',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#f2cf2c'],hat:'boonie',hatCol:'#2a4a3a'});
const finn=SR.build({...base,jacket:'#c2542a',jacket2:'#8a3a18',style:'tunic',details:['collar','belt'],beltCol:'#3a2416',pattern:['stripes','#ffffff'],hat:'cap',hatCol:'#1c5a8e'});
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
let seed=265;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a7ca8');gr.addColorStop(0.55,'#9fc4d4');gr.addColorStop(1,'#ecd9a8');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 for(let i=0;i<0;i++){const cl=new THREE.Group();cl.position.set(-60+rnd()*120,17+rnd()*10,-55-rnd()*30);scene.add(cl);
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

































// ===== Video 261 sets ref ref-photos/: weka cokelat kaya mottled hitam-abu, garis alis pucat,
// paruh panjang meruncing cokelat kemerahan, sayap tereduksi, ekor runcing, kaki kokoh =====
const texGrassW=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5e7a3e';g.fillRect(0,0,w,h);
 for(let i=0;i<5200;i++){g.strokeStyle=['#6e8a48','#4e6a34','#86a058','#3e5a2c','#9ab06a'][i%5];g.globalAlpha=0.65;g.lineWidth=2;
  const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*12,y-10-rnd()*20);g.stroke()}g.globalAlpha=1},7,7);
const texFeather=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#6b452a';g.fillRect(0,0,w,h);
 for(let i=0;i<26000;i++){const x=rnd()*w,y=rnd()*h,l=5+rnd()*11;
  g.strokeStyle=['#3a2718','#241812','#8a653e','#a8885e','#c9b18a','#54371f','#75502f'][i%7];
  g.globalAlpha=0.5+rnd()*0.45;g.lineWidth=1+rnd()*1.3;
  g.beginPath();g.moveTo(x,y);g.lineTo(x+l*0.55,y+l);g.stroke()}
 for(let i=0;i<5000;i++){g.fillStyle=['#2e2014','#d8c8a8','#96754c'][i%3];g.globalAlpha=0.35+rnd()*0.4;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,1.2+rnd()*2.2,0.8+rnd()*1.4,0.6,0,7);g.fill()}
 g.globalAlpha=1},3,3);
const texBarkW=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#4e3a28';g.fillRect(0,0,w,h);
 for(let i=0;i<800;i++){g.fillStyle=['#3e2c1c','#5f4830','#6e5a3c','#2e2014'][i%4];g.globalAlpha=0.5;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,6+rnd()*24,3+rnd()*11,rnd()*3,0,7);g.fill()}g.globalAlpha=1},3,3);
const texLitter=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5a4630';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=['#6e5638','#4a3826','#7d653e','#8a6a42','#3e5a2c'][i%5];g.globalAlpha=0.7;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,8+rnd()*20,4+rnd()*9,rnd()*3,0,7);g.fill()}g.globalAlpha=1},6,6);
const layerTex=canvasTex(512,640,(g,w,h)=>{
 g.fillStyle='#eef2e2';g.fillRect(0,0,w,h);g.strokeStyle='#1c2a3a';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 // long upper-tail coverts flowing down-left (not true tail)
 g.lineCap='round';
 for(const [dx,col,lw] of [[0,'#0a8a5a',26],[26,'#12b06a',20],[-24,'#067a4e',18]]){
  g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(w*0.52+dx,330);
  g.quadraticCurveTo(w*0.34+dx,450,w*0.20+dx,560);g.stroke()}
 // white undertail
 g.fillStyle='#f4f6f2';g.strokeStyle='#5a646a';g.lineWidth=5;
 g.beginPath();g.moveTo(w*0.50,330);g.lineTo(w*0.60,330);g.lineTo(w*0.44,500);g.lineTo(w*0.36,490);g.closePath();g.fill();g.stroke();
 // body emerald + crimson belly
 g.fillStyle='#0a9a62';g.strokeStyle='#06402a';g.lineWidth=7;
 g.beginPath();g.ellipse(w*0.55,300,105,140,-0.25,0,7);g.fill();g.stroke();
 g.fillStyle='#d81e2e';g.beginPath();g.ellipse(w*0.62,345,72,105,-0.2,0,7);g.fill();
 // wing with pointed covert tips
 g.fillStyle='#08b06e';g.beginPath();g.ellipse(w*0.47,285,58,105,-0.35,0,7);g.fill();g.stroke();
 g.strokeStyle='#067a4e';g.lineWidth=9;
 for(let i=0;i<5;i++){g.beginPath();g.moveTo(w*0.40+i*14,300+i*8);g.lineTo(w*0.36+i*14,395+i*10);g.stroke()}
 // head + bristly crest + yellow bill
 g.fillStyle='#0ab06a';g.beginPath();g.ellipse(w*0.66,150,62,58,0,0,7);g.fill();g.stroke();
 g.strokeStyle='#08a05e';g.lineWidth=8;
 for(let i=0;i<9;i++){const a=-2.4+i*0.32;g.beginPath();g.moveTo(w*0.66,105);g.lineTo(w*0.66+Math.cos(a)*78,105+Math.sin(a)*78);g.stroke()}
 g.fillStyle='#f2b81e';g.strokeStyle='#8a5e08';g.lineWidth=5;
 g.beginPath();g.moveTo(w*0.76,140);g.lineTo(w*0.90,158);g.lineTo(w*0.75,172);g.closePath();g.fill();g.stroke();
 g.fillStyle='#10161a';g.beginPath();g.arc(w*0.70,142,11,0,7);g.fill();
 g.fillStyle='#ffffff';g.beginPath();g.arc(w*0.70-4,137,4,0,7);g.fill();
 // perch
 g.strokeStyle='#6e5638';g.lineWidth=20;g.beginPath();g.moveTo(w*0.30,452);g.lineTo(w*0.82,420);g.stroke();
 g.textAlign='center';g.font='70px Anton, sans-serif';g.fillStyle='#067a4e';g.fillText('QUETZAL',w/2,h*0.90);
 g.font='44px Anton, sans-serif';g.fillStyle='#c81e2e';g.fillText('DIES IN A CAGE?!',w/2,h*0.97);});
const MM={feather:mat('#ffffff',0.95,0,texFeather),featherD:mat('#c8b096',0.95,0,texFeather),featherL:mat('#e8dcc8',0.95,0,texFeather),brown:mat('#6e4a2c',0.95),brownD:mat('#4e3420',0.95),
 brownL:mat('#8a653e',0.95),cream:mat('#d8c8a8',0.9),bill:mat('#6e3a2c',0.5),billD:mat('#5d3024',0.5),
 leg:mat('#6e3f30',0.6),eye:mat('#1a120c',0.25),white:mat('#ffffff',0.85),black:mat('#22262a',0.8),
 claw:mat('#3a2a24',0.5),chick:mat('#7d6a4e',0.98),chickD:mat('#5d4e38',0.98),
 grass:mat('#ffffff',1,0,texGrassW),litter:mat('#ffffff',1,0,texLitter),bark:mat('#ffffff',0.95,0,texBarkW),barkD:mat('#3e2c1c',0.95),
 leaf:mat('#3e6e34',0.98),leaf2:mat('#4e7f3e',0.98),leaf3:mat('#6a9448',0.98),dry:mat('#c2bc7e',0.98),
 wood:mat('#7a5630',0.92),wood2:mat('#966e3c',0.92),soil:mat('#7a6a4a',0.98),soilD:mat('#5e5038',0.98),
 rock:mat('#8a8f94',0.95),rockD:mat('#6e767e',0.95),hill:mat('#55744a',0.98),hill2:mat('#648254',0.98),
 steel:mat('#8a9298',0.3,0.85),alu:mat('#eef2f4',0.32,0.45),asphalt:mat('#3c4044',0.95),
 yellow:mat('#f2cf2c',0.6),red:mat('#c83a2a',0.6),water:mat('#2a6e9e',0.25),water2:mat('#3a8ab8',0.25),
 tent:mat('#2a7a8e',0.85),tent2:mat('#e88a2a',0.85),
 glass:new THREE.MeshStandardMaterial({color:'#bfe0ea',transparent:true,opacity:0.32,roughness:0.08}),
 glow:new THREE.MeshStandardMaterial({color:'#ffe36b',emissive:'#c89a1e',emissiveIntensity:0.8,roughness:0.4})};
const swimmers=[],bubbles=[],snowflakes=[],TARHEADS=[],LEAPERS=[],HOPPERS=[];let glowLayer=null;
function limbTube(parent,pts,r,material){const curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const m=mesh(new THREE.TubeGeometry(curve,16,r,7),material,0,0,0,parent);return m}
function spoon(parent,x,y,z,ry=0,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 const handle=cyl(0.028,0.034,0.62,MM.alu,0,0,0.18,g,10);handle.rotation.x=Math.PI/2-0.18;
 const bowl=sph(0.13,MM.alu,0,0.07,0.56,g);bowl.scale.set(0.72,0.28,1.25);
 const inner=sph(0.105,MM.steel,0,0.09,0.56,g);inner.scale.set(0.62,0.2,1.1);
 return g}
const QZ={emerald:new THREE.MeshStandardMaterial({color:'#0aa464',roughness:0.38,metalness:0.32}),
 teal:new THREE.MeshStandardMaterial({color:'#08a89a',roughness:0.36,metalness:0.35}),
 gold:new THREE.MeshStandardMaterial({color:'#7ab84a',roughness:0.42,metalness:0.3}),
 deep:new THREE.MeshStandardMaterial({color:'#067a4e',roughness:0.45,metalness:0.28}),
 crimson:mat('#d81e2e',0.82),crimsonD:mat('#b01224',0.85),
 female:mat('#5e7a5a',0.9),femaleD:mat('#46543e',0.92),bellyF:mat('#8a7a68',0.92),
 billY:mat('#f2b81e',0.45),billG:mat('#5a646a',0.55),blackF:mat('#161c20',0.85),
 whiteF:mat('#f4f6f2',0.88),greyF:mat('#7a848c',0.88),foot:mat('#6a5a4a',0.7),
 moss:mat('#5a7a3a',0.98),moss2:mat('#7a9a4a',0.98),fruit:mat('#1c2226',0.35),fruitG:mat('#5a8a3a',0.5),
 fruitCap:mat('#d81e2e',0.6),snag:mat('#8a7a68',0.98),cavity:mat('#1a140e',1)};
function ribbon(parent,pts,w0,material){
 const curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const N=26,pos=[],idx=[],uv=[];
 for(let i=0;i<=N;i++){const u=i/N,p=curve.getPoint(u),tan=curve.getTangent(u);
  const side=V(1,0,0);const wdt=w0*(1-u*0.72)*(0.55+0.45*Math.sin(Math.min(1,u*1.6)*Math.PI/2));
  pos.push(p.x-side.x*wdt,p.y,p.z-side.z*wdt,p.x+side.x*wdt,p.y,p.z+side.z*wdt);uv.push(0,u,1,u);
  if(i<N){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:material.color,roughness:0.42,metalness:0.3,side:THREE.DoubleSide}));
 m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function perch(parent,x,y,z,len=3.4,ry=0.5){
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 limbTube(g,[[-len/2,-0.25,0],[-len/6,0.02,0.08],[len/6,0.05,-0.05],[len/2,0.32,0]],0.11,MM.bark);
 for(let i=0;i<9;i++){const m=sph(0.13+rnd()*0.12,i%2?QZ.moss:QZ.moss2,-len/2+0.3+i*(len-0.6)/8,0.1,(rnd()-0.5)*0.16,g);m.scale.set(1.5,0.45,0.9)}
 for(let i=0;i<7;i++){const lf=sph(0.2,[MM.leaf,MM.leaf2,MM.leaf3][i%3],-len/2+rnd()*len,0.3+rnd()*0.35,(rnd()-0.5)*0.7,g);
  lf.scale.set(1.5,0.22,0.6);lf.rotation.y=rnd()*3}
 // hanging moss strands (cloud forest epiphytes)
 for(let i=0;i<8;i++){const hx=-len/2+0.4+rnd()*(len-0.8);
  limbTube(g,[[hx,0,0],[hx+0.06,-0.4,0.05],[hx-0.04,-0.75-rnd()*0.4,0]],0.028,QZ.moss)}
 return g}
function quetzal(parent,x,z,s=1,ry=0,mode='male',y=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const female=mode==='female',fly=mode==='fly';
 const bodyG=new THREE.Group();g.add(bodyG);if(fly)bodyG.rotation.x=0.85;
 const E=female?QZ.female:QZ.emerald,ED=female?QZ.femaleD:QZ.deep,ET=female?QZ.female:QZ.teal;
 // upright perched trogon body (ref: breast forward, back diagonal) -- profile/diagonal, never frontal
 const body=sph(0.46,E,0,0.58,-0.02,bodyG);body.scale.set(0.72,1.12,0.86);body.rotation.x=-0.16;
 const back=sph(0.42,ET,0,0.78,-0.2,bodyG);back.scale.set(0.68,0.95,0.62);back.rotation.x=-0.3;
 const belly=sph(0.38,female?QZ.bellyF:QZ.crimson,0,0.44,0.24,bodyG);belly.scale.set(0.66,1.02,0.55);belly.rotation.x=-0.12;
 if(female){const redLow=sph(0.3,QZ.crimsonD,0,0.22,0.26,bodyG);redLow.scale.set(0.6,0.55,0.5)}
 const chest=sph(0.34,E,0,0.88,0.18,bodyG);chest.scale.set(0.68,0.72,0.55);
 // wings: smooth elongated coverts with pointed tips along flank (ref), black flight feathers behind
 for(const sd of[-1,1]){
  const wg=new THREE.Group();wg.position.set(sd*0.3,0.92,-0.02);bodyG.add(wg);
  if(fly){wg.rotation.z=sd*1.25;wg.rotation.y=sd*0.25}
  const cov=sph(0.34,ET,sd*0.03,-0.28,-0.1,wg);cov.scale.set(0.22,1.05,0.72);cov.rotation.x=0.22;
  for(let i=0;i<5;i++){const tip=mesh(new THREE.ConeGeometry(0.055,0.52-i*0.045,8),i%2?QZ.emerald:QZ.teal,
    sd*0.07,-0.52-i*0.045,0.14-i*0.11,wg);tip.rotation.x=Math.PI-0.35;tip.scale.set(0.45,1,1)}
  const flight=sph(0.3,QZ.blackF,sd*0.02,-0.62,-0.3,wg);flight.scale.set(0.18,1.05,0.5);flight.rotation.x=0.3}
 // true tail: white undertail + grey-black rectrices, short, under the coverts
 const under=sph(0.3,QZ.whiteF,0,-0.28,-0.3,bodyG);under.scale.set(0.52,1.5,0.3);under.rotation.x=0.38;
 for(const sd of[-1,1]){const rect=sph(0.26,QZ.greyF,sd*0.13,-0.34,-0.36,bodyG);
  rect.scale.set(0.34,1.55,0.24);rect.rotation.x=0.4}
 // ELONGATED UPPER-TAIL COVERTS: flowing ribbons, much longer than body (male breeding)
 const covLen=female?0.95:2.35;
 for(let i=0;i<(female?2:4);i++){const dx=(i-(female?0.5:1.5))*0.09,sway=(i%2?0.16:-0.12);
  ribbon(bodyG,[[dx,0.32,-0.38],[dx+sway*0.4,-covLen*0.34,-0.62],[dx+sway,-covLen*0.68,-0.78],[dx+sway*0.5,-covLen,-0.7]],
   female?0.055:0.075,i%2?QZ.teal:QZ.emerald)}
 // head + bristly crest + short bill (yellow male / grey female)
 const headG=new THREE.Group();headG.position.set(0,1.24,0.2);bodyG.add(headG);
 TARHEADS.push({g:headG,ph:rnd()*6.28});
 const head=sph(0.27,female?QZ.femaleD:E,0,0,0,headG);head.scale.set(0.86,0.92,1.0);
 const throat=sph(0.2,E,0,-0.2,0.08,headG);throat.scale.set(0.8,0.8,0.8);
 for(let i=0;i<15;i++){const a=-0.5+i/14*2.2;
  const spike=mesh(new THREE.ConeGeometry(0.02,0.3,5),female?QZ.femaleD:QZ.gold,
   Math.sin(a)*0.16,0.24+Math.cos(a*0.7)*0.08,-0.05-Math.abs(Math.sin(a))*0.12,headG);
  spike.rotation.z=-Math.sin(a)*0.75;spike.rotation.x=-0.35-Math.abs(a)*0.18}
 for(const sd of[-1,1]){sph(0.045,QZ.blackF,sd*0.2,0.05,0.15,headG);
  const hi=sph(0.014,MM.white,sd*0.2-0.012,0.085,0.185,headG);hi.castShadow=false}
 const bill=mesh(new THREE.ConeGeometry(0.075,0.3,10),female?QZ.billG:QZ.billY,0,-0.03,0.36,headG);
 bill.rotation.x=Math.PI/2+0.32;bill.scale.set(0.72,1,1);
 const billLow=mesh(new THREE.ConeGeometry(0.05,0.2,8),female?QZ.billG:QZ.billY,0,-0.11,0.3,headG);
 billLow.rotation.x=Math.PI/2+0.15;billLow.scale.set(0.66,1,1);
 // small weak feet gripping perch (trogon: perch, do not walk)
 for(const sd of[-1,1]){
  limbTube(bodyG,[[sd*0.14,0.16,0.16],[sd*0.15,0.02,0.2]],0.032,QZ.foot);
  for(const ta of[-0.7,-0.2,0.35,2.6]){
   limbTube(bodyG,[[sd*0.15,0.0,0.2],[sd*0.15+Math.sin(ta)*0.13,-0.07,0.2+Math.cos(ta)*0.13],
    [sd*0.15+Math.sin(ta)*0.17,-0.14,0.2+Math.cos(ta)*0.17]],0.02,QZ.foot)}}
 HOPPERS.push({g,x,y,ph:rnd()*6.28});
 return g}
function fruitTree(parent,x,z,s=1){
 const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.2,0.34,3.4,MM.bark,0,1.7,0,g,10);
 for(let i=0;i<6;i++){const a=i/6*6.28+0.5;
  limbTube(g,[[0,3.1,0],[Math.cos(a)*1.1,3.9,Math.sin(a)*0.9],[Math.cos(a)*2.0,4.4,Math.sin(a)*1.5]],0.07,MM.barkD)}
 for(let i=0;i<12;i++){const a=i/12*6.28;
  const c=sph(0.75,[MM.leaf,MM.leaf2,MM.leaf3][i%3],Math.cos(a)*1.7,4.55+((i*37)%3)*0.25,Math.sin(a)*1.3,g);
  c.scale.set(1.25,0.55,1.0)}
 // aguacatillo fruit: dark oval drupe + red cap, some green (ref Ocotea)
 for(let i=0;i<14;i++){const a=rnd()*6.28,fx=Math.cos(a)*(1.2+rnd()*1.1),fz=Math.sin(a)*(0.9+rnd()*0.8),fy=3.5+rnd()*0.9;
  limbTube(g,[[fx,fy+0.35,fz],[fx,fy+0.12,fz]],0.018,MM.leaf2);
  const cap=mesh(new THREE.ConeGeometry(0.07,0.16,8),QZ.fruitCap,fx,fy+0.08,fz,g);cap.rotation.x=Math.PI;
  const fr=sph(0.11,i%4===0?QZ.fruitG:QZ.fruit,fx,fy-0.12,fz,g);fr.scale.set(0.85,1.35,0.85)}
 // moss + bromeliad epiphytes on trunk
 for(let i=0;i<8;i++){const m=sph(0.2,QZ.moss,(rnd()-0.5)*0.5,0.6+i*0.36,(rnd()-0.5)*0.5,g);m.scale.set(1.2,0.6,1.2)}
 return g}
function snag(parent,x,z,s=1){
 const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 const trunk=cyl(0.42,0.62,4.6,QZ.snag,0,2.3,0,g,12);trunk.rotation.z=0.04;
 for(let i=0;i<5;i++){const stub=mesh(new THREE.ConeGeometry(0.12,0.9,7),QZ.snag,
   Math.cos(i*1.7)*0.45,3.4+i*0.28,Math.sin(i*1.7)*0.45,g);
  stub.rotation.z=Math.cos(i*1.7)*1.1;stub.rotation.x=-Math.sin(i*1.7)*1.1}
 // nest cavity: dark hole + worn rim, facing camera-right
 const hole=cyl(0.34,0.34,0.3,QZ.cavity,0.18,3.05,0.42,g,18);hole.rotation.x=Math.PI/2-0.25;hole.rotation.y=0.35;
 const rim=mesh(new THREE.TorusGeometry(0.36,0.07,8,20),MM.barkD,0.2,3.08,0.52,g);rim.rotation.y=0.35;rim.rotation.x=0.2;
 for(let i=0;i<10;i++){const m=sph(0.18+rnd()*0.14,i%2?QZ.moss:QZ.moss2,(rnd()-0.5)*0.9,0.4+i*0.42,0.35+rnd()*0.25,g);
  m.scale.set(1.3,0.5,0.7)}
 fern(g,0.9,0.4,0.9);fern(g,-0.95,0.2,0.75);
 return g}
function openCage(parent,x,z,ry=0){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 cyl(0.85,0.95,0.14,MM.wood2,0,0.5,0,g,20);
 cyl(0.07,0.09,0.5,MM.wood,0,0.25,0,g,8);
 for(let i=0;i<16;i++){const a=i/16*6.28;
  if(Math.abs(a-0.8)<0.45)continue; // door opening
  cyl(0.022,0.022,1.7,MM.steel,Math.cos(a)*0.82,1.42,Math.sin(a)*0.82,g,6)}
 for(const ry2 of[0.62,1.42,2.24]){const ring=mesh(new THREE.TorusGeometry(0.82,0.03,6,28),MM.steel,0,ry2,0,g);ring.rotation.x=Math.PI/2}
 const dome=mesh(new THREE.TorusGeometry(0.58,0.03,6,24,Math.PI),MM.steel,0,2.24,0,g);
 const dome2=mesh(new THREE.TorusGeometry(0.58,0.03,6,24,Math.PI),MM.steel,0,2.24,0,g);dome2.rotation.y=Math.PI/2;
 sph(0.09,MM.brass,0,2.9,0,g);
 // door swung OPEN, empty perch inside -- symbol only, no bird trapped
 const door=new THREE.Group();door.position.set(Math.cos(0.35)*0.82,0.6,Math.sin(0.35)*0.82);door.rotation.y=-1.9;g.add(door);
 for(let i=0;i<4;i++)cyl(0.02,0.02,1.55,MM.steel,i*0.17,0.82,0,door,6);
 for(const dy of[0.1,0.82,1.55]){const bar=cyl(0.025,0.025,0.56,MM.steel,0.26,dy,0,door,6);bar.rotation.z=Math.PI/2}
 const pc=cyl(0.045,0.045,1.3,MM.wood,0,1.25,0,g,8);pc.rotation.z=Math.PI/2;
 cyl(0.16,0.12,0.2,MM.red,-0.45,0.68,0.3,g,12);
 return g}
function beech(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.14,0.26,2.4,MM.bark,0,1.2,0,g,10);
 for(let i=0;i<5;i++){const a=i/5*6.28+0.4;
  limbTube(g,[[0,2.2,0],[Math.cos(a)*0.8,3.0,Math.sin(a)*0.65],[Math.cos(a)*1.6,3.6,Math.sin(a)*1.2]],0.06,MM.barkD)}
 for(let i=0;i<9;i++){const a=i/9*6.28;
  const c=sph(0.72,[MM.leaf,MM.leaf2,MM.leaf3][i%3],Math.cos(a)*1.15,3.95+((i*37)%3)*0.16,Math.sin(a)*0.9,g);
  c.scale.set(1.1,0.55,0.95)}
 const top=sph(0.95,MM.leaf2,0,4.4,0,g);top.scale.set(1.2,0.62,1.0);
 return g}
function fern(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 for(let i=0;i<9;i++){const a=i/9*6.28;
  limbTube(g,[[0,0.05,0],[Math.cos(a)*0.45,0.5,Math.sin(a)*0.45],[Math.cos(a)*0.85,0.42,Math.sin(a)*0.85]],0.035,MM.leaf2);
  const lf=sph(0.22,MM.leaf3,Math.cos(a)*0.7,0.48,Math.sin(a)*0.7,g);lf.scale.set(1.2,0.16,0.45);lf.rotation.y=-a}
 return g}
function forest(parent,kind='camp'){
 const ground=box(30,0.4,18,kind==='floor'?MM.litter:MM.grass,0,-0.22,-3.5,parent);ground.castShadow=false;
 {const bladeGeo=new THREE.ConeGeometry(0.034,1,5);bladeGeo.translate(0,0.5,0);
  const blades=new THREE.InstancedMesh(bladeGeo,new THREE.MeshStandardMaterial({roughness:0.98}),1700);
  const dummy=new THREE.Object3D(),col=new THREE.Color();let bi=0;
  for(let i=0;i<260&&bi<1700;i++){const tx=-13.5+rnd()*27,tz=-9.5+rnd()*12.5;
   if(Math.abs(tx)<2.6&&tz>-1.6)continue;
   const nb=5+(rnd()*4|0);
   for(let b=0;b<nb&&bi<1700;b++){const hgt=0.42+rnd()*0.62;
    dummy.position.set(tx+(rnd()-0.5)*0.36,0,tz+(rnd()-0.5)*0.36);
    dummy.rotation.set((rnd()-0.5)*0.6,rnd()*3.14,(rnd()-0.5)*0.6);
    dummy.scale.set(1,hgt,0.42);dummy.updateMatrix();
    blades.setMatrixAt(bi,dummy.matrix);
    blades.setColorAt(bi,col.set(['#6e8a48','#4e6a34','#86a058','#3e5a2c','#9ab06a'][bi%5]));bi++}}
  blades.count=bi;blades.castShadow=true;blades.receiveShadow=true;parent.add(blades)}
 for(let i=0;i<16;i++){const r=sph(0.18+rnd()*0.42,i%2?MM.rock:MM.rockD,-12+rnd()*24,0.08,-2.6-rnd()*6,parent);r.scale.y=0.55}
 for(let i=0;i<10;i++)fern(parent,(i<5?-11+i*2.0:4.0+(i-5)*2.0)+(rnd()-0.5),-8.2-rnd()*2.2,0.7+rnd()*0.4);
 fern(parent,-5.6,-2.2,0.9);fern(parent,6.2,-2.6,1.0);
 beech(parent,-9.4,-9.2,1.15);beech(parent,10.0,-9.6,1.3);beech(parent,-13.2,-6.2,0.95);beech(parent,13.6,-6.6,1.0);
 beech(parent,-6.8,-11.5,1.4);beech(parent,6.4,-11.8,1.45);
 // layered irregular forested ridges + scrub (NO cartoon cones)
 for(let layer=0;layer<3;layer++){const lz=-19-layer*6.5,base=2.2+layer*1.5;
  for(let i=0;i<9;i++){const px=-26+i*6.5+((i*37+layer*13)%3),ph=base+((i*53+layer*29)%4)*0.85;
   const ridge=sph(3.4,[MM.hill,MM.hill2,MM.leaf][(i+layer)%3],px,ph-2.6,lz-((i*31)%3),parent);
   ridge.scale.set(1.9+((i*17)%3)*0.35,0.62+((i*23)%3)*0.14,0.85);ridge.castShadow=false;}}
 // tussock / scrub clumps foreground+midground (dunia penuh, tanpa kosong lebar)
 for(let i=0;i<26;i++){const tx=-13+rnd()*26,tz=-8.6+rnd()*7.6;
  if(Math.abs(tx)<3.4&&tz>-4.8)continue;
  const tu=sph(0.34+rnd()*0.3,i%3?MM.leaf3:MM.dry,tx,0.16,tz,parent);
  tu.scale.set(1.35,0.5,1.0);tu.rotation.y=rnd()*3}
 for(let i=0;i<6;i++){const cl=new THREE.Group();cl.position.set(-20+i*8+(rnd()-0.5)*3,14.5+rnd()*3.5,-34-rnd()*8);parent.add(cl);
  for(let k=0;k<5;k++){const s=sph(1.0+rnd()*0.9,MM.white,k*1.2-2.4,rnd()*0.7,rnd()*1.0,cl);s.scale.y=0.55;s.castShadow=false}}
 if(kind==='coast'){
  const sea=box(34,0.14,7,MM.water2,0,0.0,-14.5,parent);sea.castShadow=false;
  for(let i=0;i<12;i++){const wv=sph(0.5,MM.white,-14+i*2.6,0.1,-11.8-((i*37)%3)*0.8,parent);wv.scale.set(1.6,0.16,0.4);wv.castShadow=false}}
 for(let i=0;i<10;i++){const lf=sph(0.06,MM.dry,-7+rnd()*14,2.6+rnd()*3,-4.5+rnd()*4,parent);
  lf.scale.set(1.3,0.3,0.8);lf.castShadow=false;snowflakes.push({m:lf,ph:rnd()*6.28,y:lf.position.y,x:lf.position.x})}
 for(let i=0;i<8;i++){const b=sph(0.03+rnd()*0.035,MM.glow,-6+rnd()*12,0.7+rnd()*2.8,-4.2-rnd()*2.6,parent);
  b.castShadow=false;bubbles.push({m:b,y:b.position.y,ph:rnd()*6.28})}}
function picnic(parent,x,z,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 box(2.4,0.1,1.1,MM.wood2,0,0.78,0,g);
 for(const sd of[-1,1]){box(2.4,0.08,0.34,MM.wood,0,0.46,sd*0.85,g);
  for(const sx of[-0.95,0.95]){const leg=box(0.1,0.85,0.1,MM.wood,sx,0.4,sd*0.4,g);leg.rotation.x=sd*0.35}}
 // closed food box + mug + spare spoon on table
 box(0.62,0.3,0.44,MM.red,-0.6,0.98,0,g);box(0.66,0.08,0.48,MM.white,-0.6,1.16,0,g);
 cyl(0.11,0.09,0.24,MM.yellow,0.25,0.95,0.2,g,14);
 spoon(g,0.75,0.86,-0.15,0.6,0.85);
 return g}
function tent(parent,x,z,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 const roof=mesh(new THREE.ConeGeometry(1.7,1.7,4),MM.tent,0,0.85,0,g);roof.rotation.y=Math.PI/4;roof.scale.set(1.25,1,1);
 box(0.7,0.95,0.06,MM.tent2,0,0.48,1.18,g);
 cyl(0.03,0.03,1.9,MM.alu,0,0.95,0,g,8);
 return g}
function trap(parent,x,z,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 box(1.5,0.75,0.85,MM.wood,0,0.42,0,g);
 box(1.62,0.1,0.97,MM.wood2,0,0.85,0,g);
 for(const sd of[-1,1]){const hole=cyl(0.21,0.21,0.08,MM.barkD,sd*0.76,0.4,0,g,16);hole.rotation.z=Math.PI/2;
  const rim=mesh(new THREE.TorusGeometry(0.22,0.035,8,18),MM.steel,sd*0.79,0.4,0,g);rim.rotation.y=Math.PI/2}
 for(let i=0;i<4;i++)box(1.52,0.07,0.06,MM.wood2,0,0.2+i*0.2,0.44,g);
 cyl(0.02,0.02,1.1,MM.alu,0.6,1.35,0,g,6);
 const fl=box(0.42,0.26,0.03,MM.red,0.82,1.78,0,g);fl.rotation.z=-0.08;
 return g}
function road(parent){const g=new THREE.Group();parent.add(g);
 const rd=box(30,0.08,3.2,MM.asphalt,0,0.02,-5.6,g);rd.castShadow=false;
 for(let i=0;i<10;i++){const dash=box(1.4,0.03,0.18,MM.white,-13.5+i*3,0.08,-5.6,g);dash.castShadow=false}
 for(const sd of[-1,1]){const line=box(30,0.03,0.14,MM.yellow,0,0.08,-5.6+sd*1.45,g);line.castShadow=false}
 // weka crossing sign
 cyl(0.05,0.06,2.6,MM.steel,-4.6,1.3,-3.4,g,8);
 const signTex=canvasTex(384,384,(c,w,h)=>{c.fillStyle='#f2cf2c';c.fillRect(0,0,w,h);c.strokeStyle='#1a120c';c.lineWidth=16;c.strokeRect(8,8,w-16,h-16);
  c.fillStyle='#4e3420';c.beginPath();c.ellipse(175,215,105,72,-0.1,0,7);c.fill();
  c.beginPath();c.ellipse(268,140,40,54,0.3,0,7);c.fill();
  c.fillStyle='#a85a44';c.beginPath();c.moveTo(300,122);c.lineTo(362,152);c.lineTo(296,162);c.closePath();c.fill();
  c.strokeStyle='#4e3420';c.lineWidth=13;c.lineCap='round';
  for(const dx of[-38,32]){c.beginPath();c.moveTo(175+dx,278);c.lineTo(175+dx,332);c.stroke()}
  c.fillStyle='#1a120c';c.textAlign='center';c.font='52px Anton, sans-serif';c.fillText('WEKA',w/2,66)});
 const sign=mesh(new THREE.PlaneGeometry(1.35,1.35),new THREE.MeshStandardMaterial({map:signTex,roughness:0.7,side:THREE.DoubleSide}),-4.6,3.15,-3.4,g);
 box(1.45,1.45,0.07,MM.steel,-4.6,3.15,-3.48,g);
 return g}
// SET A x0 cloud-forest perch hook: quetzal jantan covert mengalir
const setA=new THREE.Group();scene.add(setA);
{forest(setA,'camp');
 perch(setA,1.35,1.02,-3.8,4.2,0.45);
 quetzal(setA,1.35,-3.8,1.28,1.15,'male',1.18);
 perch(setA,-4.7,1.35,-6.2,3.2,-0.4);
 quetzal(setA,-4.7,-6.2,0.95,-1.1,'female',1.5);
 perch(setA,5.9,1.6,-6.8,3.4,0.6);
 quetzal(setA,5.9,-6.8,0.9,1.2,'male',1.76);
 fruitTree(setA,-7.6,-8.6,1.05);
 board('DIES IN A CAGE?!',-6.9,5.4,-4.2,0.18,0.95,setA,'LEGEND OF FREEDOM');
 board('QUETZAL',7.0,5.4,-4.2,-0.18,0.9,setA,'GUATEMALA SYMBOL');
 board('NOT ITS TRUE TAIL',0,8.2,-11.0,0,1.02,setA,'UPPER-TAIL COVERTS')}
// SET B x+40 aguacatillo fruit tree + seed dispersal + female
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{forest(setB,'floor');
 fruitTree(setB,-2.2,-5.4,1.15);
 perch(setB,-2.0,1.5,-3.9,3.6,0.5);
 quetzal(setB,-2.0,-3.9,1.4,1.1,'male',1.66);
 perch(setB,4.6,1.45,-5.6,3.0,-0.5);
 quetzal(setB,4.6,-5.6,1.05,-1.15,'female',1.6);
 perch(setB,-5.8,1.7,-6.8,3.0,0.4);
 quetzal(setB,-5.8,-6.8,0.9,1.2,'male',1.86);
 // fallen aguacatillo + regurgitated seeds on moss
 for(let i=0;i<8;i++){const fr=sph(0.13,i%3?QZ.fruit:QZ.fruitG,-3.6+rnd()*3.2,0.14,-2.9-rnd()*1.1,setB);fr.scale.set(0.85,1.3,0.85);
  const cap=mesh(new THREE.ConeGeometry(0.07,0.15,8),QZ.fruitCap,fr.position.x,0.32,fr.position.z,setB);cap.rotation.x=Math.PI}
 for(let i=0;i<6;i++){const sd=sph(0.07,MM.cream,1.8+i*0.42,0.09,-3.1-((i*37)%3)*0.3,setB);sd.scale.set(0.8,0.7,1.25)}
 board('AGUACATILLO',-6.9,5.5,-4.2,0.18,0.92,setB,'SWALLOWED WHOLE');
 board('SEED DISPERSER',6.9,5.5,-4.2,-0.18,0.85,setB,'PLANTS THE FOREST');
 board('STRUCTURAL COLOUR',0,8.2,-11.0,0,1.0,setB,'GREEN GOLD BLUE')}
// SET C x+80 dead snag nest cavity + respect Maya/Mexica
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{forest(setC,'coast');
 snag(setC,-2.0,-4.4,1.15);
 quetzal(setC,-1.55,-3.75,1.15,1.05,'male',2.55);
 perch(setC,3.6,1.5,-4.6,3.4,-0.45);
 quetzal(setC,3.6,-4.6,1.1,-1.1,'female',1.66);
 perch(setC,-5.9,1.8,-6.9,3.0,0.5);
 quetzal(setC,-5.9,-6.9,0.85,1.2,'male',1.96);
 fruitTree(setC,7.4,-8.4,1.0);
 board('NEST IN DEAD TREE',-6.9,5.5,-4.2,0.18,0.9,setC,'OLD WOODPECKER HOLE');
 board('COVERTS BEND OUT',6.9,5.5,-4.2,-0.18,0.82,setC,'GETTING BEDRAGGLED');
 board('RESPECT MAYA + MEXICA',0,8.4,-11.0,0,0.98,setC,'PLUMES REVERED')}
// SET D x+120 map Mexico-Panama + empty open cage + protection
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{forest(setD,'camp');
 openCage(setD,3.3,-3.5,0.5);
 perch(setD,1.6,2.5,-4.7,3.6,0.45);
 quetzal(setD,1.6,-4.7,1.25,1.12,'male',2.66);
 perch(setD,-4.8,1.55,-6.1,3.0,-0.4);
 quetzal(setD,-4.8,-6.1,0.95,-1.1,'female',1.7);
 fruitTree(setD,7.6,-8.6,1.05);
 const mapTex=canvasTex(640,768,(g,w,h)=>{g.fillStyle='#2a6e9e';g.fillRect(0,0,w,h);
  g.fillStyle='#7a9a52';g.strokeStyle='#4e6e34';g.lineWidth=6;
  g.beginPath();g.moveTo(90,150);g.quadraticCurveTo(250,90,360,170);g.quadraticCurveTo(450,240,470,330);
  g.quadraticCurveTo(520,430,560,500);g.quadraticCurveTo(590,560,540,575);g.quadraticCurveTo(470,540,420,460);
  g.quadraticCurveTo(360,380,300,340);g.quadraticCurveTo(200,300,140,250);g.quadraticCurveTo(90,210,90,150);g.fill();g.stroke();
  g.strokeStyle='#0a8a5a';g.lineWidth=26;g.lineCap='round';
  g.beginPath();g.moveTo(215,235);g.quadraticCurveTo(350,300,455,430);g.quadraticCurveTo(505,490,545,535);g.stroke();
  g.fillStyle='#e85a10';for(const [x,y] of [[230,250],[320,315],[410,395],[480,470],[540,532]]){g.beginPath();g.arc(x,y,15,0,7);g.fill()}
  g.fillStyle='#ffffff';g.textAlign='center';g.font='50px Anton, sans-serif';g.fillText('MEXICO TO PANAMA',w/2,736);
  g.font='40px Anton, sans-serif';g.fillText('CLOUD FOREST BELT',w/2,66)});
 const map=mesh(new THREE.PlaneGeometry(3.1,3.7),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),-6.6,3.7,-8.9,setD);map.castShadow=false;
 box(3.3,3.9,0.12,MM.wood,-6.6,3.7,-9.08,setD);
 board('DIFFICULT, NOT IMPOSSIBLE',6.9,5.7,-4.2,-0.15,0.82,setD,'SPECIALIST CARE');
 board('NEAR THREATENED',-6.9,6.1,-4.2,0.15,0.9,setD,'NUMBERS DECREASING');
 board('PROTECT CLOUD FOREST',0,8.4,-11.0,0,1.0,setD,'WATCH FROM AFAR')}

// panel weka digenggam Hana
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshStandardMaterial({map:layerTex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.1,1.35,0.06,MM.wood,0,0,-0.05,panel);
 for(const sx of[-0.44,0.44])cyl(0.04,0.04,0.3,MM.wood2,sx,-0.8,-0.02,panel,8);cyl(0.06,0.06,1.2,MM.wood2,-0.58,0,0.14,panel,10);cyl(0.06,0.06,1.2,MM.wood2,0.58,0,0.14,panel,10);const ph=cyl(0.055,0.055,1.16,MM.wood2,0,-0.66,0.16,panel,10);ph.rotation.z=Math.PI/2}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.52).addScaledVector(sd,0.55);P.y=1.0;
 panel.scale.setScalar(0.46);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.05);
 arm(c,'Right',P.clone().addScaledVector(sd,-0.08).addScaledVector(f,0.16).add(V(0,-0.3,0)),dirW(c,-1,-0.4,0.3))}
// kamera digenggam Tom (var magnifier)
const magnifier=new THREE.Group();scene.add(magnifier);
{box(0.78,0.52,0.34,MM.black,0,0.05,0,magnifier);
 const lens=cyl(0.2,0.23,0.34,MM.steel,0,0.05,0.3,magnifier,20);lens.rotation.x=Math.PI/2;
 const glass=cyl(0.16,0.16,0.04,MM.glass,0,0.05,0.48,magnifier,20);glass.rotation.x=Math.PI/2;glass.castShadow=false;
 box(0.3,0.14,0.2,MM.black,0,0.38,0,magnifier);
 cyl(0.055,0.055,0.06,MM.red,0.28,0.34,0.1,magnifier,12);
 box(0.2,0.34,0.26,MM.wood2,0.44,-0.12,0,magnifier);
 cyl(0.09,0.11,0.3,MM.wood2,0,-0.42,0,magnifier,12)}
function holdMagnifier(c){magnifier.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.5).addScaledVector(sd,-0.54);P.y=0.98;
 magnifier.scale.setScalar(0.52);magnifier.position.copy(P);magnifier.rotation.set(-0.15,c.root.rotation.y,-0.1);
 arm(c,'Left',P.clone().addScaledVector(sd,0.22).addScaledVector(f,0.06).add(V(0,-0.1,0)),dirW(c,1,-0.3,0.4));
 arm(c,'Right',P.clone().addScaledVector(sd,-0.18).addScaledVector(f,0.1).add(V(0,-0.22,0)),dirW(c,-1,-0.4,0.3))}
// tongkat ukur ranger
const stick=new THREE.Group();scene.add(stick);
{cyl(0.035,0.045,2.5,MM.alu,0,0,0,stick,10);sph(0.075,MM.red,0,1.28,0,stick);
 for(let i=0;i<5;i++)box(0.22,0.06,0.06,i===2?MM.red:MM.white,0,0.9-i*0.45,0.05,stick);
 cyl(0.05,0.06,0.3,MM.black,0,-1.28,0,stick,8)}
function holdStick(c){stick.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.4).addScaledVector(sd,0.42);P.y=1.1;
 stick.scale.setScalar(0.6);stick.position.copy(P);stick.rotation.set(0.1,c.root.rotation.y,0.14);
 arm(c,'Right',P.clone().addScaledVector(f,0.05).add(V(0,0.12,0)),dirW(c,-1,-0.4,0.3))}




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
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;stick.visible=false;panel.visible=false;magnifier.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(maya,x1,z1,ry1);place(finn,x2,z2,ry2)}
const CARDS=[["DIES IN A CAGE?!", 285, 80, "#ffe36b"], ["A FAIRY TALE?!", 285, 80, "#ffffff"], ["BECAUSE: LEGEND!", 285, 80, "#7ff2e2"], ["NOT ITS TRUE TAIL!", 285, 68, "#ffe36b"], ["WHAT STREAMS BEHIND?", 285, 62, "#ffffff"], ["UPPER-TAIL COVERTS", 285, 66, "#7ff2e2"], ["EMERALD TO GOLD", 285, 76, "#ffe36b"], ["SAME JEWELLERY?", 285, 76, "#ffffff"], ["DULLER GREY-GREEN", 285, 68, "#ff9a5a"], ["CLOUD FOREST BELT", 285, 68, "#7ff2e2"], ["MOUNTAIN PARROT?", 285, 72, "#ffffff"], ["A TROGON, NOT PARROT", 285, 62, "#ffe36b"], ["PLUMES REVERED", 285, 76, "#7ff2e2"], ["ABOVE GOLD?!", 285, 84, "#ffffff"], ["STRUCTURAL COLOUR", 285, 66, "#ffe36b"], ["AGUACATILLO, WHOLE!", 285, 66, "#7ff2e2"], ["NO CHEWING?!", 285, 84, "#ffffff"], ["SEED PLANTS FOREST", 285, 66, "#ff9a5a"], ["LAURACEAE + INSECTS", 285, 62, "#ffe36b"], ["FRUIT BIRD HUNTS?", 285, 72, "#ffffff"], ["SPECIALIST, NOT MACHINE", 285, 58, "#7ff2e2"], ["NEST IN DEAD TREE", 285, 68, "#ffe36b"], ["TRAIN IN A HOLE?!", 285, 72, "#ffffff"], ["COVERTS BEND OUT", 285, 72, "#ff9a5a"], ["EARLY CAPTIVE DIED", 285, 66, "#ff9a7a"], ["LEGEND FULLY TRUE?", 285, 68, "#ffffff"], ["BRED BY SPECIALISTS", 285, 62, "#7ff2e2"], ["DIFFICULT, NOT IMPOSSIBLE", 285, 54, "#ffe36b"], ["WHY IN TROUBLE?", 285, 76, "#ffffff"], ["FOREST FRAGMENTED", 285, 68, "#ff9a5a"], ["NEAR THREATENED", 285, 76, "#ff9a7a"], ["ALMOST SAFE?", 285, 84, "#ffffff"], ["CLOSE TO THREATENED", 285, 62, "#ffe36b"], ["PROTECT + RESPECT", 285, 68, "#7ff2e2"], ["NO CAGE, JUST WONDER", 285, 62, "#ffffff"], ["QUETZAL OF THE CLOUDS", 285, 62, "#ffe36b"]]
const OFFS=[0, 0, 0, 0, 0, 0, 0, 0, 0, 40, 40, 40, 40, 40, 40, 40, 40, 40, 80, 80, 80, 80, 80, 80, 120, 120, 120, 120, 120, 120, 120, 0, 0, 120, 0, 0]
const TYPES=["hero", "whip", "snap", "crane", "ots", "dolly", "hero", "snap", "ots", "crane", "hero", "snap", "dolly", "ots", "hero", "snap", "whip", "snap", "crane", "hero", "ots", "crane", "whip", "hero", "ots", "whip", "hero", "crane", "ots", "hero", "crane", "whip", "dolly", "crane", "hero", "crane"]
// ===== ANTI-MONOTON VARIASI (Kondo 14 Des 2026 03:41 WIB) — SHOT-PLAN-TEMPLATE.md =====
// Lokasi: anchor OFFS + excursion insert sub-lokasi lain tiap shot ke-3 (set sama <=2 berurutan, 4 sub-lokasi tersebar).
// Staging 6 berputar + mirror, aksi fisik 8 berputar (walk/run/sneak/agree/headShake/sad + point/wave/hold), insert hewan/benda, kamera TYPES tanpa label sama berurutan + mirror x.
const STAGE=[[-0.95,0.45,1.1,-0.35,0.1,-0.16],[1.05,0.3,-1.15,-0.5,-0.12,0.18],[-1.45,-0.4,1.3,-0.9,0.45,-0.4],[-1.25,0.55,1.4,-0.9,0.15,-0.1],[-1.55,-0.9,1.25,0.55,0.1,-0.15],[-0.7,-1.1,0.85,-1.4,0.35,-0.35]];
const AKSI=['point-hewan','wave-kaget','geleng-setuju','jalan-masuk','lari-masuk','sneak-hewan','berdua-point','setuju-kalah'];
const VARIASI=[];
for(let li=0;li<36;li++){const anchor=OFFS[li],type=TYPES[li];
 const excursion=li%3===2&&li!==35;
 const off=excursion?(anchor+40*(1+((li/3|0)%3)))%160:anchor;
 const st=li%6,ak=li%8,mx=li%2?-1:1;
 const fokus=li===0?'karakter+hewan-hook':excursion?'hewan/benda-insert':(type==='crane'?'lingkungan-wide':(type==='ots'||type==='snap')?'benda/hewan':'karakter');
 VARIASI.push({shot:li+1,lokasi:off,sudut:excursion?'ECU-insert':type,staging:st,aksi:AKSI[ak],fokus});
 shot(li,t=>{hideAll();const sp=SPEAKER[li];const u=prog(t,li),eu=eio(u);
  const s=STAGE[st];let x1=off+mx*s[0],z1=s[1],x2=off+mx*s[2],z2=s[3];
  if(ak===3)x1+=(1-eu)*-2.6*mx;
  if(ak===4)x2+=(1-eio(Math.min(1,u*1.8)))*2.8*mx;
  if(ak===5)z1-=eu*1.1;
  duo(x1,z1,x2,z2,mx*s[4],mx*s[5]);
  // speaker besar menghadap/3-4 ke kamera, wajah+lip-sync terbaca (bukan profil)
  if(sp==='maya'){maya.root.rotation.y=0.16*mx;finn.root.rotation.y*=0.45}
  else if(sp==='finn'){finn.root.rotation.y=-0.16*mx;maya.root.rotation.y*=0.45}
  else{maya.root.rotation.y*=0.45;finn.root.rotation.y*=0.45}
  idle(maya,t);idle(finn,t);
  if(ak===3)SR.clipAt(maya,'walk',t*1.5);
  if(ak===4&&u<0.55)SR.clipAt(finn,'run',t*1.8);
  if(ak===5)SR.clipAt(maya,'sneak_pose',0.4+eu*0.8);
  if(ak===2){SR.clipAt(finn,'headShake',t);SR.clipAt(maya,'agree',t)}
  if(ak===7){SR.clipAt(maya,'agree',t);SR.clipAt(finn,'sad_pose',0.5)}
  face(maya,sp==='maya'?'grin':'wide');face(finn,sp==='finn'?'wide':'calm');
  if(li===35){wave(maya,t);face(maya,'grin');face(finn,'grin')}
  else if(ak===1){wave(maya,t);pointAt(finn,V(off-mx*0.4,2.2,-4.5))}
  else if(ak===6){pointAt(maya,V(off+mx*0.4,2.4,-4.5));pointAt(finn,V(off-mx*1.2,1.6,-4.2),'Left')}
  else if(ak===0||ak===5)pointAt(maya,V(off-mx*2.6,1.3,-4.2));
  else pointAt(maya,V(off+mx*0.4,2.2,-4.5));
  if(ak!==1&&li!==35)holdPanel(maya);
  if(li!==35&&ak!==6)holdMagnifier(finn);
  if(off===120||off===80||li%4===1){place(guide,off+(li%8<4?-3.4:3.4),0.25,li%8<4?0.45:-0.45);idle(guide,t);face(guide,'calm');holdStick(guide)}
  else if(li===35){place(guide,off+2.55,0.15,-0.5);idle(guide,t);face(guide,'grin');wave(guide,t+0.4)}
  if(li===30||li===33||li===35){crowd.slice(1).forEach((c,i)=>{place(c,off-3.9+i*1.35,-0.9-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');if(li===35)wave(c,t+i*0.22)})}
  if(li===0){place(maya,-0.32,2.35,0.14);idle(maya,t);face(maya,'grin');finn.root.visible=false;magnifier.visible=false;stick.visible=false;pointAt(maya,V(1.35,2.2,-3.8));panel.visible=false;camHero(t,li,V(0.05,1.0,7.2),V(0.1,1.08,6.5),V(0.35,1.35,-2.6),V(0.4,1.4,-2.8))}
  else if(li===21){camCrane(t,li,V(off-2.2,5.2,7.2),V(off-1.2,4.2,5.2),V(off+0.9,1.2,-4.6),V(off+1.1,1.3,-4.9))}
  else if(li===15){camSnap(t,li,V(off-5.7,2.9,4.7),V(off-5.2,2.6,3.9),V(off-1.9,0.8,-3.9),V(off-1.85,0.85,-4.0))}
  else if(excursion)camSnap(t,li,V(off-mx*0.6,1.9,3.4),V(off-mx*0.9,1.7,2.6),V(off-mx*2.2,1.3,-3.6),V(off-mx*2.3,1.25,-3.8));
  else if(type==='hero')camHero(t,li,V(off-mx*0.1,0.95,4.7),V(off-mx*0.12,1.08,4.15),V(off+mx*0.1,1.95,-2),V(off+mx*0.12,2.05,-2.3));
  else if(type==='ots')camOTS(t,li,V(off+mx*2.1,1.6,2.9),V(off+mx*1.85,1.55,2.25),V(off-mx*0.5,1.5,-2.2),V(off-mx*0.55,1.55,-2.5));
  else if(type==='snap')camSnap(t,li,V(off+mx*1.0,2.5,5.8),V(off+mx*0.7,2.35,4.4),V(off+mx*0.3,2.7,-3.2),V(off+mx*0.32,2.75,-3.5));
  else if(type==='crane')camCrane(t,li,V(off+mx*0.5,4.2,8.2),V(off+mx*0.1,2.7,6.1),V(off+mx*0.3,1.65,-3.2),V(off+mx*0.4,1.6,-3.6));
  else if(type==='whip')camWhip(t,li,V(off-mx*2.7,1.6,4.1),V(off+mx*2.1,1.6,3.9),V(off-mx*1.1,1.5,-1.4),V(off+mx*0.8,1.5,-1.4));
  else camDollyZoom(t,li,V(off+mx*1.9,1.45,2.9),V(off+mx*2.5,1.6,4.4),V(off,1.4,-1.6),V(off-mx*0.1,1.45,-1.8));
  shadowR=type==='crane'?16:11;
  if(sp==='finn')bangAt=headC(finn).add(V(0.32,0.55,0));
  cardAt=CARDS[li];});}
window.__variasi=VARIASI;
for(let i=1;i<VARIASI.length;i++){const a=VARIASI[i-1],b=VARIASI[i];const sama=(a.lokasi===b.lokasi)+(a.sudut===b.sudut)+(a.aksi===b.aksi)+(a.fokus===b.fokus);if(sama>1)console.warn('ANTI-MONOTON baris mirip',i,i+1,sama)}
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(["aguacatillos", "because", "bedraggled", "breeding", "cage", "captive", "captivity", "cavities", "cloud", "coverts", "crest", "crimson", "decreasing", "dies", "duller", "elongated", "emerald", "fairy", "fragmented", "freedom", "gold", "grey-green", "guatemala", "impossible", "indigenous", "insects", "iucn", "jewellery", "lauraceae", "legend", "maya", "metre-long", "mexica", "mexico", "panama", "plumes", "protect", "regurgitates", "revered", "seed", "share", "specialist", "streams", "stress", "structural", "subscribe", "supposedly", "tail", "threatened", "train", "trogon", "woodpecker"]);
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
 const tanF=Math.tan(fov*Math.PI/360);
 // fit head-top..feet (tinggi ~2,1 unit) dengan margin: kaki+sepatu wajib terlihat
 const dFit=1.18/tanF;
 const dir=cam0.clone().sub(head);const dist=dir.length();dir.normalize();dir.y=clamp(dir.y,-0.05,0.38);dir.normalize();
 camera.updateMatrixWorld(true);
 const hn0=head.clone().project(camera);
 const feet0=c.root.position.clone().project(camera);
 const top0=head.clone();top0.y+=0.3;const tp0=top0.project(camera);
 const crop=clamp(Math.max((Math.abs(hn0.x)-0.4)/0.3,(-0.8-feet0.y)/0.35,(tp0.y-0.86)/0.3));
 const excess=clamp((dist-dFit*1.55)/(dFit*0.8));
 const w=(li===0?0:1)*eio(clamp(prog(t,li)/0.22))*clamp(Math.max(crop,excess))*0.94;
 const need=w>0.02;
 if(need){const mid=head.clone();mid.y-=0.78;
  const pos=mid.clone().addScaledVector(dir,Math.max(Math.min(dist,dFit*1.35),dFit));pos.y=Math.max(pos.y,mid.y+0.15);
  look(vl(cam0,pos,w),vl(focus,mid,w),fov,(window.__cam&&window.__cam.roll)||0)}
 camera.updateMatrixWorld(true);const right=V(1,0,0).applyQuaternion(camera.quaternion);
 const a=head.clone().addScaledVector(right,-0.24).project(camera),bb=head.clone().addScaledVector(right,0.24).project(camera);
 const top=head.clone();top.y+=0.26;const tp=top.project(camera),fp=c.root.position.clone().project(camera),hn=head.clone().project(camera);
 const toCam=camera.position.clone().sub(head).normalize();
 window.__speaker={li,sp,faceWidthPct:+(Math.abs(bb.x-a.x)/2*100).toFixed(1),bodyHeightPct:+(Math.abs(tp.y-fp.y)/2*100).toFixed(1),
  headNdc:[+hn.x.toFixed(3),+hn.y.toFixed(3)],feetNdcY:+fp.y.toFixed(3),dist:+camera.position.distanceTo(head).toFixed(2),
  facingDot:+dirW(c,0,0,1).dot(toCam).toFixed(2),reframed:need}}
window.__auditAt=t=>{let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);dialogueFrame(t);return{shot:i,cam:window.__cam,speaker:window.__speaker}};
function render(t){
 let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);dialogueFrame(t);
 const li=lineAt(t),sp=SPEAKER[li];
 if(talking(li,t)){if(sp==='maya'&&maya.root.visible)face(maya,'talk');if(sp==='finn'&&finn.root.visible)face(finn,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 for(const s of swimmers){s.g.position.y=s.y+Math.sin(t*0.8+s.ph)*(s.fish?0.07:0.11);s.g.rotation.z=Math.sin(t*0.6+s.ph)*0.03}
 for(const b of bubbles){b.m.position.y=b.y+((t*0.22+b.ph)%1.6)}
 if(glowLayer)glowLayer.material.emissiveIntensity=0.6+0.3*Math.sin(t*1.8);
 for(const h of TARHEADS){h.g.rotation.y=Math.sin(t*0.55+h.ph)*0.13;h.g.rotation.z=Math.sin(t*0.8+h.ph)*0.06}
 for(const lp of LEAPERS){const k=(Math.sin(t*0.9+lp.ph)+1)/2;lp.g.position.x=lp.x+(k-0.5)*2.2;lp.g.position.y=lp.y+Math.sin(k*Math.PI)*0.6;lp.g.rotation.z=(k-0.5)*-0.4}
 for(const hp of HOPPERS){hp.g.position.x=hp.x+Math.sin(t*0.7+hp.ph)*0.22;hp.g.position.y=hp.y+Math.abs(Math.sin(t*2.2+hp.ph))*0.035;hp.g.rotation.z=Math.sin(t*2.2+hp.ph)*0.02}
 for(const lf of snowflakes){lf.m.position.y=lf.y-((t*0.32+lf.ph)%2.6);lf.m.position.x=lf.x+Math.sin(t*1.3+lf.ph)*0.35}
 const f=focus.clone();const texel=(2*shadowR)/4096;f.x=Math.round(f.x/texel)*texel;f.y=Math.round(f.y/texel)*texel;f.z=Math.round(f.z/texel)*texel; // texel snap: shadow edges must not crawl
 sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camDist;post.bokeh.uniforms.aperture.value=dofAp;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
