
// Video 174 Lalibela — GAYA BARU claude-3d-animated-shorts: rigged 3D white deadpan heads,
// pear bodies, noodle limbs, mitten hands, lit 3D sets, cinematic darker warm grade,
// Anton word-by-word burned captions, story-first (hero Selam vs doubter Marco). TANPA Tommy/Raka.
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
const SPEAKER=['selam','marco','selam','narr','marco','selam','narr','marco','selam','narr','marco','selam','narr','marco','selam','narr','marco','selam','narr','marco','selam','narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#7fa6c4');
scene.fog=new THREE.Fog('#93a9ba',30,110);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#cfe2f5','#8a7350',1.55);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=1.02;U.uSat.value=1.2;U.uCon.value=1.22;U.uWarm.value=0.07;U.uVig.value=0.42;U.uTeal.value=0.05;
post.bloomPass.threshold=0.92;post.bloomPass.strength=0.3;
// faces deadpan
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
// cast: SELAM hero guide, MARCO doubter tourist, pilgrims white netela (respectful)
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:1.45,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#3a2b26',flatCloth:true,noodle:true,mitten:true};
const selam=SR.build({...base,jacket:'#128a7d',jacket2:'#0b5f56',style:'tunic',details:['buttons','belt'],btn:'#5a3a10',beltCol:'#3a2416',pattern:['stripes','#e8f2e8'],hat:'cap',hatCol:'#d98a1c'});
const marco=SR.build({...base,jacket:'#f6efe0',jacket2:'#8e3a1c',style:'tunic',details:['tie','vestBtn','hanky','belt'],tieCol:'#8e1b22',beltCol:'#3a2416',pattern:['vest','#7a3418'],hat:'beret',hatCol:'#43304e'});
const PIL=[['#f7f2e4','#e6dcc4'],['#ffffff','#e8e0cc'],['#f2ead6','#ddd0b2'],['#fbf7ec','#e2d6ba'],['#f5efe0','#d8c9a8'],['#ffffff','#e6dcc4']];
const crowd=PIL.map(([a,b],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:['sash'],pattern:[['hstripes','#2a65a8'],['hstripes','#8e1b22'],['dots','#c9a516'],['hstripes','#16857a'],['zigzag','#8e3a1c'],['hstripes','#5a3a8e']][i]}));
const ALL=[selam,marco,...crowd];
ALL.forEach((c,i)=>{c.root.scale.setScalar(0.88);c.phase=i*0.37;c.root.rotation.order='YXZ';face(c,'calm')});
const Lw=(c,x,y,z)=>{c.root.updateMatrixWorld(true);return c.root.localToWorld(V(x,y,z))};
const dirW=(c,x,y,z)=>V(x,y,z).applyQuaternion(c.root.quaternion).normalize();
const arm=(c,s,target,hint)=>SR.limb(c,s+'Arm',s+'ForeArm',s+'Hand',target,hint||dirW(c,(s==='Left'?1:-1)*0.7,-0.6,-0.3));
function place(c,x,z,ry=0,y=0){c.root.visible=true;c.root.rotation.set(0,ry,0);c.root.position.set(x,y,z);c.root.updateMatrixWorld(true)}
function idle(c,t){SR.clipAt(c,'idle',t+c.phase*3);const f=dirW(c,0,0,1);SR.rotWorld(c.bone('LeftArm'),f,0.5);SR.rotWorld(c.bone('RightArm'),f,-0.5);SR.rotWorld(c.bone('LeftForeArm'),f,-0.3);SR.rotWorld(c.bone('RightForeArm'),f,0.3)}
function pointAt(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function wave(c,t){const s=Math.sin(t*9);arm(c,'Right',Lw(c,-0.55+0.12*s,2.0,0.12),dirW(c,-1,-0.2,-0.3));arm(c,'Left',Lw(c,0.55-0.12*s,2.0,0.12),dirW(c,1,-0.2,-0.3))}
const headC=c=>c.head.getWorldPosition(new THREE.Vector3());
// materials: reddish porous volcanic rock (ref), strata, lichen
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
let seed=17;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const texRock=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a4f38';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=['#9a5f42','#7a4230','#a8704c','#6e3828','#b5855a'][i%5];g.beginPath();g.ellipse(rnd()*w,rnd()*h,3+rnd()*16,2+rnd()*9,rnd()*3,0,7);g.fill()}
 for(let i=0;i<130;i++){g.fillStyle=['rgba(190,150,70,.5)','rgba(120,130,70,.45)','rgba(60,40,30,.5)'][i%3];g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*20,3+rnd()*10,0,0,7);g.fill()}
 g.strokeStyle='rgba(70,38,26,.55)';for(let y=0;y<h;y+=52){g.beginPath();g.moveTo(0,y+rnd()*8);g.lineTo(w,y+rnd()*8);g.stroke()}},3,3);
const texPlateau=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#96543c';g.fillRect(0,0,w,h);
 for(let i=0;i<3200;i++){g.fillStyle=['#a86444','#86482f','#b57650','#7c3f2a'][i%4];g.fillRect(rnd()*w,rnd()*h,5,4)}
 for(let i=0;i<90;i++){g.fillStyle='rgba(90,110,55,.4)';g.beginPath();g.ellipse(rnd()*w,rnd()*h,8+rnd()*26,4+rnd()*10,0,0,7);g.fill()}},8,8);
const texWood=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#7a4c28';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=86){g.fillStyle=['#84552e','#6e4423','#7d502a'][((y/86)|0)%3];g.fillRect(0,y,w,84);g.strokeStyle='rgba(42,26,12,.65)';g.strokeRect(-2,y,w+4,86);for(let i=0;i<24;i++){g.strokeStyle=`rgba(50,32,16,${0.15+rnd()*0.3})`;g.beginPath();const yy=y+8+rnd()*70;g.moveTo(0,yy);g.bezierCurveTo(w*0.3,yy+rnd()*7-3,w*0.7,yy+rnd()*7-3,w,yy);g.stroke()}}},1,1);
const texPaint=canvasTex(512,384,(g,w,h)=>{g.fillStyle='#e8d9b0';g.fillRect(0,0,w,h);const cols=['#b03a2a','#2a65a8','#c9a516','#16857a'];
 for(let y=0;y<4;y++)for(let x=0;x<6;x++){g.fillStyle=cols[(x+y)%4];g.save();g.translate(46+x*84,48+y*84);g.rotate(Math.PI/4);g.fillRect(-26,-26,52,52);g.restore();g.fillStyle='#f6ead2';g.beginPath();g.arc(46+x*84,48+y*84,13,0,7);g.fill()}});
