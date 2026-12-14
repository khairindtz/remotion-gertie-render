// Video 260 Flightless Cormorant — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const scene=new THREE.Scene();scene.background=new THREE.Color('#8fc8dc');
scene.fog=new THREE.Fog('#bcd8d2',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',2.1);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.83;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
const maya=SR.build({...base,jacket:'#0e7a6e',jacket2:'#0a554c',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#f2cf2c'],hat:'boonie',hatCol:'#e8dcc0'});
const finn=SR.build({...base,jacket:'#c85a10',jacket2:'#8e3e08',style:'tunic',details:['collar','belt'],beltCol:'#3a2416',pattern:['vest','#2a65a8'],hat:'cap',hatCol:'#1c5a8e'});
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
let seed=260;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2e7aa8');gr.addColorStop(0.55,'#8fc8dc');gr.addColorStop(1,'#f2e2b8');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 for(let i=0;i<9;i++){const cl=new THREE.Group();cl.position.set(-60+rnd()*120,17+rnd()*10,-55-rnd()*30);scene.add(cl);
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



























// ===== Video 260 sets ref ref-photos/: badan gelap atas cokelat bawah, sayap sangat kecil
// tatty, mata turquoise, paruh panjang berkait, kaki kuat berselaput, pantai lava+laut =====
const texLava=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#4e463e';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=['#3e3830','#26221e','#5c5246','#17140f','#8a7c66'][i%5];g.globalAlpha=0.55;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*26,3+rnd()*13,rnd()*3,0,7);g.fill()}
 g.globalAlpha=0.8;g.strokeStyle='#241e18';g.lineWidth=3;
 for(let i=0;i<26;i++){g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);
  for(let k=0;k<5;k++){x+=(rnd()-0.5)*90;y+=(rnd()-0.5)*90;g.lineTo(x,y)}g.stroke()}g.globalAlpha=1},7,7);
const texSea=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1e7a8e';g.fillRect(0,0,w,h);
 for(let i=0;i<1100;i++){g.fillStyle=['#2a9ab0','#16687c','#7fd4dc','#e8f6f2'][i%4];g.globalAlpha=i%4>=2?0.5:0.45;
  g.fillRect(rnd()*w,rnd()*h,i%4>=2?5:26,2.5)}g.globalAlpha=1},6,6);
const texSand=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d8c49a';g.fillRect(0,0,w,h);
 for(let i=0;i<2400;i++){g.fillStyle=['#e8d8ae','#c4ac7c','#f2e6c2'][i%3];g.globalAlpha=0.6;g.fillRect(rnd()*w,rnd()*h,3,3)}g.globalAlpha=1},5,5);
const texFeatherC=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#1c1815';g.fillRect(0,0,w,h);
 for(let rI=0;rI<12;rI++)for(let cI=0;cI<9;cI++){const x=cI*58+(rI%2)*29,y=rI*44;
  g.fillStyle=['#2c2622','#141110','#382e26','#201b18'][(rI+cI)%4];
  g.beginPath();g.ellipse(x,y,32,26,0,0,7);g.fill();
  g.strokeStyle='#17130f';g.lineWidth=3;g.beginPath();g.ellipse(x,y,32,26,0,0.15,2.9);g.stroke()}},3,3);
const layerTex=canvasTex(512,640,(g,w,h)=>{
 g.fillStyle='#eaf6f4';g.fillRect(0,0,w,h);g.strokeStyle='#12303a';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 g.fillStyle='#1e7a8e';g.fillRect(10,430,w-20,120);
 g.fillStyle='#2a2422';g.beginPath();g.ellipse(w*0.5,330,105,135,0,0,7);g.fill();
 g.fillStyle='#5a4632';g.beginPath();g.ellipse(w*0.5,375,72,92,0,0,7);g.fill();
 for(const sd of[-1,1]){g.fillStyle='#1e1a18';g.beginPath();
  g.moveTo(w*0.5+sd*78,300);g.lineTo(w*0.5+sd*190,215);g.lineTo(w*0.5+sd*196,262);g.lineTo(w*0.5+sd*92,362);g.closePath();g.fill()}
 g.strokeStyle='#2a2422';g.lineWidth=52;g.lineCap='round';
 g.beginPath();g.moveTo(w*0.5,255);g.quadraticCurveTo(w*0.5+18,160,w*0.5+34,105);g.stroke();
 g.fillStyle='#2a2422';g.beginPath();g.ellipse(w*0.5+40,92,46,38,0.3,0,7);g.fill();
 g.fillStyle='#3a3a3a';g.beginPath();g.moveTo(w*0.5+72,78);g.lineTo(w*0.5+168,102);g.lineTo(w*0.5+158,126);g.lineTo(w*0.5+70,112);g.closePath();g.fill();
 g.fillStyle='#12c8c0';g.beginPath();g.arc(w*0.5+52,84,17,0,7);g.fill();
 g.fillStyle='#101010';g.beginPath();g.arc(w*0.5+52,84,8,0,7);g.fill();
 g.strokeStyle='#1e1a18';g.lineWidth=17;
 for(const sd of[-1,1]){g.beginPath();g.moveTo(w*0.5+sd*38,452);g.lineTo(w*0.5+sd*52,522);g.stroke();
  g.fillStyle='#1e1a18';g.beginPath();g.ellipse(w*0.5+sd*58,532,44,15,sd*0.25,0,7);g.fill()}
 g.textAlign='center';g.font='52px Anton, sans-serif';g.fillStyle='#0e5a6e';g.fillText('FLIGHTLESS',w/2,h*0.905);
 g.font='50px Anton, sans-serif';g.fillStyle='#c83a10';g.fillText('CORMORANT?!',w/2,h*0.972);});
