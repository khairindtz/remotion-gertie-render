// Video 257 Harpy Eagle — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const scene=new THREE.Scene();scene.background=new THREE.Color('#8fc3b8');
scene.fog=new THREE.Fog('#a8c8a0',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#6a7a55',2.85);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=1.23;U.uSat.value=1.08;U.uCon.value=1.12;U.uWarm.value=0.09;U.uVig.value=0.20;U.uTeal.value=0.06;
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
const maya=SR.build({...base,jacket:'#8a7a3e',jacket2:'#5e5228',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#0e7a6e'],hat:'boonie',hatCol:'#c8a84e'});
const finn=SR.build({...base,jacket:'#2a65a8',jacket2:'#1c4a7e',style:'tunic',details:['collar','belt'],beltCol:'#3a2416',pattern:['stripes','#ffffff'],hat:'cap',hatCol:'#1c5a8e'});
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
let seed=255;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5f9db4');gr.addColorStop(0.55,'#c4dcc4');gr.addColorStop(1,'#f2d898');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 for(let i=0;i<18;i++){const cl=new THREE.Group();const layer=i%3;cl.position.set(-55+rnd()*110,15+layer*5+rnd()*4,-42-layer*14-rnd()*10);scene.add(cl);
  const cm=new THREE.MeshBasicMaterial({color:layer?'#eef2e2':'#f7f3e2',fog:false});
  for(let k=0;k<6;k++){const s=sph(2.2+rnd()*2.4,cm,k*2.3-5.5,rnd()*0.9,rnd()*1.6,cl);s.scale.y=0.42;s.castShadow=false;s.receiveShadow=false}}}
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



























// ===== Video 257 sets ref ref-photos/: kepala abu pucat, jambul ganda abu-hitam, disk wajah,
// pita dada hitam, perut putih, sayap slate gelap lebar, ekor bergaris, kaki kuning tebal,
// cakar belakang sangat besar =====
const texCanopy=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#2e5e34';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=['#3a7440','#26502c','#4a8a4c','#5da05a','#1e4226'][i%5];g.globalAlpha=0.75;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,7+rnd()*20,4+rnd()*10,rnd()*3,0,7);g.fill()}g.globalAlpha=1},7,7);
const texFeather=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#3a4048';g.fillRect(0,0,w,h);
 for(let rI=0;rI<12;rI++)for(let cI=0;cI<9;cI++){const x=cI*58+(rI%2)*29,y=rI*44;
  g.fillStyle=['#454d56','#31373f','#525b64','#282e35'][(rI+cI)%4];
  g.beginPath();g.ellipse(x,y,32,26,0,0,7);g.fill();
  g.strokeStyle='#22272d';g.lineWidth=3;g.beginPath();g.ellipse(x,y,32,26,0,0.15,2.9);g.stroke()}},3,3);
const texBarkS=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5a4630';g.fillRect(0,0,w,h);
 for(let i=0;i<800;i++){g.fillStyle=['#46351f','#6e5838','#3a5a34','#33261a'][i%4];g.globalAlpha=0.5;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,6+rnd()*24,3+rnd()*11,rnd()*3,0,7);g.fill()}g.globalAlpha=1},3,3);
const layerTex=canvasTex(512,640,(g,w,h)=>{
 g.fillStyle='#f6ecd2';g.fillRect(0,0,w,h);g.strokeStyle='#2a1c10';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 // double crest grey-black
 g.strokeStyle='#2c3138';g.lineCap='round';
 for(const sd of[-1,1])for(let i=0;i<6;i++){const a=Math.PI*(0.55+0.4*i/5)*sd;
  const x=w*0.5+Math.sin(a)*150,y=205-Math.cos(a)*125;
  g.lineWidth=13;g.beginPath();g.moveTo(w*0.5+Math.sin(a)*60,215-Math.cos(a)*55);g.lineTo(x,y);g.stroke();
  g.fillStyle='#2c3138';g.beginPath();g.ellipse(x,y,16,30,Math.sin(a),0,7);g.fill()}
 // facial disc
 g.fillStyle='#9aa2a8';g.strokeStyle='#2a1c10';g.lineWidth=7;
 g.beginPath();g.ellipse(w*0.5,245,105,100,0,0,7);g.fill();g.stroke();
 g.fillStyle='#c9ced2';g.beginPath();g.ellipse(w*0.5,248,78,80,0,0,7);g.fill();
 // hooked black beak
 g.fillStyle='#22262c';g.beginPath();g.moveTo(w*0.5-30,215);g.quadraticCurveTo(w*0.5,200,w*0.5+30,215);
 g.quadraticCurveTo(w*0.5+24,285,w*0.5,325);g.quadraticCurveTo(w*0.5-24,285,w*0.5-30,215);g.fill();g.stroke();
 for(const sd of[-1,1]){g.fillStyle='#1a120c';g.beginPath();g.arc(w*0.5+sd*48,232,14,0,7);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.arc(w*0.5+sd*48-4,227,4,0,7);g.fill()}
 // white belly + black breast band + slate wings
 g.fillStyle='#f2f2ee';g.beginPath();g.ellipse(w*0.5,425,100,72,0,0,7);g.fill();g.stroke();
 g.fillStyle='#171a1f';g.beginPath();g.ellipse(w*0.5,385,102,30,0,0,Math.PI);g.fill();
 g.fillStyle='#31373f';g.beginPath();g.ellipse(w*0.5-95,430,42,58,0.4,0,7);g.fill();
 g.beginPath();g.ellipse(w*0.5+95,430,42,58,-0.4,0,7);g.fill();
 // thick yellow legs + huge rear talon
 g.strokeStyle='#e8b81e';g.lineWidth=17;
 for(const sd of[-1,1]){g.beginPath();g.moveTo(w*0.5+sd*38,480);g.lineTo(w*0.5+sd*46,540);g.stroke()}
 g.strokeStyle='#171a1f';g.lineWidth=11;
 g.beginPath();g.moveTo(w*0.5+46,540);g.quadraticCurveTo(w*0.5+95,545,w*0.5+88,585);g.stroke();
 g.textAlign='center';g.font='58px Anton, sans-serif';g.fillStyle='#1e4a2a';g.fillText('HARPY EAGLE',w/2,h*0.90);
 g.font='50px Anton, sans-serif';g.fillStyle='#c83a10';g.fillText('GRIZZLY TALON?!',w/2,h*0.97);});
