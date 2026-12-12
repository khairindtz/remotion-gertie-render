// Video 185 Whisky War — GAYA BARU claude-3d-animated-shorts: rigged 3D white deadpan heads,
// pear bodies, noodle limbs, mitten hands, lit 3D sets, cinematic darker warm grade,
// Anton word-by-word burned captions. Hero Asta (Greenland/Denmark) vs doubter Cole (Canada)
// + Naja map keeper. TANPA Tommy/Raka. Bottles always SEALED, never drunk.
// Mandat 13 Des: benda realistis dipegang mitten, kaki dua+sepatu bot menapak+bayangan kontak,
// speaker besar jelas, kamera crane/hero/OTS/ECU-snap/whip/dolly-Dutch selalu bergerak.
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
const SPEAKER=['asta','cole','asta','narr','cole','asta','narr','cole','narr','cole','asta','narr','cole','asta','narr','cole','asta','narr','cole','asta','narr','cole','asta','narr','cole','asta','narr','cole','asta','narr','cole','asta','narr','narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#5a7a96');
scene.fog=new THREE.Fog('#7a94a8',34,120);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#cfe0ee','#6a5540',1.85);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',3.1);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=1.1;U.uSat.value=1.2;U.uCon.value=1.22;U.uWarm.value=0.08;U.uVig.value=0.44;U.uTeal.value=0.05;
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
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:1.18,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#1a1a22',flatCloth:true,noodle:true,mitten:true};
// Asta parka teal-merah Greenland, Cole parka merah Kanada, Naja parka ungu-kuning
const asta=SR.build({...base,jacket:'#0e7a7a',jacket2:'#0a5560',style:'tunic',details:['sash','belt'],beltCol:'#3a2416',pattern:['stripes','#e8e2d4'],hat:'cap',hatCol:'#c8102e'});
const cole=SR.build({...base,jacket:'#b02e24',jacket2:'#7e1f18',style:'tunic',details:['tie','vestBtn','hanky','belt'],tieCol:'#e8e2d4',beltCol:'#3a2416',pattern:['vest','#5e1610'],hat:'beret',hatCol:'#2a2a33'});
const naja=SR.build({...base,jacket:'#6a3a9a',jacket2:'#4a2870',style:'tunic',details:['sash','belt'],beltCol:'#3a2416',pattern:['dots','#f2cf2c'],hat:'cap',hatCol:'#f2cf2c',shoeCol:'#1a1a22'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const ALL=[asta,cole,naja,...crowd];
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
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
let seed=185;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const texRock=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#6e5a44';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=['rgba(84,66,48,.85)','rgba(150,124,94,.75)','rgba(190,196,198,.4)','rgba(58,44,32,.85)'][i%4];
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,8+rnd()*36,5+rnd()*18,rnd()*3,0,7);g.fill()}},6,6);
const texWood=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#7a5230';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=42){g.fillStyle=['#8a5e36','#6e4826','#96683c'][y/42%3];g.fillRect(0,y,w,40);g.fillStyle='rgba(40,24,12,.7)';g.fillRect(0,y+40,w,2)}},3,2);
const texIce=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#7fa3b5';g.fillRect(0,0,w,h);
 for(let i=0;i<260;i++){g.strokeStyle=['rgba(220,238,244,.65)','rgba(70,110,135,.6)','rgba(255,214,150,.35)'][i%3];g.lineWidth=2;
  g.beginPath();const y=rnd()*h;g.moveTo(rnd()*w,y);g.lineTo(rnd()*w,y+(rnd()-0.5)*30);g.stroke()}},8,8);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={rock:mat('#ffffff',1,0,texRock),rock2:mat('#6a655c',1),snow:mat('#b9c6ce',0.95),ice:mat('#ffffff',0.35,0.05,texIce),
 wood:mat('#ffffff',0.92,0,texWood),wood2:mat('#96602f',0.9),dark:mat('#24201e',0.85),white:mat('#e8e2d4',0.75),
 cream:mat('#d8cdb2',0.85),red:mat('#c8102e',0.7),metal:mat('#8a9298',0.4,0.75),brass:mat('#c9a227',0.35,0.8),
 glass:new THREE.MeshStandardMaterial({color:'#bfe8f2',roughness:0.15,metalness:0.2,transparent:true,opacity:0.7}),
 amber:new THREE.MeshStandardMaterial({color:'#8a4a12',roughness:0.18,metalness:0.1,transparent:true,opacity:0.92}),
 greenGlass:new THREE.MeshStandardMaterial({color:'#2e6a3a',roughness:0.18,metalness:0.1,transparent:true,opacity:0.92}),
 cork:mat('#c9a86a',0.95),rope:mat('#b89a62',1),mount:mat('#5a6a78',1),wall:mat('#7a5c42',0.95)};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=16)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,18,13),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#243e5c');gr.addColorStop(0.45,'#4a6e8e');gr.addColorStop(0.78,'#d88a52');gr.addColorStop(1,'#eebd8a');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 const sunBall=sph(3,new THREE.MeshBasicMaterial({color:'#ffe9b8',fog:false}),-48,24,-95,scene);sunBall.castShadow=false;}