const mat=(c,r=0.9,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={rock:mat('#ffffff',1,0,texRock),rock2:mat('#c99a7a',1,0,texRock),plateau:mat('#ffffff',1,0,texPlateau),
 dark:mat('#241612',1),wood:mat('#ffffff',0.9,0,texWood),wood2:mat('#a8743c',0.9,0,texWood),
 leaf:mat('#3f7a3a',0.95),leaf2:mat('#5a9448',0.95),trunk:mat('#5a3d26',1),gold:mat('#d9a83e',0.35,0.85),
 metal:mat('#6e7478',0.4,0.8),white:mat('#f6f1e4',0.8),paint:mat('#ffffff',0.9,0,texPaint),candle:mat('#f2e2b8',0.6)};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=16)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,20,15),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3f74a8');gr.addColorStop(0.55,'#8fb2cc');gr.addColorStop(1,'#f2d9ae');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);}
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#8e2f1c';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5*scale,M.wood,-0.8*scale,-1.02*scale,-0.05,g);cyl(0.05,0.06,1.5*scale,M.wood,0.8*scale,-1.02*scale,-0.05,g);return g}
function tree(x,z,parent,s=1,y=0){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.14,0.22,2.2,M.trunk,0,1.1,0,g,10);
 for(let i=0;i<4;i++){const a=i/4*6.28+0.5;const b=cyl(0.05,0.09,1.6,M.trunk,Math.cos(a)*0.55,2.5,Math.sin(a)*0.55,g,8);b.rotation.z=Math.cos(a)*0.8;b.rotation.x=-Math.sin(a)*0.8}
 for(let i=0;i<6;i++){const c=sph(0.95,i%2?M.leaf:M.leaf2,(rnd()-0.5)*2.2,3.25+rnd()*0.5,(rnd()-0.5)*2.2,g);c.scale.set(1.25,0.55,1.25)}
 return g}
function archWin(x,y,z,parent,ry=0,s=1,glow=false){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 box(0.46,0.72,0.1,M.rock2,0,0,0,g);
 const inn=box(0.3,0.56,0.12,glow?new THREE.MeshBasicMaterial({color:'#ffca6a'}):M.dark,0,-0.04,0.02,g);
 const top=cyl(0.15,0.15,0.12,glow?inn.material:M.dark,0,0.24,0.02,g,14);top.rotation.x=Math.PI/2;
 box(0.56,0.09,0.16,M.rock2,0,-0.42,0.03,g);return g}
// cruciform church: equal-arm Greek cross, nested cross roof grooves, stepped plinth
function church(x,z,parent,s=1,topY=0,glow=false){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 const H=4.1,cy=topY-H/2;
 box(2.1,H,5.8,M.rock,0,cy,0,g);box(5.8,H,2.1,M.rock,0,cy,0,g);
 // roof nested crosses (raised ridges alternating tone)
 [[5.5,1.85,M.rock2],[4.5,1.5,M.rock],[3.5,1.18,M.rock2],[2.5,0.88,M.rock]].forEach(([L,W,mm],i)=>{
  const y=topY+0.035+i*0.045;box(W,0.07,L,mm,0,y,0,g);box(L,0.07,W,mm,0,y,0,g);});
 box(0.5,0.22,0.5,M.rock2,0,topY+0.24,0,g);
 // string courses
 for(const yy of[-1.15,-2.35,-3.5]){box(2.24,0.14,5.94,M.rock2,0,topY+yy,0,g);box(5.94,0.14,2.24,M.rock2,0,topY+yy,0,g)}
 // windows front/back/sides + door
 for(const sx of[-0.55,0.55]){archWin(sx,topY-1.75,2.92,g,0,1,glow);archWin(sx,topY-3.0,2.92,g,0,0.85,glow);
  archWin(sx,topY-1.75,-2.92,g,Math.PI,1,glow)}
 for(const sz of[-0.55,0.55]){archWin(2.92,topY-1.75,sz,g,Math.PI/2,1,glow);archWin(-2.92,topY-1.75,sz,g,-Math.PI/2,1,glow)}
 box(0.78,1.35,0.14,M.dark,0,topY-3.42,2.93,g);box(0.95,0.16,0.2,M.rock2,0,topY-2.68,2.95,g);
 const dt=cyl(0.39,0.39,0.14,M.dark,0,topY-2.75,2.93,g,16);dt.rotation.x=Math.PI/2;
 // stepped plinth
 [[6.6,0.28],[6.0,0.28],[5.45,0.28]].forEach(([W,h],i)=>box(W,h,W,M.rock2,0,topY-H+0.14+i*0.0-(2-i)*0.0,0,g).position.y=topY-H-0.42+i*0.28);
 return g}
