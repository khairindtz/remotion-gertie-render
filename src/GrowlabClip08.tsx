// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — KLIP 08.
// SATU segmen kontinu 2193.98-2248.06 sumber (54.13 dtk) + kartu CTA 3 dtk
// = 1714 frame (57.13 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// Segmen BERBEDA dari klip 01 (2027.72-2081.30), klip 02 (2331.9-2365.3),
// klip 03 (2081.4-2117.6), klip 04 (2254.0-2288.0), klip 05 (2301.68-2330.1),
// klip 06 (2414.48-2436.38), klip 07 (2438.70-2490.00) — tidak tumpang
// tindih. Momen cerita: scaling di bisnis F&B mentok-mentok di buka cabang
// lebih banyak — it means lebih pusing lagi. Sebenarnya aku mencari suatu
// bisnis model yang bisnisnya aku bisa scalingnya lebih mudah dari ini.
// Sebenarnya aku go into 93 Akademi — bisnis online yang jasa; murid kita
// sekarang kurang lebih ada 300an, all across Indonesia, dari Papua,
// Kalimantan banyak. Kita ngajarin semua yang kita jual; kita resepnya
// 93 donut, literally sama, yang ngajar tuh aku kadang atau kadang mama.
// Salah satu misi ku: aku bukan typical bisnis owner yang mau monopoli pasar.
// ATURAN SUBTITLE (Kondo, 10 Des 05:10 WIB):
// - TANPA UI: tidak ada chip/kotak/bar di subtitle. Subtitle saja, bersih.
// - DIBAKAR KATA-PER-KATA: SATU KATA di layar dalam satu waktu.
// - Font Montserrat Black (900), besar, putih + outline hitam tebal.
// Gaya referensi: hook dari momen ucapan (bukan animasi), branding Growlab,
// kartu CTA akhir. Brief menang bila bentrok: tanpa animasi hook, tanpa mix
// klip, tanpa efek mengganggu pembicaraan, audio asli podcast.
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClip08Test (300f, showCta=false) + GrowlabClip08 (1714f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./growlabCaptions08";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";

export const SEG_SECONDS = 54.13;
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
  // Faktor 0.95 (pelajaran klip 06): Montserrat Black kapital lebar — kata
  // 10 huruf di 132px meluber ke tepi frame. Batas bawah 56 (bukan 72):
  // kata terpanjang klip 08 "MENTOK-MENTOK" 13 huruf butuh ~80px
  // supaya muat (13*0.95*80 = 988px < 1000px); di 87px akan meluber.
  const fs = Math.max(
    56,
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
type GraphicKind =
  | "scale"
  | "mystery"
  | "cap"
  | "laptop"
  | "students"
  | "map"
  | "donut"
  | "teach"
  | "share";
type Graphic = {start: number; end: number; kind: GraphicKind};
const GRAPHICS: Graphic[] = [
  // "SCALING DI BISNIS F&B YA MENTOK-MENTOK DI BUKA CABANG ... IT MEANS LEBIH PUSING LAGI" (0.00-6.76) -> cabang/scaling
  {start: 0.0, end: 6.76, kind: "scale"},
  // "SEBENARNYA AKU MENCARI SUATU BISNIS MODEL ... SCALINGNYA LEBIH MUDAH DARI INI" (7.16-12.78) -> mencari
  {start: 7.16, end: 12.78, kind: "mystery"},
  // "SEBENARNYA AKU GO INTO 93 AKADEMI" (13.00-15.62) -> akademi/toga
  {start: 13.0, end: 15.62, kind: "cap"},
  // "WHICH ITU ADALAH ... BISNIS ONLINE YANG JASA" (15.62-20.10) -> bisnis online
  {start: 15.62, end: 20.1, kind: "laptop"},
  // "JADI AKU MEMANG MURID KITA SEKARANG KURANG LEBIH ADA 300AN MURID" (20.28-29.12) -> 300 murid
  {start: 20.28, end: 29.12, kind: "students"},
  // "ACROSS INDONESIA ADA YANG DARI PAPUA, KALIMANTAN BANYAK ... KITA NGAJARIN" (29.12-34.52) -> peta Indonesia
  {start: 29.12, end: 34.52, kind: "map"},
  // "SEMUA YANG KITA JUAL ... KITA RESEPNYA 93 DONUT" (34.52-38.70) -> donat/resep
  {start: 34.52, end: 38.7, kind: "donut"},
  // "LITERALLY SAMA DAN YANG NGAJAR TUH AKU KADANG ATAU KADANG MAMA" (38.76-45.04) -> mengajar
  {start: 38.76, end: 45.04, kind: "teach"},
  // "SALAH SATU MISI KU ... AKU BUKAN TYPICAL BISNIS OWNER YANG MAU MEMONOPOLI PASAR" (45.04-54.06) -> berbagi pasar
  {start: 45.04, end: 54.06, kind: "share"},
];

// Scaling / cabang: satu toko bercabang jadi tiga panah naik.
const ScaleArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <polyline points="110,168 110,108" fill="none" stroke="#2B9E4B" strokeWidth="10" strokeLinecap="round" />
    <polyline points="110,108 52,58" fill="none" stroke="#2B9E4B" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    <polyline points="110,108 110,44" fill="none" stroke="#2B3FE0" strokeWidth="10" strokeLinecap="round" />
    <polyline points="110,108 168,58" fill="none" stroke="#2B9E4B" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="52,58 40,76 66,74" fill="#2B9E4B" />
    <polygon points="110,44 96,64 124,64" fill="#2B3FE0" />
    <polygon points="168,58 154,76 180,74" fill="#2B9E4B" />
    <rect x="86" y="140" width="48" height="34" rx="6" fill="#E63946" stroke="#16130E" strokeWidth="5" />
  </svg>
);

// Mencari model bisnis: kaca pembesar + tanda tanya.
const MysteryArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="102" cy="82" r="58" fill="#FFFFFF" stroke="#16130E" strokeWidth="7" />
    <line x1="144" y1="124" x2="182" y2="164" stroke="#16130E" strokeWidth="14" strokeLinecap="round" />
    <text x="102" y="106" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="72" fill="#2B3FE0">?</text>
  </svg>
);

