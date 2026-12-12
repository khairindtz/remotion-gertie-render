// Video 187 Göbekli Tepe — GAYA BARU+MANDAT+Harness2: rigged 3D expressive white heads,
// pear bodies, noodle limbs, mitten hands, two legs+shoes planted on rocky ground,
// T-pillar enclosure with carved fox/crane/vulture reliefs, realistic held props
// (stone hammer/flint, rope coil, grain basket, tape, shovel, clipboard),
// camera crane/hero/OTS/ECU-snap/whip/dolly-Dutch, temple/burial debate explicit.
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
const SPEAKER=["aylin", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr", "marco", "aylin", "narr"];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#87a8c0');
scene.fog=new THREE.Fog('#c4b49a',38,130);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#d8e6f2','#7a6248',1.75);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',3.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.80;U.uSat.value=1.2;U.uCon.value=1.22;U.uWarm.value=0.07;U.uVig.value=0.42;U.uTeal.value=0.04;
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
const aylin=SR.build({...base,jacket:'#0e7a7a',jacket2:'#0a5a5a',style:'tunic',details:['sash','belt'],beltCol:'#3a2416',pattern:['hstripes','#f2cf2c'],hat:'boonie',hatCol:'#c2185b'});
const marco=SR.build({...base,jacket:'#f2b81e',jacket2:'#c98f08',style:'tunic',details:['collar','belt'],beltCol:'#3a2416',pattern:['vest','#8e5a10'],hat:'cap',hatCol:'#a8321e'});
const elder=SR.build({...base,jacket:'#2e7a4a',jacket2:'#1e5a34',style:'tunic',details:['belt','collar'],beltCol:'#3a2416',pattern:['plaid','#f2cf2c'],hat:'cap',hatCol:'#2a5a8e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':'boonie',hatCol:['#2a65a8','#8e1b22','#2e7a4a'][i%3]}));
const ALL=[aylin,marco,elder,...crowd];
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
let seed=187;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
// hexagon salt crust texture (ref hexagons-dry.jpg: pale plates, raised crystal ridges)
const texHex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b5ac9a';g.fillRect(0,0,w,h);
 const R=64,dx=R*1.5,dy=R*Math.sqrt(3);
 for(let row=-1;row<6;row++)for(let col=-1;col<6;col++){const cx=col*dx,cy=row*dy+(col%2?dy/2:0);
  g.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;const px=cx+R*Math.cos(a),py=cy+R*Math.sin(a);k?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();
  g.fillStyle=['#c2b9a4','#b3a98f','#cbc2ac','#a89d84'][(row+col+12)%4];g.fill();
  g.strokeStyle='rgba(245,242,235,.95)';g.lineWidth=7;g.stroke();
  g.strokeStyle='rgba(120,108,88,.55)';g.lineWidth=2;g.stroke();}
 for(let i=0;i<900;i++){g.fillStyle=['rgba(255,255,255,.7)','rgba(150,138,115,.5)'][i%2];g.fillRect(rnd()*w,rnd()*h,3,3)}},9,9);
const texSaltBlock=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#ddd2ba';g.fillRect(0,0,w,h);
 for(let y=0;y<4;y++)for(let x=0;x<3;x++){g.fillStyle=['#e6dbc2','#d5c8a8','#efe4c8'][(x+y)%3];g.fillRect(x*86+3,y*64+3,80,58)}
 g.strokeStyle='rgba(130,112,84,.8)';g.lineWidth=4;for(let y=0;y<=4;y++){g.beginPath();g.moveTo(0,y*64);g.lineTo(w,y*64);g.stroke()}
 for(let i=0;i<500;i++){g.fillStyle='rgba(255,255,255,.6)';g.fillRect(rnd()*w,rnd()*h,3,2)}},3,2);
const texThatch=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#8a6a38';g.fillRect(0,0,w,h);
 for(let i=0;i<700;i++){g.strokeStyle=['rgba(190,150,80,.8)','rgba(110,82,42,.8)','rgba(220,180,105,.6)'][i%3];g.lineWidth=2;const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+4,y+22);g.stroke()}},4,2);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={hex:mat('#ffffff',1,0,texHex),saltBlock:mat('#ffffff',0.95,0,texSaltBlock),thatch:mat('#ffffff',1,0,texThatch),
 pale:mat('#d8cfb8',0.85),dark:mat('#24201e',0.85),white:mat('#e8e2d4',0.75),cream:mat('#d8cdb2',0.85),
 red:mat('#a8321e',0.6,0.35),orange:mat('#e07a1e',0.65,0.2),teal:mat('#0e7a7a',0.65),metal:mat('#8a9298',0.38,0.8),
 steel:mat('#5c646c',0.45,0.75),glass:new THREE.MeshStandardMaterial({color:'#9fc8d8',roughness:0.18,metalness:0.3,transparent:true,opacity:0.8}),
 winDark:mat('#22303c',0.35,0.4),snow:mat('#eef2f0',1),mud:mat('#5c4c38',1),wood:mat('#7a5230',0.92),wood2:mat('#96602f',0.9),
 leaf:mat('#2e5a3c',1),trunk:mat('#4a3826',1),pink:mat('#e86a92',0.8),mount:mat('#4a5a78',1),mount2:mat('#5c6a8a',1),
 gold:mat('#a87c22',0.45,0.8),solar:mat('#1c3a6e',0.35,0.6),
 brine:new THREE.MeshStandardMaterial({color:'#1e9a8a',emissive:'#0a6a5e',emissiveIntensity:0.9,roughness:0.3}),
 lamp:new THREE.MeshStandardMaterial({color:'#ffca6a',emissive:'#ff9a2a',emissiveIntensity:1.7,roughness:0.4})};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=16)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,18,13),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#26507c');gr.addColorStop(0.45,'#5a84a4');gr.addColorStop(0.78,'#e8a86a');gr.addColorStop(1,'#f7d29a');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 const sunBall=sph(3,new THREE.MeshBasicMaterial({color:'#ffe9b8',fog:false}),-48,26,-95,scene);sunBall.castShadow=false;}
