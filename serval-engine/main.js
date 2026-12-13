// Video 250 Serval — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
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
const scene=new THREE.Scene();scene.background=new THREE.Color('#a8c8d8');
scene.fog=new THREE.Fog('#c8c898',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.66;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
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
let seed=250;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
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
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3e7a8e');gr.addColorStop(0.55,'#7fb8a8');gr.addColorStop(1,'#f2c898');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 for(let i=0;i<16;i++){const cl=new THREE.Group();cl.position.set(-25+rnd()*175,10+rnd()*7,-34-rnd()*22);scene.add(cl);
  for(let k=0;k<5;k++){const s=sph(1.6+rnd()*1.8,new THREE.MeshBasicMaterial({color:'#eef4f2',fog:false}),k*1.7-3.4,rnd()*0.7,rnd()*1.2,cl);s.scale.y=0.45;s.castShadow=false}}}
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









// ===== Video 250 sets ref ref-photos/: serval buff totol, telinga raksasa belakang hitam bercak putih, kaki terpanjang, ekor pendek =====
const texCoat=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#c89858';g.fillRect(0,0,w,h);
 for(let i=0;i<2400;i++){g.strokeStyle=['#b88448','#dcb070','#a87438','#e8c888'][i%4];g.globalAlpha=0.5;g.lineWidth=2;
  const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*8,y+12+rnd()*20);g.stroke()}
 g.globalAlpha=0.92;g.fillStyle='#241a12';
 for(let i=0;i<170;i++){g.beginPath();g.ellipse(rnd()*w,rnd()*h,9+rnd()*16,6+rnd()*11,rnd()*3,0,7);g.fill()}
 for(let i=0;i<12;i++){g.save();g.translate(rnd()*w,rnd()*h);g.rotate((rnd()-0.5)*0.7);g.fillRect(-4,-34-rnd()*30,8,68+rnd()*60);g.restore()}
 g.globalAlpha=1},2,2);
const texSoil=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a8a4e';g.fillRect(0,0,w,h);
 for(let i=0;i<2800;i++){g.fillStyle=['#8a8a4e','#9a9a5c','#767640','#aaaa6a','#6e7e42'][i%5];g.globalAlpha=0.5;
  g.fillRect(rnd()*w,rnd()*h,3+rnd()*9,2+rnd()*4)}
 for(let i=0;i<700;i++){g.strokeStyle=['#b8b06a','#8a9a52','#c8bc7c'][i%3];g.globalAlpha=0.65;g.lineWidth=2;const x=rnd()*w,y=rnd()*h;
  g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*12,y-10-rnd()*18);g.stroke()}g.globalAlpha=1},6,6);
const texLeaf=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5e7e38';g.fillRect(0,0,w,h);
 for(let i=0;i<1000;i++){g.fillStyle=['#6e9444','#4e6e2e','#82aa52','#5e8438'][i%4];g.globalAlpha=0.65;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,16+rnd()*32,5+rnd()*10,rnd()*3,0,7);g.fill()}g.globalAlpha=1},4,4);
const texBark=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#6e4a30';g.fillRect(0,0,w,h);
 for(let i=0;i<220;i++){g.fillStyle=['#5a3c26','#82603e','#4c3220','#94704a'][i%4];g.globalAlpha=0.55;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,10+rnd()*24,44+rnd()*90,0,0,7);g.fill()}g.globalAlpha=1},2,3);