const MM={feather:mat('#ffffff',0.95,0,texFeather),slate:mat('#31373f',0.95),grey:mat('#9aa2a8',0.95),
 pale:mat('#c9ced2',0.9),white:mat('#f2f2ee',0.9),black:mat('#171a1f',0.85),blackSoft:mat('#262b32',0.95),
 beak:mat('#22262c',0.4),eye:mat('#1a120c',0.25),legY:mat('#e8b81e',0.65),claw:mat('#14161a',0.45),
 canopy:mat('#ffffff',1,0,texCanopy),bark:mat('#ffffff',0.95,0,texBarkS),barkD:mat('#46351f',0.95),
 leaf:mat('#4c9455',0.98),leaf2:mat('#63b068',0.98),leaf3:mat('#7ab86a',0.98),leafD:mat('#43855a',0.98),
 wood:mat('#6e5136',0.95),wood2:mat('#83643f',0.95),deck:mat('#c2a37c',0.97,0,texBarkS),deck2:mat('#a98a64',0.97,0,texBarkS),soil:mat('#8a6a44',0.98),soilD:mat('#6e5232',0.98),
 rock:mat('#8a8f88',0.95),steel:mat('#8a9298',0.35,0.8),alu:mat('#c8ccd0',0.3,0.85),
 red:mat('#c83a2a',0.6),yellow:mat('#f2cf2c',0.6),teal:mat('#0e7a6e',0.6),olive:mat('#6a7a3a',0.85),
 sloth:mat('#7a6248',0.98),slothD:mat('#5a4630',0.98),faceTan:mat('#e6d3ae',0.9),
 monkey:mat('#6e4e30',0.95),monkeyD:mat('#4e3620',0.95),
 glass:new THREE.MeshStandardMaterial({color:'#bfe0ea',transparent:true,opacity:0.32,roughness:0.08}),
 glow:new THREE.MeshStandardMaterial({color:'#ffe36b',emissive:'#c89a1e',emissiveIntensity:0.8,roughness:0.4})};
