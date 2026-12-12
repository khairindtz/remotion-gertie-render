// Video 178 Bajau Divers — GAYA BARU claude-3d-animated-shorts: rigged 3D white deadpan heads,
// pear bodies, noodle limbs, mitten hands, lit 3D sets, cinematic darker warm grade,
// Anton word-by-word burned captions, story-first (hero Jaya + Sari vs doubter Bram). TANPA Tommy/Raka.
// Mandat 13 Des: benda realistis dipegang mitten, kaki dua+sepatu menapak+bayangan kontak, kamera persis skill.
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
const SPEAKER=['jaya','bram','jaya','narr','bram','jaya','narr','bram','jaya','narr','bram','jaya','narr','bram','jaya','narr','bram','jaya','narr','bram','jaya','narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#7fb6c9');
scene.fog=new THREE.Fog('#a8c8c0',32,115);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#d8ecf5','#8a7350',2.55);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',3.6);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=1.28;U.uSat.value=1.2;U.uCon.value=1.22;U.uWarm.value=0.07;U.uVig.value=0.42;U.uTeal.value=0.05;
post.bloomPass.threshold=0.92;post.bloomPass.strength=0.3;
const IK='#17141a',EX=82;
const lidEyes=g=>{for(const sd of[-1,1]){g.save();g.beginPath();g.rect(sd*EX-60,-78,120,120);g.clip();g.fillStyle=IK;g.beginPath();g.ellipse(sd*EX+3,-70,27,32,0,0,7);g.fill();g.restore();g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.moveTo(sd*EX-36,-78);g.quadraticCurveTo(sd*EX,-84,sd*EX+38,-76);g.stroke();}};
const ringEyes=g=>{for(const sd of[-1,1]){g.fillStyle='#fff';g.strokeStyle=IK;g.lineWidth=20;g.beginPath();g.ellipse(sd*EX,-6,68,82,0,0,7);g.fill();g.stroke();g.fillStyle=IK;g.beginPath();g.arc(sd*EX,0,20,0,7);g.fill();}};
const brows=(g,tilt=0,y=-100)=>{g.strokeStyle=IK;g.lineWidth=32;g.lineCap='round';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*110,y+tilt*30);g.quadraticCurveTo(sd*180,y-14,sd*250,y-tilt*30);g.stroke();}};
const mFrownS=g=>{g.strokeStyle=IK;g.lineWidth=15;g.beginPath();g.moveTo(-22,100);g.quadraticCurveTo(2,84,26,102);g.stroke();};
const mOpen=(g,w=52,h=62,y=195)=>{g.fillStyle='#5c1212';g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.ellipse(0,y,w*0.75,h*0.55,0,0,7);g.fill();g.stroke();};
const mO=g=>{g.strokeStyle=IK;g.lineWidth=24;g.beginPath();g.ellipse(0,225,26,32,0,0,7);g.stroke();};
const mSmile=g=>{g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-70,190);g.quadraticCurveTo(0,250,70,190);g.stroke();};
const FACES={calm:g=>{lidEyes(g);mFrownS(g)},talk:g=>{lidEyes(g);brows(g,0.05,-92);mOpen(g)},
 wide:g=>{ringEyes(g);brows(g,-0.5,-150);mO(g)},shout:g=>{lidEyes(g);brows(g,0.7,-92);mOpen(g,80,95,180)},
 smug:g=>{lidEyes(g);brows(g,0.2,-86);g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-55,205);g.quadraticCurveTo(10,240,75,180);g.stroke();},
 grin:g=>{lidEyes(g);brows(g,-0.2,-120);mSmile(g)}};