const MM={feather:mat('#cbbcb0',0.92,0,texFeatherC),dark:mat('#2a2422',0.92),dark2:mat('#1e1a18',0.95),
 brown:mat('#453322',0.95),brown2:mat('#3e2f22',0.95),beak:mat('#c9a87c',0.45),beakTip:mat('#171717',0.4),
 eye:mat('#12c8c0',0.2),eyeD:mat('#101010',0.25),white:mat('#ffffff',0.85),leg:mat('#2e2a26',0.7),
 lava:mat('#ffffff',1,0,texLava),lavaD:mat('#3a322c',0.98),lavaL:mat('#6a5c4c',0.98),
 sea:mat('#ffffff',0.22,0.05,texSea),seaD:mat('#16687c',0.3),foam:mat('#eef8f4',0.85),
 sand:mat('#ffffff',1,0,texSand),wood:mat('#7a5630',0.92),wood2:mat('#966e3c',0.92),
 rock:mat('#7a6f60',0.95),steel:mat('#8a9298',0.35,0.8),alu:mat('#c8ccd0',0.3,0.85),
 red:mat('#c83a2a',0.6),yellow:mat('#f2cf2c',0.6),teal:mat('#0e7a6e',0.6),olive:mat('#5a6e34',0.9),
 kelp:mat('#2e6e3e',0.9),kelp2:mat('#4a9a4e',0.9),fish:mat('#b8c8cc',0.4,0.35),fishB:mat('#3a7ca8',0.5),
 octo:mat('#9a5a6e',0.75),egg:mat('#eef2ea',0.7),chick:mat('#3a3430',0.98),
 glass:new THREE.MeshStandardMaterial({color:'#bfe8ea',transparent:true,opacity:0.32,roughness:0.08}),
 glow:new THREE.MeshStandardMaterial({color:'#ffe36b',emissive:'#c89a1e',emissiveIntensity:0.8,roughness:0.4})};
const swimmers=[],bubbles=[],snowflakes=[],TARHEADS=[],LEAPERS=[],HOPPERS=[];let glowLayer=null;
function limbTube(parent,pts,r,material){const curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const m=mesh(new THREE.TubeGeometry(curve,16,r,7),material,0,0,0,parent);return m}
function cormorant(parent,x,z,s=1,ry=0,mode='stand',y=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const swim=(mode==='swim'), bodyY=swim?0.34:(mode==='nest'?0.58:0.66);
 const body=sph(0.46,MM.feather,0,bodyY,0,g);body.scale.set(0.62,0.78,1.66);body.rotation.x=swim?0.05:0.2;
 const belly=sph(0.38,MM.brown,0,bodyY-0.18,0.34,g);belly.scale.set(0.5,0.72,1.05);belly.rotation.x=0.2;
 // sayap SANGAT KECIL tatty: dry=terbentang kering, swim=rapat, stand=lipat kecil
 for(const sd of[-1,1]){
  const wg=new THREE.Group();wg.position.set(sd*0.3,bodyY+0.24,0.16);g.add(wg);
  const dry=(mode==='dry'||mode==='hookdry');
  wg.rotation.z=dry?sd*-0.82:sd*0.16; wg.rotation.y=dry?sd*-0.55:sd*0.1;
  const cov=sph(0.27,MM.dark2,sd*0.08,-0.1,-0.16,wg);cov.scale.set(0.3,0.62,1.05);cov.rotation.x=0.3;
  for(let f=0;f<7;f++){const prim=box(0.09,0.03,0.5-f*0.035,f%2?MM.dark:MM.brown2,sd*(0.12+f*0.07),-0.24-f*0.055,-0.38-f*0.045,wg);
   prim.rotation.x=0.42;prim.rotation.y=sd*(0.12+f*0.17);prim.rotation.z=sd*(f%2?0.22:-0.14)}}
 // ekor pendek kaku
 for(let i=-1;i<=1;i++){const tail=box(0.12,0.035,0.72,MM.dark2,i*0.1,bodyY-0.24,-0.82,g);tail.rotation.x=0.34;tail.rotation.y=i*0.08}
 // leher panjang S + kepala
 const neckTop=swim?bodyY+0.62:bodyY+0.86;
 limbTube(g,[[0,bodyY+0.1,0.5],[0,bodyY+0.34,0.68],[0,bodyY+0.52,0.52],[0,neckTop-0.08,0.62]],0.095,MM.brown2);
 const headG=new THREE.Group();headG.position.set(0,neckTop,0.66);headG.scale.setScalar(1.02);g.add(headG);
 TARHEADS.push({g:headG,ph:rnd()*6.28});
 const head=sph(0.17,MM.brown2,0,0.02,0,headG);head.scale.set(0.62,0.78,1.5);
 const crown=sph(0.15,MM.dark2,0,0.09,-0.08,headG);crown.scale.set(0.58,0.55,1.25);
 // paruh panjang berkait
 const upper=mesh(new THREE.ConeGeometry(0.055,0.58,12),MM.beak,0,0.03,0.44,headG);
 upper.rotation.x=Math.PI/2+0.13;upper.scale.set(0.72,1,1);
 const hook=mesh(new THREE.ConeGeometry(0.03,0.15,10),MM.beakTip,0,-0.05,0.71,headG);hook.rotation.x=2.8;
 limbTube(headG,[[0,-0.04,0.16],[0,-0.055,0.4],[0,-0.07,0.62]],0.026,MM.beak);
 const throat=sph(0.075,MM.brown2,0,-0.1,0.14,headG);throat.scale.set(0.62,0.85,1.0);
 for(const sd of[-1,1]){
  sph(0.055,MM.eye,sd*0.098,0.07,0.15,headG);
  sph(0.027,MM.eyeD,sd*0.12,0.07,0.18,headG);
  const hi=sph(0.013,MM.white,sd*0.12-0.012,0.1,0.21,headG);hi.castShadow=false}
 // kaki kuat + kaki berselaput besar (totipalmate)
 for(const sd of[-1,1]){
  if(swim){
   limbTube(g,[[sd*0.2,bodyY-0.3,-0.25],[sd*0.3,bodyY-0.42,-0.62],[sd*0.34,bodyY-0.36,-0.95]],0.065,MM.leg);
   const foot=sph(0.17,MM.leg,sd*0.36,bodyY-0.34,-1.08,g);foot.scale.set(0.95,0.22,1.5);foot.rotation.y=sd*0.3;
   for(let tI=0;tI<4;tI++){const toe=cyl(0.022,0.03,0.3,MM.leg,sd*0.36+(tI-1.5)*0.09,bodyY-0.34,-1.28,g,7);
    toe.rotation.x=Math.PI/2;toe.rotation.y=(tI-1.5)*0.22}
  }else{
   const stride=(mode==='walk'?sd*0.2:0);
   const thigh=sph(0.17,MM.dark2,sd*0.2,bodyY-0.34,stride*0.4,g);thigh.scale.set(0.78,1.2,0.95);
   limbTube(g,[[sd*0.2,bodyY-0.48,stride*0.5],[sd*0.21,0.3,stride*0.85],[sd*0.21,0.07,stride]],0.055,MM.leg);
   const foot=sph(0.18,MM.leg,sd*0.21,0.045,stride+0.12,g);foot.scale.set(1.1,0.22,1.7);
   for(let tI=0;tI<4;tI++){const toe=cyl(0.024,0.032,0.4,MM.leg,sd*0.21+(tI-1.5)*0.09,0.045,stride+0.36,g,7);
    toe.rotation.x=Math.PI/2;toe.rotation.y=(tI-1.5)*0.24;
    const cl=mesh(new THREE.ConeGeometry(0.026,0.1,7),MM.beakTip,sd*0.21+(tI-1.5)*0.14,0.04,stride+0.58,g);cl.rotation.x=Math.PI/2+0.4}}}
 if(mode==='nest'){
  const chick=new THREE.Group();chick.position.set(0.72,0,0.55);chick.scale.setScalar(1.15);g.add(chick);
  const cb=sph(0.26,MM.chick,0,0.3,0,chick);cb.scale.set(0.85,0.9,1.05);
  sph(0.16,MM.chick,0,0.62,0.2,chick);
  limbTube(chick,[[0,0.62,0.34],[0,0.56,0.5],[0,0.46,0.48]],0.04,MM.beak);
  for(const sd of[-1,1])sph(0.028,MM.eyeD,sd*0.09,0.66,0.32,chick);
  for(const sd of[-1,1])limbTube(chick,[[sd*0.11,0.22,0.08],[sd*0.13,0.04,0.14]],0.028,MM.leg);
  for(let eI=0;eI<3;eI++){const egg=sph(0.13,MM.egg,-0.55+eI*0.3,0.1,0.72,g);egg.scale.set(0.82,1.05,0.82)}}
 if(swim)swimmers.push({g,y,ph:rnd()*6.28});else HOPPERS.push({g,x,y,ph:rnd()*6.28});
 return g}
