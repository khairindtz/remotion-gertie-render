// Video 177 Waitomo Glowworm — GAYA BARU+MANDAT: rigged 3D white deadpan, pear, noodle, mitten,
// dua kaki+sepatu, benda realistis grip benar, kamera crane/hero/OTS/ECU snap/whip/dolly Dutch. TANPA Tommy/Raka.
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
const SPEAKER=['elias','cur','elias','elias','cur','narr','narr','cur','elias','narr','cur','elias','narr','cur','elias','narr','cur','elias','narr','cur','elias','narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#2e3d3a');
scene.fog=new THREE.Fog('#5a6e62',30,110);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#d8f2e8','#8a7350',2.7);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.2);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const candleLight=new THREE.PointLight('#ffb45e',26,16,1.7);scene.add(candleLight);
const glowLight=new THREE.PointLight('#3fe8d8',20,22,1.6);glowLight.position.set(0,5.4,-2);scene.add(glowLight);
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=1.30;U.uSat.value=1.2;U.uCon.value=1.18;U.uWarm.value=0.07;U.uVig.value=0.30;U.uTeal.value=0.08;
post.bloomPass.threshold=0.78;post.bloomPass.strength=0.55;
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
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:0.6,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#17120e',flatCloth:true,noodle:true,mitten:true};
// elias=Tāne Tinorau hero teal/cokelat, cur=Fred Mace peragu biru
const elias=SR.build({...base,jacket:'#14707a',jacket2:'#0d4a52',style:'tunic',details:['buttons','belt'],btn:'#5a3a10',beltCol:'#3a2416',pattern:['vest','#7a4c28'],hat:'cap',hatCol:'#7a4c28'});
const cur=SR.build({...base,jacket:'#2a5a8e',jacket2:'#1c3a5e',style:'tunic',details:['tie','vestBtn','hanky','belt'],tieCol:'#8e1b22',beltCol:'#3a2416',pattern:['vest','#16304e'],hat:'beret',hatCol:'#16304e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const ALL=[elias,cur,...crowd];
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
let seed=29;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
// limestone basah berlapis (ref1/ref3/ref4): cokelat-abu strata, streak gelap, lumut hijau
const texRock=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a7658';g.fillRect(0,0,w,h);
 for(let i=0;i<26;i++){g.fillStyle=['#9a8668','#7a6850','#a89472','#6a5844'][i%4];g.fillRect(0,rnd()*h,w,10+rnd()*34)}
 for(let i=0;i<320;i++){g.fillStyle=['#5a7a52','#a89472','#4e463c','#b8a684'][i%4];g.globalAlpha=0.35;g.beginPath();g.ellipse(rnd()*w,rnd()*h,8+rnd()*42,5+rnd()*20,rnd()*3,0,7);g.fill()}
 g.globalAlpha=0.5;g.strokeStyle='#2c2620';for(let i=0;i<40;i++){g.lineWidth=2+rnd()*4;g.beginPath();let x=rnd()*w;g.moveTo(x,0);g.lineTo(x+(rnd()-0.5)*50,h);g.stroke()}g.globalAlpha=1},4,2);
