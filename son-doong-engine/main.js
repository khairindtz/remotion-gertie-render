// Video 203 Hang Son Doong — GAYA BARU+MANDAT+Harness2: rigged 3D expressive white heads,
// pear bodies, noodle limbs, mitten hands, two legs+shoes planted on sand/lab floor,
// jungle+clouds doline, giant passage, Garden of Edam, Great Wall calcite, entrance 1990/2009, Linh hero/Ben doubter/Mai guide (vars lina/marco/nia),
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
const SPEAKER=["lina", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr", "marco", "lina", "narr"];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#2a4a3a');
scene.fog=new THREE.Fog('#3a5a48',34,120);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#d8e6f2','#8a7258',2.0);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',2.8);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=1.1;U.uSat.value=1.04;U.uCon.value=1.24;U.uWarm.value=0.07;U.uVig.value=0.42;U.uTeal.value=0.04;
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
const lina=SR.build({...base,jacket:'#0e7a7a',jacket2:'#0a5a5a',style:'tunic',details:['sash','belt'],beltCol:'#3a2416',pattern:['hstripes','#f2cf2c'],hat:'boonie',hatCol:'#c2185b'});
const marco=SR.build({...base,jacket:'#f2b81e',jacket2:'#c98f08',style:'tunic',details:['collar','belt'],beltCol:'#3a2416',pattern:['vest','#8e5a10'],hat:'cap',hatCol:'#a8321e'});
const nia=SR.build({...base,jacket:'#2e7a4a',jacket2:'#1e5a34',style:'tunic',details:['belt','collar'],beltCol:'#3a2416',pattern:['plaid','#f2cf2c'],hat:'cap',hatCol:'#2a5a8e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':'boonie',hatCol:['#2a65a8','#8e1b22','#2e7a4a'][i%3]}));
const ALL=[lina,marco,nia,...crowd];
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
let seed=203;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2e6a5a');gr.addColorStop(0.45,'#5a9a72');gr.addColorStop(0.78,'#c8c88a');gr.addColorStop(1,'#e8b878');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 const sunBall=sph(3,new THREE.MeshBasicMaterial({color:'#ffe9b8',fog:false}),-48,26,-95,scene);sunBall.castShadow=false;}
// ---- Son Doong world (ref: Burka sunbeam+moss, DB1 limestone+stalagmites, doline scale jungle) ----
const ANIM=[];
const texLime=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b8a888';g.fillRect(0,0,w,h);
 for(let i=0;i<90;i++){g.fillStyle=['#c8b898','#a89878','#8a7a5c','#d8c8a8','#6e6248'][i%5];
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,20+rnd()*70,14+rnd()*44,rnd()*3,0,7);g.fill()}
 for(let x=0;x<w;x+=14){g.fillStyle=`rgba(90,72,48,${0.12+rnd()*0.25})`;g.fillRect(x+rnd()*6,0,3+rnd()*5,h)}
 for(let i=0;i<1400;i++){g.fillStyle=['rgba(255,244,214,.5)','rgba(60,48,32,.5)','rgba(120,140,80,.4)'][i%3];g.fillRect(rnd()*w,rnd()*h,3,2)}},6,3);
const texMoss=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#38602e';g.fillRect(0,0,w,h);
 for(let i=0;i<320;i++){g.fillStyle=['#477a38','#2e5426','#548a42','#24441e','#679c4c'][i%5];
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,12+rnd()*40,8+rnd()*24,rnd()*3,0,7);g.fill()}
 for(let i=0;i<2200;i++){g.strokeStyle=['rgba(160,220,120,.7)','rgba(30,70,26,.7)'][i%2];g.lineWidth=2;
  const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+3,y-9);g.stroke()}},10,10);
const texCalcite=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d8c096';g.fillRect(0,0,w,h);
 for(let x=0;x<w;x+=22){g.fillStyle=['#e8d4a8','#c8a878','#f0e0b8','#b89468'][(x/22)%4|0];g.fillRect(x,0,13,h)}
 for(let i=0;i<1000;i++){g.fillStyle='rgba(120,90,50,.35)';g.fillRect(rnd()*w,rnd()*h,4,3)}},4,2);
