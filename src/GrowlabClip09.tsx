// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — KLIP 09.
// SATU segmen kontinu 2132.32-2188.76 sumber (56.47 dtk) + kartu CTA 3 dtk
// = 1784 frame (59.47 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// Segmen BERBEDA dari klip 01 (2027.72-2081.30), klip 02 (2331.9-2365.3),
// klip 03 (2081.4-2117.6), klip 04 (2254.0-2288.0), klip 05 (2301.68-2330.1),
// klip 06 (2414.48-2436.38), klip 07 (2438.70-2490.00), klip 08
// (2193.98-2248.06) — tidak tumpang tindih. Momen cerita: bisnis F&B ini
// menurut gue adalah bisnis yang akan tergantikan AI — karena butuh manusia
// untuk topping donat; humanoid AI mungkin ada, robotik ada, tapi itu akan
// mengambil masa lama; di Jepang mesin cuci piring lebih murah daripada gaji
// orang, di Indo lebih murah gaji orang daripada mesinnya; jadi bisnis F&B
// mungkin akan menjadi bisnis yang selamat, tidak terlalu volatile — tapi
// growth-nya juga nggak akan gede-gede banget, mentok-mentoknya skill dari
// F&B gue buka cabang.
// ATURAN SUBTITLE (Kondo, 10 Des 05:10 WIB):
// - TANPA UI: tidak ada chip/kotak/bar di subtitle. Subtitle saja, bersih.
// - DIBAKAR KATA-PER-KATA: SATU KATA di layar dalam satu waktu.
// - Font Montserrat Black (900), besar, putih + outline hitam tebal.
// Gaya referensi: hook dari momen ucapan (bukan animasi), branding Growlab,
// kartu CTA akhir. Brief menang bila bentrok: tanpa animasi hook, tanpa mix
// klip, tanpa efek mengganggu pembicaraan, audio asli podcast.
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClip09Test (300f, showCta=false) + GrowlabClip09 (1784f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./growlabCaptions09";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";

export const SEG_SECONDS = 56.47;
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
  // kata terpanjang klip 09 "MENTOK-MENTOKNYA" 16 huruf butuh ~65px
  // supaya muat (16*0.95*65 = 988px < 1000px).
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
  | "robot"
  | "donut"
  | "clock"
  | "map"
  | "wash"
  | "students"
  | "coin"
  | "shield"
  | "chart"
  | "scale";
type Graphic = {start: number; end: number; kind: GraphicKind};
const GRAPHICS: Graphic[] = [
  // "BISNIS FNB INI MENURUT GUE ADALAH BISNIS YANG KITA AKAN TERGANTIKAN AI" (0.00-3.68) -> robot/AI
  {start: 0.0, end: 3.68, kind: "robot"},
  // "KARENA KAN BUTUH MANUSIA ... IYA KAN, BUTUH MANUSIA UNTUK TOPPING DONAT" (4.26-7.92) -> donat
  {start: 4.26, end: 7.92, kind: "donut"},
  // "MUNGKIN ONE DAY LAH, KAN, HUMANOID AI MUNGKIN ADA ... ROBOTIK ADA" (7.94-12.12) -> robot
  {start: 7.94, end: 12.12, kind: "robot"},
  // "TAPI ITU AKAN MENGAMBIL MASA LAMA ... IYA, SEBETULNYA" (12.28-14.78) -> jam/masa lama
  {start: 12.28, end: 14.78, kind: "clock"},
  // "UNTUK KAYAK MENJADI ITU MURAH ... ENOUGH UNTUK MENGGANTIKAN MANUSIA" (15.02-18.24) -> robot gantikan manusia
  {start: 15.02, end: 18.24, kind: "robot"},
  // "MASIH BERAPA TAHUN YA? APALAGI DI INDONESIA ... LUCU SIH" (18.28-22.58) -> peta Indonesia
  {start: 18.28, end: 22.58, kind: "map"},
  // "KALAU DI JEPANG KAN KAYAK MESIN, CUCI CUCI PIRINGNYA TUH LEBIH MURAH DARIPADA GAJI ORANG KAN" (23.04-28.04) -> mesin cuci
  {start: 23.04, end: 28.04, kind: "wash"},
  // "BETUL, BETUL ... BANYAK MEREKA SEMUA KADANG-KADANG YANG JAGA CUMAN SATU DUA ORANG, TAPI EFISIEN GITU" (28.04-31.54) -> orang jaga
  {start: 28.04, end: 31.54, kind: "students"},
  // "KALAU DI INDO LEBIH MURAH GAJI ORANG DARIPADA GAJI ORANG ... DARIPADA MESINNYA" (31.80-35.92) -> koin/gaji
  {start: 31.8, end: 35.92, kind: "coin"},
  // "JADI, AKU PIKIR INI AKAN MENGAMBIL MASA LAMA ... BISNIS FNB INI MUNGKIN AKAN MENJADI BISNIS YANG SELAMAT" (36.02-44.38) -> perisai/selamat
  {start: 36.02, end: 44.38, kind: "shield"},
  // "BUKAN SELAMAT YANG NGOMONGNYA ... TIDAK AKAN TERLALU VOLATILE LAH, TERGANTUNG PERKEMBANGAN JAMAN" (44.68-49.54) -> grafik datar
  {start: 44.68, end: 49.54, kind: "chart"},
  // "TAPI, GROWTH-NYA JUGA NGGAK AKAN GEDE-GEDE BANGET ... MENTOK-MENTOKNYA SKILL DARI FNB GUE BUKA CABANG" (49.82-56.42) -> cabang/scaling
  {start: 49.82, end: 56.42, kind: "scale"},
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

// Orang jaga toko: tiga orang.
const StudentsArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="62" cy="62" r="20" fill="#F6C453" stroke="#16130E" strokeWidth="5" />
    <path d="M30,118 Q62,88 94,118 L94,128 L30,128 Z" fill="#2B3FE0" stroke="#16130E" strokeWidth="5" />
    <circle cx="110" cy="52" r="22" fill="#F472B6" stroke="#16130E" strokeWidth="5" />
    <path d="M74,118 Q110,84 146,118 L146,128 L74,128 Z" fill="#E63946" stroke="#16130E" strokeWidth="5" />
    <circle cx="158" cy="62" r="20" fill="#7EC8F2" stroke="#16130E" strokeWidth="5" />
    <path d="M126,118 Q158,88 190,118 L190,128 L126,128 Z" fill="#2B9E4B" stroke="#16130E" strokeWidth="5" />
  </svg>
);

// Dari Papua & Kalimantan / Indonesia: pin peta + ID.
const MapArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <path d="M110,18 C72,18 44,48 44,84 C44,124 110,172 110,172 C110,172 176,124 176,84 C176,48 148,18 110,18 Z" fill="#E63946" stroke="#16130E" strokeWidth="6" />
    <circle cx="110" cy="84" r="34" fill="#FFFFFF" stroke="#16130E" strokeWidth="5" />
    <text x="110" y="98" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="34" fill="#16130E">ID</text>
    <circle cx="52" cy="160" r="8" fill="#2B9E4B" />
    <circle cx="168" cy="160" r="8" fill="#2B3FE0" />
  </svg>
);

