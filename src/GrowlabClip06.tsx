// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — KLIP 06.
// SATU segmen kontinu 2414.48-2436.38 sumber (21.9 dtk) + kartu CTA 3 dtk
// = 747 frame (24.9 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// Segmen BERBEDA dari klip 01 (2027.72-2081.30), klip 02 (2331.9-2365.3),
// klip 03 (2081.4-2117.6), klip 04 (2254.0-2288.0), klip 05 (2301.68-2330.1)
// — tidak tumpang tindih. Momen nasihat: "Jangan berharap kaya cepet dari
// bisnis itu sih. Jadi kenapa? Karena saat kamu berpikir bisnis itu bisa
// bikin kamu kaya cepet... Itu kemungkinan besar akan berakhir endingnya
// kurang bagus biasanya. Jadi ini memang dari pengamanku sendiri. Lu bikin
// kaya cepet dari bisnis itu sih."
// ATURAN SUBTITLE (Kondo, 10 Des 05:10 WIB):
// - TANPA UI: tidak ada chip/kotak/bar di subtitle. Subtitle saja, bersih.
// - DIBAKAR KATA-PER-KATA: SATU KATA di layar dalam satu waktu.
// - Font Montserrat Black (900), besar, putih + outline hitam tebal.
// Gaya referensi: hook dari momen ucapan (bukan animasi), branding Growlab,
// kartu CTA akhir. Brief menang bila bentrok: tanpa animasi hook, tanpa mix
// klip, tanpa efek mengganggu pembicaraan, audio asli podcast.
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClip06Test (300f, showCta=false) + GrowlabClip06 (747f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./growlabCaptions06";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";

export const SEG_SECONDS = 21.9;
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
  // Faktor 0.95 (bukan 0.68): Montserrat Black kapital lebar — "KEMUNGKINAN"
  // 10 huruf di 132px meluber ke tepi frame (f390 v1). Dengan 0.95, kata
  // 10 huruf jadi ~105px dan muat dengan margin.
  const fs = Math.max(
    72,
    Math.min(132, Math.floor(1000 / (word.w.length * 0.95))),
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
// Semua grafik SVG murni (pelajaran klip 05: garis div rotate berantakan,
// centang clip-path terlihat seperti X — SVG andal).
type GraphicKind = "rich" | "shop" | "down" | "eye" | "warn";
type Graphic = {start: number; end: number; kind: GraphicKind};
const GRAPHICS: Graphic[] = [
  // "JANGAN BERHARAP KAYA CEPET DARI BISNIS ITU SIH" (0.00-2.80) -> koin + panah naik cepat
  {start: 0.0, end: 2.8, kind: "rich"},
  // "BISNIS ITU BISA BIKIN KAMU KAYA CEPET" (5.10-8.02) -> toko + koin
  {start: 5.1, end: 8.02, kind: "shop"},
  // "ITU KEMUNGKINAN BESAR AKAN BERAKHIR ENDINGNYA KURANG BAGUS" (12.30-16.34) -> grafik turun
  {start: 12.3, end: 16.34, kind: "down"},
  // "JADI INI MEMANG DARI PENGAMANKU SENDIRI" (16.80-18.72) -> mata (pengamatan)
  {start: 16.8, end: 18.72, kind: "eye"},
  // "LU BIKIN KAYA CEPET DARI BISNIS ITU SIH" (20.36-21.90) -> segitiga peringatan
  {start: 20.36, end: 21.9, kind: "warn"},
];

// Kaya cepet: koin + panah naik tajam.
const RichArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <polyline points="18,158 78,108 118,132 198,38" fill="none" stroke="#2B9E4B" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="198,38 168,42 196,70" fill="#2B9E4B" />
    <circle cx="52" cy="142" r="34" fill="#F6C453" stroke="#16130E" strokeWidth="5" />
    <text x="52" y="155" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="38" fill="#16130E">$</text>
  </svg>
);

// Bisnis + kaya: toko kecil + koin.
const ShopArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <rect x="28" y="18" width="128" height="30" rx="8" fill="#E63946" />
    <rect x="28" y="48" width="128" height="122" fill="#FFF6E9" stroke="#16130E" strokeWidth="6" />
    <rect x="84" y="104" width="40" height="66" rx="6" fill="#2B3FE0" />
    <rect x="44" y="70" width="26" height="26" rx="4" fill="#7EC8F2" />
    <rect x="116" y="70" width="26" height="26" rx="4" fill="#7EC8F2" />
    <circle cx="178" cy="142" r="32" fill="#F6C453" stroke="#16130E" strokeWidth="5" />
    <text x="178" y="155" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="36" fill="#16130E">$</text>
  </svg>
);

// Ending kurang bagus: grafik turun merah.
const DownArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <polyline points="18,42 78,92 118,68 198,162" fill="none" stroke="#E63946" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="198,162 168,158 196,130" fill="#E63946" />
    <circle cx="178" cy="42" r="26" fill="#E63946" stroke="#16130E" strokeWidth="5" />
    <text x="178" y="53" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="30" fill="#FFFFFF">!</text>
  </svg>
);

// Pengamatan sendiri: mata.
const EyeArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <path d="M14,95 C60,30 160,30 206,95 C160,160 60,160 14,95 Z" fill="#FFFFFF" stroke="#16130E" strokeWidth="6" />
    <circle cx="110" cy="95" r="38" fill="#2B3FE0" />
    <circle cx="110" cy="95" r="17" fill="#16130E" />
    <circle cx="122" cy="83" r="8" fill="#FFFFFF" />
  </svg>
);

// Peringatan ulang: segitiga + tanda seru.
const WarnArt: React.FC = () => (
  <svg width="200" height="190" viewBox="0 0 200 190">
    <path d="M100,10 L190,168 L10,168 Z" fill="#F6C453" stroke="#16130E" strokeWidth="6" strokeLinejoin="round" />
    <rect x="90" y="66" width="20" height="58" rx="10" fill="#16130E" />
    <circle cx="100" cy="146" r="12" fill="#16130E" />
  </svg>
);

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
      {g.kind === "rich" && <RichArt />}
      {g.kind === "shop" && <ShopArt />}
      {g.kind === "down" && <DownArt />}
      {g.kind === "eye" && <EyeArt />}
      {g.kind === "warn" && <WarnArt />}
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

export const GrowlabClip06: React.FC<{showCta?: boolean}> = ({showCta = true}) => {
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