// clouds (reflected in mirror) + distant Andes ridge, shared backdrop per set
function backdrop(parent){for(let i=0;i<9;i++){const cx=-26+i*6.5+(rnd()-0.5)*3,cy=11+rnd()*4.5,cz=-38-rnd()*16;
  for(let k=0;k<4;k++){const s=sph(1.3+rnd()*1.2,new THREE.MeshBasicMaterial({color:'#e6dfcd',fog:false}),cx+k*1.5-2.2,cy+(rnd()-0.5)*0.6,cz,parent);s.scale.y=0.36;s.castShadow=false}}
 for(let i=0;i<7;i++){const m=mesh(new THREE.ConeGeometry(7+rnd()*5,3.2+rnd()*2.2,5),i%2?M.mount:M.mount2,-30+i*10,1.2,-30-rnd()*6,parent);m.castShadow=false}
 const isl=mesh(new THREE.ConeGeometry(4.5,1.1,7),M.mount2,9,0.3,-24,parent);isl.castShadow=false;}
const ripples=[];
function ripple(parent,x,z,s=1){const r=mesh(new THREE.RingGeometry(0.42,0.5,28),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.5,side:THREE.DoubleSide,depthWrite:false}),x,0.045,z,parent);
 r.rotation.x=-Math.PI/2;r.castShadow=false;r.receiveShadow=false;r.renderOrder=4;ripples.push({m:r,s,ph:rnd()*6});return r}
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#8e2f1c';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}

// ---- Göbekli Tepe materials / textures (ref: pale limestone, sandy rubble floor, dry-stone walls) ----
const texStone=canvasTex(256,512,(g,w,h)=>{g.fillStyle='#cbb491';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=['rgba(160,130,92,.35)','rgba(232,214,178,.5)','rgba(120,96,64,.28)'][i%3];g.fillRect(rnd()*w,rnd()*h,3,2)}
 for(let i=0;i<26;i++){g.strokeStyle='rgba(110,88,58,.35)';g.lineWidth=1.5;g.beginPath();const x=rnd()*w,y=rnd()*h;g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*60,y+rnd()*70);g.stroke()}},1,1);
const texGround=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b08d5e';g.fillRect(0,0,w,h);
 for(let i=0;i<5200;i++){g.fillStyle=['rgba(140,108,68,.5)','rgba(205,172,120,.55)','rgba(96,74,46,.4)','rgba(230,205,160,.45)'][i%4];const s=2+rnd()*5;g.fillRect(rnd()*w,rnd()*h,s,s*0.7)}
 for(let i=0;i<130;i++){g.fillStyle='rgba(150,142,120,.8)';g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*9,3+rnd()*6,rnd()*3,0,7);g.fill()}},10,10);
const texWall=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#8a6f4c';g.fillRect(0,0,w,h);
 for(let row=0;row<6;row++)for(let col=0;col<7;col++){const x=col*74+(row%2)*34,y=row*43;
  g.fillStyle=['#b89a6e','#a5875c','#c7ab7c','#96754e'][(row+col)%4];
  g.beginPath();g.roundRect(x+3,y+3,68,37,10);g.fill();
  g.strokeStyle='rgba(70,52,32,.65)';g.lineWidth=3;g.stroke();
  for(let i=0;i<40;i++){g.fillStyle='rgba(90,68,42,.35)';g.fillRect(x+6+rnd()*60,y+6+rnd()*30,3,2)}}},4,1);
