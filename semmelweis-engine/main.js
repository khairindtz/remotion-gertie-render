// Video 192 Semmelweis — GAYA BARU+MANDAT+Harness2: rigged 3D expressive white heads,
// pear bodies, noodle limbs, mitten hands, two legs+leather shoes planted on ward floor,
// realistic held props (enamel basin+jag rim biru per ref, towel, clipboard, lime bottle,
// tray), Vienna 1847 ward two clinic doors + mortality boards, camera crane/hero/OTS/
// ECU-snap/whip/dolly-Dutch always moving. No music, no graphic autopsy, victims honoured.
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
const SPEAKER=['semm', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr', 'prof', 'semm', 'narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#4a3a30');
scene.fog=new THREE.Fog('#6a5540',30,110);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#d8e6f2','#7a6248',2.0);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',3.6);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.99;U.uSat.value=1.2;U.uCon.value=1.22;U.uWarm.value=0.07;U.uVig.value=0.42;U.uTeal.value=0.04;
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
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:1.18,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#1c1c22',flatCloth:true,noodle:true,mitten:true};
const semm=SR.build({...base,jacket:'#26222e',jacket2:'#17141f',style:'tunic',details:['vest','tie','belt'],beltCol:'#241a12',pattern:['vest','#7a1f2b'],hat:'beret',hatCol:'#8e1b22'});
const prof=SR.build({...base,jacket:'#5c2e2e',jacket2:'#402020',style:'tunic',details:['collar','buttons','belt'],beltCol:'#241a12',pattern:['pinstripe','#d8cdb2'],hat:'pith',hatCol:'#e8dcc0'});
const anna=SR.build({...base,jacket:'#0e7a7a',jacket2:'#0a5a5a',style:'tunic',details:['sash','belt'],beltCol:'#3a2416',pattern:['hstripes','#f6ead2'],hat:'boonie',hatCol:'#f6ead2'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':'boonie',hatCol:['#2a65a8','#8e1b22','#2e7a4a'][i%3]}));
const ALL=[semm,prof,anna,...crowd];
ALL.forEach((c,i)=>{c.root.scale.setScalar(0.8);c.phase=i*0.37;c.root.rotation.order='YXZ';face(c,'calm')});
ALL.forEach(c=>{const b=new THREE.Mesh(new THREE.CircleGeometry(0.66,24),new THREE.MeshBasicMaterial({color:'#160f0a',transparent:true,opacity:0.30,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=0.03;b.renderOrder=3;c.root.add(b);c.blob=b});
const Lw=(c,x,y,z)=>{c.root.updateMatrixWorld(true);return c.root.localToWorld(V(x,y,z))};
const dirW=(c,x,y,z)=>V(x,y,z).applyQuaternion(c.root.quaternion).normalize();
const arm=(c,s,target,hint)=>SR.limb(c,s+'Arm',s+'ForeArm',s+'Hand',target,hint||dirW(c,(s==='Left'?1:-1)*0.7,-0.6,-0.3));
function place(c,x,z,ry=0,y=0){c.root.visible=true;c.blob.visible=true;c.root.rotation.set(0,ry,0);c.root.position.set(x,y,z);c.root.updateMatrixWorld(true)}
function idle(c,t){SR.clipAt(c,'idle',t+c.phase*3);const f=dirW(c,0,0,1);SR.rotWorld(c.bone('LeftArm'),f,0.5);SR.rotWorld(c.bone('RightArm'),f,-0.5);SR.rotWorld(c.bone('LeftForeArm'),f,-0.3);SR.rotWorld(c.bone('RightForeArm'),f,0.3)}
function pointAt(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function wave(c,t){const s=Math.sin(t*9);arm(c,'Right',Lw(c,-0.55+0.12*s,2.0,0.12),dirW(c,-1,-0.2,-0.3));arm(c,'Left',Lw(c,0.55-0.12*s,2.0,0.12),dirW(c,1,-0.2,-0.3))}
const headC=c=>c.head.getWorldPosition(new THREE.Vector3());
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
let seed=192;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
// ward floor: warm wood planks with grain + gaps (1847 hospital)
const texFloor=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#7a5636';g.fillRect(0,0,w,h);
 for(let r=0;r<8;r++){g.fillStyle=['#86603c','#75502f','#8e6842','#6e4a2c'][r%4];g.fillRect(0,r*64,w,62);
  g.strokeStyle='rgba(52,34,18,.8)';g.lineWidth=3;g.beginPath();g.moveTo(0,r*64);g.lineTo(w,r*64);g.stroke();
  for(let i=0;i<26;i++){g.strokeStyle=`rgba(60,40,20,${0.12+rnd()*0.2})`;g.lineWidth=2;g.beginPath();const y=r*64+8+rnd()*48;g.moveTo(0,y);g.bezierCurveTo(w*0.3,y+rnd()*6-3,w*0.7,y+rnd()*6-3,w,y);g.stroke()}}
 for(let i=0;i<500;i++){g.fillStyle='rgba(240,220,180,.25)';g.fillRect(rnd()*w,rnd()*h,3,2)}},6,6);
// plaster wall cream with subtle stains + wainscot line
const texWall=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d9c8a8';g.fillRect(0,0,w,h);
 for(let i=0;i<90;i++){g.fillStyle=['rgba(190,165,125,.35)','rgba(235,220,190,.4)','rgba(160,135,100,.25)'][i%3];g.beginPath();g.ellipse(rnd()*w,rnd()*h*0.72,20+rnd()*70,14+rnd()*40,rnd()*3,0,7);g.fill()}
 g.fillStyle='#5c4630';g.fillRect(0,h*0.74,w,10);g.fillStyle='#6e563c';g.fillRect(0,h*0.74+10,w,h*0.26);
 for(let x=0;x<w;x+=64){g.strokeStyle='rgba(40,26,14,.7)';g.lineWidth=4;g.strokeRect(x+8,h*0.78,48,h*0.18)}},3,1);
const texBlanket=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#8e3a34';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=32){g.fillStyle=y%64?'#a84840':'#7c2e2a';g.fillRect(0,y,w,16)}
 for(let i=0;i<700;i++){g.fillStyle='rgba(255,230,200,.18)';g.fillRect(rnd()*w,rnd()*h,3,2)}},2,2);
const texTowel=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#f2ead8';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=10){g.fillStyle='rgba(180,165,140,.35)';g.fillRect(0,y,w,3)}
 g.fillStyle='#2a4a8e';g.fillRect(0,h-34,w,10);g.fillRect(0,24,w,10)},1,1);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={floor:mat('#ffffff',0.9,0,texFloor),wall:mat('#ffffff',0.95,0,texWall),blanket:mat('#ffffff',0.95,0,texBlanket),
 towel:mat('#ffffff',0.95,0,texTowel),dark:mat('#24201e',0.85),white:mat('#f4efe2',0.55),cream:mat('#e8dcc0',0.85),
 enamel:mat('#f6f2e8',0.32,0.08),enamelBlue:mat('#24457e',0.4,0.1),red:mat('#a8321e',0.6,0.2),teal:mat('#0e7a7a',0.65),
 metal:mat('#8a9298',0.38,0.8),steel:mat('#5c646c',0.45,0.75),iron:mat('#3a3f46',0.5,0.7),
 glass:new THREE.MeshStandardMaterial({color:'#bfe0ea',roughness:0.12,metalness:0.2,transparent:true,opacity:0.45}),
 wood:mat('#7a5230',0.92),wood2:mat('#96602f',0.9),woodDark:mat('#4e3520',0.9),terra:mat('#b85c38',0.9),
 lime:new THREE.MeshStandardMaterial({color:'#eef2e2',emissive:'#b8c898',emissiveIntensity:0.35,roughness:0.35}),
 water:new THREE.MeshStandardMaterial({color:'#cfe4da',emissive:'#7aa898',emissiveIntensity:0.45,roughness:0.15,transparent:true,opacity:0.92}),
 lamp:new THREE.MeshStandardMaterial({color:'#ffca6a',emissive:'#ff9a2a',emissiveIntensity:1.9,roughness:0.4}),
 windowGlow:new THREE.MeshStandardMaterial({color:'#ffd9a0',emissive:'#ffbe78',emissiveIntensity:1.15,roughness:0.6})};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=16)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,18,13),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#26507c');gr.addColorStop(0.45,'#5a84a4');gr.addColorStop(0.78,'#e8a86a');gr.addColorStop(1,'#f7d29a');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 const sunBall=sph(3,new THREE.MeshBasicMaterial({color:'#ffe9b8',fog:false}),-48,26,-95,scene);sunBall.castShadow=false;}
