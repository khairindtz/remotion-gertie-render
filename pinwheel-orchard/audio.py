"""Audio Video 402 pinwheel-orchard: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 97.42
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

def pop(): return tone(620, 180, 0.14, 0.55, decay=0.05)
def ding(f=1560): return mix_sigs(tone(f, f, 0.5, 0.34, decay=0.22), tone(f*2.02, f*2.02, 0.35, 0.14, decay=0.14))
def piano(f=523.25):  # SFX aksi diegetik: satu nada tuts tangga, decay pendek, BUKAN musik latar
    return mix_sigs(tone(f,f,0.55,0.42,decay=0.20), tone(f*2,f*2,0.38,0.16,decay=0.13), tone(f*3.01,f*3.01,0.22,0.06,decay=0.08), noise(0.05,0.18,lp=0.6,decay=0.03))
def vln(f=440.0):  # SFX diegetik: satu bunyi setem senar pendek (pluck+gesek), BUKAN musik latar
    return mix_sigs(tone(f*0.94,f,0.42,0.40,decay=0.16), tone(f*2,f*2.01,0.30,0.14,decay=0.11), tone(f*3.02,f*3.02,0.18,0.05,decay=0.07), noise(0.16,0.10,lp=0.45,decay=0.09))
def creak():  # bangunan miring: kayu/batu berderit rendah
    return mix_sigs(tone(92,64,0.55,0.34,decay=0.30), noise(0.45,0.20,lp=0.10,decay=0.28,sweep=0.25))
def blow(): return noise(0.7,0.5,lp=0.06,decay=0.45,sweep=0.3)
def flutter():
    sigs=[]
    for i in range(9):
        s=noise(0.05,0.30,lp=0.5,decay=0.03);pad=np.zeros(int(i*0.07*SR)+len(s),np.float32);pad[int(i*0.07*SR):]=s;sigs.append(pad)
    return mix_sigs(*sigs)
def plop(): return mix_sigs(tone(340,90,0.22,0.6,decay=0.09),noise(0.08,0.3,lp=0.2,decay=0.05))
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
    (pop(),0.02,0.55),
    (blow(),0.45,0.7),
    (flutter(),0.85,0.6),
    (creak(),1.25,0.6),
    (plop(),1.75,0.75),
    (whoosh(),2.68,0.55),
    (blow(),3.11,0.7),
    (flutter(),3.51,0.6),
    (creak(),3.91,0.6),
    (plop(),4.41,0.75),
    (whoosh(),5.72,0.55),
    (blow(),6.15,0.7),
    (flutter(),6.55,0.6),
    (creak(),6.95,0.6),
    (plop(),7.45,0.75),
    (whoosh(),8.38,0.55),
    (blow(),8.81,0.7),
    (flutter(),9.21,0.6),
    (creak(),9.61,0.6),
    (plop(),10.11,0.75),
    (whoosh(),11.41,0.55),
    (blow(),11.84,0.7),
    (flutter(),12.24,0.6),
    (creak(),12.64,0.6),
    (plop(),13.14,0.75),
    (whoosh(),14.44,0.55),
    (blow(),14.87,0.7),
    (flutter(),15.27,0.6),
    (creak(),15.67,0.6),
    (plop(),16.17,0.75),
    (whoosh(),17.11,0.55),
    (blow(),17.54,0.7),
    (flutter(),17.94,0.6),
    (creak(),18.34,0.6),
    (plop(),18.84,0.75),
    (whoosh(),19.77,0.55),
    (blow(),20.20,0.7),
    (flutter(),20.60,0.6),
    (creak(),21.00,0.6),
    (plop(),21.50,0.75),
    (whoosh(),22.43,0.55),
    (blow(),22.86,0.7),
    (flutter(),23.26,0.6),
    (creak(),23.66,0.6),
    (plop(),24.16,0.75),
    (whoosh(),25.09,0.55),
    (blow(),25.52,0.7),
    (flutter(),25.92,0.6),
    (creak(),26.32,0.6),
    (plop(),26.82,0.75),
    (whoosh(),27.76,0.55),
    (blow(),28.19,0.7),
    (flutter(),28.59,0.6),
    (creak(),28.99,0.6),
    (plop(),29.49,0.75),
    (whoosh(),30.42,0.55),
    (blow(),30.85,0.7),
    (flutter(),31.25,0.6),
    (creak(),31.65,0.6),
    (plop(),32.15,0.75),
    (whoosh(),33.45,0.55),
    (blow(),33.88,0.7),
    (flutter(),34.28,0.6),
    (creak(),34.68,0.6),
    (plop(),35.18,0.75),
    (whoosh(),36.12,0.55),
    (blow(),36.55,0.7),
    (flutter(),36.95,0.6),
    (creak(),37.35,0.6),
    (plop(),37.85,0.75),
    (whoosh(),38.78,0.55),
    (blow(),39.21,0.7),
    (flutter(),39.61,0.6),
    (creak(),40.01,0.6),
    (plop(),40.51,0.75),
    (whoosh(),41.44,0.55),
    (blow(),41.87,0.7),
    (flutter(),42.27,0.6),
    (creak(),42.67,0.6),
    (plop(),43.17,0.75),
    (whoosh(),44.10,0.55),
    (blow(),44.53,0.7),
    (flutter(),44.93,0.6),
    (creak(),45.33,0.6),
    (plop(),45.83,0.75),
    (whoosh(),46.67,0.55),
    (blow(),47.10,0.7),
    (flutter(),47.50,0.6),
    (creak(),47.90,0.6),
    (plop(),48.40,0.75),
    (whoosh(),49.34,0.55),
    (blow(),49.77,0.7),
    (flutter(),50.17,0.6),
    (creak(),50.57,0.6),
    (plop(),51.07,0.75),
    (whoosh(),52.00,0.55),
    (blow(),52.43,0.7),
    (flutter(),52.83,0.6),
    (creak(),53.23,0.6),
    (plop(),53.73,0.75),
    (whoosh(),54.66,0.55),
    (blow(),55.09,0.7),
    (flutter(),55.49,0.6),
    (creak(),55.89,0.6),
    (plop(),56.39,0.75),
    (whoosh(),57.32,0.55),
    (blow(),57.75,0.7),
    (flutter(),58.15,0.6),
    (creak(),58.55,0.6),
    (plop(),59.05,0.75),
    (cheer(),59.20,0.45),
    (whoosh(),59.99,0.55),
    (blow(),60.42,0.7),
    (flutter(),60.82,0.6),
    (creak(),61.22,0.6),
    (plop(),61.72,0.75),
    (whoosh(),62.65,0.55),
    (blow(),63.08,0.7),
    (flutter(),63.48,0.6),
    (creak(),63.88,0.6),
    (plop(),64.38,0.75),
    (cheer(),64.53,0.45),
    (whoosh(),65.31,0.55),
    (blow(),65.74,0.7),
    (flutter(),66.14,0.6),
    (creak(),66.54,0.6),
    (plop(),67.04,0.75),
    (whoosh(),67.97,0.55),
    (blow(),68.40,0.7),
    (flutter(),68.80,0.6),
    (creak(),69.20,0.6),
    (plop(),69.70,0.75),
    (cheer(),69.85,0.45),
    (whoosh(),70.64,0.55),
    (blow(),71.07,0.7),
    (flutter(),71.47,0.6),
    (creak(),71.87,0.6),
    (plop(),72.37,0.75),
    (whoosh(),73.30,0.55),
    (blow(),73.73,0.7),
    (flutter(),74.13,0.6),
    (creak(),74.53,0.6),
    (plop(),75.03,0.75),
    (whoosh(),75.96,0.55),
    (blow(),76.39,0.7),
    (flutter(),76.79,0.6),
    (creak(),77.19,0.6),
    (plop(),77.69,0.75),
    (cheer(),77.84,0.45),
    (whoosh(),78.62,0.55),
    (blow(),79.05,0.7),
    (flutter(),79.45,0.6),
    (creak(),79.85,0.6),
    (plop(),80.35,0.75),
    (whoosh(),81.29,0.55),
    (blow(),81.72,0.7),
    (flutter(),82.12,0.6),
    (creak(),82.52,0.6),
    (plop(),83.02,0.75),
    (whoosh(),83.95,0.55),
    (blow(),84.38,0.7),
    (flutter(),84.78,0.6),
    (creak(),85.18,0.6),
    (plop(),85.68,0.75),
    (whoosh(),86.61,0.55),
    (blow(),87.04,0.7),
    (flutter(),87.44,0.6),
    (creak(),87.84,0.6),
    (plop(),88.34,0.75),
    (whoosh(),89.27,0.55),
    (blow(),89.70,0.7),
    (flutter(),90.10,0.6),
    (creak(),90.50,0.6),
    (plop(),91.00,0.75),
    (cheer(),91.15,0.45),
    (whoosh(),91.94,0.55),
    (blow(),92.37,0.7),
    (flutter(),92.77,0.6),
    (creak(),93.17,0.6),
    (plop(),93.67,0.75),
    (whoosh(),94.60,0.55),
    (blow(),95.03,0.7),
    (flutter(),95.43,0.6),
    (creak(),95.83,0.6),
    (plop(),96.33,0.75),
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