M.lime=mat('#ffffff',1,0,texLime);M.moss=mat('#ffffff',1,0,texMoss);M.calcite=mat('#ffffff',0.85,0.05,texCalcite);
M.limeDark=mat('#7a6c52',1);M.calciteCream=mat('#e8d4a8',0.8);M.calciteGold=mat('#c8a05c',0.75,0.1);
M.leafA=mat('#245c2e',1);M.leafB=mat('#35703a',1);M.leafC=mat('#4c8a44',1);M.fern=mat('#2c6e42',1);
M.cloud=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,opacity:0.82,emissive:'#fff2d8',emissiveIntensity:0.35});
M.river=new THREE.MeshStandardMaterial({color:'#2a9ab8',emissive:'#147a9a',emissiveIntensity:0.55,roughness:0.25,metalness:0.2});
M.foam=mat('#eef8f4',0.6);M.rope=mat('#e07a1e',0.85);M.pearl=mat('#f0e2c4',0.35,0.25);
M.caveDark=mat('#141210',1);M.fossil=mat('#e0d0ae',0.9);
M.beam=new THREE.MeshBasicMaterial({color:'#fff0c0',transparent:true,opacity:0.16,side:THREE.DoubleSide,depthWrite:false});
M.lanternGlow=new THREE.MeshStandardMaterial({color:'#ffca6a',emissive:'#ff9a2a',emissiveIntensity:2.4,roughness:0.4});
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#8e2f1c';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}
function tube(points,r,material,parent){const curve=new THREE.CatmullRomCurve3(points);
 return mesh(new THREE.TubeGeometry(curve,20,r,6),material,0,0,0,parent)}
function groundMoss(parent){const fl=mesh(new THREE.CircleGeometry(36,48),M.moss,0,-0.02,-4,parent);fl.rotation.x=-Math.PI/2;fl.castShadow=false}
function caveArch(parent,x,z,s=1,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 const arch=mesh(new THREE.TorusGeometry(6.2,1.5,10,28,Math.PI),M.lime,0,0.4,0,g);arch.scale.set(1.25,1.35,1);
 for(const sd of[-1,1]){const wall=box(3.2,9,2.2,M.lime,sd*7.6,3.4,-0.6,g);wall.rotation.z=sd*-0.12;
  const rock=mesh(new THREE.IcosahedronGeometry(1.7,0),M.limeDark,sd*6.4,0.8,0.6,g);rock.scale.y=0.75}
 for(let i=0;i<9;i++){const a=0.25+i*0.34,px=Math.cos(a)*7.4,py=Math.sin(a)*8.2+0.2;
  const st=mesh(new THREE.ConeGeometry(0.32+rnd()*0.25,1.6+rnd()*1.6,8),M.calciteCream,px,py-0.8,-0.3,g);st.rotation.x=Math.PI}
 const back=box(17,11,0.8,M.limeDark,0,4.4,-3.4,g);back.castShadow=false;
 const opening=sph(3.4,M.caveDark,0,3.1,-3.0,g);opening.scale.set(1.25,1.3,0.3);opening.castShadow=false;return g}
function tree(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 const tr=cyl(0.11,0.17,3.0,M.trunk,0,1.5,0,g,8);tr.rotation.z=(rnd()-0.5)*0.14;
 const cols=[M.leafA,M.leafB,M.leafC];
 for(let i=0;i<5;i++){const b=sph(0.55+rnd()*0.34,cols[i%3],(rnd()-0.5)*1.0,3.3+rnd()*0.9,(rnd()-0.5)*0.9,g);b.scale.y=0.82}
 for(let i=0;i<6;i++){const a=i/6*6.28;const f=mesh(new THREE.ConeGeometry(0.26,0.85,7),M.fern,Math.cos(a)*0.6,0.32,Math.sin(a)*0.6,g);
  f.rotation.z=Math.cos(a)*0.65;f.rotation.x=-Math.sin(a)*0.65}
 return g}
function forest(parent,n=11,zBase=-5.2){for(let i=0;i<n;i++){const x=-8.5+i*(17/Math.max(1,n-1))+(rnd()-0.5)*1.2;
  tree(parent,x,zBase-rnd()*2.6,0.85+rnd()*0.85)}
 for(let i=0;i<16;i++){const x=-8+rnd()*16,z=-1.8-rnd()*3.4;
  const f=mesh(new THREE.ConeGeometry(0.3,0.75+rnd()*0.45,7),i%2?M.fern:M.leafB,x,0.34,z,parent);f.rotation.z=(rnd()-0.5)*0.5;
  if(i%3===0){const r=mesh(new THREE.IcosahedronGeometry(0.4+rnd()*0.4,0),M.limeDark,x+0.7,0.24,z+0.4,parent);r.scale.y=0.62}}}
function cloudPuff(parent,x,y,z,s=1,phase=0){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 for(let i=0;i<6;i++){const p=sph(0.72+rnd()*0.55,M.cloud,(i-2.5)*0.8,(rnd()-0.5)*0.35,(rnd()-0.5)*0.6,g);
  p.scale.y=0.58;p.castShadow=false}
 ANIM.push(t=>{g.position.x=x+Math.sin(t*0.32+phase)*0.85;g.position.y=y+Math.sin(t*0.5+phase*2)*0.14});
 return g}