const texWater=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1e4a4e';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=['#2a6a6e','#173a3e','#3fe8d8','#cfe8dd'][i%4];g.globalAlpha=i%4>=2?0.55:0.4;g.fillRect(rnd()*w,rnd()*h,i%4>=2?3:16,2)}g.globalAlpha=1},6,6);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={rock:mat('#ffffff',0.95,0,texRock),rock2:mat('#544636',1),rock3:mat('#7a6a52',0.95),moss:mat('#3e6a3a',1),
 water:mat('#ffffff',0.22,0.08,texWater),wood:mat('#7a4c28',0.9),wood2:mat('#96602f',0.9),flax:mat('#a8894e',0.95),flax2:mat('#8a6e3a',0.95),
 dark:mat('#2c2622',0.9),brass:mat('#b08a3a',0.38,0.75),glass:new THREE.MeshStandardMaterial({color:'#ffe8c0',transparent:true,opacity:0.32,roughness:0.12}),
 silk:mat('#e8e2d0',0.55),larva:mat('#c9b896',0.6),green:mat('#2e7a3e',0.95),green2:mat('#4a9a4e',0.95),
 flag:mat('#d93a2b',0.8),white:mat('#e8e2d4',0.7)};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=16)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,20,15),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a4a52');gr.addColorStop(0.55,'#4a6a62');gr.addColorStop(1,'#c9a878');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);}
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#0d5a62';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}
const flags=[],glowMats=[];
function glowCeiling(parent,cx,cz,W,D,y,n=850){
 const pos=new Float32Array(n*3),pos2=new Float32Array(n*3);
 for(let i=0;i<n;i++){const x=cx+(rnd()-0.5)*W,z=cz+(rnd()-0.5)*D,yy=y-rnd()*0.7;pos.set([x,yy,z],i*3);
  pos2.set([x+(rnd()-0.5)*0.3,0.06,z+2.2],i*3)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const m=new THREE.PointsMaterial({color:'#5ff2e2',size:0.19,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending,depthWrite:false});
 const p=new THREE.Points(geo,m);parent.add(p);glowMats.push(m);
 const geo2=new THREE.BufferGeometry();geo2.setAttribute('position',new THREE.BufferAttribute(pos2,3));
 const m2=new THREE.PointsMaterial({color:'#3fd8cc',size:0.09,transparent:true,opacity:0.6,blending:THREE.AdditiveBlending,depthWrite:false});
 parent.add(new THREE.Points(geo2,m2));glowMats.push(m2);
 // threads beaded tipis dari sebagian titik
 const wp=new Float32Array(420*3);for(let i=0;i<420;i++){wp.set([cx+(rnd()-0.5)*W,y-0.4-rnd()*2.6,cz-D/2+0.4+rnd()*0.5],i*3)}
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.BufferAttribute(wp,3));
 const wm=new THREE.PointsMaterial({color:'#5ff2e2',size:0.21,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending,depthWrite:false});
 parent.add(new THREE.Points(wg,wm));glowMats.push(wm);
 const lp=[];for(let i=0;i<220;i++){const x=cx+(rnd()-0.5)*W,z=cz+(rnd()-0.5)*D,yy=y-rnd()*0.5;lp.push(x,yy,z,x+(rnd()-0.5)*0.08,yy-0.7-rnd()*0.9,z)}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(lp),3));
 parent.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:'#bfeee6',transparent:true,opacity:0.4})));
 return p}
function stalactites(parent,cx,cz,W,n=26,yTop=6.6){for(let i=0;i<n;i++){const h=0.7+rnd()*1.9,r=0.14+rnd()*0.3;
 const c=mesh(new THREE.ConeGeometry(r,h,9),i%3?M.rock3:M.rock2,cx+(rnd()-0.5)*W,yTop-h/2,cz+(rnd()-0.5)*4.5,parent);c.rotation.x=Math.PI;
 const tip=mesh(new THREE.ConeGeometry(r*0.4,h*0.32,8),M.rock3,c.position.x,yTop-h-h*0.12,c.position.z,parent);tip.rotation.x=Math.PI}}
function raft(parent,x,z,ry=0){const g=new THREE.Group();g.position.set(x,0.12,z);g.rotation.y=ry;parent.add(g);
 for(let i=0;i<9;i++){const b=cyl(0.11,0.11,3.4,i%2?M.flax:M.flax2,-0.88+i*0.22,0,0,g,10);b.rotation.x=Math.PI/2}
 for(const zz of[-1.25,-0.4,0.45,1.3]){const rope=mesh(new THREE.TorusGeometry(0.98,0.045,7,22),M.wood,0,0,zz,g);rope.scale.set(1,0.32,1)}
 box(1.5,0.08,0.7,M.wood2,0,0.16,-0.7,g); // bangku papan
 const pole=cyl(0.035,0.045,3.1,M.wood,1.25,0.75,0.3,g,8);pole.rotation.z=0.5;
 return g}
function crate(parent,x,z,ry=0,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 box(0.78,0.58,0.58,M.wood2,0,0.29,0,g);box(0.84,0.09,0.64,M.wood,0,0.6,0,g);box(0.84,0.08,0.06,M.wood,0,0.3,0.31,g);return g}
// candle lantern kuningan: base, kaca, candle, flame, cap, handle lengkung — dipegang mitten Fred
const lantern=new THREE.Group();scene.add(lantern);let flame=null;
{cyl(0.17,0.2,0.07,M.brass,0,0.035,0,lantern,16);
 const gl=cyl(0.14,0.16,0.34,M.glass,0,0.25,0,lantern,16);gl.castShadow=false;
 cyl(0.055,0.06,0.2,M.white,0,0.18,0,lantern,12);
 flame=sph(0.055,new THREE.MeshStandardMaterial({color:'#ffcf7a',emissive:'#ff9a2a',emissiveIntensity:3.2}),0,0.36,0,lantern);flame.scale.set(0.75,1.7,0.75);flame.castShadow=false;
 cyl(0.05,0.18,0.16,M.brass,0,0.5,0,lantern,16);
 const hd=mesh(new THREE.TorusGeometry(0.17,0.025,8,20,Math.PI),M.brass,0,0.56,0,lantern);
 for(let i=0;i<4;i++){const a=i/4*6.28+0.4;cyl(0.016,0.016,0.42,M.brass,Math.cos(a)*0.165,0.28,Math.sin(a)*0.165,lantern,6)}}
