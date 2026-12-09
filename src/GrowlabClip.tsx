// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — clipping GROWTALK #16.
// SATU segmen kontinu 2027.72-2081.30 sumber (53.58 dtk) + kartu CTA 3 dtk
// = 1698 frame (56.6 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// ATURAN SUBTITLE (Kondo, 10 Des 05:10 WIB — koreksi atas test 10 detik):
// - TANPA UI: tidak ada chip/kotak/bar di subtitle. Subtitle saja, bersih.
// - DIBAKAR KATA-PER-KATA: SATU KATA di layar dalam satu waktu.
// - Font Montserrat Black (900), besar, putih + outline hitam tebal, kontras jelas.
// Gaya referensi: hook dari momen ucapan (bukan animasi), branding Growlab,
// kartu CTA akhir. Brief menang bila bentrok: tanpa animasi hook, tanpa mix
// klip, tanpa efek mengganggu pembicaraan, audio asli podcast.
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClipTest (300f, showCta=false) + GrowlabClip (1698f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./growlabCaptions";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";

export const SEG_SECONDS = 53.58;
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

export const GrowlabClip: React.FC<{showCta?: boolean}> = ({showCta = true}) => {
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
      {!inCta && <OneWordCaption t={t} />}
      {inCta && <CtaCard />}
    </AbsoluteFill>
  );
};