function fish(parent,x,y,z,s=1,ry=0,matF=null){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const b=sph(0.22,matF||MM.fish,0,0,0,g);b.scale.set(0.45,0.75,1.6);
 const tail=box(0.03,0.34,0.3,matF||MM.fishB,0,0,-0.42,g);tail.rotation.x=0.2;
 for(const sd of[-1,1])sph(0.035,MM.eyeD,sd*0.09,0.06,0.26,g);
 swimmers.push({g,y,ph:rnd()*6.28,fish:true});return g}
function eel(parent,x,y,z,s=1,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 limbTube(g,[[0,0,0.7],[0.25,0.08,0.2],[-0.2,-0.05,-0.35],[0.15,0.05,-0.85]],0.09,MM.olive);
 sph(0.13,MM.olive,0,0.02,0.78,g);
 for(const sd of[-1,1])sph(0.03,MM.eyeD,sd*0.08,0.08,0.86,g);
 swimmers.push({g,y,ph:rnd()*6.28,fish:true});return g}
function octopus(parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const head=sph(0.34,MM.octo,0,0.3,0,g);head.scale.set(0.9,1.05,0.9);
 for(const sd of[-1,1]){sph(0.055,MM.white,sd*0.2,0.38,0.26,g);sph(0.03,MM.eyeD,sd*0.2,0.38,0.31,g)}
 for(let i=0;i<8;i++){const a=i/8*6.28;
  limbTube(g,[[Math.cos(a)*0.24,0.12,Math.sin(a)*0.24],[Math.cos(a)*0.52,-0.08,Math.sin(a)*0.52],[Math.cos(a)*0.72,0.06,Math.sin(a)*0.72]],0.055,MM.octo)}
 swimmers.push({g,y,ph:rnd()*6.28,fish:true});return g}
function dryTree(parent,x,z,s=1){const tr=new THREE.Group();tr.position.set(x,0,z);tr.scale.setScalar(s);parent.add(tr);
 limbTube(tr,[[0,0,0],[0.12,0.8,0.05],[-0.08,1.45,0]],0.09,M.trunk);
 for(const [bx,bz,br] of [[0,0,0.85],[-0.62,0.15,0.58],[0.6,-0.1,0.62],[0.1,0.35,0.5]]){
  const c1=sph(br,MM.olive,bx,1.85+br*0.35,bz,tr);c1.scale.y=0.62}
 return tr}
function volcano(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 // Perisai lava Galapagos: teras berlapis lebar-rendah tidak beraturan, BUKAN kerucut simetris.
 const tiers=[[8.6,0.55,0,0,MM.lava],[7.4,0.6,-0.7,0.3,MM.lavaD],[6.1,0.62,0.5,-0.2,MM.lava],[4.9,0.6,-0.4,0.25,MM.dark2],[3.8,0.58,0.35,-0.15,MM.lava],[2.7,0.55,-0.2,0.1,MM.lavaD]];
 tiers.forEach(([r,h,ox,oz,m],i)=>{const t=cyl(r*0.86,r,h,m,ox,0.28+i*0.52,oz,g,26);
  t.scale.z=0.58+((i*37)%10)/48;t.scale.x=1+((i*53)%10-5)/42;t.rotation.y=i*0.47;t.castShadow=false});
 // kaldera dangkal tidak beraturan: cekungan gelap + cincin batu pecah (bukan torus/cakram)
 const cal=cyl(1.15,1.45,0.3,MM.dark2,-0.15,3.32,0.05,g,20);cal.scale.z=0.68;cal.castShadow=false;
 for(let i=0;i<14;i++){const a=i/14*6.28+(i%3)*0.14;
  const rk=sph(0.3+((i*53)%10)/38,i%2?MM.lavaD:MM.rock,-0.15+Math.cos(a)*(1.35+(i%4)*0.13),3.42,0.05+Math.sin(a)*0.95,g);
  rk.scale.y=0.55;rk.castShadow=false}
 // aliran lava gelap bertekstur menuruni lereng depan + parit
 for(let i=0;i<7;i++){const fx=-5.6+i*1.85+((i*41)%10)/22;
  const flow=sph(0.62,MM.dark2,fx,1.15-(i%3)*0.34,3.15-(i%2)*0.5,g);
  flow.scale.set(0.55,0.16,2.6);flow.rotation.x=0.42;flow.rotation.y=(i-3)*0.09;flow.castShadow=false;
  const flow2=sph(0.45,MM.lavaD,fx+0.55,2.05-(i%2)*0.3,2.15,g);
  flow2.scale.set(0.5,0.14,1.9);flow2.rotation.x=0.4;flow2.castShadow=false}
 // bongkahan lava + semak kering + pohon berlapis di kaki perisai
 for(let i=0;i<16;i++){const bx=-7.6+i*1.02+((i*29)%10)/18,bz=3.6+((i*43)%10)/9;
  const bk=sph(0.34+((i*31)%10)/26,i%3?MM.lavaD:MM.rock,bx,0.22,bz,g);bk.scale.y=0.6}
 for(let i=0;i<12;i++){const sx=-7.2+i*1.3+((i*37)%10)/20;
  const sh=sph(0.42+((i*47)%10)/30,i%2?MM.olive:MM.kelp,sx,0.4,4.35+((i*23)%10)/14,g);sh.scale.y=0.58}
 dryTree(g,-6.6,4.9,0.85);dryTree(g,7.0,4.7,0.95);dryTree(g,-8.8,3.6,0.7);dryTree(g,9.0,3.4,0.75);
 return g}