function holdLantern(c){lantern.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.46).addScaledVector(sd,-0.24);P.y=0.48;
 lantern.scale.setScalar(1.02);lantern.position.copy(P);lantern.rotation.y=c.root.rotation.y;
 arm(c,'Right',P.clone().add(V(0,0.72,0)),dirW(c,-1,-0.3,0.4));
 candleLight.position.copy(P).add(V(0,0.4,0));}
// SET A grotto
const grotto=new THREE.Group();scene.add(grotto);
{const fl=mesh(new THREE.CircleGeometry(34,44),M.water,0,-0.04,1,grotto);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 const ledge=box(11,0.5,4.6,M.rock,0,-0.24,1.4,grotto); // tebing batu tempat berdiri, kaki menapak y=0
 box(26,9,2.4,M.rock,0,4.5,-7.2,grotto);box(2.4,9,18,M.rock,-9.5,4.5,-1,grotto);box(2.4,9,18,M.rock,9.5,4.5,-1,grotto);
 box(26,1.6,18,M.rock2,0,7.3,-1,grotto);
 glowCeiling(grotto,0,-2.6,17,9,6.45,950);
 stalactites(grotto,0,-3.4,16,30,6.55);
 for(let i=0;i<14;i++){const s=mesh(new THREE.ConeGeometry(0.3+rnd()*0.5,0.8+rnd()*1.6,9),i%2?M.rock3:M.rock2,-8+rnd()*16,0.5,-5.4+rnd()*1.6,grotto)}
 raft(grotto,2.9,-1.5,-0.35);raft(grotto,-4.6,-2.6,0.5);
 crate(grotto,-4.3,0.6,0.4);crate(grotto,4.6,0.4,-0.3,0.9);
 board('LIVING SKY!',5.6,3.1,-5.6,-0.2,0.9,grotto,'WAITOMO');
 board('1887',-5.8,2.9,-5.4,0.22,0.95,grotto,'TĀNE + FRED');
 board('WAI + TOMO',6.4,2.1,-1.2,-0.85,0.85,grotto,'WATER + HOLE');
 for(let i=0;i<36;i++){let rx=-9+rnd()*18,rz=-4.6+rnd()*7;if(Math.abs(rx)<3.2&&rz>-2.2)rz=-2.2-rnd()*2;const r=mesh(new THREE.DodecahedronGeometry(0.14+rnd()*0.42),i%3?M.rock:M.rock2,rx,0.13,rz,grotto);r.scale.y=0.6;r.rotation.y=rnd()*3}
 for(let i=0;i<10;i++){const f=mesh(new THREE.ConeGeometry(0.32,0.9,7),i%2?M.green:M.green2,-8.4+rnd()*2,0.4,-3+rnd()*5,grotto);f.scale.z=0.5}}
