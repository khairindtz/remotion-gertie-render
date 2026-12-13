// Video 210 Welwitschia Two Leaves For Centuries — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const SPEAKER=["nia", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia", "narr", "bram", "nia"];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#a8c4d4');
scene.fog=new THREE.Fog('#d8c8a8',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.78;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
const nia=SR.build({...base,jacket:'#0f7a6e',jacket2:'#0a5a50',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#f2cf2c'],hat:'boonie',hatCol:'#d9a441'});
const bram=SR.build({...base,jacket:'#e86a10',jacket2:'#b84e08',style:'tunic',details:['collar','belt'],beltCol:'#3a2416',pattern:['stripes','#ffffff'],hat:'cap',hatCol:'#1c5a8e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const guide=crowd[0];const ALL=[nia,bram,...crowd];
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7aa8c4');gr.addColorStop(0.55,'#c8d4d8');gr.addColorStop(1,'#e0c090');g.fillStyle=gr;g.fillRect(0,0,w,h)});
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



// ===== Video 210 sets ref ref-photos/: mahkota kayu dua lobus, 2 daun pita hijau-zaitun berusuk ujung kering, kerucut mauve/salmon, kerikil Namib =====
const texLeaf=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#6e7e42';g.fillRect(0,0,w,h);
 for(let i=0;i<46;i++){g.fillStyle=i%2?'#7e8e4e':'#5e6e36';g.globalAlpha=0.8;g.fillRect(i*w/46,0,w/92,h)}
 for(let i=0;i<900;i++){g.fillStyle=['#8a9a58','#556632','#a8a868'][i%3];g.globalAlpha=0.4;g.fillRect(rnd()*w,rnd()*h,3,10+rnd()*26)}
 g.globalAlpha=1},1,2);
const texLeafDry=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a7a4a';g.fillRect(0,0,w,h);
 for(let i=0;i<46;i++){g.fillStyle=i%2?'#9a8a56':'#77683c';g.globalAlpha=0.85;g.fillRect(i*w/46,0,w/92,h)}
 for(let i=0;i<700;i++){g.fillStyle=['#b09a62','#66552e'][i%2];g.globalAlpha=0.45;g.fillRect(rnd()*w,rnd()*h,3,12+rnd()*22)}g.globalAlpha=1},1,2);
const texGravel=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b89a6e';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=['#cbb084','#9a7e56','#e0c89c','#7e6440','#d8bc8c'][i%5];g.globalAlpha=0.9;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,3+rnd()*9,2+rnd()*6,rnd()*3,0,7);g.fill()}g.globalAlpha=1},10,10);
const texSand=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d9b57e';g.fillRect(0,0,w,h);
 for(let i=0;i<1600;i++){g.fillStyle=['#e8c894','#c8a468','#f0d8a8'][i%3];g.globalAlpha=0.55;g.fillRect(rnd()*w,rnd()*h,14+rnd()*30,2)}g.globalAlpha=1},6,6);
const texBark=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#6e5a44';g.fillRect(0,0,w,h);
 for(let i=0;i<500;i++){g.fillStyle=['#59462f','#82705a','#463722','#96826a'][i%4];g.globalAlpha=0.75;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,10+rnd()*34,7+rnd()*20,rnd()*3,0,7);g.fill()}
 g.strokeStyle='#382a1a';g.globalAlpha=0.7;g.lineWidth=3;for(let i=0;i<40;i++){g.beginPath();g.moveTo(rnd()*w,0);g.lineTo(rnd()*w,h);g.stroke()}g.globalAlpha=1},3,2);