const big=f=>g=>{g.translate(0,-24);g.scale(1.42,1.22);f(g)};
const FT={};for(const k in FACES)FT[k]=SR.faceTex(big(FACES[k]),false,true);
const face=(c,m)=>{c.faceMesh.material.map=FT[m]||FT.calm};
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:1.18,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#7e3418',flatCloth:true,noodle:true,mitten:true};
const jaya=SR.build({...base,jacket:'#0e7a7a',jacket2:'#0a5560',style:'tunic',details:['sash','belt'],beltCol:'#3a2416',pattern:['stripes','#f2cf2c'],hat:'cap',hatCol:'#e07a1e'});
const bram=SR.build({...base,jacket:'#2a5a8e',jacket2:'#1c3a5e',style:'tunic',details:['tie','vestBtn','hanky','belt'],tieCol:'#8e1b22',beltCol:'#3a2416',pattern:['vest','#16304e'],hat:'beret',hatCol:'#16304e'});
const sari=SR.build({...base,jacket:'#c2185b',jacket2:'#8e0f42',style:'tunic',details:['sash','belt'],beltCol:'#3a2416',pattern:['dots','#ffffff'],hat:'cap',hatCol:'#f2cf2c',shoeCol:'#8e1b22'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const ALL=[jaya,bram,sari,...crowd];
ALL.forEach((c,i)=>{c.root.scale.setScalar(0.8);c.phase=i*0.37;c.root.rotation.order='YXZ';face(c,'calm')});
ALL.forEach(c=>{const b=new THREE.Mesh(new THREE.CircleGeometry(0.66,24),new THREE.MeshBasicMaterial({color:'#160f0a',transparent:true,opacity:0.36,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=0.02;b.renderOrder=1;c.root.add(b);c.blob=b});
const Lw=(c,x,y,z)=>{c.root.updateMatrixWorld(true);return c.root.localToWorld(V(x,y,z))};
const dirW=(c,x,y,z)=>V(x,y,z).applyQuaternion(c.root.quaternion).normalize();
const arm=(c,s,target,hint)=>SR.limb(c,s+'Arm',s+'ForeArm',s+'Hand',target,hint||dirW(c,(s==='Left'?1:-1)*0.7,-0.6,-0.3));
function place(c,x,z,ry=0,y=0){c.root.visible=true;c.blob.visible=true;c.root.rotation.set(0,ry,0);c.root.position.set(x,y,z);c.root.updateMatrixWorld(true)}
function idle(c,t){SR.clipAt(c,'idle',t+c.phase*3);const f=dirW(c,0,0,1);SR.rotWorld(c.bone('LeftArm'),f,0.5);SR.rotWorld(c.bone('RightArm'),f,-0.5);SR.rotWorld(c.bone('LeftForeArm'),f,-0.3);SR.rotWorld(c.bone('RightForeArm'),f,0.3)}
function pointAt(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function wave(c,t){const s=Math.sin(t*9);arm(c,'Right',Lw(c,-0.55+0.12*s,2.0,0.12),dirW(c,-1,-0.2,-0.3));arm(c,'Left',Lw(c,0.55-0.12*s,2.0,0.12),dirW(c,1,-0.2,-0.3))}
const headC=c=>c.head.getWorldPosition(new THREE.Vector3());
// materials — ref foto: perahu lepa kayu, rumah panggung atap rumbia, laut turquoise, limpa ungu-merah bean, terumbu karang
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
let seed=178;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const texSea=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1e7a8a';g.fillRect(0,0,w,h);
 for(let i=0;i<340;i++){g.strokeStyle=['rgba(190,240,240,.5)','rgba(10,70,90,.6)','rgba(255,214,150,.4)','rgba(240,255,255,.35)'][i%4];g.lineWidth=2;g.beginPath();const y=rnd()*h;g.moveTo(rnd()*w,y);g.quadraticCurveTo(rnd()*w,y-7,rnd()*w,y);g.stroke()}},8,8);
const texWood=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#7a5230';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=42){g.fillStyle=['#8a5e36','#6e4826','#96683c'][y/42%3];g.fillRect(0,y,w,40);g.fillStyle='rgba(40,24,12,.7)';g.fillRect(0,y+40,w,2)}
 for(let i=0;i<500;i++){g.strokeStyle='rgba(60,38,18,.4)';g.beginPath();const y=rnd()*h;g.moveTo(rnd()*w,y);g.lineTo(rnd()*w,y+(rnd()-0.5)*6);g.stroke()}},3,2);
const texThatch=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#a8843c';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.strokeStyle=['rgba(120,90,40,.7)','rgba(200,170,90,.7)','rgba(80,60,25,.6)'][i%3];g.beginPath();const x=rnd()*w;g.moveTo(x,rnd()*h);g.lineTo(x+(rnd()-0.5)*8,rnd()*h);g.stroke()}},3,2);
const texWeave=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#b8894a';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=24)for(let x=0;x<w;x+=24){g.fillStyle=((x+y)/24)%2?'#c99a58':'#a5763a';g.fillRect(x,y,22,22)}},4,2);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={sea:new THREE.MeshStandardMaterial({color:'#ffffff',roughness:0.22,metalness:0.08,map:texSea}),
 wood:mat('#ffffff',0.92,0,texWood),wood2:mat('#96602f',0.9),dark:mat('#24201e',0.85),white:mat('#e8e2d4',0.75),
 cream:mat('#d8cdb2',0.85),thatch:mat('#ffffff',1,0,texThatch),weave:mat('#ffffff',0.95,0,texWeave),
 red:mat('#a8321e',0.7,0.2),teal:mat('#0e7a7a',0.65),metal:mat('#8a9298',0.4,0.75),lead:mat('#4a4e55',0.55,0.6),
 glass:new THREE.MeshStandardMaterial({color:'#bfe8f2',roughness:0.15,metalness:0.2,transparent:true,opacity:0.75}),
 leaf:mat('#2e7a3c',1),leaf2:mat('#4a9a4a',1),trunk:mat('#5a4028',1),sand:mat('#d8c08a',1),
 spleen:new THREE.MeshStandardMaterial({color:'#7a1e3a',roughness:0.35,metalness:0.05}),
 spleen2:new THREE.MeshStandardMaterial({color:'#96284a',roughness:0.35,metalness:0.05}),
 coralA:mat('#e56a8a',0.9),coralB:mat('#ee8a3a',0.9),coralC:mat('#9a6ad6',0.9),rock:mat('#6a7a72',1),
 wallA:mat('#c9a86a',0.9),wallB:mat('#7ea6a0',0.9),wallC:mat('#c97e5a',0.9),flag:mat('#d93a2b',0.8),rope:mat('#b89a62',1)};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=16)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,18,13),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5a8ab8');gr.addColorStop(0.45,'#a8c8d8');gr.addColorStop(0.78,'#f2c88a');gr.addColorStop(1,'#f7d29a');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 const sunBall=sph(3,new THREE.MeshBasicMaterial({color:'#ffe9b8',fog:false}),-48,26,-95,scene);sunBall.castShadow=false;}
const flags=[],floaters=[],fishes=[],bubbles=[],turtles=[];
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#8e2f1c';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}
function stiltHouse(parent,x,z,ry=0,s=1,wall=M.wallA){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 for(const [px,pz] of [[-0.95,-0.7],[0.95,-0.7],[-0.95,0.7],[0.95,0.7],[0,-0.7],[0,0.7]])cyl(0.07,0.09,1.9,M.trunk,px,0,pz,g,8);
 box(2.5,0.14,1.9,M.wood,0,0.95,0,g);box(2.2,1.3,1.6,wall,0,1.68,0,g);
 const rf=box(2.85,0.12,1.25,M.thatch,0,2.68,0.45,g);rf.rotation.x=0.48;const rf2=box(2.85,0.12,1.25,M.thatch,0,2.68,-0.45,g);rf2.rotation.x=-0.48;
 box(0.52,0.95,0.06,M.dark,0,1.48,0.83,g);
 box(0.48,0.48,0.06,new THREE.MeshStandardMaterial({color:'#ffca6a',emissive:'#ff9a2a',emissiveIntensity:1.4,roughness:0.4}),-0.68,1.85,0.83,g);
 box(0.48,0.48,0.06,M.glass,0.68,1.85,0.83,g);
 box(2.5,0.08,0.55,M.wood,0,1.0,1.18,g);
 for(let i=0;i<6;i++)cyl(0.03,0.03,0.55,M.wood2,-1.1+i*0.44,1.3,1.4,g,7);
 box(2.5,0.06,0.06,M.wood2,0,1.58,1.4,g);return g}