function shore(parent,opts={}){
 const ground=box(30,0.4,11,MM.lava,0,-0.22,0.8,parent);ground.castShadow=false;
 const sand=box(30,0.34,3.2,MM.sand,0,-0.2,-4.6,parent);sand.castShadow=false;
 const sea=box(34,0.3,10,MM.sea,0,-0.34,-10.5,parent);sea.castShadow=false;
 for(let i=0;i<5;i++){const foam=box(7+rnd()*5,0.07,0.42,MM.foam,-11+i*5.6,-0.12,-6.1-(i%2)*0.7,parent);foam.castShadow=false}
 for(let i=0;i<22;i++){const r=sph(0.2+rnd()*0.55,i%3?MM.lavaD:MM.rock,-13+rnd()*26,0.1,-3.4-rnd()*2.6,parent);r.scale.y=0.58}
 for(let i=0;i<14;i++){const r=sph(0.16+rnd()*0.4,i%2?MM.lavaL:MM.rock,-12+rnd()*24,0.08,2.8+rnd()*2.4,parent);r.scale.y=0.55}
 // rumput pantai + semak kering (dunia penuh)
 {const bladeGeo=new THREE.ConeGeometry(0.032,1,5);bladeGeo.translate(0,0.5,0);
  const blades=new THREE.InstancedMesh(bladeGeo,new THREE.MeshStandardMaterial({roughness:0.98}),900);
  const dummy=new THREE.Object3D(),col=new THREE.Color();let bi=0;
  for(let i=0;i<150&&bi<900;i++){const tx=-13.5+rnd()*27,tz=-3.2+rnd()*7.5;
   if(Math.abs(tx)<2.6&&tz>-1.6)continue;
   const nb=4+(rnd()*4|0);
   for(let b=0;b<nb&&bi<900;b++){const hgt=0.34+rnd()*0.55;
    dummy.position.set(tx+(rnd()-0.5)*0.34,0,tz+(rnd()-0.5)*0.34);
    dummy.rotation.set((rnd()-0.5)*0.55,rnd()*3.14,(rnd()-0.5)*0.55);
    dummy.scale.set(1,hgt,0.42);dummy.updateMatrix();
    blades.setMatrixAt(bi,dummy.matrix);
    blades.setColorAt(bi,col.set(['#8a9a4a','#6e7a34','#c4b06a','#4a7a3e'][bi%4]));bi++}}
  blades.count=bi;blades.castShadow=true;blades.receiveShadow=true;parent.add(blades)}
 for(let i=0;i<8;i++){const sh=sph(0.38+rnd()*0.4,i%2?MM.olive:MM.kelp,-12+i*3.4+(rnd()-0.5),0.34,-3.9-rnd()*0.8,parent);sh.scale.y=0.58}
 for(let i=0;i<18;i++){const cx=-13.5+i*1.6,cl=box(1.7,0.75+((i*37)%10)/16,0.9,i%3?MM.lavaD:MM.rock,cx,0.12,-6.35-((i*29)%10)/22,parent);
  cl.rotation.y=((i*41)%10-5)/28;cl.rotation.z=((i*31)%10-5)/60}
 dryTree(parent,-11.2,-2.2,1.0);dryTree(parent,11.4,-1.8,1.1);dryTree(parent,-12.6,0.8,0.85);dryTree(parent,12.8,1.2,0.9);
 volcano(parent,-11.5,-17.5,1.2);volcano(parent,12.5,-19.5,1.42);
 // burung jauh + kepiting merah
 for(let i=0;i<7;i++){const b=new THREE.Group();b.position.set(-9+i*3.1,6.4+(i%3)*0.9,-13-(i%2)*2.5);parent.add(b);
  for(const sd of[-1,1]){const w=box(0.62,0.045,0.16,MM.dark2,sd*0.3,0,0,b);w.rotation.z=sd*0.42}
  LEAPERS.push({g:b,x:b.position.x,y:b.position.y,ph:rnd()*6.28})}
 for(let i=0;i<5;i++){const cx=-6.5+i*3.3,cz=-3.9-(i%2)*0.8;
  const cb=sph(0.17,MM.red,cx,0.12,cz,parent);cb.scale.set(1.25,0.55,0.9);
  for(const sd of[-1,1]){sph(0.09,MM.red,cx+sd*0.24,0.14,cz+0.16,parent);
   for(let lI=0;lI<3;lI++)limbTube(parent,[[cx+sd*0.18,0.1,cz-0.05+lI*0.09],[cx+sd*0.4,0.04,cz-0.14+lI*0.13]],0.025,MM.red)}}
 if(opts.iguana){for(const [ix,iz,iry] of [[-5.6,-3.3,0.7],[6.2,-3.6,-0.8]]){
  const ig=new THREE.Group();ig.position.set(ix,0.16,iz);ig.rotation.y=iry;parent.add(ig);
  const ib=sph(0.34,MM.dark2,0,0.16,0,ig);ib.scale.set(0.72,0.62,1.7);
  sph(0.17,MM.dark2,0,0.3,0.62,ig);
  for(let sp=0;sp<8;sp++){const spike=mesh(new THREE.ConeGeometry(0.045,0.2,6),MM.dark2,0,0.42,0.45-sp*0.15,ig)}
  limbTube(ig,[[0,0.14,-0.55],[0.14,0.08,-1.15],[0.3,0.05,-1.65]],0.07,MM.dark2);
  for(const sd of[-1,1])for(const fz of[0.38,-0.38])limbTube(ig,[[sd*0.2,0.14,fz],[sd*0.42,0.02,fz+0.08]],0.055,MM.dark2)}}
 for(let i=0;i<9;i++){const b=sph(0.03+rnd()*0.035,MM.glow,-6+rnd()*12,0.8+rnd()*2.6,-4.6-rnd()*2.2,parent);
  b.castShadow=false;bubbles.push({m:b,y:b.position.y,ph:rnd()*6.28})}}