function sunbeam(parent,x,z,tilt=0.42){const b=mesh(new THREE.ConeGeometry(2.3,11,14,1,true),M.beam,x,5.2,z,parent);
 b.rotation.z=tilt;b.castShadow=false;b.receiveShadow=false;
 const dust=[];for(let i=0;i<20;i++){const d=sph(0.035,M.foam,x-2+rnd()*4,0.6+rnd()*6,z+(rnd()-0.5)*2,parent);d.castShadow=false;dust.push({m:d,ph:rnd()*6})}
 ANIM.push(t=>{dust.forEach(d=>{d.m.position.y=0.6+((t*0.35+d.ph)%6.2)})});return b}
function river(parent,x,z,ry=0,len=13){const g=new THREE.Group();g.position.set(x,0.03,z);g.rotation.y=ry;parent.add(g);
 const w=box(1.7,0.07,len,M.river,0,0,0,g);w.castShadow=false;
 const foam=[];for(let i=0;i<14;i++){const f=sph(0.16+rnd()*0.14,M.foam,(rnd()-0.5)*1.2,0.07,-len/2+rnd()*len,g);
  f.scale.y=0.35;f.castShadow=false;foam.push({m:f,z0:f.position.z})}
 for(let i=0;i<10;i++){const r=mesh(new THREE.IcosahedronGeometry(0.3+rnd()*0.3,0),M.limeDark,(i%2?1.05:-1.05),0.16,-len/2+i*len/9,g);r.scale.y=0.6}
 ANIM.push(t=>{foam.forEach((f,i)=>{f.m.position.z=-len/2+((f.z0+len/2+t*0.9+i*0.01)%len)})});return g}
function stalagmite(parent,x,z,h=3.4,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 let y=0,r=0.85;const n=6;for(let i=0;i<n;i++){const hh=h/n;const c=cyl(r*0.72,r,hh*1.25,i%2?M.calciteCream:M.calciteGold,(rnd()-0.5)*0.14,y+hh/2,(rnd()-0.5)*0.14,g,11);y+=hh*0.92;r*=0.8}
 sph(r*1.15,M.calciteCream,0,y+0.1,0,g).scale.y=0.8;
 for(let i=0;i<5;i++){const a=rnd()*6.28;const b=mesh(new THREE.ConeGeometry(0.24,0.9+rnd()*0.7,8),M.calciteGold,Math.cos(a)*0.95,0.4,Math.sin(a)*0.95,g)}
 return g}
function swifts(parent,phase=0){const birds=[];for(let i=0;i<6;i++){const g=new THREE.Group();parent.add(g);
  sph(0.11,M.caveDark,0,0,0,g).scale.set(1.7,0.7,0.8);
  for(const sd of[-1,1]){const w=box(0.62,0.035,0.2,M.caveDark,sd*0.36,0.05,0,g);w.rotation.z=sd*0.4}
  birds.push({g,ph:i*1.05+phase,r:3.2+i*0.55,h:5.4+(i%3)*0.8})}
 ANIM.push(t=>{birds.forEach(b=>{const a=t*0.55+b.ph;b.g.position.set(Math.cos(a)*b.r,b.h+Math.sin(t*1.3+b.ph)*0.35,-5.5+Math.sin(a)*1.6);
  b.g.rotation.y=-a;b.g.rotation.z=Math.sin(t*7+b.ph)*0.25})})}
// SET A Doline 1 x0 — hook: jungle + clouds + sunbeam inside cave
const setA=new THREE.Group();scene.add(setA);
{groundMoss(setA);caveArch(setA,0,-8.5,1.05);forest(setA,11,-5.4);river(setA,3.4,-3.6,0.5,11);
 cloudPuff(setA,-2.4,5.6,-6.2,1.25,0.4);cloudPuff(setA,2.8,6.4,-7.0,1.0,2.1);cloudPuff(setA,0.2,4.7,-5.2,0.8,4.0);
 sunbeam(setA,-1.2,-6.0,0.42);stalagmite(setA,-4.9,-4.6,3.2,1);stalagmite(setA,5.4,-5.2,2.4,0.85);
 swifts(setA,0.3);
 board('HANG SON DOONG',-2.3,2.85,-3.9,0.32,0.72,setA,'JUNGLE + CLOUDS?');
 board('DOLINE 1',2.3,2.8,-4.0,-0.3,0.72,setA,'WATCH OUT FOR DINOSAURS');}