// SET A pit + plateau
const setA=new THREE.Group();scene.add(setA);
{ // plateau slabs around pit x[-4.6,4.6] z[-8.2,0.6]
 box(30,0.5,9,M.plateau,0,-0.26,5.1,setA);box(30,0.5,10,M.plateau,0,-0.26,-13.2,setA);
 box(10.4,0.5,8.8,M.plateau,-9.8,-0.26,-3.8,setA);box(10.4,0.5,8.8,M.plateau,9.8,-0.26,-3.8,setA);
 // pit walls strata + floor
 box(9.2,4.6,0.5,M.rock,0,-2.3,-8.2,setA);box(0.5,4.6,8.8,M.rock,-4.6,-2.3,-3.8,setA);box(0.5,4.6,8.8,M.rock,4.6,-2.3,-3.8,setA);
 box(9.2,4.6,0.5,M.rock,0,-2.3,0.6,setA);box(9.7,0.4,9.3,M.rock2,0,-4.75,-3.8,setA);
 for(let i=0;i<26;i++){const r=mesh(new THREE.DodecahedronGeometry(0.16+rnd()*0.34),M.rock,-4+rnd()*8,-4.45,-7.6+rnd()*7.4,setA);r.rotation.set(rnd()*3,rnd()*3,0)}
 church(0,-3.8,setA,1,-0.25);
 // stairs down right wall
 for(let i=0;i<9;i++)box(0.95,0.22,0.62,M.rock2,4.0,-0.35-i*0.48,-0.4-i*0.72,setA);
 // tunnel mouth in pit wall
 box(1.0,1.7,0.3,M.dark,-4.32,-3.6,-6.4,setA).rotation.y=Math.PI/2;
 // hills, trees, round houses, grass tufts, rocks
 for(let i=0;i<7;i++){const h=sph(6+rnd()*5,i%2?M.leaf:M.leaf2,-20+i*6.5,-2.5,-24-rnd()*6,setA);h.scale.set(1.4,0.55,1)}
 tree(-7.5,-6.5,setA,1.25);tree(7.8,-7.5,setA,1.1);tree(-8.6,1.8,setA,0.95);tree(8.8,0.8,setA,1.0);tree(-6.2,-11,setA,1.35);tree(6.4,-11.5,setA,1.2);
 for(let i=0;i<5;i++){const x=-13.5+i*5.4,z=-12.5-(i%2)*1.6;cyl(1.05,1.15,1.5,M.rock2,x,0.75,z,setA,14);mesh(new THREE.ConeGeometry(1.45,1.15,14),M.wood2,x,2.05,z,setA);box(0.5,0.85,0.1,M.dark,x,0.45,z+1.12,setA)}
 for(let i=0;i<70;i++){const x=(rnd()-0.5)*22,z=-13+rnd()*17;if(Math.abs(x)<5&&z>-8.5&&z<2.5)continue;
  const t=mesh(new THREE.ConeGeometry(0.13,0.42+rnd()*0.3,6),i%2?M.leaf:M.leaf2,x,0.2,z,setA);t.rotation.z=(rnd()-0.5)*0.4}
 for(let i=0;i<24;i++){const x=(rnd()-0.5)*20,z=-12+rnd()*15;if(Math.abs(x)<5.2&&z>-8.5&&z<3.5)continue;
  const r=mesh(new THREE.DodecahedronGeometry(0.18+rnd()*0.4),M.rock,x,0.14,z,setA);r.rotation.set(rnd()*3,rnd()*3,0)}
 board('11 CHURCHES',-8.8,1.85,-2.2,0.5,0.95,setA,'LALIBELA');
 board('LALIBELA',8.8,1.85,-2.4,-0.5,0.95,setA,'ETHIOPIA');
 board('NEW JERUSALEM',-8.9,1.8,2.6,0.75,0.9,setA,'');
 board('5 + 5 + 1',8.9,1.8,2.4,-0.75,0.9,setA,'CHURCHES');
 // mini model churches 5+5+1 on stone table right rim
 box(2.6,0.16,1.5,M.rock2,3.6,0.62,2.9,setA);box(0.18,0.62,1.2,M.wood,2.6,0.31,2.9,setA);box(0.18,0.62,1.2,M.wood,4.6,0.31,2.9,setA);
 for(let i=0;i<11;i++){const gx=i<5?-0.85:i<10?0.15:0.95,gz=2.55+(i%5)*0.19;
  const m=new THREE.Group();m.position.set(3.6+gx,0.7,gz);setA.add(m);box(0.13,0.3,0.36,M.rock,0,0.15,0,m);box(0.36,0.3,0.13,M.rock,0,0.15,0,m)}
 // stacked stones pile (doubter prop, left rim)
 for(let i=0;i<7;i++){const r=box(0.55,0.24,0.4,M.rock2,-3.5+(i%3)*0.42,0.13+Math.floor(i/3)*0.26,2.7+(i%2)*0.18,setA);r.rotation.y=rnd()*0.7}
 // crown on cushion (king symbol, respectful)
 box(0.85,0.22,0.85,mat('#8e1b22',0.85),-3.6,0.72,1.4,setA);box(0.7,0.62,0.7,M.wood,-3.6,0.31,1.4,setA);
 const cr=cyl(0.34,0.4,0.34,M.gold,-3.6,1.0,1.4,setA,18);
 for(let i=0;i<8;i++){const a=i/8*6.28;mesh(new THREE.ConeGeometry(0.09,0.3,8),M.gold,-3.6+Math.cos(a)*0.34,1.3,1.4+Math.sin(a)*0.34,setA);sph(0.055,mat(['#b03a2a','#2a65a8','#16857a'][i%3],0.3),-3.6+Math.cos(a)*0.4,1.05,1.4+Math.sin(a)*0.4,setA)}
}
// SET B carving trench x+40
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{box(30,0.5,22,M.plateau,0,-0.26,-3,setB);
 // giant block being freed + trench ring (dark groove) + emerging cross roof
 box(6.4,2.0,6.4,M.rock,0,1.0,-3.6,setB);
 [[5.9,1.95],[4.9,1.6],[3.9,1.28]].forEach(([L,W],i)=>{box(W,0.16,L,M.rock2,0,2.08+i*0.1,-3.6,setB);box(L,0.16,W,M.rock2,0,2.08+i*0.1,-3.6,setB)});
 box(8.6,0.18,1.1,M.dark,0,0.06,0.35,setB);box(8.6,0.18,1.1,M.dark,0,0.06,-7.55,setB);
 box(1.1,0.18,8.6,M.dark,-3.95,0.06,-3.6,setB);box(1.1,0.18,8.6,M.dark,3.95,0.06,-3.6,setB);
 for(let i=0;i<40;i++){const r=mesh(new THREE.DodecahedronGeometry(0.14+rnd()*0.36),M.rock,(rnd()-0.5)*13,0.16,-8+rnd()*10,setB);if(Math.abs(r.position.x)<3.6&&r.position.z>-7&&r.position.z<0)r.position.x+=5;r.rotation.set(rnd()*3,rnd()*3,0)}
 // ladders, ropes, baskets, tools
 for(const sx of[-4.9,4.9]){const lad=new THREE.Group();lad.position.set(sx,0,-3.6);lad.rotation.z=sx<0?-0.28:0.28;setB.add(lad);
  cyl(0.05,0.05,3.6,M.wood,-0.32,1.8,0,lad,8);cyl(0.05,0.05,3.6,M.wood,0.32,1.8,0,lad,8);
  for(let i=0;i<7;i++)cyl(0.04,0.04,0.68,M.wood2,0,0.4+i*0.48,0,lad,8).rotation.z=Math.PI/2}
 for(let i=0;i<8;i++){const x=-6.5+rnd()*13,z=1.2+rnd()*2.2;cyl(0.34,0.26,0.5,M.wood2,x,0.25,z,setB,12);
  const r=mesh(new THREE.DodecahedronGeometry(0.24),M.rock,x,0.55,z,setB)}
 for(let i=0;i<10;i++){const t=cyl(0.035,0.035,0.85,M.metal,-5+rnd()*10,0.08,0.9+rnd()*2,setB,8);t.rotation.z=Math.PI/2;t.rotation.y=rnd()*3}
 tree(-8,-8,setB,1.2);tree(8.4,-8.5,setB,1.05);tree(-8.6,2.5,setB,0.9);tree(8.8,2,setB,0.95);
 for(let i=0;i<5;i++){const h=sph(6+rnd()*4,M.leaf,-16+i*8,-2.5,-20,setB);h.scale.set(1.4,0.55,1)}
 board('ROOF FIRST',-6.2,1.85,-1.5,0.55,0.95,setB,'FLOOR LAST');
 board('ONE BLOCK',6.2,1.85,-1.5,-0.55,0.95,setB,'SOLID ROCK');
 // crack line on block front (wrong cut)
 for(let i=0;i<6;i++){const c=box(0.07,0.45,0.06,M.dark,1.7+i*0.17,1.65-i*0.27,-0.36,setB);c.rotation.z=0.5}
}
// SET C interior x-40
const setC=new THREE.Group();setC.position.x=-40;scene.add(setC);
{box(17,0.4,15,mat('#c8a878',0.95,0,texRock),0,-0.2,-3,setC);box(17,7,0.6,M.rock2,0,3.5,-9.4,setC);for(const [lx,ly,lz] of [[-40,4.5,-2],[-44,3.5,-6],[-36,3.5,-6],[-40,2.5,1]]){const pl=new THREE.PointLight('#ffd9a0',30,22,1.6);pl.position.set(lx,ly,lz);scene.add(pl)}
 box(0.6,7,15,M.rock2,-8,3.5,-3,setC);box(0.6,7,15,M.rock2,8,3.5,-3,setC);box(17,0.6,15,M.rock2,0,6.9,-3,setC);
 for(let i=0;i<4;i++)box(16,0.42,0.55,M.wood,0,6.45,-7.5+i*2.6,setC);
 for(const sx of[-3.4,3.4])for(let i=0;i<4;i++){const z=-7+i*2.7;
  box(0.95,0.4,0.95,M.rock2,sx,0.2,z,setC);cyl(0.42,0.5,4.6,M.rock,sx,2.7,z,setC,14);box(1.0,0.42,1.0,M.rock2,sx,5.2,z,setC);
  box(1.06,0.18,1.06,M.gold,sx,4.92,z,setC)}
 // altar + processional cross + candles + paintings
 box(3.2,1.05,1.2,M.wood,0,0.53,-7.6,setC);box(3.5,0.14,1.45,mat('#8e1b22',0.85),0,1.12,-7.6,setC);
 cyl(0.05,0.05,1.7,M.gold,0,2.0,-7.6,setC,10);box(0.14,0.85,0.08,M.gold,0,2.75,-7.6,setC);box(0.62,0.14,0.08,M.gold,0,2.85,-7.6,setC);
 const flames=[];
 for(let i=0;i<14;i++){const x=-2.6+(i%7)*0.85,z=-6.6+Math.floor(i/7)*0.7;
  cyl(0.055,0.065,0.42+rnd()*0.3,M.candle,x,0.3,z,setC,10);
  const f=sph(0.07,new THREE.MeshBasicMaterial({color:'#ffca6a'}),x,0.72+rnd()*0.25,z,setC);f.scale.set(0.7,1.5,0.7);f.castShadow=false;flames.push(f)}
 window.__flames=flames;
 for(const sx of[-5.6,5.6]){const p=box(2.6,1.9,0.1,M.paint,sx,3.4,-9.0,setC)}
 archWin(-5.8,4.6,-9.05,setC,0,1.3,true);archWin(5.8,4.6,-9.05,setC,0,1.3,true);archWin(0,5.0,-9.05,setC,0,1.15,true);
 for(let i=0;i<5;i++){const ray=box(0.9,6.5,0.05,new THREE.MeshBasicMaterial({color:'#ffe2a8',transparent:true,opacity:0.13,depthWrite:false}),-4+i*2,3.6,-6.5,setC);ray.rotation.z=0.35;ray.castShadow=false}
 board('STILL ALIVE',0,2.2,-8.9,0,0.9,setC,'PILGRIMS');
}
// dynamic props with grip: camera (Marco), chisel+hammer (Selam), processional cross staff (pilgrim)
function makeCamera(){const g=new THREE.Group();scene.add(g);
 box(0.52,0.36,0.3,mat('#22242a',0.55,0.3),0,0,0,g);box(0.56,0.1,0.34,mat('#3a3e46',0.5,0.3),0,0.22,0,g);
 const lens=cyl(0.14,0.16,0.3,M.dark,0,0,0.28,g,20);lens.rotation.x=Math.PI/2;
 const glass=cyl(0.11,0.11,0.03,new THREE.MeshBasicMaterial({color:'#7fc4e8'}),0,0,0.44,g,20);glass.rotation.x=Math.PI/2;
 box(0.18,0.12,0.06,M.dark,-0.12,0.3,0,g);sph(0.045,mat('#c0392b',0.4),0.2,0.29,0.1,g);
 const strap=mesh(new THREE.TorusGeometry(0.34,0.028,8,24),mat('#8e1b22',0.8),0,0.28,-0.05,g);strap.scale.set(1,0.75,1);
 return g}