const texWeave=canvasTex(256,256,(g,w,h)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.fillStyle=(x+y)%2?'#a87c3e':'#c49a54';g.fillRect(x*16,y*16,16,16)}},3,2);
M.stone=mat('#ffffff',0.95,0,texStone);M.ground=mat('#ffffff',1,0,texGround);M.wall=mat('#ffffff',1,0,texWall);
M.weave=mat('#ffffff',0.95,0,texWeave);M.flint=mat('#7d6c58',0.55,0.1);M.rope=mat('#b99a62',1);
M.earth=mat('#8a6844',1);M.earth2=mat('#6e5234',1);M.grass=mat('#8a8a4e',1);M.wheat=mat('#d8a83c',0.9);
M.flame=new THREE.MeshStandardMaterial({color:'#ff9a2a',emissive:'#ff6a00',emissiveIntensity:2.2,roughness:0.5});
// relief canvas: incised animal + arms/belt (ref pillar43 + central fox pillar)
function reliefTex(animal){return canvasTex(256,512,(g,w,h)=>{g.fillStyle='#cdb694';g.fillRect(0,0,w,h);
 for(let i=0;i<1500;i++){g.fillStyle=['rgba(160,130,92,.3)','rgba(235,218,182,.45)'][i%2];g.fillRect(rnd()*w,rnd()*h,3,2)}
 g.strokeStyle='rgba(96,72,44,.95)';g.fillStyle='rgba(120,90,54,.55)';g.lineWidth=7;g.lineCap='round';g.lineJoin='round';
 // arms down sides + belt + hands (anthropomorphic pillar)
 g.beginPath();g.moveTo(28,60);g.lineTo(28,330);g.moveTo(228,60);g.lineTo(228,330);g.stroke();
 g.lineWidth=10;g.beginPath();g.moveTo(28,345);g.lineTo(228,345);g.stroke();
 g.lineWidth=6;for(const hx of[105,128,151]){g.beginPath();g.moveTo(hx,345);g.lineTo(hx,385);g.stroke()}
 g.beginPath();g.moveTo(128,385);g.lineTo(105,445);g.lineTo(151,445);g.closePath();g.stroke(); // fox-pelt loincloth
 g.lineWidth=8;
 if(animal==='fox'){g.beginPath();g.ellipse(128,205,72,34,0,0,7);g.fill();g.stroke();
  g.beginPath();g.moveTo(190,190);g.lineTo(228,172);g.lineTo(196,214);g.stroke(); // head/snout
  g.beginPath();g.moveTo(196,178);g.lineTo(190,150);g.lineTo(212,168);g.stroke(); // ear
  g.beginPath();g.moveTo(60,195);g.quadraticCurveTo(18,225,34,268);g.stroke(); // tail
  for(const lx of[88,112,150,172]){g.beginPath();g.moveTo(lx,232);g.lineTo(lx-6,292);g.stroke()}
  g.fillStyle='rgba(96,72,44,.95)';g.beginPath();g.arc(205,188,5,0,7);g.fill();}
 else if(animal==='crane'){g.beginPath();g.ellipse(118,215,58,30,-0.25,0,7);g.fill();g.stroke();
  g.beginPath();g.moveTo(165,195);g.quadraticCurveTo(205,150,198,105);g.lineTo(238,118);g.stroke(); // neck+beak
  g.beginPath();g.moveTo(80,200);g.quadraticCurveTo(40,165,58,235);g.stroke(); // wing
  for(const lx of[112,140]){g.beginPath();g.moveTo(lx,240);g.lineTo(lx,320);g.stroke()}}
 else if(animal==='vulture'){g.beginPath();g.ellipse(128,230,44,52,0,0,7);g.fill();g.stroke();
  g.beginPath();g.moveTo(95,205);g.quadraticCurveTo(30,150,22,95);g.quadraticCurveTo(80,120,112,175);g.stroke();
  g.beginPath();g.moveTo(161,205);g.quadraticCurveTo(226,150,234,95);g.quadraticCurveTo(176,120,144,175);g.stroke();
  g.beginPath();g.arc(128,158,20,0,7);g.stroke();g.beginPath();g.moveTo(142,168);g.lineTo(162,182);g.lineTo(140,186);g.stroke();
  g.beginPath();g.arc(128,285,17,0,7);g.stroke();}
 else if(animal==='boar'){g.beginPath();g.ellipse(125,215,76,40,0,0,7);g.fill();g.stroke();
  g.beginPath();g.moveTo(192,200);g.lineTo(232,218);g.lineTo(196,240);g.stroke();
  g.beginPath();g.moveTo(205,232);g.quadraticCurveTo(222,205,210,192);g.stroke(); // tusk
  for(let i=0;i<7;i++){g.beginPath();g.moveTo(70+i*18,182);g.lineTo(64+i*18,158);g.stroke()} // bristles
  for(const lx of[85,112,150,175]){g.beginPath();g.moveTo(lx,248);g.lineTo(lx,300);g.stroke()}}
 else{ // snake zigzag
  g.beginPath();g.moveTo(45,150);for(let i=0;i<6;i++)g.lineTo(45+(i+0.5)*28,150+(i%2?55:-15));g.stroke();
  g.beginPath();g.arc(222,140,14,0,7);g.stroke();
  g.beginPath();g.moveTo(45,255);for(let i=0;i<6;i++)g.lineTo(45+(i+0.5)*28,255+(i%2?-45:20));g.stroke();}
});}
const RELIEF={};for(const a of['fox','crane','vulture','boar','snake'])RELIEF[a]=mat('#ffffff',0.95,0,reliefTex(a));
// T-pillar: shaft + broad cap + relief face + pedestal (ref enclosure-central)
function pillar(parent,x,z,ry,h,animal){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 const w=h*0.24;
 box(w*1.9,0.28,w*1.5,M.stone,0,0.14,0,g); // pedestal slab
 const shaft=box(w,h*0.78,w*0.55,animal?RELIEF[animal]:M.stone,0,0.28+h*0.39,0,g);
 box(w*1.85,h*0.22,w*0.62,M.stone,0,0.28+h*0.78+h*0.11,0,g); // T cap
 // side faces plain stone strips so relief only on front
 box(w*0.06,h*0.78,w*0.57,M.stone,-w*0.53,0.28+h*0.39,0,g);
 box(w*0.06,h*0.78,w*0.57,M.stone,w*0.53,0.28+h*0.39,0,g);
 return g;}
function rubble(parent,n,rad){for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=2.2+rnd()*rad;
 const s=mesh(new THREE.IcosahedronGeometry(0.09+rnd()*0.22,0),M.stone,Math.cos(a)*r,0.08,Math.sin(a)*r-2.5,parent);
 s.scale.y=0.65;s.rotation.set(rnd()*3,rnd()*3,rnd()*3)}}
