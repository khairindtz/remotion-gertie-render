import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Video UGC Konten.com v4 — REMIX (Kondo, 10 Des 03:53 WIB):
// video referensi (88 dtk, talking-head) jadi LAPIS UTAMA, voice aslinya
// dipakai UTUH sebagai narasi (tidak di-mute/dipotong/diedit), Remotion
// memvisualkan apa yang diucapkan voice: overlay hook, chip kata kunci
// mengikuti ucapan, kartu diagram / demo app / CTA full-screen di sela video.
// Kartu full-screen latar TERANG/krem/kuning (brief melarang background hitam).
// TEKS Remotion TIDAK menambah janji uang baru: nol "dua digit", "cuan",
// "jutaan", "dijamin", "pasti", "cair" di overlay/kartu. (Voice-nya sendiri
// dibiarkan utuh atas perintah tegas Kondo.)
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Audio: TIDAK ada <Audio> di sini — voice referensi dipasang sekali di
// stitch GitHub Actions dari public/ref-video.mp4 (audio AAC di-copy).

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const YELLOW = "#FFC700";
const MAGENTA = "#D61C7A";
const BLUE = "#2B3FE0";
const GREEN = "#009E60";
const ORANGE = "#F2620F";

// TIMING — dari transkrip whisper bertimestamp (out/transcript-v4/words.json,
// model faster-whisper small, 39 segmen, 0 boundary review). Semua waktu detik.
// Koreksi dengar: "content.com" = konten.com; "ada 8.5" = "adalah penengah";
// "dapaskan" = "udah ada pasukan"; "disebar ruaskan" = "disebarluaskan".
// Catatan: voice berakhir 87.62 ("...teknologinya gitu ya"); teks
// "link konten.com di deskripsi" di akhir adalah TEKS BAKAR di video referensi
// (terlihat di frame t=86), bukan ucapan — kartu CTA kita (83-88) menutupinya
// dengan "LINK DI BIO" sesuai brief.
const T = {
  hook: [0, 3] as [number, number],
  diagram: [11, 17] as [number, number], // voice 11.14-15.32: "Konten.com itu platform yang menghubungkan brand sama clipper"
  app: [73, 80] as [number, number], // voice 72.74-78.84: "lihat di screen gua... lu bisa langsung visit ke konten.com"
  cta: [83, 88] as [number, number], // voice 82.14-87.62 penutup + teks bakar referensi "link di deskripsi"
  chips: [
    {start: 6.5, end: 8.8, text: "KONTEN.COM"}, // "2 digit dari website namanya Konten.com" 6.22-8.82
    {start: 22.3, end: 24.5, text: "VIDEO PANJANG"}, // "video ini tuh formatnya panjang" 22.30-24.48
    {start: 28.5, end: 31.1, text: "DISTRIBUSI"}, // "platform yang namanya itu distribusi" 28.12-31.14
    {start: 31.1, end: 33.5, text: "CLIPPER"}, // "brand itu butuh yang namanya clippers" 31.14-33.50
    {start: 33.5, end: 36.2, text: "SHORT FORM"}, // "singkatnya itu short form content" 33.50-36.20
    {start: 45.0, end: 46.6, text: "PASUKAN CLIPPER"}, // "udah ada pasukan clipper" 45.04-46.64
    {start: 54.2, end: 56.9, text: "PENENGAH"}, // "kita adalah penengah dari brand-brand" 54.16-56.94
    {start: 71.5, end: 72.7, text: "MARKETPLACE"}, // "kita itu sebuah marketplace" 71.54-72.74
    {start: 80.4, end: 82.1, text: "BUAT CLIPPER"}, // "buat clipper yang ada di Indonesia" 80.44-82.14
  ] as {start: number; end: number; text: string}[],
};

type Line = {
  text: string;
  color: string;
  size: number;
  delay: number; // frames after scene start
  bg?: string; // highlight bar behind text
};

const pop = (frame: number, start: number, fps: number) =>
  spring({frame: frame - start, fps, config: {damping: 13, stiffness: 220}});

const fade = (f: number, dur: number) =>
  Math.min(
    interpolate(f, [0, 6], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
    interpolate(f, [dur - 6, dur], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})
  );

