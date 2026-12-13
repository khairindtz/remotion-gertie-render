// Video 239 Short-Beaked Echidna — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const scene=new THREE.Scene();scene.background=new THREE.Color('#8fc8d8');
scene.fog=new THREE.Fog('#b8d0a8',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.82;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
const maya=SR.build({...base,jacket:'#0e6e8e',jacket2:'#0a4e66',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#f2cf2c'],hat:'boonie',hatCol:'#e86a10'});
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
let seed=239;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3e7a8e');gr.addColorStop(0.55,'#7fb8a8');gr.addColorStop(1,'#f2c898');g.fillStyle=gr;g.fillRect(0,0,w,h)});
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







// ===== Video 239 sets ref ref-photos/: ekidna kubah duri krem-hitam, bulu cokelat, moncong abu ramping =====
const texFur=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5a4030';g.fillRect(0,0,w,h);
 for(let i=0;i<3600;i++){g.strokeStyle=['#4a3424','#6e5040','#7a5c42','#3e2c1e'][i%4];g.globalAlpha=0.55;g.lineWidth=2;
  const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*8,y+14+rnd()*22);g.stroke()}g.globalAlpha=1},2,2);
const texSoil=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#96684a';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=['#96684a','#b07c54','#845838','#c09064'][i%4];g.globalAlpha=0.5;
  g.fillRect(rnd()*w,rnd()*h,3+rnd()*9,2+rnd()*4)}
 for(let i=0;i<300;i++){g.strokeStyle='#7a8a44';g.globalAlpha=0.6;g.lineWidth=2;const x=rnd()*w,y=rnd()*h;
  g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*10,y-8-rnd()*14);g.stroke()}g.globalAlpha=1},6,6);
const texLeaf=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5e8a4a';g.fillRect(0,0,w,h);
 for(let i=0;i<1000;i++){g.fillStyle=['#6ea456','#4c7a3a','#82b868','#5e9448'][i%4];g.globalAlpha=0.65;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,14+rnd()*30,6+rnd()*12,rnd()*3,0,7);g.fill()}g.globalAlpha=1},4,4);
const texBark=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#c8bca4';g.fillRect(0,0,w,h);
 for(let i=0;i<160;i++){g.fillStyle=['#b8a888','#dcd2bc','#a89878','#e8e0cc'][i%4];g.globalAlpha=0.55;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,18+rnd()*44,40+rnd()*90,0,0,7);g.fill()}g.globalAlpha=1},2,3);
const layerTex=canvasTex(512,640,(g,w,h)=>{
 g.fillStyle='#f2ead2';g.fillRect(0,0,w,h);g.strokeStyle='#2a1c10';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 // echidna dome with spines + snout + egg
 g.fillStyle='#5a4030';g.strokeStyle='#2a1c10';g.lineWidth=7;
 g.beginPath();g.ellipse(w*0.5,h*0.46,150,118,0,Math.PI,0);g.lineTo(w*0.5+150,h*0.58);g.lineTo(w*0.5-150,h*0.58);g.closePath();g.fill();g.stroke();
 g.lineWidth=9;g.lineCap='round';
 for(let i=0;i<46;i++){const a=Math.PI*(0.06+0.88*(i/45)),x=w*0.5+Math.cos(a)*138,y=h*0.46-Math.sin(a)*108;
  g.strokeStyle=i%2?'#e8dcc0':'#241a12';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*44,y-Math.sin(a)*44);g.stroke()}
 g.fillStyle='#8a8078';g.beginPath();g.ellipse(w*0.5+168,h*0.56,52,20,0.25,0,7);g.fill();g.strokeStyle='#2a1c10';g.lineWidth=6;g.stroke();
 g.fillStyle='#17100a';g.beginPath();g.arc(w*0.5+112,h*0.5,10,0,7);g.fill();
 g.fillStyle='#f6ecd4';g.beginPath();g.ellipse(w*0.24,h*0.66,44,56,0,0,7);g.fill();g.stroke();
 g.textAlign='center';g.font='56px Anton, sans-serif';g.fillStyle='#8a3a1e';g.fillText('LAYS EGGS?!',w/2,h*0.84);
 g.font='42px Anton, sans-serif';g.fillStyle='#1e5a2e';g.fillText('NOT A HEDGEHOG',w/2,h*0.93);});