const swimmers=[],bubbles=[],snowflakes=[],TARHEADS=[],LEAPERS=[],HOPPERS=[];let glowLayer=null;
function limbTube(parent,pts,r,material){const curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const m=mesh(new THREE.TubeGeometry(curve,16,r,7),material,0,0,0,parent);return m}
function harpyBird(parent,x,z,s=1,ry=0,mode='stand',y=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const bodyY=mode==='nest'?0.92:1.18;
 const body=sph(0.55,MM.feather,0,bodyY,0,g);body.scale.set(0.78,0.95,1.25);body.rotation.x=0.32;
 const belly=sph(0.44,MM.white,0,bodyY-0.2,0.3,g);belly.scale.set(0.66,0.95,0.72);belly.rotation.x=0.3;
 const band=sph(0.46,MM.black,0,bodyY+0.12,0.34,g);band.scale.set(0.72,0.42,0.6);band.rotation.x=0.35;
 for(const sd of[-1,1]){
  const spread=(mode==='strike'||mode==='fly');
  const wg=new THREE.Group();wg.position.set(sd*0.4,bodyY+0.3,0.05);g.add(wg);
  wg.rotation.z=spread?sd*-1.25:sd*0.12; if(spread)wg.rotation.y=sd*-0.15;
  const cov=sph(0.55,MM.feather,sd*0.2,-0.34,-0.34,wg);cov.scale.set(0.42,1.05,1.5);cov.rotation.x=0.4;
  for(let f=0;f<7;f++){const prim=box(0.22,0.05,1.25,MM.slate,sd*(0.26+f*0.11),-0.72-f*0.07,-0.8-f*0.06,wg);
   prim.rotation.x=0.5;prim.rotation.y=sd*f*0.09}}
 // long banded tail
 for(let i=-2;i<=2;i++){for(let bI=0;bI<4;bI++){
   const seg=box(0.15,0.045,0.4,[MM.grey,MM.black,MM.grey,MM.black][bI],i*0.12,bodyY-0.28-bI*0.2,-0.72-bI*0.3,g);
   seg.rotation.x=0.55;seg.rotation.y=i*0.04}}
 // head with facial disc + double crest
 const headG=new THREE.Group();headG.position.set(0,bodyY+0.72,0.42);headG.scale.setScalar(1.25);g.add(headG);
 TARHEADS.push({g:headG,ph:rnd()*6.28});
 if(mode==='strike')headG.rotation.x=0.35;
 const disc=sph(0.32,MM.grey,0,0.02,-0.06,headG);disc.scale.set(1.18,1.18,0.55);
 const head=sph(0.26,MM.pale,0,0.04,0.02,headG);head.scale.set(0.82,0.95,0.9);
 for(const sd of[-1,1])for(let i=0;i<6;i++){const a=sd*(0.25+0.55*i/5);
  const cx=Math.sin(a)*0.4,cy=0.18+Math.cos(a)*0.34;
  limbTube(headG,[[Math.sin(a)*0.1,0.16,-0.14],[cx*0.7,cy*0.85,-0.24],[cx,cy,-0.3]],0.028,MM.blackSoft);
  const pad=sph(0.088,MM.blackSoft,cx,cy,-0.3,headG);pad.scale.set(0.7,1.9,0.42);pad.rotation.z=-a}
 const cere=sph(0.1,MM.grey,0,0.12,0.24,headG);cere.scale.set(0.9,0.7,0.8);
 const upper=mesh(new THREE.ConeGeometry(0.13,0.46,12),MM.beak,0,0.0,0.36,headG);
 upper.rotation.x=Math.PI/2+0.45;upper.scale.set(0.85,1,1);
 const hook=mesh(new THREE.ConeGeometry(0.085,0.34,10),MM.beak,0,-0.22,0.5,headG);hook.rotation.x=2.8;
 limbTube(headG,[[0,-0.14,0.2],[0,-0.22,0.38],[0,-0.26,0.46]],0.055,MM.beak);
 for(const sd of[-1,1]){
  const brow=box(0.18,0.06,0.2,MM.grey,sd*0.14,0.2,0.16,headG);brow.rotation.z=sd*-0.3;
  sph(0.055,MM.eye,sd*0.16,0.1,0.2,headG);
  const hi=sph(0.018,MM.white,sd*0.16-0.02,0.14,0.24,headG);hi.castShadow=false}
 // thick yellow legs + huge talons, rear claw longest
 for(const sd of[-1,1]){
  const striking=(mode==='strike'&&sd===1);
  const hipY=bodyY-0.42;
  if(striking){
   const thigh=sph(0.22,MM.white,sd*0.24,hipY-0.1,0.34,g);thigh.scale.set(0.8,1.1,1.0);thigh.rotation.x=-0.8;
   limbTube(g,[[sd*0.24,hipY-0.24,0.52],[sd*0.26,0.62,0.86],[sd*0.26,0.5,1.14]],0.075,MM.legY);
   for(const [tx,tz,ta,cl] of [[-0.13,0.2,0.5,0.3],[0,0.26,0,0.34],[0.13,0.2,-0.5,0.3],[0.02,-0.3,3.14,0.52]]){
    const toe=cyl(0.045,0.055,0.3,MM.legY,sd*0.26+tx,0.46,1.14+tz,g,8);
    toe.rotation.x=Math.PI/2.2;toe.rotation.y=ta;
    const claw=mesh(new THREE.ConeGeometry(0.045,cl,8),MM.claw,sd*0.26+tx*1.8,0.4,1.14+tz*1.75,g);
    claw.rotation.x=tz>0?2.3:0.9;claw.rotation.y=ta}
  }else{
   const footY=mode==='fly'?0.5:(mode==='nest'?0.08:0.52), footZ=mode==='nest'?0.15:0.1;
   const thigh=sph(0.22,MM.white,sd*0.24,hipY-0.14,0.14,g);thigh.scale.set(0.8,1.2,0.95);
   limbTube(g,[[sd*0.24,hipY-0.3,0.16],[sd*0.25,(hipY+footY)/2,footZ],[sd*0.25,footY+0.06,footZ]],0.075,MM.legY);
   for(let rI=0;rI<4;rI++){const ring=mesh(new THREE.TorusGeometry(0.08,0.02,6,12),MM.yellow,sd*0.25,footY+0.14+rI*0.11,footZ,g);ring.rotation.x=Math.PI/2}
   for(const [tx,tz,ta,cl] of [[-0.14,0.17,0.5,0.28],[0,0.22,0,0.32],[0.14,0.17,-0.5,0.28],[0,-0.24,3.14,0.5]]){
    const toe=cyl(0.045,0.055,0.28,MM.legY,sd*0.25+tx,footY+0.03,footZ+tz,g,8);
    toe.rotation.x=Math.PI/2;toe.rotation.y=ta;
    const claw=mesh(new THREE.ConeGeometry(0.045,cl,8),MM.claw,sd*0.25+tx*1.8,footY-0.02,footZ+tz*1.7,g);
    claw.rotation.x=tz>0?2.5:0.7;claw.rotation.y=ta}}}
 if(mode==='nest'){
  const chick=new THREE.Group();chick.position.set(0.82,0.02,0.5);chick.scale.setScalar(1.95);g.add(chick);
  const cb=sph(0.32,MM.white,0,0.4,0,chick);cb.scale.set(0.85,0.95,1.0);
  sph(0.2,MM.pale,0,0.8,0.2,chick);
  for(let i=0;i<7;i++){const a=(i/6-0.5)*1.6;const sp=mesh(new THREE.ConeGeometry(0.035,0.3,6),MM.grey,Math.sin(a)*0.2,0.95+Math.cos(a)*0.14,0.02,chick);sp.rotation.z=-a}
  limbTube(chick,[[0,0.78,0.36],[0,0.68,0.5],[0,0.56,0.47]],0.05,MM.beak);
  for(const sd of[-1,1])sph(0.035,MM.eye,sd*0.11,0.85,0.34,chick);
  for(const sd of[-1,1])limbTube(chick,[[sd*0.13,0.28,0.12],[sd*0.15,0.04,0.18]],0.04,MM.legY)}
 HOPPERS.push({g,x,y,ph:rnd()*6.28});
 return g}