// SET B ECU larva x+40
const ecu=new THREE.Group();ecu.position.x=40;scene.add(ecu);let midge=null,tailGlow=null;
{const pl=new THREE.PointLight('#8ff2e2',24,26,1.6);pl.position.set(40,4.2,2);scene.add(pl);
 const fl=mesh(new THREE.CircleGeometry(30,40),M.water,0,-0.04,1,ecu);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 box(11,0.5,4.6,M.rock,0,-0.24,1.4,ecu);
 box(24,10,2.4,M.rock,0,5,-7,ecu);box(24,1.6,16,M.rock2,0,7.6,-1,ecu);
 glowCeiling(ecu,0,-3,16,7,6.8,520);stalactites(ecu,0,-4,15,18,6.9);
 // larva besar: tube silk horizontal + badan bersegmen + tail glow (ref2)
 const tube=cyl(0.27,0.27,2.6,new THREE.MeshStandardMaterial({color:'#e8e2d0',transparent:true,opacity:0.38,roughness:0.4}),0,4.35,-3.2,ecu,18);tube.rotation.z=Math.PI/2;tube.castShadow=false;
 for(let i=0;i<7;i++){const s=sph(0.27-i*0.016,M.larva,-0.95+i*0.32,4.35,-3.2,ecu);s.scale.set(1.15,0.92,0.92)}
 tailGlow=sph(0.24,new THREE.MeshStandardMaterial({color:'#8ff7ea',emissive:'#22d8c8',emissiveIntensity:2.6}),1.28,4.35,-3.2,ecu);tailGlow.castShadow=false;
 const lp=[],dp=[];
 for(let i=0;i<30;i++){const x=-1.35+i*(2.7/29),len=1.5+rnd()*1.1;lp.push(x,4.1,-3.2,x+(rnd()-0.5)*0.14,4.1-len,-3.2);
  for(let k=1;k<=6;k++)dp.push(x,4.1-len*k/6.5,-3.2)}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(lp),3));
 ecu.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:'#dff7f0',transparent:true,opacity:0.85})));
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(dp),3));
 const dm=new THREE.PointsMaterial({color:'#aef2e6',size:0.11,transparent:true,opacity:0.95,blending:THREE.AdditiveBlending,depthWrite:false});
 ecu.add(new THREE.Points(dg,dm));glowMats.push(dm);
 // midge: badan kecil + 2 sayap transparan
 midge=new THREE.Group();ecu.add(midge);
 const mb=sph(0.09,M.dark,0,0,0,midge);mb.scale.set(1.6,0.8,0.8);
 for(const sd of[-1,1]){const w=mesh(new THREE.CircleGeometry(0.17,12),new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:0.45,side:THREE.DoubleSide}),0,0.07,sd*0.16,midge);w.rotation.x=-Math.PI/2.4;w.scale.set(1.4,0.6,1);w.castShadow=false}
 board('UP TO 30',-4.9,2.9,-4.6,0.2,0.95,ecu,'FISHING LINES');
 board('TAIL-LIGHT BAIT',5.0,2.9,-4.6,-0.2,0.85,ecu,'NOT DECORATION');
 raft(ecu,3.6,-1.8,-0.4);crate(ecu,-4.4,0.5,0.3);
 for(let i=0;i<24;i++){const r=mesh(new THREE.DodecahedronGeometry(0.13+rnd()*0.36),i%3?M.rock:M.rock2,-9+rnd()*18,0.12,-3.4+rnd()*6,ecu);r.scale.y=0.6}}
// SET C entrance x-40
const entrance=new THREE.Group();entrance.position.x=-40;scene.add(entrance);
{const fl=mesh(new THREE.CircleGeometry(32,40),M.water,0,-0.04,2,entrance);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 box(11,0.5,4.6,M.rock,0,-0.24,1.6,entrance);
 // tebing limestone + mulut gua gelap berarch
 box(9,8.5,2.6,M.rock,-6.2,4.25,-6.4,entrance);box(9,8.5,2.6,M.rock,6.2,4.25,-6.4,entrance);box(21,3.2,2.6,M.rock,0,7.2,-6.4,entrance);
 const mouth=mesh(new THREE.CircleGeometry(2.9,26),mat('#14201e',1),0,2.9,-6.05,entrance);mouth.scale.y=1.25;mouth.castShadow=false;
 glowCeiling(entrance,0,-5.2,5,1.6,5.6,160);
 stalactites(entrance,0,-5.4,7,14,5.7);
 for(let i=0;i<16;i++){const tr=new THREE.Group();tr.position.set(-10+rnd()*20,0,-4.6+rnd()*2.2);if(Math.abs(tr.position.x)<3.6)tr.position.x+=5;entrance.add(tr);
  cyl(0.09,0.13,1.4,M.wood,0,0.7,0,tr,8);for(let q=0;q<4;q++){const c1=sph(0.42+rnd()*0.3,q%2?M.green:M.green2,(rnd()-0.5)*0.9,1.65+q*0.32,(rnd()-0.5)*0.7,tr);c1.scale.y=1.15}
  for(let k=0;k<5;k++){const f=mesh(new THREE.ConeGeometry(0.3,1.0,6),M.green2,(rnd()-0.5)*1.4,0.45,(rnd()-0.5)*1.4,tr);f.scale.z=0.45}}
 raft(entrance,2.8,-1.2,-0.3);crate(entrance,-4.2,0.7,0.4);
 board('WAITOMO',-5.4,2.9,-4.9,0.2,0.95,entrance,'NEW ZEALAND');
 board('30 MILLION YEARS',5.5,2.9,-4.9,-0.2,0.8,entrance,'BENEATH THE SEA');
 for(let i=0;i<28;i++){const r=mesh(new THREE.DodecahedronGeometry(0.14+rnd()*0.4),i%3?M.rock:M.moss,-10+rnd()*20,0.13,-3.6+rnd()*6.5,entrance);r.scale.y=0.6}}
