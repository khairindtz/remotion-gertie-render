// Video 244 Red Panda — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const scene=new THREE.Scene();scene.background=new THREE.Color('#9fc8d4');
scene.fog=new THREE.Fog('#aec8a4',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.84;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
let seed=244;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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








// ===== Video 244 sets ref ref-photos/: red panda karat, wajah putih tear marks, kaki hitam, ekor cincin =====
const texFur=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#a84a26';g.fillRect(0,0,w,h);
 for(let i=0;i<3600;i++){g.strokeStyle=['#8e3a1c','#c05e30','#d07840','#7a3016'][i%4];g.globalAlpha=0.55;g.lineWidth=2;
  const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*8,y+14+rnd()*22);g.stroke()}g.globalAlpha=1},2,2);
const texFurD=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#7e2c16';g.fillRect(0,0,w,h);
 for(let i=0;i<3600;i++){g.strokeStyle=['#66220f','#943a1e','#a84a26','#571c0c'][i%4];g.globalAlpha=0.55;g.lineWidth=2;
  const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*8,y+14+rnd()*22);g.stroke()}g.globalAlpha=1},2,2);
const texSoil=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5e6e42';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=['#5e6e42','#6e7e4c','#4c5c36','#7a8a56'][i%4];g.globalAlpha=0.5;
  g.fillRect(rnd()*w,rnd()*h,3+rnd()*9,2+rnd()*4)}
 for(let i=0;i<400;i++){g.strokeStyle='#86a05c';g.globalAlpha=0.6;g.lineWidth=2;const x=rnd()*w,y=rnd()*h;
  g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*10,y-8-rnd()*14);g.stroke()}g.globalAlpha=1},6,6);
const texLeaf=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#4c7a3a';g.fillRect(0,0,w,h);
 for(let i=0;i<1000;i++){g.fillStyle=['#5e9448','#3e6a30','#74aa58','#4c843e'][i%4];g.globalAlpha=0.65;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,16+rnd()*32,5+rnd()*10,rnd()*3,0,7);g.fill()}g.globalAlpha=1},4,4);
const texBark=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#6e4a30';g.fillRect(0,0,w,h);
 for(let i=0;i<220;i++){g.fillStyle=['#5a3c26','#82603e','#4c3220','#94704a'][i%4];g.globalAlpha=0.55;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,10+rnd()*24,44+rnd()*90,0,0,7);g.fill()}g.globalAlpha=1},2,3);
const layerTex=canvasTex(512,640,(g,w,h)=>{
 g.fillStyle='#f2ead2';g.fillRect(0,0,w,h);g.strokeStyle='#2a1c10';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 // bamboo stalk gripped by paw
 g.fillStyle='#5e9448';g.fillRect(w*0.72,60,44,360);g.fillStyle='#3e6a30';
 for(let i=0;i<4;i++)g.fillRect(w*0.72,130+i*86,44,12);
 g.fillStyle='#74aa58';for(let i=0;i<6;i++){g.beginPath();g.ellipse(w*0.72+90,90+i*52,62,16,-0.5,0,7);g.fill()}
 // red panda head: rust, white face, ears, tear marks
 g.fillStyle='#a84a26';g.strokeStyle='#2a1c10';g.lineWidth=7;
 for(const sd of[-1,1]){g.beginPath();g.moveTo(w*0.38+sd*96,190);g.lineTo(w*0.38+sd*138,78);g.lineTo(w*0.38+sd*34,132);g.closePath();g.fill();g.stroke();
  g.fillStyle='#f6f0e2';g.beginPath();g.moveTo(w*0.38+sd*88,172);g.lineTo(w*0.38+sd*116,104);g.lineTo(w*0.38+sd*44,138);g.closePath();g.fill();g.fillStyle='#a84a26'}
 g.beginPath();g.ellipse(w*0.38,268,132,118,0,0,7);g.fill();g.stroke();
 g.fillStyle='#f6f0e2';g.beginPath();g.ellipse(w*0.38,300,102,86,0,0,7);g.fill();
 g.strokeStyle='#7e2c16';g.lineWidth=15;g.lineCap='round';
 for(const sd of[-1,1]){g.beginPath();g.moveTo(w*0.38+sd*46,272);g.lineTo(w*0.38+sd*66,352);g.stroke()}
 g.fillStyle='#17100a';for(const sd of[-1,1]){g.beginPath();g.arc(w*0.38+sd*46,258,13,0,7);g.fill()}
 g.beginPath();g.ellipse(w*0.38,322,24,16,0,0,7);g.fill();
 // black paw wrapping bamboo + false thumb bump
 g.fillStyle='#241a16';g.beginPath();g.ellipse(w*0.72+22,330,58,44,0,0,7);g.fill();g.strokeStyle='#2a1c10';g.lineWidth=6;g.stroke();
 g.beginPath();g.ellipse(w*0.72-38,306,26,34,0.5,0,7);g.fill();g.stroke();
 g.textAlign='center';g.font='58px Anton, sans-serif';g.fillStyle='#8a3a1e';g.fillText('FALSE THUMB?!',w/2,h*0.84);
 g.font='44px Anton, sans-serif';g.fillStyle='#1e5a2e';g.fillText('NOT A BEAR',w/2,h*0.93);});