// SET B giant passage x-40 — building + 747 scale, Hand of Dog, cave pearls
const setB=new THREE.Group();setB.position.x=-40;scene.add(setB);
{groundMoss(setB);caveArch(setB,0,-9.0,1.18);forest(setB,7,-6.4);
 // 40-storey building model inside passage (scale analogy)
 const bld=new THREE.Group();bld.position.set(-4.6,0,-6.6);setB.add(bld);
 box(1.7,6.4,1.7,mat('#8aa4b8',0.5,0.4),0,3.2,0,bld);
 for(let fy=0;fy<10;fy++)for(let fx=0;fx<3;fx++){const win=box(0.34,0.34,0.05,M.lanternGlow,-0.52+fx*0.52,0.55+fy*0.6,0.88,bld);win.castShadow=false}
 box(1.9,0.28,1.9,M.steel,0,6.55,0,bld);
 // Boeing 747 silhouette model (explorers' analogy)
 const plane=new THREE.Group();plane.position.set(3.6,5.6,-7.6);plane.rotation.y=-0.5;plane.rotation.z=0.06;setB.add(plane);
 const fus=cyl(0.42,0.42,4.6,M.white,0,0,0,plane,14);fus.rotation.z=Math.PI/2;
 sph(0.42,M.white,2.3,0,0,plane).scale.x=1.4;
 const wing=box(1.15,0.09,4.4,mat('#3f8de0',0.5,0.4),-0.1,-0.18,0,plane);wing.rotation.y=0.18;
 box(0.7,0.95,0.09,mat('#d8232a',0.55),-2.25,0.55,0,plane);
 box(0.55,0.08,1.7,mat('#3f8de0',0.5,0.4),-2.3,0.12,0,plane);
 for(const sd of[-1,1])for(const dx of[-0.35,0.45]){const eng=cyl(0.17,0.17,0.55,M.steel,dx,-0.48,sd*1.35,plane,10);eng.rotation.z=Math.PI/2}
 for(let i=0;i<8;i++)box(0.16,0.16,0.04,M.winDark,-1.5+i*0.42,0.16,0.42,plane);
 ANIM.push(t=>{plane.position.y=5.6+Math.sin(t*0.7)*0.18;plane.rotation.z=0.06+Math.sin(t*0.7)*0.02});
 stalagmite(setB,0.6,-5.6,4.6,1.15);stalagmite(setB,5.8,-4.8,2.6,0.9);
 for(let i=0;i<4;i++){const px=-2.6+i*1.75,pz=-2.7-(i%2)*0.7;
  const rim=mesh(new THREE.TorusGeometry(0.62,0.14,8,22),M.calciteCream,px,0.14,pz,setB);rim.rotation.x=Math.PI/2;
  const pool=cyl(0.58,0.58,0.08,M.river,px,0.1,pz,setB,20);pool.castShadow=false;
  for(let k=0;k<5;k++)sph(0.13+rnd()*0.07,M.pearl,px+(rnd()-0.5)*0.7,0.2,pz+(rnd()-0.5)*0.7,setB)}
 cloudPuff(setB,-1.6,6.6,-7.4,1.1,1.2);sunbeam(setB,1.8,-6.4,-0.35);
 board('200 METRES HIGH',-2.65,2.9,-3.9,0.32,0.8,setB,'40-STOREY BUILDING');
 board('HAND OF DOG',2.65,2.85,-4.0,-0.3,0.8,setB,'80M STALAGMITE');}
// SET C Garden of Edam + Great Wall x+40
const setC=new THREE.Group();setC.position.x=40;scene.add(setC);
{groundMoss(setC);caveArch(setC,-3.5,-8.8,0.95);forest(setC,10,-5.6);river(setC,-3.8,-3.4,-0.45,11);
 const wallG=new THREE.Group();wallG.position.set(4.9,0,-6.4);wallG.rotation.y=-0.28;setC.add(wallG);
 const wall=box(4.6,7.6,1.5,M.calcite,0,3.8,0,wallG);
 for(let i=0;i<7;i++){const fl=box(0.5,7.2,0.24,i%2?M.calciteCream:M.calciteGold,-1.9+i*0.64,3.6,0.82,wallG);fl.rotation.z=(rnd()-0.5)*0.05}
 for(let i=0;i<3;i++){tube([V(-1.3+i*1.3,7.5,0.95),V(-1.15+i*1.3,4.2,1.15),V(-1.35+i*1.3,0.5,1.0)],0.045,M.rope,wallG);
  for(let rI=0;rI<7;rI++)box(0.52,0.06,0.06,M.wood,-1.28+i*1.3,1.0+rI*0.92,1.08,wallG)}
 stalagmite(setC,-5.6,-4.4,2.8,0.9);
 cloudPuff(setC,-2.8,5.9,-6.6,1.15,2.8);cloudPuff(setC,1.6,6.8,-7.6,0.9,5.1);
 sunbeam(setC,-2.0,-6.2,0.38);swifts(setC,2.2);
 board('GARDEN OF EDAM',-2.65,2.85,-3.9,0.32,0.8,setC,'SECOND JUNGLE');
 board('GREAT WALL',2.65,2.8,-4.0,-0.3,0.8,setC,'90M CALCITE');}