function sloth(parent,x,z,s=1,ry=0,y=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const branch=cyl(0.09,0.11,2.6,MM.bark,0,1.95,0,g,10);branch.rotation.z=Math.PI/2;
 const body=sph(0.42,MM.sloth,0,1.05,0,g);body.scale.set(0.8,1.15,0.75);
 const belly=sph(0.34,MM.slothD,0,0.95,0.16,g);belly.scale.set(0.72,1.05,0.6);
 for(const sd of[-1,1]){
  limbTube(g,[[sd*0.3,1.42,0.05],[sd*0.48,1.78,0.02],[sd*0.42,1.98,0]],0.085,MM.sloth);
  for(let cI=0;cI<3;cI++){const cl=mesh(new THREE.ConeGeometry(0.03,0.22,7),MM.claw,sd*0.42+(cI-1)*0.07,2.02,0.05,g);cl.rotation.x=2.4}
  limbTube(g,[[sd*0.26,0.62,0.05],[sd*0.44,0.4,0.12],[sd*0.4,0.16,0.2]],0.08,MM.sloth)}
 const face=sph(0.24,MM.faceTan,0,1.62,0.14,g);face.scale.set(0.9,0.95,0.75);
 for(const sd of[-1,1]){const mask=sph(0.09,MM.slothD,sd*0.1,1.68,0.3,g);mask.scale.set(0.7,1.3,0.4);mask.rotation.z=sd*0.4;
  sph(0.035,MM.eye,sd*0.1,1.68,0.35,g)}
 sph(0.045,MM.black,0,1.56,0.36,g);
 return g}
function monkey(parent,x,z,s=1,ry=0,y=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const body=sph(0.34,MM.monkey,0,0.62,0,g);body.scale.set(0.8,1.05,0.75);
 const belly=sph(0.26,MM.faceTan,0,0.56,0.16,g);belly.scale.set(0.7,0.95,0.55);
 sph(0.22,MM.monkeyD,0,1.14,0.05,g);
 const face=sph(0.17,MM.faceTan,0,1.1,0.18,g);face.scale.set(0.9,0.9,0.65);
 for(const sd of[-1,1]){sph(0.09,MM.monkeyD,sd*0.24,1.18,0.02,g);sph(0.032,MM.eye,sd*0.08,1.16,0.32,g);
  limbTube(g,[[sd*0.28,0.85,0.05],[sd*0.5,0.55,0.18],[sd*0.46,0.2,0.3]],0.065,MM.monkey);
  limbTube(g,[[sd*0.2,0.34,0.1],[sd*0.42,0.16,0.3],[sd*0.4,0.05,0.5]],0.075,MM.monkey)}
 limbTube(g,[[0,0.42,-0.24],[-0.5,0.5,-0.55],[-0.72,1.0,-0.5],[-0.45,1.35,-0.35]],0.045,MM.monkeyD);
 return g}
function bigTree(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.34,0.62,5.2,MM.bark,0,2.6,0,g,12);
 for(let i=0;i<4;i++){const a=i/4*6.28+0.5;
  const but=box(0.18,1.7,1.1,MM.barkD,Math.cos(a)*0.62,0.8,Math.sin(a)*0.62,g);but.rotation.y=-a}
 for(let i=0;i<6;i++){const a=i/6*6.28+0.3;
  limbTube(g,[[0,4.6,0],[Math.cos(a)*1.3,5.7,Math.sin(a)*1.0],[Math.cos(a)*2.5,6.4,Math.sin(a)*1.9]],0.11,MM.barkD);
  limbTube(g,[[Math.cos(a)*1.6,5.9,Math.sin(a)*1.2],[Math.cos(a)*1.8,4.4,Math.sin(a)*1.35],[Math.cos(a)*1.7,3.0,Math.sin(a)*1.3]],0.03,MM.leafD)}
 for(let i=0;i<11;i++){const a=i/11*6.28;
  const c=sph(1.15,[MM.leaf,MM.leaf2,MM.leaf3][i%3],Math.cos(a)*2.1,6.7+((i*37)%3)*0.22,Math.sin(a)*1.6,g);
  c.scale.set(1.3,0.55,1.05)}
 const top=sph(1.7,MM.leaf2,0,7.15,0,g);top.scale.set(1.5,0.55,1.2);
 return g}