const Stack: React.FC<{lines: Line[]; frame: number; fps: number; top: number}> = ({
  lines,
  frame,
  fps,
  top,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      right: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.02,
    }}
  >
    {lines.map((l, i) => {
      const p = pop(frame, l.delay, fps);
      const show = frame >= l.delay;
      return (
        <div
          key={i}
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: l.size,
            color: l.color,
            letterSpacing: -2,
            background: l.bg ?? "transparent",
            padding: l.bg ? "6px 26px" : 0,
            borderRadius: l.bg ? 16 : 0,
            opacity: show ? interpolate(p, [0, 1], [0, 1]) : 0,
            transform: `scale(${interpolate(p, [0, 1], [0.55, 1])}) translateY(${interpolate(
              p,
              [0, 1],
              [36, 0]
            )}px) rotate(${interpolate(p, [0, 1], [-3, 0])}deg)`,
            textShadow: "0 6px 0 rgba(22,19,14,0.12)",
            textAlign: "center",
            whiteSpace: "nowrap",
          }}
        >
          {l.text}
        </div>
      );
    })}
  </div>
);

const Caption: React.FC<{text: string; frame: number; fps: number; delay: number; top: number; color?: string}> = ({
  text,
  frame,
  fps,
  delay,
  top,
  color = INK,
}) => {
  const p = pop(frame, delay, fps);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 46,
        color,
        opacity: frame >= delay ? interpolate(p, [0, 1], [0, 1]) : 0,
        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
      }}
    >
      {text}
    </div>
  );
};

const Phone: React.FC<{children: React.ReactNode; frame: number; fps: number; delay: number}> = ({
  children,
  frame,
  fps,
  delay,
}) => {
  const p = pop(frame, delay, fps);
  return (
    <div
      style={{
        position: "absolute",
        top: 370,
        left: 240,
        width: 600,
        height: 980,
        background: "#FFFFFF",
        borderRadius: 54,
        boxShadow: "0 30px 80px rgba(22,19,14,0.28)",
        border: "10px solid #16130E",
        overflow: "hidden",
        opacity: frame >= delay ? interpolate(p, [0, 1], [0, 1]) : 0,
        transform: `scale(${interpolate(p, [0, 1], [0.92, 1])}) translateY(${interpolate(
          p,
          [0, 1],
          [40, 0]
        )}px)`,
      }}
    >
      <div
        style={{
          height: 96,
          background: "#16130E",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 30px",
        }}
      >
        <Img src={staticFile("logo-black.png")} style={{height: 44, filter: "invert(1)"}} />
      </div>
      <div style={{padding: "26px 28px"}}>{children}</div>
    </div>
  );
};

const Chip: React.FC<{text: string; bg: string; color?: string}> = ({text, bg, color = "#fff"}) => (
  <span
    style={{
      display: "inline-block",
      background: bg,
      color,
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: 34,
      padding: "10px 22px",
      borderRadius: 999,
      margin: "4px 6px",
    }}
  >
    {text}
  </span>
);

const Scene: React.FC<{
  frame: number;
  dur: number;
  bg: string;
  children: React.ReactNode;
}> = ({frame, dur, bg, children}) => (
  <AbsoluteFill style={{background: bg, opacity: fade(frame, dur), fontFamily: FONT}}>
    {children}
  </AbsoluteFill>
);

// --- Overlay hook 0-3 dtk: banner kuning di atas talking head ---
const HookBanner: React.FC<{frame: number; fps: number}> = ({frame, fps}) => {
  const p = pop(frame, 2, fps);
  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: interpolate(p, [0, 1], [0, 1]),
        transform: `scale(${interpolate(p, [0, 1], [0.7, 1])}) rotate(-2deg)`,
      }}
    >
      <div
        style={{
          background: YELLOW,
          border: "6px solid #16130E",
          borderRadius: 24,
          padding: "18px 40px",
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 96,
          color: INK,
          letterSpacing: -2,
          textAlign: "center",
          boxShadow: "0 10px 0 rgba(22,19,14,0.35)",
          lineHeight: 1,
        }}
      >
        BERHENTI
        <span style={{color: MAGENTA}}> SCROLL!</span>
      </div>
      <div
        style={{
          marginTop: 18,
          background: "rgba(22,19,14,0.85)",
          color: "#fff",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 38,
          padding: "10px 28px",
          borderRadius: 999,
          opacity: interpolate(frame, [20, 32], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
        }}
      >
        Clipping dari rumah? Ini caranya.
      </div>
    </div>
  );
};