function lepa(parent,x,z,ry=0,s=1,floatY=-0.5){const g=new THREE.Group();g.position.set(x,floatY,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 const sh=new THREE.Shape();sh.moveTo(-2.6,0.55);sh.lineTo(-2.6,1.1);sh.lineTo(1.7,1.1);sh.quadraticCurveTo(2.9,1.0,3.1,0.6);sh.quadraticCurveTo(2.2,0.12,1.1,0.0);sh.lineTo(-1.8,0.0);sh.quadraticCurveTo(-2.5,0.1,-2.6,0.55);
 mesh(new THREE.ExtrudeGeometry(sh,{depth:1.0,bevelEnabled:true,bevelThickness:0.12,bevelSize:0.1,bevelSegments:2}),M.wood,0,0,-0.5,g);
 box(4.6,0.1,1.15,M.wood2,-0.1,1.14,0,g);
 box(1.7,0.85,0.95,M.wallB,-0.9,1.62,0,g); // kabin rumah perahu
 const rf=box(2.0,0.09,0.75,M.thatch,-0.9,2.22,0.3,g);rf.rotation.x=0.45;const rf2=box(2.0,0.09,0.75,M.thatch,-0.9,2.22,-0.3,g);rf2.rotation.x=-0.45;
 cyl(0.04,0.055,2.6,M.wood,1.25,2.4,0,g,9);
 const sail=box(0.05,1.5,1.05,M.cream,1.25,2.55,0.0,g);sail.rotation.z=0.12;
 const fl=box(0.5,0.32,0.03,M.flag,1.55,3.55,0,g);flags.push(fl);
 for(let i=0;i<4;i++)box(0.34,0.08,1.0,M.wood2,-2.1+i*1.05,1.24,0,g);
 cyl(0.2,0.2,0.55,M.red,2.0,1.48,0.28,g,12);box(0.6,0.42,0.48,M.weave,1.9,1.42,-0.28,g);
 floaters.push({g,y0:floatY,ph:rnd()*6});return g}
function palm(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,-0.5,z);g.scale.setScalar(s);parent.add(g);
 const tr=cyl(0.09,0.16,3.2,M.trunk,0,1.6,0,g,9);tr.rotation.z=0.14;
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const lf=box(1.9,0.05,0.34,i%2?M.leaf:M.leaf2,Math.cos(a)*0.95+0.45,3.35,Math.sin(a)*0.95,g);lf.rotation.y=-a;lf.rotation.z=-0.42}
 for(let i=0;i<3;i++)sph(0.14,M.wood2,0.35+i*0.22,3.05,(i-1)*0.2,g);return g}
function dock(parent,x0=0){for(let i=0;i<14;i++)box(0.72,0.14,3.4,M.wood,x0-4.9+i*0.76,-0.07,-0.2,parent);
 for(let i=0;i<8;i++){cyl(0.09,0.11,1.4,M.trunk,x0-4.9+i*1.4,-0.75,-1.75,parent,8);cyl(0.09,0.11,1.4,M.trunk,x0-4.9+i*1.4,-0.75,1.35,parent,8)}
 box(10.4,0.09,0.12,M.wood2,x0,0.62,-1.82,parent);
 for(let i=0;i<9;i++)cyl(0.035,0.035,0.62,M.wood2,x0-4.8+i*1.2,0.31,-1.82,parent,7)}
function crate(parent,x,z,ry=0,s=1,y=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 box(0.78,0.58,0.58,M.wood2,0,0.29,0,g);box(0.84,0.09,0.64,M.wood,0,0.6,0,g);return g}
function barrel(parent,x,z,col='#2a5a8e',y=0){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
 cyl(0.3,0.3,0.85,mat(col,0.6,0.3),0,0.43,0,g,16);
 for(const yy of[0.68,0.2]){const r=mesh(new THREE.TorusGeometry(0.31,0.03,8,20),M.metal,0,yy,0,g);r.rotation.x=Math.PI/2}return g}
function spleenModel(parent,x,y,z,s=1,m=M.spleen){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const body=sph(0.34,m,0,0,0,g);body.scale.set(1.25,0.85,0.55);body.rotation.z=-0.35;
 const hil=sph(0.13,M.dark,0.08,-0.1,0.16,g);hil.scale.set(1.2,0.6,0.4);
 cyl(0.035,0.045,0.4,M.metal,0,-0.42,0,g,9);cyl(0.22,0.26,0.06,M.wood2,0,-0.64,0,g,14);return g}
function coral(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,-0.55,z);g.scale.setScalar(s);parent.add(g);
 sph(0.55,M.rock,0,0.15,0,g).scale.y=0.55;
 for(let i=0;i<7;i++){const a=rnd()*6.28;const br=cyl(0.035,0.07,0.7+rnd()*0.6,[M.coralA,M.coralB,M.coralC][i%3],Math.cos(a)*0.35,0.55,Math.sin(a)*0.35,g,7);
  br.rotation.z=Math.cos(a)*0.5;br.rotation.x=-Math.sin(a)*0.5;sph(0.09,[M.coralA,M.coralB,M.coralC][i%3],Math.cos(a)*0.62,0.95+rnd()*0.3,Math.sin(a)*0.62,g)}
 for(let i=0;i<5;i++){const w=box(0.09,1.1+rnd()*0.7,0.03,M.leaf,(rnd()-0.5)*1.1,0.7,(rnd()-0.5)*1.1,g);w.rotation.z=(rnd()-0.5)*0.4}
 return g}
function fish(parent,x,y,z,s=1,col='#f2a03a'){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const b=sph(0.22,mat(col,0.55,0.25),0,0,0,g);b.scale.set(1.7,0.75,0.32);
 const tail=mesh(new THREE.ConeGeometry(0.17,0.34,4),mat(col,0.6),-0.48,0,0,g);tail.rotation.z=Math.PI/2;tail.scale.z=0.25;
 sph(0.035,M.dark,0.28,0.06,0.07,g);fishes.push({g,x0:x,y0:y,ph:rnd()*6});return g}