const MM={fur:mat('#ffffff',0.95,0,texFur),furDk:mat('#ffffff',0.95,0,texFurD),cream:mat('#e8d8b8',0.95),
 faceW:mat('#f6f0e2',0.9),blackLeg:mat('#241a16',0.95),tear:mat('#7e2c16',0.9),pupil:mat('#120c08',0.25),
 claw:mat('#d8ccb4',0.5),bamboo:mat('#6aa84e',0.7),bambooD:mat('#4c843e',0.75),shoot:mat('#a8c86a',0.8),
 leaf:mat('#ffffff',0.95,0,texLeaf),leaf2:mat('#5e9448',0.95),leaf3:mat('#3e6a30',0.95),fir:mat('#2e5c3a',0.98),
 grass:mat('#7a9a4c',0.98),soil:mat('#ffffff',0.98,0,texSoil),wood:mat('#6e4a26',0.92),wood2:mat('#8a5e30',0.92),
 bark:mat('#ffffff',0.92,0,texBark),rock:mat('#7a7e72',0.95),rock2:mat('#5e6458',0.95),moss:mat('#5e8a4a',0.98),
 berry:mat('#c83a4a',0.45),pink:mat('#e88ab0',0.8),egg:mat('#f2e6cc',0.55),snow:mat('#f4f8fa',0.85),
 steel:mat('#8a9298',0.35,0.8),alu:mat('#c8ccd0',0.3,0.85),black:mat('#17141a',0.6),white:mat('#f6f0e2',0.7),
 red:mat('#c83a2a',0.6),yellow:mat('#f2cf2c',0.6),orange:mat('#e86a10',0.65),teal:mat('#0e7a6e',0.6),
 glass:new THREE.MeshStandardMaterial({color:'#cfeaf2',transparent:true,opacity:0.3,roughness:0.08}),
 glow:new THREE.MeshStandardMaterial({color:'#ffe36b',emissive:'#c89a1e',emissiveIntensity:0.8,roughness:0.4}),
 ring:new THREE.MeshStandardMaterial({color:'#7ff2e2',emissive:'#1e8a7a',emissiveIntensity:0.9,transparent:true,opacity:0.9,roughness:0.3})};
const swimmers=[],bubbles=[],snowflakes=[],TARHEADS=[],LEAPERS=[],HOPPERS=[];let glowLayer=null;
function limbTube(parent,pts,r,material){const curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const m=mesh(new THREE.TubeGeometry(curve,14,r,7),material,0,0,0,parent);return m}
function bambooCulm(parent,x,z,h=5.2,r=0.075,lean=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.z=lean;parent.add(g);
 cyl(r*0.85,r,h,MM.bamboo,0,h/2,0,g,12);
 for(let y=0.8;y<h;y+=0.85)cyl(r*1.18,r*1.18,0.07,MM.bambooD,0,y,0,g,12);
 for(let i=0;i<5;i++){const a=i/5*6.28+lean*4,lf=sph(0.34,MM.leaf,Math.cos(a)*0.55,h-0.35-(i%3)*0.55,Math.sin(a)*0.55,g);
  lf.scale.set(1.5,0.32,0.7);lf.rotation.y=-a}
 return g}