let focus=V(0,1,0),dofAp=0.004,camDist=5,shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone();camDist=p.distanceTo(tg);window.__cam={p:p.toArray(),tg:tg.toArray(),fov,roll}}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<21?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
const camU=(t,li)=>{const p=prog(t,li);return 0.18*p+0.82*eio(p)};
function camCrane(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0022;look(vl(pa,pb,u),vl(ta,tb,u),lerp(60,54,u))}
function camHero(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0075;look(vl(pa,pb,u),vl(ta,tb,u),40)}
function camOTS(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.008;look(vl(pa,pb,u),vl(ta,tb,u),42)}
function shotDur(li){const a=li===0?0:L(li)-0.08,b=li<21?L(li+1)-0.08:DUR;return Math.max(0.5,b-a)}
function camSnap(t,li,pa,pb,ta,tb){const u=prog(t,li),s=1-Math.pow(1-clamp(u/0.22),3);dofAp=0.009;look(vl(pa,pb,camU(t,li)),vl(ta,tb,camU(t,li)),lerp(52,33,s))}
function camWhip(t,li,pa,pb,ta,tb){const u=prog(t,li),w0=0.40,w1=w0+0.28/shotDur(li);let w=clamp((u-w0)/(w1-w0));w=w*w*(3-2*w);const k=Math.min(1,w*0.9+0.1*camU(t,li));dofAp=0.006;look(vl(pa,pb,k),vl(ta,tb,k),43,Math.sin(w*Math.PI)*0.05)}
function camDollyZoom(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.007;look(vl(pa,pb,u),vl(ta,tb,u),lerp(47,32,u),0.055)}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;lantern.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(elias,x1,z1,ry1);place(cur,x2,z2,ry2)}
shot(0,t=>{hideAll();duo(-0.55,0.4,0.95,-0.9,0.35,-0.6);idle(elias,t);idle(cur,t);pointAt(elias,V(0,5.6,-4));face(elias,'grin');face(cur,'wide');holdLantern(cur);
 crowd.slice(0,2).forEach((c,i)=>{place(c,2.8+i*1.1,-2.2-i*0.5,-0.5);idle(c,t);face(c,'wide')});
 camHero(t,0,V(-0.05,0.95,5.3),V(-0.08,1.05,4.7),V(0.05,1.85,-1.8),V(0.08,1.95,-2.1));shadowR=11;cardAt=['LIVING SKY!',300,112,'#7ff2e2']});
shot(1,t=>{hideAll();duo(-0.95,-0.7,0.85,-0.2,-0.5,-0.35);idle(elias,t);idle(cur,t);face(cur,'smug');face(elias,'calm');holdLantern(cur);pointAt(cur,V(0,5.4,-4),'Left');
 camOTS(t,1,V(2.05,1.6,2.8),V(1.8,1.55,2.2),V(-0.5,1.35,-2.2),V(-0.55,1.4,-2.5));shadowR=9;bangAt=headC(cur).add(V(0.3,0.5,0));cardAt=['BLOW IT OUT!',305,100,'#ffe36b']});
shot(2,t=>{hideAll();place(elias,-1.4,-0.3,0.6);idle(elias,t);face(elias,'grin');pointAt(elias,V(0,5.8,-4));
 place(cur,1.1,-0.8,-0.75);idle(cur,t);face(cur,'wide');holdLantern(cur);
 camSnap(t,2,V(1.2,2.0,5.4),V(0.7,1.95,4.2),V(0.2,2.2,-3.4),V(0.25,2.3,-3.8));shadowR=9;cardAt=['FISHING WITH LIGHT',295,80,'#7ff2e2']});