// SET A dermaga kampung Bajau
const village=new THREE.Group();scene.add(village);
{const fl=mesh(new THREE.CircleGeometry(42,44),M.sea,0,-0.55,-4,village);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 dock(village,0);
 stiltHouse(village,-5.1,-3.6,0.35,1.05,M.wallA);stiltHouse(village,5.4,-3.8,-0.38,1.0,M.wallB);
 stiltHouse(village,-10,-8,0.55,0.9,M.wallC);stiltHouse(village,10.2,-8.2,-0.55,0.9,M.wallA);
 lepa(village,3.9,-5.2,-0.45,0.95);lepa(village,-4.3,-5.6,0.55,0.8);
 palm(village,-6.2,-2.2,0.95);palm(village,6.6,-2.5,1.05);palm(village,-11,-6,1.1);palm(village,11.4,-6.4,1.0);
 board('50% BIGGER!',-4.9,2.8,-2.8,0.32,0.9,village,'BAJAU SPLEENS');
 board('UP TO 70M',5.1,2.75,-2.9,-0.3,0.9,village,'ONE BREATH');
 crate(village,-3.5,-0.9,0.4);crate(village,4.4,-1.0,-0.3,0.9);barrel(village,-4.3,-1.2,'#a8321e');barrel(village,3.7,-1.35,'#0e7a7a');
 for(let i=0;i<8;i++)cyl(0.05,0.07,1.6,M.trunk,-4.5+i*1.3,0.15,-2.5,village,7);
}
// SET B bawah air terumbu x-40
const reef=new THREE.Group();reef.position.x=-40;scene.add(reef);
{const back=mesh(new THREE.PlaneGeometry(70,34),new THREE.MeshBasicMaterial({color:'#1a6a7d',fog:false}),0,7,-22,reef);back.castShadow=false;
 const fl=mesh(new THREE.CircleGeometry(38,44),M.sand,0,-0.55,-3,reef);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 for(let i=0;i<11;i++)coral(reef,-11+i*2.2+(rnd()-0.5),-6.5-rnd()*3.5,0.9+rnd()*0.8);
 coral(reef,-4.6,-2.6,1.15);coral(reef,4.8,-2.8,1.2);coral(reef,-7.5,-4,1);coral(reef,7.8,-4.2,1);
 for(let i=0;i<14;i++)fish(reef,-9+i*1.35,2.6+((i*37)%10)/6,-7.5-(i%3),0.75,['#f2a03a','#3ab8d8','#f2d23a','#e56a8a'][i%4]);
 for(let i=0;i<6;i++)fish(reef,-5+i*1.8,4.4,-10,0.6,'#7ad8e8');
 const tg=new THREE.Group();tg.position.set(3.6,3.1,-6.2);reef.add(tg);
 const shell=sph(0.75,mat('#3e7a4a',0.8),0,0,0,tg);shell.scale.set(1.25,0.5,0.95);
 sph(0.24,mat('#6aa86a',0.85),1.05,0.02,0,tg);
 for(const [fx,fz] of [[0.55,0.75],[0.55,-0.75],[-0.6,0.7],[-0.6,-0.7]]){const fp=box(0.62,0.07,0.34,mat('#6aa86a',0.85),fx,-0.12,fz,tg);fp.rotation.y=fz>0?0.5:-0.5}
 turtles.push({g:tg,x0:3.6,y0:3.1});
 for(let i=0;i<5;i++){const ray=mesh(new THREE.ConeGeometry(1.1,13,10,1,true),new THREE.MeshBasicMaterial({color:'#cfeee8',transparent:true,opacity:0.13,side:THREE.DoubleSide,depthWrite:false,fog:false}),-7+i*3.6,6.5,-9,reef);ray.rotation.z=0.32;ray.castShadow=false}
 for(let i=0;i<26;i++){const b=sph(0.05+rnd()*0.09,new THREE.MeshBasicMaterial({color:'#e8fbff',transparent:true,opacity:0.55,fog:false}),-8+rnd()*16,rnd()*5,-3-rnd()*6,reef);b.castShadow=false;bubbles.push({b,y0:b.position.y,ph:rnd()*6})}
 board('THE REEF',-6.2,2.6,-4.6,0.35,0.85,reef,'HOME WATERS');
}
// SET C meja sains dermaga x+40
const science=new THREE.Group();science.position.x=40;scene.add(science);
{const fl=mesh(new THREE.CircleGeometry(40,44),M.sea,0,-0.55,-4,science);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 dock(science,0);
 stiltHouse(science,-6.8,-5,0.4,0.95,M.wallB);stiltHouse(science,7.0,-5.2,-0.42,0.95,M.wallC);
 lepa(science,-4.2,-5.4,0.5,0.85);lepa(science,4.6,-5.8,-0.5,0.78);
 palm(science,-6.4,-2.4,1);palm(science,6.8,-2.6,0.95);
 // meja sains: papan + dua model limpa + ultrasound
 box(3.4,0.12,1.1,M.wood,0,0.92,-1.85,science);
 for(const [lx,lz] of [[-1.55,-2.25],[1.55,-2.25],[-1.55,-1.45],[1.55,-1.45]])cyl(0.05,0.06,0.92,M.trunk,lx,0.46,lz,science,8);
 spleenModel(science,-0.95,1.78,-1.85,0.82,M.spleen2);       // kecil (tetangga)
 spleenModel(science,0.15,1.95,-1.85,1.23,M.spleen);          // 50% lebih besar (skala linear ~1.5x volume visual)
 board('50% BIGGER',-3.4,2.9,-3.2,0.35,0.95,science,'MEDIAN SIZE');
 board('PDE10A GENE',3.6,2.85,-3.3,-0.32,0.95,science,'MAY HELP');
 crate(science,3.2,-0.9,-0.3,0.9);barrel(science,-3.4,-1.1,'#2a5a8e');
}
// SET D perahu rumah senja x+80
const home=new THREE.Group();home.position.x=80;scene.add(home);
{const fl=mesh(new THREE.CircleGeometry(40,44),M.sea,0,-0.55,-4,home);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 dock(home,0);
 lepa(home,3.4,-4.6,-0.42,1.18);lepa(home,-4.8,-5.2,0.6,0.9);
 stiltHouse(home,-7.4,-6.6,0.42,0.95,M.wallB);stiltHouse(home,7.8,-6.9,-0.45,0.95,M.wallA);
 palm(home,-6.4,-2.6,1.05);palm(home,6.9,-2.8,1.0);
 board('PEOPLE OF THE SEA',-4.6,2.9,-3.4,0.32,0.9,home,'BAJAU');
 board('INHERITED GEAR',5.2,2.85,-3.5,-0.3,0.9,home,'1000 YEARS');
 crate(home,-3.8,-0.85,0.35);barrel(home,4.4,-1.05,'#0e7a7a');
 for(let i=0;i<6;i++){const lp=sph(0.13,new THREE.MeshStandardMaterial({color:'#ffca6a',emissive:'#ff9a2a',emissiveIntensity:1.8,roughness:0.4}),-4.5+i*1.8,1.15,-1.82,home)}
}
// held props — genggaman benar mitten di sisi prop
const goggles=new THREE.Group();scene.add(goggles);
{for(const sd of[-1,1]){const ring=mesh(new THREE.TorusGeometry(0.115,0.045,10,22),M.wood2,sd*0.14,0,0,goggles);
  const lens=cyl(0.1,0.1,0.03,M.glass,sd*0.14,0,0,goggles,18);lens.rotation.x=Math.PI/2;
  const cup=cyl(0.13,0.15,0.09,M.wood,sd*0.14,0,-0.05,goggles,18);cup.rotation.x=Math.PI/2;}
 box(0.09,0.05,0.05,M.wood2,0,0.02,0,goggles);
 const strap=mesh(new THREE.TorusGeometry(0.3,0.025,8,24,Math.PI),M.dark,0,0,-0.08,goggles);strap.rotation.z=0;strap.rotation.y=Math.PI/2;}