function backdrop(parent){for(let i=0;i<9;i++){const cx=-26+i*6.5+(rnd()-0.5)*3,cy=11+rnd()*4.5,cz=-38-rnd()*16;
  for(let k=0;k<4;k++){const s=sph(1.3+rnd()*1.2,new THREE.MeshBasicMaterial({color:'#efe8d8',fog:false}),cx+k*1.5-2.2,cy+(rnd()-0.5)*0.6,cz,parent);s.scale.y=0.36;s.castShadow=false}}
 for(let i=0;i<7;i++){const m=mesh(new THREE.ConeGeometry(7+rnd()*5,3.2+rnd()*2.2,5),i%2?M.mount:M.mount2,-30+i*10,1.2,-30-rnd()*6,parent);m.castShadow=false}}
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#8e1b14';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}
function cylBetween(a,b,r,material,parent){const d=b.clone().sub(a),len=d.length();
 const m=mesh(new THREE.CylinderGeometry(r*0.78,r,len,9),material,0,0,0,parent);
 m.position.copy(a.clone().add(b).multiplyScalar(0.5));
 m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return m}
const fogBanks=[],droplets=[];
function dustMotes(parent,cx,cz){for(let i=0;i<20;i++){const d=sph(0.028,M.water,cx+(rnd()-0.5)*3.6,2.4+rnd()*1.6,cz+(rnd()-0.5)*2.0,parent);
 d.castShadow=false;droplets.push({m:d,y0:d.position.y,ph:rnd()})}}