const layerTex=canvasTex(512,640,(g,w,h)=>{
 g.fillStyle='#f2ead2';g.fillRect(0,0,w,h);g.strokeStyle='#2a1c10';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 // tall grass + rodent underground right
 g.strokeStyle='#7a9a42';g.lineWidth=7;g.lineCap='round';
 for(let i=0;i<9;i++){g.beginPath();g.moveTo(w*0.68+i*16,430);g.quadraticCurveTo(w*0.68+i*16-14,300,w*0.68+i*16+(i%3-1)*22,190);g.stroke()}
 g.fillStyle='#8a6a4a';g.beginPath();g.ellipse(w*0.8,478,86,34,0,0,7);g.fill();
 g.fillStyle='#6e5238';g.beginPath();g.ellipse(w*0.8,466,58,30,0,0,7);g.fill();
 g.fillStyle='#17100a';g.beginPath();g.arc(w*0.8+38,458,7,0,7);g.fill();
 g.strokeStyle='#6e5238';g.lineWidth=6;g.beginPath();g.moveTo(w*0.8-54,474);g.quadraticCurveTo(w*0.8-110,492,w*0.8-128,462);g.stroke();
 g.strokeStyle='#c83a2a';g.lineWidth=8;g.setLineDash([16,12]);
 g.beginPath();g.moveTo(w*0.42,300);g.quadraticCurveTo(w*0.62,380,w*0.76,452);g.stroke();g.setLineDash([]);
 // serval head: small, giant ears black backs white spots, buff spotted
 g.strokeStyle='#2a1c10';g.lineWidth=7;
 for(const sd of[-1,1]){g.fillStyle='#241a12';g.beginPath();g.ellipse(w*0.36+sd*74,128,58,96,sd*0.16,0,7);g.fill();g.stroke();
  g.fillStyle='#f6f0e2';g.beginPath();g.ellipse(w*0.36+sd*74,104,20,30,sd*0.16,0,7);g.fill();
  g.fillStyle='#e8c898';g.beginPath();g.ellipse(w*0.36+sd*66,150,36,66,sd*0.16,0,7);g.fill()}
 g.fillStyle='#c89858';g.beginPath();g.ellipse(w*0.36,308,104,96,0,0,7);g.fill();g.stroke();
 g.fillStyle='#241a12';for(let i=0;i<16;i++){g.beginPath();g.ellipse(w*0.36-80+rnd()*160,238+rnd()*130,9,6,rnd()*3,0,7);g.fill()}
 g.fillStyle='#f6f0e2';g.beginPath();g.ellipse(w*0.36,352,58,42,0,0,7);g.fill();
 for(const sd of[-1,1]){g.fillStyle='#17100a';g.beginPath();g.arc(w*0.36+sd*38,296,12,0,7);g.fill();
  g.strokeStyle='#241a12';g.lineWidth=9;g.beginPath();g.moveTo(w*0.36+sd*30,322);g.lineTo(w*0.36+sd*44,366);g.stroke()}
 g.fillStyle='#17100a';g.beginPath();g.ellipse(w*0.36,340,19,13,0,0,7);g.fill();
 g.textAlign='center';g.font='58px Anton, sans-serif';g.fillStyle='#8a5a1e';g.fillText('GIANT EARS?!',w/2,h*0.84);
 g.font='44px Anton, sans-serif';g.fillStyle='#1e5a2e';g.fillText('HEARS MICE',w/2,h*0.93);});
const MM={coat:mat('#ffffff',0.95,0,texCoat),buff:mat('#c89858',0.95),cream:mat('#f2e6cc',0.95),
 faceW:mat('#f6f0e2',0.9),dark:mat('#241a12',0.95),pupil:mat('#120c08',0.25),nose:mat('#2a1a16',0.5),
 claw:mat('#e8dcc2',0.45),grassDry:mat('#b8b06a',0.98),grassGrn:mat('#7a9a42',0.98),
 leaf:mat('#ffffff',0.95,0,texLeaf),leaf2:mat('#6e9444',0.95),leaf3:mat('#4e6e2e',0.95),
 soil:mat('#ffffff',0.98,0,texSoil),wood:mat('#6e4a26',0.92),wood2:mat('#8a5e30',0.92),
 bark:mat('#ffffff',0.92,0,texBark),rock:mat('#8a8474',0.95),rock2:mat('#6e6858',0.95),
 mound:mat('#a87a52',0.98),mound2:mat('#8e6440',0.98),rodent:mat('#7a5c3e',0.95),rodent2:mat('#9a7a56',0.95),
 bird:mat('#4a7ab8',0.8),bird2:mat('#e8b83a',0.8),frog:mat('#5e9a3e',0.7),fish:mat('#8ab8c8',0.35,0.4),
 water:new THREE.MeshStandardMaterial({color:'#3e7a8e',transparent:true,opacity:0.82,roughness:0.15,metalness:0.1}),
 steel:mat('#8a9298',0.35,0.8),alu:mat('#c8ccd0',0.3,0.85),black:mat('#17141a',0.6),white:mat('#f6f0e2',0.7),
 red:mat('#c83a2a',0.6),yellow:mat('#f2cf2c',0.6),orange:mat('#e86a10',0.65),teal:mat('#0e7a6e',0.6),
 glass:new THREE.MeshStandardMaterial({color:'#cfeaf2',transparent:true,opacity:0.3,roughness:0.08}),
 glow:new THREE.MeshStandardMaterial({color:'#ffe36b',emissive:'#c89a1e',emissiveIntensity:0.8,roughness:0.4}),
 ring:new THREE.MeshStandardMaterial({color:'#7ff2e2',emissive:'#1e8a7a',emissiveIntensity:0.9,transparent:true,opacity:0.9,roughness:0.3})};