function grassTufts(parent,n,rad){for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=3+rnd()*rad;
 const x=Math.cos(a)*r,z=Math.sin(a)*r-3;
 for(let k=0;k<5;k++){const b=mesh(new THREE.ConeGeometry(0.035,0.42+rnd()*0.3,5),M.grass,x+(rnd()-0.5)*0.25,0.2,z+(rnd()-0.5)*0.25,parent);
  b.rotation.z=(rnd()-0.5)*0.5;b.castShadow=false}}}
function hills(parent){backdrop(parent);
 for(let i=0;i<5;i++){const m=mesh(new THREE.ConeGeometry(9+rnd()*6,2.4+rnd()*1.6,7),M.earth2,-26+i*13,0.6,-26-rnd()*8,parent);m.castShadow=false;m.scale.z=0.55}}
function groundDisc(parent){const fl=mesh(new THREE.CircleGeometry(36,48),M.ground,0,-0.02,-4,parent);fl.rotation.x=-Math.PI/2;fl.castShadow=false}
// SET A enclosure circle x0
const setA=new THREE.Group();scene.add(setA);
{hills(setA);groundDisc(setA);
 pillar(setA,-2.35,-6.6,0.12,5.2,'fox');pillar(setA,2.35,-6.6,-0.12,5.2,'crane');
 const animals=['vulture','boar','snake','fox','crane','boar','vulture'];
 for(let i=0;i<7;i++){const a=Math.PI*(0.08+i*0.14);const x=Math.cos(a)*8.6,z=-5.2-Math.sin(a)*5.6;
  pillar(setA,x,z,-a+Math.PI/2+(rnd()-0.5)*0.2,3.4+rnd()*0.7,animals[i]);}
 // dry-stone ring wall segments behind pillars
 for(let i=0;i<9;i++){const a=Math.PI*(0.04+i*0.115);const x=Math.cos(a)*9.6,z=-5.2-Math.sin(a)*6.4;
  const wseg=box(3.4,1.5,0.55,M.wall,x,0.75,z,setA);wseg.rotation.y=-a+Math.PI/2;}
 board('GOBEKLI TEPE',-4.6,2.9,-3.6,0.32,0.9,setA,'9600 BC');
 board('5.5 METRES',4.6,2.85,-3.7,-0.3,0.9,setA,'STONE GIANTS');
 rubble(setA,42,7.5);grassTufts(setA,26,9);
 // fire pit centre foreground-side
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const st=mesh(new THREE.IcosahedronGeometry(0.16,0),M.stone,3.4+Math.cos(a)*0.55,0.1,-1.9+Math.sin(a)*0.55,setA);st.scale.y=0.7}
 cyl(0.07,0.09,0.85,M.trunk,3.4,0.12,-1.9,setA,8).rotation.z=1.2;
 cyl(0.07,0.09,0.85,M.trunk,3.4,0.12,-1.9,setA,8).rotation.x=1.2;
 const fl1=mesh(new THREE.ConeGeometry(0.26,0.75,9),M.flame,3.4,0.5,-1.9,setA);fl1.castShadow=false;
}
// SET B quarry + sledge haul x-40
const setB=new THREE.Group();setB.position.x=-40;scene.add(setB);
{hills(setB);groundDisc(setB);
 // limestone quarry face with pillar outline cut
 box(13,4.6,1.4,M.stone,0,2.3,-7.5,setB);
 box(1.3,3.6,0.25,M.earth2,-3.4,1.9,-6.72,setB);box(2.4,0.8,0.25,M.earth2,-3.4,3.9,-6.72,setB); // T outline notch
 for(let i=0;i<6;i++)box(1.6+rnd(),0.9+rnd()*0.7,1.1,M.stone,-6+i*2.4,0.45,-5.6-rnd(),setB).rotation.y=rnd()*0.7;
 // pillar lying on timber sledge + log rollers + ropes
 const sled=new THREE.Group();sled.position.set(0.6,0,-3.4);sled.rotation.y=0.16;setB.add(sled);
 for(const dz of[-0.55,0.55]){const beam=cyl(0.11,0.13,5.6,M.trunk,0,0.32,dz,sled,9);beam.rotation.z=Math.PI/2}
 for(let i=0;i<6;i++){const log=cyl(0.14,0.14,1.9,M.wood2,-2.4+i*0.95,0.14,0,sled,9);log.rotation.x=Math.PI/2}
 box(4.6,0.85,1.15,RELIEF.fox,0,0.95,0,sled);box(1.1,0.85,1.9,M.stone,2.55,0.95,0,sled); // lying T pillar
 for(const rx of[-1.7,0,1.7]){const rp=mesh(new THREE.TorusGeometry(0.72,0.05,8,22),M.rope,rx,0.95,0,sled);rp.rotation.y=Math.PI/2;rp.scale.y=0.72}
 for(const rz of[-0.45,0.45]){const rope=cyl(0.04,0.04,4.6,M.rope,-4.6,0.75,rz,sled,7);rope.rotation.z=Math.PI/2-0.06}
 board('QUARRY',-4.8,2.9,-3.4,0.32,0.9,setB,'FLINT TOOLS');
 board('HUNDREDS OF HANDS',4.8,2.85,-3.5,-0.3,0.85,setB,'ROPES + TIMBER');
 rubble(setB,50,8);grassTufts(setB,18,9);
}
// SET C village + feast x+40
const setC=new THREE.Group();setC.position.x=40;scene.add(setC);
{hills(setC);groundDisc(setC);
 function roundHouse(x,z,r){const g=new THREE.Group();g.position.set(x,0,z);setC.add(g);
  cyl(r,r*1.05,1.7,M.wall,0,0.85,0,g,18);
  const roof=mesh(new THREE.ConeGeometry(r*1.25,1.25,18),M.thatch,0,2.3,0,g);
  box(0.72,1.25,0.1,M.wood,0,0.63,r*0.98,g);
  box(0.45,0.45,0.08,M.lamp,r*0.62,1.15,r*0.8,g).rotation.y=0.65;return g}
 roundHouse(-4.9,-5.4,1.9);roundHouse(4.9,-5.8,2.15);roundHouse(0.2,-8.2,1.6);
 // feast fire + grinding stone + grain baskets
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const st=mesh(new THREE.IcosahedronGeometry(0.18,0),M.stone,Math.cos(a)*0.75,0.1,-2.9+Math.sin(a)*0.75,setC);st.scale.y=0.7}
 cyl(0.08,0.1,1.0,M.trunk,0,0.14,-2.9,setC,8).rotation.z=1.25;
 cyl(0.08,0.1,1.0,M.trunk,0,0.14,-2.9,setC,8).rotation.x=1.25;
 const fl2=mesh(new THREE.ConeGeometry(0.34,0.95,9),M.flame,0,0.62,-2.9,setC);fl2.castShadow=false;
 const grind=box(1.15,0.32,0.75,M.stone,-2.7,0.2,-1.7,setC);grind.rotation.z=0.1;
 sph(0.24,M.wheat,-2.7,0.44,-1.7,setC).scale.y=0.45;
 const handStone=sph(0.19,M.flint,-2.35,0.46,-1.55,setC);handStone.scale.set(1.25,0.6,0.85);
 for(const [bx,bz] of[[2.6,-1.8],[3.35,-2.3],[-3.6,-2.5]]){
  cyl(0.34,0.26,0.55,M.weave,bx,0.28,bz,setC,14);
  for(let i=0;i<9;i++){const st=cyl(0.016,0.02,0.75,M.wheat,bx+(rnd()-0.5)*0.4,0.85,bz+(rnd()-0.5)*0.4,setC,5);st.rotation.z=(rnd()-0.5)*0.55;
   sph(0.055,M.wheat,bx+(rnd()-0.5)*0.5,1.22,bz+(rnd()-0.5)*0.5,setC).scale.y=1.9}}
 board('WILD WHEAT',-4.6,2.9,-3.3,0.32,0.9,setC,'BIG FEASTS');
 board('HOUSES + HEARTHS',4.6,2.85,-3.4,-0.3,0.85,setC,'PEOPLE LIVED HERE');
 rubble(setC,30,8);grassTufts(setC,34,9);
 // gazelle silhouette prop animal side
 const gz=new THREE.Group();gz.position.set(5.6,0,-2.2);gz.rotation.y=-0.7;setC.add(gz);
 const gb=sph(0.42,mat('#c49a62',0.9),0,0.95,0,gz);gb.scale.set(1.4,0.85,0.75);
 cyl(0.09,0.12,0.6,mat('#c49a62',0.9),0.55,1.35,0,gz,8).rotation.z=-0.6;
 sph(0.17,mat('#d8b078',0.9),0.82,1.62,0,gz).scale.set(1.35,0.85,0.8);
 for(const sd of[-1,1]){const horn=cyl(0.015,0.035,0.55,M.dark,0.74,1.95,sd*0.09,gz,6);horn.rotation.z=0.45}
 for(const [lx,lz] of[[0.38,0.16],[0.38,-0.16],[-0.38,0.16],[-0.38,-0.16]])cyl(0.035,0.045,0.95,mat('#b08752',0.9),lx,0.48,lz,gz,7);
}
// SET D buried mound + excavation debate x+80
const setD=new THREE.Group();setD.position.x=80;scene.add(setD);
{hills(setD);groundDisc(setD);
 const mound=sph(7.5,M.earth,0,-4.6,-8.5,setD);mound.scale.set(1.35,0.85,0.8);
 const mound2=sph(5.5,M.grass,-6.5,-3.4,-7.5,setD);mound2.scale.set(1.3,0.8,0.8);
 // trench layers cut into mound front
 box(7.5,0.55,0.7,M.earth2,0,3.05,-5.15,setD);
 box(7.5,0.55,0.7,mat('#a87f52',1),0,2.5,-5.15,setD);
 box(7.5,0.55,0.7,M.wall,0,1.95,-5.15,setD); // rubble/bone/flint fill layer
 box(7.5,0.55,0.7,M.earth,0,1.4,-5.15,setD);
 pillar(setD,-2.1,-4.55,0.1,3.1,'vulture');pillar(setD,2.1,-4.55,-0.1,3.1,'boar');
 // excavation grid strings + pegs
 for(let i=0;i<5;i++){const s=cyl(0.012,0.012,5.6,M.white,-2.8+i*1.4,0.55,-1.6,setD,5);s.rotation.x=Math.PI/2;s.castShadow=false}
 for(let i=0;i<4;i++){const s=cyl(0.012,0.012,5.6,M.white,0,0.55,-3.4+i*1.2,setD,5);s.rotation.z=Math.PI/2;s.castShadow=false}
 for(const [px,pz] of[[-2.8,-3.4],[2.8,-3.4],[-2.8,0.2],[2.8,0.2]])cyl(0.035,0.045,0.6,M.wood,px,0.3,pz,setD,7);
 // wheelbarrow + buckets
 const wb=new THREE.Group();wb.position.set(3.9,0,-1.7);wb.rotation.y=-0.5;setD.add(wb);
 box(1.15,0.42,0.72,M.teal,0,0.55,0,wb);sph(0.3,M.earth,0,0.78,0,wb).scale.y=0.55;
 const wheel=cyl(0.24,0.24,0.09,M.dark,0.68,0.24,0,wb,16);wheel.rotation.x=Math.PI/2;
 for(const sd of[-1,1]){const hd=cyl(0.03,0.03,0.85,M.wood,-0.85,0.5,sd*0.26,wb,7);hd.rotation.z=Math.PI/2-0.25;
  cyl(0.03,0.03,0.45,M.steel,-0.42,0.22,sd*0.26,wb,7)}
 for(const [bx,bz] of[[-3.8,-1.5],[-3.25,-2.1]])cyl(0.26,0.2,0.42,M.dark,bx,0.21,bz,setD,14);
 board('TEMPLE?',-4.7,2.95,-3.5,0.32,0.95,setD,'OR VILLAGE?');
 board('BURIED ON PURPOSE?',4.7,2.9,-3.6,-0.3,0.8,setD,'STILL DEBATED');
 rubble(setD,44,8);grassTufts(setD,30,9);
}
// held props — mitten at prop sides (real grip)
const hammer=new THREE.Group();scene.add(hammer);
{cyl(0.035,0.045,0.46,M.wood,0,-0.05,0,hammer,9);
 const hs=sph(0.115,M.flint,0,0.24,0,hammer);hs.scale.set(1.35,0.8,0.95);hs.rotation.z=0.3;
 const fl=sph(0.08,M.flint,0.2,0.18,0.08,hammer);fl.scale.set(1.2,0.55,0.8);}