shot(3,t=>{hideAll();duo(-1.5,0.6,1.25,0.1,0.3,-0.5);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');pointAt(elias,V(0,5.8,-4));holdLantern(cur);
 crowd.slice(0,3).forEach((c,i)=>{place(c,-3.5+i*0.6,-2.0-i*0.8,0.4);idle(c,t);face(c,'wide')});
 camCrane(t,3,V(0.4,5.6,11),V(0.1,2.9,7.2),V(0,2.0,-3.6),V(0,2.05,-4));shadowR=15;cardAt=['DARKNESS!',310,108,'#7ff2e2']});
shot(4,t=>{hideAll();duo(-1.3,-0.5,0.85,-0.2,0.55,-0.85);idle(elias,t);idle(cur,t);face(cur,'wide');face(elias,'grin');holdLantern(cur);
 camWhip(t,4,V(-2.7,1.5,4.0),V(2.05,1.5,3.8),V(-1.15,1.35,-1.2),V(0.7,1.35,-1.2));shadowR=10;cardAt=['NOT CRYSTALS',300,96,'#ffffff']});
shot(5,t=>{hideAll();duo(-41.5,0.5,-38.8,0.0,0.4,-0.6);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');pointAt(elias,V(-40,3.2,-6));holdLantern(cur);
 camCrane(t,5,V(-39.6,5.4,10.8),V(-40,2.8,7.0),V(-40,1.9,-3.4),V(-40,1.95,-3.8));shadowR=14;cardAt=['WAITOMO',315,112,'#7ff2e2']});
shot(6,t=>{hideAll();duo(-1.15,-0.6,0.75,-0.2,-0.55,2.5);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');holdLantern(cur);pointAt(elias,V(2.9,0.5,-1.5));
 camDollyZoom(t,6,V(1.9,1.45,2.8),V(2.4,1.6,4.2),V(0,1.3,-1.6),V(-0.1,1.35,-1.8));shadowR=9;cardAt=['1887',330,120,'#ffe36b']});
shot(7,t=>{hideAll();duo(-0.95,-0.8,0.85,-0.25,-0.5,-0.35);idle(elias,t);idle(cur,t);face(cur,'shout');face(elias,'calm');holdLantern(cur);
 camOTS(t,7,V(2.05,1.6,2.8),V(1.8,1.55,2.2),V(-0.5,1.3,-2.2),V(-0.55,1.35,-2.5));shadowR=9;bangAt=headC(cur).add(V(0.32,0.55,0));cardAt=['FLAX RAFT!',305,104,'#ffe36b']});
shot(8,t=>{hideAll();duo(-1.5,0.6,1.25,0.1,0.3,-0.5);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');pointAt(elias,V(0,5.6,-4));holdLantern(cur);
 crowd.slice(0,3).forEach((c,i)=>{place(c,3.2+i*0.9,-2.4-i*0.6,-0.5);idle(c,t);face(c,'calm')});
 camCrane(t,8,V(0.2,2.6,7.4),V(0.3,5.4,11),V(0,2.0,-3.8),V(0,2.0,-4.2));shadowR=15;cardAt=['THE GROTTO',305,100,'#7ff2e2']});
shot(9,t=>{hideAll();duo(-1.3,-0.5,0.9,-0.7,0.55,-0.75);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');holdLantern(cur);pointAt(elias,V(6.4,2.4,-1.2));
 camWhip(t,9,V(-2.8,1.55,4.0),V(2.1,1.55,3.8),V(-1.15,1.4,-1.3),V(0.8,1.4,-1.3));shadowR=10;cardAt=['WAI + TOMO',305,104,'#7ff2e2']});
shot(10,t=>{hideAll();duo(-1.2,-0.5,0.85,-0.25,0.55,-0.3);idle(elias,t);idle(cur,t);face(cur,'smug');face(elias,'calm');holdLantern(cur);
 camSnap(t,10,V(2.1,1.7,3.4),V(1.7,1.65,2.5),V(0.2,1.35,-1.6),V(0.15,1.4,-1.9));shadowR=9;cardAt=['ACTUAL WORMS?',300,96,'#ffffff']});
shot(11,t=>{hideAll();duo(38.6,0.5,40.9,-0.1,0.5,-0.7);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');pointAt(elias,V(40,4.4,-3.2));holdLantern(cur);
 camCrane(t,11,V(40.4,5.4,10.8),V(40.1,2.9,7.0),V(40,2.4,-3.6),V(40,2.45,-4));shadowR=14;cardAt=['FUNGUS-GNAT LARVAE',290,78,'#7ff2e2']});