function makeTools(){const g=new THREE.Group();scene.add(g);
 const ch=new THREE.Group();ch.position.set(-0.22,0,0);ch.rotation.z=0.5;g.add(ch);
 cyl(0.055,0.065,0.42,M.wood,0,0.1,0,ch,12);cyl(0.028,0.045,0.42,M.metal,0,-0.32,0,ch,10);
 mesh(new THREE.ConeGeometry(0.045,0.16,10),M.metal,0,-0.6,0,ch).rotation.x=Math.PI;
 const hm=new THREE.Group();hm.position.set(0.28,0.12,0);hm.rotation.z=-0.65;g.add(hm);
 cyl(0.045,0.055,0.62,M.wood,0,0,0,hm,12);box(0.34,0.17,0.17,M.metal,0,0.36,0,hm);
 return g}
function makeCrossStaff(){const g=new THREE.Group();scene.add(g);
 cyl(0.04,0.045,2.5,M.wood,0,1.25,0,g,10);
 box(0.11,0.72,0.07,M.gold,0,2.85,0,g);box(0.54,0.11,0.07,M.gold,0,2.95,0,g);
 const ring=mesh(new THREE.TorusGeometry(0.3,0.035,8,26),M.gold,0,2.85,0,g);
 for(let i=0;i<4;i++){const a=i/4*6.28+0.78;sph(0.06,mat('#b03a2a',0.35),Math.cos(a)*0.3,2.85+Math.sin(a)*0.3,0.05,g)}
 return g}