const ropeCoil=new THREE.Group();scene.add(ropeCoil);
{for(let i=0;i<3;i++){const t=mesh(new THREE.TorusGeometry(0.3-i*0.035,0.055,9,26),M.rope,0,-0.12+i*0.13,0,ropeCoil);t.rotation.x=Math.PI/2}
 const tail=cyl(0.04,0.04,0.55,M.rope,0.34,-0.32,0.1,ropeCoil,7);tail.rotation.z=0.5;}
const grainBasket=new THREE.Group();scene.add(grainBasket);
{cyl(0.27,0.2,0.4,M.weave,0,0,0,grainBasket,16);
 const rim=mesh(new THREE.TorusGeometry(0.27,0.035,8,24),M.wood2,0,0.21,0,grainBasket);rim.rotation.x=Math.PI/2;
 for(let i=0;i<11;i++){const st=cyl(0.014,0.018,0.52,M.wheat,(rnd()-0.5)*0.34,0.38,(rnd()-0.5)*0.34,grainBasket,5);st.rotation.z=(rnd()-0.5)*0.6;
  sph(0.05,M.wheat,(rnd()-0.5)*0.42,0.64,(rnd()-0.5)*0.42,grainBasket).scale.y=1.9}}
const tape=new THREE.Group();scene.add(tape);
{box(0.26,0.26,0.12,mat('#f2cf2c',0.55),0,0,0,tape);
 cyl(0.1,0.1,0.16,M.dark,0,0,0,tape,16).rotation.x=Math.PI/2;
 box(0.06,0.7,0.02,mat('#e8e2c8',0.4,0.4),0.19,0.42,0,tape);
 for(let i=0;i<7;i++)box(0.045,0.02,0.012,M.dark,0.19,0.14+i*0.09,0.02,tape);}
