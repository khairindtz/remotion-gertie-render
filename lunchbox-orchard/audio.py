"""Audio Video 391 lunchbox-orchard: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 93.16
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
def latch_sfx():  # kait kotak bekal terbuka: klik logam + tutup berderit pendek
    return mix_sigs(ding(2637)*0.45, knock()*0.7, noise(0.18,0.22,lp=0.5,decay=0.10,sweep=0.3))
def leaf_grow(big=False):  # daun berdesir saat buah-bekal tumbuh di cabang
    d=1.0 if big else 0.7
    return mix_sigs(noise(d,0.34,lp=0.55,decay=0.5,sweep=0.35), noise(d*0.6,0.20,lp=0.8,decay=0.35,sweep=-0.2))
def fruit_thud():  # sandwich/apel/kue jatuh ke rumput
    return mix_sigs(thud()*0.8, noise(0.22,0.26,lp=0.3,decay=0.16))
def bite_sfx():  # gigitan berani Pip: renyah pendek
    return noise(0.16,0.5,lp=0.75,decay=0.08,sweep=-0.4)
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
    (latch_sfx(),0.48,0.42),
    (leaf_grow(False),1.20,0.40),
    (fruit_thud(),1.85,0.38),
    (whoosh(),2.59,0.45),
    (latch_sfx(),3.05,0.42),
    (leaf_grow(False),3.77,0.40),
    (fruit_thud(),4.42,0.38),
    (whoosh(),5.16,0.45),
    (latch_sfx(),5.62,0.42),
    (leaf_grow(False),6.34,0.40),
    (fruit_thud(),6.99,0.38),
    (whoosh(),7.73,0.45),
    (latch_sfx(),8.19,0.42),
    (leaf_grow(False),8.91,0.40),
    (fruit_thud(),9.56,0.38),
    (whoosh(),10.30,0.45),
    (latch_sfx(),10.76,0.42),
    (leaf_grow(False),11.48,0.40),
    (fruit_thud(),12.13,0.38),
    (whoosh(),12.87,0.45),
    (latch_sfx(),13.33,0.42),
    (leaf_grow(False),14.05,0.40),
    (fruit_thud(),14.70,0.38),
    (whoosh(),15.44,0.45),
    (latch_sfx(),15.90,0.42),
    (leaf_grow(False),16.62,0.40),
    (fruit_thud(),17.27,0.38),
    (whoosh(),18.10,0.45),
    (latch_sfx(),18.56,0.42),
    (leaf_grow(False),19.28,0.40),
    (fruit_thud(),19.93,0.38),
    (whoosh(),20.67,0.45),
    (latch_sfx(),21.13,0.42),
    (leaf_grow(False),21.85,0.40),
    (fruit_thud(),22.50,0.38),
    (whoosh(),23.24,0.45),
    (latch_sfx(),23.70,0.42),
    (leaf_grow(False),24.42,0.40),
    (fruit_thud(),25.07,0.38),
    (whoosh(),25.81,0.45),
    (latch_sfx(),26.27,0.42),
    (leaf_grow(False),26.99,0.40),
    (fruit_thud(),27.64,0.38),
    (whoosh(),28.48,0.45),
    (latch_sfx(),28.94,0.42),
    (leaf_grow(False),29.66,0.40),
    (fruit_thud(),30.31,0.38),
    (whoosh(),31.05,0.45),
    (latch_sfx(),31.51,0.42),
    (leaf_grow(False),32.23,0.40),
    (fruit_thud(),32.88,0.38),
    (whoosh(),33.62,0.45),
    (latch_sfx(),34.08,0.42),
    (leaf_grow(False),34.80,0.40),
    (fruit_thud(),35.45,0.38),
    (whoosh(),36.28,0.45),
    (latch_sfx(),36.74,0.42),
    (leaf_grow(False),37.46,0.40),
    (fruit_thud(),38.11,0.38),
    (whoosh(),38.85,0.45),
    (latch_sfx(),39.31,0.42),
    (leaf_grow(False),40.03,0.40),
    (fruit_thud(),40.68,0.38),
    (whoosh(),41.42,0.45),
    (latch_sfx(),41.88,0.42),
    (leaf_grow(False),42.60,0.40),
    (fruit_thud(),43.25,0.38),
    (whoosh(),43.99,0.45),
    (latch_sfx(),44.45,0.42),
    (leaf_grow(False),45.17,0.40),
    (fruit_thud(),45.82,0.38),
    (whoosh(),46.56,0.45),
    (latch_sfx(),47.02,0.42),
    (leaf_grow(False),47.74,0.40),
    (fruit_thud(),48.39,0.38),
    (whoosh(),49.13,0.45),
    (latch_sfx(),49.59,0.42),
    (leaf_grow(False),50.31,0.40),
    (fruit_thud(),50.96,0.38),
    (whoosh(),51.70,0.45),
    (latch_sfx(),52.16,0.42),
    (leaf_grow(False),52.88,0.40),
    (fruit_thud(),53.53,0.38),
    (whoosh(),54.27,0.45),
    (latch_sfx(),54.73,0.42),
    (leaf_grow(False),55.45,0.40),
    (fruit_thud(),56.10,0.38),
    (bite_sfx(),56.40,0.5),
    (cheer(),56.30,0.32),
    (whoosh(),56.84,0.45),
    (latch_sfx(),57.30,0.42),
    (leaf_grow(False),58.02,0.40),
    (fruit_thud(),58.67,0.38),
    (whoosh(),59.41,0.45),
    (latch_sfx(),59.87,0.42),
    (leaf_grow(False),60.59,0.40),
    (fruit_thud(),61.24,0.38),
    (whoosh(),61.98,0.45),
    (latch_sfx(),62.44,0.42),
    (leaf_grow(False),63.16,0.40),
    (fruit_thud(),63.81,0.38),
    (whoosh(),64.55,0.45),
    (latch_sfx(),65.01,0.42),
    (leaf_grow(False),65.73,0.40),
    (fruit_thud(),66.38,0.38),
    (bite_sfx(),66.68,0.5),
    (whoosh(),67.21,0.45),
    (latch_sfx(),67.67,0.42),
    (leaf_grow(True),68.39,0.40),
    (fruit_thud(),69.04,0.38),
    (cheer(),69.24,0.32),
    (whoosh(),69.78,0.45),
    (latch_sfx(),70.24,0.42),
    (leaf_grow(True),70.96,0.40),
    (fruit_thud(),71.61,0.38),
    (cheer(),71.81,0.32),
    (whoosh(),72.35,0.45),
    (latch_sfx(),72.81,0.42),
    (leaf_grow(True),73.53,0.40),
    (fruit_thud(),74.18,0.38),
    (cheer(),74.38,0.32),
    (whoosh(),74.92,0.45),
    (latch_sfx(),75.38,0.42),
    (leaf_grow(False),76.10,0.40),
    (fruit_thud(),76.75,0.38),
    (whoosh(),77.49,0.45),
    (latch_sfx(),77.95,0.42),
    (leaf_grow(False),78.67,0.40),
    (fruit_thud(),79.32,0.38),
    (whoosh(),80.06,0.45),
    (latch_sfx(),80.52,0.42),
    (leaf_grow(False),81.24,0.40),
    (fruit_thud(),81.89,0.38),
    (whoosh(),82.63,0.45),
    (latch_sfx(),83.09,0.42),
    (leaf_grow(False),83.81,0.40),
    (fruit_thud(),84.46,0.38),
    (whoosh(),85.20,0.45),
    (latch_sfx(),85.66,0.42),
    (leaf_grow(False),86.38,0.40),
    (fruit_thud(),87.03,0.38),
    (bite_sfx(),87.33,0.5),
    (cheer(),87.23,0.32),
    (whoosh(),87.77,0.45),
    (latch_sfx(),88.23,0.42),
    (leaf_grow(False),88.95,0.40),
    (fruit_thud(),89.60,0.38),
    (whoosh(),90.34,0.45),
    (latch_sfx(),90.80,0.42),
    (leaf_grow(False),91.52,0.40),
    (fruit_thud(),92.17,0.38),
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