// SET D entrance x+80 — 1990 found/lost, 2009 entered, fossils, callback
const setD=new THREE.Group();setD.position.x=80;scene.add(setD);
{groundMoss(setD);forest(setD,12,-6.0);
 const cliff=box(15,10,1.6,M.lime,0,4.6,-8.6,setD);cliff.castShadow=false;
 const mouth=sph(2.7,M.caveDark,0.4,2.5,-7.6,setD);mouth.scale.set(1.15,1.25,0.45);mouth.castShadow=false;
 const lip=mesh(new THREE.TorusGeometry(2.85,0.55,10,28),M.limeDark,0.4,2.55,-7.45,setD);lip.scale.set(1.12,1.22,1);
 for(let i=0;i<7;i++){const st=mesh(new THREE.ConeGeometry(0.26,1.2+rnd(),8),M.calciteCream,-2.0+i*0.75,5.1,-7.3,setD);st.rotation.x=Math.PI}
 cloudPuff(setD,0.4,3.4,-6.4,1.05,0.9);cloudPuff(setD,-3.4,5.8,-7.2,0.95,3.3);cloudPuff(setD,3.8,6.5,-7.8,1.1,5.6);
 river(setD,3.6,-3.8,0.55,10);sunbeam(setD,-1.6,-6.0,0.4);swifts(setD,4.1);
 // fossil wall panel with shell spirals
 const fw=new THREE.Group();fw.position.set(-5.2,0,-4.9);fw.rotation.y=0.42;setD.add(fw);
 box(2.5,3.1,0.35,M.lime,0,1.55,0,fw);
 for(let i=0;i<8;i++){const sp=mesh(new THREE.TorusGeometry(0.2+rnd()*0.14,0.075,7,18),M.fossil,-0.85+(i%4)*0.57,0.75+Math.floor(i/4)*1.25,0.24,fw)}
 stalagmite(setD,5.9,-4.9,3.0,0.95);
 board('1990: FOUND + LOST',-2.65,2.85,-3.9,0.32,0.8,setD,'HO KHANH');
 board('2009: ENTERED',2.65,2.8,-4.0,-0.3,0.8,setD,'LARGEST PASSAGE');}
// held props — mitten at prop sides (real grip)
const lantern=new THREE.Group();scene.add(lantern);lantern.userData.hw=0.13;lantern.scale.setScalar(0.58);
{cyl(0.2,0.23,0.09,M.steel,0,-0.3,0,lantern,14);
 const gl=cyl(0.155,0.17,0.42,M.lanternGlow,0,-0.03,0,lantern,14);gl.castShadow=false;
 cyl(0.2,0.16,0.14,M.red,0,0.25,0,lantern,14);
 const hd=mesh(new THREE.TorusGeometry(0.17,0.028,7,20,Math.PI),M.steel,0,0.32,0,lantern);
 for(let i=0;i<4;i++){const a=i/4*6.28;cyl(0.018,0.018,0.5,M.steel,Math.cos(a)*0.2,-0.03,Math.sin(a)*0.2,lantern,6)}}
const ropeCoil=new THREE.Group();scene.add(ropeCoil);ropeCoil.userData.hw=0.19;ropeCoil.scale.setScalar(0.72);
{for(let i=0;i<3;i++){const t=mesh(new THREE.TorusGeometry(0.26-i*0.035,0.062,8,26),M.rope,0,-0.14+i*0.14,0,ropeCoil);t.rotation.x=Math.PI/2}
 tube([V(0.24,0.16,0),V(0.48,-0.05,0.1),V(0.4,-0.42,0.16)],0.045,M.rope,ropeCoil);
 const carb=mesh(new THREE.TorusGeometry(0.11,0.03,7,18),M.metal,-0.3,0.28,0.05,ropeCoil);carb.scale.y=1.45}
const tape=new THREE.Group();scene.add(tape);tape.userData.hw=0.36;
{box(0.78,0.16,0.035,mat('#f2cf2c',0.55),0,0,0,tape);
 for(let i=0;i<9;i++)box(0.02,i%2?0.06:0.1,0.012,M.dark,-0.34+i*0.085,0.03,0.025,tape);
 box(0.2,0.2,0.12,M.red,-0.46,0,0,tape)}