const camProp=makeCamera(),toolProp=makeTools(),staffProp=makeCrossStaff();camProp.scale.setScalar(0.82);toolProp.scale.setScalar(0.72);
function hideProps(){camProp.visible=toolProp.visible=staffProp.visible=false}
function marcoCamera(t){camProp.visible=true;const p=Lw(marco,0,1.28,0.52);camProp.position.copy(p);camProp.rotation.set(0,marco.root.rotation.y,0);
 arm(marco,'Left',Lw(marco,0.34,1.3,0.5),dirW(marco,1,-0.5,0));arm(marco,'Right',Lw(marco,-0.34,1.3,0.5),dirW(marco,-1,-0.5,0))}
function selamTools(t,raise=0){toolProp.visible=true;const p=Lw(selam,0,1.15+raise*0.25,0.55);toolProp.position.copy(p);toolProp.rotation.set(0,selam.root.rotation.y,Math.sin(t*7)*0.14*raise);
 arm(selam,'Left',Lw(selam,0.2,1.2+raise*0.2,0.55),dirW(selam,1,-0.5,0));arm(selam,'Right',Lw(selam,-0.24,1.28+raise*0.35,0.55),dirW(selam,-1,-0.4,0))}
function pilgrimStaff(c){staffProp.visible=true;const p=Lw(c,0.42,0,0.34);staffProp.position.set(p.x,c.root.position.y,p.z);staffProp.rotation.set(0,c.root.rotation.y,0);
 arm(c,'Left',Lw(c,0.4,1.35,0.36),dirW(c,1,-0.4,0));arm(c,'Right',Lw(c,0.44,0.95,0.36),dirW(c,-0.4,-0.6,0))}
// camera + shots
let focus=V(0,1,0),shadowR=12,bangAt=null,cardAt=null;
let curRoll=0;function look(p,tg,fov=45,roll=0){curRoll=roll;camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone()}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<21?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
function camMove(t,li,pa,pb,ta,tb,fov=44,roll=0){const u=eio(prog(t,li));look(vl(pa,pb,u),vl(ta,tb,u),fov,roll)}
// MANDAT 13Des: feet framing + director camera persis skill
const __lookOrig=look;
look=function(p,tg,fov=45,roll=0){const d0=p.distanceTo(tg),ecu=d0<2.9&&tg.y>1.12;
 const tg2=tg.clone();tg2.y-=ecu?0.04:0.27;
 const p2=tg2.clone().add(p.clone().sub(tg).multiplyScalar(ecu?1.06:1.15));
 if(!ecu)p2.y-=0.1;__lookOrig(p2,tg2,fov,roll);};
const blobMat=new THREE.MeshBasicMaterial({color:'#1a120c',transparent:true,opacity:0.32,depthWrite:false});
const blobs=ALL.map(()=>{const b=new THREE.Mesh(new THREE.CircleGeometry(0.46,24),blobMat);b.rotation.x=-Math.PI/2;b.renderOrder=2;scene.add(b);return b});
function updateBlobs(){ALL.forEach((c,i)=>{blobs[i].visible=c.root.visible;blobs[i].position.set(c.root.position.x+0.07,c.root.position.y+0.03,c.root.position.z+0.05)})}
const CRANE=[3,6,15],SNAP=[2,5,8,9],WHIP=[1,7,13,16],DOLLY=11;
function director(t,li){const u=prog(t,li),eu=eio(u);const dir=camera.position.clone().sub(focus);
 post.bokeh.enabled=false;
 const setCam=(pos,fov,roll=0)=>{curRoll=roll;camera.position.copy(pos);camera.up.set(0,1,0);camera.lookAt(focus);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();};
 const dof=(pos,ap)=>{post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=pos.distanceTo(focus);post.bokeh.uniforms.aperture.value=ap;};
 if(CRANE.includes(li)){const pos=camera.position.clone();pos.y+=(1-eu)*1.5;pos.x+=(1-eu)*0.55;setCam(pos,lerp(52,46,eu));}
 else if(li===0||li===20){const pos=focus.clone().add(dir.multiplyScalar(lerp(1.08,0.93,eu)));pos.y=lerp(pos.y,0.95,0.55);setCam(pos,40);dof(pos,0.0014);}
 else if(SNAP.includes(li)){const snap=u<0.16?lerp(1.24,0.84,1-Math.pow(1-u/0.16,3)):0.84+0.05*eio((u-0.16)/0.84);
  const pos=focus.clone().add(dir.multiplyScalar(lerp(1.04,0.95,eu)));setCam(pos,camera.fov*snap);dof(pos,0.0012);}
 else if(WHIP.includes(li)){const dur=(li<21?L(li+1):DUR)-L(li);const w0=0.46,w1=w0+0.28/Math.max(dur,0.5);
  const w=clamp((u-w0)/(w1-w0)),we=w*w*(3-2*w);setCam(camera.position.clone(),camera.fov,Math.sin(Math.PI*we)*0.045);camera.rotateY(-0.115*(1-we)+0.03*(u-0.5));} // whip TANPA hold: drift kontinu
 else if(li===DOLLY){const pos=focus.clone().add(dir.multiplyScalar(lerp(0.9,1.24,eu)));setCam(pos,lerp(54,37,eu),lerp(0,0.065,eu));}
 else if(li===10||li===3){const pos=focus.clone().add(dir.multiplyScalar(lerp(1.04,0.96,eu)));setCam(pos,camera.fov);dof(pos,0.001);}
 updateBlobs();}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;hideProps()}
function duo(x1,z1,x2,z2,ry1,ry2,y1=0,y2=0){place(selam,x1,z1,ry1,y1);place(marco,x2,z2,ry2,y2)}
function pilgrims(list){list.forEach(([x,z,ry,y],i)=>{place(crowd[i],x,z,ry,y||0);idle(crowd[i],performance.now()/1000+i);face(crowd[i],'calm')})}
// NOTE pilgrims idle time replaced per-shot below via t param wrapper
function pil(t,list){list.forEach(([x,z,ry,y],i)=>{place(crowd[i],x,z,ry,y||0);idle(crowd[i],t+i*0.7);face(crowd[i],i%3?'calm':'grin')})}
shot(0,t=>{hideAll();duo(-0.9,3.1,0.95,2.9,0.3,-0.35);idle(selam,t);idle(marco,t);pointAt(selam,V(0,-0.4,-3.8));face(selam,'grin');face(marco,'wide');marcoCamera(t);
 pil(t,[[-3.4,0.9,0.4],[3.5,0.7,-0.4],[-4.9,-2.5,0.9]]);
 camMove(t,0,V(0.1,2.0,7.6),V(0,1.85,6.7),V(0,0.35,-1.8),V(0,0.25,-2.2),46);shadowR=13;cardAt=['CARVED DOWN!',300,112,'#ffe36b']});