const shovel=new THREE.Group();scene.add(shovel);
{cyl(0.04,0.045,1.05,M.wood,0,0.25,0,shovel,9);
 const blade=box(0.3,0.42,0.05,M.steel,0,-0.48,0,shovel);blade.rotation.x=0.12;
 const grip=mesh(new THREE.TorusGeometry(0.11,0.035,8,18),M.wood2,0,0.85,0,shovel);}
const clipboard=new THREE.Group();scene.add(clipboard);
box(0.36,0.5,0.04,M.wood2,0,0,0,clipboard);box(0.3,0.43,0.02,M.white,0,0,0.032,clipboard);box(0.15,0.06,0.05,M.metal,0,0.27,0.03,clipboard);
for(let i=0;i<4;i++)box(0.23,0.03,0.012,M.dark,0,0.13-i*0.1,0.045,clipboard);
const PROPS=[hammer,ropeCoil,grainBasket,tape,shovel,clipboard];
function holdProp(c,prop,dx=0,dy=1.18,dz=0.58,rz=0){prop.visible=true;const P=Lw(c,dx,dy,dz);prop.position.copy(P);prop.rotation.set(0,c.root.rotation.y,rz);
 const hw=prop===hammer?0.13:prop===ropeCoil?0.34:prop===grainBasket?0.3:prop===tape?0.2:prop===shovel?0.14:0.2;
 arm(c,'Left',P.clone().add(dirW(c,1,0,0).multiplyScalar(hw)),dirW(c,0.4,-1,0.4));
 arm(c,'Right',P.clone().add(dirW(c,-1,0,0).multiplyScalar(hw)),dirW(c,-0.4,-1,0.4))}