// SET A x0 pantai lava hook
const setA=new THREE.Group();scene.add(setA);let hookBird=null,hookSnake=null,hookFg=null;const setAHide=[];
{shore(setA,{iguana:true});
 setAHide.push(cormorant(setA,-1.7,-4.4,1.35,1.3,'dry',0));
 setAHide.push(cormorant(setA,-5.2,-5.4,1.1,1.35,'walk',0));
 setAHide.push(cormorant(setA,5.8,-5.8,0.95,-1.05,'stand',0));
 // HOOK tableau: cormorant utuh midground kanan sayap kering terbentang
 hookBird=cormorant(setA,0.5,0.7,1.4,1.12,'hookdry',0);
 hookSnake=cormorant(setA,3.5,-3.4,0.92,-1.3,'stand',0);
 hookFg=new THREE.Group();setA.add(hookFg);
 for(let i=0;i<22;i++){const gx=-2.6+rnd()*6.2,gz=3.7+rnd()*1.6;
  if(Math.abs(gx+0.14)<0.55)continue;
  const bl=mesh(new THREE.ConeGeometry(0.035,0.6+rnd()*0.55,5),i%3?MM.olive:MM.kelp2,gx,0.3,gz,hookFg);
  bl.rotation.set((rnd()-0.5)*0.5,rnd()*3,(rnd()-0.5)*0.5);bl.scale.z=0.45}
 const fgRock=sph(0.36,MM.lavaD,2.7,0.1,4.4,hookFg);fgRock.scale.y=0.55;
 setAHide.push(board('CANNOT FLY?!',-6.9,5.4,-4.2,0.18,0.95,setA,'TINY WINGS'));
 setAHide.push(board('FLIGHTLESS CORMORANT',7.0,5.4,-4.2,-0.18,0.95,setA,'GALAPAGOS, ECUADOR'));
 setAHide.push(board('TURQUOISE EYES',0,8.2,-11.0,0,1.02,setA,'ONLY ONE LIKE IT'))}
// SET B x+40 laut dangkal berenang
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{shore(setB);
 const water=box(20,0.24,7.5,MM.sea,0,0.02,-6.6,setB);water.castShadow=false;
 cormorant(setB,1.5,-5.6,1.45,1.3,'swim',0.16);
 cormorant(setB,-3.4,-6.8,1.15,1.35,'swim',0.14);
 cormorant(setB,5.9,-7.6,0.95,-1.1,'swim',0.14);
 fish(setB,-0.6,0.1,-4.7,1.1,1.2);fish(setB,3.6,0.05,-4.4,0.9,-1.0,MM.fishB);
 fish(setB,-5.4,0.08,-5.2,0.85,0.9,MM.fishB);fish(setB,6.8,0.1,-5.6,1.0,1.3);
 eel(setB,0.4,-0.02,-7.9,1.15,0.6);octopus(setB,4.7,-0.05,-7.4,1.05);
 for(let i=0;i<12;i++){const kx=-8.5+i*1.55,kz=-4.3-(i%3)*1.5;
  for(let bI=0;bI<3;bI++)limbTube(setB,[[kx+bI*0.18-0.18,-0.1,kz],[kx+bI*0.18-0.05,0.55+bI*0.22,kz+0.14],[kx+bI*0.18+0.12,1.05+bI*0.28,kz]],0.045,bI%2?MM.kelp:MM.kelp2)}
 board('TORPEDO FEET',-6.9,5.5,-4.2,0.18,0.92,setB,'WEBBED ENGINE');
 board('COLD UPWELLING',6.9,5.5,-4.2,-0.18,0.92,setB,'RICH FOOD NEAR SHORE');
 board('SKY FOR SEA',0,8.2,-11.0,0,1.0,setB,'SELECTION, NOT DECISION')}
// SET C x+80 koloni sarang
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{shore(setC,{iguana:true});
 for(const [nx,nz,ns,nry] of [[1.5,-4.7,1.4,1.25],[-3.6,-5.6,1.1,1.3],[5.7,-5.9,1.0,-1.25],[-6.8,-4.5,0.9,1.3]]){
  const nest=new THREE.Group();nest.position.set(nx,0,nz);setC.add(nest);
  cyl(1.05*ns,0.78*ns,0.34,MM.olive,0,0.17,0,nest,18);
  for(let i=0;i<20;i++){const a=i/20*6.28;
   limbTube(nest,[[Math.cos(a)*0.55*ns,0.36,Math.sin(a)*0.55*ns],[Math.cos(a)*1.0*ns,0.46,Math.sin(a)*1.0*ns]],0.045,i%2?MM.kelp:MM.wood2)}
  cormorant(setC,nx,nz,ns,nry,'nest',0.3)}
 board('NEST BY THE SHORE',-6.9,5.5,-4.2,0.18,0.92,setC,'SEAWEED + STICKS');
 board('SMALL COLONY',6.9,5.5,-4.2,-0.18,0.92,setC,'CHICKS NEAR THE SEA');
 board('CANNOT FLY AWAY',0,8.4,-11.0,0,1.0,setC,'NEW PREDATORS THREATEN')}
// SET D x+120 peta dua pulau + perlindungan
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{shore(setD);
 cormorant(setD,2.8,-4.5,1.3,1.3,'dry',0);
 cormorant(setD,-4.7,-5.6,1.0,1.3,'stand',0);
 // jaring ikan terdampar (ancaman, tanpa hewan terjerat)
 const net=new THREE.Group();net.position.set(6.3,0.35,-3.5);net.rotation.y=-0.4;setD.add(net);
 for(let i=0;i<6;i++){const v=cyl(0.016,0.016,1.7,MM.teal,-0.75+i*0.3,0,0,net,6);v.rotation.z=0.24}
 for(let i=0;i<5;i++){const hz=cyl(0.016,0.016,1.9,MM.teal,0,-0.62+i*0.31,0,net,6);hz.rotation.z=Math.PI/2}
 for(let i=0;i<5;i++)sph(0.075,MM.yellow,-0.8+i*0.4,0.92,0,net);
 cyl(0.05,0.06,1.5,MM.wood,-1.05,-0.25,-0.05,net,8);cyl(0.05,0.06,1.5,MM.wood,1.05,-0.25,-0.05,net,8);
 // perahu jauh
 const boat=new THREE.Group();boat.position.set(-8.6,0.12,-11.5);boat.rotation.y=0.5;setD.add(boat);
 const hull=box(2.6,0.55,0.95,MM.white,0,0.28,0,boat);hull.scale.z=0.9;
 box(1.1,0.75,0.8,MM.teal,-0.3,0.9,0,boat);cyl(0.045,0.045,2.0,MM.wood,0.75,1.4,0,boat,8);
 const sail=box(0.05,1.5,0.95,MM.white,0.82,1.55,0,boat);sail.rotation.z=0.12;
 const mapTex=canvasTex(640,768,(g,w,h)=>{g.fillStyle='#1e7a8e';g.fillRect(0,0,w,h);
  g.fillStyle='#7fd4dc';for(let i=0;i<40;i++){g.globalAlpha=0.4;g.fillRect((i*97)%w,(i*173)%h,34,4)}g.globalAlpha=1;
  const island=(x,y,r,hot)=>{g.fillStyle=hot?'#e85a10':'#8a9a6a';g.beginPath();
   g.ellipse(x,y,r,r*0.78,0.3,0,7);g.fill();
   g.fillStyle=hot?'#f2cf2c':'#6e7a52';g.beginPath();g.ellipse(x-r*0.2,y-r*0.18,r*0.42,r*0.3,0.3,0,7);g.fill()};
  island(150,300,86,true);island(330,360,128,true);
  island(480,250,62,false);island(520,430,54,false);island(400,560,48,false);island(210,540,44,false);
  g.fillStyle='#ffffff';g.textAlign='center';g.font='46px Anton, sans-serif';
  g.fillText('FERNANDINA',150,205);g.fillText('ISABELA',330,505);
  g.font='52px Anton, sans-serif';g.fillText('GALAPAGOS, ECUADOR',w/2,716);
  g.font='38px Anton, sans-serif';g.fillStyle='#ffe36b';g.fillText('ONLY TWO ISLANDS',w/2,64)});
 const map=mesh(new THREE.PlaneGeometry(3.2,3.85),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),-6.4,3.7,-8.9,setD);map.castShadow=false;
 box(3.4,4.05,0.12,MM.wood,-6.4,3.7,-9.08,setD);
 board('VULNERABLE',6.9,5.7,-4.2,-0.15,0.92,setD,'IUCN RED LIST');
 board('BIOSECURITY + DISTANCE',-6.9,6.1,-4.2,0.15,0.82,setD,'NEVER FEED WILDLIFE');
 board('PROTECT THE SHORE',0,8.4,-11.0,0,1.0,setD,'PEOPLE + RESERVE')}

