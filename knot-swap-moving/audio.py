"""Audio Video 373 knot-swap-moving: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 97.07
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
def swap(): return mix_sigs(noise(0.7, 0.5, lp=0.08, decay=0.42, sweep=0.65), tone(240, 720, 0.55, 0.15, decay=0.32))
def land(): return mix_sigs(thud(), ding(988))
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
    (swap(),0.40,0.6),
    (land(),1.95,0.55),
    (whoosh(),2.99,0.5),
    (swap(),3.37,0.6),
    (land(),4.92,0.55),
    (whoosh(),5.96,0.5),
    (swap(),6.34,0.6),
    (land(),7.89,0.55),
    (whoosh(),8.56,0.5),
    (swap(),8.94,0.6),
    (land(),10.49,0.55),
    (whoosh(),11.53,0.5),
    (swap(),11.91,0.6),
    (land(),13.46,0.55),
    (whoosh(),14.86,0.5),
    (swap(),15.24,0.6),
    (land(),16.79,0.55),
    (whoosh(),18.19,0.5),
    (swap(),18.57,0.6),
    (land(),20.12,0.55),
    (whoosh(),20.80,0.5),
    (swap(),21.18,0.6),
    (land(),22.73,0.55),
    (swap(),21.93,0.42),
    (cheer(),22.53,0.4),
    (whoosh(),23.41,0.5),
    (swap(),23.79,0.6),
    (land(),25.34,0.55),
    (ding(1560),23.84,0.4),
    (whoosh(),26.01,0.5),
    (swap(),26.39,0.6),
    (land(),27.94,0.55),
    (whoosh(),28.62,0.5),
    (swap(),29.00,0.6),
    (land(),30.55,0.55),
    (whoosh(),31.22,0.5),
    (swap(),31.60,0.6),
    (land(),33.15,0.55),
    (whoosh(),34.19,0.5),
    (swap(),34.57,0.6),
    (land(),36.12,0.55),
    (whoosh(),36.80,0.5),
    (swap(),37.18,0.6),
    (land(),38.73,0.55),
    (whoosh(),39.41,0.5),
    (swap(),39.79,0.6),
    (land(),41.34,0.55),
    (whoosh(),42.01,0.5),
    (swap(),42.39,0.6),
    (land(),43.94,0.55),
    (whoosh(),44.62,0.5),
    (swap(),45.00,0.6),
    (land(),46.55,0.55),
    (whoosh(),47.04,0.5),
    (swap(),47.42,0.6),
    (land(),48.97,0.55),
    (ding(1560),47.47,0.4),
    (whoosh(),49.64,0.5),
    (swap(),50.02,0.6),
    (land(),51.57,0.55),
    (whoosh(),52.25,0.5),
    (swap(),52.63,0.6),
    (land(),54.18,0.55),
    (whoosh(),54.86,0.5),
    (swap(),55.24,0.6),
    (land(),56.79,0.55),
    (whoosh(),57.46,0.5),
    (swap(),57.84,0.6),
    (land(),59.39,0.55),
    (whoosh(),59.88,0.5),
    (swap(),60.26,0.6),
    (land(),61.81,0.55),
    (swap(),61.01,0.42),
    (cheer(),61.61,0.4),
    (whoosh(),62.49,0.5),
    (swap(),62.87,0.6),
    (land(),64.42,0.55),
    (swap(),63.62,0.42),
    (cheer(),64.22,0.4),
    (whoosh(),65.10,0.5),
    (swap(),65.48,0.6),
    (land(),67.03,0.55),
    (swap(),66.23,0.42),
    (cheer(),66.83,0.4),
    (whoosh(),67.70,0.5),
    (swap(),68.08,0.6),
    (land(),69.63,0.55),
    (ding(1560),68.13,0.4),
    (whoosh(),70.31,0.5),
    (swap(),70.69,0.6),
    (land(),72.24,0.55),
    (ding(1560),70.74,0.4),
    (whoosh(),73.28,0.5),
    (swap(),73.66,0.6),
    (land(),75.21,0.55),
    (swap(),74.41,0.42),
    (cheer(),75.01,0.4),
    (whoosh(),75.88,0.5),
    (swap(),76.26,0.6),
    (land(),77.81,0.55),
    (swap(),77.01,0.42),
    (cheer(),77.61,0.4),
    (whoosh(),78.30,0.5),
    (swap(),78.68,0.6),
    (land(),80.23,0.55),
    (whoosh(),80.91,0.5),
    (swap(),81.29,0.6),
    (land(),82.84,0.55),
    (whoosh(),83.52,0.5),
    (swap(),83.90,0.6),
    (land(),85.45,0.55),
    (whoosh(),86.12,0.5),
    (swap(),86.50,0.6),
    (land(),88.05,0.55),
    (cheer(),87.75,0.45),
    (whoosh(),88.73,0.5),
    (swap(),89.11,0.6),
    (land(),90.66,0.55),
    (cheer(),90.36,0.45),
    (whoosh(),91.33,0.5),
    (swap(),91.71,0.6),
    (land(),93.26,0.55),
    (cheer(),92.96,0.45),
    (whoosh(),94.30,0.5),
    (swap(),94.68,0.6),
    (land(),96.23,0.55),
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