shot(12,t=>{hideAll();duo(38.8,-0.5,40.7,-0.9,0.55,-0.75);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');holdLantern(cur);pointAt(elias,V(40,3.4,-3.2));
 camWhip(t,12,V(37.7,1.7,4.0),V(42.3,1.7,3.8),V(38.8,1.6,-1.5),V(40.6,1.6,-1.5));shadowR=10;cardAt=['FISHING LINES',300,92,'#7ff2e2']});
shot(13,t=>{hideAll();duo(38.7,-0.4,40.8,-0.9,0.6,-0.7);idle(elias,t);idle(cur,t);face(cur,'shout');face(elias,'calm');holdLantern(cur);
 camSnap(t,13,V(39.2,2.4,5.4),V(39.6,2.25,4.1),V(40,2.6,-3.4),V(40,2.65,-3.8));shadowR=11;bangAt=headC(cur).add(V(0.3,0.55,0));cardAt=['THIRTY LINES?!',300,92,'#ffe36b']});
shot(14,t=>{hideAll();duo(38.6,-0.4,40.8,-0.9,0.6,-0.7);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');holdLantern(cur);pointAt(elias,V(40,3.2,-3.2));
 camOTS(t,14,V(42.3,1.9,2.7),V(41.9,1.85,2.1),V(39.4,1.9,-2.9),V(39.5,1.95,-3.2));shadowR=11;cardAt=['UP TO 30',315,112,'#7ff2e2']});
shot(15,t=>{hideAll();duo(38.7,-0.4,40.8,-0.9,0.6,-0.7);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');holdLantern(cur);pointAt(elias,V(40,3.4,-3.2));
 camWhip(t,15,V(37.7,1.8,4.1),V(42.3,1.8,3.9),V(38.8,1.7,-1.6),V(40.6,1.7,-1.6));shadowR=10;cardAt=['STICK FAST!',305,104,'#ffe36b']});
shot(16,t=>{hideAll();duo(38.7,-0.4,40.8,-0.9,0.6,-0.7);idle(elias,t);idle(cur,t);face(cur,'grin');face(elias,'calm');holdLantern(cur);pointAt(cur,V(40,3.6,-3.2),'Left');
 camHero(t,16,V(40.1,1.0,4.6),V(40,1.12,4.0),V(40,1.6,-1.8),V(40,1.65,-2.1));shadowR=11;cardAt=['REELS DINNER UP',300,88,'#ffe36b']});
shot(17,t=>{hideAll();duo(38.7,-0.4,40.8,-0.9,0.6,-0.7);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');holdLantern(cur);pointAt(elias,V(41.3,4.35,-3.2));
 camSnap(t,17,V(40.6,2.5,5.2),V(40.9,2.4,3.9),V(40.3,2.8,-3.4),V(40.4,2.85,-3.8));shadowR=11;cardAt=['TAIL-LIGHT = BAIT',295,86,'#7ff2e2']});
shot(18,t=>{hideAll();duo(-41.4,0.5,-38.9,0.0,0.4,-0.6);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'wide');pointAt(elias,V(-40,6,-6));holdLantern(cur);
 camCrane(t,18,V(-40,2.5,7.4),V(-40,5.2,11),V(-40,2.2,-3.8),V(-40,2.15,-4.2));shadowR=15;cardAt=['30 MILLION YEARS',295,86,'#ffe36b']});
shot(19,t=>{hideAll();duo(-0.9,-0.4,0.95,-0.8,0.45,-0.65);idle(elias,t);idle(cur,t);face(cur,'grin');face(elias,'grin');holdLantern(cur);pointAt(cur,V(0,5.6,-4),'Left');
 camHero(t,19,V(0.15,1.0,4.7),V(0.02,1.12,4.1),V(0.05,1.55,-1.9),V(0.08,1.6,-2.2));shadowR=11;cardAt=['A SKY THAT HUNTS',300,90,'#7ff2e2']});
shot(20,t=>{hideAll();duo(-0.75,-0.35,1.05,-1.1,0.3,-0.55);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'grin');holdLantern(cur);pointAt(elias,V(0,0.2,-3));
 camHero(t,20,V(0.15,1.0,4.2),V(0.0,1.12,3.6),V(0,1.55,-1.9),V(0.05,1.6,-2.1));shadowR=11;cardAt=['TITIWAI',330,124,'#7ff2e2']});
