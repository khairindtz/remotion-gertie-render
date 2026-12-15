"""Audio Video 389 sand-name-bottle-post: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 95.39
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
def wave_sfx(big=False):  # ombak datang: noise air naik lalu surut, SFX aksi BUKAN musik
    d=1.15 if big else 0.8
    return mix_sigs(noise(d,0.5,lp=0.16,decay=0.55,sweep=0.45), noise(d*0.7,0.28,lp=0.5,decay=0.4,sweep=-0.3))
def glass_roll():  # botol kaca bergelinding di pasir: denting kaca pendek + gesek pasir
    return mix_sigs(ding(2093)*0.5, ding(2637)*0.35, noise(0.35,0.22,lp=0.35,decay=0.2))
def cork_pop():  # gabus botol lepas
    return mix_sigs(tone(340,980,0.16,0.55,decay=0.07), noise(0.10,0.35,lp=0.6,decay=0.05))
def sand_write():  # tongkat menggores pasir
    return noise(0.45,0.30,lp=0.42,decay=0.28,sweep=0.25)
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
    (sand_write(),0.48,0.40),
    (wave_sfx(False),1.20,0.40),
    (glass_roll(),1.85,0.36),
    (cork_pop(),2.15,0.5),
    (whoosh(),2.59,0.45),
    (sand_write(),3.05,0.40),
    (wave_sfx(False),3.77,0.40),
    (glass_roll(),4.42,0.36),
    (whoosh(),5.25,0.45),
    (sand_write(),5.71,0.40),
    (wave_sfx(False),6.43,0.40),
    (glass_roll(),7.08,0.36),
    (cork_pop(),7.38,0.5),
    (whoosh(),7.82,0.45),
    (sand_write(),8.28,0.40),
    (wave_sfx(False),9.00,0.40),
    (glass_roll(),9.65,0.36),
    (whoosh(),10.49,0.45),
    (sand_write(),10.95,0.40),
    (wave_sfx(False),11.67,0.40),
    (glass_roll(),12.32,0.36),
    (whoosh(),13.15,0.45),
    (sand_write(),13.61,0.40),
    (wave_sfx(False),14.33,0.40),
    (glass_roll(),14.98,0.36),
    (whoosh(),15.81,0.45),
    (sand_write(),16.27,0.40),
    (wave_sfx(False),16.99,0.40),
    (glass_roll(),17.64,0.36),
    (whoosh(),18.47,0.45),
    (sand_write(),18.93,0.40),
    (wave_sfx(False),19.65,0.40),
    (glass_roll(),20.30,0.36),
    (whoosh(),21.04,0.45),
    (sand_write(),21.50,0.40),
    (wave_sfx(False),22.22,0.40),
    (glass_roll(),22.87,0.36),
    (whoosh(),23.71,0.45),
    (sand_write(),24.17,0.40),
    (wave_sfx(False),24.89,0.40),
    (glass_roll(),25.54,0.36),
    (whoosh(),26.28,0.45),
    (sand_write(),26.74,0.40),
    (wave_sfx(False),27.46,0.40),
    (glass_roll(),28.11,0.36),
    (whoosh(),28.94,0.45),
    (sand_write(),29.40,0.40),
    (wave_sfx(False),30.12,0.40),
    (glass_roll(),30.77,0.36),
    (whoosh(),31.60,0.45),
    (sand_write(),32.06,0.40),
    (wave_sfx(False),32.78,0.40),
    (glass_roll(),33.43,0.36),
    (whoosh(),34.26,0.45),
    (sand_write(),34.72,0.40),
    (wave_sfx(False),35.44,0.40),
    (glass_roll(),36.09,0.36),
    (whoosh(),36.93,0.45),
    (sand_write(),37.39,0.40),
    (wave_sfx(False),38.11,0.40),
    (glass_roll(),38.76,0.36),
    (whoosh(),39.59,0.45),
    (sand_write(),40.05,0.40),
    (wave_sfx(False),40.77,0.40),
    (glass_roll(),41.42,0.36),
    (whoosh(),42.25,0.45),
    (sand_write(),42.71,0.40),
    (wave_sfx(False),43.43,0.40),
    (glass_roll(),44.08,0.36),
    (whoosh(),44.82,0.45),
    (sand_write(),45.28,0.40),
    (wave_sfx(False),46.00,0.40),
    (glass_roll(),46.65,0.36),
    (whoosh(),47.48,0.45),
    (sand_write(),47.94,0.40),
    (wave_sfx(False),48.66,0.40),
    (glass_roll(),49.31,0.36),
    (whoosh(),50.15,0.45),
    (sand_write(),50.61,0.40),
    (wave_sfx(False),51.33,0.40),
    (glass_roll(),51.98,0.36),
    (whoosh(),52.81,0.45),
    (sand_write(),53.27,0.40),
    (wave_sfx(False),53.99,0.40),
    (glass_roll(),54.64,0.36),
    (whoosh(),55.47,0.45),
    (sand_write(),55.93,0.40),
    (wave_sfx(False),56.65,0.40),
    (glass_roll(),57.30,0.36),
    (cheer(),57.50,0.32),
    (whoosh(),58.13,0.45),
    (sand_write(),58.59,0.40),
    (wave_sfx(False),59.31,0.40),
    (glass_roll(),59.96,0.36),
    (whoosh(),60.80,0.45),
    (sand_write(),61.26,0.40),
    (wave_sfx(False),61.98,0.40),
    (glass_roll(),62.63,0.36),
    (whoosh(),63.46,0.45),
    (sand_write(),63.92,0.40),
    (wave_sfx(False),64.64,0.40),
    (glass_roll(),65.29,0.36),
    (whoosh(),66.12,0.45),
    (sand_write(),66.58,0.40),
    (wave_sfx(False),67.30,0.40),
    (glass_roll(),67.95,0.36),
    (whoosh(),68.78,0.45),
    (sand_write(),69.24,0.40),
    (wave_sfx(True),69.96,0.40),
    (glass_roll(),70.61,0.36),
    (cheer(),70.81,0.32),
    (whoosh(),71.35,0.45),
    (sand_write(),71.81,0.40),
    (wave_sfx(True),72.53,0.40),
    (glass_roll(),73.18,0.36),
    (cheer(),73.38,0.32),
    (whoosh(),74.02,0.45),
    (sand_write(),74.48,0.40),
    (wave_sfx(True),75.20,0.40),
    (glass_roll(),75.85,0.36),
    (cheer(),76.05,0.32),
    (whoosh(),76.68,0.45),
    (sand_write(),77.14,0.40),
    (wave_sfx(False),77.86,0.40),
    (glass_roll(),78.51,0.36),
    (whoosh(),79.34,0.45),
    (sand_write(),79.80,0.40),
    (wave_sfx(False),80.52,0.40),
    (glass_roll(),81.17,0.36),
    (whoosh(),82.00,0.45),
    (sand_write(),82.46,0.40),
    (wave_sfx(False),83.18,0.40),
    (glass_roll(),83.83,0.36),
    (cork_pop(),84.13,0.5),
    (whoosh(),84.67,0.45),
    (sand_write(),85.13,0.40),
    (wave_sfx(False),85.85,0.40),
    (glass_roll(),86.50,0.36),
    (whoosh(),87.33,0.45),
    (sand_write(),87.79,0.40),
    (wave_sfx(False),88.51,0.40),
    (glass_roll(),89.16,0.36),
    (cheer(),89.36,0.32),
    (whoosh(),89.99,0.45),
    (sand_write(),90.45,0.40),
    (wave_sfx(False),91.17,0.40),
    (glass_roll(),91.82,0.36),
    (cork_pop(),92.12,0.5),
    (whoosh(),92.56,0.45),
    (sand_write(),93.02,0.40),
    (wave_sfx(False),93.74,0.40),
    (glass_roll(),94.39,0.36),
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