// --- Chip kata kunci di atas video (mengikuti ucapan) ---
const KeywordChip: React.FC<{text: string; frame: number; fps: number}> = ({text, frame, fps}) => {
  const p = pop(frame, 0, fps);
  return (
    <div
      style={{
        position: "absolute",
        top: 260,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: interpolate(p, [0, 1], [0, 1]),
        transform: `scale(${interpolate(p, [0, 1], [0.6, 1])})`,
      }}
    >
      <div
        style={{
          background: BLUE,
          color: "#fff",
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 72,
          padding: "14px 36px",
          borderRadius: 20,
          letterSpacing: -1,
          boxShadow: "0 8px 0 rgba(22,19,14,0.3)",
          textAlign: "center",
        }}
      >
        {text}
      </div>
    </div>
  );
};

// --- Kartu diagram full-screen (dari v3 scene 3) ---
const DiagramCard: React.FC<{frame: number; fps: number; dur: number}> = ({frame, fps, dur}) => {
  const f = frame;
  const nodePop = (delay: number) => pop(f, delay, fps);
  return (
    <Scene frame={f} dur={dur} bg="#EAF6F1">
      <Stack
        frame={f}
        fps={fps}
        top={240}
        lines={[{text: "CARA KERJANYA", color: INK, size: 84, delay: 2}]}
      />
      <div
        style={{
          position: "absolute",
          top: 370,
          left: 90,
          right: 90,
          height: 580,
          background: "#FFFFFF",
          borderRadius: 36,
          border: "4px solid #16130E",
          boxShadow: "0 18px 0 rgba(22,19,14,0.10)",
          opacity: interpolate(f, [8, 20], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 447,
            top: 50,
            width: 6,
            height: 480,
            background: "#E53935",
            borderRadius: 3,
            transformOrigin: "top",
            transform: `scaleY(${interpolate(f, [70, 95], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})})`,
            opacity: f >= 70 ? 1 : 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 330,
            top: 18,
            width: 240,
            textAlign: "center",
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 36,
            color: "#E53935",
            transform: `rotate(-4deg) scale(${interpolate(nodePop(80), [0, 1], [0.6, 1])})`,
            opacity: f >= 80 ? interpolate(nodePop(80), [0, 1], [0, 1]) : 0,
          }}
        >
          Konten.com
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 215,
            width: 280,
            height: 150,
            background: "#FFF6E9",
            border: "4px solid #16130E",
            borderRadius: "255px 18px 225px 18px/18px 225px 18px 255px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: `rotate(-1.5deg) scale(${interpolate(nodePop(20), [0, 1], [0.6, 1])})`,
            opacity: f >= 20 ? interpolate(nodePop(20), [0, 1], [0, 1]) : 0,
            boxShadow: "4px 6px 0 rgba(22,19,14,0.12)",
          }}
        >
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 58, color: INK}}>BRAND</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: "#555"}}>video panjang</div>
        </div>
        <svg
          width="140"
          height="40"
          viewBox="0 0 140 40"
          style={{
            position: "absolute",
            left: 380,
            top: 270,
            opacity: interpolate(f, [45, 60], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
          }}
        >
          <path d="M 4 20 Q 70 12 118 20" stroke="#16130E" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M 112 8 L 134 20 L 112 32 Z" fill="#16130E" />
        </svg>
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 215,
            width: 300,
            height: 150,
            background: "#FFF6E9",
            border: "4px solid #16130E",
            borderRadius: "18px 225px 18px 255px/255px 18px 225px 18px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transform: `rotate(1.5deg) scale(${interpolate(nodePop(55), [0, 1], [0.6, 1])})`,
            opacity: f >= 55 ? interpolate(nodePop(55), [0, 1], [0, 1]) : 0,
            boxShadow: "4px 6px 0 rgba(22,19,14,0.12)",
          }}
        >
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 54, color: GREEN}}>CLIPPER</div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: "#555"}}>konten pendek</div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1010,
          left: 60,
          right: 60,
          textAlign: "center",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 44,
          color: INK,
          lineHeight: 1.2,
          opacity: interpolate(f, [100, 115], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
        }}
      >
        Brand butuh clipper,
        <br />
        clipper potong konten jadi pendek
      </div>
    </Scene>
  );
};

