    // ---------- SEE-THROUGH GLASSES SERVICE: kacamata tembus dinding sopan ----------
    // Ref: glasses.jpg (rangka bulat emas tipis, bridge, temple arm melengkung,
    // nose pad), key.jpg (bow kunci + lubang kunci), pipe.jpg (kunci pipa biru
    // rahang bergerigi), cat.jpg (kucing oranye tabby), cake.jpg (rainbow layer
    // cake + sprinkles), clock-tower.jpg (menara jam batu). X-ray hanya benda,
    // pipa, kucing, tulang kartun lucu, kue, hati kota — sopan selalu.
    const LENS_COLS = ['#ffd94e','#ff8fb2','#7fd4ff','#9be15d','#ffb26b','#c9a7ff','#e2453c','#159a8c'];
    function glassesProp(scale=1, col='#c9a227'){
      const g=new THREE.Group();
      const frame=pbr({color:col,roughness:0.28,metalness:0.85,envMapIntensity:1.5});
      const lensM=pbr({color:'#bfe9ff',roughness:0.05,metalness:0.1,envMapIntensity:1.9,transparent:true,opacity:0.3});
      for(const s of[-1,1]){
        const rim=add(new THREE.TorusGeometry(0.42,0.045,12,40),frame,s*0.48,0,0,g);
        const lens=add(cyl(0.4,0.4,0.025,36),lensM,s*0.48,0,0,g,{cast:false});
        lens.rotation.x=Math.PI/2; lens.userData.ndSkip=true;
        // pantulan diagonal lensa PBR
        const glint=add(box(0.09,0.62,0.012),emissive('#ffffff',1.35),s*0.36,0.05,0.03,g,{cast:false});
        glint.rotation.z=0.6; glint.userData.ndSkip=true;
        // nose pad + hinge sekrup
        add(sph(0.055,10,8),pbr({color:'#fff6e8',roughness:0.5}),s*0.13,-0.16,-0.05,g,{cast:false});
        add(cyl(0.05,0.05,0.07,12),M.chrome,s*0.92,0.18,0,g,{cast:false}).rotation.x=Math.PI/2;
        // temple arm ke belakang + ujung melengkung turun (ref glasses.jpg)
        const arm=add(cyl(0.032,0.032,1.05,9),frame,s*0.93,0.2,-0.52,g); arm.rotation.x=Math.PI/2;
        const tip=add(cyl(0.045,0.04,0.34,9),pbr({color:'#3a2a1c',roughness:0.55}),s*0.93,0.06,-1.08,g);
        tip.rotation.x=0.5;
      }
      const bridge=add(new THREE.TorusGeometry(0.17,0.04,10,20,Math.PI),frame,0,0.14,0,g);
      const brow=add(cyl(0.03,0.03,0.34,9),frame,0,0.3,0,g,{cast:false}); brow.rotation.z=Math.PI/2;
      g.scale.setScalar(scale); return g;
    }
    function keyGlowProp(scale=1){
      const g=new THREE.Group(); const brass=pbr({color:'#d9a441',roughness:0.3,metalness:0.9,envMapIntensity:1.5});
      add(new THREE.TorusGeometry(0.3,0.09,12,32),brass,0,0.55,0,g);
      add(cyl(0.09,0.09,0.85,14),brass,0,-0.1,0,g);
      add(box(0.34,0.16,0.12),brass,0.2,-0.42,0,g);
      add(box(0.26,0.16,0.12),brass,0.16,-0.62,0,g);
      const glow=add(sph(0.62,16,12),pbr({color:'#ffe9a8',transparent:true,opacity:0.22,roughness:0.1,envMapIntensity:1.6}),0,0,0,g,{cast:false});
      glow.userData.ndSkip=true; g.userData.glow=glow;
      g.scale.setScalar(scale); return g;
    }
    function catProp(scale=1){
      const g=new THREE.Group(); const fur=pbr({color:'#e8913a',roughness:0.85,envMapIntensity:0.45});
      const cream=pbr({color:'#fff1dc',roughness:0.9});
      const body=add(sph(0.52,20,15),fur,0,0.5,0,g); body.scale.set(1,0.92,0.85);
      const chest=add(sph(0.34,16,12),cream,0,0.42,0.34,g); chest.scale.set(0.8,1,0.55);
      const head=grp(g,0,1.18,0.08);
      add(sph(0.42,22,16),fur,0,0,0,head);
      add(sph(0.24,16,12),cream,0,-0.16,0.3,head).scale.set(1,0.75,0.6);
      for(const s of[-1,1]){
        const ear=add(new THREE.ConeGeometry(0.17,0.34,4),fur,s*0.27,0.4,0,head); ear.rotation.z=-s*0.18; ear.rotation.y=Math.PI/4;
        add(new THREE.ConeGeometry(0.09,0.2,4),pbr({color:'#ffb2c4',roughness:0.7}),s*0.27,0.38,0.07,head,{cast:false}).rotation.y=Math.PI/4;
        const eye=add(sph(0.075,12,10),pbr({color:'#2e7d4f',roughness:0.2,envMapIntensity:1.2}),s*0.16,0.06,0.38,head,{cast:false});
        add(sph(0.032,8,7),M.black,s*0.16,0.06,0.45,head,{cast:false});
        for(let i=0;i<3;i++){const w=add(cyl(0.008,0.008,0.42,5),cream,s*0.42,-0.12+i*0.07,0.34,head,{cast:false});w.rotation.z=Math.PI/2+(i-1)*0.18;}
        const paw=add(sph(0.16,13,10),cream,s*0.3,0.1,0.42,g); paw.scale.set(1,0.55,1.25);
        for(let i=0;i<3;i++) add(box(0.05,0.3,0.03),pbr({color:'#b8641e',roughness:0.9}),s*0.48,0.62-i*0.02,0.18-i*0.16,g,{cast:false}).rotation.z=s*0.5;
      }
      add(new THREE.ConeGeometry(0.06,0.07,3),pbr({color:'#e56b8a',roughness:0.6}),0,-0.08,0.46,head,{cast:false}).rotation.x=Math.PI;
      const tail=grp(g,0.48,0.35,-0.25);
      for(let i=0;i<5;i++){const seg=add(cyl(0.085-i*0.008,0.09-i*0.008,0.3,10),i%2?cream:fur,Math.sin(i*0.55)*0.22,i*0.24,-i*0.05,tail);seg.rotation.z=-0.5+i*0.28;}
      g.userData.head=head; g.userData.tail=tail; g.scale.setScalar(scale); return g;
    }
    function pipeProp(scale=1){
      const g=new THREE.Group(); const copper=pbr({color:'#b87333',roughness:0.32,metalness:0.9,envMapIntensity:1.4});
      const v=add(cyl(0.17,0.17,2.5,18),copper,0,1.25,0,g);
      const h=add(cyl(0.17,0.17,1.7,18),copper,0.8,2.42,0,g); h.rotation.z=Math.PI/2;
      add(sph(0.21,16,12),copper,0,2.42,0,g);
      for(const y of[0.35,1.25,2.1]) add(new THREE.TorusGeometry(0.19,0.045,10,24),M.chrome,0,y,0,g).rotation.x=Math.PI/2;
      // katup roda merah + batang
      add(cyl(0.05,0.05,0.4,10),M.chrome,0.28,1.72,0.22,g).rotation.x=Math.PI/2.6;
      const wheel=grp(g,0.28,1.85,0.42);
      add(new THREE.TorusGeometry(0.3,0.05,10,28),pbr({color:'#c0392b',roughness:0.45,metalness:0.3}),0,0,0,wheel);
      for(let i=0;i<3;i++){const sp=add(cyl(0.035,0.035,0.56,8),pbr({color:'#c0392b',roughness:0.45}),0,0,0,wheel,{cast:false});sp.rotation.z=i*Math.PI/3;}
      // retakan bocor + tetesan
      const drops=[];
      for(let i=0;i<7;i++){
        const d=add(sph(0.075,11,9),pbr({color:'#7fd4ff',roughness:0.05,envMapIntensity:1.8,transparent:true,opacity:0.85}),0.2,1.0,0.14,g,{cast:false});
        d.scale.set(0.8,1.35,0.8); d.userData.ndSkip=true; drops.push(d);
      }
      const puddle=add(cyl(0.62,0.7,0.04,24),pbr({color:'#7fc4e8',roughness:0.08,envMapIntensity:1.6}),0.25,0.03,0.3,g,{cast:false});
      // kunci pipa biru rahang bergerigi (ref pipe.jpg)
      const wrench=grp(g,0.75,0.55,0.45); wrench.rotation.z=-0.7; wrench.rotation.y=0.4;
      const blue=pbr({color:'#2456c8',roughness:0.4,metalness:0.55,envMapIntensity:1.1});
      add(tbox(0.16,1.25,0.12,1.2),blue,0,0,0,wrench);
      const jaw1=add(tbox(0.42,0.2,0.14,1.2),blue,0.12,0.72,0,wrench); jaw1.rotation.z=0.35;
      const jaw2=add(tbox(0.36,0.18,0.14,1.2),blue,-0.05,0.52,0,wrench); jaw2.rotation.z=-0.3;
      for(let i=0;i<4;i++) add(box(0.05,0.09,0.15),M.steel,0.02+i*0.09,0.62,0,wrench,{cast:false});
      g.userData.drops=drops; g.userData.wheel=wheel; g.scale.setScalar(scale); return g;
    }
    function cakeSliceProp(scale=1){
      const g=new THREE.Group();
      const cols=['#8e44ad','#2456c8','#2e9a5c','#ffd94e','#e8762b','#e2453c'];
      cols.forEach((c,i)=>{add(tbox(1.05,0.16,0.85,1.15),pbr({color:c,roughness:0.75}),0,0.14+i*0.17,0,g);});
      add(tbox(1.12,0.14,0.92,1.15),pbr({color:'#fff6fa',roughness:0.55}),0,1.22,0,g);
      const r=P.rng(364);
      for(let i=0;i<26;i++){const s=add(cyl(0.022,0.022,0.13,6),pbr({color:LENS_COLS[i%8],roughness:0.5}),(r()-0.5)*0.95,1.33,(r()-0.5)*0.75,g,{cast:false});s.rotation.set(r()*3,r()*3,r()*3);}
      add(sph(0.16,14,11),pbr({color:'#c0392b',roughness:0.25,envMapIntensity:1.3}),0.3,1.42,0.15,g);
      add(cyl(0.02,0.02,0.24,6),pbr({color:'#2e7d4f',roughness:0.7}),0.36,1.58,0.15,g,{cast:false}).rotation.z=-0.4;
      add(cyl(0.78,0.62,0.07,28),pbr({color:'#9be15d',roughness:0.35,envMapIntensity:1.0}),0,0.04,0,g);
      g.scale.setScalar(scale); return g;
    }
    function skeletonProp(scale=1){
      const g=new THREE.Group(); const bone=pbr({color:'#fff8ec',roughness:0.6,envMapIntensity:0.6});
      add(sph(0.42,20,15),bone,0,2.15,0,g);
      add(tbox(0.44,0.3,0.36,1.2),bone,0,1.78,0.08,g);
      for(const s of[-1,1]){
        add(sph(0.11,12,10),M.black,s*0.16,2.22,0.36,g,{cast:false});
        const arm=grp(g,s*0.42,1.55,0);
        add(cyl(0.06,0.06,0.85,9),bone,s*0.28,-0.3,0,arm).rotation.z=s*0.65;
        for(let i=0;i<3;i++) add(cyl(0.028,0.028,0.24,7),bone,s*0.58,-0.72,0.06*(i-1),arm,{cast:false}).rotation.z=s*0.3;
        add(cyl(0.07,0.07,0.95,9),bone,s*0.2,0.48,0,g).rotation.z=s*0.12;
        add(tbox(0.34,0.1,0.2,1.2),bone,s*0.26,0.03,0.08,g);
      }
      add(new THREE.ConeGeometry(0.07,0.14,3),M.black,0,2.02,0.42,g,{cast:false}).rotation.x=Math.PI;
      for(let i=0;i<4;i++) add(box(0.05,0.16,0.03),M.black,-0.15+i*0.1,1.78,0.27,g,{cast:false});
      add(cyl(0.07,0.07,0.85,9),bone,0,1.32,0,g);
      for(let i=0;i<4;i++){const rib=add(new THREE.TorusGeometry(0.4-i*0.045,0.045,9,26,Math.PI),bone,0,1.62-i*0.2,0.02,g);rib.rotation.z=Math.PI;}
      g.scale.setScalar(scale); return g;
    }
    function heartProp(scale=1){
      const g=new THREE.Group(); const hm=emissive('#ff5c7a',1.25);
      for(const s of[-1,1]){const l=add(sph(0.42,20,15),hm,s*0.34,0.32,0,g,{cast:false});l.scale.set(1,1,0.62);}
      const tip=add(new THREE.ConeGeometry(0.62,1.05,24),hm,0,-0.32,0,g,{cast:false});
      tip.rotation.x=Math.PI; tip.scale.z=0.62;
      const shine=add(sph(0.16,12,10),emissive('#ffd3dd',1.5),-0.34,0.48,0.24,g,{cast:false}); shine.scale.z=0.4;
      g.scale.setScalar(scale); return g;
    }
    function clockTowerProp(scale=1){
      const g=new THREE.Group(); const stone=pbr({color:'#d8c8a8',roughness:0.85,envMapIntensity:0.5});
      const stoneD=pbr({color:'#b8a37e',roughness:0.9});
      add(tbox(2.0,4.6,1.7,1.3),stone,0,2.3,0,g);
      for(let i=0;i<6;i++) add(box(2.04,0.07,1.74),stoneD,0,0.6+i*0.72,0,g,{cast:false});
      add(tbox(2.35,0.4,2.0,1.3),stoneD,0,4.78,0,g);
      const roof=add(new THREE.ConeGeometry(1.65,1.5,4),pbr({color:'#7a3a2e',roughness:0.75}),0,5.7,0,g); roof.rotation.y=Math.PI/4;
      add(sph(0.16,12,10),M.brass,0,6.55,0,g);
      // muka jam
      add(cyl(0.78,0.78,0.1,36),pbr({color:'#fff8ec',roughness:0.4}),0,4.0,0.88,g).rotation.x=Math.PI/2;
      add(new THREE.TorusGeometry(0.78,0.07,10,40),M.brass,0,4.0,0.94,g);
      for(let i=0;i<12;i++){const a=i/12*Math.PI*2;add(box(0.06,0.16,0.04),M.black,Math.sin(a)*0.64,4.0+Math.cos(a)*0.64,0.95,g,{cast:false}).rotation.z=-a;}
      const hands=grp(g,0,4.0,0.98);
      const hh=add(box(0.09,0.46,0.04),M.black,0,0.18,0,hands,{cast:false});
      const mh=grp(hands,0,0,0.02); add(box(0.06,0.66,0.04),M.black,0,0.26,0,mh,{cast:false});
      add(sph(0.09,12,10),M.brass,0,0,0.04,hands,{cast:false});
      // jendela hati transparan: hati kota berdetak terlihat tembus
      const pane=add(tbox(1.35,1.9,0.08,1.2),pbr({color:'#9fe2ff',roughness:0.06,envMapIntensity:1.8,transparent:true,opacity:0.3}),0,1.85,0.88,g,{cast:false});
      pane.userData.ndSkip=true;
      add(box(1.5,0.14,0.12),stoneD,0,2.86,0.9,g,{cast:false});
      add(box(1.5,0.14,0.12),stoneD,0,0.84,0.9,g,{cast:false});
      const heart=heartProp(0.95); heart.position.set(0,1.95,0.55); g.add(heart);
      // pintu lengkung
      add(tbox(0.8,1.15,0.1,1.2),pbr({color:'#5a3a22',roughness:0.8}),0,0.58,0.88,g,{cast:false});
      g.userData.heart=heart; g.userData.mh=mh; g.userData.pane=pane;
      g.scale.setScalar(scale); return g;
    }
    function wallPanelProp(w=5.2,h=3.5){
      const g=new THREE.Group();
      const brick=pbr({color:'#c47a52',roughness:0.9,envMapIntensity:0.45});
      const brickD=pbr({color:'#a85f3c',roughness:0.95});
      // bingkai bata keliling, tengah panel X-ray transparan
      add(tbox(w,0.55,0.35,1.3),brick,0,h-0.27,0,g);
      add(tbox(w,0.55,0.35,1.3),brick,0,0.27,0,g);
      for(const s of[-1,1]) add(tbox(0.6,h,0.35,1.3),brick,s*(w/2-0.3),h/2,0,g);
      for(let r2=0;r2<2;r2++) for(let i=0;i<9;i++)
        add(box(0.05,0.5,0.37),brickD,-w/2+0.55+i*(w-1.1)/8,r2?h-0.27:0.27,0,g,{cast:false});
      const pane=add(box(w-1.1,h-1.0,0.06),pbr({color:'#8fd8ff',roughness:0.05,envMapIntensity:1.9,transparent:true,opacity:0.26}),0,h/2,0.1,g,{cast:false});
      pane.userData.ndSkip=true;
      // garis scan sinar-X lembut
      const scan=add(box(w-1.15,0.09,0.03),emissive('#bff0ff',1.5),0,h/2,0.16,g,{cast:false});
      scan.userData.ndSkip=true;
      g.userData.pane=pane; g.userData.scan=scan; g.userData.h=h;
      return g;
    }
    function displayStandProp(scale=1){
      const g=new THREE.Group(); const wood=pbr({color:'#7a4a28',roughness:0.7,envMapIntensity:0.6});
      add(tbox(2.6,0.16,0.7,1.25),wood,0,0.08,0,g);
      for(const s of[-1,1]) add(tbox(0.14,2.5,0.6,1.25),wood,s*1.22,1.25,0,g);
      const pairs=[];
      for(let row=0;row<3;row++){
        add(tbox(2.5,0.1,0.55,1.25),wood,0,0.55+row*0.78,0,g);
        for(let i=0;i<3;i++){
          const gl=glassesProp(0.52,LENS_COLS[(row*3+i)%8]);
          gl.position.set(-0.8+i*0.8,0.95+row*0.78,0.12); g.add(gl); pairs.push(gl);
          add(tbox(0.62,0.1,0.42,1.2),pbr({color:LENS_COLS[(row+i+3)%8],roughness:0.55}),-0.8+i*0.8,0.64+row*0.78,0.05,g,{cast:false});
        }
      }
      g.userData.pairs=pairs; g.scale.setScalar(scale); return g;
    }
    function glassesScene(setName, shots, x, z, opts={}){
      const g=grp(SETS[setName],0,0,0); const off=opts.off||0; const items=[];
      const reg=(o,lx,lz,ry=0,bs=1.2,y=0)=>{
        o.position.set(x+lx,y,z+lz); o.rotation.y=ry; g.add(o);
        const blob=add(cyl(1,1,0.02,24),new THREE.MeshBasicMaterial({color:'#241a12',transparent:true,opacity:0.24,depthWrite:false}),x+lx,0.03,z+lz,g,{cast:false});
        blob.scale.set(bs,1,bs*0.72); items.push({o,blob}); return o;
      };
      const yard=add(new THREE.PlaneGeometry(15,10),texM(P.grass?P.grass(42):P.stone(41),7,5,'#cfe8b8'),x,0.015,z+0.4,g,{cast:false});
      yard.rotation.x=-Math.PI/2;
      // dinding X-ray tengah-belakang: kunci + kucing + tulang terlihat tembus
      const wall=reg(wallPanelProp(5.4,3.6),0,-3.3,0.03,2.9);
      const keyIn=reg(keyGlowProp(1.15),-1.55,-3.05,0.15,0.5,1.85);
      const catIn=reg(catProp(0.95),0.55,-3.0,0.1,0.6,0.62);
      const skelIn=reg(skeletonProp(0.78),1.95,-3.05,-0.12,0.5,0.55);
      // kacamata hero raksasa kanan-atas (hook terbaca)
      const heroGl=reg(glassesProp(1.3,'#c9a227'),1.95,-1.7,-0.18,1.1,2.12);
      const heroGl2=reg(glassesProp(1.0,'#e2453c'),-2.9,-1.5,0.3,0.8,2.3);
      // menara jam hati kiri-belakang
      const tower=reg(clockTowerProp(1.02),-3.35,-3.15,0.22,1.35);
      // pipa bocor kanan + kue walikota kiri
      const pipe=reg(pipeProp(1.12),3.05,-1.35,-0.45,0.8);
      const cake=reg(cakeSliceProp(1.32),-3.25,-0.55,0.5,0.85,0.55);
      add(cyl(0.55,0.65,0.55,18),M.woodD,x-3.25,0.27,z-0.55,g);
      // rak pajang kacamata + kotak kacamata berserakan (HARUS BANYAK)
      const stand1=reg(displayStandProp(1.0),4.5,1.6,-0.55,1.0);
      const stand2=reg(displayStandProp(0.85),-4.55,2.5,0.55,0.9);
      const r=P.rng(3640+off);
      const minis=[];
      for(let i=0;i<10;i++){
        const gl=glassesProp(0.33,LENS_COLS[i%8]);
        gl.position.set(x-4.2+r()*8.4,0.5+r()*0.4,z+1.35+r()*0.9);
        gl.rotation.set(-0.4,r()*1.2-0.6,0); g.add(gl); minis.push(gl);
      }
      // kilau lensa beterbangan
      const sparks=grp(g,0,0,0); const sparkMeshes=[];
      for(let i=0;i<26;i++){
        const b=add(new THREE.OctahedronGeometry(0.07+r()*0.06),emissive(i%3?'#bff0ff':'#ffd94e',1.5),0,0,0,sparks,{cast:false});
        b.userData.ndSkip=true;
        sparkMeshes.push({b,a:r()*6.28,rad:1.2+r()*4.2,h:0.9+r()*3.4,sp:0.01+r()*0.018});
      }
      anim((W2,f)=>{
        const on=shots.includes(W2.shot); g.visible=on; if(!on)return;
        const crazy=['rich2','rich3','lonely','queue','queue2'].includes(W2.shot);
        const magic=['hook','hook2','twist','because','broke','idea','callback','clinic','machine','patient','result'].includes(W2.shot);
        const calm=['milo','tiny','soup','library','library2'].includes(W2.shot);
        const heartShot=['fine','wings','fly','laugh','callback','cta'].includes(W2.shot);
        wall.visible=true; keyIn.visible=true; catIn.visible=true;
        skelIn.visible=!calm;
        heroGl.visible=true; heroGl2.visible=magic||crazy||heartShot;
        tower.visible=true;
        pipe.visible=['clinic','machine','patient','result','market','market2','queue'].includes(W2.shot)||magic||crazy;
        cake.visible=['twist','because','rally','office','fired','rich','rich2','rich3','lonely','lonely2','laugh'].includes(W2.shot)||crazy;
        stand1.visible=true; stand2.visible=magic||crazy||heartShot;
        sparks.visible=magic||crazy||heartShot;
        const amp=crazy?1.0:magic?0.75:heartShot?0.6:calm?0.3:0.5;
        // kacamata hero melayang lembut + kilau
        heroGl.position.y=2.12+Math.sin(f*0.055+off)*0.16*amp;
        heroGl.rotation.y=-0.18+Math.sin(f*0.04+off)*0.22*amp;
        heroGl.rotation.z=Math.sin(f*0.05+off)*0.07*amp;
        heroGl2.position.y=2.3+Math.cos(f*0.06+off)*0.14*amp;
        heroGl2.rotation.y=0.3+Math.cos(f*0.045+off)*0.2*amp;
        // panel X-ray: opacity bernapas, garis scan naik-turun
        wall.userData.pane.material.opacity=(crazy?0.34:magic?0.27:0.2)+Math.sin(f*0.07)*0.045;
        wall.userData.scan.position.y=1.8+Math.sin(f*0.045+off)*1.15;
        // kunci berputar + glow denyut
        keyIn.rotation.y=0.15+Math.sin(f*0.06+off)*0.7*amp;
        keyIn.position.y=1.85+Math.sin(f*0.08+off)*0.1*amp;
        keyIn.userData.glow.scale.setScalar(1+Math.sin(f*0.14)*0.16);
        // kucing: kepala miring, ekor goyang, lompat kecil saat crazy
        catIn.userData.head.rotation.z=Math.sin(f*0.07+off)*0.16*amp;
        catIn.userData.head.rotation.y=Math.sin(f*0.05+off)*0.3*amp;
        catIn.userData.tail.rotation.z=Math.sin(f*0.11+off)*0.35*amp;
        catIn.position.y=0.62+(crazy?Math.abs(Math.sin(f*0.13))*0.22:Math.sin(f*0.06)*0.03);
        // tulang kartun melambai sopan
        skelIn.rotation.z=Math.sin(f*0.06+off)*0.06*amp;
        skelIn.position.y=0.55+Math.abs(Math.sin(f*0.09+off))*0.07*amp;
        // pipa: tetesan jatuh loop + katup putar
        if(pipe.visible){
          pipe.userData.drops.forEach((d,i)=>{const ph=((f*0.028+i/7)%1);d.position.y=1.05-ph*0.95;d.scale.set(0.8,1.1+ph*0.7,0.8);});
          pipe.userData.wheel.rotation.z=f*0.03*amp;
        }
        // hati kota berdetak (callback membesar)
        const beat=1+Math.max(0,Math.sin(f*0.16))*0.14*(heartShot?1.7:1);
        tower.userData.heart.scale.setScalar((heartShot?1.35:0.95)*beat);
        tower.userData.mh.rotation.z=-f*0.012;
        tower.userData.pane.material.opacity=(heartShot?0.36:0.26)+Math.sin(f*0.08)*0.04;
        if(!heartShot){tower.position.x=x-3.35;tower.position.z=z-3.15;}
        if(heartShot){tower.position.x=x-2.55+Math.sin(f*0.02)*0.25; tower.position.z=z-1.85;}
        minis.forEach((gl,i)=>{gl.position.y=0.62+Math.sin(f*0.07+i*1.3+off)*0.12*amp;gl.rotation.y+=0.004*amp;});
        sparkMeshes.forEach(({b,a,rad,h,sp})=>{
          const aa=a-f*sp; b.position.set(x+Math.cos(aa)*rad,h+Math.sin(f*0.07+a*3)*0.3,z+Math.sin(aa)*rad*0.7);
          b.rotation.y=f*0.08+a; b.scale.setScalar(0.8+0.45*Math.sin(f*0.15+a*5));
        });
        items.forEach(it=>{it.blob.visible=it.o.visible;});
      });
    }
    glassesScene('street',['hook','hook2','twist','because','hats','milo','tiny','library','library2','broke','idea','callback','cta'],0,0.55,{off:0});
    glassesScene('school',['school','school2'],0.3,0.2,{off:1});
    glassesScene('market',['market','market2'],0.2,-0.1,{off:2});
    glassesScene('rally',['rally'],0.4,-0.3,{off:3});
    glassesScene('home',['soup','fly','laugh'],0,0.3,{off:4});
    glassesScene('office',['office','fired'],-0.2,0.1,{off:5});
    glassesScene('clinic',['clinic','machine','patient','result','rich2','rich3','lonely2','fine','wings'],0.3,0.15,{off:6});
    glassesScene('clinicout',['queue','queue2'],0,0.5,{off:0});
    glassesScene('mansion',['rich','lonely'],0.6,0.4,{off:7});
    glassesScene('sky',[],0,0.4);