const swimmers=[],bubbles=[],snowflakes=[],TARHEADS=[],LEAPERS=[],HOPPERS=[];let glowLayer=null;
function limbTube(parent,pts,r,material){const curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const m=mesh(new THREE.TubeGeometry(curve,14,r,7),material,0,0,0,parent);return m}
function grassTuft(parent,x,z,h=1.5,n=7,dry=false){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 for(let i=0;i<n;i++){const a=rnd()*6.28,r0=rnd()*0.16,bx=Math.cos(a)*r0,bz=Math.sin(a)*r0;
  const bl=cyl(0.008,0.028,h*(0.75+rnd()*0.5),dry&&i%2?MM.grassDry:MM.grassGrn,bx,h*0.42,bz,g,5);
  bl.rotation.z=(rnd()-0.5)*0.42;bl.rotation.x=(rnd()-0.5)*0.42;bl.castShadow=false}
 return g}
function rodent(parent,x,z,s=1,ry=0,y=0){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const b=sph(0.3,MM.rodent,0,0.26,0,g);b.scale.set(0.85,0.72,1.25);
 const hd=sph(0.19,MM.rodent2,0,0.34,0.34,g);hd.scale.set(0.85,0.8,1.05);
 sph(0.045,MM.nose,0,0.3,0.55,g);
 for(const sd of[-1,1]){const e=sph(0.065,MM.rodent,sd*0.13,0.5,0.26,g);e.scale.set(1,1,0.45);
  sph(0.04,MM.pupil,sd*0.11,0.4,0.47,g);
  cyl(0.045,0.055,0.24,MM.rodent,sd*0.18,0.12,0.2,g,8);cyl(0.05,0.06,0.24,MM.rodent,sd*0.2,0.12,-0.24,g,8)}
 limbTube(g,[[0,0.22,-0.36],[0.24,0.1,-0.72],[0.55,0.06,-0.95]],0.028,MM.rodent2);
 HOPPERS.push({g,x,y,ph:rnd()*6.28});return g}
function bird(parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 const b=sph(0.26,MM.bird,0,0,0,g);b.scale.set(0.8,0.75,1.2);
 sph(0.17,MM.bird2,0,0.16,0.3,g);const bk=mesh(new THREE.ConeGeometry(0.06,0.24,8),MM.orange,0,0.13,0.52,g);bk.rotation.x=Math.PI/2;
 for(const sd of[-1,1]){const w=sph(0.34,MM.bird,sd*0.42,0.14,-0.02,g);w.scale.set(1.25,0.22,0.62);w.rotation.z=sd*0.5;
  sph(0.035,MM.pupil,sd*0.1,0.22,0.42,g)}
 const tl=sph(0.2,MM.bird2,0,0.02,-0.42,g);tl.scale.set(0.7,0.25,1.1);
 LEAPERS.push({g,x,y,ph:rnd()*6.28});return g}