const flags=[];
function flagTex(kind){return canvasTex(512,256,(g,w,h)=>{
 if(kind==='ca'){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#d80621';g.fillRect(0,0,w*0.25,h);g.fillRect(w*0.75,0,w*0.25,h);
  g.save();g.translate(w/2,h/2);g.fillStyle='#d80621';g.beginPath();
  const pts=[[0,-78],[16,-34],[52,-58],[38,-16],[78,-22],[46,8],[70,26],[30,26],[22,62],[6,34],[0,86],[-6,34],[-22,62],[-30,26],[-70,26],[-46,8],[-78,-22],[-38,-16],[-52,-58],[-16,-34]];
  pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.restore();}
 else{g.fillStyle='#c8102e';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(w*0.3,0,w*0.14,h);g.fillRect(0,h*0.42,w,h*0.16);}})}
function flagUnit(kind,parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.035,0.045,2.9,M.metal,0,1.45,0,g,10);sph(0.07,M.brass,0,2.95,0,g);
 const fl=mesh(new THREE.PlaneGeometry(1.35,0.68,12,4),new THREE.MeshStandardMaterial({map:flagTex(kind),roughness:0.85,side:THREE.DoubleSide}),0.7,2.55,0,g);
 fl.castShadow=true;flags.push(fl);return g}
function bottle(kind,parent,x=0,y=0,z=0,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const gm=kind==='w'?M.amber:M.greenGlass;
 cyl(0.16,0.17,0.62,gm,0,0,0,g,20);sph(0.16,gm,0,0.31,0,g).scale.y=0.55;
 cyl(0.055,0.1,0.34,gm,0,0.52,0,g,16);cyl(0.062,0.062,0.09,M.cork,0,0.72,0,g,14);
 const seal=cyl(0.07,0.07,0.07,M.red,0,0.66,0,g,14); // segel utuh, tidak dibuka
 const labTex=canvasTex(256,192,(gg,w,h)=>{gg.fillStyle='#f2e4c4';gg.fillRect(0,0,w,h);gg.strokeStyle='#8a4a12';gg.lineWidth=8;gg.strokeRect(8,8,w-16,h-16);
  gg.fillStyle='#5e2e0a';gg.textAlign='center';gg.font='52px Anton, sans-serif';gg.fillText(kind==='w'?'WHISKY':'SCHNAPPS',w/2,h/2-8);
  gg.font='30px Anton, sans-serif';gg.fillText('SEALED',w/2,h/2+44);});
 const lab=mesh(new THREE.CylinderGeometry(0.172,0.172,0.34,20,1,true,-0.9,1.8),new THREE.MeshStandardMaterial({map:labTex,roughness:0.8,side:THREE.DoubleSide}),0,-0.02,0,g);
 return g}
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#8e2f1c';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}
function rockPile(parent,x,z,s=1){for(let i=0;i<7;i++){const r=mesh(new THREE.DodecahedronGeometry(0.28*s*(1-i*0.08),0),i%2?M.rock2:M.rock,
 x+(rnd()-0.5)*0.5*s,0.16*s+i*0.2*s,z+(rnd()-0.5)*0.5*s,parent);r.rotation.set(rnd()*3,rnd()*3,rnd()*3)}}
function crate(parent,x,z,ry=0,s=1,y=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 box(0.78,0.58,0.58,M.wood2,0,0.29,0,g);box(0.84,0.09,0.64,M.wood,0,0.6,0,g);return g}
function mountains(parent){for(let i=0;i<7;i++){const x=-30+i*10,z=-36-(i%3)*6,hh=4.5+(i%4)*1.3;
 const c=mesh(new THREE.ConeGeometry(5.5,hh,7),M.mount,x,hh/2-1.2,z,parent);
 const cap=mesh(new THREE.ConeGeometry(2.1,hh*0.38,7),M.snow,x,hh-1.2-hh*0.19+hh*0.38/2,z,parent);cap.position.y=hh*0.81-1.2;}}
