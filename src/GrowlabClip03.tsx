// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — KLIP 03.
// SATU segmen kontinu 2081.4-2117.6 sumber (36.2 dtk) + kartu CTA 3 dtk
// = 1176 frame (39.2 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// Segmen BERBEDA dari klip 01 (2027.72-2081.30) dan klip 02 (2331.9-2365.3)
// — tidak tumpang tindih. Kelanjutan langsung klip 01: "gak pernah takut
// share resep... yang paling berharga bukan resepnya, tapi value of the
// company... 10 bisnis bikin donut yang sama, belum tentu lakunya sama...
// trust dibangun bertahun-tahun".
// ATURAN SUBTITLE (Kondo, 10 Des 05:10 WIB):
// - TANPA UI: tidak ada chip/kotak/bar di subtitle. Subtitle saja, bersih.
// - DIBAKAR KATA-PER-KATA: SATU KATA di layar dalam satu waktu.
// - Font Montserrat Black (900), besar, putih + outline hitam tebal.
// Gaya referensi: hook dari momen ucapan (bukan animasi), branding Growlab,
// kartu CTA akhir. Brief menang bila bentrok: tanpa animasi hook, tanpa mix
// klip, tanpa efek mengganggu pembicaraan, audio asli podcast.
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClip03Test (300f, showCta=false) + GrowlabClip03 (1176f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./growlabCaptions03";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";

export const SEG_SECONDS = 36.2;
export const CTA_SECONDS = 3;

type FlatWord = {s: number; e: number; w: string};
// Semua kata segmen, diratakan (clip-relative, detik). Kata tampil dari
// awal diucapkan sampai kata berikutnya mulai — jadi selalu SATU kata.
const WORDS: FlatWord[] = CAPTIONS.flatMap((seg) =>
  seg.lines.flat().map((w) => ({s: w.s, e: w.e, w: w.w.trim()})),
);

function activeWord(t: number): FlatWord | null {
  for (let i = 0; i < WORDS.length; i++) {
    const w = WORDS[i];
    const next = WORDS[i + 1];
    const end = next ? next.s : w.e + 0.15;
    if (t >= w.s && t < end) return w;
  }
  return null;
}

// Satu kata besar di tengah bawah, tanpa latar/chip/pill — teks saja.
// Kata muncul INSTAN ukuran penuh (tanpa animasi pop: kata hanya hidup
// 0,1-0,5 dtk, animasi apa pun membuatnya kecil di sebagian besar waktu).
const OneWordCaption: React.FC<{t: number}> = ({t}) => {
  const word = activeWord(t);
  if (!word) return null;
  // Ukuran menyesuaikan panjang kata supaya satu kata selalu muat satu baris.
  const fs = Math.max(
    72,
    Math.min(132, Math.floor(1000 / (word.w.length * 0.68))),
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        bottom: 430,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: fs,
          lineHeight: 1.05,
          color: "#FFFFFF",
          textAlign: "center",
          whiteSpace: "nowrap",
          textShadow:
            "0 4px 0 #000000, 3px 0 0 #000000, -3px 0 0 #000000, 0 -3px 0 #000000, 0 3px 0 #000000, 2px 3px 0 #000000, -2px 3px 0 #000000, 2px -3px 0 #000000, -2px -3px 0 #000000, 0 0 26px rgba(0,0,0,0.55)",
        }}
      >
        {word.w}
      </span>
    </div>
  );
};