shot(21,t=>{hideAll();duo(-0.85,0.5,0.95,0.0,0.2,-0.4);idle(elias,t);idle(cur,t);face(elias,'grin');face(cur,'grin');wave(elias,t);holdLantern(cur);
 crowd.forEach((c,i)=>{place(c,-3.7+i*1.25,-0.6-(i%2)*1.0,0.12);idle(c,t);face(c,'grin');wave(c,t+i*0.22)});
 camCrane(t,21,V(0,2.3,6.6),V(0,4.6,10.6),V(0,2.0,-3.2),V(0,1.95,-4));shadowR=15;cardAt=['LIVING CAVE SKY',300,92,'#7ff2e2']});
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['living','starry','sky','stars','underground','candle','because','glowworm','larvae','fishing','light','darkness','blue-green','brighter','crystals','waitomo','stream','limestone','december','eighty-seven','tinorau','flax','raft','candles','grotto','water','hole','worms','fungus-gnat','zealand','sticky','silk','threads','thirty','droplets','midges','glow','dinner','tail-light','bait','million','hunts','titiwai','reflected','subscribe','cave']);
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

// Gerbang dialog 02:38: pembicara medium-closeup (wajah >=18% lebar / badan >=55%), wajah utuh margin aman.
const CHARMAP={elias,cur};
function dialogueFrame(t){const li=lineAt(t),sp=SPEAKER[li],c=CHARMAP[sp];window.__speaker=null;if(!c||!c.root.visible)return;
 c.root.updateMatrixWorld(true);const head=headC(c);const cam0=camera.position.clone(),fov=camera.fov;
 const tanF=Math.tan(fov*Math.PI/360),dNeed=0.48/(0.25*2*tanF*(WW/HH));
 const dir=cam0.clone().sub(head);const dist=dir.length();dir.normalize();dir.y=clamp(dir.y,-0.12,0.42);dir.normalize();
 camera.updateMatrixWorld(true);const hn0=head.clone().project(camera);
 const need=dist>dNeed||Math.abs(hn0.x)>0.58||hn0.y>0.72||hn0.y<-0.35;
 if(need){const pos=head.clone().addScaledVector(dir,Math.min(dist,dNeed));pos.y=Math.max(pos.y,head.y-0.55);
  const upper=head.clone();upper.y-=0.30;look(pos,upper,fov,(window.__cam&&window.__cam.roll)||0)}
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
 if(talking(li,t)){if(sp==='elias'&&elias.root.visible)face(elias,'talk');if(sp==='cur'&&cur.root.visible)face(cur,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 // candle: nyala shot0-1, padam akhir baris2; glow naik baris3-4 (twist darkness)
 const blow=li<1?0:li===1?ease(clamp((prog(t,1)-0.72)/0.28)):1;
 if(flame){flame.visible=blow<0.95;flame.scale.set(0.75*(1-blow*0.8),1.7*(1-blow)+0.15*Math.sin(t*23)*(1-blow),0.75*(1-blow*0.8))}
 candleLight.intensity=26*(1-blow)*(0.92+0.08*Math.sin(t*19));
 const glowK=0.45+0.55*ease(clamp((li-1)/2))*(li>=1?1:0)+ (li===0?0:0);
 const gk=li===0?0.5:li===1?0.55:li===2?0.8:1.0;
 glowMats.forEach((m,k)=>{m.opacity=(k%2?0.6:0.95)*gk*(0.94+0.06*Math.sin(t*2.6+k))});
 glowLight.intensity=10+16*gk;
 if(tailGlow)tailGlow.material.emissiveIntensity=2.2+0.9*Math.sin(t*3.4);
 // midge terbang menuju thread baris16, stuck sesudahnya
 if(midge){if(li<15){midge.position.set(38.2+Math.sin(t*1.7)*0.5,2.2+Math.sin(t*3.1)*0.25,-2.2);midge.rotation.y=1.2}
  else if(li===15){const u=camU(t,15);midge.position.set(lerp(38.6,39.75,u),lerp(2.3,3.15,u)+Math.sin(u*22)*0.09*(1-u),lerp(-2.2,-3.15,u));midge.rotation.y=lerp(1.2,0.2,u)}
  else{midge.position.set(39.75,3.15+Math.sin(t*16)*0.015,-3.15);midge.rotation.y=0.2}}
 flags.forEach((f,k)=>{f.rotation.y=Math.sin(t*5.2+k*1.3)*0.32});
 const f=focus.clone();sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camDist;post.bokeh.uniforms.aperture.value=dofAp;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