// panel cormorant digenggam Mara
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshStandardMaterial({map:layerTex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.1,1.35,0.06,MM.wood,0,0,-0.05,panel);
 cyl(0.055,0.055,0.85,MM.wood2,0,-0.95,0.1,panel,12);sph(0.085,MM.wood2,0,-1.38,0.1,panel);box(1.16,0.09,0.09,MM.wood2,0,0.68,0.02,panel);box(1.16,0.09,0.09,MM.wood2,0,-0.68,0.02,panel)}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.56).addScaledVector(sd,0.3);P.y=0.94;
 panel.scale.setScalar(0.34);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.03);
 // mitten menutup gagang pusat panel (local 0,-0.95,0.1 x0.38) — kontak tengah terlihat
 arm(c,'Left',P.clone().addScaledVector(f,0.035).add(V(0,-0.32,0)),dirW(c,1,-0.4,0.3))}
// kamera digenggam Diego (var magnifier)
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
 arm(c,'Right',P.clone().addScaledVector(sd,-0.2).addScaledVector(f,0.14).add(V(0,-0.16,0)),dirW(c,-1,-0.3,0.4))}
// tongkat ukur ranger
const stick=new THREE.Group();scene.add(stick);
{cyl(0.035,0.045,2.5,MM.alu,0,0,0,stick,10);sph(0.075,MM.red,0,1.28,0,stick);
 for(let i=0;i<5;i++)box(0.22,0.06,0.06,i===2?MM.red:MM.white,0,0.9-i*0.45,0.05,stick);
 cyl(0.05,0.06,0.3,MM.black,0,-1.28,0,stick,8)}
