// Video 221 Narwhal Tooth Through Lip — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const SPEAKER=["maya", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya"];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#8fb8c8');
scene.fog=new THREE.Fog('#a8c8d4',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.62;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
let seed=221;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7fb2d8');gr.addColorStop(0.55,'#c8d8dc');gr.addColorStop(1,'#f2c898');g.fillStyle=gr;g.fillRect(0,0,w,h)});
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



// ===== Video 221 sets ref ref-photos/: narwhal mottled stocky, melon tumpul, no dorsal fin, fluke, tusk spiral kiri =====
const texMottle=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#e9edeb';g.fillRect(0,0,w,h);
 for(let i=0;i<420;i++){g.fillStyle=['#5a6468','#7a868a','#3e4a4e','#9aa6a8'][i%4];g.globalAlpha=0.38;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,6+rnd()*30,4+rnd()*16,rnd()*3,0,7);g.fill()}g.globalAlpha=1},2,1);
const texIce=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b9ccd6';g.fillRect(0,0,w,h);
 for(let i=0;i<1400;i++){g.fillStyle=['#d4e4ec','#9fb8c6','#e8f2f6','#8aa6b8'][i%4];g.globalAlpha=0.5;g.fillRect(rnd()*w,rnd()*h,10+rnd()*40,3+rnd()*8)}
 g.globalAlpha=0.5;g.strokeStyle='#7e9cb0';g.lineWidth=2;for(let i=0;i<22;i++){g.beginPath();g.moveTo(rnd()*w,rnd()*h);g.lineTo(rnd()*w,rnd()*h);g.stroke()}g.globalAlpha=1},6,6);
const texPlank=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#8a6238';g.fillRect(0,0,w,h);
 for(let r=0;r<4;r++){g.fillStyle=['#966e40','#7d5830','#a37848','#87643a'][r];g.fillRect(0,r*h/4,w,h/4-3);
  g.strokeStyle='rgba(60,38,18,0.55)';g.lineWidth=2;for(let i=0;i<22;i++){const y=r*h/4+rnd()*h/4;g.beginPath();g.moveTo(0,y);g.lineTo(w,y+(rnd()-0.5)*8);g.stroke()}}
 g.fillStyle='#3a2a18';for(let r=0;r<4;r++)for(let c=0;c<6;c++){g.beginPath();g.arc(30+c*92,r*h/4+h/8,4,0,7);g.fill()}},4,2);
const layerTex=canvasTex(512,640,(g,w,h)=>{
 g.fillStyle='#f2ead2';g.fillRect(0,0,w,h);
 g.strokeStyle='#2a1c10';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 const ring=(r,col)=>{g.fillStyle=col;g.beginPath();g.arc(w/2,h*0.42,r,0,7);g.fill();g.strokeStyle='#6a5638';g.lineWidth=5;g.stroke()};
 ring(190,'#d8c9a0');ring(145,'#f0e2bc');ring(95,'#e8b8a0');ring(48,'#c85a4a');
 g.textAlign='center';g.font='50px Anton, sans-serif';g.fillStyle='#144a6a';
 g.fillText('TUSK = TOOTH',w/2,h*0.82);g.font='40px Anton, sans-serif';g.fillStyle='#8a2a1a';
 g.fillText('CEMENTUM-DENTINE-PULP',w/2,h*0.90);});