// 93 Akademi: toga wisuda.
const CapArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <polygon points="110,28 204,72 110,116 16,72" fill="#16130E" />
    <path d="M66,100 L66,142 Q110,160 154,142 L154,100 Q110,118 66,100 Z" fill="#2B3FE0" stroke="#16130E" strokeWidth="5" />
    <line x1="204" y1="72" x2="204" y2="128" stroke="#F6C453" strokeWidth="6" strokeLinecap="round" />
    <circle cx="204" cy="138" r="10" fill="#F6C453" stroke="#16130E" strokeWidth="4" />
    <rect x="98" y="150" width="24" height="14" rx="4" fill="#F6C453" stroke="#16130E" strokeWidth="4" />
  </svg>
);

// Bisnis online: laptop + globe.
const LaptopArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <rect x="34" y="30" width="152" height="106" rx="10" fill="#FFFFFF" stroke="#16130E" strokeWidth="6" />
    <circle cx="110" cy="83" r="34" fill="#7EC8F2" stroke="#16130E" strokeWidth="5" />
    <ellipse cx="110" cy="83" rx="14" ry="34" fill="none" stroke="#16130E" strokeWidth="4" />
    <line x1="78" y1="83" x2="142" y2="83" stroke="#16130E" strokeWidth="4" />
    <rect x="22" y="136" width="176" height="16" rx="8" fill="#2B3FE0" stroke="#16130E" strokeWidth="5" />
    <rect x="92" y="152" width="36" height="10" rx="5" fill="#B9B2A6" />
  </svg>
);

// 300 murid: tiga orang + angka 300.
const StudentsArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="62" cy="62" r="20" fill="#F6C453" stroke="#16130E" strokeWidth="5" />
    <path d="M30,118 Q62,88 94,118 L94,128 L30,128 Z" fill="#2B3FE0" stroke="#16130E" strokeWidth="5" />
    <circle cx="110" cy="52" r="22" fill="#F472B6" stroke="#16130E" strokeWidth="5" />
    <path d="M74,118 Q110,84 146,118 L146,128 L74,128 Z" fill="#E63946" stroke="#16130E" strokeWidth="5" />
    <circle cx="158" cy="62" r="20" fill="#7EC8F2" stroke="#16130E" strokeWidth="5" />
    <path d="M126,118 Q158,88 190,118 L190,128 L126,128 Z" fill="#2B9E4B" stroke="#16130E" strokeWidth="5" />
    <text x="110" y="180" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="52" fill="#16130E">300</text>
  </svg>
);

