"""Audio Video 400 balloon-chair-lift: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 99.08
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
def lift(): return mix_sigs(noise(0.8,0.45,lp=0.07,decay=0.5,sweep=0.6),tone(300,760,0.65,0.13,decay=0.4))
def leak(): return mix_sigs(noise(0.9,0.5,lp=0.65,decay=0.6,sweep=-0.25),tone(1500,700,0.7,0.10,decay=0.45))
def land(): return mix_sigs(thud(),ding(988))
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
    (pop(),0.05,0.9),
    (squeak(),0.35,0.5),
    (lift(),0.55,0.55),
    (land(),2.05,0.5),
    (whoosh(),2.99,0.45),
    (squeak(),3.32,0.5),
    (lift(),3.52,0.55),
    (land(),5.02,0.5),
    (whoosh(),5.96,0.45),
    (squeak(),6.29,0.5),
    (lift(),6.49,0.55),
    (land(),7.99,0.5),
    (whoosh(),8.93,0.45),
    (squeak(),9.26,0.5),
    (lift(),9.46,0.55),
    (land(),10.96,0.5),
    (whoosh(),12.26,0.45),
    (squeak(),12.59,0.5),
    (lift(),12.79,0.55),
    (land(),14.29,0.5),
    (whoosh(),15.23,0.45),
    (squeak(),15.56,0.5),
    (lift(),15.76,0.55),
    (land(),17.26,0.5),
    (whoosh(),18.19,0.45),
    (squeak(),18.52,0.5),
    (lift(),18.72,0.55),
    (land(),20.22,0.5),
    (whoosh(),21.16,0.45),
    (squeak(),21.49,0.5),
    (lift(),21.69,0.55),
    (land(),23.19,0.5),
    (cheer(),22.74,0.42),
    (whoosh(),23.77,0.45),
    (squeak(),24.10,0.5),
    (lift(),24.30,0.55),
    (land(),25.80,0.5),
    (whoosh(),26.37,0.45),
    (squeak(),26.70,0.5),
    (lift(),26.90,0.55),
    (land(),28.40,0.5),
    (whoosh(),28.98,0.45),
    (squeak(),29.31,0.5),
    (lift(),29.51,0.55),
    (land(),31.01,0.5),
    (whoosh(),31.59,0.45),
    (squeak(),31.92,0.5),
    (lift(),32.12,0.55),
    (land(),33.62,0.5),
    (whoosh(),34.56,0.45),
    (squeak(),34.89,0.5),
    (lift(),35.09,0.55),
    (land(),36.59,0.5),
    (whoosh(),37.52,0.45),
    (squeak(),37.85,0.5),
    (lift(),38.05,0.55),
    (land(),39.55,0.5),
    (whoosh(),40.13,0.45),
    (squeak(),40.46,0.5),
    (lift(),40.66,0.55),
    (land(),42.16,0.5),
    (whoosh(),42.74,0.45),
    (squeak(),43.07,0.5),
    (lift(),43.27,0.55),
    (land(),44.77,0.5),
    (whoosh(),45.34,0.45),
    (squeak(),45.67,0.5),
    (lift(),45.87,0.55),
    (land(),47.37,0.5),
    (whoosh(),47.95,0.45),
    (squeak(),48.28,0.5),
    (lift(),48.48,0.55),
    (land(),49.98,0.5),
    (ding(1560),48.38,0.4),
    (whoosh(),50.56,0.45),
    (squeak(),50.89,0.5),
    (lift(),51.09,0.55),
    (land(),52.59,0.5),
    (whoosh(),53.16,0.45),
    (squeak(),53.49,0.5),
    (lift(),53.69,0.55),
    (land(),55.19,0.5),
    (whoosh(),56.13,0.45),
    (squeak(),56.46,0.5),
    (lift(),56.66,0.55),
    (land(),58.16,0.5),
    (whoosh(),58.74,0.45),
    (squeak(),59.07,0.5),
    (lift(),59.27,0.55),
    (land(),60.77,0.5),
    (whoosh(),61.34,0.45),
    (squeak(),61.67,0.5),
    (lift(),61.87,0.55),
    (land(),63.37,0.5),
    (cheer(),62.92,0.42),
    (whoosh(),63.95,0.45),
    (squeak(),64.28,0.5),
    (lift(),64.48,0.55),
    (land(),65.98,0.5),
    (cheer(),65.53,0.42),
    (whoosh(),66.56,0.45),
    (squeak(),66.89,0.5),
    (lift(),67.09,0.55),
    (land(),68.59,0.5),
    (cheer(),68.14,0.42),
    (whoosh(),69.16,0.45),
    (squeak(),69.49,0.5),
    (lift(),69.69,0.55),
    (land(),71.19,0.5),
    (ding(1560),69.59,0.4),
    (whoosh(),71.77,0.45),
    (squeak(),72.10,0.5),
    (lift(),72.30,0.55),
    (land(),73.80,0.5),
    (leak(),72.65,0.55),
    (whoosh(),74.74,0.45),
    (squeak(),75.07,0.5),
    (lift(),75.27,0.55),
    (land(),76.77,0.5),
    (leak(),75.62,0.55),
    (whoosh(),77.34,0.45),
    (squeak(),77.67,0.5),
    (lift(),77.87,0.55),
    (land(),79.37,0.5),
    (leak(),78.22,0.55),
    (whoosh(),79.95,0.45),
    (squeak(),80.28,0.5),
    (lift(),80.48,0.55),
    (land(),81.98,0.5),
    (whoosh(),82.55,0.45),
    (squeak(),82.88,0.5),
    (lift(),83.08,0.55),
    (land(),84.58,0.5),
    (whoosh(),85.52,0.45),
    (squeak(),85.85,0.5),
    (lift(),86.05,0.55),
    (land(),87.55,0.5),
    (whoosh(),88.13,0.45),
    (squeak(),88.46,0.5),
    (lift(),88.66,0.55),
    (land(),90.16,0.5),
    (cheer(),89.71,0.42),
    (whoosh(),90.74,0.45),
    (squeak(),91.07,0.5),
    (lift(),91.27,0.55),
    (land(),92.77,0.5),
    (cheer(),92.32,0.42),
    (whoosh(),93.34,0.45),
    (squeak(),93.67,0.5),
    (lift(),93.87,0.55),
    (land(),95.37,0.5),
    (cheer(),94.92,0.42),
    (whoosh(),96.31,0.45),
    (squeak(),96.64,0.5),
    (lift(),96.84,0.55),
    (land(),98.34,0.5),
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