function basinStand(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 for(const [px,pz] of [[-0.42,-0.3],[0.42,-0.3],[-0.42,0.3],[0.42,0.3]]){const leg=cyl(0.035,0.045,1.05,M.iron,px,0.52,pz,g,8);leg.rotation.z=px>0?-0.08:0.08}
 const ring=mesh(new THREE.TorusGeometry(0.52,0.035,8,26),M.iron,0,1.06,0,g);ring.rotation.x=Math.PI/2;
 cyl(0.56,0.34,0.30,M.enamel,0,1.16,0,g,26);
 const rim=mesh(new THREE.TorusGeometry(0.56,0.035,8,30),M.enamelBlue,0,1.31,0,g);rim.rotation.x=Math.PI/2;
 cyl(0.50,0.50,0.035,M.water,0,1.28,0,g,26);
 for(let i=0;i<9;i++)sph(0.035+rnd()*0.03,M.white,(rnd()-0.5)*0.7,1.32,(rnd()-0.5)*0.7,g);
 // enamel jug per ref: white, blue rim, C handle, triangular spout, chips
 const jug=new THREE.Group();jug.position.set(0.78,0.78,0.25);g.add(jug);
 cyl(0.20,0.26,0.52,M.enamel,0,0.26,0,jug,20);
 const jrim=mesh(new THREE.TorusGeometry(0.20,0.025,8,24),M.enamelBlue,0,0.52,0,jug);jrim.rotation.x=Math.PI/2;
 const spout=mesh(new THREE.ConeGeometry(0.11,0.26,4),M.enamel,0.24,0.50,0,jug);spout.rotation.z=-0.9;spout.scale.z=0.55;
 const handle=mesh(new THREE.TorusGeometry(0.20,0.035,8,20,Math.PI),M.enamelBlue,-0.26,0.32,0,jug);handle.rotation.z=Math.PI/2;
 for(let i=0;i<5;i++)sph(0.025,M.terra,(rnd()-0.5)*0.35,0.12+rnd()*0.3,0.22,jug);
 box(0.7,0.05,0.5,M.wood,0.78,0.50,0.25,g);
 return g}