// Dari Papua & Kalimantan: pin peta + ID.
const MapArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <path d="M110,18 C72,18 44,48 44,84 C44,124 110,172 110,172 C110,172 176,124 176,84 C176,48 148,18 110,18 Z" fill="#E63946" stroke="#16130E" strokeWidth="6" />
    <circle cx="110" cy="84" r="34" fill="#FFFFFF" stroke="#16130E" strokeWidth="5" />
    <text x="110" y="98" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="34" fill="#16130E">ID</text>
    <circle cx="52" cy="160" r="8" fill="#2B9E4B" />
    <circle cx="168" cy="160" r="8" fill="#2B3FE0" />
  </svg>
);

// Donat 93 Donuts: donat pink + taburan.
const DonutArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="110" cy="95" r="78" fill="#F2A93B" stroke="#16130E" strokeWidth="6" />
    <path d="M110,17 C150,17 182,48 186,88 C186,92 182,96 176,94 C170,92 168,86 162,88 C156,90 156,98 148,98 C140,98 140,90 132,90 C124,90 124,98 116,98 C108,98 108,90 100,90 C92,90 92,98 84,98 C76,98 76,90 68,90 C60,90 60,98 52,98 C44,98 44,90 38,88 C32,86 30,92 34,96 C38,100 34,104 30,102 C26,100 24,96 26,90 C34,48 70,17 110,17 Z" fill="#F472B6" stroke="#16130E" strokeWidth="5" />
    <circle cx="110" cy="95" r="28" fill="#FFF6E9" stroke="#16130E" strokeWidth="6" />
    <rect x="62" y="52" width="18" height="7" rx="3.5" fill="#FFFFFF" transform="rotate(24 71 55)" />
    <rect x="140" y="44" width="18" height="7" rx="3.5" fill="#7EC8F2" transform="rotate(-18 149 47)" />
    <rect x="158" y="128" width="18" height="7" rx="3.5" fill="#FFFFFF" transform="rotate(40 167 131)" />
    <rect x="48" y="128" width="18" height="7" rx="3.5" fill="#2B9E4B" transform="rotate(-30 57 131)" />
    <rect x="100" y="34" width="18" height="7" rx="3.5" fill="#F6C453" transform="rotate(8 109 37)" />
  </svg>
);

// Mengajar: buku terbuka.
const TeachArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <path d="M110,52 Q72,30 34,44 L34,146 Q72,132 110,154 Q148,132 186,146 L186,44 Q148,30 110,52 Z" fill="#FFFFFF" stroke="#16130E" strokeWidth="6" strokeLinejoin="round" />
    <line x1="110" y1="52" x2="110" y2="154" stroke="#16130E" strokeWidth="5" />
    <line x1="50" y1="72" x2="94" y2="62" stroke="#2B3FE0" strokeWidth="6" strokeLinecap="round" />
    <line x1="50" y1="96" x2="94" y2="86" stroke="#B9B2A6" strokeWidth="6" strokeLinecap="round" />
    <line x1="126" y1="62" x2="170" y2="72" stroke="#2B9E4B" strokeWidth="6" strokeLinecap="round" />
    <line x1="126" y1="86" x2="170" y2="96" stroke="#B9B2A6" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// Bukan monopoli: kue pasar dibagi tiga.
const ShareArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="110" cy="95" r="76" fill="#F6C453" stroke="#16130E" strokeWidth="6" />
    <path d="M110,95 L110,19 A76,76 0 0 1 176,133 Z" fill="#2B9E4B" stroke="#16130E" strokeWidth="5" />
    <path d="M110,95 L176,133 A76,76 0 0 1 44,133 Z" fill="#2B3FE0" stroke="#16130E" strokeWidth="5" />
    <line x1="110" y1="95" x2="110" y2="19" stroke="#16130E" strokeWidth="5" />
    <line x1="110" y1="95" x2="176" y2="133" stroke="#16130E" strokeWidth="5" />
    <line x1="110" y1="95" x2="44" y2="133" stroke="#16130E" strokeWidth="5" />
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
      {g.kind === "laptop" && <LaptopArt />}
      {g.kind === "students" && <StudentsArt />}
      {g.kind === "cap" && <CapArt />}
      {g.kind === "scale" && <ScaleArt />}
      {g.kind === "mystery" && <MysteryArt />}
      {g.kind === "map" && <MapArt />}
      {g.kind === "donut" && <DonutArt />}
      {g.kind === "teach" && <TeachArt />}
      {g.kind === "share" && <ShareArt />}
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

export const GrowlabClip08: React.FC<{showCta?: boolean}> = ({showCta = true}) => {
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