shot(1,t=>{hideAll();duo(-1.15,1.6,0.65,2.0,-0.5,2.75);idle(selam,t);idle(marco,t);face(marco,'smug');face(selam,'calm');pointAt(marco,V(2.6,0.1,2.7),'Left');
 camMove(t,1,V(2.4,1.8,5.6),V(2.05,1.7,4.8),V(-0.1,0.9,0.8),V(-0.15,0.85,0.6),42);shadowR=10;bangAt=headC(marco).add(V(0.3,0.5,0))});
shot(2,t=>{hideAll();duo(-0.95,2.2,0.95,2.0,0.45,-0.5);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');pointAt(selam,V(0,-1.2,-3.8));marcoCamera(t);
 camMove(t,2,V(0.3,3.0,8.2),V(0.1,2.6,7.0),V(0,-0.2,-2.6),V(0,-0.35,-3.0),44);shadowR=13;cardAt=['BELOW YOUR FEET',305,92,'#ffe36b']});
shot(3,t=>{hideAll();duo(-2.2,2.2,2.3,2.0,0.35,-0.4);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');
 pil(t,[[-4.2,0.8,0.5],[4.3,0.6,-0.5],[-5.6,-4.5,1.0],[5.7,-4.8,-1.0],[0,-10.6,0.1]]);
 camMove(t,3,V(0,5.2,10.5),V(0,3.6,8.2),V(0,-0.6,-3.8),V(0,-0.8,-4.0),50);shadowR=16;cardAt=['11 CHURCHES',300,104,'#ffe36b']});
shot(4,t=>{hideAll();duo(-1.35,1.9,0.35,2.2,0.6,-0.9);idle(selam,t);idle(marco,t);face(marco,'smug');face(selam,'calm');pointAt(marco,V(-3.4,0.35,2.7),'Left');
 camMove(t,4,V(-2.7,1.9,6.2),V(-2.35,1.8,5.4),V(-0.7,0.85,1.2),V(-0.8,0.8,1.1),43);shadowR=10});
shot(5,t=>{hideAll();duo(-0.85,2.4,0.95,2.1,0.25,-0.55);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');pointAt(selam,V(0,-0.3,-3.8));
 camMove(t,5,V(0.7,1.9,6.2),V(0.45,1.8,5.3),V(0,0.95,0.9),V(-0.05,0.9,0.7),42);shadowR=10;cardAt=['SOLID ROCK',310,104,'#ffffff']});
shot(6,t=>{hideAll();duo(38.2,2.6,41.9,2.3,0.55,-0.6);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');pointAt(selam,V(40,1.2,-3.6));
 pil(t,[[36.8,-1.2,0.9],[43.2,-1.4,-0.9],[37.4,-6.8,0.7],[42.7,-6.6,-0.7],[40,2.6,0.05]]);
 crowd.slice(0,4).forEach((c,i)=>pointAt(c,V(40,1.6,-3.6),i%2?'Left':'Right'));
 camMove(t,6,V(40,4.8,9.6),V(40,3.6,8.0),V(40,0.8,-2.6),V(40,0.7,-3.0),50);shadowR=15});
shot(7,t=>{hideAll();duo(38.8,2.2,41.1,2.5,-0.45,2.6);idle(selam,t);idle(marco,t);face(marco,'shout');face(selam,'calm');wave(marco,t);
 camMove(t,7,V(42.3,1.9,6.4),V(41.9,1.8,5.6),V(40.1,1.0,0.9),V(40,0.95,0.7),42,0.025);shadowR=11;bangAt=headC(marco).add(V(0.32,0.55,0))});
shot(8,t=>{hideAll();duo(39.0,2.7,41.1,2.4,0.5,-0.65);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');selamTools(t,1);pointAt(marco,V(40,2.9,-3.6),'Left');
 camMove(t,8,V(40.5,3.2,9.6),V(40.3,2.9,8.4),V(40,1.1,-1.0),V(40,1.15,-1.4),46);shadowR=13;cardAt=['ROOF FIRST',305,108,'#ffe36b']});
shot(9,t=>{hideAll();duo(-2.4,1.9,2.5,1.7,0.4,-0.45);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');marcoCamera(t);
 camMove(t,9,V(0,7.6,4.8),V(0,6.4,3.4),V(0,-0.5,-3.8),V(0,-0.6,-3.9),46);shadowR=14;cardAt=['A PERFECT CROSS',300,92,'#ffe36b']});
shot(10,t=>{hideAll();duo(-1.6,1.5,0.95,1.9,-0.4,2.5);idle(selam,t);idle(marco,t);face(marco,'wide');face(selam,'grin');pointAt(marco,V(0,-0.2,-3.8),'Left');
 camMove(t,10,V(2.5,2.0,5.4),V(2.1,1.85,4.5),V(0.1,0.7,-0.8),V(0,0.6,-1.2),44);shadowR=12;bangAt=headC(marco).add(V(0.3,0.55,0))});
shot(11,t=>{hideAll();duo(39.0,2.6,41.1,2.3,0.5,-0.6);idle(selam,t);idle(marco,t);face(selam,'calm');face(marco,'wide');selamTools(t,0.7);
 camMove(t,11,V(40.6,2.5,8.6),V(40.4,2.35,7.7),V(40.05,1.05,0),V(40,1.0,-0.3),44);shadowR=11;cardAt=['NO UNDO',315,112,'#ff9a7a']});
shot(12,t=>{hideAll();duo(-1.15,2.3,1.0,2.3,0.75,-0.7);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'calm');pointAt(selam,V(-3.6,1.15,1.4));
 pil(t,[[-4.6,0.6,0.5],[4.5,0.8,-0.5]]);
 camMove(t,12,V(-0.4,2.0,7.2),V(-0.6,1.9,6.3),V(-0.7,0.9,0.6),V(-0.8,0.9,0.4),44);shadowR=11;cardAt=['KING LALIBELA',300,96,'#ffe36b']});