// Robot / AI: kepala robot + antena.
const RobotArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <line x1="110" y1="22" x2="110" y2="48" stroke="#16130E" strokeWidth="7" strokeLinecap="round" />
    <circle cx="110" cy="16" r="9" fill="#E63946" stroke="#16130E" strokeWidth="4" />
    <rect x="46" y="48" width="128" height="104" rx="18" fill="#7EC8F2" stroke="#16130E" strokeWidth="6" />
    <circle cx="84" cy="92" r="14" fill="#FFFFFF" stroke="#16130E" strokeWidth="5" />
    <circle cx="136" cy="92" r="14" fill="#FFFFFF" stroke="#16130E" strokeWidth="5" />
    <circle cx="84" cy="92" r="6" fill="#2B3FE0" />
    <circle cx="136" cy="92" r="6" fill="#2B3FE0" />
    <line x1="84" y1="122" x2="136" y2="122" stroke="#16130E" strokeWidth="6" strokeLinecap="round" />
    <rect x="38" y="78" width="12" height="34" rx="6" fill="#F6C453" stroke="#16130E" strokeWidth="4" />
    <rect x="170" y="78" width="12" height="34" rx="6" fill="#F6C453" stroke="#16130E" strokeWidth="4" />
    <rect x="88" y="152" width="44" height="12" rx="6" fill="#B9B2A6" stroke="#16130E" strokeWidth="4" />
  </svg>
);

