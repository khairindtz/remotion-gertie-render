#!/usr/bin/env python3
"""Setup Video 362 dancing-laundry-service dari baseline 361.
Harness2: A hook kemeja menari di tali + jaket walikota terbang (menang)
B Theo pemalu dulu (kalah) C bisnis dulu (kalah). Compose A + twist jaket
5-8dtk + because matahari mengajarkan irama <10dtk + bisnis Dancing
Laundry Service + festival jemuran sekota + walikota pakai overall petani
+ twist kemeja pertama menari pulang memimpin semua -> callback hook.
Cek dobel: folder 306-361 tidak ada laundry/clothesline; beda Zar (leher),
Lie Ears, Red Paperclip, Never Ring Bell."""
import json, re, statistics, os, sys
D = os.path.dirname(os.path.abspath(__file__)); SLUG = "see-through-glasses-service"
LINES = [
 ("hook","neighbor","Milo, I see through walls?!"),
 ("hook2","hero","Here, glasses see through walls!"),
 ("twist","neighbor","Wait, mayor hid cake?!"),
 ("because","hero","Because these lenses soften every wall."),
 ("school","student","My lost key glowed inside!"),
 ("market","seller","My leaking pipe sparkled blue!"),
 ("rally","boss","Everyone saw my hidden cake!"),
 ("hats","hero","Keys, pipes, cats showed through walls daily."),
 ("market2","seller","But skeletons waved politely back!"),
 ("milo","hero","I'm Milo, the shyest glasses maker."),
 ("tiny","neighbor","Milo, you whispered to lenses."),
 ("soup","neighbor","You polished frames like tiny moons."),
 ("library","neighbor","Never wear the first golden pair, Milo."),
 ("library2","hero","No... I mean yes. Just peeking."),
 ("office","boss","Milo, mayor wants see-through glasses today."),
 ("fired","hero","Wait. People would PAY for peeking kindly?"),
 ("broke","hero","Welcome to Milo's See-Through Glasses Service!"),
 ("idea","hero","Five coins. One pair. Lost things found!"),
 ("clinic","hero","Ready? Wear gently, look kindly, knock first."),
 ("machine","hero","See? Your key glowed behind bricks!"),
 ("patient","neighbor","My cat hid inside the wall!"),
 ("result","neighbor","Best glasses ever! Pipe leak found!"),
 ("queue","hero","Soon whole town queued wearing glasses."),
 ("queue2","hero","Walls turned clear. Secrets waved hello daily."),
 ("school2","student","Our skeleton waved during class!"),
 ("rich","hero","I got rich, still whispering everywhere."),
 ("rich2","boss","Milo, whole town sees through everything!"),
 ("rich3","hero","Mayor shared cake behind city hall!"),
 ("lonely","hero","Keys, cats, cakes, skeletons everywhere together."),
 ("lonely2","neighbor","Milo, only YOU started this. Help!"),
 ("fine","hero","So I wore my very first pair."),
 ("wings","hero","It showed our city's beating heart."),
 ("fly","hero","Because that first pair remembered kindness."),
 ("laugh","neighbor","Milo! Mayor shared every slice!"),
 ("callback","hero","Milo, I see through walls?!"),
 ("cta","hero","Subscribe, like, share, then look kindly!"),
]
assert len(LINES)==36
BAD=["stupid","idiot","dumb","fool","loser","coward","shut up","tolol","bodoh"]
assert not any(b in t.lower() for *_,t in LINES for b in BAD)
slots=[]; t=0.0
for sid,who,text in LINES:
    dur=max(2.55, len(text.split())/2.42)
    slots.append((sid,who,text,round(t,2),round(t+dur,2))); t+=dur+0.07
total=round(t-0.07+0.25,2); durs=[b-a for *_,a,b in slots]
print("total",total,"median",statistics.median(durs),"words",sum(len(x[2].split()) for x in LINES))
print("twist",slots[2][3],"because",slots[3][3])
assert 90<=total<=110 and 2.5<=statistics.median(durs)<=3.5
assert 5<=slots[2][3]<=8 and slots[3][3]<10
json.dump({"dur":total,"lines":[{"who":w,"a":a,"b":b,"text":tx} for _,w,tx,a,b in slots]},open(f"{D}/script.json","w"),indent=1)
json.dump(slots,open(f"{D}/slots.json","w"),indent=1)
story=open(f"{D}/web/story.js").read(); orig={}
for m in re.finditer(r"SH\('(\w+)',[\d.]+,[\d.]+,('[^']+','[^']+',\[[^\]]+\],\{[^}]+\}(?:,\{[^}]+\})?)\)",story):
    orig[m.group(1)]=m.group(2)