const spear=new THREE.Group();scene.add(spear);
{const shaft=cyl(0.028,0.034,2.5,M.wood2,0,0,0,spear,10);
 const tip=mesh(new THREE.ConeGeometry(0.055,0.42,12),M.metal,0,1.45,0,spear);
 for(const sd of[-1,1]){const barb=mesh(new THREE.ConeGeometry(0.03,0.2,8),M.metal,sd*0.07,1.22,0,spear);barb.rotation.z=sd*0.7}
 const wrap=cyl(0.045,0.045,0.3,M.rope,0,-0.85,0,spear,10);}
const tank=new THREE.Group();scene.add(tank);
{cyl(0.17,0.17,0.78,mat('#d8b83a',0.45,0.55),0,0,0,tank,18);
 sph(0.17,mat('#d8b83a',0.45,0.55),0,0.39,0,tank).scale.y=0.6;sph(0.17,mat('#d8b83a',0.45,0.55),0,-0.39,0,tank).scale.y=0.6;
 cyl(0.05,0.05,0.14,M.metal,0,0.56,0,tank,10);
 const wheel=mesh(new THREE.TorusGeometry(0.09,0.025,8,18),M.red,0.11,0.6,0,tank);wheel.rotation.y=Math.PI/2;
 cyl(0.07,0.07,0.04,M.white,-0.1,0.58,0.08,tank,14).rotation.x=Math.PI/2;
 box(0.36,0.09,0.36,M.dark,0,0.12,0,tank);box(0.36,0.09,0.36,M.dark,0,-0.22,0,tank);}
const spleenHeld=new THREE.Group();scene.add(spleenHeld);
{const body=sph(0.34,M.spleen,0,0,0,spleenHeld);body.scale.set(1.25,0.85,0.55);body.rotation.z=-0.35;
 const hil=sph(0.13,M.dark,0.08,-0.1,0.16,spleenHeld);hil.scale.set(1.2,0.6,0.4);}
const basket=new THREE.Group();scene.add(basket);
{cyl(0.34,0.26,0.42,M.weave,0,0,0,basket,18);
 const rim=mesh(new THREE.TorusGeometry(0.34,0.035,8,24),M.wood2,0,0.21,0,basket);rim.rotation.x=Math.PI/2;
 const hd=mesh(new THREE.TorusGeometry(0.3,0.028,8,22,Math.PI),M.rope,0,0.22,0,basket);
 for(let i=0;i<3;i++){const f=sph(0.16,mat('#b8c8d0',0.4,0.5),(i-1)*0.16,0.26,(i%2)*0.12-0.06,basket);f.scale.set(1.6,0.55,0.3);f.rotation.z=0.25*(i-1)}
 for(let i=0;i<4;i++)sph(0.07,M.cream,(rnd()-0.5)*0.4,0.24,(rnd()-0.5)*0.3,basket).scale.y=0.5;}
const weights=new THREE.Group();scene.add(weights);
{const belt=mesh(new THREE.TorusGeometry(0.34,0.04,8,26,Math.PI*1.25),M.dark,0,0,0,weights);belt.rotation.z=Math.PI*0.87;
 for(let i=0;i<5;i++){const a=Math.PI*(0.95+i*0.27);box(0.13,0.17,0.07,M.lead,Math.cos(a)*0.34,Math.sin(a)*0.34,0,weights)}}
const clipboard=new THREE.Group();scene.add(clipboard);
box(0.36,0.5,0.04,M.wood2,0,0,0,clipboard);box(0.3,0.43,0.02,M.white,0,0,0.032,clipboard);box(0.15,0.06,0.05,M.metal,0,0.27,0.03,clipboard);
for(let i=0;i<4;i++)box(0.23,0.03,0.012,M.dark,0,0.13-i*0.1,0.045,clipboard);
const phone=new THREE.Group();scene.add(phone);
box(0.24,0.46,0.045,M.dark,0,0,0,phone);
box(0.2,0.4,0.012,new THREE.MeshStandardMaterial({color:'#9adcf5',emissive:'#4a9ac5',emissiveIntensity:0.9,roughness:0.3}),0,0,0.03,phone);
const ultrasound=new THREE.Group();scene.add(ultrasound);
{box(0.62,0.5,0.16,mat('#e8e4da',0.6),0,0,0,ultrasound);
 const scrTex=canvasTex(256,192,(g,w,h)=>{g.fillStyle='#0a1420';g.fillRect(0,0,w,h);g.fillStyle='#3a6a8a';g.beginPath();g.moveTo(w/2,8);g.lineTo(w-18,h-10);g.lineTo(18,h-10);g.closePath();g.fill();
  g.fillStyle='#c8d8e8';g.beginPath();g.ellipse(w/2,h*0.58,52,34,-0.4,0,7);g.fill();g.fillStyle='#0a1420';g.font='22px Anton';g.textAlign='center';g.fillText('SPLEEN',w/2,30)});
 box(0.5,0.38,0.02,new THREE.MeshStandardMaterial({map:scrTex,emissive:'#ffffff',emissiveMap:scrTex,emissiveIntensity:0.7,roughness:0.4}),0,0.02,0.09,ultrasound);
 const probe=cyl(0.035,0.05,0.22,M.dark,0.42,-0.1,0.05,ultrasound,10);probe.rotation.z=0.5;
 const cable=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.3,-0.2,0),V(0.55,-0.42,0.05),V(0.42,-0.22,0.05)]),16,0.018,6),M.dark);ultrasound.add(cable);}
const PROPS=[goggles,spear,tank,spleenHeld,basket,weights,clipboard,phone,ultrasound];
function holdProp(c,prop,dx=0,dy=1.18,dz=0.58,rz=0){prop.visible=true;const P=Lw(c,dx,dy,dz);prop.position.copy(P);prop.rotation.set(0,c.root.rotation.y,rz);
 const hw=prop===goggles?0.3:prop===tank?0.2:prop===basket?0.36:prop===spleenHeld?0.42:prop===weights?0.36:prop===ultrasound?0.34:prop===phone?0.13:0.2;
 arm(c,'Left',P.clone().add(dirW(c,1,0,0).multiplyScalar(hw)),dirW(c,0.4,-1,0.4));
 arm(c,'Right',P.clone().add(dirW(c,-1,0,0).multiplyScalar(hw)),dirW(c,-0.4,-1,0.4))}
