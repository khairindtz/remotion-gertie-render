"""Audio Video 407 spinning-street-ride: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 94.71
N = int(DUR * SR)
rng = np.random.default_rng(252)

def load_voice(path="voice.wav"):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1",
                          "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).copy()
    out = np.zeros(N, np.float32); out[:min(N, len(v))] = v[:N]; return out

def env(n, a=0.005, d=0.25):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)

def tone(f0, f1, dur, gain=0.5, kind="sine", decay=0.18):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f0 + (f1 - f0) * (t / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    w = np.sin(ph) if kind == "sine" else np.sign(np.sin(ph)) * 0.6
    return (w * env(n, 0.004, decay) * gain).astype(np.float32)

def noise(dur, gain=0.4, lp=0.25, decay=0.2, sweep=0.0):
    n = int(dur * SR); x = rng.standard_normal(n).astype(np.float32)
    y = np.zeros(n, np.float32); a = lp
    for i in range(n):
        aa = max(0.02, min(0.95, a + sweep * i / n))
        y[i] = y[i-1] + aa * (x[i] - y[i-1]) if i else x[i] * aa
    return y * env(n, 0.01, decay) * gain * 2.2

def mix_sigs(*sigs):
    n = max(len(s) for s in sigs); out = np.zeros(n, np.float32)
    for s in sigs: out[:len(s)] += s
    return out

def meow(f0=720):  # spin whir gasing: sweep turun + harmonik kayu
    n=int(0.42*SR); t=np.arange(n)/SR
    f=f0*(1.25-0.55*t/0.42)*(1+0.02*np.sin(2*np.pi*22*t))
    ph=2*np.pi*np.cumsum(f)/SR
    w=np.sin(ph)+0.28*np.sin(2*ph)+0.10*np.sin(3*ph)
    return (w*env(n,0.02,0.26)*0.26).astype(np.float32)
def pop(): return tone(620, 180, 0.14, 0.55, decay=0.05)
def ding(f=1560): return mix_sigs(tone(f, f, 0.5, 0.34, decay=0.22), tone(f*2.02, f*2.02, 0.35, 0.14, decay=0.14))
def whoosh(): return noise(0.55, 0.5, lp=0.06, decay=0.3, sweep=0.5)
def squeak(): return tone(900, 1600, 0.16, 0.3, decay=0.08)
def knock(): return mix_sigs(tone(180, 90, 0.16, 0.7, decay=0.06), noise(0.08, 0.3, lp=0.4, decay=0.04))
def thud(): return mix_sigs(tone(110, 55, 0.3, 0.8, decay=0.14), noise(0.18, 0.35, lp=0.15, decay=0.1))
def ignite(): return mix_sigs(noise(0.5, 0.55, lp=0.1, decay=0.35, sweep=0.4), tone(140, 320, 0.4, 0.25, decay=0.25))
def engine(dur=1.1):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 55 + 75 * np.minimum(1, t / 0.35) + 8 * np.sin(t * 40)
    w = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.32 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * 0.18
    return (w * np.minimum(1, t / 0.06) * np.exp(-np.maximum(0, t - dur + 0.3) / 0.18)).astype(np.float32)
def buzz(): return tone(120, 120, 0.7, 0.16, kind="square", decay=0.5)
def spray(): return noise(0.9, 0.42, lp=0.5, decay=0.55)
def slip(): return mix_sigs(tone(700, 240, 0.32, 0.32, decay=0.2), thud())
def cheer(dur=1.2):
    x = noise(dur, 0.5, lp=0.35, decay=2.5)
    t = np.arange(len(x)) / SR
    swell = np.sin(np.pi * np.minimum(1, t / dur)) ** 1.5
    return x * swell * (0.8 + 0.3 * np.sin(t * 23))
def slam(): return mix_sigs(thud(), noise(0.22, 0.5, lp=0.3, decay=0.1), tone(320, 140, 0.2, 0.3, decay=0.09))
def jingle():
    sigs = []
    for i, f in enumerate([2093, 2637, 3136, 2637, 2093]):
        s = ding(f) * 0.55; pad = np.zeros(int(i * 0.07 * SR) + len(s), np.float32); pad[int(i*0.07*SR):] = s; sigs.append(pad)
    return mix_sigs(*sigs)
def clap(): return mix_sigs(noise(0.09, 0.8, lp=0.7, decay=0.035), tone(900, 500, 0.08, 0.4, decay=0.04))
def ring():
    sigs = []
    for i in range(3):
        s = mix_sigs(tone(1244, 1244, 0.32, 0.2, decay=0.3), tone(1866, 1866, 0.32, 0.12, decay=0.3))
        pad = np.zeros(int(i * 0.42 * SR) + len(s), np.float32); pad[int(i*0.42*SR):] = s; sigs.append(pad)
    return mix_sigs(*sigs)
def pageflip(): return noise(0.35, 0.4, lp=0.65, decay=0.16, sweep=-0.4)
def stamp(): return mix_sigs(thud(), tone(240, 120, 0.18, 0.5, decay=0.08))
def tinkle():
    sigs = []
    for i, f in enumerate([2637, 3136, 3520, 3136]):
        s = ding(f) * 0.4; pad = np.zeros(int(i * 0.09 * SR) + len(s), np.float32); pad[int(i*0.09*SR):] = s; sigs.append(pad)
    return mix_sigs(*sigs)
def keys_click():
    sigs = []
    for i in range(7):
        s = noise(0.045, 0.5, lp=0.8, decay=0.02)
        pad = np.zeros(int(i * 0.13 * SR) + len(s), np.float32); pad[int(i*0.13*SR):] = s; sigs.append(pad)
    return mix_sigs(*sigs)
def birds():
    sigs = []
    for i, f in enumerate([3200, 3800, 3400]):
        s = tone(f, f * 1.25, 0.14, 0.12, decay=0.08)
        pad = np.zeros(int(i * 0.22 * SR) + len(s), np.float32); pad[int(i*0.22*SR):] = s; sigs.append(pad)
    return mix_sigs(*sigs)

# (sfx, detik, gain) — mendarat di kata pemicu / frame aksi
CUES = [
    (pop(),0.05,0.95),
    (meow(640),0.45,0.55),
    (squeak(),1.05,0.34),
    (knock(),1.70,0.30),
    (whoosh(),2.63,0.5),
    (meow(710),3.06,0.55),
    (squeak(),3.66,0.34),
    (knock(),4.31,0.30),
    (whoosh(),5.96,0.5),
    (meow(780),6.39,0.55),
    (squeak(),6.99,0.34),
    (knock(),7.64,0.30),
    (whoosh(),8.38,0.5),
    (meow(850),8.81,0.55),
    (squeak(),9.41,0.34),
    (knock(),10.06,0.30),
    (whoosh(),11.35,0.5),
    (meow(920),11.78,0.55),
    (squeak(),12.38,0.34),
    (knock(),13.03,0.30),
    (whoosh(),13.95,0.5),
    (meow(640),14.38,0.55),
    (squeak(),14.98,0.34),
    (knock(),15.63,0.30),
    (whoosh(),16.56,0.5),
    (meow(710),16.99,0.55),
    (squeak(),17.59,0.34),
    (knock(),18.24,0.30),
    (whoosh(),19.16,0.5),
    (meow(780),19.59,0.55),
    (squeak(),20.19,0.34),
    (knock(),20.84,0.30),
    (whoosh(),22.13,0.5),
    (meow(850),22.56,0.55),
    (squeak(),23.16,0.34),
    (knock(),23.81,0.30),
    (whoosh(),24.74,0.5),
    (meow(920),25.17,0.55),
    (squeak(),25.77,0.34),
    (knock(),26.42,0.30),
    (whoosh(),27.35,0.5),
    (meow(640),27.78,0.55),
    (squeak(),28.38,0.34),
    (knock(),29.03,0.30),
    (whoosh(),29.95,0.5),
    (meow(710),30.38,0.55),
    (squeak(),30.98,0.34),
    (knock(),31.63,0.30),
    (whoosh(),32.56,0.5),
    (meow(780),32.99,0.55),
    (squeak(),33.59,0.34),
    (knock(),34.24,0.30),
    (whoosh(),35.16,0.5),
    (meow(850),35.59,0.55),
    (squeak(),36.19,0.34),
    (knock(),36.84,0.30),
    (whoosh(),37.77,0.5),
    (meow(920),38.20,0.55),
    (squeak(),38.80,0.34),
    (knock(),39.45,0.30),
    (whoosh(),40.38,0.5),
    (meow(640),40.81,0.55),
    (squeak(),41.41,0.34),
    (knock(),42.06,0.30),
    (whoosh(),42.98,0.5),
    (meow(710),43.41,0.55),
    (squeak(),44.01,0.34),
    (knock(),44.66,0.30),
    (whoosh(),45.59,0.5),
    (meow(780),46.02,0.55),
    (squeak(),46.62,0.34),
    (knock(),47.27,0.30),
    (whoosh(),48.20,0.5),
    (meow(850),48.63,0.55),
    (squeak(),49.23,0.34),
    (knock(),49.88,0.30),
    (whoosh(),50.62,0.5),
    (meow(920),51.05,0.55),
    (squeak(),51.65,0.34),
    (knock(),52.30,0.30),
    (whoosh(),53.22,0.5),
    (meow(640),53.65,0.55),
    (squeak(),54.25,0.34),
    (knock(),54.90,0.30),
    (whoosh(),55.83,0.5),
    (meow(710),56.26,0.55),
    (squeak(),56.86,0.34),
    (knock(),57.51,0.30),
    (whoosh(),58.43,0.5),
    (meow(780),58.86,0.55),
    (squeak(),59.46,0.34),
    (knock(),60.11,0.30),
    (whoosh(),61.04,0.5),
    (meow(850),61.47,0.55),
    (squeak(),62.07,0.34),
    (knock(),62.72,0.30),
    (cheer(),62.57,0.45),
    (whoosh(),63.65,0.5),
    (meow(920),64.08,0.55),
    (squeak(),64.68,0.34),
    (knock(),65.33,0.30),
    (cheer(),65.18,0.45),
    (whoosh(),66.25,0.5),
    (meow(640),66.68,0.55),
    (squeak(),67.28,0.34),
    (knock(),67.93,0.30),
    (whoosh(),68.86,0.5),
    (meow(710),69.29,0.55),
    (squeak(),69.89,0.34),
    (knock(),70.54,0.30),
    (whoosh(),71.47,0.5),
    (meow(780),71.90,0.55),
    (squeak(),72.50,0.34),
    (knock(),73.15,0.30),
    (cheer(),73.00,0.45),
    (whoosh(),74.07,0.5),
    (meow(850),74.50,0.55),
    (squeak(),75.10,0.34),
    (knock(),75.75,0.30),
    (cheer(),75.60,0.45),
    (whoosh(),76.68,0.5),
    (meow(920),77.11,0.55),
    (squeak(),77.71,0.34),
    (knock(),78.36,0.30),
    (slip(),77.91,0.4),
    (whoosh(),79.28,0.5),
    (meow(640),79.71,0.55),
    (squeak(),80.31,0.34),
    (knock(),80.96,0.30),
    (slip(),80.51,0.4),
    (whoosh(),81.89,0.5),
    (meow(710),82.32,0.55),
    (squeak(),82.92,0.34),
    (knock(),83.57,0.30),
    (slip(),83.12,0.4),
    (whoosh(),84.50,0.5),
    (meow(780),84.93,0.55),
    (squeak(),85.53,0.34),
    (knock(),86.18,0.30),
    (ding(1760),86.03,0.4),
    (whoosh(),86.92,0.5),
    (meow(850),87.35,0.55),
    (squeak(),87.95,0.34),
    (knock(),88.60,0.30),
    (ding(1760),88.45,0.4),
    (whoosh(),89.34,0.5),
    (meow(920),89.77,0.55),
    (squeak(),90.37,0.34),
    (knock(),91.02,0.30),
    (ding(1760),90.87,0.4),
    (whoosh(),91.94,0.5),
    (meow(640),92.37,0.55),
    (squeak(),92.97,0.34),
    (knock(),93.62,0.30),
]
def main():
    sfx = np.zeros(N, np.float32)
    for sig, t0, gain in CUES:
        i = int(t0 * SR); j = min(N, i + len(sig))
        if i < N and j > i:
            sfx[i:j] += sig[:j - i] * gain
    mix = load_voice() + sfx * 0.42
    mix = np.tanh(mix * 0.95) / np.tanh(0.95)
    fade = int(0.04 * SR); mix[-fade:] *= np.linspace(1, 0, fade)
    pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
    with wave.open("mix_raw.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(f"mix_raw.wav {len(pcm)/SR:.2f}s, {len(CUES)} SFX hit — musik: TIDAK ADA, voice+SFX saja")

if __name__ == "__main__":
    main()
