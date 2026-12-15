"""Audio Video 392 teacup-garden: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 97.24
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
def pour():  # SFX aksi: teh dituang (noise basah menurun), BUKAN musik
    return mix_sigs(noise(0.65,0.34,lp=0.55,decay=0.42,sweep=-0.25), tone(820,520,0.4,0.05,decay=0.25))
def clink():  # porselen berdenting pendek
    return mix_sigs(tone(2637,2637,0.28,0.20,decay=0.10), tone(3520,3520,0.20,0.10,decay=0.07), noise(0.04,0.12,lp=0.8,decay=0.02))
def bloom():  # bunga mekar pop lembut
    return mix_sigs(tone(420,880,0.30,0.22,decay=0.16), noise(0.22,0.10,lp=0.35,decay=0.14,sweep=0.3))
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
    (pour(),0.48,0.50),
    (clink(),1.25,0.55),
    (whoosh(),2.59,0.45),
    (pour(),3.05,0.50),
    (clink(),3.82,0.55),
    (whoosh(),5.25,0.45),
    (pour(),5.71,0.50),
    (clink(),6.48,0.55),
    (bloom(),6.08,0.6),
    (whoosh(),7.92,0.45),
    (pour(),8.38,0.50),
    (clink(),9.15,0.55),
    (whoosh(),10.58,0.45),
    (pour(),11.04,0.50),
    (clink(),11.81,0.55),
    (whoosh(),13.24,0.45),
    (pour(),13.70,0.50),
    (clink(),14.47,0.55),
    (whoosh(),15.90,0.45),
    (pour(),16.36,0.50),
    (clink(),17.13,0.55),
    (whoosh(),18.57,0.45),
    (pour(),19.03,0.50),
    (clink(),19.80,0.55),
    (whoosh(),21.14,0.45),
    (pour(),21.60,0.50),
    (clink(),22.37,0.55),
    (whoosh(),24.17,0.45),
    (pour(),24.63,0.50),
    (clink(),25.40,0.55),
    (whoosh(),26.83,0.45),
    (pour(),27.29,0.50),
    (clink(),28.06,0.55),
    (whoosh(),29.49,0.45),
    (pour(),29.95,0.50),
    (clink(),30.72,0.55),
    (whoosh(),32.16,0.45),
    (pour(),32.62,0.50),
    (clink(),33.39,0.55),
    (whoosh(),34.82,0.45),
    (pour(),35.28,0.50),
    (clink(),36.05,0.55),
    (whoosh(),37.48,0.45),
    (pour(),37.94,0.50),
    (clink(),38.71,0.55),
    (whoosh(),40.14,0.45),
    (pour(),40.60,0.50),
    (clink(),41.37,0.55),
    (whoosh(),42.81,0.45),
    (pour(),43.27,0.50),
    (clink(),44.04,0.55),
    (whoosh(),45.47,0.45),
    (pour(),45.93,0.50),
    (clink(),46.70,0.55),
    (whoosh(),48.13,0.45),
    (pour(),48.59,0.50),
    (clink(),49.36,0.55),
    (bloom(),48.96,0.6),
    (whoosh(),50.79,0.45),
    (pour(),51.25,0.50),
    (clink(),52.02,0.55),
    (whoosh(),53.46,0.45),
    (pour(),53.92,0.50),
    (clink(),54.69,0.55),
    (whoosh(),56.12,0.45),
    (pour(),56.58,0.50),
    (clink(),57.35,0.55),
    (bloom(),56.95,0.6),
    (cheer(),57.80,0.34),
    (whoosh(),58.78,0.45),
    (pour(),59.24,0.50),
    (clink(),60.01,0.55),
    (whoosh(),61.44,0.45),
    (pour(),61.90,0.50),
    (clink(),62.67,0.55),
    (whoosh(),64.11,0.45),
    (pour(),64.57,0.50),
    (clink(),65.34,0.55),
    (whoosh(),67.14,0.45),
    (pour(),67.60,0.50),
    (clink(),68.37,0.55),
    (whoosh(),69.80,0.45),
    (pour(),70.26,0.50),
    (clink(),71.03,0.55),
    (cheer(),71.48,0.34),
    (whoosh(),72.47,0.45),
    (pour(),72.93,0.50),
    (clink(),73.70,0.55),
    (cheer(),74.15,0.34),
    (whoosh(),75.50,0.45),
    (pour(),75.96,0.50),
    (clink(),76.73,0.55),
    (cheer(),77.18,0.34),
    (whoosh(),78.16,0.45),
    (pour(),78.62,0.50),
    (clink(),79.39,0.55),
    (whoosh(),80.82,0.45),
    (pour(),81.28,0.50),
    (clink(),82.05,0.55),
    (whoosh(),83.86,0.45),
    (pour(),84.32,0.50),
    (clink(),85.09,0.55),
    (bloom(),84.69,0.6),
    (whoosh(),86.52,0.45),
    (pour(),86.98,0.50),
    (clink(),87.75,0.55),
    (whoosh(),89.18,0.45),
    (pour(),89.64,0.50),
    (clink(),90.41,0.55),
    (cheer(),90.86,0.34),
    (whoosh(),91.84,0.45),
    (pour(),92.30,0.50),
    (clink(),93.07,0.55),
    (whoosh(),94.41,0.45),
    (pour(),94.87,0.50),
    (clink(),95.64,0.55),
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