function bed(parent,x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 for(const [px,pz] of [[-0.55,-1.05],[0.55,-1.05],[-0.55,1.05],[0.55,1.05]])cyl(0.04,0.04,0.85,M.iron,px,0.42,pz,g,8);
 for(const pz of[-1.05,1.05]){cyl(0.035,0.035,1.1,M.iron,0,0.82,pz,g,8).rotation.z=Math.PI/2;
  for(let i=-2;i<=2;i++)cyl(0.02,0.02,0.55,M.iron,i*0.24,0.55,pz,g,6)}
 box(1.15,0.16,2.15,M.white,0,0.52,0,g);box(1.18,0.10,1.45,M.blanket,0,0.62,0.32,g);
 const pillow=box(0.78,0.16,0.5,M.cream,0,0.66,-0.78,g);pillow.rotation.x=-0.12;
 return g}
function doorSign(parent,x,z,text,sub,col){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 box(1.35,3.1,0.14,M.woodDark,0,1.55,0,g);box(1.12,2.85,0.16,M.wood,0,1.45,0.03,g);
 box(0.86,1.05,0.05,M.wood2,0,2.15,0.12,g);box(0.86,0.95,0.05,M.wood2,0,0.85,0.12,g);
 sph(0.07,M.metal,0.42,1.45,0.18,g);
 const tex=canvasTex(512,192,(c,w,h)=>{c.fillStyle='#f6ead2';c.fillRect(0,0,w,h);c.strokeStyle=col;c.lineWidth=16;c.strokeRect(8,8,w-16,h-16);
  c.fillStyle=col;c.textAlign='center';c.font='64px Anton, sans-serif';c.fillText(text,w/2,86);
  c.fillStyle='#3a2e26';c.font='44px Anton, sans-serif';c.fillText(sub,w/2,148)});
 mesh(new THREE.PlaneGeometry(1.25,0.47),new THREE.MeshStandardMaterial({map:tex,roughness:0.8}),0,3.38,0.06,g);
 return g}