// GRAFIK ANALOGI (Kondo, 10 Des 05:21 WIB — "harus ada remotion grafik,
// sesuai obrolan dan bagus"): ilustrasi GAMBAR yang menggambarkan apa yang
// dibicarakan pada momen itu. BUKAN UI subtitle: tanpa teks/chip, tidak di
// atas kepala, tidak menutupi wajah — kartu stiker kecil di pojok kanan atas
// (area dinding kosong, jauh dari wajah), muncul/hilang dengan fade halus.
type GraphicKind = "donut" | "gem" | "tendons" | "chart";
type Graphic = {start: number; end: number; kind: GraphicKind};
const GRAPHICS: Graphic[] = [
  // "UNTUK ... SHARE RESEP ATAU APAPUN" (0.0-2.94) -> donat (resep 93 Donat)
  {start: 0.0, end: 2.94, kind: "donut"},
  // "TAPI VALUE OF THE COMPANY-NYA" (5.38-8.16) -> berlian emas (value)
  {start: 5.38, end: 8.16, kind: "gem"},
  // "10 BISNIS BIKIN DONUT YANG SAMA ... BELUM ITU LAKUNYA SAMA" (27.64-30.1) -> 10 donat mini
  {start: 27.64, end: 30.1, kind: "tendons"},
  // "KARENA TRUSTNYA TUH GAK DIBANGUN ... DIBANGUNNYA PASTI BERTAHUN-TAHUN" (30.74-36.2) -> grafik batang naik
  {start: 30.74, end: 36.2, kind: "chart"},
];

// Donat gambar: adonan + frosting pink + meses + lubang tengah.
const DonutArt: React.FC = () => {
  const sprinkles = [
    {top: 52, left: 62, r: 30, c: "#FFFFFF"},
    {top: 44, left: 108, r: -25, c: "#FFE066"},
    {top: 78, left: 42, r: 65, c: "#7EC8F2"},
    {top: 96, left: 138, r: 15, c: "#FFFFFF"},
    {top: 62, left: 140, r: 80, c: "#FFE066"},
    {top: 108, left: 76, r: -50, c: "#7EC8F2"},
  ];
  return (
    <div style={{position: "relative", width: 200, height: 200}}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 200,
          height: 200,
          borderRadius: "50%",
          backgroundColor: "#E9B872",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 14,
          top: 8,
          width: 172,
          height: 172,
          borderRadius: "50% 50% 48% 52% / 56% 54% 46% 44%",
          backgroundColor: "#F27EA9",
        }}
      />
      {sprinkles.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            width: 22,
            height: 8,
            borderRadius: 4,
            backgroundColor: s.c,
            transform: `rotate(${s.r}deg)`,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 72,
          width: 56,
          height: 56,
          borderRadius: "50%",
          backgroundColor: "#FFFFFF",
          boxShadow: "inset 0 0 0 6px #E9B872",
        }}
      />
    </div>
  );
};

// Berlian emas (value of the company — hal paling berharga).
// Belah ketupat klasik: faset atas terang + badan emas + kilau putih.
const GemArt: React.FC = () => (
  <div style={{position: "relative", width: 210, height: 180}}>
    <div
      style={{
        position: "absolute",
        left: 25,
        top: 30,
        width: 160,
        height: 130,
        backgroundColor: "#FFC93C",
        clipPath: "polygon(50% 0%, 100% 30%, 50% 100%, 0% 30%)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 25,
        top: 30,
        width: 160,
        height: 130,
        backgroundColor: "#FFE066",
        clipPath: "polygon(50% 0%, 100% 30%, 50% 52%, 0% 30%)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 25,
        top: 30,
        width: 160,
        height: 130,
        backgroundColor: "#E8A90C",
        clipPath: "polygon(50% 52%, 100% 30%, 50% 100%)",
        opacity: 0.55,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 88,
        top: 62,
        width: 34,
        height: 34,
        backgroundColor: "#FFFFFF",
        opacity: 0.9,
        transform: "rotate(45deg)",
      }}
    />
  </div>
);

// 10 donat mini (2 baris x 5) — "10 bisnis bikin donut yang sama".
const TenDonutsArt: React.FC = () => {
  const colors = ["#F27EA9", "#7EC8F2", "#FFE066", "#A78BFA", "#7ED491"];
  const donuts = Array.from({length: 10}, (_, i) => ({
    row: Math.floor(i / 5),
    col: i % 5,
    c: colors[i % colors.length],
  }));
  return (
    <div
      style={{
        position: "relative",
        width: 230,
        height: 150,
        display: "flex",
        flexWrap: "wrap",
        alignContent: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      {donuts.map((d, i) => (
        <div key={i} style={{position: "relative", width: 34, height: 34}}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 34,
              height: 34,
              borderRadius: "50%",
              backgroundColor: "#E9B872",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 3,
              top: 2,
              width: 28,
              height: 28,
              borderRadius: "50%",
              backgroundColor: d.c,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 12,
              top: 12,
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#FFFFFF",
            }}
          />
        </div>
      ))}
    </div>
  );
};