const texSoil=canvasTex(512,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#a8845c');gr.addColorStop(0.5,'#7e5e3c');gr.addColorStop(1,'#543e28');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<1200;i++){g.fillStyle=['#c8a878','#66502f','#e0c89c'][i%3];g.globalAlpha=0.6;g.fillRect(rnd()*w,rnd()*h,4,3)}g.globalAlpha=1},4,2);
const MM={gravel:mat('#ffffff',0.98,0,texGravel),sand:mat('#ffffff',0.97,0,texSand),bark:mat('#ffffff',0.98,0,texBark),
 soil:mat('#ffffff',0.98,0,texSoil),leaf:mat('#ffffff',0.82,0,texLeaf),leafDry:mat('#ffffff',0.92,0,texLeafDry),
 leaf2:mat('#7e8e4e',0.85),wood:mat('#7a4c28',0.9),wood2:mat('#96602f',0.9),steel:mat('#4a5258',0.4,0.75),
 black:mat('#17141a',0.6),white:mat('#f6f0e2',0.7),red:mat('#d92323',0.5),orange:mat('#e86a10',0.55),dark:mat('#3a2a1c',0.9),
 coneF:mat('#9a6a72',0.75),coneF2:mat('#b5858c',0.75),coneM:mat('#d98a6a',0.75),coneM2:mat('#c97452',0.75),
 rock:mat('#8a7460',0.98),rock2:mat('#6e5a48',0.98),shrub:mat('#7a7a4a',0.98),shrub2:mat('#5e6638',0.98),
 glass:new THREE.MeshStandardMaterial({color:'#cfeaf2',transparent:true,opacity:0.3,roughness:0.08}),
 fog:new THREE.MeshStandardMaterial({color:'#eef4f6',transparent:true,opacity:0.42,roughness:1}),
 cream:mat('#f0e2c8',0.8),gold:mat('#c9a227',0.35,0.7),water:mat('#3e8ea8',0.25,0.1)};
const leafStrips=[],fogBalls=[],coneTips=[],flies=[];
function cone(parent,x,y,z,s,female){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.035,0.05,0.5,MM.wood2,0,-0.22,0,g,8);
 const body=mesh(new THREE.ConeGeometry(female?0.2:0.15,female?0.78:0.6,14),female?MM.coneF:MM.coneM,0,0.28,0,g);
 for(let i=0;i<6;i++){const r=mesh(new THREE.TorusGeometry((female?0.19:0.14)*(1-i*0.12),0.028,8,18),i%2?(female?MM.coneF2:MM.coneM2):(female?MM.coneF:MM.coneM),0,0.02+i*0.11,0,g);r.rotation.x=Math.PI/2}
 const drop=sph(0.045,MM.water,0,(female?0.7:0.6),0,g);drop.castShadow=false;coneTips.push(drop);
 g.rotation.z=(rnd()-0.5)*0.7;g.rotation.x=(rnd()-0.5)*0.5;return g}
function welwitschia(parent,x,z,s=1,ry=0,female=true){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 const crown=cyl(1.05,1.3,0.62,MM.bark,0,0.3,0,g,22);crown.scale.z=0.82;
 for(const sd of[-1,1]){const lobe=sph(0.72,MM.bark,sd*0.52,0.62,0,g);lobe.scale.set(1,0.42,0.8)}
 const groove=mesh(new THREE.TorusGeometry(0.92,0.07,8,36),MM.dark,0,0.66,0,g);groove.rotation.x=Math.PI/2;groove.scale.z=0.82;
 // DUA daun sejati berlawanan, masing-masing terbelah jadi pita menjalar
 for(const dir of[-1,1])for(let k=0;k<8;k++){const spread=(k/7-0.5)*1.5,strip=new THREE.Group();g.add(strip);
  const len=3.1+rnd()*1.3,wdt=0.34+rnd()*0.16;
  for(let seg=0;seg<6;seg++){const u=seg/5,px=dir*(0.75+u*len)*Math.cos(spread),pz=(0.75+u*len)*Math.sin(spread)*0.9,
   py=0.62-u*0.52+Math.sin(u*5.2+k)*0.09;
   const piece=box(len/5.2,0.045,wdt*(1-u*0.35),u>0.72?MM.leafDry:MM.leaf,px,Math.max(0.07,py),pz,strip);
   piece.rotation.y=-dir*spread+(rnd()-0.5)*0.14;piece.rotation.z=dir*(-0.1+u*0.16)+Math.sin(u*4+k)*0.06}
  leafStrips.push({strip,ph:rnd()*6.28})}
 for(let i=0;i<14;i++){const a=i/14*6.28;cone(g,Math.cos(a)*0.88,0.78,Math.sin(a)*0.7,0.75+rnd()*0.5,female)}
 const shadow=mesh(new THREE.CircleGeometry(3.4,30),new THREE.MeshBasicMaterial({color:'#3a2a16',transparent:true,opacity:0.3,depthWrite:false}),0,0.035,0,g);
 shadow.rotation.x=-Math.PI/2;shadow.scale.set(1.25,0.72,1);shadow.castShadow=false;
 return g}