function holdSpear(c){spear.visible=true;const P=Lw(c,0.42,1.35,0.42);spear.position.copy(P);spear.rotation.set(0.25,c.root.rotation.y,0.38);
 arm(c,'Right',P.clone().add(V(0,-0.25,0)),dirW(c,-0.6,-0.6,0.4));
 arm(c,'Left',P.clone().add(V(0.18,0.35,-0.05)),dirW(c,0.6,-0.4,0.4))}
let focus=V(0,1,0),shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone()}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<21?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
function camMove(t,li,pa,pb,ta,tb,fov=44,roll=0,fovB=null){const u=eio(prog(t,li));look(vl(pa,pb,u),vl(ta,tb,u),fovB===null?fov:fov+(fovB-fov)*u,roll)}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;PROPS.forEach(p=>p.visible=false);
 scene.fog.color.set('#a8c8c0');hemi.color.set('#d8ecf5')}
function under(){scene.fog.color.set('#2a7a8d');hemi.color.set('#bfe8e8')}
function duo(x1,z1,x2,z2,ry1,ry2){place(jaya,x1,z1,ry1);place(bram,x2,z2,ry2)}
function whipCam(t,li,pa,pb,ta,tb,roll=0.05){const u=prog(t,li);const w=u<0.35?0:u<0.63?ease((u-0.35)/0.28):1;
 look(vl(pa,pb,w),vl(ta,tb,w),44,w>0&&w<1?roll:0)}
function swim(c,x,z,ry,t){place(c,x,z,ry,1.55+Math.sin(t*2.1+c.phase)*0.08);c.root.rotation.x=-1.22;c.blob.visible=false;c.root.updateMatrixWorld(true);idle(c,t)}
// 1 hero low push hook: Jaya kacamata kayu, Bram tabung O2, Sari keranjang
shot(0,t=>{hideAll();duo(-0.55,0.35,0.85,-0.95,0.3,-0.5);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 holdProp(jaya,goggles,0,1.32,0.55);holdProp(bram,tank,0,1.05,0.5);
 place(sari,2.15,-0.35,-0.45);idle(sari,t);face(sari,'grin');holdProp(sari,basket,0,1.0,0.52);
 camMove(t,0,V(0.05,1.0,4.7),V(0.05,1.22,3.9),V(0.1,1.5,-1.8),V(0.12,1.55,-2.1),46);shadowR=11;cardAt=['50% BIGGER SPLEEN!',286,84,'#ffe36b']});
// 2 OTS doubter
shot(1,t=>{hideAll();duo(-1.05,-1.0,0.8,-0.2,-0.5,2.4);idle(jaya,t);idle(bram,t);face(bram,'smug');face(jaya,'calm');
 holdProp(bram,tank,0,1.05,0.5);holdSpear(jaya);
 camMove(t,1,V(2.25,1.65,3.0),V(1.75,1.55,2.35),V(0.3,1.45,-1.6),V(0.2,1.45,-1.9),42);shadowR=9;bangAt=headC(bram).add(V(0.3,0.5,0))});
// 3 ECU snap-zoom because
shot(2,t=>{hideAll();place(jaya,-0.7,-0.5,0.55);idle(jaya,t);face(jaya,'grin');holdProp(jaya,spleenHeld,0,1.25,0.6);
 place(bram,0.75,-1.25,-0.7);idle(bram,t);face(bram,'wide');holdProp(bram,clipboard);
 camMove(t,2,V(1.15,2.0,4.1),V(0.85,1.9,3.2),V(-0.35,1.5,-2.2),V(-0.45,1.55,-2.6),42,0,33);shadowR=9;cardAt=['BECAUSE: THE SPLEEN',290,80,'#7fe8d8']});
// 4 crane-down 59 measured
shot(3,t=>{hideAll();duo(38.4,0.85,41.3,0.35,0.3,-0.5);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 pointAt(jaya,V(40,1.9,-1.85));holdProp(bram,ultrasound,0,1.15,0.55);
 place(sari,42.5,-0.3,-0.5);idle(sari,t);face(sari,'calm');holdProp(sari,basket,0,1.0,0.52);
 crowd.slice(0,3).forEach((c,i)=>{place(c,36.6+i*1.15,-0.15-i*0.3,0.35);idle(c,t);face(c,'calm')});
 camMove(t,3,V(40,4.6,8.6),V(40,2.6,6.2),V(40,1.7,-3.4),V(40,1.75,-3.9),50);shadowR=15;cardAt=['59 BAJAU MEASURED',292,84,'#ffe36b']});
// 5 whip made up
shot(4,t=>{hideAll();duo(38.9,0.2,41.1,-0.4,0.55,-0.8);idle(jaya,t);idle(bram,t);face(bram,'shout');face(jaya,'calm');wave(bram,t);
 whipCam(t,4,V(37.4,1.7,3.6),V(42.1,1.65,3.3),V(39,1.58,-1.9),V(40.8,1.58,-2.0));shadowR=10;bangAt=headC(bram).add(V(0.32,0.55,0));cardAt=['MADE UP?!',310,104,'#ffe36b']});
// 6 hero low 1000 years
shot(5,t=>{hideAll();duo(-0.55,0.7,0.85,0.1,0.4,-0.6);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 holdSpear(jaya);holdProp(bram,clipboard);
 place(sari,-2.3,-0.2,0.45);idle(sari,t);face(sari,'grin');holdProp(sari,basket,0,1.0,0.52);
 crowd.slice(0,3).forEach((c,i)=>{place(c,2.6+i*1.25,-1.1-i*0.35,-0.4);idle(c,t);face(c,'grin')});
 camMove(t,5,V(0,1.08,4.75),V(0,1.26,3.95),V(0.05,1.6,-2.4),V(0.08,1.65,-2.7),46);shadowR=12;cardAt=['1000 YEARS AT SEA',294,88,'#7fe8d8']});
// 7 OTS median table
shot(6,t=>{hideAll();duo(38.6,-0.45,41.1,-1.15,0.55,-0.7);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 holdProp(bram,clipboard,0,1.02,0.48);pointAt(jaya,V(40.15,1.95,-1.85));
 camMove(t,6,V(42.2,1.7,3.5),V(41.6,1.6,2.6),V(39.9,1.52,-2.6),V(39.85,1.55,-3.0),43);shadowR=10;cardAt=['MEDIAN: 50% LARGER',290,80,'#ffe36b']});