function rainforest(parent,edge=false){
 const ground=box(30,0.4,18,MM.canopy,0,-0.85,-3.5,parent);ground.castShadow=false;
 // canopy walkway deck: kaki karakter menapak papan + bayangan kontak
 for(let i=0;i<14;i++){const plank=box(7.6,0.14,0.4,i%2?MM.deck:MM.deck2,0,-0.07,2.5-i*0.47,parent);plank.castShadow=false}
 for(const bx of[-3.55,3.55])box(0.22,0.3,6.4,MM.barkD,bx,-0.16,-0.5,parent);
 for(const px of[-3.6,3.6]){cyl(0.09,0.11,1.0,MM.barkD,px,0.5,1.9,parent,8);cyl(0.09,0.11,1.0,MM.barkD,px,0.5,-2.6,parent,8);
  const rail=cyl(0.035,0.035,4.6,MM.wood2,px,0.98,-0.35,parent,7);rail.rotation.x=Math.PI/2}
 {const bladeGeo=new THREE.ConeGeometry(0.09,1,6);bladeGeo.translate(0,0.5,0);
  const blades=new THREE.InstancedMesh(bladeGeo,new THREE.MeshStandardMaterial({roughness:0.98}),1500);
  const dummy=new THREE.Object3D(),col=new THREE.Color();let bi=0;
  for(let i=0;i<260&&bi<1500;i++){const tx=-13.5+rnd()*27,tz=-9.5+rnd()*12.5;
   if(Math.abs(tx)<4.1&&tz>-3.4)continue;
   const nb=5+(rnd()*4|0);
   for(let b=0;b<nb&&bi<1500;b++){const hgt=0.7+rnd()*1.1;
    dummy.position.set(tx+(rnd()-0.5)*0.5,-0.65,tz+(rnd()-0.5)*0.5);
    dummy.rotation.set((rnd()-0.5)*0.7,rnd()*3.14,(rnd()-0.5)*0.7);
    dummy.scale.set(1.6,hgt,0.5);dummy.updateMatrix();
    blades.setMatrixAt(bi,dummy.matrix);
    blades.setColorAt(bi,col.set(['#2e6a38','#3f8a48','#5da05a','#1e4a2a','#7ab86a'][bi%5]));bi++}}
  blades.count=bi;blades.castShadow=true;blades.receiveShadow=true;parent.add(blades)}
 bigTree(parent,-7.6,-8.4,1.3);bigTree(parent,8.0,-8.8,1.45);bigTree(parent,-11.5,-5.5,1.0);bigTree(parent,11.8,-5.8,1.05);
 for(let i=-5;i<=5;i++){const cx=i*3.0+((i*29)%3-1)*0.5,cy=5.4+((i*i*37)%4)*0.85,cz=-13.5-Math.abs(i)*0.5;
  cyl(0.22,0.4,cy,MM.barkD,cx,cy/2-0.6,cz,parent,8);
  for(let k=0;k<3;k++){const cr=sph(2.0-k*0.35,[MM.leaf2,MM.leaf3,MM.leaf][(i+k+9)%3],cx+(k-1)*1.1,cy+k*0.55,cz+(k%2)*0.5,parent);cr.scale.set(1.35,0.6,1.0);cr.castShadow=false}}
 for(const ex of[-6.5,0.5,7.0]){cyl(0.3,0.5,9.5,MM.barkD,ex,4.0,-16.5,parent,8);
  const ec=sph(2.9,MM.leaf2,ex,9.3,-16.5,parent);ec.scale.set(1.5,0.55,1.1);ec.castShadow=false}
 for(let i=0;i<7;i++){const bx=-11+i*3.6+((i*41)%3),by=8.2+((i*53)%4)*0.9,bz=-19-(i%3)*2.5;
  for(const sd of[-1,1]){const wg=box(0.95,0.05,0.22,MM.slate,bx+sd*0.45,by+0.14,bz,parent);wg.rotation.z=sd*0.42;wg.castShadow=false}}
 for(let i=0;i<5;i++){const hill=sph(6+i*1.6,MM.leaf,-16+i*8.5,-0.7,-17-i*1.5,parent);hill.scale.y=0.5;hill.castShadow=false}
 // foreground leaves framing (FG layer)
 for(const [fx,fy] of [[-3.7,5.0],[3.8,5.3],[-4.0,0.5],[4.1,0.3],[-3.9,3.1],[4.0,2.8]]){
  for(let i=0;i<5;i++){const lf=sph(0.72,[MM.leaf,MM.leaf2,MM.leaf3][i%3],fx+(rnd()-0.5)*1.1,fy+(rnd()-0.5)*0.9,-0.9-rnd()*1.4,parent);
   lf.scale.set(1.5,0.35,0.8);lf.rotation.z=rnd()*3}}
 if(edge){
  const road=box(22,0.12,2.2,MM.soil,0,-0.55,-7.6,parent);road.castShadow=false;
  for(let i=0;i<7;i++){cyl(0.34,0.44,0.7,MM.wood2,-9+i*3.1,-0.3,-6.1-(i%2)*0.8,parent,12);
   cyl(0.36,0.36,0.06,MM.faceTan,-9+i*3.1,0.08,-6.1-(i%2)*0.8,parent,12)}
  for(let i=0;i<5;i++){const log=cyl(0.22,0.26,3.4,MM.bark,-8+i*4.2,-0.35,-9.3,parent,10);log.rotation.z=Math.PI/2;log.rotation.y=0.3}}
 for(let i=0;i<10;i++){const lf=sph(0.06,MM.leaf3,-7+rnd()*14,2.6+rnd()*3,-4.5+rnd()*4,parent);
  lf.scale.set(1.3,0.3,0.8);lf.castShadow=false;snowflakes.push({m:lf,ph:rnd()*6.28,y:lf.position.y,x:lf.position.x})}
 for(let i=0;i<8;i++){const b=sph(0.03+rnd()*0.035,MM.glow,-6+rnd()*12,0.7+rnd()*2.8,-4.2-rnd()*2.6,parent);
  b.castShadow=false;bubbles.push({m:b,y:b.position.y,ph:rnd()*6.28})}}
function perchBranch(parent,x,z,len=3.4,y=0.52){const b=cyl(0.13,0.17,len,MM.bark,x,y,z,parent,10);
 b.rotation.z=Math.PI/2;b.rotation.y=0.25;
 for(let i=0;i<6;i++){const lf=sph(0.34,[MM.leaf,MM.leaf2][i%2],x-len/2+i*len/5,y+0.22,z+(rnd()-0.5)*0.5,parent);lf.scale.set(1.4,0.4,0.9)}
 return b}
// SET A x0 canopy perch hook
const setA=new THREE.Group();scene.add(setA);
{rainforest(setA);
 perchBranch(setA,0.5,-1.95,3.2,0.88);
 harpyBird(setA,0.48,-2.3,1.24,0.45,'strike',0.38);
 sloth(setA,3.1,-4.3,1.05,-0.4,0.55);
 monkey(setA,-3.4,-5.2,1.1,0.7,0.9);perchBranch(setA,-3.4,-5.3,2.6,0.85);
 harpyBird(setA,5.8,-7.2,0.85,-0.9,'stand',1.4);perchBranch(setA,5.8,-7.3,2.4,1.85);
 board('GRIZZLY TALON?!',0,4.7,-7.6,0,1.32,setA,'REAR CLAW');
 board('HARPY EAGLE',-2.7,6.6,-12.0,0.12,1.2,setA,'RAINFOREST HUNTER');
 board('OWL-LIKE FACE',2.7,6.6,-12.0,-0.12,1.2,setA,'GREY CREST RAISED')}