const MM={mottle:mat('#ffffff',0.55,0,texMottle),belly:mat('#eef0ea',0.6),darkskin:mat('#4a565c',0.6),
 ice:mat('#ffffff',0.85,0,texIce),ice2:mat('#a9c2d2',0.9),snow:mat('#e6eef2',0.95),
 plank:mat('#c49a6e',0.9,0,texPlank),wood:mat('#7a4c28',0.9),wood2:mat('#96602f',0.9),
 steel:mat('#8a9298',0.35,0.8),alu:mat('#c8ccd0',0.3,0.85),gold:mat('#c9a227',0.35,0.7),
 black:mat('#17141a',0.6),white:mat('#f6f0e2',0.7),cream:mat('#f0e6c8',0.8),dark:mat('#2a2018',0.9),
 red:mat('#c83a2a',0.6),yellow:mat('#f2cf2c',0.6),orange:mat('#e86a10',0.65),teal:mat('#0e7a8e',0.6),
 ivory:mat('#f0e4c4',0.42),ivory2:mat('#d8c69a',0.5),pulp:mat('#c85a4a',0.6),
 water:new THREE.MeshStandardMaterial({color:'#16424e',roughness:0.12,metalness:0.25}),
 glass:new THREE.MeshStandardMaterial({color:'#cfeaf2',transparent:true,opacity:0.28,roughness:0.08}),
 lens:new THREE.MeshStandardMaterial({color:'#fff2b8',emissive:'#ffdf7a',emissiveIntensity:0.9,roughness:0.2}),
 sensor:new THREE.MeshStandardMaterial({color:'#7ff2e2',emissive:'#2a9a8e',emissiveIntensity:0.55,roughness:0.3})};
const swimmers=[],bubbles=[],snowflakes=[];let glowLayer=null;
function helixTube(parent,x0,y0,z0,len,rad,turns,dir,material,tubeR=0.02){
 const pts=[];for(let i=0;i<=90;i++){const u=i/90,a=dir*u*turns*6.283;
  pts.push(V(x0+u*len,y0+Math.cos(a)*rad*(1-u*0.75),z0+Math.sin(a)*rad*(1-u*0.75)))}
 const m=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),90,tubeR,6),material,0,0,0,parent);return m}
function narwhal(parent,x,y,z,s=1,ry=0,tusks=1,tuskLen=2.9){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const body=sph(1,MM.mottle,0,0,0,g);body.scale.set(2.05,0.68,0.66);
 const belly=sph(1,MM.belly,0.15,-0.24,0,g);belly.scale.set(1.8,0.5,0.58);
 const melon=sph(0.54,MM.mottle,1.62,0.14,0,g);melon.scale.set(1.05,0.92,0.9);
 const snout=sph(0.4,MM.belly,2.02,-0.08,0,g);snout.scale.set(0.85,0.72,0.85);
 for(const sd of[-1,1]){const eye=sph(0.085,MM.black,1.86,0.16,sd*0.44,g);eye.castShadow=false;
  const flip=sph(0.42,MM.darkskin,0.72,-0.42,sd*0.66,g);flip.scale.set(1.15,0.16,0.5);flip.rotation.x=sd*0.5;flip.rotation.y=-sd*0.35;
  const fluke=sph(0.55,MM.darkskin,-2.42,0.02,sd*0.48,g);fluke.scale.set(0.75,0.13,0.95);fluke.rotation.y=sd*0.55}
 const ridge=box(1.15,0.13,0.12,MM.darkskin,-0.55,0.64,0,g);ridge.rotation.z=0.05;
 const stock=cyl(0.16,0.34,0.95,MM.mottle,-2.05,0,0,g,14);stock.rotation.z=Math.PI/2;
 const mouth=box(0.34,0.035,0.05,MM.dark,2.3,-0.24,0.2,g);mouth.rotation.y=0.5;
 if(tusks>=1){const tg=new THREE.Group();tg.position.set(2.18,0.02,-0.14);g.add(tg);
  const cone=cyl(0.02,0.15,tuskLen,MM.ivory,tuskLen/2,0,0,tg,18);cone.rotation.z=-Math.PI/2;
  helixTube(tg,0.03,0,0,tuskLen-0.06,0.145,5.2,-1,MM.ivory2,0.035);
  const lip=sph(0.13,MM.belly,0,0,0,tg);lip.scale.set(0.7,0.8,0.8)}
 if(tusks>=2){const tg=new THREE.Group();tg.position.set(2.18,0.02,0.16);g.add(tg);
  const cone=cyl(0.012,0.08,tuskLen*0.82,MM.ivory,tuskLen*0.41,0,0,tg,16);cone.rotation.z=-Math.PI/2;
  helixTube(tg,0.03,0,0,tuskLen*0.82-0.06,0.078,4.4,-1,MM.ivory2,0.017)}
 swimmers.push({g,y,ph:rnd()*6.28});return g}