// Masa lama: jam dinding + jarum.
const ClockArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="110" cy="95" r="76" fill="#FFFFFF" stroke="#16130E" strokeWidth="7" />
    <circle cx="110" cy="95" r="62" fill="none" stroke="#B9B2A6" strokeWidth="3" />
    <line x1="110" y1="95" x2="110" y2="48" stroke="#16130E" strokeWidth="8" strokeLinecap="round" />
    <line x1="110" y1="95" x2="142" y2="112" stroke="#E63946" strokeWidth="8" strokeLinecap="round" />
    <circle cx="110" cy="95" r="8" fill="#2B3FE0" stroke="#16130E" strokeWidth="4" />
    <line x1="110" y1="28" x2="110" y2="38" stroke="#16130E" strokeWidth="6" strokeLinecap="round" />
    <line x1="110" y1="152" x2="110" y2="162" stroke="#16130E" strokeWidth="6" strokeLinecap="round" />
    <line x1="43" y1="95" x2="53" y2="95" stroke="#16130E" strokeWidth="6" strokeLinecap="round" />
    <line x1="167" y1="95" x2="177" y2="95" stroke="#16130E" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// Mesin cuci piring (Jepang): mesin + pintu bundar + gelembung.
const WashArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <rect x="42" y="24" width="136" height="142" rx="14" fill="#FFFFFF" stroke="#16130E" strokeWidth="6" />
    <rect x="58" y="38" width="104" height="16" rx="8" fill="#2B3FE0" stroke="#16130E" strokeWidth="4" />
    <circle cx="74" cy="46" r="4" fill="#FFFFFF" />
    <circle cx="92" cy="46" r="4" fill="#F6C453" />
    <circle cx="110" cy="108" r="44" fill="#7EC8F2" stroke="#16130E" strokeWidth="6" />
    <circle cx="110" cy="108" r="30" fill="#FFFFFF" stroke="#16130E" strokeWidth="4" />
    <circle cx="100" cy="100" r="7" fill="#7EC8F2" />
    <circle cx="120" cy="116" r="5" fill="#7EC8F2" />
    <circle cx="122" cy="98" r="4" fill="#7EC8F2" />
    <rect x="42" y="166" width="136" height="10" rx="5" fill="#B9B2A6" stroke="#16130E" strokeWidth="4" />
  </svg>
);

// Gaji vs mesin: koin Rp.
const CoinArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="110" cy="95" r="76" fill="#F6C453" stroke="#16130E" strokeWidth="7" />
    <circle cx="110" cy="95" r="58" fill="none" stroke="#16130E" strokeWidth="4" strokeDasharray="10 8" />
    <text x="110" y="116" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="52" fill="#16130E">Rp</text>
    <circle cx="52" cy="46" r="10" fill="#2B9E4B" stroke="#16130E" strokeWidth="4" />
    <circle cx="172" cy="150" r="10" fill="#2B3FE0" stroke="#16130E" strokeWidth="4" />
  </svg>
);

// Bisnis yang selamat: perisai + centang.
const ShieldArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <path d="M110,18 L184,44 L184,96 C184,138 152,166 110,178 C68,166 36,138 36,96 L36,44 Z" fill="#2B9E4B" stroke="#16130E" strokeWidth="6" strokeLinejoin="round" />
    <polyline points="82,94 104,116 140,72" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Tidak terlalu volatile: grafik garis naik-turun kecil, tren datar.
const ChartArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <line x1="30" y1="160" x2="196" y2="160" stroke="#16130E" strokeWidth="6" strokeLinecap="round" />
    <line x1="30" y1="160" x2="30" y2="24" stroke="#16130E" strokeWidth="6" strokeLinecap="round" />
    <polyline points="44,120 76,96 104,112 132,84 160,100 188,72" fill="none" stroke="#2B3FE0" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="44" cy="120" r="7" fill="#FFFFFF" stroke="#16130E" strokeWidth="4" />
    <circle cx="76" cy="96" r="7" fill="#FFFFFF" stroke="#16130E" strokeWidth="4" />
    <circle cx="104" cy="112" r="7" fill="#FFFFFF" stroke="#16130E" strokeWidth="4" />
    <circle cx="132" cy="84" r="7" fill="#FFFFFF" stroke="#16130E" strokeWidth="4" />
    <circle cx="160" cy="100" r="7" fill="#FFFFFF" stroke="#16130E" strokeWidth="4" />
    <circle cx="188" cy="72" r="8" fill="#E63946" stroke="#16130E" strokeWidth="4" />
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
      {g.kind === "robot" && <RobotArt />}
      {g.kind === "donut" && <DonutArt />}
      {g.kind === "clock" && <ClockArt />}
      {g.kind === "map" && <MapArt />}
      {g.kind === "wash" && <WashArt />}
      {g.kind === "students" && <StudentsArt />}
      {g.kind === "coin" && <CoinArt />}
      {g.kind === "shield" && <ShieldArt />}
      {g.kind === "chart" && <ChartArt />}
      {g.kind === "scale" && <ScaleArt />}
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

export const GrowlabClip09: React.FC<{showCta?: boolean}> = ({showCta = true}) => {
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