function shrub(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 for(let i=0;i<11;i++){const b=cyl(0.015,0.035,0.75+rnd()*0.6,i%2?MM.shrub:MM.shrub2,(rnd()-0.5)*0.5,0.4,(rnd()-0.5)*0.4,g,6);
  b.rotation.z=(rnd()-0.5)*0.95;b.rotation.x=(rnd()-0.5)*0.6}
 for(let i=0;i<8;i++){const l=sph(0.09,i%2?MM.shrub2:MM.shrub,(rnd()-0.5)*0.85,0.55+rnd()*0.5,(rnd()-0.5)*0.6,g);l.scale.y=0.6}
 return g}
function desert(parent){box(34,0.5,18,MM.gravel,0,-0.25,-2,parent);
 for(let i=0;i<30;i++){const p=sph(0.1+rnd()*0.34,i%2?MM.rock:MM.rock2,-13+rnd()*26,0.05,-8+rnd()*7,parent);p.scale.y=0.55}
 for(const[dx,dz,ds]of[[-11,-13,7],[0,-15,9],[11,-13,7.5],[-6,-11,5],[7,-11.5,5.5]]){
  const dune=sph(1,MM.sand,dx,-0.4,dz,parent);dune.scale.set(ds,ds*0.3,ds*0.42)}
 for(const[mx,mz,mh]of[[-15,-19,4.5],[14,-20,5.2],[0,-22,3.6]]){
  const m=mesh(new THREE.ConeGeometry(mh*1.5,mh,7),MM.rock2,mx,mh/2-0.3,mz,parent);m.rotation.y=rnd()*3}
 shrub(parent,-7.6,-4.8,1.25);shrub(parent,8.4,-5.4,1.45);shrub(parent,-10.4,-2.6,0.95);shrub(parent,10.8,-2.9,1.05);
 shrub(parent,-4.9,-7.4,1.1);shrub(parent,5.6,-7.8,1.2);shrub(parent,0.4,-8.6,1.35);
 welwitschia(parent,-9.6,-7.6,0.55,0.7,false);welwitschia(parent,10.2,-8.2,0.62,-0.5,true)}
// SET A x0 dataran kerikil + tanaman hero
const setA=new THREE.Group();scene.add(setA);
{desert(setA);welwitschia(setA,0.3,-4.7,1.12,0.1,true);
 board('ONLY TWO LEAVES',-6.9,3.8,-3.8,0.2,0.95,setA,'FOR CENTURIES');board('WELWITSCHIA',7.1,3.8,-3.8,-0.2,0.95,setA,'NAMIB DESERT');
 board('LOOKS LIKE FIFTY!',0,6.1,-10,0,1.05,setA,'SPLIT INTO RIBBONS')}
// SET B x+40 conveyor daun
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{desert(setB);welwitschia(setB,-0.4,-4.9,1.05,-0.15,true);
 const ruler=box(5.6,0.34,0.12,MM.cream,0,1.05,-7.6,setB);
 for(let i=0;i<=14;i++)box(0.05,i%5===0?0.3:0.18,0.05,MM.dark,-2.7+i*0.386,1.05,-7.52,setB);
 board('BASE GROWS',-6.6,3.7,-4.2,0.18,0.9,setB,'NEW TISSUE');board('TIPS FRAY',6.7,3.7,-4.2,-0.18,0.9,setB,'OLDEST TISSUE');
 board('8-15 CM A YEAR',0,6.2,-10.5,0,1.0,setB,'LEAF CONVEYOR')}