assert all(sid in orig for sid,*_ in LINES)
shots=[f"  SH('{sid}',{a:.2f},{b:.2f},{orig[sid]})," for sid,who,tx,a,b in slots]
story=re.sub(r"export const SHOTS = \[.*?\n\];","export const SHOTS = [\n"+"\n".join(shots)+"\n];",story,flags=re.S)
TOTAL=int(round(total*30))
story=re.sub(r"export const FPS = 30, TOTAL = \d+;",f"export const FPS = 30, TOTAL = {TOTAL};",story)
# Theo tukang laundry: topi biru + vest langit; Theo jasa: hoodie teal
story=story.replace("hatCol: '#2e7fd9', outfit: 'vest', top: '#7fd4ff'","hatCol: '#c9a227', outfit: 'vest', top: '#159a8c'")
assert "'#c9a227', outfit: 'vest'" in story
assert "case 'rally': A.push(['boss'" in story
story=re.sub(r"const HELD = \{[^}]*\};",
 "const HELD = { rich3: ['money','doc','R','holdUp'], school: ['homework','student','R','holdUp'], market: ['glassesmini','seller','R','holdUp'], clinic: ['glassesmini','doc','R','holdUp'], machine: ['keymini','doc','R','point'], queue2: ['glassesmini','doc','R','holdUp'], callback: ['glassesmini','doc','R','point'], cta: ['keymini','doc','R','holdUp'] };",story)
assert "'glassesmini','doc'" in story
if "--words" in sys.argv:
    W=json.load(open(os.path.join(D,sys.argv[sys.argv.index("--words")+1])))
    words=[[w["who"],round(w["start"],3),round(w["end"],3)] for w in W]; print("WORDS asli",len(words))
else:
    words=[]
    for sid,who,tx,a,b in slots:
        ws=tx.split(); wts=[max(2,len(w.strip('.,!?:'))) for w in ws]; tt=a
        for w,wt in zip(ws,wts):
            span=(b-a)*wt/sum(wts); words.append([who,round(tt,3),round(tt+span,3)]); tt+=span
    print("WORDS estimasi",len(words))
assert words and words[0][1]==0.0, "caption kata pertama wajib 0,00 dtk"
story=re.sub(r"export const WORDS = \[.*?\];","export const WORDS = "+json.dumps(words)+";",story,flags=re.S,count=1)
open(f"{D}/web/story.js","w").write(story); print("TOTAL frames",TOTAL)
main=open(f"{D}/web/main.js").read()
repl=[("shop(1.6, 'DANCING LAUNDRY'","shop(1.6, 'SEE-THROUGH'"),
 ("shop(6.2, 'SOAP SHOP'","shop(6.2, 'LENS SHOP'"),
 ("['CLOTHES DANCE', 'HOME HERE!']","['WALLS TURN', 'CLEAR HERE!']"),
 ("stall(-0.6, -2.6, '#c0453e', 'CLOTHESPINS')","stall(-0.6, -2.6, '#c0453e', 'GLASSES')"),
 ("stall(4.6, -3.2, '#e0a81c', 'WASH FIRST')","stall(4.6, -3.2, '#e0a81c', 'LOOK KINDLY')"),
 ("['LAUNDRY FESTIVAL!']","['GLASSES FESTIVAL!']"),
 ("['DANCING LAUNDRY CO.']","['SEE-THROUGH CO.']"),
 ("['WASH', 'TICKETS']","['PEEK', 'TICKETS']"),
 ("['LAUNDRY!']","['GLASSES!']"),
 ("['THEO', 'LAUNDRY CO.']","['MILO', 'GLASSES CO.']"),
 ("['HANG IT', 'IT DANCES!']","['WEAR IT', 'SEE THROUGH!']"),
 ("['THEO CO.', 'WASHES DAILY!']","['MILO CO.', 'FINDS DAILY!']"),
 ("paperProp(['LAUNDRY!', 'DANCES!']","paperProp(['GLASSES!', 'SEE WALLS!']")]
for a,b in repl:
    assert a in main or b in main, a; main=main.replace(a,b)