function ward(parent,boards,doorL,doorR){const fl=mesh(new THREE.PlaneGeometry(26,18),M.floor,0,0,-1,parent);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 const wall=box(26,7.5,0.3,M.wall,0,3.75,-5.6,parent);wall.castShadow=false;
 for(const sx of[-1,1]){const sw=box(0.3,7.5,16,M.wall,sx*8.5,3.75,-1,parent);sw.castShadow=false}
 box(26,0.35,0.5,M.woodDark,0,5.6,-5.35,parent);
 for(let i=0;i<5;i++){const wx=-6.4+i*3.2;
  const win=box(1.5,2.7,0.1,M.windowGlow,wx,3.9,-5.42,parent);win.castShadow=false;
  box(1.66,0.12,0.14,M.woodDark,wx,5.3,-5.38,parent);box(1.66,0.12,0.14,M.woodDark,wx,2.5,-5.38,parent);
  box(0.1,2.7,0.14,M.woodDark,wx,3.9,-5.38,parent);box(1.5,0.1,0.14,M.woodDark,wx,3.9,-5.38,parent);
  const arch=cyl(0.75,0.75,0.1,M.windowGlow,wx,5.25,-5.42,parent,20);arch.rotation.x=Math.PI/2;arch.castShadow=false}
 doorSign(parent,-2.65,-5.35,doorL[0],doorL[1],'#8e1b14');doorSign(parent,2.65,-5.35,doorR[0],doorR[1],'#0e5a5a');
 bed(parent,-4.4,-2.4,0.12);bed(parent,4.4,-2.4,-0.12);bed(parent,-5.4,0.4,0.3);bed(parent,5.4,0.4,-0.3);
 basinStand(parent,-2.5,-3.4,1.0);basinStand(parent,2.5,-3.4,1.0);
 board(boards[0],-2.95,2.8,-3.3,0.3,0.8,parent,boards[1]);
 board(boards[2],2.95,2.75,-3.3,-0.3,0.8,parent,boards[3]);
 for(const lx of[-4.2,0,4.2]){cyl(0.03,0.03,0.9,M.iron,lx,5.15,-3.2,parent,6);
  const shade=mesh(new THREE.ConeGeometry(0.34,0.3,14,1,true),M.teal,lx,4.62,-3.2,parent);
  sph(0.13,M.lamp,lx,4.48,-3.2,parent)}
 const table=new THREE.Group();table.position.set(0,0,-4.3);parent.add(table);
 box(2.6,0.12,0.9,M.wood2,0,0.95,0,table);
 for(const [px,pz] of [[-1.15,-0.35],[1.15,-0.35],[-1.15,0.35],[1.15,0.35]])cyl(0.05,0.06,0.95,M.wood,px,0.47,pz,table,8);
 for(let i=0;i<5;i++){const jx=-0.95+i*0.48;cyl(0.13,0.15,0.42,M.glass,jx,1.22,0.12,table,12);
  cyl(0.11,0.13,0.28,i%2?M.lime:M.teal,jx,1.15,0.12,table,12);cyl(0.14,0.14,0.07,M.wood,jx,1.47,0.12,table,12)}
 for(let i=0;i<3;i++){const bk=box(0.42,0.09,0.32,i%2?M.red:M.teal,-0.7+i*0.1,1.06+i*0.1,-0.28,table);bk.rotation.y=i*0.25}
 const rug=box(5.2,0.03,2.6,mat('#6e2e34',0.95),0,0.02,-0.6,parent);rug.castShadow=false;
 dustMotes(parent,0,-3.4);
}
const setA=new THREE.Group();scene.add(setA);
ward(setA,['DOCTORS CLINIC','AUTOPSIES + BIRTHS','MIDWIVES CLINIC','BIRTHS ONLY'],['FIRST CLINIC','DOCTORS'],['SECOND CLINIC','MIDWIVES']);
const setB=new THREE.Group();setB.position.x=-40;scene.add(setB);
ward(setB,['1 MOTHER IN 10','DOCTORS CLINIC 1846','FEWER THAN 3 IN 100','MIDWIVES CLINIC'],['FIRST CLINIC','11.4 PERCENT'],['SECOND CLINIC','2.7 PERCENT']);
const setC=new THREE.Group();setC.position.x=40;scene.add(setC);
ward(setC,['KOLLETSCHKA','ONE TINY CUT','CADAVER PARTICLES','INVISIBLE DANGER'],['AUTOPSY ROOM','NO GRAPHIC SCENE'],['MATERNITY WARD','WASH FIRST']);
const setD=new THREE.Group();setD.position.x=80;scene.add(setD);
ward(setD,['OVER 12 PERCENT','BEFORE LIME WASHING','BARELY 2 PERCENT','AFTER ONE MONTH'],['WARD ENTRANCE','WASH HANDS'],['SEPTEMBER 1847','FEWER THAN 1 IN 100']);

// held props — mitten at prop sides (real grip)
const basin=new THREE.Group();scene.add(basin);
{cyl(0.52,0.32,0.30,M.enamel,0,0,0,basin,26);
 const rim=mesh(new THREE.TorusGeometry(0.52,0.035,8,30),M.enamelBlue,0,0.15,0,basin);rim.rotation.x=Math.PI/2;
 cyl(0.46,0.46,0.035,M.water,0,0.12,0,basin,26);
 for(let i=0;i<8;i++)sph(0.04,M.white,(rnd()-0.5)*0.6,0.16,(rnd()-0.5)*0.6,basin);
 for(let i=0;i<4;i++)sph(0.022,M.terra,(rnd()-0.5)*0.7,-0.08,0.40,basin);}
