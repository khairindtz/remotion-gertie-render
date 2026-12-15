#!/usr/bin/env python3
"""Voice Piper multi + SFX + caption Anton, jalan di GitHub stitch. TANPA MUSIK.
Fallback jujur: Piper lokal, BUKAN Google AI Studio. Output mix_raw.flac + captions.ass"""
import subprocess,json,re,os,sys
import numpy as np
CAST={"hero":("voice/en_US-ryan-medium.onnx",0.90,0.96,1.0),"neighbor":("voice/en_US-joe-medium.onnx",0.88,1.12,1.0),"boss":("voice/en_GB-alan-medium.onnx",0.98,0.88,1.05),"student":("voice/en_US-ryan-medium.onnx",0.86,1.32,1.0),"seller":("voice/en_US-joe-medium.onnx",0.86,0.82,1.0),"politician":("voice/en_GB-alan-medium.onnx",0.94,1.08,1.05)}
SR=48000;S=json.load(open("script.json"));DUR=float(S["dur"]);N=int(DUR*SR)
buf=np.zeros(N,np.float32);words=[]
def sh(cmd,inp=None):
 r=subprocess.run(cmd,input=inp,capture_output=True)
 if r.returncode:raise SystemExit(f"GAGAL {cmd[:3]}: {r.stderr.decode('utf-8','replace')[-500:]}")
 return r.stdout
for i,ln in enumerate(S["lines"]):
 who,a,b,text=ln["who"],float(ln["a"]),float(ln["b"]),ln["text"];model,length,pitch,vol=CAST[who]
 wav=sh(["piper","-m",model,"--output-raw","--length-scale",str(length),"--sentence-silence","0.05"],inp=text.encode())
 trim=sh(["ffmpeg","-v","error","-f","s16le","-ar","22050","-ac","1","-i","pipe:0","-af","silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse","-ar",str(SR),"-ac","1","-f","f32le","-"],inp=wav)
 d=len(trim)/4/SR;target=b-a;tempo=max(0.8,min(1.35,d/target))
 print(i,who,"piper",round(d,2),"slot",round(target,2),"tempo",round(tempo,3),flush=True)
 af=f"atempo={tempo:.4f}"
 if abs(pitch-1)>0.01:af=f"asetrate={SR}*{pitch:.4f},aresample={SR},atempo={tempo/pitch:.4f}"
 pcm=sh(["ffmpeg","-v","error","-f","f32le","-ar",str(SR),"-ac","1","-i","pipe:0","-af",f"{af},volume={vol}","-ar",str(SR),"-ac","1","-f","f32le","-"],inp=trim)
 v=np.frombuffer(pcm,np.float32);s0=int(a*SR);e0=min(N,s0+len(v));buf[s0:e0]+=v[:e0-s0]
 real_end=a+len(v)/SR;disp=text.split();wts=[max(2,len(w.strip('.,!?:'))) for w in disp];t=a
 for w,wt in zip(disp,wts):
  span=(real_end-a)*wt/sum(wts);words.append({"w":w,"start":round(t,3),"end":round(t+span,3),"who":who});t+=span
rng=np.random.default_rng(406)
def env(n,a=0.005,d=0.25):
 t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t/d)
def tone(f0,f1,dur,gain=0.5,decay=0.18):
 n=int(dur*SR);t=np.arange(n)/SR;f=f0+(f1-f0)*(t/dur)
 return (np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,0.004,decay)*gain).astype(np.float32)
def noise(dur,gain=0.4,lp=0.25,decay=0.2):
 n=int(dur*SR);x=rng.standard_normal(n).astype(np.float32)
 k=np.exp(-np.arange(400)/ (400*lp+1)).astype(np.float32);k/=k.sum()
 y=np.convolve(x,k)[:n]*2.2
 return (y*env(n,0.01,decay)*gain).astype(np.float32)
def mixs(*sigs):
 n=max(len(s) for s in sigs);o=np.zeros(n,np.float32)
 for s in sigs:o[:len(s)]+=s
 return o
def pop():return tone(620,180,0.14,0.55,0.05)
def whoosh():return noise(0.55,0.5,0.06,0.3)
def shake():
 sigs=[]
 for k in range(5):
  s=noise(0.09,0.34,0.55,0.05);p=np.zeros(int(k*0.11*SR)+len(s),np.float32);p[int(k*0.11*SR):]=s;sigs.append(p)
 return mixs(*sigs,tone(300,520,0.5,0.16,0.3))
def splash():return mixs(noise(0.8,0.34,0.4,0.5),tone(420,180,0.5,0.18,0.3))
def grow():return mixs(tone(180,420,0.6,0.26,0.35),noise(0.6,0.2,0.3,0.4))
def cheer():
 x=noise(1.2,0.5,0.35,2.5);t=np.arange(len(x))/SR
 return x*(np.sin(np.pi*np.minimum(1,t/1.2))**1.5)*(0.8+0.3*np.sin(t*23))
def roll():return mixs(noise(0.9,0.3,0.12,0.6),tone(140,90,0.9,0.22,0.5))
CUES=[]
for i,ln in enumerate(S["lines"]):
 a=float(ln["a"])
 CUES.append((pop() if i==0 else whoosh(),a+0.02,0.9 if i==0 else 0.45))
 CUES.append((shake(),a+0.55,0.6));CUES.append((grow(),a+1.35,0.5));CUES.append((splash(),a+1.95,0.4))
sfx=np.zeros(N,np.float32)
for sig,t0,g in CUES:
 i=int(t0*SR);j=min(N,i+len(sig))
 if i<N and j>i:sfx[i:j]+=sig[:j-i]*g
mix=buf+sfx*0.42;mix=np.tanh(mix*0.95)/np.tanh(0.95)
fade=int(0.04*SR);mix[-fade:]*=np.linspace(1,0,fade)
pcm16=(np.clip(mix,-1,1)*32767).astype(np.int16)
open("mix_raw.flac","wb").write(sh(["ffmpeg","-v","error","-f","s16le","-ar",str(SR),"-ac","1","-i","pipe:0","-c:a","flac","-f","flac","-"],inp=pcm16.tobytes()))
KEYS={"milk","bridge","bottle","shake","river","minute","stacked","home","solid","giant"}
def ts(x):return f"{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}"
assert abs(words[0]["start"])<0.05
head="[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Cap,Anton,164,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,13,4,5,40,40,0,1\nStyle: CapKey,Anton,164,&H0000FFFF,&H0000FFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,13,4,5,40,40,0,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
cl=[]
for k,w in enumerate(words):
 end=words[k+1]["start"] if k+1<len(words) and words[k+1]["start"]-w["end"]<0.4 else w["end"]+0.08
 core=re.sub(r"[^A-Za-z0-9]","",w["w"]);style="CapKey" if core.lower() in KEYS or re.search(r"\d",w["w"]) else "Cap"
 fs=128 if len(core)>=10 else 164
 cl.append(f"Dialogue: 0,{ts(w['start'])},{ts(end)},{style},,0,0,0,,{{\\pos(540,1380)\\fs{fs}\\fscx86\\fscy86\\t(0,70,\\fscx100\\fscy100)}}{w['w'].upper()}")
open("captions.ass","w").write(head+"\n".join(cl)+"\n")
json.dump(words,open("words.json","w"),indent=1)
print("mix+captions OK words",len(words),"cues",len(CUES),"MUSIK TIDAK ADA")