const magnifier=new THREE.Group();scene.add(magnifier);magnifier.userData.hw=0.23;
{const ring=mesh(new THREE.TorusGeometry(0.23,0.035,9,30),M.gold,0,0.14,0,magnifier);
 const lens=mesh(new THREE.CircleGeometry(0.22,28),M.glass,0,0.14,0,magnifier);lens.castShadow=false;
 cyl(0.04,0.05,0.42,M.wood,0,-0.32,0,magnifier,9);}
const stalModel=new THREE.Group();scene.add(stalModel);stalModel.userData.hw=0.19;stalModel.scale.setScalar(0.8);
{cyl(0.3,0.36,0.09,M.limeDark,0,-0.42,0,stalModel,14);
 let y=-0.38,r=0.27;for(let i=0;i<5;i++){cyl(r*0.72,r,0.24,i%2?M.calciteCream:M.calciteGold,0,y+0.12,0,stalModel,11);y+=0.2;r*=0.8}
 sph(0.11,M.calciteCream,0,y+0.08,0,stalModel)}
const clipboard=new THREE.Group();scene.add(clipboard);clipboard.userData.hw=0.2;
box(0.36,0.5,0.04,M.wood2,0,0,0,clipboard);box(0.3,0.43,0.02,M.white,0,0,0.032,clipboard);box(0.15,0.06,0.05,M.metal,0,0.27,0.03,clipboard);
for(let i=0;i<4;i++)box(0.23,0.03,0.012,M.dark,0,0.13-i*0.1,0.045,clipboard);
const PROPS=[lantern,ropeCoil,tape,magnifier,stalModel,clipboard];
function holdProp(c,prop,dx=0,dy=1.18,dz=0.58,rz=0){prop.visible=true;const P=Lw(c,dx,dy,dz);prop.position.copy(P);prop.rotation.set(0,c.root.rotation.y,rz);
 const hw=prop.userData.hw||0.2;
 arm(c,'Left',P.clone().add(dirW(c,1,0,0).multiplyScalar(hw)),dirW(c,0.4,-1,0.4));
 arm(c,'Right',P.clone().add(dirW(c,-1,0,0).multiplyScalar(hw)),dirW(c,-0.4,-1,0.4))}
let focus=V(0,1,0),shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);focus=tg.clone()}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<33?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
function camMove(t,li,pa,pb,ta,tb,fov=44,roll=0,fovB=null){const u=eio(prog(t,li));look(vl(pa,pb,u),vl(ta,tb,u),fovB===null?fov:fov+(fovB-fov)*u,roll)}
function hideAll(){ALL.forEach(c=>{c.root.visible=false;c.root.position.set(0,-60,0)});bangAt=null;cardAt=null;PROPS.forEach(p=>p.visible=false)}
function duo(x1,z1,x2,z2,ry1,ry2){place(lina,x1,z1,ry1);place(marco,x2,z2,ry2)}
function whipCam(t,li,pa,pb,ta,tb,roll=0.05){const u=prog(t,li);const w=u<0.35?0:u<0.63?ease((u-0.35)/0.28):1;
 const drift=V(Math.sin(u*Math.PI)*0.22,u*0.14,-u*0.3);
 look(vl(pa,pb,w).add(drift),vl(ta,tb,w).add(V(0,u*0.06,0)),44,w>0&&w<1?roll:0)}