function redPanda(parent,x,z,s=1,ry=0,mode='walk',dark=false,y=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const furM=dark?MM.furDk:MM.fur;
 const body=sph(0.62,furM,0,0.74,-0.08,g);body.scale.set(0.8,0.74,1.18);
 const belly=sph(0.52,MM.blackLeg,0,0.5,0.02,g);belly.scale.set(0.72,0.55,1.05);
 const rump=sph(0.5,furM,0,0.8,-0.62,g);rump.scale.set(0.82,0.78,0.8);
 // bushy ringed tail: alternating rust/buff spheres
 const blanket=mode==='blanket';
 for(let i=0;i<10;i++){const t=i/9;let px,py,pz;
  if(blanket){const a=-0.4+t*2.5;px=Math.sin(a)*0.78;py=0.42+Math.sin(t*3.14)*0.22;pz=-0.55+Math.cos(a)*0.85}
  else{px=Math.sin(t*1.9)*0.42;py=0.82+Math.sin(t*2.4)*0.55+t*0.35;pz=-0.95-t*1.05}
  const seg=sph(0.30-t*0.07,i%2?MM.cream:furM,px,py,pz,g);seg.scale.set(0.92,0.92,1.15)}
 // head: white face, tear marks, triangular ears white rim
 const headG=new THREE.Group();headG.position.set(0,0.92,0.72);g.add(headG);TARHEADS.push({g:headG,ph:rnd()*6.28});
 const head=sph(0.36,furM,0,0.04,-0.04,headG);head.scale.set(0.95,0.9,0.9);
 const face=sph(0.3,dark?MM.cream:MM.faceW,0,-0.05,0.14,headG);face.scale.set(0.88,0.82,0.72);
 const muzzle=sph(0.16,MM.faceW,0,-0.16,0.34,headG);muzzle.scale.set(0.95,0.7,0.8);
 sph(0.055,MM.pupil,0,-0.1,0.47,headG);
 for(const sd of[-1,1]){
  const earW=mesh(new THREE.ConeGeometry(0.17,0.36,10),MM.faceW,sd*0.27,0.36,-0.06,headG);earW.rotation.z=-sd*0.35;earW.scale.z=0.55;
  const ear=mesh(new THREE.ConeGeometry(0.13,0.3,10),furM,sd*0.27,0.37,0.0,headG);ear.rotation.z=-sd*0.35;ear.scale.z=0.55;
  sph(0.05,MM.pupil,sd*0.15,0.06,0.33,headG);
  const hi=sph(0.017,MM.white,sd*0.15-0.016,0.09,0.375,headG);hi.castShadow=false;
  const tear=sph(0.07,MM.tear,sd*0.19,-0.14,0.3,headG);tear.scale.set(0.55,1.7,0.4);tear.rotation.z=sd*0.25;
  const brow=sph(0.06,MM.faceW,sd*0.16,0.2,0.28,headG);brow.scale.set(1.2,0.45,0.4)}
 // four black legs + paws + curved claws
 for(const [lx,lz] of [[-0.34,0.42],[0.34,0.42],[-0.38,-0.52],[0.38,-0.52]]){
  cyl(0.1,0.12,0.52,MM.blackLeg,lx,0.28,lz,g,10);
  const foot=sph(0.13,MM.blackLeg,lx,0.07,lz+0.07,g);foot.scale.set(0.9,0.5,1.3);
  for(let cI=-1;cI<=1;cI++){const cl=mesh(new THREE.ConeGeometry(0.028,0.16,7),MM.claw,lx+cI*0.07,0.05,lz+0.24,g);
   cl.rotation.x=Math.PI/2+0.4}}
 if(mode==='grip'||mode==='eat'){
  // bamboo culm held diagonal in front paws, false thumb bump opposite fingers
  const culm=cyl(0.055,0.065,1.9,MM.bamboo,0.52,0.95,1.02,g,12);culm.rotation.z=-0.28;culm.rotation.x=0.12;
  for(let i=0;i<3;i++){const nd=cyl(0.072,0.072,0.06,MM.bambooD,0.52+(i-1)*0.24,0.95+(i-1)*0.55,1.02-(i-1)*0.07,g,12);nd.rotation.z=-0.28}
  for(let i=0;i<6;i++){const lf=sph(0.3,MM.leaf,0.85+(i%3)*0.3,1.75-Math.floor(i/3)*0.4,1.05,g);lf.scale.set(1.5,0.3,0.65);lf.rotation.y=i*0.7}
  const paw=sph(0.15,MM.blackLeg,0.44,0.72,1.0,g);paw.scale.set(0.9,1.05,0.9);
  const thumb=sph(0.075,MM.blackLeg,0.3,0.86,1.08,g);thumb.scale.set(0.8,1.3,0.8);thumb.rotation.z=0.5;
  for(let fI=0;fI<3;fI++)sph(0.05,MM.blackLeg,0.56,0.6+fI*0.11,1.1,g);
  const paw2=sph(0.14,MM.blackLeg,0.62,1.18,0.98,g);
  limbTube(g,[[0.34,0.45,0.5],[0.42,0.55,0.8],[0.44,0.7,0.98]],0.09,MM.blackLeg);
  if(mode==='eat'){for(let i=0;i<7;i++){const lf=sph(0.24,MM.leaf2,-0.35+(i%4)*0.22,0.32,1.25+Math.floor(i/4)*0.25,g);lf.scale.set(1.4,0.3,0.7);lf.rotation.y=i}
   sph(0.09,MM.berry,-0.55,0.3,1.35,g);sph(0.09,MM.berry,-0.38,0.28,1.5,g);
   const egg=sph(0.11,MM.egg,0.95,0.14,1.3,g);egg.scale.set(0.85,1.1,0.85)}}
 if(mode==='descend'){g.rotation.x=1.78}
 HOPPERS.push({g,x,y,ph:rnd()*6.28});
 return g}