function holdStick(c){stick.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.4).addScaledVector(sd,0.42);P.y=1.1;
 stick.scale.setScalar(0.6);stick.position.copy(P);stick.rotation.set(0.1,c.root.rotation.y,0.14);
 arm(c,'Left',P.clone().addScaledVector(f,0.1).add(V(0,0.16,0)),dirW(c,1,-0.4,0.3))}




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
const CARDS=[["CANNOT FLY?!", 285, 80, "#ffe36b"], ["SEABIRD?!", 285, 84, "#ffffff"], ["BECAUSE: TINY WINGS!", 285, 66, "#7ff2e2"], ["ONLY TWO ISLANDS", 285, 72, "#ffe36b"], ["THAT SEEMS RISKY", 285, 72, "#ffffff"], ["DRYING TINY WINGS?!", 285, 66, "#7ff2e2"], ["TURQUOISE EYES", 285, 76, "#ffe36b"], ["JUST WALKS?", 285, 80, "#ffffff"], ["SWIMS LIKE TORPEDO!", 285, 66, "#7ff2e2"], ["WEBBED FEET KICK", 285, 72, "#ffe36b"], ["FEET, NOT WINGS?", 285, 72, "#ffffff"], ["LEGS = ENGINE!", 285, 80, "#ff9a5a"], ["RICH COLD WATER", 285, 76, "#7ff2e2"], ["FLYING = RENT?", 285, 76, "#ffffff"], ["FLIGHT IS EXPENSIVE", 285, 66, "#ffe36b"], ["SELECTION DID IT", 285, 76, "#7ff2e2"], ["WHY DRY THEM?", 285, 80, "#ffffff"], ["INHERITED HABIT", 285, 76, "#ffe36b"], ["NESTS BY SHORE", 285, 76, "#7ff2e2"], ["SWIM TO ESCAPE?", 285, 76, "#ffffff"], ["CANNOT FLY AWAY", 285, 76, "#ff9a7a"], ["NEW PREDATORS", 285, 80, "#ff9a7a"], ["OLD BARGAIN BROKE", 285, 72, "#ffffff"], ["EL NINO CUTS FOOD", 285, 72, "#ff9a7a"], ["HALVED TO ~400", 285, 76, "#ff9a7a"], ["TERRIFYING", 285, 84, "#ffffff"], ["VULNERABLE", 285, 84, "#ff9a7a"], ["NETS + DISEASE", 285, 80, "#ffe36b"], ["GUARD THE SHORE?", 285, 72, "#ffffff"], ["BIOSECURITY + DISTANCE", 285, 58, "#7ff2e2"], ["NEVER APPROACH", 285, 76, "#ffe36b"], ["TORPEDO FEET!", 285, 80, "#ffffff"], ["SKY FOR SEA", 285, 84, "#7ff2e2"], ["RESPECT FROM AFAR", 285, 72, "#7ff2e2"], ["I BELIEVE IT!", 285, 80, "#ffffff"], ["FLIGHTLESS CORMORANT", 285, 62, "#ffe36b"]]
const OFFS=[0, 0, 0, 0, 0, 0, 0, 0, 0, 40, 40, 40, 40, 40, 40, 40, 40, 40, 0, 80, 80, 80, 80, 80, 120, 120, 120, 120, 120, 120, 120, 0, 0, 120, 0, 0]
const TYPES=["hero", "whip", "snap", "crane", "ots", "dolly", "hero", "snap", "ots", "crane", "hero", "snap", "dolly", "ots", "hero", "snap", "whip", "snap", "crane", "hero", "ots", "crane", "whip", "hero", "ots", "whip", "hero", "crane", "ots", "hero", "crane", "whip", "dolly", "crane", "hero", "crane"]
// ===== ANTI-MONOTON VARIASI (Kondo 14 Des 2026 03:41 WIB) — SHOT-PLAN-TEMPLATE.md =====
// Lokasi: anchor OFFS + excursion insert sub-lokasi lain tiap shot ke-3 (set sama <=2 berurutan, 4 sub-lokasi tersebar).
// Staging 6 berputar + mirror, aksi fisik 8 berputar (walk/run/sneak/agree/headShake/sad + point/wave/hold), insert hewan/benda, kamera TYPES tanpa label sama berurutan + mirror x.
const STAGE=[[-0.95,0.45,1.1,-0.35,0.1,-0.16],[1.05,0.3,-1.15,-0.5,-0.12,0.18],[-1.45,-0.4,1.3,-0.9,0.45,-0.4],[-1.25,0.55,1.4,-0.9,0.15,-0.1],[-1.55,-0.9,1.25,0.55,0.1,-0.15],[-0.7,-1.1,0.85,-1.4,0.35,-0.35]];
const AKSI=['point-hewan','wave-kaget','geleng-setuju','jalan-masuk','lari-masuk','sneak-hewan','berdua-point','setuju-kalah'];
const VARIASI=[];
for(let li=0;li<36;li++){const anchor=OFFS[li],type=TYPES[li];
 const excursion=li%3===2&&li!==35;
 const off=excursion?(anchor+40*(1+((li/3|0)%3)))%160:anchor;
 const st=li%6,ak=li%8,mx=li%2?-1:1;
 const fokus=li===0?'karakter+hewan-hook':excursion?'hewan/benda-insert':(type==='crane'?'lingkungan-wide':(type==='ots'||type==='snap')?'benda/hewan':'karakter');
 VARIASI.push({shot:li+1,lokasi:off,sudut:excursion?'ECU-insert':type,staging:st,aksi:AKSI[ak],fokus});
 shot(li,t=>{hideAll();if(hookBird){hookBird.visible=li===0;hookSnake.visible=li===0;hookFg.visible=li===0;setAHide.forEach(o=>o.visible=li!==0)}const sp=SPEAKER[li];const u=prog(t,li),eu=eio(u);
  const s=STAGE[st];let x1=off+mx*s[0],z1=s[1],x2=off+mx*s[2],z2=s[3];
  if(ak===3)x1+=(1-eu)*-2.6*mx;
  if(ak===4)x2+=(1-eio(Math.min(1,u*1.8)))*2.8*mx;
  if(ak===5)z1-=eu*1.1;
  duo(x1,z1,x2,z2,mx*s[4],mx*s[5]);
  idle(maya,t);idle(finn,t);
  if(ak===3)SR.clipAt(maya,'walk',t*1.5);
  if(ak===4&&u<0.55)SR.clipAt(finn,'run',t*1.8);
  if(ak===5)SR.clipAt(maya,'sneak_pose',0.4+eu*0.8);
  if(ak===2){SR.clipAt(finn,'headShake',t);SR.clipAt(maya,'agree',t)}
  if(ak===7){SR.clipAt(maya,'agree',t);SR.clipAt(finn,'sad_pose',0.5)}
  face(maya,sp==='maya'?'grin':'wide');face(finn,sp==='finn'?'wide':'calm');
  if(li===35){wave(maya,t);face(maya,'grin');face(finn,'grin')}
  else if(ak===1){wave(maya,t);pointAt(finn,V(off-mx*0.4,2.2,-4.5))}
  else if(ak===6){pointAt(maya,V(off+mx*0.4,2.4,-4.5));pointAt(finn,V(off-mx*1.2,1.6,-4.2),'Left')}
  else if(ak===0||ak===5)pointAt(maya,V(off-mx*2.6,1.3,-4.2));
  else pointAt(maya,V(off+mx*0.4,2.2,-4.5));
  if(ak!==1&&li!==35)holdPanel(maya);
  if(li!==35&&ak!==6)holdMagnifier(finn);
  if(off===120||off===80||li%4===1){place(guide,off+(li%8<4?-3.4:3.4),0.25,li%8<4?0.45:-0.45);idle(guide,t);face(guide,'calm');holdStick(guide)}
  else if(li===35){place(guide,off-3.5,-2.5,0.45);idle(guide,t);face(guide,'grin');wave(guide,t+0.4)}
  if(li===30||li===33||li===35){const cx=[-4.6,-3.1,3.0,4.5,5.9];
   crowd.slice(1).forEach((c,i)=>{place(c,off+cx[i],-2.7-(i%2)*0.8,cx[i]<0?0.3:-0.3);idle(c,t);face(c,'grin');if(li===35)wave(c,t+i*0.22)})}
  if(li===35){place(maya,off-0.55,0.95,0.18);idle(maya,t);face(maya,'grin');wave(maya,t);
   place(finn,off+1.02,0.1,-0.22);idle(finn,t);face(finn,'grin');panel.visible=false;magnifier.visible=false;
   const eu2=camU(t,li);dofAp=0.0035;look(vl(V(off-0.2,1.25,5.5),V(off-0.1,1.18,5.05),eu2),vl(V(off+0.05,1.42,-2),V(off+0.08,1.46,-2.2),eu2),lerp(52,49,eu2))}
  else if(li===0){place(maya,-0.22,5.44,0.22);idle(maya,t);face(maya,'grin');finn.root.visible=false;pointAt(maya,V(1.9,1.15,-1.2));panel.visible=false;magnifier.visible=false;
   const hu=camU(t,li);dofAp=0.0035;look(vl(V(0.04,1.04,8.28),V(0.15,0.84,7.94),hu),vl(V(0.3,2.04,-2),V(0.33,1.99,-2),hu),lerp(59.5,57.6,hu))}
  else if(li===6){camSnap(t,li,V(-0.4,1.9,2.6),V(-0.2,1.75,1.9),V(-1.65,1.35,-4.35),V(-1.6,1.4,-4.4))}else if(li===15){camSnap(t,li,V(40.1,2.5,1.9),V(40.5,2.15,0.7),V(41.5,0.8,-5.5),V(41.55,0.85,-5.6))}else if(li===21){camCrane(t,li,V(off-1.8,4.6,6.4),V(off-0.9,3.4,4.6),V(off+1.4,0.9,-4.6),V(off+1.5,1.0,-4.7))}
  else if(excursion)camSnap(t,li,V(off-mx*0.6,1.9,3.4),V(off-mx*0.9,1.7,2.6),V(off-mx*2.2,1.3,-3.6),V(off-mx*2.3,1.25,-3.8));
  else if(type==='hero')camHero(t,li,V(off-mx*0.1,0.95,4.7),V(off-mx*0.12,1.08,4.15),V(off+mx*0.1,1.95,-2),V(off+mx*0.12,2.05,-2.3));
  else if(type==='ots')camOTS(t,li,V(off+mx*2.1,1.6,2.9),V(off+mx*1.85,1.55,2.25),V(off-mx*0.5,1.5,-2.2),V(off-mx*0.55,1.55,-2.5));
  else if(type==='snap')camSnap(t,li,V(off+mx*1.0,2.5,5.8),V(off+mx*0.7,2.35,4.4),V(off+mx*0.3,2.7,-3.2),V(off+mx*0.32,2.75,-3.5));
  else if(type==='crane')camCrane(t,li,V(off+mx*0.5,4.2,8.2),V(off+mx*0.1,2.7,6.1),V(off+mx*0.3,1.65,-3.2),V(off+mx*0.4,1.6,-3.6));
  else if(type==='whip')camWhip(t,li,V(off-mx*2.7,1.6,4.1),V(off+mx*2.1,1.6,3.9),V(off-mx*1.1,1.5,-1.4),V(off+mx*0.8,1.5,-1.4));
  else camDollyZoom(t,li,V(off+mx*1.9,1.45,2.9),V(off+mx*2.5,1.6,4.4),V(off,1.4,-1.6),V(off-mx*0.1,1.45,-1.8));
  shadowR=type==='crane'?16:11;
  if(sp==='finn')bangAt=headC(finn).add(V(0.32,0.55,0));
  cardAt=CARDS[li];});}