const MM={fur:mat('#ffffff',0.95,0,texFur),furD:mat('#463222',0.95),face:mat('#6e5040',0.9),snout:mat('#9a9186',0.65),
 spine:new THREE.MeshStandardMaterial({color:'#ffffff',roughness:0.55}),pupil:mat('#120c08',0.25),claw:mat('#d8ccb4',0.5),
 leaf:mat('#ffffff',0.95,0,texLeaf),leaf2:mat('#6ea456',0.95),leaf3:mat('#4c7a3a',0.95),grass:mat('#7a9a4c',0.98),
 soil:mat('#ffffff',0.98,0,texSoil),wood:mat('#6e4a26',0.92),wood2:mat('#8a5e30',0.92),bark:mat('#ffffff',0.9,0,texBark),
 mound:mat('#a8683e',0.98),mound2:mat('#8a5430',0.98),rock:mat('#8a7a68',0.95),rock2:mat('#6e6050',0.95),
 egg:mat('#f2e6cc',0.55),puggle:mat('#c8a08a',0.85),tongue:mat('#e87a8a',0.35),ant:mat('#2a1a10',0.7),
 steel:mat('#8a9298',0.35,0.8),alu:mat('#c8ccd0',0.3,0.85),black:mat('#17141a',0.6),white:mat('#f6f0e2',0.7),
 red:mat('#c83a2a',0.6),yellow:mat('#f2cf2c',0.6),orange:mat('#e86a10',0.65),teal:mat('#0e7a6e',0.6),
 glass:new THREE.MeshStandardMaterial({color:'#cfeaf2',transparent:true,opacity:0.3,roughness:0.08}),
 glow:new THREE.MeshStandardMaterial({color:'#ffe36b',emissive:'#c89a1e',emissiveIntensity:0.8,roughness:0.4}),
 ring:new THREE.MeshStandardMaterial({color:'#7ff2e2',emissive:'#1e8a7a',emissiveIntensity:0.9,transparent:true,opacity:0.9,roughness:0.3})};