function serval(parent,x,z,s=1,ry=0,mode='listen',y=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.order='YXZ';g.rotation.y=ry;parent.add(g);
 const pounce=mode==='pounce',leap=mode==='leap';
 if(pounce)g.rotation.x=0.42; if(leap)g.rotation.x=-0.5;
 // slender elongated body high on longest legs
 const body=sph(0.52,MM.coat,0,1.34,-0.12,g);body.scale.set(0.7,0.68,1.5);
 const chest=sph(0.42,MM.coat,0,1.36,0.52,g);chest.scale.set(0.72,0.78,0.9);
 for(const sd of[-1,1]){const sh=sph(0.24,MM.coat,sd*0.24,1.3,0.5,g);sh.scale.set(0.62,1.05,0.95);const hp=sph(0.27,MM.coat,sd*0.26,1.34,-0.62,g);hp.scale.set(0.66,1.1,1.0)}
 const belly=sph(0.4,MM.cream,0,1.22,0.02,g);belly.scale.set(0.56,0.42,1.2);
 const rump=sph(0.44,MM.coat,0,1.38,-0.7,g);rump.scale.set(0.72,0.76,0.85);
 // short banded tail black tip
 for(let i=0;i<6;i++){const t=i/5,seg=sph(0.125-t*0.03,i>=4?MM.dark:(i%2?MM.cream:MM.coat),
   Math.sin(t*1.6)*0.14,1.36-t*0.62,-1.06-t*0.4,g);seg.scale.set(0.95,1.15,0.95)}
 // long neck + small head + GIANT ears
 const neck=cyl(0.16,0.23,0.55,MM.coat,0,1.66,0.78,g,12);neck.rotation.x=-0.55;
 const headG=new THREE.Group();headG.position.set(0,1.92,1.02);g.add(headG);TARHEADS.push({g:headG,ph:rnd()*6.28});
 const head=sph(0.27,MM.coat,0,0,0,headG);head.scale.set(0.88,0.85,0.95);
 const muzzle=sph(0.15,MM.cream,0,-0.11,0.2,headG);muzzle.scale.set(0.9,0.7,0.9);
 sph(0.05,MM.nose,0,-0.05,0.36,headG);
 for(const sd of[-1,1]){
  const earB=sph(0.22,MM.dark,sd*0.19,0.3,-0.06,headG);earB.scale.set(0.95,1.22,0.4);earB.rotation.z=-sd*0.3;
  const spot=sph(0.075,MM.faceW,sd*0.23,0.4,-0.14,headG);spot.scale.set(0.95,1.2,0.35);
  const earF=sph(0.18,MM.buff,sd*0.19,0.29,0.03,headG);earF.scale.set(0.9,1.16,0.34);earF.rotation.z=-sd*0.3;
  const earIn=sph(0.115,MM.cream,sd*0.19,0.27,0.09,headG);earIn.scale.set(0.8,1.1,0.3);earIn.rotation.z=-sd*0.3;
  sph(0.042,MM.pupil,sd*0.11,0.03,0.23,headG);
  const hi=sph(0.014,MM.white,sd*0.11-0.014,0.06,0.265,headG);hi.castShadow=false;
  const stripe=sph(0.05,MM.dark,sd*0.14,-0.1,0.2,headG);stripe.scale.set(0.5,1.6,0.4);stripe.rotation.z=sd*0.2}
 // four VERY long slender legs + paws + curved claws
 const legPos=[[-0.24,0.52],[0.24,0.52],[-0.28,-0.62],[0.28,-0.62]];
 legPos.forEach(([lx,lz],li)=>{
  const front=li<2;let topY=1.26,footY=0.07,footZ=lz+(front?0.05:0.02);
  if(pounce&&front){footY=0.1;footZ=lz+0.55}
  if(leap&&front){footY=1.95;footZ=lz+0.42}
  if(mode==='hook'&&li===1){footY=0.32;footZ=lz+0.62}
  if(!front){const th=sph(0.2,MM.coat,lx,0.98,lz-0.04,g);th.scale.set(0.62,1.5,0.95);th.rotation.x=0.18}
  limbTube(g,[[lx,topY,lz],[lx*1.05,(topY+footY)/2,(lz+footZ)/2+(front?0.04:-0.12)],[lx,footY+0.12,footZ]],front?0.07:0.08,MM.coat);
  const foot=sph(0.11,MM.buff,lx,footY,footZ+0.05,g);foot.scale.set(0.85,0.5,1.35);
  for(let cI=-1;cI<=1;cI++){const cl=mesh(new THREE.ConeGeometry(0.024,0.15,7),MM.claw,lx+cI*0.055,footY-0.01,footZ+0.2,g);
   cl.rotation.x=Math.PI/2+0.55}});
 if(mode==='hook'){const fr=sph(0.13,MM.frog,0.62,0.1,1.55,g);fr.scale.set(1.1,0.65,1.25);
  for(const sd of[-1,1])sph(0.04,MM.pupil,0.62+sd*0.07,0.2,1.66,g);
  const fi=sph(0.16,MM.fish,-0.55,0.14,1.6,g);fi.scale.set(0.5,0.65,1.5);fi.rotation.z=0.4}
 HOPPERS.push({g,x,y,ph:rnd()*6.28});
 return g}
function acacia(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 const tr=cyl(0.14,0.3,2.6,MM.bark,0,1.3,0,g,12);tr.rotation.z=0.1;
 for(let i=0;i<5;i++){const a=i/5*6.28,br=cyl(0.04,0.09,2.0,MM.bark,Math.cos(a)*0.85,3.15,Math.sin(a)*0.85,g,8);
  br.rotation.z=Math.cos(a)*0.95;br.rotation.x=-Math.sin(a)*0.95}
 for(let i=0;i<6;i++){const a=i/6*6.28,lf=sph(1.05,i%2?MM.leaf:MM.leaf2,Math.cos(a)*1.25,3.85+(i%2)*0.22,Math.sin(a)*1.25,g);
  lf.scale.set(1.35,0.34,1.05)}
 const top=sph(1.5,MM.leaf,0,4.15,0,g);top.scale.set(1.5,0.36,1.25);
 return g}