function islandSet(cx,variant){const g=new THREE.Group();g.position.x=cx;scene.add(g);
 const ice=mesh(new THREE.CircleGeometry(30,40),M.ice,0,-0.62,-8,g);ice.rotation.x=-Math.PI/2;ice.castShadow=false;
 const ground=mesh(new THREE.CircleGeometry(13,44),M.rock,0,-0.02,-3,g);ground.rotation.x=-Math.PI/2;
 for(let i=0;i<12;i++){const a=rnd()*6.28,rr=3.5+rnd()*7.5;
  const sn=mesh(new THREE.CircleGeometry(0.5+rnd()*1.1,14),M.snow,Math.cos(a)*rr,0.015,Math.sin(a)*rr*0.7-3,g);sn.rotation.x=-Math.PI/2;sn.castShadow=false}
 for(let i=0;i<18;i++){const a=rnd()*6.28,rr=3+rnd()*8;
  const r=mesh(new THREE.DodecahedronGeometry(0.16+rnd()*0.3,0),M.rock2,Math.cos(a)*rr,0.1,Math.sin(a)*rr*0.65-4.2,g);r.rotation.set(rnd()*3,rnd()*3,rnd()*3)}
 mountains(g);
 rockPile(g,0,-2.6,1.15); // cairn tengah
 bottle('w',g,-0.55,0.27,-2.15,0.72);bottle('s',g,0.55,0.27,-2.15,0.72);
 board(variant===2?'40% / 60%':'TARTUPALUK',-3.9,2.75,-3.4,0.35,0.9,g,variant===2?'RAVINE BORDER':'HANS ISLAND');
 board(variant===2?'SHARED ROCK':'WHISKY WAR',4.1,2.7,-3.5,-0.32,0.9,g,variant===2?'NO BATTLE':'NO SHOTS FIRED');
 crate(g,-3.4,-1.0,0.4);crate(g,3.8,-1.1,-0.3,0.9);
 cyl(0.3,0.3,0.85,mat('#a8321e',0.6,0.3),-4.3,0.43,-1.5,g,16);cyl(0.3,0.3,0.85,mat('#0e7a7a',0.6,0.3),4.6,0.43,-1.6,g,16);
 if(variant===2){for(let i=0;i<13;i++){const x=-2.6+i*0.44,z=-4.6+i*0.34;
   const st=mesh(new THREE.DodecahedronGeometry(0.17,0),M.white,x,0.1,z,g);st.rotation.set(rnd()*3,rnd()*3,0)}
  const line=box(5.6,0.05,0.16,M.red,0,0.06,-2.55,g);line.rotation.y=-0.66;}
 return g}