const swimmers=[],bubbles=[],snowflakes=[],TARHEADS=[],LEAPERS=[],HOPPERS=[];let glowLayer=null;
function limbTube(parent,pts,r,material){const curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const m=mesh(new THREE.TubeGeometry(curve,14,r,7),material,0,0,0,parent);return m}
function echidna(parent,x,z,s=1,ry=0,mode='walk'){
 const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 // dome body (ref: rounded spiny dome, low to ground)
 const body=sph(0.62,MM.fur,0,0.52,-0.08,g);body.scale.set(1.0,0.82,1.18);
 const belly=sph(0.5,MM.furD,0,0.34,0.1,g);belly.scale.set(0.92,0.62,1.05);
 // spines: instanced cones cream/black over dome top+back (modified hairs)
 const N=260,inst=new THREE.InstancedMesh(new THREE.ConeGeometry(0.032,0.34,6),MM.spine,N);
 const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),UP=V(0,1,0),COL=new THREE.Color();
 for(let i=0;i<N;i++){const th=rnd()*6.283,ph=Math.acos(1-rnd()*0.92); // upper hemisphere biased
  const dx=Math.sin(ph)*Math.cos(th),dy=Math.cos(ph),dz=Math.sin(ph)*Math.sin(th)-0.22;
  const px=dx*0.6,py=0.52+dy*0.5,pz=-0.08+dz*0.68;
  const dir=V(dx*0.8,dy+0.25,dz*0.8-0.35).normalize();
  Q.setFromUnitVectors(UP,dir);
  M4.compose(V(px+dir.x*0.1,py+dir.y*0.1,pz+dir.z*0.1),Q,V(1,0.8+rnd()*0.55,1));
  inst.setMatrixAt(i,M4);inst.setColorAt(i,COL.set(i%3===0?'#241a12':(i%3===1?'#e8dcc0':'#c8b088')))}
 inst.castShadow=true;inst.receiveShadow=true;g.add(inst);
 // head + long tapered snout forward-down
 const headG=new THREE.Group();headG.position.set(0,0.42,0.62);g.add(headG);TARHEADS.push({g:headG,ph:rnd()*6.28});
 const head=sph(0.3,MM.face,0,0.02,-0.05,headG);head.scale.set(0.88,0.82,0.95);
 const snout=cyl(0.055,0.13,0.62,MM.snout,0,-0.1,0.34,headG,14);snout.rotation.x=Math.PI/2-0.32;
 sph(0.06,MM.furD,0,-0.2,0.62,headG);
 for(const sd of[-1,1]){sph(0.045,MM.pupil,sd*0.2,0.1,0.16,headG);
  const hi=sph(0.016,MM.white,sd*0.2-0.015,0.135,0.2,headG);hi.castShadow=false;
  const ear=sph(0.09,MM.furD,sd*0.26,0.16,-0.08,headG);ear.scale.set(0.4,0.8,0.7)}
 // four short legs + strong digging claws
 for(const [lx,lz] of [[-0.42,0.42],[0.42,0.42],[-0.46,-0.5],[0.46,-0.5]]){
  const leg=cyl(0.11,0.13,0.42,MM.furD,lx,0.2,lz,g,10);
  const foot=sph(0.13,MM.furD,lx,0.06,lz+0.08,g);foot.scale.set(0.9,0.45,1.25);
  for(let cI=-1;cI<=1;cI++){const cl=mesh(new THREE.ConeGeometry(0.032,0.2,7),MM.claw,lx+cI*0.075,0.05,lz+0.26,g);
   cl.rotation.x=Math.PI/2+0.35}}
 if(mode==='tongue'){ // long sticky tongue flicking forward-down to ants
  limbTube(g,[[0,0.24,1.18],[0.05,0.15,1.5],[-0.03,0.08,1.82],[0.04,0.06,2.08]],0.032,MM.tongue);
  sph(0.05,MM.tongue,0.04,0.06,2.12,g)}
 if(mode==='pouch'){ // egg tucked at belly front + puggle beside
  const egg=sph(0.21,MM.egg,0,0.3,0.72,g);egg.scale.set(0.85,1.1,0.85);
  const pg=new THREE.Group();pg.position.set(0.95,0,0.85);pg.scale.setScalar(1.35);g.add(pg);
  const pb=sph(0.3,MM.puggle,0,0.26,0,pg);pb.scale.set(0.9,0.78,1.1);
  const ps=cyl(0.03,0.07,0.34,MM.snout,0,0.2,0.36,pg,10);ps.rotation.x=Math.PI/2-0.3;
  for(const sd of[-1,1])sph(0.03,MM.pupil,sd*0.13,0.36,0.2,pg);
  swimmers.push({g:pg,y:0,ph:rnd()*6.28,fish:false})}
 HOPPERS.push({g,x,y:0,ph:rnd()*6.28});
 return g}
function gumTree(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 const tr=cyl(0.22,0.4,5.6,MM.bark,0,2.8,0,g,14);
 for(let i=0;i<5;i++){const a=i/5*6.28,br=cyl(0.06,0.13,2.6,MM.bark,Math.cos(a)*0.95,6.1,Math.sin(a)*0.95,g,9);
  br.rotation.z=Math.cos(a)*0.8;br.rotation.x=-Math.sin(a)*0.8;
  const lf=sph(0.95,MM.leaf,Math.cos(a)*1.8,6.95,Math.sin(a)*1.8,g);lf.scale.y=0.55}
 const top=sph(1.15,MM.leaf,0,7.5,0,g);top.scale.y=0.55;for(let i=0;i<3;i++){const lf=sph(0.8,MM.leaf,(i-1)*1.15,5.15+(i%2)*0.5,(i%2?0.4:-0.4),g);lf.scale.y=0.5}return g}