shot(13,t=>{hideAll();duo(-1.1,2.6,0.55,2.7,0.85,-1.15);idle(selam,t);idle(marco,t);face(marco,'wide');face(selam,'grin');pointAt(marco,V(-6.1,1.8,2.6),'Left');
 camMove(t,13,V(-2.6,2.0,7.8),V(-2.35,1.9,6.9),V(-0.6,1.0,1.2),V(-0.7,0.95,1.0),44);shadowR=11;bangAt=headC(marco).add(V(0.3,0.5,0))});
shot(14,t=>{hideAll();duo(-1.4,2.0,1.5,1.8,0.35,-0.5);idle(selam,t);idle(marco,t);face(selam,'calm');face(marco,'calm');wave(selam,t);
 pil(t,[[-4.0,0.7,0.5],[4.1,0.6,-0.5],[-5.5,-5,1.0]]);
 camMove(t,14,V(0.3,3.4,8.8),V(0.1,2.7,7.2),V(0,0.1,-2.6),V(0,0,-3.0),48);shadowR=14;cardAt=['800 YEARS',305,104,'#ffffff']});
shot(15,t=>{hideAll();duo(0.9,2.6,2.35,2.3,0.55,-0.75);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');pointAt(selam,V(3.6,0.85,2.9));
 camMove(t,15,V(3.2,2.9,8.4),V(3.0,2.6,7.4),V(1.9,0.75,1.4),V(2.0,0.7,1.2),45);shadowR=11;cardAt=['5 + 5 + 1',300,112,'#ffe36b']});
shot(16,t=>{hideAll();duo(-1.25,2.2,1.3,2.0,0.45,-0.5);idle(selam,t);idle(marco,t);face(marco,'wide');face(selam,'grin');
 pil(t,[[3.3,1.1,-0.35],[4.0,-0.9,-0.2,-0.35],[4.0,-2.4,-0.15,-1.35]]);
 camMove(t,16,V(1.2,2.8,7.4),V(0.9,2.4,6.2),V(0.6,-0.4,-2.8),V(0.5,-0.6,-3.2),47);shadowR=14});
shot(17,t=>{hideAll();duo(-1.2,2.2,1.25,2.0,0.5,-0.55);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');pointAt(selam,V(4.0,-1.6,-2.8));
 pil(t,[[3.35,1.0,-0.35],[4.0,-1.6,-0.15,-0.85]]);
 camMove(t,17,V(0.6,2.4,7.0),V(0.35,2.1,5.9),V(0.4,-0.5,-2.8),V(0.35,-0.65,-3.2),46);shadowR=13;cardAt=['ALL CARVED',305,104,'#ffe36b']});
shot(18,t=>{hideAll();duo(-41.4,-0.6,-38.7,-0.8,0.55,-0.6);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'wide');
 pil(t,[[-41.6,-4.6,0.15],[-38.5,-4.8,-0.15],[-42.6,-6.2,0.3],[-37.5,-6.4,-0.3]]);
 pilgrimStaff(crowd[0]);
 camMove(t,18,V(-40,2.4,5.8),V(-40,2.2,4.8),V(-40,1.2,-3.4),V(-40,1.25,-3.8),46);shadowR=12;cardAt=['100,000 PILGRIMS',300,88,'#ffe36b']});
shot(19,t=>{hideAll();duo(-41.3,-1.4,-38.8,-1.6,0.5,-0.6);idle(selam,t);idle(marco,t);face(marco,'grin');face(selam,'grin');wave(marco,t);
 pil(t,[[-42.4,-5.2,0.25],[-37.7,-5.4,-0.25],[-40,-6.6,0.05]]);
 pilgrimStaff(crowd[2]);
 camMove(t,19,V(-39.0,2.1,4.4),V(-39.25,2.0,3.6),V(-40.15,1.2,-2.8),V(-40.2,1.25,-3.1),44);shadowR=11});
shot(20,t=>{hideAll();duo(-0.9,3.1,0.95,2.9,0.3,-0.4);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'grin');pointAt(selam,V(0,-0.5,-3.8));marcoCamera(t);
 pil(t,[[-3.5,0.8,0.45],[3.6,0.7,-0.45]]);
 camMove(t,20,V(0.1,1.95,7.5),V(0,1.8,6.6),V(0,0.35,-1.9),V(0,0.25,-2.3),46);shadowR=13});
shot(21,t=>{hideAll();duo(-1.6,2.4,1.7,2.2,0.25,-0.35);idle(selam,t);idle(marco,t);face(selam,'grin');face(marco,'grin');wave(selam,t);wave(marco,t);
 pil(t,[[-4.1,1.0,0.45],[4.2,0.9,-0.45],[-5.6,-4.6,1.0],[5.7,-4.9,-1.0],[0,-10.7,0.05]]);
 camMove(t,21,V(0,3.2,10.8),V(0,4.6,13.2),V(0,-0.3,-3.2),V(0,-0.5,-3.8),50);shadowR=16;cardAt=['CARVED DOWNWARD',295,88,'#ffe36b']});