function firTree(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.16,0.3,2.2,MM.bark,0,1.1,0,g,12);
 for(let i=0;i<4;i++){const c=mesh(new THREE.ConeGeometry(1.5-i*0.3,1.9,14),i%2?MM.fir:MM.leaf3,0,2.4+i*1.05,0,g)}
 return g}
function forestFloor(parent){
 const ground=box(26,0.4,16,MM.soil,0,-0.22,-3.5,parent);ground.castShadow=false;
 for(let i=0;i<38;i++){const t=sph(0.16+rnd()*0.3,i%2?MM.moss:MM.grass,-11+rnd()*22,0.06,-1.5-rnd()*6,parent);t.scale.y=0.5}
 for(let i=0;i<20;i++){const t=sph(0.12+rnd()*0.2,i%2?MM.grass:MM.moss,-8+rnd()*16,0.05,2.2+rnd()*1.6,parent);t.scale.y=0.5}
 for(let i=0;i<12;i++){const r=sph(0.2+rnd()*0.42,i%2?MM.rock:MM.rock2,-10+rnd()*20,0.1,-2-rnd()*5.5,parent);r.scale.y=0.62;
  const m=sph(0.16+rnd()*0.2,MM.moss,r.position.x,0.3,-2-rnd()*5.5,parent);m.scale.y=0.4}
 // bamboo understory clusters sides + back
 for(const bx of[-9.5,-8.2,-6.8,6.9,8.3,9.6,-4.6,4.8])for(let k=0;k<3;k++)
  bambooCulm(parent,bx+(rnd()-0.5)*0.9,-5.6-rnd()*3.2,4.6+rnd()*1.8,0.07,(rnd()-0.5)*0.14);
 for(const bx of[-11,11])for(let k=0;k<3;k++)bambooCulm(parent,bx+(rnd()-0.5)*0.8,-3.4-rnd()*2,5.4,0.08,(rnd()-0.5)*0.12);
 firTree(parent,-3.9,-11.5,1.12);firTree(parent,5.4,-12,1.22);firTree(parent,-10.5,-10.5,0.9);firTree(parent,11,-11,0.95);
 // rhododendron bushes pink blooms
 for(const [bx,bz] of [[-6.2,-3.2],[6.4,-3.4],[-8.8,-6.5],[8.9,-6.8]]){
  const b=sph(0.75,MM.leaf3,bx,0.55,bz,parent);b.scale.y=0.72;
  for(let i=0;i<9;i++)sph(0.11,MM.pink,bx+(rnd()-0.5)*1.2,0.75+rnd()*0.45,bz+0.45+rnd()*0.3,parent)}
 const log=cyl(0.4,0.44,3.6,MM.bark,-5.4,0.42,-4.6,parent,16);log.rotation.z=Math.PI/2;log.rotation.y=0.25;
 for(const dx of[-6.6,-5.85]){box(0.72,0.72,0.72,MM.wood2,dx,0.38,-1.9,parent);box(0.76,0.1,0.76,MM.wood,dx,0.78,-1.9,parent)}
 for(const dx of[5.6,6.35]){cyl(0.3,0.3,0.85,dx<6?MM.teal:MM.orange,dx,0.45,-1.9,parent,18);cyl(0.32,0.32,0.09,MM.steel,dx,0.9,-1.9,parent,18)}
 for(let i=0;i<14;i++){const lf=sph(0.09,MM.leaf2,-7+rnd()*14,2.6+rnd()*3,-4.5+rnd()*4,parent);
  lf.scale.set(1.6,0.25,0.8);lf.castShadow=false;snowflakes.push({m:lf,ph:rnd()*6.28,y:lf.position.y,x:lf.position.x})}
 for(let i=0;i<10;i++){const b=sph(0.035+rnd()*0.04,MM.glow,-6+rnd()*12,0.7+rnd()*3.0,-4.2-rnd()*2.6,parent);
  b.castShadow=false;bubbles.push({m:b,y:b.position.y,ph:rnd()*6.28})}}