function cod(parent,x,y,z,s=1,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const b=sph(0.42,mat('#8a7a52',0.7),0,0,0,g);b.scale.set(1.7,0.62,0.5);
 const tail=box(0.34,0.5,0.05,mat('#6e5e3e',0.75),-0.78,0,0,g);tail.rotation.y=0.3;
 for(const sd of[-1,1]){const e=sph(0.05,MM.black,0.52,0.1,sd*0.2,g);e.castShadow=false}
 swimmers.push({g,y,ph:rnd()*6.28,fish:true});return g}
function iceberg(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 const a=sph(2.3,MM.ice,0,1.2,0,g);a.scale.set(1.15,1.25,0.7);
 const b=sph(1.5,MM.ice2,1.7,0.7,0.4,g);b.scale.set(1.1,1.0,0.75);
 const d=sph(1.2,MM.snow,-1.5,0.9,-0.2,g);d.scale.set(1,1.15,0.7);
 const c=sph(1.7,MM.snow,-1.2,0.1,0.6,g);c.scale.y=0.42;return g}
function arcticFloor(parent){
 const water=box(34,0.3,13,MM.water,0,-0.72,-6.2,parent);water.castShadow=false;
 const deck=box(13,0.24,5.4,MM.plank,0,0.1,0.4,parent);deck.castShadow=false;
 box(15,0.5,4.5,MM.ice,0,-0.28,3.4,parent);
 for(let i=0;i<16;i++){const f=sph(0.5+rnd()*1.1,i%2?MM.ice:MM.snow,-13+rnd()*26,-0.42,-3.4-rnd()*7,parent);f.scale.y=0.28}
 for(let i=0;i<26;i++){const p=sph(0.12+rnd()*0.3,MM.snow,-7+rnd()*14,0.24,2.2+rnd()*2.2,parent);p.scale.y=0.5}
 iceberg(parent,-10.5,-10.5,1.25);iceberg(parent,10.8,-11,1.45);iceberg(parent,0,-13.5,1.7);
 // crates, barrels, research tent samping (tidak menutup kaki)
 for(const dx of[-5.2,-4.45]){box(0.72,0.72,0.72,MM.wood2,dx,0.58,-1.7,parent);box(0.76,0.1,0.76,MM.wood,dx,0.98,-1.7,parent)}
 for(const dx of[4.7,5.45]){cyl(0.3,0.3,0.85,dx<5?MM.orange:MM.teal,dx,0.65,-1.7,parent,18);cyl(0.32,0.32,0.09,MM.steel,dx,1.1,-1.7,parent,18)}
 const tent=mesh(new THREE.ConeGeometry(1.35,1.7,4),MM.orange,-7.6,1.05,-3.2,parent);tent.rotation.y=Math.PI/4;
 for(let i=0;i<14;i++){const sf=sph(0.035,MM.white,-7+rnd()*14,2.6+rnd()*3.4,-4.5+rnd()*4,parent);
  sf.castShadow=false;snowflakes.push({m:sf,ph:rnd()*6.28,y:sf.position.y,x:sf.position.x})}
 for(let i=0;i<10;i++){const b=sph(0.04+rnd()*0.05,MM.glass,-6+rnd()*12,0.4+rnd()*2.6,-4.6-rnd()*2,parent);
  b.castShadow=false;bubbles.push({m:b,y:b.position.y,ph:rnd()*6.28})}}
// SET A x0 hero narwhal + betina tanpa tusk + anak
const setA=new THREE.Group();scene.add(setA);
{arcticFloor(setA);
 narwhal(setA,2.9,2.35,-4.7,1.18,Math.PI-0.32,1,3.0);
 narwhal(setA,-4.6,1.05,-6.8,0.78,Math.PI-0.18,0);
 narwhal(setA,-1.8,0.55,-5.9,0.45,Math.PI+0.22,0);
 cod(setA,4.9,0.7,-4.6,0.8,2.7);cod(setA,5.8,1.15,-5.2,0.65,2.9);
 board('TOOTH THROUGH LIP?!',-6.9,4.7,-3.9,0.2,0.95,setA,'NOT A HORN');
 board('LEFT CANINE',7.1,4.7,-3.9,-0.2,0.95,setA,'UP TO 3 METRES');
 board('NARWHAL',0,7.35,-10.4,0,1.05,setA,'ARCTIC WHALE')}