// Grafik batang naik (trust yang semakin besar).
const ChartArt: React.FC = () => {
  const bars = [
    {h: 62, c: "#AEBDF5"},
    {h: 108, c: "#6E86EE"},
    {h: 158, c: "#2B3FE0"},
  ];
  return (
    <div
      style={{
        position: "relative",
        width: 210,
        height: 180,
        display: "flex",
        alignItems: "flex-end",
        gap: 22,
        padding: "0 10px",
        borderBottom: "8px solid #16130E",
      }}
    >
      {bars.map((b, i) => (
        <div
          key={i}
          style={{
            width: 48,
            height: b.h,
            borderRadius: "12px 12px 0 0",
            backgroundColor: b.c,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          right: 6,
          top: -6,
          width: 0,
          height: 0,
          borderLeft: "18px solid transparent",
          borderRight: "18px solid transparent",
          borderBottom: "30px solid #2B9E4B",
        }}
      />
    </div>
  );
};

const AnalogyGraphic: React.FC<{t: number}> = ({t}) => {
  const g = GRAPHICS.find((x) => t >= x.start && t <= x.end);
  if (!g) return null;
  const fadeIn = interpolate(t, [g.start, g.start + 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(t, [g.end - 0.3, g.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(t, [g.start, g.start + 0.4], [0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        right: 44,
        top: 200,
        width: 280,
        height: 280,
        backgroundColor: "#FFFFFF",
        borderRadius: 30,
        boxShadow: "0 12px 34px rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: Math.min(fadeIn, fadeOut),
        transform: `scale(${scale})`,
      }}
    >
      {g.kind === "donut" && <DonutArt />}
      {g.kind === "gem" && <GemArt />}
      {g.kind === "tendons" && <TenDonutsArt />}
      {g.kind === "chart" && <ChartArt />}
    </div>
  );
};

const Branding: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 40,
      top: 84,
      backgroundColor: "rgba(0,0,0,0.55)",
      borderRadius: 999,
      padding: "10px 22px",
    }}
  >
    <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: "#FFFFFF", letterSpacing: 1}}>
      GROWTALK #16 &nbsp;•&nbsp; GROWLAB
    </span>
  </div>
);

const CtaCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const ctaStart = durationInFrames - CTA_SECONDS * fps;
  const fade = interpolate(frame - ctaStart, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rise = interpolate(frame - ctaStart, [0, 18], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: CREAM,
        alignItems: "center",
        justifyContent: "center",
        opacity: fade,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          padding: "0 80px",
          transform: `translateY(${rise}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: 3,
            color: BLUE,
          }}
        >
          GROWTALK • GROWLAB
        </span>
        <span
          style={{
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 74,
            lineHeight: 1.18,
            color: INK,
            textAlign: "center",
          }}
        >
          Cari tahu strategi lainnya di Podcast Growlab Official sekarang!
        </span>
        <span
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 36,
            color: "#55504A",
            textAlign: "center",
          }}
        >
          Full episode → YouTube Growlab
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const GrowlabClip03: React.FC<{showCta?: boolean}> = ({showCta = true}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;
  const ctaStartFrame = durationInFrames - CTA_SECONDS * fps;
  const inCta = showCta && frame >= ctaStartFrame;
  return (
    <AbsoluteFill style={{backgroundColor: "#000000"}}>
      {!inCta && (
        <OffthreadVideo
          src={staticFile("growtalk-clip.mp4")}
          muted
          style={{width: "100%", height: "100%", objectFit: "cover"}}
        />
      )}
      {!inCta && <Branding />}
      {!inCta && <AnalogyGraphic t={t} />}
      {!inCta && <OneWordCaption t={t} />}
      {inCta && <CtaCard />}
    </AbsoluteFill>
  );
};
