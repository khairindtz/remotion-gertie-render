"""Audio Video 393 toolbox-builders: voice + SFX aksi SAJA. TANPA MUSIK MUTLAK.
Cue mendarat di pop caption / frame aksi shot. Output mix_raw.wav -> loudnorm -14 LUFS di stitch."""
import numpy as np, subprocess, wave

SR = 48000
DUR = 95.94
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
def hammerhit():  # palu memalu paku: ketuk kayu+logam pendek
    return mix_sigs(tone(210,95,0.13,0.62,decay=0.045), noise(0.05,0.42,lp=0.55,decay=0.03), tone(1450,1320,0.07,0.16,decay=0.035))
def sawcut():  # gergaji maju-mundur di papan
    return mix_sigs(noise(0.34,0.30,lp=0.42,decay=0.22,sweep=0.35), tone(340,520,0.30,0.07,decay=0.20))
def driverturn():  # obeng memutar sekrup: klik ratchet kecil
    return mix_sigs(*[mix_sigs(tone(980+i*90,900+i*90,0.05,0.20,decay=0.025), noise(0.03,0.16,lp=0.7,decay=0.02)) if i==0 else __import__('numpy').concatenate([__import__('numpy').zeros(int(i*0.09*48000),dtype='float32'), mix_sigs(tone(980+i*90,900+i*90,0.05,0.20,decay=0.025), noise(0.03,0.16,lp=0.7,decay=0.02))]) for i in range(4)])