// Shot plan: types cycle hero/OTS/ECU-snap/crane/whip/dolly-Dutch per mandat; sets A0 B-40 C40 D80
const SETOFF=[0, 0, 0, 0, 0, -40, -40, -40, -40, -40, -40, -40, 0, 0, 0, 0, 0, 0, 40, 40, 40, -40, -40, -40, 40, 40, 40, 80, 80, 80, 80, 80, 80, 80];
const CARDS=[["JUNGLE + CLOUDS INSIDE!", 64, "#7fe8a8"], ["CLOUDS UNDERGROUND?!", 66, "#ffffff"], ["BECAUSE: ROOF COLLAPSED!", 58, "#ffe36b"], ["HANG SON DOONG", 82, "#7fe8a8"], ["HOW LARGE?!", 88, "#ffffff"], ["9 KM LONG, 200M HIGH", 62, "#ffe36b"], ["40-STOREY BUILDING!", 62, "#7fe8a8"], ["SKYSCRAPER IN A CAVE?!", 58, "#ffffff"], ["A BOEING 747?!", 80, "#ffe36b"], ["RIVERS CARVED IT", 76, "#7fe8a8"], ["RIVERS DID THAT?", 76, "#ffffff"], ["TWO RIVERS INSIDE", 72, "#ffe36b"], ["TWO GIANT SKYLIGHTS", 64, "#7fe8a8"], ["JUNGLE MOVED IN?", 74, "#ffffff"], ["TREES 30 METRES TALL", 62, "#ffe36b"], ["WATCH OUT FOR DINOSAURS", 54, "#7fe8a8"], ["DINOSAURS?!", 90, "#ffffff"], ["NO DINOSAURS. MIST + SWIFTS", 52, "#ffe36b"], ["GARDEN OF EDAM", 80, "#7fe8a8"], ["CAVES MAKE WEATHER?!", 60, "#ffffff"], ["CLOUDS NEAR THE CEILING", 58, "#ffe36b"], ["80M STALAGMITES", 74, "#7fe8a8"], ["DRIPPING STONE?!", 78, "#ffffff"], ["HAND OF DOG", 88, "#ffe36b"], ["90M CALCITE WALL", 74, "#7fe8a8"], ["A WALL IN A CAVE?", 72, "#ffffff"], ["GREAT WALL OF VIETNAM", 58, "#ffe36b"], ["FOUND 1990, THEN LOST", 60, "#7fe8a8"], ["LOST THE BIGGEST CAVE?!", 54, "#ffffff"], ["ENTERED IN 2009", 78, "#ffe36b"], ["FOSSILS + BLIND FISH", 64, "#7fe8a8"], ["A WORLD UNDERGROUND?", 60, "#ffffff"], ["A WORLD INSIDE A MOUNTAIN", 52, "#ffe36b"], ["THE CAVE WITH CLOUDS", 62, "#7fe8a8"]];
const TYPES=["hero", "ots", "ecu", "crane", "whip", "hero", "ots", "whip", "hero", "crane", "ots", "ecu", "crane", "whip", "hero", "ots", "whip", "hero", "crane", "dolly", "hero", "ots", "ecu", "whip", "hero", "ots", "crane", "whip", "hero", "ots", "ecu", "crane", "whip", "pullback"];
const PROPPLAN=[[lantern,clipboard],
 [clipboard,lantern],
 [lantern,tape],
 [tape,clipboard],
 [clipboard,magnifier],
 [tape,clipboard],
 [tape,clipboard],
 [clipboard,tape],
 [lantern,clipboard],
 [stalModel,clipboard],
 [clipboard,stalModel],
 [lantern,ropeCoil],
 [lantern,clipboard],
 [clipboard,lantern],
 [lantern,tape],
 [clipboard,lantern],
 [clipboard,magnifier],
 [lantern,clipboard],
 [lantern,ropeCoil],
 [clipboard,lantern],
 [lantern,clipboard],
 [stalModel,clipboard],
 [clipboard,stalModel],
 [stalModel,lantern],
 [ropeCoil,clipboard],
 [clipboard,ropeCoil],
 [ropeCoil,lantern],
 [lantern,clipboard],
 [clipboard,lantern],
 [lantern,tape],
 [magnifier,clipboard],
 [clipboard,lantern],
 [lantern,ropeCoil],
 [lantern,clipboard]];