function savanna(parent,wet=false){
 const ground=box(26,0.4,16,MM.soil,0,-0.22,-3.5,parent);ground.castShadow=false;
 for(let i=0;i<26;i++)grassTuft(parent,-11+rnd()*22,-1.8-rnd()*6.5,1.1+rnd()*1.1,6,i%2===0);
 for(let i=0;i<10;i++)grassTuft(parent,(i%2?1:-1)*(5.2+rnd()*5),1.6+rnd()*1.8,0.9+rnd()*0.7,5,i%2===0);
 for(let i=0;i<10;i++){const r=sph(0.18+rnd()*0.38,i%2?MM.rock:MM.rock2,-10+rnd()*20,0.1,-2-rnd()*5.5,parent);r.scale.y=0.62}
 // termite mounds
 for(const [mx,mz,ms] of [[-7.6,-5.8,1.15],[8.1,-6.4,0.9]]){
  const m1=mesh(new THREE.ConeGeometry(0.95*ms,2.3*ms,13),MM.mound,mx,1.05*ms,mz,parent);
  const m2=mesh(new THREE.ConeGeometry(0.55*ms,1.5*ms,11),MM.mound2,mx+0.75*ms,0.68*ms,mz+0.3,parent)}
 acacia(parent,-4.6,-11.5,1.1);acacia(parent,5.8,-12,1.2);acacia(parent,-11,-10.5,0.85);acacia(parent,11.2,-11,0.9);
 for(let i=0;i<9;i++){const hx=-12+i*3+(rnd()-0.5),hl=sph(1.6+rnd(),i%2?MM.leaf3:MM.leaf2,hx,1.1+rnd()*0.5,-14.5-rnd()*1.5,parent);hl.scale.set(1.5,0.62,0.8);hl.castShadow=false}
 for(const [bx,bz] of [[-6.4,-3.4],[6.6,-3.6],[-9,-6.8],[9.1,-7]]){
  const b=sph(0.72,MM.leaf3,bx,0.52,bz,parent);b.scale.y=0.72;
  const b2=sph(0.5,MM.leaf2,bx+0.55,0.72,bz+0.2,parent);b2.scale.y=0.7}
 if(wet){
  const pond=sph(1,MM.water,2.6,0.03,-3.1,parent);pond.scale.set(3.6,0.1,1.65);pond.castShadow=false;
  for(let i=0;i<16;i++){const rx=-0.6+i*0.42+(rnd()-0.5)*0.2,rz=-4.55-rnd()*0.5;
   cyl(0.025,0.04,2.3+rnd()*0.9,MM.grassGrn,rx,1.15,rz,parent,6);
   const hd=cyl(0.07,0.07,0.55,MM.mound2,rx,2.45+rnd()*0.5,rz,parent,8)}
  for(let i=0;i<8;i++){const lp=sph(0.3,MM.leaf2,0.4+rnd()*4.4,0.09,-2.5-rnd()*1.2,parent);lp.scale.set(1.2,0.16,1);lp.castShadow=false}}
 const log=cyl(0.36,0.4,3.4,MM.bark,-5.6,0.38,-4.8,parent,16);log.rotation.z=Math.PI/2;log.rotation.y=0.25;
 for(const dx of[-6.7,-5.95]){box(0.72,0.72,0.72,MM.wood2,dx,0.38,-1.9,parent);box(0.76,0.1,0.76,MM.wood,dx,0.78,-1.9,parent)}
 for(const dx of[5.7,6.45]){cyl(0.3,0.3,0.85,dx<6?MM.teal:MM.orange,dx,0.45,-1.9,parent,18);cyl(0.32,0.32,0.09,MM.steel,dx,0.9,-1.9,parent,18)}
 for(let i=0;i<12;i++){const lf=sph(0.09,MM.grassDry,-7+rnd()*14,2.6+rnd()*3,-4.5+rnd()*4,parent);
  lf.scale.set(1.6,0.25,0.8);lf.castShadow=false;snowflakes.push({m:lf,ph:rnd()*6.28,y:lf.position.y,x:lf.position.x})}
 for(let i=0;i<9;i++){const b=sph(0.035+rnd()*0.04,MM.glow,-6+rnd()*12,0.7+rnd()*3.0,-4.2-rnd()*2.6,parent);
  b.castShadow=false;bubbles.push({m:b,y:b.position.y,ph:rnd()*6.28})}}
// SET A x0 hero giant ears listen rodent
const setA=new THREE.Group();scene.add(setA);
{savanna(setA,false);
 serval(setA,-2.6,-3.2,0.94,1.18,'listen');
 serval(setA,3.6,-5.1,0.82,-1.05,'listen');
 rodent(setA,-0.6,-2.2,1.05,0.5);rodent(setA,4.9,-3.8,0.85,-0.4);
 const hole=sph(0.5,MM.dark,-0.6,0.04,-1.55,setA);hole.scale.set(1.25,0.2,0.9);
 board('GIANT EARS?!',-6.9,5.2,-4.2,0.18,0.95,setA,'HEARS UNDERGROUND');
 board('NOT A CHEETAH',7.0,5.2,-4.2,-0.18,0.92,setA,'NOT A LEOPARD');
 board('SERVAL',0,7.9,-10.8,0,1.02,setA,'LEPTAILURUS SERVAL')}