islandSet(0,1);islandSet(40,2);
// SET B diorama peta x-40
const mapSet=new THREE.Group();mapSet.position.x=-40;scene.add(mapSet);
{const fl=mesh(new THREE.CircleGeometry(16,40),M.ice,0,-0.55,-4,mapSet);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 mountains(mapSet);
 box(6.4,0.16,3.4,M.wood,0,0.62,-4.3,mapSet);
 for(const [lx,lz] of [[-2.9,-3.7],[2.9,-3.7],[-2.9,-0.9],[2.9,-0.9]])cyl(0.07,0.08,0.95,M.wood2,lx,0.48,lz,mapSet,9);
 const mapTex=canvasTex(1024,512,(g,w,h)=>{g.fillStyle='#8fb6c4';g.fillRect(0,0,w,h);
  g.fillStyle='#d8cdb2';g.beginPath();g.moveTo(0,0);g.lineTo(w*0.36,0);g.quadraticCurveTo(w*0.42,h*0.5,w*0.34,h);g.lineTo(0,h);g.closePath();g.fill();
  g.beginPath();g.moveTo(w,0);g.lineTo(w*0.66,0);g.quadraticCurveTo(w*0.6,h*0.5,w*0.68,h);g.lineTo(w,h);g.closePath();g.fill();
  g.fillStyle='#3a2e26';g.font='54px Anton, sans-serif';g.textAlign='center';g.fillText('CANADA',w*0.17,h*0.3);g.fillText('GREENLAND',w*0.84,h*0.3);
  g.strokeStyle='#c8102e';g.lineWidth=10;g.setLineDash([26,18]);g.beginPath();g.moveTo(w*0.51,20);g.lineTo(w*0.51,h*0.38);g.stroke();
  g.beginPath();g.moveTo(w*0.51,h*0.64);g.lineTo(w*0.51,h-20);g.stroke();g.setLineDash([]);
  g.fillStyle='#6a655c';g.beginPath();g.ellipse(w*0.51,h*0.51,58,40,0.4,0,7);g.fill();
  g.fillStyle='#8e2f1c';g.font='44px Anton, sans-serif';g.fillText('TARTUPALUK',w*0.51,h*0.51+96);
  g.fillStyle='#c8102e';g.font='40px Anton, sans-serif';g.fillText('GAP!',w*0.6,h*0.42);});
 const mp=mesh(new THREE.PlaneGeometry(6.1,3.1),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),0,1.05,-2.3,mapSet);
 mp.rotation.x=-Math.PI/2+0.62;mp.position.set(0,1.55,-4.3);
 rockPile(mapSet,0.1,-3.2,0.45);
 flagUnit('ca',mapSet,-2.5,1.05,-3.3,0.55);flagUnit('dk',mapSet,2.6,1.05,-3.3,0.55);
 board('1973: THE GAP',-4.4,2.8,-3.6,0.35,0.9,mapSet,'SEA BORDER');
 board('1.3 KM2 ROCK',4.5,2.75,-3.7,-0.32,0.9,mapSet,'KENNEDY CHANNEL');
 crate(mapSet,-4.0,-0.9,0.3);crate(mapSet,4.2,-1.0,-0.3,0.9);}
// SET D Ottawa x+80
const ottawa=new THREE.Group();ottawa.position.x=80;scene.add(ottawa);
{const fl=mesh(new THREE.PlaneGeometry(30,22),M.wood,0,-0.02,-4,ottawa);fl.rotation.x=-Math.PI/2;
 box(24,10,0.4,M.wall,0,4.4,-8.5,ottawa);
 for(let i=0;i<3;i++){box(3.2,4.4,0.18,M.dark,-6+i*6,4.6,-8.25,ottawa);
  box(2.8,4.0,0.1,new THREE.MeshStandardMaterial({color:'#a8c8dc',emissive:'#6a94b5',emissiveIntensity:0.55,roughness:0.3}),-6+i*6,4.6,-8.14,ottawa);
  box(0.14,4.0,0.12,M.dark,-6+i*6,4.6,-8.08,ottawa);box(2.8,0.14,0.12,M.dark,-6+i*6,4.6,-8.08,ottawa)}
 box(5.6,0.16,2.0,M.wood,0,0.98,-2.4,ottawa);
 for(const [lx,lz] of [[-2.55,-3.2],[2.55,-3.2],[-2.55,-1.6],[2.55,-1.6]])cyl(0.07,0.08,0.98,M.wood2,lx,0.49,lz,ottawa,9);
 box(1.5,0.05,1.05,M.white,-0.8,1.09,-2.4,ottawa);box(1.5,0.05,1.05,M.white,0.9,1.09,-2.4,ottawa);
 for(let i=0;i<5;i++){box(1.15,0.02,0.07,M.dark,-0.8,1.13,-2.75+i*0.18,ottawa);box(1.15,0.02,0.07,M.dark,0.9,1.13,-2.75+i*0.18,ottawa)}
 bottle('w',ottawa,-2.1,1.42,-2.5,0.95);bottle('s',ottawa,2.15,1.42,-2.5,0.95);
 flagUnit('ca',ottawa,-3.6,0,-3.4,0.8);flagUnit('dk',ottawa,3.7,0,-3.4,0.8);
 board('OTTAWA 2022',-4.6,2.9,-4.2,0.3,0.9,ottawa,'PEACE SIGNED');
 board('SEALED BOTTLES',4.7,2.85,-4.3,-0.3,0.9,ottawa,'EXCHANGED AGAIN');
 for(let i=0;i<4;i++){const lp=sph(0.14,new THREE.MeshStandardMaterial({color:'#ffca6a',emissive:'#ff9a2a',emissiveIntensity:1.8,roughness:0.4}),-4.5+i*3,3.4,-3.6,ottawa);
  cyl(0.025,0.025,1.6,M.dark,-4.5+i*3,4.4,-3.6,ottawa,7)}}