function termiteMound(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 const m1=mesh(new THREE.ConeGeometry(0.95,2.3,14),MM.mound,0,1.12,0,g);m1.scale.z=0.85;
 const m2=mesh(new THREE.ConeGeometry(0.55,1.5,12),MM.mound2,0.75,0.72,0.25,g);
 const hole=sph(0.3,MM.furD,-0.35,0.55,0.72,g);hole.scale.set(1,1.25,0.5);
 for(let i=0;i<26;i++){const a=sph(0.045,MM.ant,-0.35+(rnd()-0.5)*1.7,0.05,0.95+rnd()*1.5,g);a.scale.set(0.8,0.6,1.5);a.castShadow=false}
 return g}
function bushFloor(parent){
 const ground=box(26,0.4,16,MM.soil,0,-0.22,-3.5,parent);ground.castShadow=false;
 for(let i=0;i<38;i++){const t=sph(0.16+rnd()*0.3,i%2?MM.grass:MM.leaf3,-11+rnd()*22,0.06,-1.5-rnd()*6,parent);t.scale.y=0.5}
 for(let i=0;i<22;i++){const t=sph(0.12+rnd()*0.22,i%2?MM.grass:MM.leaf2,-8+rnd()*16,0.05,2.2+rnd()*1.6,parent);t.scale.y=0.5}
 for(let i=0;i<12;i++){const r=sph(0.2+rnd()*0.42,i%2?MM.rock:MM.rock2,-10+rnd()*20,0.1,-2-rnd()*5.5,parent);r.scale.y=0.62}
 gumTree(parent,-8.6,-7.2,1.1);gumTree(parent,9.0,-7.4,1.25);gumTree(parent,-3.8,-11,1.45);gumTree(parent,5.2,-11.5,1.55);
 gumTree(parent,-11,-10.5,1.0);gumTree(parent,11.2,-10.8,1.05);
 // fallen hollow log (echidna shelter / digging)
 const log=cyl(0.42,0.46,3.6,MM.wood,-5.2,0.44,-4.4,parent,16);log.rotation.z=Math.PI/2;log.rotation.y=0.25;
 const mouth=cyl(0.3,0.3,0.1,MM.furD,-3.55,0.44,-4.85,parent,16);mouth.rotation.z=Math.PI/2;mouth.rotation.y=0.25;
 for(const dx of[-6.6,-5.85]){box(0.72,0.72,0.72,MM.wood2,dx,0.38,-1.9,parent);box(0.76,0.1,0.76,MM.wood,dx,0.78,-1.9,parent)}
 for(const dx of[5.6,6.35]){cyl(0.3,0.3,0.85,dx<6?MM.teal:MM.orange,dx,0.45,-1.9,parent,18);cyl(0.32,0.32,0.09,MM.steel,dx,0.9,-1.9,parent,18)}
 for(let i=0;i<14;i++){const lf=sph(0.09,MM.leaf2,-7+rnd()*14,2.6+rnd()*3,-4.5+rnd()*4,parent);
  lf.scale.set(1.6,0.25,0.8);lf.castShadow=false;snowflakes.push({m:lf,ph:rnd()*6.28,y:lf.position.y,x:lf.position.x})}
 for(let i=0;i<10;i++){const b=sph(0.035+rnd()*0.04,MM.glow,-6+rnd()*12,0.7+rnd()*3.0,-4.2-rnd()*2.6,parent);
  b.castShadow=false;bubbles.push({m:b,y:b.position.y,ph:rnd()*6.28})}}