// SET B x+40 talon measure
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{rainforest(setB);
 perchBranch(setB,-0.6,-3.9,4.4,0.52);
 harpyBird(setB,-0.9,-4.0,1.52,0.6,'strike',0);
 sloth(setB,3.2,-4.1,0.95,-0.4,0.55);
 // ruler prop with inch marks
 const rulerTex=canvasTex(768,192,(g,w,h)=>{g.fillStyle='#f2cf2c';g.fillRect(0,0,w,h);
  g.strokeStyle='#2a1c10';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);
  g.fillStyle='#2a1c10';g.textAlign='center';
  for(let i=0;i<=5;i++){const x=70+i*125;g.fillRect(x-4,18,8,i%1?50:78);
   g.font='64px Anton, sans-serif';g.fillText(String(i),x,168)}
  g.font='44px Anton, sans-serif';g.fillStyle='#c83a10';g.fillText('INCHES',w-105,66);});
 const ruler=mesh(new THREE.PlaneGeometry(3.3,0.85),new THREE.MeshStandardMaterial({map:rulerTex,roughness:0.8,side:THREE.DoubleSide}),0.15,3.35,-6.6,setB);
 box(3.45,1.0,0.1,MM.wood,0.15,3.35,-6.75,setB);
 const gaugeTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#f6ecd2';g.fillRect(0,0,w,h);
  g.strokeStyle='#2a1c10';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
  g.strokeStyle='#171a1f';g.lineCap='round';g.lineWidth=26;
  g.beginPath();g.moveTo(120,150);g.quadraticCurveTo(330,210,300,390);g.stroke();
  g.strokeStyle='#c83a10';g.lineWidth=10;g.setLineDash([16,12]);
  g.beginPath();g.moveTo(95,150);g.lineTo(95,395);g.stroke();g.setLineDash([]);
  g.textAlign='center';g.font='78px Anton, sans-serif';g.fillStyle='#c83a10';g.fillText('3-5 INCHES',w/2,105);
  g.font='52px Anton, sans-serif';g.fillStyle='#1e4a2a';g.fillText('SOURCES DIFFER',w/2,468);});
 const gauge=mesh(new THREE.PlaneGeometry(2.35,2.35),new THREE.MeshStandardMaterial({map:gaugeTex,roughness:0.8,side:THREE.DoubleSide}),-1.35,4.5,-8.8,setB);
 box(2.5,2.5,0.1,MM.wood,-1.35,4.5,-8.95,setB);
 monkey(setB,-5.0,-5.4,0.95,0.7,0.9);perchBranch(setB,-5.0,-5.5,2.6,0.85);
 board('TALON MEASURE',1.55,5.6,-9.2,-0.08,1.22,setB,'NO ABSOLUTE NUMBER');
 board('SHORT BROAD WINGS',-2.7,6.9,-12.2,0.12,1.15,setB,'STEER BETWEEN TRUNKS');
 board('MONKEYS + SLOTHS',2.7,7.6,-12.6,-0.1,1.15,setB,'CANOPY PREY')}
// SET C x+80 emergent nest
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{rainforest(setC);
 bigTree(setC,1.0,-4.9,1.38);
 const nest=new THREE.Group();nest.position.set(1.0,6.35,-4.9);nest.scale.setScalar(1.28);setC.add(nest);
 for(let i=0;i<36;i++){const tw=cyl(0.05,0.07,4.6,MM.wood2,(rnd()-0.5)*1.1,(i%4)*0.11,(rnd()-0.5)*1.1,nest,7);
  tw.rotation.z=Math.PI/2+(rnd()-0.5)*0.3;tw.rotation.y=rnd()*3.14}
 cyl(2.15,1.4,0.55,MM.wood,0,-0.1,0,nest,20);
 for(let i=0;i<16;i++){const a=i/16*6.28;const rim=cyl(0.045,0.06,1.5,MM.wood2,Math.cos(a)*1.95,0.32,Math.sin(a)*1.95,nest,7);
  rim.rotation.z=Math.PI/2;rim.rotation.y=-a}
 for(let i=0;i<8;i++){const lf=sph(0.3,MM.leaf2,(rnd()-0.5)*2.6,0.42,(rnd()-0.5)*2.6,nest);lf.scale.set(1.4,0.35,0.9)}
 harpyBird(setC,0.3,-4.5,1.9,0.55,'nest',6.55);
 harpyBird(setC,-3.3,-4.7,1.18,0.8,'stand',1.25);perchBranch(setC,-3.3,-4.8,2.8,1.72);
 sloth(setC,3.4,-4.2,0.95,-0.5,0.7);
 board('GIANT STICK NEST',-1.5,4.6,-8.6,0.08,1.25,setC,'EMERGENT TREE');
 board('ONE CHICK',-2.7,6.9,-12.2,0.12,1.18,setC,'EVERY 2-3 YEARS');
 board('SLOW NURSERY',2.7,7.4,-12.4,-0.1,1.18,setC,'56 DAYS + MONTHS')}