const jug=new THREE.Group();scene.add(jug);
{cyl(0.20,0.27,0.55,M.enamel,0,0,0,jug,20);
 const rim=mesh(new THREE.TorusGeometry(0.20,0.025,8,24),M.enamelBlue,0,0.28,0,jug);rim.rotation.x=Math.PI/2;
 const spout=mesh(new THREE.ConeGeometry(0.11,0.26,4),M.enamel,0.25,0.26,0,jug);spout.rotation.z=-0.9;spout.scale.z=0.55;
 const handle=mesh(new THREE.TorusGeometry(0.20,0.035,8,20,Math.PI),M.enamelBlue,-0.27,0.06,0,jug);handle.rotation.z=Math.PI/2;
 for(let i=0;i<4;i++)sph(0.025,M.terra,(rnd()-0.5)*0.35,-0.15+rnd()*0.25,0.23,jug);}
const towel=new THREE.Group();scene.add(towel);
{box(0.52,0.14,0.36,M.towel,0,0,0,towel);box(0.48,0.12,0.33,M.towel,0,0.13,0,towel);
 const drape=box(0.5,0.42,0.05,M.towel,0,-0.28,0.17,towel);drape.rotation.x=0.08;}
const clipboard=new THREE.Group();scene.add(clipboard);
box(0.36,0.5,0.04,M.wood2,0,0,0,clipboard);box(0.3,0.43,0.02,M.white,0,0,0.032,clipboard);box(0.15,0.06,0.05,M.metal,0,0.27,0.03,clipboard);
for(let i=0;i<4;i++)box(0.23,0.03,0.012,M.dark,0,0.13-i*0.1,0.045,clipboard);
const limeBottle=new THREE.Group();scene.add(limeBottle);
{cyl(0.15,0.17,0.55,M.glass,0,0,0,limeBottle,16);cyl(0.13,0.15,0.42,M.lime,0,-0.04,0,limeBottle,14);
 cyl(0.09,0.11,0.16,M.wood,0,0.35,0,limeBottle,12);box(0.17,0.2,0.02,M.cream,0,-0.05,0.16,limeBottle);}
const tray=new THREE.Group();scene.add(tray);
{box(0.62,0.05,0.42,M.metal,0,0,0,tray);box(0.62,0.09,0.04,M.steel,0,0.03,0.2,tray);box(0.62,0.09,0.04,M.steel,0,0.03,-0.2,tray);
 const blade=box(0.34,0.015,0.05,M.steel,0.05,0.05,0,tray);blade.rotation.y=0.3;
 const grip=cyl(0.025,0.025,0.24,M.woodDark,-0.18,0.05,0.08,tray,8);grip.rotation.z=Math.PI/2;grip.rotation.y=0.3;}
const PROPS=[basin,jug,towel,clipboard,limeBottle,tray];
function holdProp(c,prop,dx=0,dy=1.0,dz=0.58,rz=0){prop.visible=true;prop.scale.setScalar(prop===basin?0.72:prop===jug?0.62:prop===tray?0.85:prop===towel?0.9:0.85);const P=Lw(c,dx,dy,dz);prop.position.copy(P);prop.rotation.set(0,c.root.rotation.y,rz);
 const hw=prop===basin?0.46:prop===tray?0.30:prop===towel?0.28:0.20;
 arm(c,'Left',P.clone().add(dirW(c,1,0,0).multiplyScalar(hw)),dirW(c,0.4,-1,0.4));
 arm(c,'Right',P.clone().add(dirW(c,-1,0,0).multiplyScalar(hw)),dirW(c,-0.4,-1,0.4))}