// SET C x+80 kabut + penampang akar
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{desert(setC);welwitschia(setC,-3.9,-5.4,0.85,0.3,true);
 box(8.6,2.5,0.8,MM.soil,3.1,-0.55,-6.2,setC);
 for(let i=0;i<9;i++){const pts=[V(1.2+i*0.48,0.65,-5.75),V(0.9+i*0.55,-0.3,-5.7),V(0.6+i*0.62,-1.35,-5.72)];
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),16,0.045,7),MM.wood2,0,0,0,setC)}
 const wet=box(8.6,0.34,0.84,MM.water,3.1,-1.45,-6.2,setC);
 for(let i=0;i<14;i++){const f=sph(0.7+rnd()*0.9,MM.fog,-9+rnd()*18,0.9+rnd()*2.2,-6.5+rnd()*3,setC);
  f.scale.y=0.42;f.castShadow=false;fogBalls.push({f,x:f.position.x,ph:rnd()*6.28})}
 board('FOG MAY HELP',-6.6,4.3,-4.4,0.15,0.9,setC,'NOT THE WHOLE STORY');board('ROOTS + RAIN',6.8,4.3,-4.4,-0.15,0.9,setC,'STORED WATER');
 board('STILL DEBATED',0,6.4,-10.2,0,1.0,setC,'HOW MUCH FOG?')}
// SET D x+120 jantan vs betina + umur
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{desert(setD);welwitschia(setD,-4.3,-5.2,0.82,0.25,false);welwitschia(setD,4.3,-5.2,0.88,-0.25,true);
 for(let i=0;i<8;i++){const fl=sph(0.07,MM.black,-4+rnd()*8,1.7+rnd()*1.1,-4.4+rnd()*1.4,setD);
  const wing=box(0.2,0.02,0.1,MM.white,0,0.07,0,fl);wing.castShadow=false;flies.push({fl,ph:rnd()*6.28,y:fl.position.y})}
 board('MALE PLANT',-6.7,4.2,-4.2,0.15,0.9,setD,'SALMON CONES');board('FEMALE PLANT',6.9,4.2,-4.2,-0.15,0.9,setD,'LARGER CONES');
 board('AGE VARIES',0,6.4,-10.2,0,1.0,setD,'RADIOCARBON PER PLANT')}

// panel daun digenggam Nia (grip mitten tepi panel) digenggam Maya (grip mitten tepi panel)
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.15,0.85),new THREE.MeshStandardMaterial({map:texLeaf,roughness:0.95,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.24,0.94,0.06,MM.wood,0,0,-0.05,panel);
 for(const sx of[-0.52,0.52])cyl(0.035,0.035,0.3,MM.wood2,sx,-0.58,-0.02,panel,8)}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.52).addScaledVector(sd,0.62);P.y=0.92;
 panel.scale.setScalar(0.46);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.05);
 arm(c,'Left',P.clone().add(V(0,-0.08,0)),dirW(c,1,-0.4,0.3))}
// kaca pembesar digenggam Finn
const magnifier=new THREE.Group();scene.add(magnifier);
{const ring=mesh(new THREE.TorusGeometry(0.34,0.045,10,36),MM.gold,0,0.18,0,magnifier);
 const lens=cyl(0.32,0.32,0.03,MM.glass,0,0.18,0,magnifier,28);lens.rotation.x=Math.PI/2;lens.castShadow=false;
 const handle=cyl(0.045,0.055,0.62,MM.wood,0,-0.42,0,magnifier,10)}
function holdMagnifier(c){magnifier.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.5).addScaledVector(sd,-0.34);P.y=1.22;
 magnifier.scale.setScalar(0.72);magnifier.position.copy(P);magnifier.rotation.set(-0.1,c.root.rotation.y,-0.15);
 arm(c,'Right',P.clone().add(V(0,-0.34,0)),dirW(c,-1,-0.3,0.4))}