// SET A x0 hero grip false thumb
const setA=new THREE.Group();scene.add(setA);
{forestFloor(setA);
 redPanda(setA,-2.4,-3.0,1.55,0.35,'grip');
 redPanda(setA,3.3,-4.9,1.05,-0.25,'walk');
 bambooCulm(setA,4.3,-4.4,5.6,0.09,0.06);bambooCulm(setA,-4.9,-4.2,5.2,0.08,-0.05);
 board('FALSE THUMB?!',-6.9,5.2,-4.2,0.18,0.95,setA,'A WRIST BONE');
 board('NOT A BEAR',7.0,5.2,-4.2,-0.18,0.95,setA,'NOT A RACCOON');
 board('FAMILY AILURIDAE',0,7.9,-10.8,0,1.02,setA,'ONLY LIVING MEMBER')}
// SET B x+40 diet bamboo + opportunistic
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{forestFloor(setB);
 redPanda(setB,0.4,-3.9,1.5,0.3,'eat');
 redPanda(setB,4.8,-5.3,1.0,-0.3,'walk');
 for(let i=0;i<5;i++){const sh=mesh(new THREE.ConeGeometry(0.16,0.85,10),MM.shoot,-2.6+i*0.55,0.42,-2.7,setB)}
 for(let i=0;i<8;i++)sph(0.1,MM.berry,-3.4+rnd()*1.4,0.55+rnd()*0.5,-3.6,setB);
 board('MOSTLY BAMBOO',-6.9,5.3,-4.2,0.18,0.95,setB,'LEAVES + SHOOTS');
 board('NOT BAMBOO ONLY',6.9,5.3,-4.2,-0.18,0.92,setB,'FRUIT + EGGS TOO');
 board('OPPORTUNISTIC OMNIVORE',0,7.9,-10.8,0,1.0,setB,'CARNIVORE GUT')}