// SET B x+40 longest legs + pounce
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{savanna(setB,false);
 serval(setB,-1.6,-2.8,0.94,1.22,'pounce',0,0.85);
 serval(setB,3.9,-5.3,0.85,-1.08,'listen');
 rodent(setB,-0.9,-2.0,1.1,0.3);rodent(setB,5.4,-3.9,0.8,-0.5);
 board('LONGEST LEGS',-6.9,5.3,-4.2,0.18,0.92,setB,'FOR ITS SIZE');
 board('LISTEN + POUNCE',6.9,5.3,-4.2,-0.18,0.92,setB,'FOREFEET FIRST');
 board('OVER 2 METRES UP',0,7.9,-10.8,0,1.0,setB,'REPORTS VARY')}
// SET C x+80 bird leap + half success + diet
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{savanna(setC,true);
 serval(setC,-2.4,-3.5,0.92,1.15,'leap',0,0.55);
 bird(setC,-1.1,4.6,-3.2,1.05);bird(setC,4.6,5.2,-5.4,0.8);
 serval(setC,3.5,-4.5,0.88,-1.1,'hook');
 rodent(setC,0.8,-2.1,1.0,0.45);
 board('NINE-FOOT LEAP?',-6.9,5.3,-4.2,0.18,0.9,setC,'REPORTS VARY');
 board('HALF SUCCEED!',6.9,5.3,-4.2,-0.18,0.92,setC,'SMALL PREY');
 board('RODENTS DOMINATE',0,7.9,-10.8,0,1.0,setC,'VLEI RATS + MORE')}
// SET D x+120 wetland map + Least Concern local pressure
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{savanna(setD,true);
 serval(setD,3.1,-4.4,0.94,-1.15,'listen');
 serval(setD,-3.5,-5.3,0.8,1.02,'listen');
 rodent(setD,4.7,-2.6,0.9,0.4);
 const mapTex=canvasTex(640,768,(g,w,h)=>{g.fillStyle='#2e7aa8';g.fillRect(0,0,w,h);
  g.fillStyle='#c8a85e';g.beginPath();
  g.moveTo(150,180);g.quadraticCurveTo(320,90,470,170);g.quadraticCurveTo(560,240,520,360);
  g.quadraticCurveTo(500,500,400,640);g.quadraticCurveTo(330,700,290,600);
  g.quadraticCurveTo(230,470,170,380);g.quadraticCurveTo(110,280,150,180);g.fill();
  g.fillStyle='#5e9440';g.beginPath();g.ellipse(330,380,150,170,0.1,0,7);g.fill();
  g.fillStyle='#c83a2a';for(let i=0;i<16;i++){g.beginPath();g.arc(200+rnd()*260,260+rnd()*330,13,0,7);g.fill()}
  g.fillStyle='#ffffff';g.textAlign='center';g.font='50px Anton, sans-serif';g.fillText('SUB-SAHARAN',w/2,712);
  g.font='42px Anton, sans-serif';g.fillText('AFRICA',w/2,756-14)});
 const map=mesh(new THREE.PlaneGeometry(3.5,4.2),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),-3.8,4.0,-8.9,setD);map.castShadow=false;
 box(3.7,4.4,0.12,MM.wood,-3.8,3.8,-9.08,setD);
 for(let i=0;i<5;i++){const st=cyl(0.09,0.12,0.9,MM.bark,5.0+i*0.7,0.45,-2.5,setD,9);st.rotation.z=(i%2?0.16:-0.12)}
 board('LEAST CONCERN',-6.9,5.6,-4.2,0.15,0.9,setD,'IUCN GLOBAL');
 board('LOCAL PRESSURE',7.0,5.6,-4.2,-0.15,0.9,setD,'WETLAND LOSS');
 board('NEVER A PET',0,8.0,-11.0,0,1.0,setD,'WILD + RESPECT')}
// panel giant ears digenggam Zuri
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshStandardMaterial({map:layerTex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.1,1.35,0.06,MM.wood,0,0,-0.05,panel);
 for(const sx of[-0.44,0.44])cyl(0.035,0.035,0.3,MM.wood2,sx,-0.8,-0.02,panel,8)}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.46).addScaledVector(sd,0.34);P.y=0.98;
 panel.scale.setScalar(0.42);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.05);
 arm(c,'Left',P.clone().add(V(0,-0.3,0)),dirW(c,1,-0.4,0.3))}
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
 arm(c,'Right',P.clone().add(V(0,-0.28,0)),dirW(c,-1,-0.3,0.4))}
