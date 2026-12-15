"""Audio Video 364 see-through-glasses-service: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 96.9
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
    (tinkle(),0.45,0.45),
    (keys_click(),1.05,0.32),
    (ding(2093),2.05,0.34),
    (pop(),0.45,0.42),
    (whoosh(),2.64,0.5),
    (tinkle(),3.07,0.45),
    (keys_click(),3.67,0.32),
    (ding(2093),4.67,0.34),
    (pop(),3.07,0.42),
    (whoosh(),5.26,0.5),
    (tinkle(),5.69,0.45),
    (keys_click(),6.29,0.32),
    (ding(2093),7.29,0.34),
    (pop(),5.69,0.42),
    (whoosh(),7.88,0.5),
    (tinkle(),8.31,0.45),
    (keys_click(),8.91,0.32),
    (ding(2093),9.91,0.34),
    (whoosh(),10.50,0.5),
    (tinkle(),10.93,0.45),
    (keys_click(),11.53,0.32),
    (ding(2093),12.53,0.34),
    (pop(),10.93,0.42),
    (whoosh(),13.12,0.5),
    (tinkle(),13.55,0.45),
    (keys_click(),14.15,0.32),
    (ding(2093),15.15,0.34),
    (spray(),13.90,0.42),
    (whoosh(),15.74,0.5),
    (tinkle(),16.17,0.45),
    (keys_click(),16.77,0.32),
    (ding(2093),17.77,0.34),
    (pop(),16.17,0.42),
    (whoosh(),18.36,0.5),
    (tinkle(),18.79,0.45),
    (keys_click(),19.39,0.32),
    (ding(2093),20.39,0.34),
    (pop(),18.79,0.42),
    (whoosh(),21.32,0.5),
    (tinkle(),21.75,0.45),
    (keys_click(),22.35,0.32),
    (ding(2093),23.35,0.34),
    (whoosh(),23.94,0.5),
    (tinkle(),24.37,0.45),
    (keys_click(),24.97,0.32),
    (ding(2093),25.97,0.34),
    (pop(),24.37,0.42),
    (whoosh(),26.56,0.5),
    (tinkle(),26.99,0.45),
    (keys_click(),27.59,0.32),
    (ding(2093),28.59,0.34),
    (whoosh(),29.18,0.5),
    (tinkle(),29.61,0.45),
    (keys_click(),30.21,0.32),
    (ding(2093),31.21,0.34),
    (whoosh(),31.80,0.5),
    (tinkle(),32.23,0.45),
    (keys_click(),32.83,0.32),
    (ding(2093),33.83,0.34),
    (whoosh(),34.77,0.5),
    (tinkle(),35.20,0.45),
    (keys_click(),35.80,0.32),
    (ding(2093),36.80,0.34),
    (whoosh(),37.39,0.5),
    (tinkle(),37.82,0.45),
    (keys_click(),38.42,0.32),
    (ding(2093),39.42,0.34),
    (pop(),37.82,0.42),
    (whoosh(),40.01,0.5),
    (tinkle(),40.44,0.45),
    (keys_click(),41.04,0.32),
    (ding(2093),42.04,0.34),
    (pop(),40.44,0.42),
    (whoosh(),42.97,0.5),
    (tinkle(),43.40,0.45),
    (keys_click(),44.00,0.32),
    (ding(2093),45.00,0.34),
    (whoosh(),45.59,0.5),
    (tinkle(),46.02,0.45),
    (keys_click(),46.62,0.32),
    (ding(2093),47.62,0.34),
    (whoosh(),48.55,0.5),
    (tinkle(),48.98,0.45),
    (keys_click(),49.58,0.32),
    (ding(2093),50.58,0.34),
    (spray(),49.33,0.42),
    (whoosh(),51.51,0.5),
    (tinkle(),51.94,0.45),
    (keys_click(),52.54,0.32),
    (ding(2093),53.54,0.34),
    (spray(),52.29,0.42),
    (pop(),51.94,0.42),
    (whoosh(),54.13,0.5),
    (tinkle(),54.56,0.45),
    (keys_click(),55.16,0.32),
    (ding(2093),56.16,0.34),
    (whoosh(),56.75,0.5),
    (tinkle(),57.18,0.45),
    (keys_click(),57.78,0.32),
    (ding(2093),58.78,0.34),
    (spray(),57.53,0.42),
    (pop(),57.18,0.42),
    (whoosh(),59.37,0.5),
    (tinkle(),59.80,0.45),
    (keys_click(),60.40,0.32),
    (ding(2093),61.40,0.34),
    (pop(),59.80,0.42),
    (whoosh(),61.99,0.5),
    (tinkle(),62.42,0.45),
    (keys_click(),63.02,0.32),
    (ding(2093),64.02,0.34),
    (cheer(),63.52,0.38),
    (whoosh(),64.96,0.5),
    (tinkle(),65.39,0.45),
    (keys_click(),65.99,0.32),
    (ding(2093),66.99,0.34),
    (whoosh(),67.58,0.5),
    (tinkle(),68.01,0.45),
    (keys_click(),68.61,0.32),
    (ding(2093),69.61,0.34),
    (whoosh(),70.20,0.5),
    (tinkle(),70.63,0.45),
    (keys_click(),71.23,0.32),
    (ding(2093),72.23,0.34),
    (cheer(),71.73,0.38),
    (whoosh(),72.82,0.5),
    (tinkle(),73.25,0.45),
    (keys_click(),73.85,0.32),
    (ding(2093),74.85,0.34),
    (cheer(),74.35,0.38),
    (pop(),73.25,0.42),
    (whoosh(),75.44,0.5),
    (tinkle(),75.87,0.45),
    (keys_click(),76.47,0.32),
    (ding(2093),77.47,0.34),
    (cheer(),76.97,0.38),
    (pop(),75.87,0.42),
    (whoosh(),78.06,0.5),
    (tinkle(),78.49,0.45),
    (keys_click(),79.09,0.32),
    (ding(2093),80.09,0.34),
    (whoosh(),80.68,0.5),
    (tinkle(),81.11,0.45),
    (keys_click(),81.71,0.32),
    (ding(2093),82.71,0.34),
    (whoosh(),83.64,0.5),
    (tinkle(),84.07,0.45),
    (keys_click(),84.67,0.32),
    (ding(2093),85.67,0.34),
    (pop(),84.07,0.42),
    (whoosh(),86.26,0.5),
    (tinkle(),86.69,0.45),
    (keys_click(),87.29,0.32),
    (ding(2093),88.29,0.34),
    (ding(1760),87.79,0.4),
    (whoosh(),88.88,0.5),
    (tinkle(),89.31,0.45),
    (keys_click(),89.91,0.32),
    (ding(2093),90.91,0.34),
    (ding(1760),90.41,0.4),
    (whoosh(),91.50,0.5),
    (tinkle(),91.93,0.45),
    (keys_click(),92.53,0.32),
    (ding(2093),93.53,0.34),
    (ding(1760),93.03,0.4),
    (pop(),91.93,0.42),
    (whoosh(),94.12,0.5),
    (tinkle(),94.55,0.45),
    (keys_click(),95.15,0.32),
    (ding(2093),96.15,0.34),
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
