"""Audio Video 352 boomerang-lost-found: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 95.81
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
def splash(): return mix_sigs(noise(0.45, 0.6, lp=0.45, decay=0.28, sweep=-0.3), tone(520, 140, 0.3, 0.35, decay=0.12))
def boom(): return mix_sigs(noise(0.85, 0.55, lp=0.05, decay=0.5, sweep=0.75), tone(300, 900, 0.7, 0.16, decay=0.4))
def catch(): return mix_sigs(knock(), ding(1244))
def rain(): return noise(1.6, 0.30, lp=0.55, decay=1.2)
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
    (boom(),0.35,0.65),
    (catch(),1.95,0.55),
    (whoosh(),2.99,0.5),
    (boom(),3.32,0.65),
    (catch(),4.92,0.55),
    (whoosh(),5.96,0.5),
    (boom(),6.29,0.65),
    (catch(),7.89,0.55),
    (whoosh(),8.56,0.5),
    (boom(),8.89,0.65),
    (catch(),10.49,0.55),
    (whoosh(),11.53,0.5),
    (boom(),11.86,0.65),
    (catch(),13.46,0.55),
    (whoosh(),14.14,0.5),
    (boom(),14.47,0.65),
    (catch(),16.07,0.55),
    (whoosh(),16.74,0.5),
    (boom(),17.07,0.65),
    (catch(),18.67,0.55),
    (ding(1560),17.17,0.4),
    (whoosh(),19.35,0.5),
    (boom(),19.68,0.65),
    (catch(),21.28,0.55),
    (boom(),20.48,0.45),
    (cheer(),21.08,0.4),
    (whoosh(),22.32,0.5),
    (boom(),22.65,0.65),
    (catch(),24.25,0.55),
    (whoosh(),24.93,0.5),
    (boom(),25.26,0.65),
    (catch(),26.86,0.55),
    (whoosh(),27.53,0.5),
    (boom(),27.86,0.65),
    (catch(),29.46,0.55),
    (whoosh(),30.14,0.5),
    (boom(),30.47,0.65),
    (catch(),32.07,0.55),
    (whoosh(),33.11,0.5),
    (boom(),33.44,0.65),
    (catch(),35.04,0.55),
    (whoosh(),35.71,0.5),
    (boom(),36.04,0.65),
    (catch(),37.64,0.55),
    (whoosh(),38.32,0.5),
    (boom(),38.65,0.65),
    (catch(),40.25,0.55),
    (ding(1560),38.75,0.4),
    (whoosh(),40.93,0.5),
    (boom(),41.26,0.65),
    (catch(),42.86,0.55),
    (ding(1560),41.36,0.4),
    (whoosh(),43.53,0.5),
    (boom(),43.86,0.65),
    (catch(),45.46,0.55),
    (whoosh(),45.95,0.5),
    (boom(),46.28,0.65),
    (catch(),47.88,0.55),
    (ding(1560),46.38,0.4),
    (whoosh(),48.56,0.5),
    (boom(),48.89,0.65),
    (catch(),50.49,0.55),
    (whoosh(),50.98,0.5),
    (boom(),51.31,0.65),
    (catch(),52.91,0.55),
    (whoosh(),53.58,0.5),
    (boom(),53.91,0.65),
    (catch(),55.51,0.55),
    (whoosh(),56.19,0.5),
    (boom(),56.52,0.65),
    (catch(),58.12,0.55),
    (whoosh(),58.80,0.5),
    (boom(),59.13,0.65),
    (catch(),60.73,0.55),
    (boom(),59.93,0.45),
    (cheer(),60.53,0.4),
    (whoosh(),61.40,0.5),
    (boom(),61.73,0.65),
    (catch(),63.33,0.55),
    (boom(),62.53,0.45),
    (cheer(),63.13,0.4),
    (whoosh(),64.01,0.5),
    (boom(),64.34,0.65),
    (catch(),65.94,0.55),
    (boom(),65.14,0.45),
    (cheer(),65.74,0.4),
    (whoosh(),66.61,0.5),
    (boom(),66.94,0.65),
    (catch(),68.54,0.55),
    (ding(1560),67.04,0.4),
    (whoosh(),69.22,0.5),
    (boom(),69.55,0.65),
    (catch(),71.15,0.55),
    (whoosh(),71.83,0.5),
    (boom(),72.16,0.65),
    (catch(),73.76,0.55),
    (boom(),72.96,0.45),
    (cheer(),73.56,0.4),
    (whoosh(),74.43,0.5),
    (boom(),74.76,0.65),
    (catch(),76.36,0.55),
    (boom(),75.56,0.45),
    (cheer(),76.16,0.4),
    (ding(1560),74.86,0.4),
    (whoosh(),77.04,0.5),
    (boom(),77.37,0.65),
    (catch(),78.97,0.55),
    (ding(1560),77.47,0.4),
    (whoosh(),79.65,0.5),
    (boom(),79.98,0.65),
    (catch(),81.58,0.55),
    (whoosh(),82.25,0.5),
    (boom(),82.58,0.65),
    (catch(),84.18,0.55),
    (whoosh(),84.86,0.5),
    (boom(),85.19,0.65),
    (catch(),86.79,0.55),
    (cheer(),86.49,0.45),
    (whoosh(),87.46,0.5),
    (boom(),87.79,0.65),
    (catch(),89.39,0.55),
    (cheer(),89.09,0.45),
    (whoosh(),90.07,0.5),
    (boom(),90.40,0.65),
    (catch(),92.00,0.55),
    (cheer(),91.70,0.45),
    (whoosh(),93.04,0.5),
    (boom(),93.37,0.65),
    (catch(),94.97,0.55),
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
    subprocess.run(["ffmpeg","-v","error","-y","-f","s16le","-ar",str(SR),"-ac","1","-i","-","-c:a","flac","mix_raw.flac"],input=pcm.tobytes(),check=True)
    print(f"mix_raw.flac {len(pcm)/SR:.2f}s, {len(CUES)} SFX hit - musik: TIDAK ADA, voice+SFX saja")

if __name__ == "__main__":
    main()