// SET B x+40 status / betina / dua tusk / cod
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{arcticFloor(setB);
 narwhal(setB,-3.1,2.5,-5.8,0.9,0.12,1,2.9);
 narwhal(setB,3.6,2.5,-5.8,0.9,Math.PI-0.12,1,2.5);
 narwhal(setB,0.2,0.75,-6.6,0.72,Math.PI+0.05,0);
 narwhal(setB,6.2,0.65,-4.9,0.5,Math.PI-0.3,2,2.2);
 cod(setB,-5.6,0.8,-4.7,0.9,0.4);cod(setB,-4.6,1.25,-5.1,0.7,0.2);cod(setB,5.4,1.5,-4.5,0.75,2.8);
 board('SHOW OFF!',-6.9,4.8,-4.0,0.18,0.92,setB,'COMPARE THE TUSK');
 board('FEW FEMALES',6.9,4.8,-4.0,-0.18,0.92,setB,'GROW ONE TOO');
 board('STATUS SIGNAL',0,7.3,-10.6,0,1.0,setB,'NOT A PROVEN SWORD')}
// SET C x+80 sensor penampang + tangki salinitas + heart monitor
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{arcticFloor(setC);
 narwhal(setC,3.4,2.7,-5.2,1.05,Math.PI-0.25,1,3.0);
 // model penampang tusk raksasa kiri
 const cs=new THREE.Group();cs.position.set(-4.4,2.5,-5.2);setC.add(cs);
 for(const [r,m] of [[1.25,MM.ivory2],[1.0,MM.ivory],[0.68,mat('#e8b8a0',0.6)],[0.36,MM.pulp]]){
  const c=cyl(r,r,0.5,m,0,0,0,cs,36);c.rotation.x=Math.PI/2}
 for(let i=0;i<12;i++){const a=i/12*6.28;const ch=cyl(0.035,0.035,0.62,MM.sensor,Math.cos(a)*0.84,Math.sin(a)*0.84,0.08,cs,8);ch.rotation.x=Math.PI/2}
 glowLayer=cs.children[3];
 // tangki salinitas + kendi garam/air tawar
 box(3.6,0.2,1.5,MM.wood,4.6,0.5,-3.6,setC);
 const tank=box(3.3,1.7,1.3,MM.glass,4.6,1.5,-3.6,setC);tank.castShadow=false;
 const saltW=box(3.1,0.8,1.1,new THREE.MeshStandardMaterial({color:'#1c6e8e',transparent:true,opacity:0.85,roughness:0.15}),4.6,1.05,-3.6,setC);saltW.castShadow=false;
 const freshW=box(3.1,0.7,1.1,new THREE.MeshStandardMaterial({color:'#9fd8e8',transparent:true,opacity:0.7,roughness:0.15}),4.6,1.82,-3.6,setC);freshW.castShadow=false;
 cyl(0.34,0.42,0.75,MM.white,2.2,0.62,-2.2,setC,18);cyl(0.34,0.42,0.75,MM.teal,6.9,0.62,-2.2,setC,18);
 board('SALTY WATER',-6.9,4.9,-4.0,0.18,0.95,setC,'HEART RATE CHANGED');
 board('NERVES TO BRAIN',6.9,4.9,-4.0,-0.18,0.95,setC,'POROUS CHANNELS');
 board('SENSOR? SUPPORTED',0,7.35,-10.6,0,1.02,setC,'NOT FULLY PROVEN')}