// 8 hero low spare tank
shot(7,t=>{hideAll();duo(38.8,-0.55,40.75,-1.2,0.5,-0.7);idle(jaya,t);idle(bram,t);face(bram,'shout');face(jaya,'calm');
 holdProp(bram,tank,0,1.15,0.55);
 camMove(t,7,V(39.7,1.08,4.6),V(39.7,1.24,3.85),V(39.75,1.58,-2.2),V(39.75,1.62,-2.5),45);shadowR=10;cardAt=['SPARE TANK?',302,96,'#ffffff']});
// 9 ECU snap squeeze
shot(8,t=>{hideAll();place(jaya,39.4,-0.1,0.6);idle(jaya,t);face(jaya,'grin');holdProp(jaya,spleenHeld,0,1.25,0.6);
 place(bram,40.8,-0.95,-0.8);idle(bram,t);face(bram,'wide');
 camMove(t,8,V(41.35,2.0,3.9),V(41.0,1.9,3.0),V(39.55,1.35,-1.7),V(39.4,1.4,-2.0),40,0,31);shadowR=8;cardAt=['READY TO SQUEEZE',294,86,'#ffe36b']});
// 10 crane underwater contracts: Jaya+Sari berenang fin/kaki terlihat
shot(9,t=>{hideAll();under();swim(jaya,-40.7,-0.4,0.9,t);face(jaya,'grin');holdSpear(jaya);
 swim(sari,-39.2,-1.6,0.75,t+0.4);face(sari,'grin');
 camMove(t,9,V(-40,4.4,8.4),V(-40,2.7,6.0),V(-40,1.7,-3.2),V(-40,1.75,-3.7),50);shadowR=14;cardAt=['SPLEEN CONTRACTS',296,90,'#7fe8d8']});
// 11 whip backup bottle (dermaga sains)
shot(10,t=>{hideAll();duo(38.75,-0.6,41.05,-1.1,0.55,-0.7);idle(jaya,t);idle(bram,t);face(bram,'smug');face(jaya,'calm');wave(bram,t);
 whipCam(t,10,V(37.3,1.75,3.7),V(42.1,1.65,3.3),V(39.3,1.58,-2.1),V(40.2,1.58,-2.2),-0.05);shadowR=10;cardAt=['BACKUP BOTTLE?',296,90,'#ffffff']});
// 12 hero low 10 percent
shot(11,t=>{hideAll();duo(39.3,-0.5,40.85,-1.15,0.5,-0.7);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 holdProp(jaya,spleenHeld,0,1.2,0.58);holdProp(bram,clipboard);
 camMove(t,11,V(40.05,1.1,4.65),V(40.05,1.26,3.9),V(40.1,1.6,-2.3),V(40.1,1.65,-2.6),45);shadowR=10;cardAt=['+10% MORE CELLS?',296,88,'#7fe8d8']});
// 13 crane non-divers
shot(12,t=>{hideAll();duo(38.6,0.6,41.0,0.05,0.45,-0.65);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 pointAt(jaya,V(40.15,1.95,-1.85));holdProp(bram,clipboard);
 place(sari,42.4,-0.4,-0.5);idle(sari,t);face(sari,'grin');holdProp(sari,basket,0,1.0,0.52);
 crowd.slice(0,3).forEach((c,i)=>{place(c,36.6+i*1.2,-0.4-i*0.35,0.35);idle(c,t);face(c,'wide')});
 camMove(t,12,V(40,4.4,8.5),V(40,2.55,6.0),V(40,1.65,-3.5),V(40,1.7,-4.0),50);shadowR=15;cardAt=['EVEN NON-DIVERS!',296,90,'#ffe36b']});
// 14 OTS training
shot(13,t=>{hideAll();duo(39.2,-0.7,40.8,-0.35,-0.55,2.55);idle(jaya,t);idle(bram,t);face(bram,'smug');face(jaya,'calm');wave(bram,t);
 camMove(t,13,V(42.05,1.6,2.75),V(41.65,1.55,2.05),V(39.9,1.52,-1.9),V(39.8,1.52,-2.1),41);shadowR=9;bangAt=headC(bram).add(V(0.32,0.55,0))});
// 15 ECU snap PDE10A
shot(14,t=>{hideAll();place(jaya,39.4,-0.15,0.6);idle(jaya,t);face(jaya,'grin');pointAt(jaya,V(43.6,2.85,-3.3));
 place(bram,40.8,-1.0,-0.8);idle(bram,t);face(bram,'wide');holdProp(bram,ultrasound,0,1.1,0.52);
 camMove(t,14,V(41.4,1.95,3.85),V(41.05,1.86,2.95),V(39.55,1.32,-1.7),V(39.4,1.38,-2.0),40,0,31);shadowR=8;cardAt=['GENE: PDE10A',300,96,'#ffe36b']});
// 16 dolly-zoom dutch thyroid
shot(15,t=>{hideAll();duo(38.75,0.5,41.05,0.0,0.35,-0.55);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 holdProp(jaya,spleenHeld,0,1.2,0.58);pointAt(bram,V(43.6,2.85,-3.3),'Left');
 camMove(t,15,V(40,2.9,7.9),V(40,3.9,9.4),V(40.1,1.7,-3.4),V(40.1,1.65,-3.9),50,0.045,36);shadowR=15;cardAt=['THYROID HORMONE?',292,84,'#7fe8d8']});
// 17 whip phone 13 minutes
shot(16,t=>{hideAll();duo(79.15,-0.45,80.75,-1.05,0.5,-0.7);idle(jaya,t);idle(bram,t);face(bram,'smug');face(jaya,'calm');
 holdProp(bram,phone,0,1.0,0.46);
 whipCam(t,16,V(78.0,1.75,3.8),V(81.9,1.65,3.4),V(79.4,1.55,-2.0),V(80.3,1.55,-2.1));shadowR=10;cardAt=['13 MINUTES?!',302,98,'#ffe36b']});
// 18 hero low recalled
shot(17,t=>{hideAll();duo(79.35,-0.45,80.9,-1.1,0.5,-0.65);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 holdProp(jaya,goggles,0,1.3,0.55);holdProp(bram,phone,0,1.0,0.46);
 place(sari,78.0,-0.6,0.5);idle(sari,t);face(sari,'calm');holdProp(sari,basket,0,1.0,0.52);
 camMove(t,17,V(80.1,1.08,4.65),V(80.1,1.24,3.9),V(80.15,1.6,-2.3),V(80.15,1.65,-2.6),45);shadowR=11;cardAt=['ONE DIVER RECALLED',292,84,'#ffffff']});