def lidopen():  # tutup toolbox logam terbuka: engsel+latch
    return mix_sigs(noise(0.22,0.34,lp=0.30,decay=0.16,sweep=0.4), tone(720,1180,0.16,0.18,decay=0.09), ding(1760)*0.35)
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
    (lidopen(),0.42,0.40),
    (hammerhit(),0.95,0.50),
    (sawcut(),1.35,0.36),
    (driverturn(),1.85,0.34),
    (whoosh(),2.68,0.45),
    (lidopen(),3.08,0.40),
    (hammerhit(),3.61,0.50),
    (sawcut(),4.01,0.36),
    (driverturn(),4.51,0.34),
    (whoosh(),5.35,0.45),
    (lidopen(),5.75,0.40),
    (hammerhit(),6.28,0.50),
    (sawcut(),6.68,0.36),
    (driverturn(),7.18,0.34),
    (whoosh(),7.92,0.45),
    (lidopen(),8.32,0.40),
    (hammerhit(),8.85,0.50),
    (sawcut(),9.25,0.36),
    (driverturn(),9.75,0.34),
    (whoosh(),10.58,0.45),
    (lidopen(),10.98,0.40),
    (hammerhit(),11.51,0.50),
    (sawcut(),11.91,0.36),
    (driverturn(),12.41,0.34),
    (whoosh(),13.24,0.45),
    (lidopen(),13.64,0.40),
    (hammerhit(),14.17,0.50),
    (sawcut(),14.57,0.36),
    (driverturn(),15.07,0.34),
    (whoosh(),15.90,0.45),
    (lidopen(),16.30,0.40),
    (hammerhit(),16.83,0.50),
    (sawcut(),17.23,0.36),
    (driverturn(),17.73,0.34),
    (whoosh(),18.57,0.45),
    (lidopen(),18.97,0.40),
    (hammerhit(),19.50,0.50),
    (sawcut(),19.90,0.36),
    (driverturn(),20.40,0.34),
    (whoosh(),21.23,0.45),
    (lidopen(),21.63,0.40),
    (hammerhit(),22.16,0.50),
    (sawcut(),22.56,0.36),
    (driverturn(),23.06,0.34),
    (whoosh(),23.89,0.45),
    (lidopen(),24.29,0.40),
    (hammerhit(),24.82,0.50),
    (sawcut(),25.22,0.36),
    (driverturn(),25.72,0.34),
    (whoosh(),26.55,0.45),
    (lidopen(),26.95,0.40),
    (hammerhit(),27.48,0.50),
    (sawcut(),27.88,0.36),
    (driverturn(),28.38,0.34),
    (whoosh(),29.22,0.45),
    (lidopen(),29.62,0.40),
    (hammerhit(),30.15,0.50),
    (sawcut(),30.55,0.36),
    (driverturn(),31.05,0.34),
    (whoosh(),31.88,0.45),
    (lidopen(),32.28,0.40),
    (hammerhit(),32.81,0.50),
    (sawcut(),33.21,0.36),
    (driverturn(),33.71,0.34),
    (whoosh(),34.54,0.45),
    (lidopen(),34.94,0.40),
    (hammerhit(),35.47,0.50),
    (sawcut(),35.87,0.36),
    (driverturn(),36.37,0.34),
    (whoosh(),37.20,0.45),
    (lidopen(),37.60,0.40),
    (hammerhit(),38.13,0.50),
    (sawcut(),38.53,0.36),
    (driverturn(),39.03,0.34),
    (whoosh(),39.87,0.45),
    (lidopen(),40.27,0.40),
    (hammerhit(),40.80,0.50),
    (sawcut(),41.20,0.36),
    (driverturn(),41.70,0.34),
    (whoosh(),42.53,0.45),
    (lidopen(),42.93,0.40),
    (hammerhit(),43.46,0.50),
    (sawcut(),43.86,0.36),
    (driverturn(),44.36,0.34),
    (whoosh(),45.19,0.45),
    (lidopen(),45.59,0.40),
    (hammerhit(),46.12,0.50),
    (sawcut(),46.52,0.36),
    (driverturn(),47.02,0.34),
    (whoosh(),47.85,0.45),
    (lidopen(),48.25,0.40),
    (hammerhit(),48.78,0.50),
    (sawcut(),49.18,0.36),
    (driverturn(),49.68,0.34),
    (whoosh(),50.52,0.45),
    (lidopen(),50.92,0.40),
    (hammerhit(),51.45,0.50),
    (sawcut(),51.85,0.36),
    (driverturn(),52.35,0.34),
    (whoosh(),53.18,0.45),
    (lidopen(),53.58,0.40),
    (hammerhit(),54.11,0.50),
    (sawcut(),54.51,0.36),
    (driverturn(),55.01,0.34),
    (whoosh(),55.84,0.45),
    (lidopen(),56.24,0.40),
    (hammerhit(),56.77,0.50),
    (sawcut(),57.17,0.36),
    (driverturn(),57.67,0.34),
    (cheer(),57.87,0.30),
    (whoosh(),58.50,0.45),
    (lidopen(),58.90,0.40),
    (hammerhit(),59.43,0.50),
    (sawcut(),59.83,0.36),
    (driverturn(),60.33,0.34),
    (whoosh(),61.17,0.45),
    (lidopen(),61.57,0.40),
    (hammerhit(),62.10,0.50),
    (sawcut(),62.50,0.36),
    (driverturn(),63.00,0.34),
    (whoosh(),63.83,0.45),
    (lidopen(),64.23,0.40),
    (hammerhit(),64.76,0.50),
    (sawcut(),65.16,0.36),
    (driverturn(),65.66,0.34),
    (whoosh(),66.49,0.45),
    (lidopen(),66.89,0.40),
    (hammerhit(),67.42,0.50),
    (sawcut(),67.82,0.36),
    (driverturn(),68.32,0.34),
    (whoosh(),69.15,0.45),
    (lidopen(),69.55,0.40),
    (hammerhit(),70.08,0.50),
    (sawcut(),70.48,0.36),
    (driverturn(),70.98,0.34),
    (cheer(),71.18,0.30),
    (whoosh(),71.82,0.45),
    (lidopen(),72.22,0.40),
    (hammerhit(),72.75,0.50),
    (sawcut(),73.15,0.36),
    (driverturn(),73.65,0.34),
    (cheer(),73.85,0.30),
    (whoosh(),74.48,0.45),
    (lidopen(),74.88,0.40),
    (hammerhit(),75.41,0.50),
    (sawcut(),75.81,0.36),
    (driverturn(),76.31,0.34),
    (cheer(),76.51,0.30),
    (whoosh(),77.14,0.45),
    (lidopen(),77.54,0.40),
    (hammerhit(),78.07,0.50),
    (sawcut(),78.47,0.36),
    (driverturn(),78.97,0.34),
    (whoosh(),79.81,0.45),
    (lidopen(),80.21,0.40),
    (hammerhit(),80.74,0.50),
    (sawcut(),81.14,0.36),
    (driverturn(),81.64,0.34),
    (whoosh(),82.47,0.45),
    (lidopen(),82.87,0.40),
    (hammerhit(),83.40,0.50),
    (sawcut(),83.80,0.36),
    (driverturn(),84.30,0.34),
    (whoosh(),85.13,0.45),
    (lidopen(),85.53,0.40),
    (hammerhit(),86.06,0.50),
    (sawcut(),86.46,0.36),
    (driverturn(),86.96,0.34),
    (whoosh(),87.79,0.45),
    (lidopen(),88.19,0.40),
    (hammerhit(),88.72,0.50),
    (sawcut(),89.12,0.36),
    (driverturn(),89.62,0.34),
    (cheer(),89.82,0.30),
    (whoosh(),90.46,0.45),
    (lidopen(),90.86,0.40),
    (hammerhit(),91.39,0.50),
    (sawcut(),91.79,0.36),
    (driverturn(),92.29,0.34),
    (whoosh(),93.12,0.45),
    (lidopen(),93.52,0.40),
    (hammerhit(),94.05,0.50),
    (sawcut(),94.45,0.36),
    (driverturn(),94.95,0.34),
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