let focus=V(0,1,0),shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);focus=tg.clone()}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<33?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
function camMove(t,li,pa,pb,ta,tb,fov=44,roll=0,fovB=null){const u=eio(prog(t,li));look(vl(pa,pb,u),vl(ta,tb,u),fovB===null?fov:fov+(fovB-fov)*u,roll)}
function hideAll(){ALL.forEach(c=>{c.root.visible=false;c.root.position.set(0,-60,0)});bangAt=null;cardAt=null;PROPS.forEach(p=>p.visible=false)}
function duo(x1,z1,x2,z2,ry1,ry2){place(semm,x1,z1,ry1);place(prof,x2,z2,ry2)}
function whipCam(t,li,pa,pb,ta,tb,roll=0.05){const u=prog(t,li);const w=u<0.35?0:u<0.63?ease((u-0.35)/0.28):1;
 const drift=V(Math.sin(u*Math.PI)*0.22,u*0.14,-u*0.3);
 look(vl(pa,pb,w).add(drift),vl(ta,tb,w).add(V(0,u*0.06,0)),44,w>0&&w<1?roll:0)}
const CARDS=['DOCTORS LAUGHED!', 'HANDS ALREADY CLEAN?', 'BECAUSE: CADAVER PARTICLES', 'VIENNA, 1847', 'SAME HOSPITAL WALLS?', 'ONLY ONE: AUTOPSIES', '1 MOTHER IN 10', 'NOT OUR FAULT?', 'FEWER THAN 3 IN 100', 'SAME FEVER, NEW NUMBERS', 'JUST MORE FRIGHTENED?', 'NUMBERS FOLLOW DOCTORS', 'A CLUE HE NEVER WANTED', 'ONE TINY SCALPEL CUT', 'THE SAME ILLNESS', 'HE TOUCHED CADAVER MATERIAL', 'SOMETHING INVISIBLE?', 'OUR HANDS MAY CARRY IT', 'HE DID NOT KNOW BACTERIA', 'YOU BLAME DOCTORS?', 'WHAT CLINGS TO HANDS', 'CHLORINATED LIME, 1847', 'IT STINGS! IT SMELLS!', 'SCRUB THE SMELL AWAY', 'NOBODY ENTERED UNWASHED', 'IF NOTHING CHANGES?', 'WATCH THE NUMBERS', 'FROM OVER 12 PERCENT', 'BARELY 2 PERCENT?!', 'FEWER THAN 1 IN 100', 'BASIN, LIME, COURAGE', 'STILL REFUSED TO BELIEVE', 'GERM SCIENCE PROVED IT', 'CLEAN HANDS SAVE LIVES'];
const SETOFF=[0,0,0,0,0,0,0,0,0,0,-40,-40,-40,40,40,40,40,40,40,80,80,80,80,80,80,80,80,80,80,80,80,80,80,0];
// generic shot builder: camera pattern cycles mandat order, speaker large in frame
function makeShot(li){
 const off=SETOFF[li],sp=SPEAKER[li];
 const kind=li===0?'hero':li===2||li===17||li===23?'ecu':li===27?'dolly':[3,9,12,15,21,24,30].includes(li)?'crane':[1,4,7,10,16,19,22,25,28,31].includes(li)?'whip':[6,13,27].includes(li)?'ots':li===33?'payoff':'hero';
 return t=>{hideAll();
  const heroFirst=sp!=='prof';
  duo(off+(heroFirst?-0.28:0.68),heroFirst?0.35:-0.5,off+(heroFirst?0.68:-0.28),heroFirst?-0.6:0.35,0.3,-0.45);
  idle(semm,t);idle(prof,t);place(anna,off-1.75,-1.2,0.4);idle(anna,t);face(anna,'calm');holdProp(anna,towel,0,1.0,0.52);
  face(semm,sp==='semm'?'grin':'calm');face(prof,sp==='prof'?'shout':'wide');
  const props=[basin,clipboard,basin,clipboard,clipboard,basin,clipboard,clipboard,clipboard,clipboard,clipboard,clipboard,tray,tray,tray,tray,tray,basin,clipboard,clipboard,basin,limeBottle,limeBottle,basin,basin,jug,clipboard,clipboard,clipboard,basin,basin,clipboard,basin,basin];
  holdProp(semm,props[li],0,1.0,0.58);
  if(li%3!==2)holdProp(prof,li%2?clipboard:jug,0,0.95,0.52);else wave(prof,t)
  if(kind==='crane'||kind==='payoff'){
   place(anna,off+2.3,-0.6,-0.45);idle(anna,t);face(anna,'grin');holdProp(anna,towel,0,1.05,0.52);
   crowd.slice(0,3).forEach((c,i)=>{place(c,off-3.5+i*1.15,-0.4-i*0.3,0.35);idle(c,t);face(c,'calm')});
  }
  if(kind==='payoff'){wave(semm,t);wave(prof,t);
   place(anna,off+2.2,-0.35,-0.3);idle(anna,t);face(anna,'grin');wave(anna,t+0.3);
   crowd.forEach((c,i)=>{place(c,off-3.9+i*1.25,-0.55-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');wave(c,t+i*0.22)});
  }
  const C=(x,y,z)=>V(off+x,y,z);
  if(kind==='hero')camMove(t,li,C(0.1,1.05,3.85),C(0.1,1.2,3.3),C(0.1,1.42,-2.0),C(0.12,1.46,-2.3),46);
  else if(kind==='ots')camMove(t,li,C(1.25,1.5,3.5),C(0.95,1.42,2.95),C(-0.25,1.5,-2.2),C(-0.35,1.53,-2.6),43);
  else if(kind==='ecu')camMove(t,li,C(0.95,1.85,3.6),C(0.72,1.78,2.85),C(-0.3,1.42,-2.0),C(-0.4,1.46,-2.3),42,0,34);
  else if(kind==='crane')camMove(t,li,C(0,3.15,5.5),C(0,2.05,4.35),C(0,1.6,-3.2),C(0,1.65,-3.6),50);
  else if(kind==='whip')whipCam(t,li,C(sp==='prof'?0.55:-0.55,1.55,3.8),C(sp==='prof'?-0.55:0.55,1.5,3.65),C(sp==='prof'?0.12:-0.12,1.5,-2.0),C(sp==='prof'?-0.1:0.1,1.5,-2.1),li%2?0.05:-0.05);
  else if(kind==='dolly')camMove(t,li,C(0,2.3,6.4),C(0,3.0,7.6),C(0.1,1.6,-3.2),C(0.1,1.55,-3.7),50,0.045,38);
  else camMove(t,li,C(0,2.0,5.9),C(0,3.1,7.4),C(0,1.75,-3.2),C(0,1.7,-4.0),50,0,39);
  shadowR=kind==='crane'||kind==='payoff'||kind==='dolly'?15:11;
  if(sp==='prof')bangAt=headC(prof).add(V(0.34,0.52,0));
  cardAt=[CARDS[li],li===0?288:292,CARDS[li].length>22?58:li===0?88:76,li%3===0?'#ffe36b':li%3===1?'#ffffff':'#7fe8d8'];
 };
}
for(let li=0;li<34;li++)shot(li,makeShot(li));
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['laughed','handwashing','mothers','dying','clean','because','invisible','cadaver','particles','autopsies','vienna','maternity','clinics','ten','midwives','hundred','fever','numbers','frightened','kolletschka','scalpel','illness','bacteria','germs','hands','chlorinated','lime','scrub','basins','unwashed','twelve','percent','two','september','basin','courage','refused','believe','proved','subscribe']);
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
 if(talking(li,t)){if(sp==='semm'&&semm.root.visible)face(semm,'talk');if(sp==='prof'&&prof.root.visible)face(prof,'talk')}
 ALL.forEach(c=>{c.root.updateMatrixWorld(true);SR.updateLimbs(c)});
 fogBanks.forEach(o=>{o.g.position.x=o.x+Math.sin(t*0.22+o.ph)*0.9});
 droplets.forEach(o=>{const u=(t*0.35+o.ph)%1;o.m.position.y=o.y0-u*2.2;o.m.material.opacity=0.9*(1-u*0.5)});
 M.lime.emissiveIntensity=0.32+0.15*Math.sin(t*2.6);M.lamp.emissiveIntensity=1.85+0.12*Math.sin(t*7.3);
 const f=focus.clone();sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=false;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