// SET C x+80 headfirst + tail blanket + two lineages
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{forestFloor(setC);
 const trunk=cyl(0.42,0.55,7.5,MM.bark,2.7,3.4,-4.9,setC,16);
 for(let i=0;i<6;i++){const br=cyl(0.05,0.1,2.2,MM.bark,2.7+(i%2?1.1:-1.1),5.6+i*0.32,-4.9,setC,8);br.rotation.z=(i%2?-1:1)*1.05;
  const lf=sph(0.85,MM.leaf,2.7+(i%2?2.1:-2.1),6.1+i*0.32,-4.9,setC);lf.scale.y=0.5}
 redPanda(setC,2.7,-4.0,1.45,0,'descend',false,3.2);
 redPanda(setC,-2.6,-4.2,1.25,0.25,'blanket');
 redPanda(setC,-5.2,-5.6,0.95,-0.15,'walk',true);
 const snowP=sph(1.1,MM.snow,-2.6,0.08,-4.0,setC);snowP.scale.set(1.4,0.18,1.1);
 board('HEADFIRST DOWN!',-6.9,5.3,-4.2,0.18,0.95,setC,'FLEXIBLE ANKLES');
 board('TAIL = BLANKET',6.9,5.3,-4.2,-0.18,0.9,setC,'BALANCE + WARMTH');
 board('PALER vs DARKER',0,7.9,-10.8,0,1.0,setC,'HIMALAYAN / CHINESE')}
// SET D x+120 map + endangered
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{forestFloor(setD);
 redPanda(setD,3.0,-4.2,1.4,0.05,'grip');
 redPanda(setD,-3.2,-5.1,0.95,-0.1,'walk',true);
 const mapTex=canvasTex(640,768,(g,w,h)=>{g.fillStyle='#2e7aa8';g.fillRect(0,0,w,h);
  g.fillStyle='#5e9440';g.beginPath();g.ellipse(400,330,215,255,0.15,0,7);g.fill();
  g.fillStyle='#e8eef2';g.strokeStyle='#e8eef2';g.lineCap='round';g.lineWidth=44;
  g.beginPath();g.moveTo(70,430);g.quadraticCurveTo(220,300,390,330);g.quadraticCurveTo(500,350,560,280);g.stroke();
  g.fillStyle='#a84a26';for(let i=0;i<14;i++){g.beginPath();g.arc(120+i*32,415-Math.sin(i/13*3.14)*95,13,0,7);g.fill()}
  g.fillStyle='#ffffff';g.textAlign='center';g.font='54px Anton, sans-serif';g.fillText('HIMALAYA',w/2,660);
  g.font='40px Anton, sans-serif';g.fillText('SW CHINA',430,250)});
 const map=mesh(new THREE.PlaneGeometry(4.4,5.3),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),-3.8,4.0,-8.9,setD);map.castShadow=false;
 box(4.6,5.5,0.12,MM.wood,-3.8,4.0,-9.08,setD);
 for(let i=0;i<5;i++){const st=cyl(0.09,0.12,0.9,MM.bark,4.9+i*0.7,0.45,-2.6,setD,9);st.rotation.z=(i%2?0.16:-0.12)}
 board('ENDANGERED',-6.9,5.6,-4.2,0.15,0.9,setD,'IUCN RED LIST');
 board('FOREST LOSS',7.0,5.6,-4.2,-0.15,0.9,setD,'FRAGMENTATION');
 board('NEVER A PET',0,8.0,-11.0,0,1.0,setD,'WILD FOREST HOME')}
// panel false thumb digenggam Anita
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshStandardMaterial({map:layerTex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.1,1.35,0.06,MM.wood,0,0,-0.05,panel);
 for(const sx of[-0.44,0.44])cyl(0.035,0.035,0.3,MM.wood2,sx,-0.8,-0.02,panel,8)}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.46).addScaledVector(sd,0.34);P.y=0.98;
 panel.scale.setScalar(0.42);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.05);
 arm(c,'Left',P.clone().add(V(0,-0.3,0)),dirW(c,1,-0.4,0.3))}