// --- Kartu demo app full-screen (dari v3 scene 5) ---
const AppCard: React.FC<{frame: number; fps: number; dur: number}> = ({frame, fps, dur}) => {
  const f = frame;
  return (
    <Scene frame={f} dur={dur} bg="#EAF6F1">
      <Stack
        frame={f}
        fps={fps}
        top={250}
        lines={[{text: "APLIKASI KONTEN.COM", color: GREEN, size: 72, delay: 2}]}
      />
      <Phone frame={f} fps={fps} delay={22}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: INK}}>
          Campaign untuk kamu
        </div>
        <div
          style={{
            marginTop: 22,
            background: "#FFF6E9",
            borderRadius: 28,
            padding: "26px 24px",
            border: "3px solid #16130E",
          }}
        >
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 42, color: INK, lineHeight: 1.1}}>
            UGC Aplikasi
            <br />
            Konten.com
          </div>
          <div style={{marginTop: 14}}>
            <Chip text="Quantity" bg={BLUE} />
            <Chip text="TikTok + IG" bg={ORANGE} />
          </div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: "#555", marginTop: 18}}>
            Hadiah campaign
          </div>
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: GREEN, marginTop: 4}}>
            Rp10.000 / video
          </div>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 34, color: "#555", marginTop: 8}}>
            Maks 1 video / clipper
          </div>
          <div style={{marginTop: 18}}>
            <Chip text="✓ Joined" bg={GREEN} />
          </div>
        </div>
        <div
          style={{
            marginTop: 22,
            background: "#EAF6F1",
            borderRadius: 28,
            padding: "22px 24px",
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 36,
            color: INK,
          }}
        >
          Budget tersisa 48% — masih banyak slot
        </div>
      </Phone>
      <Caption text="Pilih campaign, buat video, submit." frame={f} fps={fps} delay={70} top={1440} />
    </Scene>
  );
};

// --- Kartu CTA full-screen (dari v3 scene 9) ---
const CtaCard: React.FC<{frame: number; fps: number; dur: number}> = ({frame, fps, dur}) => {
  const f = frame;
  return (
    <Scene frame={f} dur={dur} bg={YELLOW}>
      <Stack
        frame={f}
        fps={fps}
        top={330}
        lines={[
          {text: "DAFTAR JADI", color: INK, size: 130, delay: 2},
          {text: "CLIPPER", color: MAGENTA, size: 210, delay: 14},
          {text: "DI KONTEN.COM", color: INK, size: 115, delay: 28},
        ]}
      />
      <div
        style={{
          position: "absolute",
          top: 1060,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
          opacity: interpolate(f, [50, 65], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
        }}
      >
        <div
          style={{
            background: INK,
            color: "#fff",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 64,
            padding: "20px 52px",
            borderRadius: 999,
          }}
        >
          LINK DI BIO
        </div>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: BLUE}}>
          konten.com/download
        </div>
        <Img src={staticFile("logo-black.png")} style={{width: 480, marginTop: 10}} />
      </div>
    </Scene>
  );
};

export const KontenVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inRange = (a: number, b: number) => frame >= a * fps && frame < b * fps;
  const local = (a: number) => frame - a * fps;

  const activeChip = T.chips.find((c) => frame >= c.start * fps && frame < c.end * fps);

  return (
    <AbsoluteFill style={{background: "#000", fontFamily: FONT}}>
      {/* Lapis dasar: video referensi FULL (1080x1920, 30fps) */}
      <OffthreadVideo
        src={staticFile("ref-video.mp4")}
        muted
        style={{width: "100%", height: "100%", objectFit: "cover"}}
      />

      {/* Overlay hook 0-3 dtk */}
      {inRange(T.hook[0], T.hook[1]) && <HookBanner frame={local(T.hook[0])} fps={fps} />}

      {/* Chip kata kunci mengikuti ucapan (hanya saat video terlihat) */}
      {activeChip &&
        !inRange(T.diagram[0], T.diagram[1]) &&
        !inRange(T.app[0], T.app[1]) &&
        !inRange(T.cta[0], T.cta[1]) && (
          <KeywordChip text={activeChip.text} frame={local(activeChip.start)} fps={fps} />
        )}

      {/* Kartu diagram full-screen (voice menjelaskan "apa itu Konten.com") */}
      {inRange(T.diagram[0], T.diagram[1]) && (
        <DiagramCard frame={local(T.diagram[0])} fps={fps} dur={(T.diagram[1] - T.diagram[0]) * fps} />
      )}

      {/* Kartu demo app full-screen (voice menyebut homepage/screen konten.com) */}
      {inRange(T.app[0], T.app[1]) && (
        <AppCard frame={local(T.app[0])} fps={fps} dur={(T.app[1] - T.app[0]) * fps} />
      )}

      {/* Kartu CTA full-screen (voice akhir: "link konten.com di deskripsi") */}
      {inRange(T.cta[0], T.cta[1]) && (
        <CtaCard frame={local(T.cta[0])} fps={fps} dur={(T.cta[1] - T.cta[0]) * fps} />
      )}
    </AbsoluteFill>
  );
};