// SET D x+120 spiral berlawanan + peta Arktik + Inuit
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{arcticFloor(setD);
 narwhal(setD,-3.8,1.5,-5.6,0.95,Math.PI-0.3,1,2.9);
 // model dua spiral berlawanan
 const sp=new THREE.Group();sp.position.set(3.9,2.9,-5.6);sp.rotation.z=0.12;setD.add(sp);
 const core=cyl(0.09,0.3,4.6,MM.ivory,0,0,0,sp,20);core.rotation.z=-Math.PI/2;
 helixTube(sp,-2.25,0,0,4.5,0.34,4.2,-1,MM.orange,0.055);
 helixTube(sp,-2.25,0,0,4.5,0.2,4.2,1,MM.teal,0.045);
 // cincin pertumbuhan
 for(let i=0;i<5;i++){const r=cyl(0.42-i*0.05,0.42-i*0.05,0.16,i%2?MM.ivory:MM.ivory2,5.9,0.75+i*0.34,-3.4,setD,28)}
 const mapTex=canvasTex(768,640,(g,w,h)=>{g.fillStyle='#2e7aa8';g.fillRect(0,0,w,h);
  g.fillStyle='#e8eef0';g.beginPath();g.moveTo(60,520);g.quadraticCurveTo(180,180,420,120);g.quadraticCurveTo(640,90,700,260);
  g.quadraticCurveTo(660,470,470,540);g.quadraticCurveTo(220,610,60,520);g.closePath();g.fill();
  g.fillStyle='#c83a2a';g.beginPath();g.arc(300,300,24,0,7);g.fill();g.beginPath();g.arc(540,250,24,0,7);g.fill();
  g.fillStyle='#144a6a';g.textAlign='center';g.font='54px Anton, sans-serif';g.fillText('ARCTIC',390,430);
  g.font='42px Anton, sans-serif';g.fillText('CANADA',300,385);g.fillText('GREENLAND',540,340)});
 const map=mesh(new THREE.PlaneGeometry(5.6,4.65),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),-4.6,3.6,-8.6,setD);map.castShadow=false;
 box(5.8,4.85,0.12,MM.wood,-4.6,3.6,-8.78,setD);
 board('LEFT OUTSIDE',-6.9,5.0,-4.0,0.15,0.95,setD,'RIGHT INSIDE');
 board('INUIT KNOWLEDGE',6.9,5.0,-4.0,-0.15,0.92,setD,'KNEW THE REAL ANIMAL');
 board('SUBSISTENCE FOOD',0,7.4,-10.8,0,1.0,setD,'GREENLAND + CANADA')}
// panel penampang digenggam Aila (grip mitten tepi papan)
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshStandardMaterial({map:layerTex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.1,1.35,0.06,MM.wood,0,0,-0.05,panel);
 for(const sx of[-0.44,0.44])cyl(0.035,0.035,0.3,MM.wood2,sx,-0.8,-0.02,panel,8)}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.46).addScaledVector(sd,0.34);P.y=0.98;
 panel.scale.setScalar(0.42);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.05);
 arm(c,'Left',P.clone().add(V(0,-0.3,0)),dirW(c,1,-0.4,0.3))}
// probe salinitas digenggam Noah
const magnifier=new THREE.Group();scene.add(magnifier);
{cyl(0.09,0.11,0.78,MM.black,0,-0.02,0,magnifier,16);
 cyl(0.13,0.1,0.3,MM.alu,0,0.5,0,magnifier,16);
 const tip=cyl(0.05,0.09,0.22,MM.sensor,0,0.74,0,magnifier,14);tip.castShadow=false;
 const grip=cyl(0.115,0.125,0.32,MM.orange,0,-0.3,0,magnifier,16);
 box(0.3,0.2,0.06,MM.teal,0,0.18,0.1,magnifier)}
function holdMagnifier(c){magnifier.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.44).addScaledVector(sd,-0.33);P.y=1.05;
 magnifier.scale.setScalar(0.52);magnifier.position.copy(P);magnifier.rotation.set(-0.2,c.root.rotation.y,-0.12);
 arm(c,'Right',P.clone().add(V(0,-0.15,0)),dirW(c,-1,-0.3,0.4))}