for(let li=0;li<34;li++){
 shot(li,t=>{hideAll();const off=SETOFF[li],type=TYPES[li],sp=SPEAKER[li];
  const sway=Math.sin(t*1.7+li)*0.06;
  if(type==='crane'||type==='pullback'){
   duo(off-1.35,1.45,off+1.2,1.0,0.3,-0.5);
   place(nia,off+2.9,-0.7,-0.5);idle(nia,t);face(nia,li===33?'grin':'calm');
   crowd.slice(0,li===33?6:3).forEach((c,i)=>{place(c,off-4.1+i*1.35,-0.7-(i%2)*0.9,0.3);idle(c,t);face(c,li===33?'grin':'calm');if(li===33)wave(c,t+i*0.22)});
  }else if(type==='ots'){
   duo(off-1.2,-1.05,off+0.4,-0.2,0.5,-0.25);
   place(nia,off+2.1,-0.95,-0.55);idle(nia,t);face(nia,'calm');
  }else if(type==='ecu'){
   duo(off-0.55,-0.4,off+0.8,-1.05,0.55,-0.7);
   place(nia,off+2.2,-0.7,-0.5);idle(nia,t);face(nia,'wide');
  }else if(type==='whip'){
   duo(off-0.95,0.5,off+0.95,-0.05,0.55,-0.8);
   place(nia,off+2.3,-1.1,-0.5);idle(nia,t);face(nia,'wide');
  }else{
   duo(off-0.12+sway,0.55,off+1.05,-0.35,0.38,-0.55);
   place(nia,off+2.05,-1.05,-0.5);idle(nia,t);face(nia,li%5===0?'wide':'calm');
  }
  idle(lina,t);idle(marco,t);
  face(lina,sp==='lina'?'grin':'calm');face(marco,sp==='marco'?'shout':'wide');
  if(li===17||li===20)face(lina,'shout');
  const [pa,pb]=PROPPLAN[li];
  holdProp(lina,pa,-0.18,0.92,0.52);holdProp(marco,pb,0.22,0.9,0.5);
  if(type==='whip'&&sp==='marco')wave(marco,t);
  if(li===33){wave(lina,t);wave(nia,t+0.3)}
  if(sp==='marco'&&(type==='whip'||type==='ots'))bangAt=headC(marco).add(V(0.34,0.55,0));
  shadowR=type==='crane'||type==='pullback'?15:10;
  cardAt=[CARDS[li][0],290,CARDS[li][1],CARDS[li][2]];
  if(type==='hero')camMove(t,li,V(off+0.1,0.98,4.65),V(off+0.1,1.16,3.95),V(off+0.1,1.5,-2.1),V(off+0.12,1.56,-2.4),46);
  else if(type==='ots')camMove(t,li,V(off+1.85,1.78,3.8),V(off+1.3,1.64,3.0),V(off-0.35,1.56,-2.4),V(off-0.45,1.6,-2.8),43);
  else if(type==='ecu')camMove(t,li,V(off+1.1,2.0,4.05),V(off+0.8,1.88,3.15),V(off-0.4,1.52,-2.3),V(off-0.5,1.58,-2.7),42,0,33);
  else if(type==='crane')camMove(t,li,V(off,3.5,5.9),V(off,2.15,4.7),V(off,1.75,-3.0),V(off,1.82,-3.4),48);
  else if(type==='whip')whipCam(t,li,V(off-2.15,1.72,3.45),V(off+1.45,1.62,3.35),V(off-0.8,1.6,-1.8),V(off+0.75,1.6,-1.7),li%2?0.05:-0.05);
  else if(type==='dolly')camMove(t,li,V(off,2.55,7.4),V(off,3.45,8.9),V(off+0.1,1.68,-3.2),V(off+0.1,1.62,-3.7),50,0.05,36);
  else camMove(t,li,V(off,2.3,6.9),V(off,3.7,9.2),V(off,1.9,-3.4),V(off,1.82,-4.2),50,0,37);
 });
}

const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(["again", "air", "all", "almost", "among", "and", "another", "are", "because", "biggest", "blind", "blocks", "boeing", "building", "built", "calcite", "called", "can", "cannot", "carved", "cave", "caves", "ceiling", "climbers", "clouds", "collapsed", "cool", "dark", "darkness", "did", "dinosaurs", "dog", "doline", "dolines", "doong", "dripping", "earth", "edam", "eighty", "end", "enough", "entrance", "ever", "explorers", "far", "ferns", "first", "fish", "five", "flow", "for", "forest", "form", "forty-seven", "forty-storey", "fossils", "found", "garden", "giant", "great", "grow", "guide", "hand", "hang", "has", "hide", "high", "hole", "holes", "how", "hundred", "inside", "its", "joking", "jungle", "just", "khanh", "khe", "kilometres", "known", "large", "largest", "led", "light", "like", "limestone", "local", "long", "lost", "make", "meet", "meets", "metres", "million", "mist", "mountain", "moved", "named", "nature", "near", "need", "nine", "nineteen", "ninety", "ninety-metre", "now", "one", "opened", "out", "over", "own", "palms", "pass", "passage", "pearls", "places", "pour", "rain", "rao", "reach", "river", "rivers", "rock", "roof", "ropes", "say", "second", "seven", "share", "shelters", "skylights", "skyscraper", "son", "stalagmites", "still", "stone", "subscribe", "sunlight", "surveyed", "swifts", "tall", "tallest", "that", "the", "then", "thirty", "this", "thousand", "through", "thuong", "today", "tower", "trees", "tunnel", "two", "under", "underground", "vietnam", "wall", "warm", "watch", "weak", "weather", "wet", "where", "wide", "with", "world", "years", "yes", "you"]);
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
 if(talking(li,t)){if(sp==='lina'&&lina.root.visible)face(lina,'talk');if(sp==='marco'&&marco.root.visible)face(marco,'talk')}
 ALL.forEach(c=>{c.root.updateMatrixWorld(true);SR.updateLimbs(c)});
 ANIM.forEach(fn=>fn(t));
 const f=focus.clone();sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=false;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