// SET A x0 hero echidna + egg
const setA=new THREE.Group();scene.add(setA);
{bushFloor(setA);
 echidna(setA,1.55,-3.15,1.6,0.1,'walk');
 echidna(setA,-2.9,-4.8,1.05,-0.15,'walk');
 const egg=sph(0.38,MM.egg,3.35,0.4,-2.6,setA);egg.scale.set(0.85,1.12,0.85);
 const nest=mesh(new THREE.TorusGeometry(0.52,0.14,10,26),MM.grass,3.35,0.1,-2.6,setA);nest.rotation.x=Math.PI/2;
 termiteMound(setA,6.9,-5.6,0.9);
 board('LAYS EGGS?!',-6.9,5.2,-4.2,0.18,0.95,setA,'A MAMMAL, REALLY');
 board('NOT A HEDGEHOG',7.0,5.2,-4.2,-0.18,0.95,setA,'NOT A PORCUPINE');
 board('SHORT-BEAKED ECHIDNA',0,7.9,-10.8,0,1.02,setA,'AUSTRALIA + NEW GUINEA')}
// SET B x+40 electric snout + sticky tongue
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{bushFloor(setB);
 echidna(setB,-0.6,-4.1,1.5,0.35,'tongue');
 echidna(setB,4.6,-5.2,1.0,-0.3,'walk');
 termiteMound(setB,1.9,-6.3,1.15);
 for(let i=0;i<4;i++){const r=mesh(new THREE.TorusGeometry(0.3+i*0.26,0.026,8,40),MM.ring,0.55,0.42,-2.55,setB);r.rotation.x=1.1;r.castShadow=false;if(i===1)glowLayer=r}
 board('ELECTRIC SNOUT!',-6.9,5.3,-4.2,0.18,0.95,setB,'SENSES HIDDEN PREY');
 board('STICKY TONGUE',6.9,5.3,-4.2,-0.18,0.92,setB,'ANTS + TERMITES');
 board('NO TEETH AT ALL',0,7.9,-10.8,0,1.0,setB,'GRINDS ON MOUTH PADS')}
// SET C x+80 pouch puggle + cool body
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{bushFloor(setC);
 echidna(setC,2.2,-3.9,1.45,0.08,'pouch');
 echidna(setC,-3.2,-4.9,1.0,0.2,'walk');
 const sunBall=sph(0.85,MM.glow,-6.5,7.6,-10.5,setC);sunBall.castShadow=false;
 for(let i=0;i<3;i++){const r=mesh(new THREE.TorusGeometry(0.45+i*0.28,0.028,8,40),MM.ring,2.2,1.5,-3.1,setC);r.rotation.x=0.3;r.castShadow=false;if(i===1)glowLayer=r}
 // thermometer prop: cool body
 const th=new THREE.Group();th.position.set(-4.3,0,-3.0);setC.add(th);
 cyl(0.09,0.09,2.5,MM.glass,0,1.45,0,th,12);sph(0.24,MM.red,0,0.28,0,th);
 cyl(0.05,0.05,1.15,MM.red,0,0.95,0,th,10);box(0.62,2.9,0.08,MM.white,0,1.5,-0.14,th);
 board('ONE EGG, ONE POUCH',-6.9,5.3,-4.2,0.18,0.95,setC,'HATCHES: A PUGGLE');
 board('MILK, NO NIPPLES',6.9,5.3,-4.2,-0.18,0.9,setC,'SEEPS THROUGH SKIN');
 board('RUNS COOL: 31C',0,7.9,-10.8,0,1.0,setC,'SHADE IN THE HEAT')}
