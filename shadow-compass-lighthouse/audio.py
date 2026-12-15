"""Audio Video 386 shadow-compass-lighthouse: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 96.68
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
def sweep():  # SFX aksi: berkas cahaya menyapu kota (angin lembut naik), BUKAN musik
    return mix_sigs(noise(0.85,0.34,lp=0.05,decay=0.45,sweep=0.55), tone(220,440,0.7,0.06,decay=0.4))
def roll():  # benda hilang menggelinding pulang: rattle kayu/logam kecil
    sigs=[]
    for i in range(6):
        s=mix_sigs(noise(0.05,0.30,lp=0.5,decay=0.03), tone(520-i*35,380-i*25,0.07,0.12,decay=0.04))
        pad=np.zeros(int(i*0.11*SR)+len(s),np.float32); pad[int(i*0.11*SR):]=s; sigs.append(pad)
    return mix_sigs(*sigs)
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
    (pop(),0.05,0.9),
    (sweep(),0.48,0.40),
    (roll(),1.30,0.36),
    (whoosh(),2.68,0.45),
    (sweep(),3.14,0.40),
    (roll(),3.96,0.36),
    (whoosh(),5.35,0.45),
    (sweep(),5.81,0.40),
    (roll(),6.63,0.36),
    (whoosh(),8.01,0.45),
    (sweep(),8.47,0.40),
    (roll(),9.29,0.36),
    (whoosh(),10.67,0.45),
    (sweep(),11.13,0.40),
    (roll(),11.95,0.36),
    (whoosh(),13.33,0.45),
    (sweep(),13.79,0.40),
    (roll(),14.61,0.36),
    (whoosh(),16.00,0.45),
    (sweep(),16.46,0.40),
    (roll(),17.28,0.36),
    (whoosh(),18.66,0.45),
    (sweep(),19.12,0.40),
    (roll(),19.94,0.36),
    (whoosh(),21.32,0.45),
    (sweep(),21.78,0.40),
    (roll(),22.60,0.36),
    (whoosh(),23.98,0.45),
    (sweep(),24.44,0.40),
    (roll(),25.26,0.36),
    (whoosh(),26.65,0.45),
    (sweep(),27.11,0.40),
    (roll(),27.93,0.36),
    (whoosh(),29.31,0.45),
    (sweep(),29.77,0.40),
    (roll(),30.59,0.36),
    (whoosh(),31.97,0.45),
    (sweep(),32.43,0.40),
    (roll(),33.25,0.36),
    (whoosh(),34.63,0.45),
    (sweep(),35.09,0.40),
    (roll(),35.91,0.36),
    (whoosh(),37.30,0.45),
    (sweep(),37.76,0.40),
    (roll(),38.58,0.36),
    (whoosh(),39.96,0.45),
    (sweep(),40.42,0.40),
    (roll(),41.24,0.36),
    (whoosh(),42.62,0.45),
    (sweep(),43.08,0.40),
    (roll(),43.90,0.36),
    (whoosh(),45.28,0.45),
    (sweep(),45.74,0.40),
    (roll(),46.56,0.36),
    (whoosh(),48.32,0.45),
    (sweep(),48.78,0.40),
    (roll(),49.60,0.36),
    (whoosh(),50.98,0.45),
    (sweep(),51.44,0.40),
    (roll(),52.26,0.36),
    (whoosh(),53.64,0.45),
    (sweep(),54.10,0.40),
    (roll(),54.92,0.36),
    (whoosh(),56.30,0.45),
    (sweep(),56.76,0.40),
    (roll(),57.58,0.36),
    (cheer(),58.03,0.34),
    (whoosh(),58.97,0.45),
    (sweep(),59.43,0.40),
    (roll(),60.25,0.36),
    (whoosh(),61.63,0.45),
    (sweep(),62.09,0.40),
    (roll(),62.91,0.36),
    (whoosh(),64.29,0.45),
    (sweep(),64.75,0.40),
    (roll(),65.57,0.36),
    (whoosh(),66.96,0.45),
    (sweep(),67.42,0.40),
    (roll(),68.24,0.36),
    (whoosh(),69.62,0.45),
    (sweep(),70.08,0.40),
    (roll(),70.90,0.36),
    (cheer(),71.35,0.34),
    (whoosh(),72.19,0.45),
    (sweep(),72.65,0.40),
    (roll(),73.47,0.36),
    (cheer(),73.92,0.34),
    (whoosh(),75.22,0.45),
    (sweep(),75.68,0.40),
    (roll(),76.50,0.36),
    (cheer(),76.95,0.34),
    (whoosh(),77.88,0.45),
    (sweep(),78.34,0.40),
    (roll(),79.16,0.36),
    (whoosh(),80.55,0.45),
    (sweep(),81.01,0.40),
    (roll(),81.83,0.36),
    (whoosh(),83.21,0.45),
    (sweep(),83.67,0.40),
    (roll(),84.49,0.36),
    (ding(1560),83.67,0.4),
    (whoosh(),85.87,0.45),
    (sweep(),86.33,0.40),
    (roll(),87.15,0.36),
    (whoosh(),88.53,0.45),
    (sweep(),88.99,0.40),
    (roll(),89.81,0.36),
    (cheer(),90.26,0.34),
    (whoosh(),91.20,0.45),
    (sweep(),91.66,0.40),
    (roll(),92.48,0.36),
    (ding(1560),91.66,0.4),
    (whoosh(),93.86,0.45),
    (sweep(),94.32,0.40),
    (roll(),95.14,0.36),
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
