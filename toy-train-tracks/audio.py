"""Audio Video 394 toy-train-tracks: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 97.08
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
    (pop(), 0.02, 0.5),
    (squeak(), 0.55, 0.4),
    (knock(), 1.05, 0.5),
    (knock(), 1.35, 0.42),
    (whoosh(), 2.99, 0.5),
    (squeak(), 3.52, 0.4),
    (knock(), 4.02, 0.5),
    (knock(), 4.32, 0.42),
    (whoosh(), 5.96, 0.5),
    (squeak(), 6.49, 0.4),
    (knock(), 6.99, 0.5),
    (knock(), 7.29, 0.42),
    (whoosh(), 8.56, 0.5),
    (squeak(), 9.09, 0.4),
    (knock(), 9.59, 0.5),
    (knock(), 9.89, 0.42),
    (whoosh(), 11.17, 0.5),
    (squeak(), 11.70, 0.4),
    (knock(), 12.20, 0.5),
    (knock(), 12.50, 0.42),
    (whoosh(), 14.14, 0.5),
    (squeak(), 14.67, 0.4),
    (knock(), 15.17, 0.5),
    (knock(), 15.47, 0.42),
    (whoosh(), 16.74, 0.5),
    (squeak(), 17.27, 0.4),
    (knock(), 17.77, 0.5),
    (knock(), 18.07, 0.42),
    (whoosh(), 19.71, 0.5),
    (squeak(), 20.24, 0.4),
    (knock(), 20.74, 0.5),
    (knock(), 21.04, 0.42),
    (whoosh(), 22.32, 0.5),
    (squeak(), 22.85, 0.4),
    (knock(), 23.35, 0.5),
    (knock(), 23.65, 0.42),
    (whoosh(), 24.93, 0.5),
    (squeak(), 25.46, 0.4),
    (knock(), 25.96, 0.5),
    (knock(), 26.26, 0.42),
    (whoosh(), 27.89, 0.5),
    (squeak(), 28.42, 0.4),
    (knock(), 28.92, 0.5),
    (knock(), 29.22, 0.42),
    (whoosh(), 30.50, 0.5),
    (squeak(), 31.03, 0.4),
    (knock(), 31.53, 0.5),
    (knock(), 31.83, 0.42),
    (whoosh(), 33.11, 0.5),
    (squeak(), 33.64, 0.4),
    (knock(), 34.14, 0.5),
    (knock(), 34.44, 0.42),
    (whoosh(), 35.71, 0.5),
    (squeak(), 36.24, 0.4),
    (knock(), 36.74, 0.5),
    (knock(), 37.04, 0.42),
    (whoosh(), 38.32, 0.5),
    (squeak(), 38.85, 0.4),
    (knock(), 39.35, 0.5),
    (knock(), 39.65, 0.42),
    (whoosh(), 40.93, 0.5),
    (squeak(), 41.46, 0.4),
    (knock(), 41.96, 0.5),
    (knock(), 42.26, 0.42),
    (whoosh(), 43.89, 0.5),
    (squeak(), 44.42, 0.4),
    (knock(), 44.92, 0.5),
    (knock(), 45.22, 0.42),
    (whoosh(), 46.31, 0.5),
    (squeak(), 46.84, 0.4),
    (knock(), 47.34, 0.5),
    (knock(), 47.64, 0.42),
    (whoosh(), 48.92, 0.5),
    (squeak(), 49.45, 0.4),
    (knock(), 49.95, 0.5),
    (knock(), 50.25, 0.42),
    (whoosh(), 51.53, 0.5),
    (squeak(), 52.06, 0.4),
    (knock(), 52.56, 0.5),
    (knock(), 52.86, 0.42),
    (whoosh(), 54.13, 0.5),
    (squeak(), 54.66, 0.4),
    (knock(), 55.16, 0.5),
    (knock(), 55.46, 0.42),
    (whoosh(), 56.74, 0.5),
    (squeak(), 57.27, 0.4),
    (knock(), 57.77, 0.5),
    (knock(), 58.07, 0.42),
    (whoosh(), 59.34, 0.5),
    (squeak(), 59.87, 0.4),
    (knock(), 60.37, 0.5),
    (knock(), 60.67, 0.42),
    (whoosh(), 62.31, 0.5),
    (squeak(), 62.84, 0.4),
    (knock(), 63.34, 0.5),
    (knock(), 63.64, 0.42),
    (whoosh(), 64.92, 0.5),
    (squeak(), 65.45, 0.4),
    (knock(), 65.95, 0.5),
    (knock(), 66.25, 0.42),
    (slam(), 66.50, 0.5),
    (whoosh(), 67.53, 0.5),
    (squeak(), 68.06, 0.4),
    (knock(), 68.56, 0.5),
    (knock(), 68.86, 0.42),
    (whoosh(), 70.13, 0.5),
    (squeak(), 70.66, 0.4),
    (knock(), 71.16, 0.5),
    (knock(), 71.46, 0.42),
    (whoosh(), 72.74, 0.5),
    (squeak(), 73.27, 0.4),
    (knock(), 73.77, 0.5),
    (knock(), 74.07, 0.42),
    (slam(), 74.32, 0.5),
    (whoosh(), 75.34, 0.5),
    (squeak(), 75.87, 0.4),
    (knock(), 76.37, 0.5),
    (knock(), 76.67, 0.42),
    (slam(), 76.92, 0.5),
    (whoosh(), 77.95, 0.5),
    (squeak(), 78.48, 0.4),
    (knock(), 78.98, 0.5),
    (knock(), 79.28, 0.42),
    (whoosh(), 80.56, 0.5),
    (squeak(), 81.09, 0.4),
    (knock(), 81.59, 0.5),
    (knock(), 81.89, 0.42),
    (whoosh(), 83.53, 0.5),
    (squeak(), 84.06, 0.4),
    (knock(), 84.56, 0.5),
    (knock(), 84.86, 0.42),
    (whoosh(), 86.13, 0.5),
    (squeak(), 86.66, 0.4),
    (knock(), 87.16, 0.5),
    (knock(), 87.46, 0.42),
    (whoosh(), 88.74, 0.5),
    (squeak(), 89.27, 0.4),
    (knock(), 89.77, 0.5),
    (knock(), 90.07, 0.42),
    (whoosh(), 91.34, 0.5),
    (squeak(), 91.87, 0.4),
    (knock(), 92.37, 0.5),
    (knock(), 92.67, 0.42),
    (whoosh(), 94.31, 0.5),
    (squeak(), 94.84, 0.4),
    (knock(), 95.34, 0.5),
    (knock(), 95.64, 0.42),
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