// SET D x+120 map + species status differs
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{bushFloor(setD);
 echidna(setD,3.0,-4.2,1.35,0.05,'walk');
 echidna(setD,-3.4,-5.0,0.95,-0.1,'tongue');
 const mapTex=canvasTex(640,768,(g,w,h)=>{g.fillStyle='#2e7aa8';g.fillRect(0,0,w,h);
  g.fillStyle='#c89058';g.strokeStyle='#c89058';g.lineCap='round';
  // Australia stylised + New Guinea blob NE
  g.beginPath();g.moveTo(90,330);g.quadraticCurveTo(110,220,240,215);g.quadraticCurveTo(330,165,400,190);g.lineTo(478,88);g.lineTo(512,205);
  g.quadraticCurveTo(540,230,545,360);g.quadraticCurveTo(520,520,420,545);g.quadraticCurveTo(300,585,190,545);
  g.quadraticCurveTo(95,505,90,330);g.fill();
  g.fillStyle='#5e9440';g.beginPath();g.ellipse(500,120,105,48,-0.35,0,7);g.fill();
  g.fillStyle='#ffffff';g.textAlign='center';g.font='52px Anton, sans-serif';g.fillText('AUSTRALIA',w/2,700);
  g.font='36px Anton, sans-serif';g.fillText('NEW GUINEA',500,128)});
 const map=mesh(new THREE.PlaneGeometry(4.4,5.3),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),-3.8,4.0,-8.9,setD);map.castShadow=false;
 box(4.6,5.5,0.12,MM.wood,-3.8,4.0,-9.08,setD);
 for(let i=0;i<6;i++){cyl(0.05,0.07,0.8,MM.bark,4.6+i*0.75,0.4,-2.6,setD,8);
  const lf=sph(0.34,MM.leaf2,4.6+i*0.75,1.05,-2.6,setD);lf.scale.y=0.75}
 board('LEAST CONCERN',-6.9,5.6,-4.2,0.15,0.9,setD,'THIS SPECIES, IUCN');
 board('LONG-BEAKS AT RISK',7.0,5.6,-4.2,-0.15,0.9,setD,'DIFFERENT SPECIES');
 board('PROTECT BUSH LAND',0,8.0,-11.0,0,1.0,setD,'LOGS + SOIL + SHADE')}
// panel telur digenggam Mia
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshStandardMaterial({map:layerTex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.1,1.35,0.06,MM.wood,0,0,-0.05,panel);
 for(const sx of[-0.44,0.44])cyl(0.035,0.035,0.3,MM.wood2,sx,-0.8,-0.02,panel,8)}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.46).addScaledVector(sd,0.34);P.y=0.98;
 panel.scale.setScalar(0.42);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.05);
 arm(c,'Left',P.clone().add(V(0,-0.3,0)),dirW(c,1,-0.4,0.3))}
// kamera digenggam Ben (var magnifier)
const magnifier=new THREE.Group();scene.add(magnifier);
{box(0.78,0.52,0.34,MM.black,0,0.05,0,magnifier);
 const lens=cyl(0.2,0.23,0.34,MM.steel,0,0.05,0.3,magnifier,20);lens.rotation.x=Math.PI/2;
 const glass=cyl(0.16,0.16,0.04,MM.glass,0,0.05,0.48,magnifier,20);glass.rotation.x=Math.PI/2;glass.castShadow=false;
 box(0.3,0.14,0.2,MM.black,0,0.38,0,magnifier);
 cyl(0.055,0.055,0.06,MM.red,0.28,0.34,0.1,magnifier,12);
 box(0.2,0.34,0.26,MM.wood2,0.44,-0.12,0,magnifier);
 cyl(0.09,0.11,0.3,MM.wood2,0,-0.42,0,magnifier,12)}
function holdMagnifier(c){magnifier.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.44).addScaledVector(sd,-0.33);P.y=1.05;
 magnifier.scale.setScalar(0.52);magnifier.position.copy(P);magnifier.rotation.set(-0.15,c.root.rotation.y,-0.1);
 arm(c,'Right',P.clone().add(V(0,-0.28,0)),dirW(c,-1,-0.3,0.4))}