// SET D x+120 fragmentation edge
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{rainforest(setD,true);
 perchBranch(setD,2.7,-4.4,3.6,0.52);
 harpyBird(setD,2.2,-4.5,1.48,0.55,'stand',0);
 monkey(setD,-4.8,-5.2,0.95,0.7,0.9);perchBranch(setD,-4.8,-5.3,2.6,0.85);
 const mapTex=canvasTex(640,768,(g,w,h)=>{g.fillStyle='#2e7aa8';g.fillRect(0,0,w,h);
  g.fillStyle='#3f8a48';g.beginPath();
  g.moveTo(120,90);g.quadraticCurveTo(260,60,330,130);g.quadraticCurveTo(400,190,470,250);
  g.quadraticCurveTo(560,330,520,450);g.quadraticCurveTo(480,590,400,690);
  g.quadraticCurveTo(350,730,330,620);g.quadraticCurveTo(300,470,240,360);
  g.quadraticCurveTo(170,250,120,170);g.closePath();g.fill();
  g.fillStyle='#c83a10';for(const [x,y] of [[300,300],[390,380],[350,500],[440,300],[260,220]]){g.beginPath();g.arc(x,y,15,0,7);g.fill()}
  g.fillStyle='#ffffff';g.textAlign='center';g.font='50px Anton, sans-serif';g.fillText('CENTRAL + SOUTH',w/2,700);
  g.fillText('AMERICA RAINFOREST',w/2,752);
  g.font='38px Anton, sans-serif';g.fillText('CONNECTED FOREST',w/2,52)});
 const map=mesh(new THREE.PlaneGeometry(2.55,3.05),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),-1.25,4.15,-9.0,setD);map.castShadow=false;
 box(2.72,3.22,0.12,MM.wood,-1.25,4.15,-9.18,setD);
 board('VULNERABLE',1.7,5.4,-9.4,-0.08,1.25,setD,'IUCN RED LIST');
 board('FOREST BROKEN APART',-2.7,7.2,-12.4,0.12,1.12,setD,'PAIRS ISOLATED');
 board('PROTECT + PEOPLE',2.7,7.8,-12.6,-0.1,1.15,setD,'INDIGENOUS + LOCAL')}

// panel secretary digenggam Zuri
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshStandardMaterial({map:layerTex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.1,1.35,0.06,MM.wood,0,0,-0.05,panel);
 for(const sx of[-0.44,0.44])cyl(0.035,0.035,0.3,MM.wood2,sx,-0.8,-0.02,panel,8);cyl(0.045,0.045,1.15,MM.wood2,-0.56,0,0.1,panel,10);cyl(0.045,0.045,1.15,MM.wood2,0.56,0,0.1,panel,10)}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.46).addScaledVector(sd,0.66);P.y=1.02;
 panel.scale.setScalar(0.62);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.05);
 arm(c,'Left',P.clone().addScaledVector(sd,-0.37).addScaledVector(f,0.1).add(V(0,-0.02,0)),dirW(c,1,-0.4,0.3))}