let focus=V(0,1,0),shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);focus=tg.clone()}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<33?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
function camMove(t,li,pa,pb,ta,tb,fov=44,roll=0,fovB=null){const u=eio(prog(t,li));look(vl(pa,pb,u),vl(ta,tb,u),fovB===null?fov:fov+(fovB-fov)*u,roll)}
function hideAll(){ALL.forEach(c=>{c.root.visible=false;c.root.position.set(0,-60,0)});bangAt=null;cardAt=null;PROPS.forEach(p=>p.visible=false)}
function duo(x1,z1,x2,z2,ry1,ry2){place(aylin,x1,z1,ry1);place(marco,x2,z2,ry2)}
function whipCam(t,li,pa,pb,ta,tb,roll=0.05){const u=prog(t,li);const w=u<0.35?0:u<0.63?ease((u-0.35)/0.28):1;
 const drift=V(Math.sin(u*Math.PI)*0.22,u*0.14,-u*0.3);
 look(vl(pa,pb,w).add(drift),vl(ta,tb,w).add(V(0,u*0.06,0)),44,w>0&&w<1?roll:0)}
// Shot plan: types cycle hero/OTS/ECU-snap/crane/whip/dolly-Dutch per mandat; sets A0 B-40 C40 D80
const SETOFF=[0,0,0,0,0,0,0,0,0,0,0,-40,-40,40,40,40,40,0,80,80,80,40,40,40,80,80,80,80,80,80,0,0,0,0];
const CARDS=[["6,000 YEARS BEFORE PYRAMIDS!",72,'#ffe36b'],['FARMERS MUST HAVE BUILT IT?',80,'#ffffff'],
 ['BECAUSE: BEFORE FARMING!',80,'#7fe8d8'],['GOBEKLI TEPE, TURKEY',84,'#ffe36b'],
 ['STONE PEOPLE?!',96,'#ffffff'],['ARMS, BELTS, HANDS',88,'#7fe8d8'],
 ['5.5 METRES TALL',92,'#ffe36b'],['TWO OF ME STACKED!',84,'#ffffff'],
 ['AROUND TEN TONNES',88,'#7fe8d8'],['FOXES, CRANES, VULTURES',76,'#ffe36b'],
 ['A STONE ZOO?!',96,'#ffffff'],['FLINT, ROPES, HUNDREDS OF HANDS',64,'#7fe8d8'],
 ['DRAGGED UPHILL TOGETHER',76,'#ffe36b'],['WHO FED THE WORKERS?',80,'#ffffff'],
 ['WILD WHEAT + BIG FEASTS',76,'#7fe8d8'],['GATHERING PUSHED FARMING?',76,'#ffe36b'],
 ['MONUMENT FIRST?',92,'#ffffff'],['ARCHAEOLOGISTS ARGUE',84,'#ff8a6a'],
 ['MONUMENTAL COMMUNAL BUILDINGS',62,'#7fe8d8'],["WORLD'S FIRST TEMPLE?",80,'#ffffff'],
 ['A LABEL, NOT PROOF',88,'#ff8a6a'],['HOUSES, HEARTHS, GRINDING',72,'#ffe36b'],
 ['PEOPLE LIVED HERE?!',84,'#ffffff'],['VILLAGE + RITUAL PLACE',80,'#7fe8d8'],
 ['20+ ENCLOSURES HIDDEN',80,'#ffe36b'],['MOSTLY UNEXCAVATED?',84,'#ffffff'],
 ['POTBELLY HILL KEEPS SECRETS',68,'#7fe8d8'],['FILLED: EARTH, RUBBLE, BONES',68,'#ffe36b'],
 ['BURIED ON PURPOSE?!',84,'#ffffff'],['OR SLOPE SLIDES + REPAIRS?',72,'#ff8a6a'],
 ['PRESERVED 11,000 YEARS',80,'#7fe8d8'],["HISTORY'S ORDER FLIPPED?",76,'#ffffff'],
 ['FIRST THE GATHERING',88,'#7fe8d8'],['THE HILL THAT FLIPPED HISTORY',64,'#ffe36b']];
const TYPES=['hero','ots','ecu','crane','whip','hero','ots','whip','hero','crane','ots','ecu','crane','whip','hero','ots','whip','dolly','crane','ots','ecu','crane','whip','hero','crane','ots','hero','ots','dolly','whip','crane','whip','hero','pullback'];
const PROPPLAN=[[hammer,clipboard],[clipboard,hammer],[hammer,clipboard],[tape,clipboard],[clipboard,tape],
 [tape,clipboard],[tape,hammer],[tape,clipboard],[ropeCoil,clipboard],[tape,clipboard],
 [clipboard,hammer],[hammer,ropeCoil],[ropeCoil,hammer],[grainBasket,clipboard],[grainBasket,hammer],
 [grainBasket,clipboard],[clipboard,grainBasket],[clipboard,hammer],[clipboard,tape],[tape,clipboard],
 [clipboard,shovel],[shovel,clipboard],[clipboard,grainBasket],[grainBasket,clipboard],[tape,shovel],
 [shovel,clipboard],[tape,clipboard],[shovel,clipboard],[clipboard,shovel],[clipboard,tape],
 [tape,clipboard],[clipboard,hammer],[grainBasket,clipboard],[grainBasket,hammer]];
