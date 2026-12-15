"""Audio Video 388 thread-shortcut-tailor: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 99.95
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
    (squeak(),0.55,0.6),
    (ding(),1.10,0.45),
    (whoosh(),3.14,0.5),
    (squeak(),3.67,0.6),
    (ding(),4.22,0.45),
    (whoosh(),6.27,0.5),
    (squeak(),6.80,0.6),
    (ding(),7.35,0.45),
    (whoosh(),9.01,0.5),
    (squeak(),9.54,0.6),
    (ding(),10.09,0.45),
    (whoosh(),11.75,0.5),
    (squeak(),12.28,0.6),
    (ding(),12.83,0.45),
    (whoosh(),14.87,0.5),
    (squeak(),15.40,0.6),
    (ding(),15.95,0.45),
    (whoosh(),17.62,0.5),
    (squeak(),18.15,0.6),
    (ding(),18.70,0.45),
    (whoosh(),20.36,0.5),
    (squeak(),20.89,0.6),
    (ding(),21.44,0.45),
    (whoosh(),23.10,0.5),
    (squeak(),23.63,0.6),
    (ding(),24.18,0.45),
    (whoosh(),25.84,0.5),
    (squeak(),26.37,0.6),
    (ding(),26.92,0.45),
    (whoosh(),29.35,0.5),
    (squeak(),29.88,0.6),
    (ding(),30.43,0.45),
    (whoosh(),32.09,0.5),
    (squeak(),32.62,0.6),
    (ding(),33.17,0.45),
    (whoosh(),34.83,0.5),
    (squeak(),35.36,0.6),
    (ding(),35.91,0.45),
    (whoosh(),37.95,0.5),
    (squeak(),38.48,0.6),
    (ding(),39.03,0.45),
    (whoosh(),40.69,0.5),
    (squeak(),41.22,0.6),
    (ding(),41.77,0.45),
    (whoosh(),43.44,0.5),
    (squeak(),43.97,0.6),
    (ding(),44.52,0.45),
    (whoosh(),46.18,0.5),
    (squeak(),46.71,0.6),
    (ding(),47.26,0.45),
    (whoosh(),48.60,0.5),
    (squeak(),49.13,0.6),
    (ding(),49.68,0.45),
    (whoosh(),51.34,0.5),
    (squeak(),51.87,0.6),
    (ding(),52.42,0.45),
    (whoosh(),54.08,0.5),
    (squeak(),54.61,0.6),
    (ding(),55.16,0.45),
    (whoosh(),56.82,0.5),
    (squeak(),57.35,0.6),
    (ding(),57.90,0.45),
    (whoosh(),59.24,0.5),
    (squeak(),59.77,0.6),
    (ding(),60.32,0.45),
    (whoosh(),61.99,0.5),
    (squeak(),62.52,0.6),
    (ding(),63.07,0.45),
    (whoosh(),64.73,0.5),
    (squeak(),65.26,0.6),
    (ding(),65.81,0.45),
    (cheer(),66.26,0.5),
    (whoosh(),67.47,0.5),
    (squeak(),68.00,0.6),
    (ding(),68.55,0.45),
    (cheer(),69.00,0.5),
    (whoosh(),69.89,0.5),
    (squeak(),70.42,0.6),
    (ding(),70.97,0.45),
    (whoosh(),72.31,0.5),
    (squeak(),72.84,0.6),
    (ding(),73.39,0.45),
    (whoosh(),75.05,0.5),
    (squeak(),75.58,0.6),
    (ding(),76.13,0.45),
    (cheer(),76.58,0.5),
    (whoosh(),77.79,0.5),
    (squeak(),78.32,0.6),
    (ding(),78.87,0.45),
    (cheer(),79.32,0.5),
    (whoosh(),80.53,0.5),
    (squeak(),81.06,0.6),
    (ding(),81.61,0.45),
    (whoosh(),83.28,0.5),
    (squeak(),83.81,0.6),
    (ding(),84.36,0.45),
    (whoosh(),86.02,0.5),
    (squeak(),86.55,0.6),
    (ding(),87.10,0.45),
    (ding(1980),86.85,0.5),
    (whoosh(),88.44,0.5),
    (squeak(),88.97,0.6),
    (ding(),89.52,0.45),
    (ding(1980),89.27,0.5),
    (whoosh(),91.18,0.5),
    (squeak(),91.71,0.6),
    (ding(),92.26,0.45),
    (ding(1980),92.01,0.5),
    (whoosh(),93.92,0.5),
    (squeak(),94.45,0.6),
    (ding(),95.00,0.45),
    (whoosh(),97.04,0.5),
    (squeak(),97.57,0.6),
    (ding(),98.12,0.45),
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