if True:
    start=main.index("    // ---------- SEE-THROUGH GLASSES SERVICE") if "SEE-THROUGH GLASSES SERVICE: kacamata" in main else main.index("    // ---------- DANCING LAUNDRY SERVICE")
    end=main.index("// ---------- benda di tangan")
    scene=open(f"{D}/glasses_scene.js").read(); main=main[:start]+scene+"\n"+main[end:]
    main=main.replace("  pin: () => clothespinProp(1.5, '#e2453c'), basketmini: () => basketProp(0.45, '#2e7fd9'),",
     "  glassesmini: () => glassesProp(0.62, '#c9a227'), keymini: () => keyGlowProp(0.72),")
    assert "glassesmini: () => glassesProp" in main
    assert "laundryScene" not in main and "LAUNDRY" not in main and "THEO" not in main
open(f"{D}/web/main.js","w").write(main)
audio=open(f"{D}/audio.py").read()
audio=re.sub(r"DUR = [\d.]+",f"DUR = {total}",audio)
audio=audio.replace("Audio Video 362 dancing-laundry-service","Audio Video 364 see-through-glasses-service")
cues=[]
for i,(sid,who,tx,a,b) in enumerate(slots):
    # SATU SFX transisi per shot (whoosh/pop hook), sisanya SFX aksi
    cues.append(f"    (pop(),{a+0.05:.2f},0.95)," if i==0 else f"    (whoosh(),{a+0.02:.2f},0.5),")
    cues.append(f"    (tinkle(),{a+0.45:.2f},0.45),")   # kibasan kain
    cues.append(f"    (keys_click(),{a+1.05:.2f},0.32),")       # jepitan klik
    cues.append(f"    (ding(2093),{a+2.05:.2f},0.34),")    # gelembung sabun
    if sid in ("rich2","rich3","lonely","queue2"): cues.append(f"    (cheer(),{a+1.55:.2f},0.38),")
    if sid in ("clinic","machine","market","result"): cues.append(f"    (spray(),{a+0.8:.2f},0.42),")  # air cucian
    if sid in ("fly","laugh","callback"): cues.append(f"    (ding(1760),{a+1.55:.2f},0.4),")
    if any(k in tx for k in ["PAY","glasses","walls","key","cake","heart"]): cues.append(f"    (pop(),{a+0.45:.2f},0.42),")
audio=re.sub(r"CUES = \[.*?\]\s*\n","CUES = [\n"+"\n".join(cues)+"\n]\n",audio,flags=re.S)
assert "music" not in audio.lower().replace("tanpa musik","").replace("no music","")
open(f"{D}/audio.py","w").write(audio); print("SFX cues",len(cues))
for dst in [f"{SLUG}.yml", f"{SLUG}-probe.yml"]:
    y=open(f"{D}/{dst}").read()
    y=y.replace("dancing-laundry-service",SLUG).replace("setup362","setup364").replace("laundry_scene","glasses_scene")
    y=re.sub(r'TOTAL: \d+',f"TOTAL: {TOTAL}",y); y=re.sub(r"PER: \d+","PER: 185",y)
    nch=(TOTAL+184)//185; y=re.sub(r"NCHUNK: \d+",f"NCHUNK: {nch}",y)
    y=re.sub(r"chunk: \[[^\]]+\]","chunk: ["+", ".join(str(i) for i in range(nch))+"]",y)
    y=re.sub(r'--keys "[^"]+"','--keys "glasses,walls,key,cake,heart,mayor,cat,pipe,see,through"',y)
    open(f"{D}/{dst}","w").write(y); print(dst,"chunks",nch)
mids=",".join(str(int((a+b)/2*30)) for *_,a,b in slots)
trans=",".join(str(int(a*30)+8) for *_,a,b in slots[1:8])
p=open(f"{D}/{SLUG}-probe.yml").read()
p=re.sub(r'node render\.mjs stills "[^"]+"',f'node render.mjs stills "0,{mids},{trans}"',p)
open(f"{D}/{SLUG}-probe.yml","w").write(p)
th=open(f"{D}/make_thumbnail.py").read()
th=th.replace('text_line("CLOTHES", 215','text_line("SEE THROUGH", 215')
th=th.replace('text_line("DANCE?!", 455','text_line("WALLS?!", 455')
open(f"{D}/make_thumbnail.py","w").write(th); assert "SEE THROUGH" in th
gh=open(f"{D}/gh_push.py").read().replace("dancing-laundry-service",SLUG).replace("Video 362","Video 364").replace("setup362","setup364").replace("laundry_scene","glasses_scene")
open(f"{D}/gh_push.py","w").write(gh)
print("setup OK total",total)