// 19 crane memory not record
shot(18,t=>{hideAll();duo(78.7,0.65,80.95,0.1,0.45,-0.65);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'wide');
 holdSpear(jaya);holdProp(bram,clipboard);
 camMove(t,18,V(80,4.5,8.6),V(80,2.6,6.1),V(80,1.7,-3.6),V(80,1.75,-4.1),50);shadowR=15;cardAt=['A MEMORY, NOT A RECORD',288,76,'#7fe8d8']});
// 20 OTS goggles+weights
shot(19,t=>{hideAll();duo(79.15,-0.4,80.85,-0.95,0.5,-0.7);idle(jaya,t);idle(bram,t);face(bram,'grin');face(jaya,'calm');
 holdProp(jaya,goggles,0,1.3,0.55);holdProp(bram,weights,0,1.05,0.52);
 camMove(t,19,V(78.0,1.7,3.6),V(78.35,1.62,2.9),V(80.1,1.58,-2.2),V(80.0,1.58,-2.4),44);shadowR=10;cardAt=['GOGGLES + WEIGHTS',294,86,'#ffffff']});
// 21 hero close inherited
shot(20,t=>{hideAll();duo(-0.5,-0.35,0.85,-1.25,0.3,-0.55);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'grin');
 holdProp(jaya,goggles,0,1.32,0.55);holdProp(bram,tank,0,1.0,0.5);
 place(sari,2.1,-0.5,-0.45);idle(sari,t);face(sari,'grin');holdProp(sari,basket,0,1.0,0.52);
 camMove(t,20,V(0.2,1.05,3.5),V(0.05,1.2,2.85),V(0.05,1.68,-1.9),V(0.08,1.74,-2.15),45);shadowR=11;cardAt=['INHERITED GEAR',298,94,'#ffe36b']});
// 22 pull-back payoff keluarga
shot(21,t=>{hideAll();duo(-0.85,0.5,0.95,0.0,0.2,-0.4);idle(jaya,t);idle(bram,t);face(jaya,'grin');face(bram,'grin');wave(jaya,t);wave(bram,t);
 place(sari,2.2,-0.35,-0.3);idle(sari,t);face(sari,'grin');wave(sari,t+0.3);
 crowd.forEach((c,i)=>{place(c,-3.9+i*1.25,-0.55-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');wave(c,t+i*0.22)});
 camMove(t,21,V(0,2.3,6.9),V(0,3.7,9.2),V(0,1.85,-3.2),V(0,1.78,-4.0),50,0,37);shadowR=15;cardAt=['50% BIGGER SPLEEN!',286,84,'#ffe36b']});
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['seventy','meters','oxygen','tank','because','bajau','spleens','fifty','percent','bigger','scientists','fifty-nine','thousand','years','sea','median','larger','saluan','spare','stores','oxygen-rich','blood','cells','squeeze','contracts','releasing','backup','bottle','ten','never','dive','enlarged','training','gene','p-d-e-ten-a','thyroid','hormone','thirteen-minute','recalled','thirteen','minutes','memory','record','wooden','goggles','weights','inherited','subscribe']);
function caption(t){let w=null,i=-1;for(let k=0;k<ALLW.length;k++)if(t>=ALLW[k].t-0.02){w=ALLW[k];i=k}
 if(!w)return;const nx=ALLW[i+1],end=nx?Math.min(nx.t-0.02,w.e+0.35):w.e+0.35;if(t>end)return;
 const txt=w.w.replace(/["“”]/g,'');const S=WW/1080,p=backOut((t-w.t+0.02)/0.12);
 og.save();og.translate(WW/2,HH*0.72);og.scale(S*(0.82+0.18*p),S*(0.82+0.18*p));
 og.font='104px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';
 const k=Math.min(1,840/og.measureText(txt).width);og.scale(k,k);og.lineWidth=22;og.strokeStyle='#000';og.strokeText(txt,0,0);
 og.fillStyle=KEYWORDS.has(txt.toLowerCase().replace(/[^a-z-]/g,''))?'#ffe14d':'#ffffff';og.fillText(txt,0,0);og.restore()}
function cardDraw(t){if(!cardAt)return;const[text,y,sz,colr]=cardAt;const S=WW/1080;og.save();og.translate(WW/2,y*S);og.scale(S,S);og.rotate(-0.03);
 og.font=`${sz}px Anton, sans-serif`;og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';og.lineWidth=sz*0.2;og.strokeStyle='#000';og.strokeText(text,0,0);og.fillStyle=colr;og.fillText(text,0,0);og.restore()}
function bangDraw(t){if(!bangAt)return;const p=bangAt.clone().project(camera);if(p.z>1)return;const x=(p.x+1)/2*WW,y=(1-p.y)/2*HH,S=WW/1080,s=1+0.08*Math.sin(t*30);
 og.save();og.translate(x,y);og.scale(S*s,S*s);og.font='120px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineWidth=18;og.strokeStyle='#000';og.strokeText('!',0,0);og.fillStyle='#ffe14d';og.fillText('!',0,0);og.restore()}
function render(t){
 let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);
 const li=lineAt(t),sp=SPEAKER[li];
 if(talking(li,t)){if(sp==='jaya'&&jaya.root.visible)face(jaya,'talk');if(sp==='bram'&&bram.root.visible)face(bram,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 flags.forEach((f,k)=>{f.rotation.y=Math.sin(t*5.2+k*1.3)*0.32});
 floaters.forEach(o=>{o.g.position.y=o.y0+Math.sin(t*1.6+o.ph)*0.055;o.g.rotation.z=Math.sin(t*1.3+o.ph)*0.012});
 fishes.forEach(o=>{o.g.position.x=o.x0+Math.sin(t*0.55+o.ph)*0.85;o.g.position.y=o.y0+Math.sin(t*1.8+o.ph)*0.12;o.g.rotation.y=Math.cos(t*0.55+o.ph)>0?0:Math.PI});
 turtles.forEach(o=>{o.g.position.x=o.x0+Math.sin(t*0.3)*1.1;o.g.position.y=o.y0+Math.sin(t*0.9)*0.15;o.g.rotation.y=Math.cos(t*0.3)>0?0:Math.PI});
 bubbles.forEach(o=>{o.b.position.y=-0.3+((o.y0+t*0.55+o.ph)%5.4)});
 const f=focus.clone();sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=false;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