// tongkat ukur pemandu
const stick=new THREE.Group();scene.add(stick);
{cyl(0.035,0.045,2.5,MM.alu,0,0,0,stick,10);sph(0.075,MM.red,0,1.28,0,stick);
 for(let i=0;i<5;i++)box(0.22,0.06,0.06,i===2?MM.red:MM.white,0,0.9-i*0.45,0.05,stick);
 cyl(0.05,0.06,0.3,MM.black,0,-1.28,0,stick,8)}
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
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;stick.visible=false;panel.visible=false;magnifier.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(maya,x1,z1,ry1);place(finn,x2,z2,ry2)}
const CARDS=[["LAYS AN EGG?!", 285, 76, "#ffe36b"], ["LIVE BIRTH, RIGHT?!", 285, 66, "#ffffff"], ["BECAUSE: A MONOTREME", 285, 64, "#7ff2e2"], ["AUSTRALIA + NEW GUINEA", 285, 60, "#ffe36b"], ["A HEDGEHOG?!", 285, 76, "#ffffff"], ["NOT HEDGEHOG OR PORCUPINE", 285, 54, "#7ff2e2"], ["SPINES ARE HAIRS", 285, 70, "#ffe36b"], ["WHY THAT SNOUT?", 285, 70, "#ffffff"], ["SENSES ELECTRICITY!", 285, 66, "#7ff2e2"], ["ELECTRORECEPTORS!", 285, 68, "#ffe36b"], ["FEEL IT THROUGH SOIL?", 285, 62, "#ffffff"], ["FEWER THAN PLATYPUS", 285, 64, "#ff9a7a"], ["SMELL GUIDES IT", 285, 72, "#ffe36b"], ["CLAWS RIP NESTS?", 285, 70, "#ffffff"], ["TEARS LOGS + MOUNDS", 285, 64, "#7ff2e2"], ["LONG STICKY TONGUE", 285, 66, "#ffe36b"], ["BIG TEETH, THEN?", 285, 70, "#ffffff"], ["NO TEETH AT ALL", 285, 72, "#7ff2e2"], ["ONE EGG, ONE POUCH", 285, 66, "#ffe36b"], ["CARRIED LIKE THAT?", 285, 68, "#ffffff"], ["MEET THE PUGGLE!", 285, 72, "#7ff2e2"], ["MILK THROUGH SKIN", 285, 68, "#ffe36b"], ["NO NIPPLES?!", 285, 76, "#ffffff"], ["MILK WITHOUT NIPPLES", 285, 62, "#7ff2e2"], ["RUNS COOL: 31C", 285, 72, "#ffe36b"], ["COOLER, SERIOUSLY?", 285, 68, "#ffffff"], ["TORPOR DROPS LOWER", 285, 66, "#7ff2e2"], ["SHADE MATTERS", 285, 74, "#ffe36b"], ["ALL ECHIDNAS SAFE?", 285, 66, "#ffffff"], ["LEAST CONCERN: THIS ONE", 285, 58, "#ff9a7a"], ["LONG-BEAKS: MORE DANGER", 285, 58, "#ffe36b"], ["SPECIES NAMES MATTER?", 285, 62, "#ffffff"], ["DIFFERENT HOMES, RISKS", 285, 60, "#7ff2e2"], ["PROTECT BUSH LAND", 285, 68, "#ffe36b"], ["ELECTRIC NOSE!", 285, 76, "#ffffff"], ["SUBSCRIBE + SHARE!", 300, 80, "#ffe36b"]]
const OFFS=[0,0,0,0,0,0,0,0,0,40,40,40,40,40,40,40,40,40,80,80,80,80,80,80,80,80,80,120,120,120,120,120,120,120,120,0]
const TYPES=["hero", "whip", "snap", "crane", "ots", "dolly", "hero", "whip", "ots", "crane", "hero", "snap", "dolly", "whip", "hero", "snap", "whip", "snap", "crane", "hero", "ots", "crane", "whip", "hero", "ots", "whip", "hero", "crane", "ots", "hero", "crane", "whip", "dolly", "crane", "hero", "crane"]
for(let li=0;li<36;li++){const off=OFFS[li],type=TYPES[li];
 shot(li,t=>{hideAll();const sp=SPEAKER[li];
  duo(off-0.95,0.45,off+1.1,-0.35,0.1,-0.16);idle(maya,t);idle(finn,t);if(off===120||off===80){place(guide,off-3.4,0.25,0.45);idle(guide,t);face(guide,'calm');holdStick(guide)}else if(li===35){place(guide,off+2.55,0.15,-0.5);idle(guide,t);face(guide,'grin');wave(guide,t+0.4)}
  face(maya,sp==='maya'?'grin':'wide');face(finn,sp==='finn'?'wide':'calm');
  if(li===35){wave(maya,t);face(maya,'grin');face(finn,'grin')}else{pointAt(maya,V(off+0.4,2.2,-4.5));}
  holdPanel(maya);if(li!==35)holdMagnifier(finn);
  if(li===33||li===35){crowd.slice(1).forEach((c,i)=>{place(c,off-3.9+i*1.35,-0.9-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');if(li===35)wave(c,t+i*0.22)})}
  if(type==='hero')camHero(t,li,V(off-0.1,0.95,5.4),V(off-0.12,1.08,4.7),V(off+0.1,1.95,-2),V(off+0.12,2.05,-2.3));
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
const KEYWORDS=new Set(["spiny", "mammal", "lays", "egg", "live", "birth", "because", "echidna", "monotreme", "egg-laying", "short-beaked", "lives", "australia", "new", "guinea", "hedgehog", "beak", "porcupine", "spines", "modified", "hairs", "brown", "fur", "snout", "tiny", "mouth", "senses", "faint", "electricity", "hidden", "insects", "electroreceptors", "tip", "detect", "prey", "damp", "soil", "feel", "ground", "fewer", "sensors", "platypus", "bill", "smell", "guides", "search", "ants", "claws", "rip", "nests", "strong", "tear", "logs", "termite", "mounds", "long", "sticky", "tongue", "flicks", "collecting", "chewing", "teeth", "grinds", "mouth", "pads", "females", "leathery", "temporary", "pouch", "carried", "hatches", "ten", "days", "puggle", "baby", "laps", "milk", "seeping", "skin", "patches", "nipples", "exactly", "monotremes", "body", "cool", "thirty-one", "degrees", "celsius", "cooler", "torpor", "drop", "lower", "sweating", "panting", "shade", "heat", "safe", "species", "least", "concern", "others", "long-beaked", "greater", "danger", "names", "matter", "different", "homes", "risks", "protect", "bushland", "working", "electric", "nose", "believe", "subscribe", "share"]);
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
 if(talking(li,t)){if(sp==='maya'&&maya.root.visible)face(maya,'talk');if(sp==='finn'&&finn.root.visible)face(finn,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 for(const s of swimmers){s.g.position.y=s.y+Math.sin(t*0.8+s.ph)*(s.fish?0.07:0.11);s.g.rotation.z=Math.sin(t*0.6+s.ph)*0.03}
 for(const b of bubbles){b.m.position.y=b.y+((t*0.22+b.ph)%1.6)}
 if(glowLayer)glowLayer.material.emissiveIntensity=0.6+0.3*Math.sin(t*1.8);
 for(const h of TARHEADS){h.g.rotation.y=Math.sin(t*0.55+h.ph)*0.3;h.g.rotation.z=Math.sin(t*0.8+h.ph)*0.06}
 for(const lp of LEAPERS){const k=(Math.sin(t*0.9+lp.ph)+1)/2;lp.g.position.x=lp.x+(k-0.5)*2.2;lp.g.position.y=lp.y+Math.sin(k*Math.PI)*0.6;lp.g.rotation.z=(k-0.5)*-0.4}
 for(const hp of HOPPERS){hp.g.position.x=hp.x+Math.sin(t*0.7+hp.ph)*0.22;hp.g.position.y=Math.abs(Math.sin(t*2.2+hp.ph))*0.035;hp.g.rotation.z=Math.sin(t*2.2+hp.ph)*0.02}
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
