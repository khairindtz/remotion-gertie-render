"""Audio Video 396 flying-bicycle-taxi: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 101.6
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
    (ding(2093),0.05,0.95),
    (ding(2637),0.38,0.6),
    (tinkle(),0.85,0.5),
    (whoosh(),2.99,0.45),
    (ding(2637),3.35,0.6),
    (tinkle(),3.82,0.5),
    (whoosh(),5.96,0.45),
    (ding(2637),6.32,0.6),
    (tinkle(),6.79,0.5),
    (whoosh(),8.93,0.45),
    (ding(2637),9.29,0.6),
    (tinkle(),9.76,0.5),
    (whoosh(),11.89,0.45),
    (ding(2637),12.25,0.6),
    (tinkle(),12.72,0.5),
    (whoosh(),15.23,0.45),
    (ding(2637),15.59,0.6),
    (tinkle(),16.06,0.5),
    (whoosh(),18.19,0.45),
    (ding(2637),18.55,0.6),
    (tinkle(),19.02,0.5),
    (whoosh(),21.16,0.45),
    (ding(2637),21.52,0.6),
    (tinkle(),21.99,0.5),
    (whoosh(),24.13,0.45),
    (ding(2637),24.49,0.6),
    (tinkle(),24.96,0.5),
    (whoosh(),27.10,0.45),
    (ding(2637),27.46,0.6),
    (tinkle(),27.93,0.5),
    (whoosh(),30.07,0.45),
    (ding(2637),30.43,0.6),
    (tinkle(),30.90,0.5),
    (whoosh(),32.49,0.45),
    (ding(2637),32.85,0.6),
    (tinkle(),33.32,0.5),
    (whoosh(),35.09,0.45),
    (ding(2637),35.45,0.6),
    (tinkle(),35.92,0.5),
    (whoosh(),38.06,0.45),
    (ding(2637),38.42,0.6),
    (tinkle(),38.89,0.5),
    (whoosh(),41.03,0.45),
    (ding(2637),41.39,0.6),
    (tinkle(),41.86,0.5),
    (whoosh(),44.00,0.45),
    (ding(2637),44.36,0.6),
    (tinkle(),44.83,0.5),
    (whoosh(),46.97,0.45),
    (ding(2637),47.33,0.6),
    (tinkle(),47.80,0.5),
    (whoosh(),49.39,0.45),
    (ding(2637),49.75,0.6),
    (tinkle(),50.22,0.5),
    (whoosh(),52.72,0.45),
    (ding(2637),53.08,0.6),
    (tinkle(),53.55,0.5),
    (whoosh(),55.33,0.45),
    (ding(2637),55.69,0.6),
    (tinkle(),56.16,0.5),
    (whoosh(),58.29,0.45),
    (ding(2637),58.65,0.6),
    (tinkle(),59.12,0.5),
    (whoosh(),61.26,0.45),
    (ding(2637),61.62,0.6),
    (tinkle(),62.09,0.5),
    (whoosh(),63.87,0.45),
    (ding(2637),64.23,0.6),
    (tinkle(),64.70,0.5),
    (whoosh(),66.84,0.45),
    (ding(2637),67.20,0.6),
    (tinkle(),67.67,0.5),
    (whoosh(),68.37,0.65),
    (whoosh(),69.44,0.45),
    (ding(2637),69.80,0.6),
    (tinkle(),70.27,0.5),
    (whoosh(),70.97,0.65),
    (whoosh(),72.41,0.45),
    (ding(2637),72.77,0.6),
    (tinkle(),73.24,0.5),
    (whoosh(),75.02,0.45),
    (ding(2637),75.38,0.6),
    (tinkle(),75.85,0.5),
    (whoosh(),77.62,0.45),
    (ding(2637),77.98,0.6),
    (tinkle(),78.45,0.5),
    (whoosh(),79.15,0.65),
    (whoosh(),80.23,0.45),
    (ding(2637),80.59,0.6),
    (tinkle(),81.06,0.5),
    (whoosh(),81.76,0.65),
    (whoosh(),83.20,0.45),
    (ding(2637),83.56,0.6),
    (tinkle(),84.03,0.5),
    (whoosh(),85.81,0.45),
    (ding(2637),86.17,0.6),
    (tinkle(),86.64,0.5),
    (whoosh(),88.41,0.45),
    (ding(2637),88.77,0.6),
    (tinkle(),89.24,0.5),
    (whoosh(),91.02,0.45),
    (ding(2637),91.38,0.6),
    (tinkle(),91.85,0.5),
    (whoosh(),93.62,0.45),
    (ding(2637),93.98,0.6),
    (tinkle(),94.45,0.5),
    (whoosh(),96.23,0.45),
    (ding(2637),96.59,0.6),
    (tinkle(),97.06,0.5),
    (jingle(),96.81,0.55),
    (whoosh(),98.84,0.45),
    (ding(2637),99.20,0.6),
    (tinkle(),99.67,0.5),
    (jingle(),99.42,0.55),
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