// kamera digenggam Ben (var magnifier)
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
const CARDS=[["GRIZZLY TALON?!", 285, 76, "#ffe36b"], ["NOT A BEAR?!", 285, 80, "#ffffff"], ["BECAUSE: MONKEYS+SLOTHS", 285, 60, "#7ff2e2"], ["OWL-LIKE FACE", 285, 80, "#ffe36b"], ["ALMOST AN OWL?", 285, 76, "#ffffff"], ["DISC FUNNELS SOUND", 285, 70, "#7ff2e2"], ["PERCH, LISTEN, LAUNCH", 285, 62, "#ffe36b"], ["SOAR HIGH?", 285, 84, "#ffffff"], ["STEER THROUGH TREES", 285, 66, "#7ff2e2"], ["LONG TAIL TURNS", 285, 76, "#ffe36b"], ["GIANT BACK TALON?", 285, 70, "#ffffff"], ["3 TO 5 INCHES", 285, 80, "#ff9a5a"], ["SOURCES DIFFER!", 285, 76, "#7ff2e2"], ["ONE SERIOUS HOOK", 285, 72, "#ffffff"], ["SNATCHES SLOTHS!", 285, 76, "#ffe36b"], ["MONKEYS + SLOTHS", 285, 72, "#7ff2e2"], ["ALWAYS CATCHES?", 285, 76, "#ffffff"], ["NO. PREY ESCAPES!", 285, 72, "#7ff2e2"], ["PAIRS FOR YEARS", 285, 76, "#ffe36b"], ["CHICK EVERY YEAR?", 285, 72, "#ffffff"], ["ONE CHICK, 2-3 YEARS", 285, 64, "#ffe36b"], ["56 DAYS + MONTHS", 285, 72, "#7ff2e2"], ["ONE SLOW BABY?", 285, 76, "#ffffff"], ["LOSE TREE = LOSE NEST", 285, 60, "#ff9a7a"], ["VULNERABLE", 285, 84, "#ff9a7a"], ["AMAZON ENDLESS?", 285, 76, "#ffffff"], ["BROKEN FOREST ISOLATES", 285, 58, "#ff9a7a"], ["DEFORESTATION + SHOOTING", 285, 54, "#ffe36b"], ["WHY SHOOT IT?", 285, 80, "#ffffff"], ["EDUCATION CHANGES IT", 285, 64, "#7ff2e2"], ["PROTECT + PEOPLE", 285, 72, "#7ff2e2"], ["LISTENING NOW?", 285, 80, "#ffffff"], ["RESPECT FROM BELOW", 285, 66, "#ffe36b"], ["NEVER REVEAL NESTS", 285, 68, "#7ff2e2"], ["I BELIEVE IT!", 285, 80, "#ffffff"], ["HARPY EAGLE", 285, 84, "#ffe36b"]]
const OFFS=[0, 0, 0, 0, 0, 0, 0, 0, 0, 40, 40, 40, 40, 40, 40, 40, 40, 40, 80, 80, 80, 80, 80, 80, 120, 120, 120, 120, 120, 120, 120, 0, 0, 0, 0, 0]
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
 shot(li,t=>{hideAll();const sp=SPEAKER[li];const u=prog(t,li),eu=eio(u);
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
  else if(li===35){place(guide,off+2.55,0.15,-0.5);idle(guide,t);face(guide,'grin');wave(guide,t+0.4)}
  if(li===30||li===33||li===35){crowd.slice(1).forEach((c,i)=>{place(c,off-3.9+i*1.35,-0.9-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');if(li===35)wave(c,t+i*0.22)})}
  if(li===0){place(maya,-0.72,3.4,0.14);idle(maya,t);face(maya,'grin');finn.root.visible=false;pointAt(maya,V(0.9,1.1,-3.1));panel.visible=false;magnifier.visible=false;camCrane(t,li,V(-0.15,1.35,7.7),V(-0.08,1.45,7.0),V(0.05,1.45,-2.8),V(0.1,1.5,-3.0))}
  else if(li===21){camCrane(t,li,V(off-3.1,8.7,5.8),V(off-2.5,8.3,4.4),V(off+0.75,7.3,-4.6),V(off+0.85,7.4,-4.65))}
  else if(li===18){camCrane(t,li,V(off+0.6,5.4,7.6),V(off+0.1,4.4,6.3),V(off+0.7,4.7,-4.4),V(off+0.8,4.9,-4.6))}
  else if(excursion){const eh=[0.25,-0.15,0.45][(li/3|0)%3];camSnap(t,li,V(off-mx*0.6,1.9+eh,3.7),V(off-mx*0.9,1.7+eh,2.9),V(off-mx*2.2,1.35+eh*0.5,-3.6),V(off-mx*2.3,1.3+eh*0.5,-3.8))}
  else if(type==='hero')camHero(t,li,V(off-mx*0.1,0.95,4.7),V(off-mx*0.12,1.08,4.15),V(off+mx*0.1,1.95,-2),V(off+mx*0.12,2.05,-2.3));
  else if(type==='ots')camOTS(t,li,V(off+mx*2.1,1.6,2.9),V(off+mx*1.85,1.55,2.25),V(off-mx*0.5,1.5,-2.2),V(off-mx*0.55,1.55,-2.5));
  else if(type==='snap')camSnap(t,li,V(off+mx*1.0,2.5,5.8),V(off+mx*0.7,2.35,4.4),V(off+mx*0.3,2.7,-3.2),V(off+mx*0.32,2.75,-3.5));
  else if(type==='crane')camCrane(t,li,V(off+mx*0.5,4.2,8.2),V(off+mx*0.1,2.7,6.1),V(off+mx*0.3,1.65,-3.2),V(off+mx*0.4,1.6,-3.6));
  else if(type==='whip')camWhip(t,li,V(off-mx*2.7,1.6,4.1),V(off+mx*2.1,1.6,3.9),V(off-mx*1.1,1.5,-1.4),V(off+mx*0.8,1.5,-1.4));
  else camDollyZoom(t,li,V(off+mx*1.9,1.45,2.9),V(off+mx*2.5,1.6,4.4),V(off,1.4,-1.6),V(off-mx*0.1,1.45,-1.8));
  shadowR=type==='crane'?16:11;
  if(sp==='finn')bangAt=headC(finn).add(V(0.32,0.55,0));
  cardAt=CARDS[li];});}
window.__variasi=VARIASI;
for(let i=1;i<VARIASI.length;i++){const a=VARIASI[i-1],b=VARIASI[i];const sama=(a.lokasi===b.lokasi)+(a.sudut===b.sudut)+(a.aksi===b.aksi)+(a.fokus===b.fokus);if(sama>1)console.warn('ANTI-MONOTON baris mirip',i,i+1,sama)}
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(["eagle", "talon", "grizzly", "because", "rainforest", "monkeys", "sloths", "harpy", "crest", "facial", "disc", "owl", "funnel", "sound", "perch", "launches", "wings", "soar", "steering", "tail", "yellow", "legs", "canopy", "giant", "sources", "inches", "thirteen", "centimetres", "hook", "snatch", "iguanas", "opossums", "escapes", "pairs", "nest", "emergent", "chick", "years", "incubation", "fifty-six", "nursery", "iucn", "vulnerable", "declining", "amazon", "broken", "deforestation", "fragmentation", "shooting", "education", "protecting", "indigenous", "communities", "listening", "respect", "never", "sensitive", "subscribe", "share"]);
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
 c.root.updateMatrixWorld(true);const head=headC(c);const cam0=camera.position.clone(),fov=camera.fov;if(li===0){window.__speaker={li,sp,reframed:false};return}
 const VARY=[[1,0,0],[1.38,-0.4,0.12],[0.8,0.34,-0.06],[1.62,0.5,0.18],[0.92,-0.5,0.02],[1.28,0.22,0.24]];
 const vv=VARY[li%6];
 const tanF=Math.tan(fov*Math.PI/360),dNeed=0.66/(0.25*2*tanF*(WW/HH))*vv[0];
 const dir=cam0.clone().sub(head);const dist=dir.length();dir.normalize();dir.y=clamp(dir.y,-0.12,0.42);dir.normalize();
 camera.updateMatrixWorld(true);const hn0=head.clone().project(camera);
 // NO-GETAR (Kondo 13 Des 2026): boolean threshold reframe snapped wide<->close on alternate
 // frames. Continuous seek-safe blend instead: weight eases in over the line and scales
 // with how far the shot camera is from dialogue distance. No snap. (pola svalbard-vault)
 const excess=clamp((dist-dNeed*0.75)/(dNeed*0.35));
 const edge=clamp((Math.abs(hn0.x)-0.42)/0.3);
 const exc=(li%3===2&&li!==35)?0.28:1;
 const w=(li===0?0:1)*eio(clamp(prog(t,li)/0.22))*clamp(Math.max(excess,edge))*0.92*exc;
 const need=w>0.02;
 if(need){const pos=head.clone().addScaledVector(dir,Math.min(dist,dNeed));pos.y=Math.max(pos.y,head.y-0.55);
  const upper=head.clone();upper.y-=0.30+vv[2];upper.x+=vv[1];pos.y+=vv[2]*0.6;look(vl(cam0,pos,w),vl(focus,upper,w),fov,(window.__cam&&window.__cam.roll)||0)}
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