for(let li=0;li<34;li++){
 shot(li,t=>{hideAll();const off=SETOFF[li],type=TYPES[li],sp=SPEAKER[li];
  const sway=Math.sin(t*1.7+li)*0.06;
  if(type==='crane'||type==='pullback'){
   duo(off-1.5,0.85,off+1.35,0.35,0.3,-0.5);
   place(elder,off+2.9,-0.7,-0.5);idle(elder,t);face(elder,li===33?'grin':'calm');
   crowd.slice(0,li===33?6:3).forEach((c,i)=>{place(c,off-4.1+i*1.35,-0.7-(i%2)*0.9,0.3);idle(c,t);face(c,li===33?'grin':'calm');if(li===33)wave(c,t+i*0.22)});
  }else if(type==='ots'){
   duo(off-1.2,-1.05,off+0.4,-0.2,0.5,-0.25);
   place(elder,off+2.1,-0.95,-0.55);idle(elder,t);face(elder,'calm');
  }else if(type==='ecu'){
   duo(off-0.55,-0.4,off+0.8,-1.05,0.55,-0.7);
   place(elder,off+2.2,-0.7,-0.5);idle(elder,t);face(elder,'wide');
  }else if(type==='whip'){
   duo(off-1.05,0.2,off+1.1,-0.4,0.55,-0.8);
   place(elder,off+2.3,-1.1,-0.5);idle(elder,t);face(elder,'wide');
  }else{
   duo(off-0.42+sway,0.55,off+0.95,-0.35,0.38,-0.55);
   place(elder,off+2.05,-1.05,-0.5);idle(elder,t);face(elder,li%5===0?'wide':'calm');
  }
  idle(aylin,t);idle(marco,t);
  face(aylin,sp==='aylin'?'grin':'calm');face(marco,sp==='marco'?'shout':'wide');
  if(li===20||li===29)face(aylin,'shout');
  const [pa,pb]=PROPPLAN[li];
  holdProp(aylin,pa,-0.18,0.92,0.52);holdProp(marco,pb,0.22,0.9,0.5);
  if(type==='whip'&&sp==='marco')wave(marco,t);
  if(li===33){wave(aylin,t);wave(elder,t+0.3)}
  if(sp==='marco'&&(type==='whip'||type==='ots'))bangAt=headC(marco).add(V(0.34,0.55,0));
  shadowR=type==='crane'||type==='pullback'?15:10;
  cardAt=[CARDS[li][0],290,CARDS[li][1],CARDS[li][2]];
  if(type==='hero')camMove(t,li,V(off+0.1,0.98,4.65),V(off+0.1,1.16,3.95),V(off+0.1,1.5,-2.1),V(off+0.12,1.56,-2.4),46);
  else if(type==='ots')camMove(t,li,V(off+1.85,1.78,3.8),V(off+1.3,1.64,3.0),V(off-0.35,1.56,-2.4),V(off-0.45,1.6,-2.8),43);
  else if(type==='ecu')camMove(t,li,V(off+1.1,2.0,4.05),V(off+0.8,1.88,3.15),V(off-0.4,1.52,-2.3),V(off-0.5,1.58,-2.7),42,0,33);
  else if(type==='crane')camMove(t,li,V(off,3.9,6.6),V(off,2.3,5.1),V(off,1.85,-3.2),V(off,1.9,-3.7),48);
  else if(type==='whip')whipCam(t,li,V(off-2.55,1.72,3.65),V(off+2.15,1.62,3.3),V(off-1.0,1.6,-2.0),V(off+0.8,1.6,-2.1),li%2?0.05:-0.05);
  else if(type==='dolly')camMove(t,li,V(off,2.55,7.4),V(off,3.45,8.9),V(off+0.1,1.68,-3.2),V(off+0.1,1.62,-3.7),50,0.05,36);
  else camMove(t,li,V(off,2.3,6.9),V(off,3.7,9.2),V(off,1.9,-3.4),V(off,1.82,-4.2),50,0,37);
 });
}

const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['stone','giants','thousand','years','before','pyramids','farmers','because','farming','pottery','metal','wheels','gobekli','tepe','turkey','t-shaped','pillars','people','arms','belts','hands','carved','tallest','metres','taller','tonnes','foxes','cranes','boars','snakes','vultures','limestone','zoo','flint','ropes','timber','hundreds','quarries','dragged','uphill','workers','wild','wheat','barley','gazelles','feasts','gathering','monument','archaeologists','argue','unesco','communal','ritual','temple','label','proof','houses','hearths','cereal','grinding','lived','village','twenty','enclosures','mound','excavated','potbelly','secrets','filled','earth','rubble','bones','buried','purpose','schmidt','slope','slides','repairs','preserve','eleven','history','flipped','farm','subscribe']);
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
 if(talking(li,t)){if(sp==='aylin'&&aylin.root.visible)face(aylin,'talk');if(sp==='marco'&&marco.root.visible)face(marco,'talk')}
 ALL.forEach(c=>{c.root.updateMatrixWorld(true);SR.updateLimbs(c)});
 M.flame.emissiveIntensity=2.0+0.45*Math.sin(t*9.0)+0.2*Math.sin(t*23.0);
 const f=focus.clone();sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=false;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
