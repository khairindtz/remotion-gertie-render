// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — KLIP 04.
// SATU segmen kontinu 2254.0-2288.0 sumber (34.0 dtk) + kartu CTA 3 dtk
// = 1110 frame (37.0 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// Segmen BERBEDA dari klip 01 (2027.72-2081.30), klip 02 (2331.9-2365.3),
// dan klip 03 (2081.4-2117.6) — tidak tumpang tindih. Momen mentor:
// "Dia ngomong gini. Jo, instead of kamu nguasain satu pasar, ya
// bagi-bagi kuenya aja... makin banyak kompetisi, marketnya berkembang...
// makin banyak orang yang jual donut... itulah goalku 93 Akademi".
// ATURAN SUBTITLE (Kondo, 10 Des 05:10 WIB):
// - TANPA UI: tidak ada chip/kotak/bar di subtitle. Subtitle saja, bersih.
// - DIBAKAR KATA-PER-KATA: SATU KATA di layar dalam satu waktu.
// - Font Montserrat Black (900), besar, putih + outline hitam tebal.
// Gaya referensi: hook dari momen ucapan (bukan animasi), branding Growlab,
// kartu CTA akhir. Brief menang bila bentrok: tanpa animasi hook, tanpa mix
// klip, tanpa efek mengganggu pembicaraan, audio asli podcast.
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClip04Test (300f, showCta=false) + GrowlabClip04 (1110f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./growlabCaptions04";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";

export const SEG_SECONDS = 34.0;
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
type GraphicKind = "pie" | "chart" | "tendons" | "target";
type Graphic = {start: number; end: number; kind: GraphicKind};
const GRAPHICS: Graphic[] = [
  // "YA BAGI-BAGI KUENYA AJA ... DENGAN CARA KAMU BAGI-BAGI KUENYA" (4.0-7.9) -> kue dibagi (pie)
  {start: 4.0, end: 7.9, kind: "pie"},
  // "MAKIN BANYAK KOMPETISI, MARKETNYA BERKEMBANG" (9.78-15.8) -> grafik batang naik
  {start: 9.78, end: 15.8, kind: "chart"},
  // "MAKIN BANYAK ORANG YANG JUAL DONUT" (19.8-26.08) -> 10 donat mini
  {start: 19.8, end: 26.08, kind: "tendons"},
  // "ITULAH GOALKU 93 AKADEMI ITU SEBENERNYA DI SANA" (31.72-34.0) -> sasaran/target
  {start: 31.72, end: 34.0, kind: "target"},
];

// Kue yang dibagi-bagi (pie): lingkaran kue + garis pembagi irisan.
const PieArt: React.FC = () => {
  const dividers = [0, 72, 144, 216, 288];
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
          backgroundColor: "#D98E32",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 16,
          top: 16,
          width: 168,
          height: 168,
          borderRadius: "50%",
          backgroundColor: "#F6C453",
        }}
      />
      {dividers.map((deg) => (
        <div
          key={deg}
          style={{
            position: "absolute",
            left: 98,
            top: 16,
            width: 4,
            height: 84,
            backgroundColor: "#FFFFFF",
            borderRadius: 2,
            transformOrigin: "50% 100%",
            transform: `rotate(${deg}deg)`,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 86,
          top: 86,
          width: 28,
          height: 28,
          borderRadius: "50%",
          backgroundColor: "#E63946",
        }}
      />
    </div>
  );
};

// Sasaran / target (goalku): lingkaran konsentris + anak panah.
const TargetArt: React.FC = () => (
  <div style={{position: "relative", width: 200, height: 200}}>
    <div
      style={{
        position: "absolute",
        left: 10,
        top: 10,
        width: 180,
        height: 180,
        borderRadius: "50%",
        backgroundColor: "#E63946",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 40,
        top: 40,
        width: 120,
        height: 120,
        borderRadius: "50%",
        backgroundColor: "#FFFFFF",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 70,
        width: 60,
        height: 60,
        borderRadius: "50%",
        backgroundColor: "#E63946",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 92,
        top: 92,
        width: 16,
        height: 16,
        borderRadius: "50%",
        backgroundColor: "#FFC93C",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 128,
        top: 28,
        width: 10,
        height: 90,
        backgroundColor: "#16130E",
        borderRadius: 5,
        transform: "rotate(45deg)",
        transformOrigin: "50% 100%",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 150,
        top: 6,
        width: 0,
        height: 0,
        borderLeft: "16px solid transparent",
        borderRight: "16px solid transparent",
        borderBottom: "26px solid #16130E",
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
      {g.kind === "pie" && <PieArt />}
      {g.kind === "chart" && <ChartArt />}
      {g.kind === "tendons" && <TenDonutsArt />}
      {g.kind === "target" && <TargetArt />}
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

export const GrowlabClip04: React.FC<{showCta?: boolean}> = ({showCta = true}) => {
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