// held props
const flagCA=flagUnit('ca',scene,0,0,0,0.82),flagDK=flagUnit('dk',scene,0,0,0,0.82);
const bottleW=bottle('w',scene),bottleS=bottle('s',scene);
const mapScroll=new THREE.Group();scene.add(mapScroll);
{const mt=canvasTex(512,340,(g,w,h)=>{g.fillStyle='#8fb6c4';g.fillRect(0,0,w,h);g.fillStyle='#d8cdb2';
  g.fillRect(0,0,w*0.34,h);g.fillRect(w*0.68,0,w*0.32,h);g.fillStyle='#6a655c';
  g.beginPath();g.ellipse(w/2,h/2,52,36,0.4,0,7);g.fill();g.strokeStyle='#c8102e';g.lineWidth=9;
  g.beginPath();g.moveTo(w/2,10);g.lineTo(w/2,h-10);g.stroke();g.fillStyle='#8e2f1c';
  g.font='42px Anton, sans-serif';g.textAlign='center';g.fillText('40% | 60%',w/2,h-28);});
 box(0.95,0.66,0.04,M.cream,0,0,0,mapScroll);
 mesh(new THREE.PlaneGeometry(0.9,0.6),new THREE.MeshStandardMaterial({map:mt,roughness:0.85,side:THREE.DoubleSide}),0,0,0.03,mapScroll);
 cyl(0.035,0.035,0.72,M.wood2,-0.5,0,0,mapScroll,9);cyl(0.035,0.035,0.72,M.wood2,0.5,0,0,mapScroll,9);}
const pen=new THREE.Group();scene.add(pen);
{cyl(0.03,0.038,0.52,M.dark,0,0,0,pen,10);const tip=mesh(new THREE.ConeGeometry(0.032,0.14,10),M.brass,0,-0.33,0,pen);tip.rotation.x=Math.PI;
 cyl(0.04,0.04,0.08,M.red,0,0.29,0,pen,10);}
const binoc=new THREE.Group();scene.add(binoc);
{for(const sd of[-1,1]){cyl(0.09,0.105,0.34,M.dark,sd*0.11,0,0,binoc,14).rotation.x=Math.PI/2;
  cyl(0.085,0.085,0.03,M.glass,sd*0.11,0,0.18,binoc,14).rotation.x=Math.PI/2}
 box(0.14,0.07,0.2,M.dark,0,0.03,0,binoc);}
const note=new THREE.Group();scene.add(note);
{box(0.72,0.5,0.04,M.wood2,0,0,0,note);
 const nt=canvasTex(512,340,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.fillStyle='#8e2f1c';
  g.font='58px Anton, sans-serif';g.textAlign='center';g.fillText('WELCOME TO',w/2,h/2-52);
  g.fillText('THE DANISH',w/2,h/2+14);g.fillText('ISLAND',w/2,h/2+80);});
 mesh(new THREE.PlaneGeometry(0.66,0.44),new THREE.MeshStandardMaterial({map:nt,roughness:0.85,side:THREE.DoubleSide}),0,0,0.03,note);}
const PROPS=[flagCA,flagDK,bottleW,bottleS,mapScroll,pen,binoc,note];
function holdProp(c,prop,dx=0,dy=1.18,dz=0.58,rz=0){prop.visible=true;if(prop===bottleW||prop===bottleS)prop.scale.setScalar(0.62);const P=Lw(c,dx,dy,dz);prop.position.copy(P);prop.rotation.set(0,c.root.rotation.y,rz);
 const hw=(prop===bottleW||prop===bottleS)?0.13:prop===mapScroll?0.5:prop===note?0.38:prop===binoc?0.22:0.1;
 arm(c,'Left',P.clone().add(dirW(c,1,0,0).multiplyScalar(hw)),dirW(c,0.4,-1,0.4));
 arm(c,'Right',P.clone().add(dirW(c,-1,0,0).multiplyScalar(hw)),dirW(c,-0.4,-1,0.4))}
function holdFlag(c,prop,side=1){prop.visible=true;const P=Lw(c,side*0.52,0,0.34);prop.position.copy(P);prop.rotation.set(0,c.root.rotation.y+(side>0?Math.PI-0.15:0.15),0);
 arm(c,side>0?'Right':'Left',P.clone().add(V(0,1.05,0)),dirW(c,side*-0.5,-0.6,0.4));
 arm(c,side>0?'Left':'Right',P.clone().add(V(0,0.62,0)),dirW(c,side*0.5,-0.8,0.4))}