// penggaris ukur 3m pemandu ketiga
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
const CARDS=[["TOOTH THROUGH LIP?!", 285, 72, "#ffe36b"], ["3 METRES, SPIRAL LEFT?!", 285, 66, "#ffffff"], ["BECAUSE LEFT CANINE", 285, 72, "#7ff2e2"], ["ARCTIC NARWHALS", 300, 84, "#ffe36b"], ["FEMALES TOO?", 285, 80, "#ffffff"], ["USUALLY HIDDEN", 285, 76, "#7ff2e2"], ["RARE: TWO TUSKS!", 285, 76, "#ffe36b"], ["A SWORD?", 285, 88, "#ffffff"], ["NOT PROVEN", 285, 84, "#ff9a7a"], ["STATUS + MATE CHOICE", 285, 64, "#ffe36b"], ["FASHION ACCESSORY?!", 285, 68, "#ffffff"], ["TASTE THE OCEAN?", 285, 76, "#7ff2e2"], ["POROUS CHANNELS", 285, 72, "#ffffff"], ["TOOTH PLUMBING?!", 285, 76, "#ffe36b"], ["NERVES TO BRAIN", 285, 76, "#7ff2e2"], ["HEART RATE CHANGED", 285, 68, "#ffe36b"], ["SENSOR: CASE CLOSED?", 285, 66, "#ffffff"], ["SUPPORTED, NOT SETTLED", 285, 60, "#ff9a7a"], ["MORE EVIDENCE NEEDED", 285, 64, "#ffffff"], ["FEMALES SURVIVE FINE", 285, 66, "#7ff2e2"], ["USEFUL, NOT ESSENTIAL", 285, 62, "#ffe36b"], ["TAPPING ARCTIC COD", 285, 68, "#ffffff"], ["SNACK TAPPER?!", 285, 80, "#ffe36b"], ["TWISTS BOTH WAYS!", 285, 72, "#7ff2e2"], ["OPPOSING SPIRALS", 285, 72, "#ffffff"], ["LEFT OUT, RIGHT IN", 285, 68, "#ffe36b"], ["RESISTS TWISTING", 285, 72, "#7ff2e2"], ["GROWTH LAYERS", 285, 80, "#ffffff"], ["UNICORN HORNS?!", 285, 80, "#ffe36b"], ["INUIT KNEW IT", 285, 84, "#7ff2e2"], ["SUBSISTENCE FOOD", 285, 72, "#ffffff"], ["NO MAGIC, NO SWORD", 285, 68, "#ff9a7a"], ["MAY SENSE SALT WATER", 285, 62, "#7ff2e2"], ["STATUS IN A SPIRAL", 285, 68, "#ffe36b"], ["NEVER A HORN AGAIN", 285, 68, "#ffffff"], ["SUBSCRIBE + SHARE!", 300, 80, "#ffe36b"]]
const OFFS=[0, 0, 0, 0, 0, 0, 0, 40, 40, 40, 40, 40, 40, 80, 80, 80, 80, 80, 80, 80, 120, 120, 120, 120, 120, 120, 120, 120, 0, 0, 0, 0, 0, 0, 0, 0]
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
const KEYWORDS=new Set(["unicorn", "horn", "tooth", "through", "lip", "three", "metres", "spiralling", "left", "because", "upper", "canine", "growing", "males", "narwhals", "arctic", "canada", "greenland", "females", "giant", "hidden", "rare", "two", "tusks", "sword", "fighting", "proven", "show", "compare", "status", "mate", "choice", "fashion", "accessory", "taste", "ocean", "porous", "channels", "plumbing", "nerves", "pulp", "brain", "salty", "heart", "rates", "sensor", "supported", "evidence", "temperature", "pressure", "food-finding", "essential", "drone", "tapping", "stunning", "cod", "billboard", "snack", "inside", "twists", "opposing", "spirals", "layers", "resisting", "bending", "growth", "years", "sell", "inuit", "knowledge", "subsistence", "magic", "sense", "salt", "spiral", "never", "subscribe", "share"]);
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
 if(glowLayer)glowLayer.material.emissiveIntensity=0.35+0.2*Math.sin(t*1.8);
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