// Baris 4 dipecah dua shot visual (5,0dtk -> 2,5+2,5): paruh kedua OTS peta Fernandina+Isabela.
SHOTS.splice(4,0,{t0:L(3)+2.42,li:3,fn:t=>{hideAll();if(hookBird){hookBird.visible=false;hookSnake.visible=false;hookFg.visible=false;setAHide.forEach(o=>o.visible=true)}
 const off=120,u=clamp((t-(L(3)+2.42))/2.58),eu=eio(u);
 duo(off-1.5,0.6,off+1.1,-0.2,0.55,-0.4);idle(maya,t);idle(finn,t);
 face(maya,'grin');face(finn,'wide');pointAt(maya,V(off-6.4,3.9,-8.9));holdPanel(maya);holdMagnifier(finn);
 place(guide,off+3.2,-1.6,-0.45);idle(guide,t);face(guide,'calm');holdStick(guide);
 dofAp=0.005;look(vl(V(off+0.6,2.2,6.4),V(off-0.7,2.6,4.9),eu),vl(V(off-2.2,2.4,-4),V(off-4.6,3.2,-8.6),eu),lerp(50,42,eu));
 shadowR=14;cardAt=['FERNANDINA + ISABELA',285,62,'#ffe36b'];}});
window.__variasi=VARIASI;
for(let i=1;i<VARIASI.length;i++){const a=VARIASI[i-1],b=VARIASI[i];const sama=(a.lokasi===b.lokasi)+(a.sudut===b.sudut)+(a.aksi===b.aksi)+(a.fokus===b.fokus);if(sama>1)console.warn('ANTI-MONOTON baris mirip',i,i+1,sama)}
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(["cormorant", "cannot", "fly", "seabird", "because", "wings", "third", "only", "flightless", "fernandina", "isabela", "galapagos", "two", "islands", "risky", "dry", "tiny", "dark", "brown", "turquoise", "eyes", "hooked", "beak", "metre", "kilograms", "walks", "swims", "torpedo", "webbed", "feet", "underwater", "fish", "eels", "octopus", "legs", "engine", "upwelling", "predators", "rent", "muscles", "expensive", "selection", "smaller", "stronger", "habit", "nests", "seaweed", "colony", "escape", "introduced", "cats", "dogs", "rats", "pigs", "el", "nino", "halved", "four", "hundred", "vulnerable", "disease", "nets", "oil", "biosecurity", "distance", "ecuador", "protect", "never", "evolution", "sky", "sea", "afar", "subscribe", "share"]);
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
 const tanF=Math.tan(fov*Math.PI/360),dNeed=0.66/(0.25*2*tanF*(WW/HH));
 const dir=cam0.clone().sub(head);const dist=dir.length();dir.normalize();dir.y=clamp(dir.y,-0.12,0.42);dir.normalize();
 camera.updateMatrixWorld(true);const hn0=head.clone().project(camera);
 // NO-GETAR (Kondo 13 Des 2026): boolean threshold reframe snapped wide<->close on alternate
 // frames. Continuous seek-safe blend instead: weight eases in over the line and scales
 // with how far the shot camera is from dialogue distance. No snap. (pola svalbard-vault)
 const excess=clamp((dist-dNeed*0.75)/(dNeed*0.35));
 const edge=clamp((Math.abs(hn0.x)-0.42)/0.3);
 const w=(li===0||li===35?0:1)*eio(clamp(prog(t,li)/0.22))*clamp(Math.max(excess,edge))*0.92;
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
 {const EXP={4:0.78,5:0.92,7:0.9,15:0.98,16:0.88,29:0.78};
  const cur=EXP[li]||0.83,prv=li>0?(EXP[li-1]||0.83):cur;
  renderer.toneMappingExposure=lerp(prv,cur,eio(clamp(prog(t,li)/0.25)))}
 if(talking(li,t)){if(sp==='maya'&&maya.root.visible)face(maya,'talk');if(sp==='finn'&&finn.root.visible)face(finn,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 for(const s of swimmers){s.g.position.y=s.y+Math.sin(t*0.8+s.ph)*(s.fish?0.07:0.11);s.g.rotation.z=Math.sin(t*0.6+s.ph)*0.03}
 for(const b of bubbles){b.m.position.y=b.y+((t*0.22+b.ph)%1.6)}
 if(glowLayer)glowLayer.material.emissiveIntensity=0.6+0.3*Math.sin(t*1.8);
 for(const h of TARHEADS){h.g.rotation.y=Math.sin(t*0.55+h.ph)*0.13;h.g.rotation.z=Math.sin(t*0.8+h.ph)*0.06}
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