let focus=V(0,1,0),shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone()}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<33?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
function camMove(t,li,pa,pb,ta,tb,fov=44,roll=0,fovB=null){const u=eio(prog(t,li));look(vl(pa,pb,u),vl(ta,tb,u),fovB===null?fov:fov+(fovB-fov)*u,roll)}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;PROPS.forEach(p=>p.visible=false);
 scene.fog.color.set('#7a94a8');hemi.color.set('#cfe0ee');hemi.intensity=1.85}
function whipCam(t,li,cx){const u=prog(t,li);const w=u<0.35?0:u<0.63?ease((u-0.35)/0.28):1;
 const drift=V(Math.sin(u*Math.PI)*0.22,u*0.14,-u*0.3);
 look(vl(V(cx-1.9,1.75,3.7),V(cx+1.9,1.65,3.3),w).add(drift),vl(V(cx-0.4,1.58,-2.0),V(cx+0.5,1.58,-2.1),w).add(V(0,u*0.06,0)),44,w>0&&w<1?0.05:0)}
// cfg: [cx, cam, card, astaProp, coleProp, naja?, crowdN]
const CFG=[
[0,'hero','WHISKY WAR!','flagDK','flagCA',0,0],[0,'ots','','bottleS','binoc',0,0],[0,'ecu','BECAUSE: TWO OWNERS','bottleS','bottleW',0,0],
[0,'crane','TARTUPALUK','flagDK','flagCA',1,3],[0,'whip','NO CANNONS?!','bottleS','binoc',0,0],[0,'hero','INUIT HUNTERS','map','bottleW',1,0],
[-40,'crane','ONLY 1.3 KM2','map','binoc',1,0],[-40,'whip','POSTAGE STAMP!','map','bottleW',0,0],[-40,'ots','1973: THE GAP','pen','map',1,0],
[-40,'ecu','LEFT A GAP?','map','binoc',0,0],[-40,'hero','SAME COLD STONE','flagDK','flagCA',0,0],[0,'crane','1984: FLAG VISITS','flagDK','flagCA',0,3],
[0,'ots','CANADA: SEALED WHISKY','bottleS','flagCA',0,0],[0,'hero','DENMARK: SEALED SCHNAPPS','flagDK','bottleW',0,0],[0,'ecu','WELCOME NOTE','note','bottleW',0,0],
[0,'whip','A PRESENT?!','note','binoc',0,0],[0,'hero','A SERIOUS CLAIM','flagDK','bottleW',0,0],[0,'crane','NOBODY FIRED','flagDK','flagCA',1,4],
[0,'whip','ONE BOTTLE?!','bottleS','binoc',0,0],[0,'ecu','SEALED. NOT DRUNK.','bottleS','bottleW',0,0],[0,'crane','THE WHISKY WAR','flagDK','flagCA',1,4],
[0,'ots','SWAP THE FLAG?','bottleS','flagCA',0,0],[0,'hero','SWAP IT AGAIN','flagDK','bottleW',0,0],[-40,'crane','INUIT VOICES JOIN','map','bottleW',1,3],
[-40,'whip','BOTTLE RELAY?','map','binoc',1,0],[80,'hero','OTTAWA 2022','pen','bottleW',1,0],[40,'ots','RAVINE BORDER','map','pen',1,0],
[40,'whip','HALF AND HALF?','map','binoc',0,0],[40,'ecu','40% / 60%','map','bottleW',1,0],[40,'crane','INUIT ACCESS KEPT','flagDK','flagCA',1,3],
[40,'dutch','BORDER WITH EUROPE!','bottleS','binoc',0,0],[80,'hero','SEALED BOTTLES AGAIN','bottleS','bottleW',1,0],
[40,'crane','ONE SHARED ROCK','flagDK','flagCA',1,4],[40,'pull','FRIENDLIEST WAR EVER','bottleS','bottleW',1,6]];
const PROP={flagCA,flagDK,bottleW,bottleS,map:mapScroll,pen,binoc,note};
CFG.forEach((cfg,li)=>{const[cx,cam,card,pa,pc,hasNaja,crowdN]=cfg;
 shot(li,t=>{hideAll();if(cx===-40)hemi.intensity=1.42;if(cx===80)hemi.intensity=2.05;
  place(asta,cx-0.62,-0.25,0.32);place(cole,cx+0.68,-0.85,-0.55);idle(asta,t);idle(cole,t);
  const sp=SPEAKER[li];
  face(asta,sp==='asta'?'grin':'wide');face(cole,sp==='cole'?'smug':'wide');
  if(pa.startsWith('flag'))holdFlag(asta,PROP[pa],-1);else holdProp(asta,PROP[pa],0,pa.startsWith('bottle')?1.22:1.18,0.58);
  if(pc.startsWith('flag'))holdFlag(cole,PROP[pc],1);else holdProp(cole,PROP[pc],0,pc.startsWith('bottle')?1.22:1.12,0.56);
  if(hasNaja){place(naja,cx+1.75,-1.5,-0.5);idle(naja,t);face(naja,'grin');
   if(pa!=='map'&&pc!=='map')holdProp(naja,mapScroll,0,1.12,0.55);}
  for(let i=0;i<crowdN;i++){const c=crowd[i];place(c,cx-3.4+i*1.3,-1.7-(i%2)*0.8,0.15);idle(c,t);face(c,'grin');
   if(li===33)wave(c,t+i*0.22);}
  if(li===33){wave(asta,t);wave(cole,t+0.3);if(hasNaja)wave(naja,t+0.5);
   // re-grip bottles after wave would fight; keep bottles held instead of wave for leads
   holdProp(asta,bottleS,0,1.22,0.58);holdProp(cole,bottleW,0,1.22,0.56);}
  if(cam==='hero')camMove(t,li,V(cx+0.05,1.02,4.1),V(cx+0.05,1.2,3.4),V(cx+0.05,1.58,-2.2),V(cx+0.08,1.64,-2.5),46);
  else if(cam==='ots')camMove(t,li,V(cx+1.5,1.5,3.9),V(cx+1.25,1.6,3.15),V(cx-0.2,1.52,-2.0),V(cx-0.3,1.58,-2.3),43);
  else if(cam==='ecu')camMove(t,li,V(cx+1.15,1.95,4.0),V(cx+0.85,1.86,3.05),V(cx-0.35,1.42,-2.0),V(cx-0.45,1.48,-2.4),42,0,32);
  else if(cam==='crane')camMove(t,li,V(cx,3.6,6.4),V(cx,2.05,4.55),V(cx,1.68,-3.5),V(cx,1.74,-4.0),50);
  else if(cam==='whip'){whipCam(t,li,cx);bangAt=headC(cole).add(V(0.35,0.55,0));}
  else if(cam==='dutch')camMove(t,li,V(cx,2.9,7.9),V(cx,3.9,9.4),V(cx+0.1,1.7,-3.4),V(cx+0.1,1.65,-3.9),50,0.045,36);
  else camMove(t,li,V(cx,2.1,5.9),V(cx,3.2,8.2),V(cx,1.85,-3.2),V(cx,1.78,-4.0),50,0,37);
  shadowR=(cam==='crane'||cam==='dutch'||cam==='pull')?15:10;
  if(card)cardAt=[card,292,card.length>18?72:88,'#ffe36b'];
 });});
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['war','whisky','bottles','cannons','because','arctic','rock','owners','tartupaluk','hans','island','greenland','canada','frozen','inuit','hunters','kilometres','postage','stamp','snow','seventy-three','border','gap','claimed','stone','eighty-four','flag','visits','sealed','denmark','schnapps','welcome','danish','present','serious','claim','fired','invasion','bottle','drinks','decades','friendly','standoff','swap','sailed','voices','talks','talking','relay','ottawa','twenty-two','peace','ravine','forty','percent','sixty','access','movement','protected','europe','ministers','exchanged','battle','winner','shared','subscribe','friendliest']);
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
 if(talking(li,t)){if(sp==='asta'&&asta.root.visible)face(asta,'talk');if(sp==='cole'&&cole.root.visible)face(cole,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 flags.forEach((f,k)=>{const pos=f.geometry.attributes.position;
  for(let vi=0;vi<pos.count;vi++){const x=pos.getX(vi);pos.setZ(vi,Math.sin(t*6+k*1.7+x*4)*0.06*(x+0.67)/1.35)}
  pos.needsUpdate=true;f.geometry.computeVertexNormals();});
 const f=focus.clone();sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=false;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