// tongkat ukur ranger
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
function camCrane(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0022;look(vl(pa,pb,u),vl(ta,tb,u),lerp(56,50,u))}
function camHero(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0075;look(vl(pa,pb,u),vl(ta,tb,u),40)}
function camOTS(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.008;look(vl(pa,pb,u),vl(ta,tb,u),42)}
function shotDur(li){const a=li===0?0:L(li)-0.08,b=li<35?L(li+1)-0.08:DUR;return Math.max(0.5,b-a)}
function camSnap(t,li,pa,pb,ta,tb){const u=prog(t,li),s=1-Math.pow(1-clamp(u/0.22),3);dofAp=0.009;look(vl(pa,pb,camU(t,li)),vl(ta,tb,camU(t,li)),lerp(52,33,s))}
function camWhip(t,li,pa,pb,ta,tb){const u=prog(t,li),w0=0.40,w1=w0+0.28/shotDur(li);let w=clamp((u-w0)/(w1-w0));w=w*w*(3-2*w);const k=Math.min(1,w*0.9+0.1*camU(t,li));dofAp=0.006;look(vl(pa,pb,k),vl(ta,tb,k),43,Math.sin(w*Math.PI)*0.05)}
function camDollyZoom(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.007;look(vl(pa,pb,u),vl(ta,tb,u),lerp(47,32,u),0.055)}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;stick.visible=false;panel.visible=false;magnifier.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(maya,x1,z1,ry1);place(finn,x2,z2,ry2)}
const CARDS=[["HEARS MICE UNDERGROUND?!", 285, 52, "#ffe36b"], ["BABY CHEETAH?!", 285, 70, "#ffffff"], ["BECAUSE: GIANT EARS", 285, 64, "#7ff2e2"], ["LEPTAILURUS SERVAL", 285, 64, "#ffe36b"], ["GIANT EARS WHY?", 285, 68, "#ffffff"], ["PINPOINT RODENTS!", 285, 66, "#7ff2e2"], ["LARGEST EARS!", 285, 72, "#ffe36b"], ["HUNTS BY SOUND?", 285, 68, "#ffffff"], ["LISTEN, FREEZE, POUNCE!", 285, 58, "#7ff2e2"], ["HEARS UNDERGROUND", 285, 64, "#ffe36b"], ["IMPOSSIBLY LONG LEGS!", 285, 58, "#ffffff"], ["LONGEST LEGS!", 285, 72, "#7ff2e2"], ["ELONGATED FOOT BONES", 285, 58, "#ffe36b"], ["CHASES LIKE CHEETAH?", 285, 60, "#ffffff"], ["LISTENS + POUNCES", 285, 64, "#7ff2e2"], ["FOREFEET FIRST!", 285, 68, "#ffe36b"], ["HOW HIGH?!", 285, 76, "#ffffff"], ["OVER 2 METRES UP!", 285, 62, "#7ff2e2"], ["NINE-FOOT LEAPS?", 285, 64, "#ffe36b"], ["NINE FEET?!", 285, 76, "#ffffff"], ["REPORTS VARY", 285, 72, "#ff9a7a"], ["HALF SUCCEED!", 285, 72, "#ffe36b"], ["BEATS LION PRIDE?", 285, 64, "#ffffff"], ["MOSTLY RODENTS", 285, 68, "#7ff2e2"], ["RODENTS DOMINATE", 285, 64, "#ffe36b"], ["HOOKS FISH TOO?!", 285, 66, "#ffffff"], ["CURVED CLAWS SCOOP", 285, 62, "#7ff2e2"], ["WETLANDS MATTER", 285, 66, "#ffe36b"], ["DRAINING STARVES IT?", 285, 60, "#ffffff"], ["NO GRASS, FEWER RODENTS", 285, 54, "#7ff2e2"], ["LEAST CONCERN GLOBAL", 285, 58, "#ffe36b"], ["TOTALLY SAFE THEN?", 285, 62, "#ffffff"], ["HABITAT + PET TRADE", 285, 60, "#7ff2e2"], ["NEVER A PET", 285, 74, "#ffe36b"], ["NOT A CHEETAH!", 285, 68, "#ffffff"], ["SUBSCRIBE + SHARE!", 300, 80, "#ffe36b"]]
const OFFS=[0,0,0,0,0,0,0,0,0,40,40,40,40,40,40,40,40,40,80,80,80,80,80,80,80,80,80,120,120,120,120,120,120,120,120,0]
const TYPES=["hero", "whip", "snap", "crane", "ots", "dolly", "hero", "whip", "ots", "crane", "hero", "snap", "dolly", "whip", "hero", "crane", "whip", "snap", "crane", "hero", "ots", "crane", "whip", "hero", "ots", "whip", "hero", "crane", "ots", "hero", "crane", "whip", "dolly", "crane", "hero", "crane"]
for(let li=0;li<36;li++){const off=OFFS[li],type=TYPES[li];
 shot(li,t=>{hideAll();const sp=SPEAKER[li];
  duo(off-0.95,0.45,off+1.1,-0.35,0.1,-0.16);if(li===15)duo(off-0.6,0.3,off+0.66,-0.05,0.08,-0.12);idle(maya,t);idle(finn,t);if(off===120||off===80){place(guide,off-3.4,0.25,0.45);idle(guide,t);face(guide,'calm');holdStick(guide)}else if(li===35){place(guide,off+2.55,0.15,-0.5);idle(guide,t);face(guide,'grin');wave(guide,t+0.4)}
  face(maya,sp==='maya'?'grin':'wide');face(finn,sp==='finn'?'wide':'calm');
  if(li===35){wave(maya,t);face(maya,'grin');face(finn,'grin')}else{pointAt(maya,V(off+0.4,2.2,-4.5));}
  holdPanel(maya);if(li!==35)holdMagnifier(finn);
  if(li===33||li===35){crowd.slice(1).forEach((c,i)=>{place(c,off-3.9+i*1.35,-0.9-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');if(li===35)wave(c,t+i*0.22)})}
  if(type==='hero')camHero(t,li,V(off-0.1,0.95,5.4),V(off-0.12,1.08,4.7),V(off+0.1,1.95,-2),V(off+0.12,2.05,-2.3));
  else if(type==='ots')camOTS(t,li,V(off+2.1,1.6,2.9),V(off+1.85,1.55,2.25),V(off-0.5,1.5,-2.2),V(off-0.55,1.55,-2.5));
  else if(type==='snap')camSnap(t,li,V(off+1.0,2.5,5.8),V(off+0.7,2.35,4.4),V(off+0.3,2.7,-3.2),V(off+0.32,2.75,-3.5));
  else if(type==='crane'&&li===15)camCrane(t,li,V(off+0.12,2.45,5.7),V(off-0.1,1.9,4.85),V(off+0.02,1.45,-1.1),V(off-0.02,1.42,-1.35));
  else if(type==='crane')camCrane(t,li,V(off+0.45,3.5,6.6),V(off+0.05,2.35,5.1),V(off+0.1,1.55,-1.7),V(off+0.2,1.5,-2.0));
  else if(type==='whip')camWhip(t,li,V(off-2.7,1.6,4.1),V(off+2.1,1.6,3.9),V(off-1.1,1.5,-1.4),V(off+0.8,1.5,-1.4));
  else camDollyZoom(t,li,V(off+1.9,1.45,2.9),V(off+2.5,1.6,4.4),V(off,1.4,-1.6),V(off-0.1,1.45,-1.8));
  shadowR=type==='crane'?16:11;
  if(sp==='finn')bangAt=headC(finn).add(V(0.32,0.55,0));
  cardAt=li===35?null:CARDS[li];});}
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(["cat", "hears", "mice", "underground", "wait", "baby", "cheetah", "because", "giant", "ears", "serval", "leptailurus", "slender", "wild", "africa", "grasslands", "wetlands", "water", "seriously", "pinpoint", "rodents", "hidden", "tall", "grass", "largest", "relative", "body", "size", "rotating", "locate", "rustles", "hunts", "mostly", "sound", "exactly", "listen", "freeze", "pounce", "moving", "even", "squeaking", "below", "soil", "beneath", "dense", "vegetation", "legs", "impossibly", "long", "longest", "elongated", "foot", "bones", "lift", "high", "above", "savanna", "see", "strike", "chases", "prey", "listens", "crouches", "pounces", "down", "guided", "leaps", "lands", "forefeet", "first", "trapping", "beneath", "both", "front", "paws", "high", "over", "two", "metres", "sources", "report", "some", "reports", "nine", "foot", "snatch", "birds", "right", "air", "careful", "vary", "real", "roughly", "half", "hunting", "attempts", "succeed", "studied", "better", "lions", "together", "beats", "lion", "pride", "small", "mostly", "dominate", "especially", "vlei", "rats", "plus", "frogs", "reptiles", "insects", "hooks", "fish", "curved", "claws", "scoop", "matter", "shelter", "dense", "cover", "patient", "draining", "starves", "wetland", "fewer", "iucn", "lists", "least", "concern", "globally", "local", "populations", "pressured", "north", "totally", "safe", "habitat", "loss", "skins", "pet", "trade", "hurt", "respect", "people", "protect", "connected", "never", "keep", "believe", "subscribe", "share", "listening"]);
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
 if(glowLayer)glowLayer.material.emissiveIntensity=0.6+0.3*Math.sin(t*1.8);
 for(const h of TARHEADS){h.g.rotation.y=Math.sin(t*0.55+h.ph)*0.3;h.g.rotation.z=Math.sin(t*0.8+h.ph)*0.06}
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