// tongkat penunjuk peneliti ketiga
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
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;stick.visible=false;panel.visible=false;magnifier.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(nia,x1,z1,ry1);place(bram,x2,z2,ry2)}
const CARDS=[["ONLY TWO LEAVES EVER!", 285, 72, "#ffe36b"], ["LOOKS LIKE FIFTY?!", 285, 72, "#ffffff"], ["SPLIT INTO RIBBONS", 285, 72, "#7ff2e2"], ["WELWITSCHIA M.!", 300, 92, "#ffe36b"], ["STORM WRECKAGE?", 285, 72, "#ffffff"], ["ONYANGA \u00b7 KHAROS", 285, 72, "#7ff2e2"], ["CANNOT DIE", 300, 104, "#ffe36b"], ["ALMOST NO RAIN?!", 285, 72, "#ffffff"], ["GROWS FROM THE BASE", 285, 64, "#7ff2e2"], ["OLDEST AT THE TIPS", 285, 72, "#ffe36b"], ["LEAF CONVEYOR?", 300, 92, "#ffffff"], ["8-15 CM A YEAR", 300, 92, "#7ff2e2"], ["METRES OF RIBBON", 285, 72, "#ffe36b"], ["NO LEAF THREE?", 300, 92, "#ffffff"], ["CROWN RIM WORKS", 300, 92, "#7ff2e2"], ["WOODY CROWN", 300, 104, "#ffe36b"], ["FLAT TRUNK?", 300, 104, "#ffffff"], ["TWO LOBES, ONE CROWN", 285, 64, "#7ff2e2"], ["A GYMNOSPERM", 300, 92, "#ffe36b"], ["NO FLOWERS? CONES!", 285, 72, "#ffffff"], ["MALE + FEMALE APART", 285, 64, "#7ff2e2"], ["NECTAR DROPS", 300, 92, "#ffe36b"], ["FLIES CARRY POLLEN?", 285, 72, "#ffffff"], ["WINGED SEEDS", 300, 92, "#7ff2e2"], ["ATLANTIC FOG", 300, 92, "#ffe36b"], ["DRINKS FOG?!", 300, 104, "#ffffff"], ["FOG MAY HELP", 300, 92, "#7ff2e2"], ["STILL DEBATED", 300, 92, "#ffe36b"], ["ALL 2000 YEARS?", 285, 72, "#ffffff"], ["AGES VARY", 300, 104, "#7ff2e2"], ["531 YEARS DATED", 285, 72, "#ffe36b"], ["FIVE CENTURIES?!", 285, 72, "#ffffff"], ["PERHAPS OVER 1000", 285, 72, "#7ff2e2"], ["NOT EVERY PLANT", 300, 92, "#ffe36b"], ["REFUSES TO QUIT", 300, 92, "#7ff2e2"], ["CANNOT DIE", 300, 104, "#ffe36b"]];
const OFFS=[0, 0, 0, 0, 0, 0, 0, 0, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 120, 120, 120, 120, 120, 120, 80, 80, 80, 80, 120, 120, 120, 120, 120, 120, 0, 0]
const TYPES=["hero", "whip", "snap", "crane", "ots", "dolly", "hero", "whip", "ots", "crane", "hero", "snap", "dolly", "whip", "hero", "snap", "whip", "snap", "crane", "hero", "ots", "crane", "whip", "hero", "ots", "whip", "hero", "crane", "ots", "hero", "crane", "whip", "dolly", "crane", "hero", "crane"]
for(let li=0;li<36;li++){const off=OFFS[li],type=TYPES[li];
 shot(li,t=>{hideAll();const sp=SPEAKER[li];
  duo(off-0.95,0.45,off+1.1,-0.35,0.1,-0.16);idle(nia,t);idle(bram,t);if(off===120||off===80){place(guide,off-3.4,0.25,0.45);idle(guide,t);face(guide,'calm');holdStick(guide)}else if(li===35){place(guide,off+2.55,0.15,-0.5);idle(guide,t);face(guide,'grin');wave(guide,t+0.4)}
  face(nia,sp==='nia'?'grin':'wide');face(bram,sp==='bram'?'wide':'calm');
  if(li===35){wave(nia,t);face(nia,'grin');face(bram,'grin')}else{pointAt(nia,V(off+0.4,2.2,-4.5));}
  holdPanel(nia);if(li!==35)holdMagnifier(bram);
  if(li===33||li===35){crowd.slice(1).forEach((c,i)=>{place(c,off-3.9+i*1.35,-0.9-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');if(li===35)wave(c,t+i*0.22)})}
  if(type==='hero')camHero(t,li,V(off-0.1,0.95,5.4),V(off-0.12,1.08,4.7),V(off+0.1,1.95,-2),V(off+0.12,2.05,-2.3));
  else if(type==='ots')camOTS(t,li,V(off+2.1,1.6,2.9),V(off+1.85,1.55,2.25),V(off-0.5,1.5,-2.2),V(off-0.55,1.55,-2.5));
  else if(type==='snap')camSnap(t,li,V(off+1.0,2.5,5.8),V(off+0.7,2.35,4.4),V(off+0.3,2.7,-3.2),V(off+0.32,2.75,-3.5));
  else if(type==='crane')camCrane(t,li,V(off+0.5,4.2,8.2),V(off+0.1,2.7,6.1),V(off+0.3,1.65,-3.2),V(off+0.4,1.6,-3.6));
  else if(type==='whip')camWhip(t,li,V(off-2.7,1.6,4.1),V(off+2.1,1.6,3.9),V(off-1.1,1.5,-1.4),V(off+0.8,1.5,-1.4));
  else camDollyZoom(t,li,V(off+1.9,1.45,2.9),V(off+2.5,1.6,4.4),V(off,1.4,-1.6),V(off-0.1,1.45,-1.8));
  shadowR=type==='crane'?16:11;
  if(sp==='bram')bangAt=headC(bram).add(V(0.32,0.55,0));
  cardAt=CARDS[li];});}
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(["two", "leaves", "ever", "fifty", "because", "wind", "sand", "split", "ribbons", "welwitschia", "mirabilis", "namibia", "angola's", "namib", "storm", "wreckage", "onyanga", "kharos", "tweeblaarkanniedood", "afrikaans", "cannot", "die", "gravel", "rain", "base", "oldest", "frayed", "tips", "conveyor", "eight", "fifteen", "centimetres", "metres", "three", "crown", "rim", "woody", "metre", "trunk", "lobes", "gymnosperm", "flowering", "cones", "male", "female", "separate", "nectar", "insect", "flies", "pollen", "winged", "seeds", "fog", "atlantic", "drinks", "roots", "stored", "debate", "water", "thousand", "ages", "vary", "radiocarbon", "five", "hundred", "thirty-one", "centuries", "larger", "older", "promise", "refuses", "quit", "subscribe"]);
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
const CHARMAP={nia,bram};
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
 if(talking(li,t)){if(sp==='nia'&&nia.root.visible)face(nia,'talk');if(sp==='bram'&&bram.root.visible)face(bram,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 for(const s of leafStrips)s.strip.rotation.z=Math.sin(t*1.7+s.ph)*0.018;
 for(const b of fogBalls){b.f.position.x=b.x+Math.sin(t*0.32+b.ph)*0.85;b.f.position.y+=Math.sin(t*0.9+b.ph)*0.0006}
 coneTips.forEach((d,i)=>{const k=0.8+0.35*Math.max(0,Math.sin(t*2.6+i));d.scale.set(k,k*1.25,k)});
 for(const f of flies){f.fl.position.y=f.y+Math.sin(t*7+f.ph)*0.14;f.fl.position.x+=Math.sin(t*2.3+f.ph)*0.004}

 const f=focus.clone();const texel=(2*shadowR)/4096;f.x=Math.round(f.x/texel)*texel;f.y=Math.round(f.y/texel)*texel;f.z=Math.round(f.z/texel)*texel; // texel snap: shadow edges must not crawl
 sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camDist;post.bokeh.uniforms.aperture.value=dofAp;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
