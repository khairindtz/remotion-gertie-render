#!/usr/bin/env python3
import subprocess, json, os, sys, wave, time
import numpy as np
sys.path.insert(0, "tools")
from voice_multi import CAST, SR
def sh(cmd, inp=None):
    r = subprocess.run(cmd, input=inp, capture_output=True)
    if r.returncode: raise RuntimeError(r.stderr.decode('utf-8','replace')[:300])
    return r
def dur_of(p): return float(sh(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]).stdout)
S = json.load(open("script.json")); DUR = float(S["dur"]); N = int(DUR*SR)
os.makedirs("work", exist_ok=True)
buf = np.zeros(N, np.float32); words = []
for i, ln in enumerate(S["lines"]):
    who,a,b,text = ln["who"],float(ln["a"]),float(ln["b"]),ln["text"]
    model,length,pitch,vol = CAST[who]
    fit = f"work/ln{i}_f.wav"
    for attempt in range(80):
        try:
            if os.path.exists(fit) and os.path.getsize(fit) > 10000 and dur_of(fit) > 0.5:
                break
            raw=f"work/ln{i}.wav"; trim=f"work/ln{i}_t.wav"
            sh(["piper","-m",model,"-f",raw,"--length-scale",str(length),"--sentence-silence","0.05"], inp=text.encode())
            sh(["ffmpeg","-v","error","-y","-i",raw,"-af","silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse","-ar",str(SR),"-ac","1",trim])
            d=dur_of(trim); target=b-a; tempo=max(0.8,min(1.35,d/target))
            af=f"atempo={tempo:.4f}"
            if abs(pitch-1.0)>0.01: af=f"asetrate={SR}*{pitch:.4f},aresample={SR},atempo={tempo/pitch:.4f}"
            sh(["ffmpeg","-v","error","-y","-i",trim,"-af",f"{af},volume={vol}","-ar",str(SR),"-ac","1",fit])
            break
        except Exception as e:
            print(f"baris {i} retry {attempt}: {str(e)[:100]}", flush=True); time.sleep(20)
    else: raise SystemExit(f"baris {i} gagal terus")
    pcm = sh(["ffmpeg","-v","error","-i",fit,"-ac","1","-ar",str(SR),"-f","f32le","-"]).stdout
    v = np.frombuffer(pcm, np.float32); s0=int(a*SR); e0=min(N,s0+len(v)); buf[s0:e0]+=v[:e0-s0]
    real_end=a+len(v)/SR; disp=text.split(); wts=[max(2,len(w.strip('.,!?:"'))) for w in disp]; tot=sum(wts); t=a
    for w,wt in zip(disp,wts):
        span=(real_end-a)*wt/tot; words.append({"w":w,"start":round(t,3),"end":round(t+span,3),"who":who}); t+=span
    print(f"baris {i} {who}: {a:.2f}-{real_end:.2f}s", flush=True)
for attempt in range(80):
    try:
        pcm16=(np.clip(buf,-1,1)*32767).astype(np.int16)
        with wave.open("voice.wav","wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm16.tobytes())
        json.dump(words, open("work/words.json","w"), indent=1); break
    except Exception as e:
        print("tulis akhir retry",attempt,str(e)[:100],flush=True); time.sleep(20)
print("voice.wav words",len(words))