// kamera digenggam Leo (var magnifier)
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
// tongkat ukur ranger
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
const CARDS=[["FALSE THUMB?!", 285, 76, "#ffe36b"], ["TINY GIANT PANDA?!", 285, 64, "#ffffff"], ["BECAUSE: NOT A BEAR", 285, 64, "#7ff2e2"], ["AILURIDAE: ONLY ONE LEFT", 285, 56, "#ffe36b"], ["GRIPS BAMBOO HOW?", 285, 68, "#ffffff"], ["WRIST BONE THUMB!", 285, 68, "#7ff2e2"], ["RADIAL SESAMOID", 285, 70, "#ffe36b"], ["REAL EXTRA FINGER?", 285, 66, "#ffffff"], ["SESAMOID, NOT FINGER", 285, 62, "#7ff2e2"], ["STRIPS BAMBOO LEAVES", 285, 62, "#ffe36b"], ["BAMBOO ONLY?", 285, 74, "#ffffff"], ["MOSTLY, NOT ONLY", 285, 68, "#ff9a7a"], ["FRUIT, BERRIES, EGGS", 285, 62, "#ffe36b"], ["EATS EGGS TOO?!", 285, 70, "#ffffff"], ["OPPORTUNISTIC OMNIVORE", 285, 56, "#7ff2e2"], ["CARNIVORE GUT", 285, 74, "#ffe36b"], ["EATS LOTS, RESTS?", 285, 68, "#ffffff"], ["LEAVES, SHOOTS, RESTS", 285, 60, "#7ff2e2"], ["DESCENDS HEADFIRST!", 285, 64, "#ffe36b"], ["HEADFIRST?!", 285, 78, "#ffffff"], ["ANKLES ROTATE!", 285, 72, "#7ff2e2"], ["RINGED TAIL BALANCE", 285, 62, "#ffe36b"], ["TAIL BLANKET TOO?", 285, 66, "#ffffff"], ["WRAPS UP IN COLD", 285, 66, "#7ff2e2"], ["PALER vs DARKER", 285, 70, "#ffe36b"], ["TWO SPECIES SETTLED?", 285, 60, "#ffffff"], ["SOME LISTS: SUBSPECIES", 285, 58, "#ff9a7a"], ["IUCN: ENDANGERED", 285, 66, "#ffe36b"], ["ENDANGERED WHY?", 285, 70, "#ffffff"], ["FOREST LOSS + POACHING", 285, 58, "#7ff2e2"], ["BAMBOO UNDERSTORY GONE", 285, 56, "#ffe36b"], ["PET HELPS?", 285, 76, "#ffffff"], ["NEVER A PET HOME", 285, 68, "#7ff2e2"], ["PROTECT BAMBOO FOREST", 285, 58, "#ffe36b"], ["NOT A BEAR!", 285, 78, "#ffffff"], ["SUBSCRIBE + SHARE!", 300, 80, "#ffe36b"]]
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
const KEYWORDS=new Set(["red", "panda", "false", "thumb", "wait", "tiny", "giant", "because", "bear", "family", "ailuridae", "only", "living", "member", "cool", "himalayan", "southwestern", "chinese", "mountain", "forests", "grip", "bamboo", "wrist", "bone", "grew", "enlarged", "radial", "sesamoid", "opposes", "fingers", "gripping", "real", "extra", "finger", "strips", "nutritious", "leaves", "tender", "young", "shoots", "mostly", "fruit", "berries", "acorns", "eggs", "small", "prey", "opportunistic", "menu", "climber", "sometimes", "omnivore", "simple", "carnivore", "gut", "extracts", "little", "energy", "eats", "lots", "rests", "exactly", "long", "flexible", "ankles", "descend", "steep", "tree", "trunks", "headfirst", "seriously", "rotate", "hind", "claws", "bark", "bushy", "ringed", "tail", "balances", "slippery", "branch", "blanket", "cold", "wraps", "furry", "soles", "grip", "snow", "paler", "darker", "bolder", "rings", "two", "species", "officially", "settled", "everywhere", "lists", "subspecies", "iucn", "endangered", "forest", "loss", "fragmentation", "poaching", "mountain", "falls", "understory", "depends", "vanishes", "keeping", "pet", "helps", "needs", "wild", "never", "home", "protect", "connected", "corridors", "survive", "believe", "subscribe", "share", "climber"]);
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