// overlay caption Anton
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['churches','carved','down','flat','rock','because','eleven','lalibela','ethiopia','stacked','solid','volcanic','trenches','pit','roof','first','windows','columns','floor','bete','giyorgis','perfect','cross','never','undone','king','new','jerusalem','probably','phases','five','tunnels','stairs','assembled','hundred','thousand','pilgrims','alive','hidden','waiting','below','subscribe','downward']);
function caption(t){let w=null,i=-1;for(let k=0;k<ALLW.length;k++)if(t>=ALLW[k].t-0.02){w=ALLW[k];i=k}
 if(!w)return;const nx=ALLW[i+1],end=nx?Math.min(nx.t-0.02,w.e+0.35):w.e+0.35;if(t>end)return;
 const txt=w.w.replace(/["“”]/g,'');const S=WW/1080,p=backOut((t-w.t+0.02)/0.12);
 og.save();og.translate(WW/2,HH*0.895);og.scale(S*(0.82+0.18*p),S*(0.82+0.18*p));
 og.font='104px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';
 const k=Math.min(1,840/og.measureText(txt).width);og.scale(k,k);og.lineWidth=22;og.strokeStyle='#000';og.strokeText(txt,0,0);
 og.fillStyle=KEYWORDS.has(txt.toLowerCase().replace(/[^a-z-]/g,''))?'#ffe14d':'#ffffff';og.fillText(txt,0,0);og.restore()}
function cardDraw(t){if(!cardAt)return;const[text,y,sz,colr]=cardAt;const S=WW/1080;og.save();og.translate(WW/2,y*S);og.scale(S,S);og.rotate(-0.03);
 og.font=`${sz}px Anton, sans-serif`;og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';og.lineWidth=sz*0.2;og.strokeStyle='#000';og.strokeText(text,0,0);og.fillStyle=colr;og.fillText(text,0,0);og.restore()}
function bangDraw(t){if(!bangAt)return;const p=bangAt.clone().project(camera);if(p.z>1)return;const x=(p.x+1)/2*WW,y=(1-p.y)/2*HH,S=WW/1080,s=1+0.08*Math.sin(t*30);
 og.save();og.translate(x,y);og.scale(S*s,S*s);og.font='120px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineWidth=18;og.strokeStyle='#000';og.strokeText('!',0,0);og.fillStyle='#ffe14d';og.fillText('!',0,0);og.restore()}

// ===== MANDAT 13Des 02:38 (Kondo): pembicara BESAR medium-closeup wajah/lip-sync utuh +
// kamera bergerak terus tanpa diam sedikit pun; whip/snap TANPA hold. Lapisan akhir kamera:
// dialog -> reframe ke pembicara (push-in/orbit/whip-orbit/snap-zoom, wajah ke kamera);
// narator -> gerakan desain shot (crane/ECU/dolly) + drift kontinu anti-plateau.
const CHARMAP={selam:selam,marco:marco},WHIPLI=[1, 7, 13, 16],SNAPLI=[2, 5, 8];
function applyMandate(t,li){
 const u=prog(t,li),eu=0.35*u+0.65*eio(u),sp=SPEAKER[li];
 if(sp!=='narr'&&CHARMAP[sp]&&CHARMAP[sp].root.visible){
  const c=CHARMAP[sp];c.root.updateMatrixWorld(true);
  const p=c.root.position.clone(),head=headC(c);
  const dir=camera.position.clone().sub(p);dir.y=0;
  if(dir.lengthSq()<0.01)dir.set(0,0,1);dir.normalize();
  let az=Math.atan2(dir.x,dir.z);const side=(li%2?1:-1);
  az+=side*0.10*(eu-0.5);
  let roll=0.012*Math.sin(u*Math.PI*2+li);
  const el=t-(li===0?0:L(li)-0.08);
  if(WHIPLI.includes(li)){const dur=(li<21?L(li+1)-0.08:DUR)-(li===0?0:L(li)-0.08);
   const w=ease((el-dur*0.38)/0.28);az+=side*0.85*(w-0.5);roll+=0.05*Math.sin(w*Math.PI);}
  let D=lerp(4.15,3.75,eu),fov=lerp(44,41.5,eu);
  if(SNAPLI.includes(li)){const s=ease(el/0.25);fov=lerp(52,39,s)-2.5*eu;D=lerp(4.35,3.85,eu);}
  const ty=p.y+(head.y-p.y)*0.62;
  const target=V(p.x,ty,p.z);
  const camY=lerp(p.y+1.15,p.y+1.32,eu);
  const pos=V(p.x+Math.sin(az)*D,camY,p.z+Math.cos(az)*D);
  c.root.rotation.y=Math.atan2(pos.x-p.x,pos.z-p.z);c.root.updateMatrixWorld(true);
  look(pos,target,fov,roll);
 }else{
  const right=V(1,0,0).applyQuaternion(camera.quaternion);right.y=0;
  if(right.lengthSq()<0.01)right.set(1,0,0);right.normalize();
  const drift=right.multiplyScalar(0.14*(eu-0.5));drift.y=0.05*(eu-0.5);
  const pos=camera.position.clone().add(drift);
  const tg=focus.clone().add(drift.clone().multiplyScalar(0.55));
  look(pos,tg,Math.max(28,camera.fov-1.2*eu),curRoll+0.008*Math.sin(u*Math.PI*2+li));
 }
}
window.__audit=t=>{let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;
 SHOTS[i].fn(t);director(t,i);applyMandate(t,i);
 camera.updateMatrixWorld(true);const li=i,sp=SPEAKER[li];let spk=null;
 if(sp!=='narr'&&CHARMAP[sp]&&CHARMAP[sp].root.visible){const c=CHARMAP[sp];c.root.updateMatrixWorld(true);
  const box=new THREE.Box3().setFromObject(c.root),pts=[];
  for(const x of[box.min.x,box.max.x])for(const y of[box.min.y,box.max.y])for(const z of[box.min.z,box.max.z]){
   const v=V(x,y,z).project(camera);pts.push([(v.x+1)/2,(1-v.y)/2]);}
  const head=headC(c),hr=0.3*c.root.scale.x;
  const right=V(1,0,0).applyQuaternion(camera.quaternion);
  const hp=[head.clone().addScaledVector(right,-hr),head.clone().addScaledVector(right,hr),
   head.clone().add(V(0,hr,0)),head.clone().add(V(0,-hr,0))].map(v=>{const q=v.project(camera);return[(q.x+1)/2,(1-q.y)/2];});
  spk={body_h:Math.max(...pts.map(p=>p[1]))-Math.min(...pts.map(p=>p[1])),
   body_y:[Math.min(...pts.map(p=>p[1])),Math.max(...pts.map(p=>p[1]))],
   face_w:Math.abs(hp[1][0]-hp[0][0]),
   face_x:[Math.min(hp[0][0],hp[1][0]),Math.max(hp[0][0],hp[1][0])],
   face_y:[Math.min(hp[2][1],hp[3][1]),Math.max(hp[2][1],hp[3][1])],
   head_y:head.y,box_h:box.max.y-box.min.y,head_pos:head.toArray(),root_pos:c.root.position.toArray(),root_ry:c.root.rotation.y,head_dir:c.head.getWorldDirection(new THREE.Vector3()).toArray()};}
 return{t,li,sp,pos:camera.position.toArray(),target:focus.toArray(),fov:camera.fov,roll:curRoll,spk};};

function render(t){let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);director(t,i);applyMandate(t,i);
 const li=lineAt(t),sp=SPEAKER[li];
 if(talking(li,t)){if(sp==='selam'&&selam.root.visible)face(selam,'talk');if(sp==='marco'&&marco.root.visible)face(marco,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 if(window.__flames)window.__flames.forEach((f,i)=>{f.scale.y=1.4+0.35*Math.sin(t*11+i*1.7)});
 const f=focus.clone();sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
