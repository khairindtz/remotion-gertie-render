// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — KLIP 05.
// SATU segmen kontinu 2301.68-2330.1 sumber (28.4 dtk) + kartu CTA 3 dtk
// = 942 frame (31.4 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// Segmen BERBEDA dari klip 01 (2027.72-2081.30), klip 02 (2331.9-2365.3),
// klip 03 (2081.4-2117.6), dan klip 04 (2254.0-2288.0) — tidak tumpang
// tindih. Momen ekosistem: "Kalau 93 donut kan bener-bener orang yang mau
// cari donut. Kalau 93 akademi itu orang yang mau usaha donut... Ini
// seperti building seperti Apple... mereka buat ekosistem itu sehingga
// orang... malas ah keluar... endingnya kembali ke 93 sebagai brand yang
// trustnya bisa dimulai".
// ATURAN SUBTITLE (Kondo, 10 Des 05:10 WIB):
// - TANPA UI: tidak ada chip/kotak/bar di subtitle. Subtitle saja, bersih.
// - DIBAKAR KATA-PER-KATA: SATU KATA di layar dalam satu waktu.
// - Font Montserrat Black (900), besar, putih + outline hitam tebal.
// Gaya referensi: hook dari momen ucapan (bukan animasi), branding Growlab,
// kartu CTA akhir. Brief menang bila bentrok: tanpa animasi hook, tanpa mix
// klip, tanpa efek mengganggu pembicaraan, audio asli podcast.
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClip05Test (300f, showCta=false) + GrowlabClip05 (942f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./growlabCaptions05";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";

export const SEG_SECONDS = 28.4;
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
type GraphicKind = "shop" | "apple" | "eco" | "trust";
type Graphic = {start: number; end: number; kind: GraphicKind};
const GRAPHICS: Graphic[] = [
  // "KALAU 93 AKADEMI ITU ORANG YANG MAU USAHA DONUT" (2.96-5.08) -> donat + toko (dua pasar)
  {start: 2.96, end: 5.08, kind: "shop"},
  // "INI SEPERTI BUILDING SEPERTI APPLE ... MEREKA JUALNYA MAC" (8.46-15.38) -> apel + laptop
  {start: 8.46, end: 15.38, kind: "apple"},
  // "MEREKA BUAT EKOSISTEM ITU ... MALAS AH KELUAR" (17.72-23.46) -> simpul ekosistem terhubung
  {start: 17.72, end: 23.46, kind: "eco"},
  // "ENDINGNYA KEMBALI KE 93 SEBAGAI BRAND YANG TRUSTNYA BISA DIMULAI" (23.96-28.4) -> perisai trust
  {start: 23.96, end: 28.4, kind: "trust"},
];

// Dua pasar: donat (orang cari donat) + toko (orang usaha donat).
const ShopArt: React.FC = () => (
  <div style={{position: "relative", width: 230, height: 170}}>
    {/* donat */}
    <div style={{position: "absolute", left: 6, top: 45, width: 84, height: 84}}>
      <div style={{position: "absolute", left: 0, top: 0, width: 84, height: 84, borderRadius: "50%", backgroundColor: "#E9B872"}} />
      <div style={{position: "absolute", left: 7, top: 5, width: 70, height: 70, borderRadius: "50%", backgroundColor: "#F27EA9"}} />
      <div style={{position: "absolute", left: 30, top: 30, width: 24, height: 24, borderRadius: "50%", backgroundColor: "#FFFFFF"}} />
    </div>
    {/* toko */}
    <div style={{position: "absolute", left: 118, top: 18, width: 104, height: 130}}>
      <div style={{position: "absolute", left: 0, top: 0, width: 104, height: 26, backgroundColor: "#E63946", borderRadius: "8px 8px 0 0"}} />
      <div style={{position: "absolute", left: 0, top: 26, width: 104, height: 104, backgroundColor: "#FFF6E9", border: "6px solid #16130E", borderTop: "none", borderRadius: "0 0 8px 8px", boxSizing: "border-box"}} />
      <div style={{position: "absolute", left: 36, top: 66, width: 32, height: 64, backgroundColor: "#2B3FE0", borderRadius: "6px 6px 0 0"}} />
      <div style={{position: "absolute", left: 12, top: 44, width: 22, height: 22, backgroundColor: "#7EC8F2", borderRadius: 4}} />
      <div style={{position: "absolute", left: 70, top: 44, width: 22, height: 22, backgroundColor: "#7EC8F2", borderRadius: 4}} />
    </div>
  </div>
);

// Apel + laptop (Apple dulu jualnya Mac, bukan HP).
const AppleArt: React.FC = () => (
  <div style={{position: "relative", width: 230, height: 180}}>
    {/* apel */}
    <div style={{position: "absolute", left: 8, top: 30, width: 92, height: 92}}>
      <div style={{position: "absolute", left: 0, top: 8, width: 92, height: 84, borderRadius: "50%", backgroundColor: "#E63946"}} />
      <div style={{position: "absolute", left: 38, top: 0, width: 8, height: 22, backgroundColor: "#7A4A21", borderRadius: 4, transform: "rotate(12deg)"}} />
      <div style={{position: "absolute", left: 52, top: 2, width: 30, height: 16, backgroundColor: "#2B9E4B", borderRadius: "50%", transform: "rotate(-24deg)"}} />
      <div style={{position: "absolute", left: 22, top: 30, width: 18, height: 26, backgroundColor: "rgba(255,255,255,0.45)", borderRadius: "50%", transform: "rotate(18deg)"}} />
    </div>
    {/* laptop */}
    <div style={{position: "absolute", left: 118, top: 40, width: 104, height: 90}}>
      <div style={{position: "absolute", left: 6, top: 0, width: 92, height: 62, backgroundColor: "#16130E", borderRadius: 8}} />
      <div style={{position: "absolute", left: 13, top: 7, width: 78, height: 48, backgroundColor: "#7EC8F2", borderRadius: 4}} />
      <div style={{position: "absolute", left: 0, top: 62, width: 104, height: 10, backgroundColor: "#55504A", borderRadius: 5}} />
      <div style={{position: "absolute", left: 42, top: 62, width: 20, height: 6, backgroundColor: "#16130E", borderRadius: 3}} />
    </div>
  </div>
);

// Ekosistem: simpul-simpul terhubung (sekali masuk, malas keluar).
// SVG: garis lurus dari simpul tengah "93" ke 5 simpul warna di sekeliling.
const EcoArt: React.FC = () => {
  const cx = 110;
  const cy = 95;
  const nodes = [
    {x: 110, y: 25, c: "#2B3FE0"},
    {x: 177, y: 73, c: "#E63946"},
    {x: 151, y: 152, c: "#F6C453"},
    {x: 69, y: 152, c: "#2B9E4B"},
    {x: 43, y: 73, c: "#F27EA9"},
  ];
  return (
    <svg width="220" height="190" viewBox="0 0 220 190">
      {nodes.map((n, i) => (
        <line key={`l${i}`} x1={cx} y1={cy} x2={n.x} y2={n.y} stroke="#16130E" strokeWidth="5" />
      ))}
      {nodes.map((n, i) => (
        <circle key={`n${i}`} cx={n.x} cy={n.y} r="20" fill={n.c} stroke="#FFFFFF" strokeWidth="4" />
      ))}
      <circle cx={cx} cy={cy} r="32" fill="#16130E" />
      <text x={cx} y={cy + 9} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="26" fill="#FFFFFF">93</text>
    </svg>
  );
};

// Trust: lencana perisai + centang (brand yang trustnya bisa dimulai).
const TrustArt: React.FC = () => (
  <svg width="200" height="200" viewBox="0 0 200 200">
    <path d="M100,8 L182,40 V108 C182,154 146,180 100,196 C54,180 18,154 18,108 V40 Z" fill="#2B3FE0" />
    <path d="M100,30 L162,56 V106 C162,140 136,162 100,176 C64,162 38,140 38,106 V56 Z" fill="#FFFFFF" />
    <path d="M70,106 L90,128 L134,78" fill="none" stroke="#2B9E4B" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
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
      {g.kind === "shop" && <ShopArt />}
      {g.kind === "apple" && <AppleArt />}
      {g.kind === "eco" && <EcoArt />}
      {g.kind === "trust" && <TrustArt />}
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

export const GrowlabClip05: React.FC<{showCta?: boolean}> = ({showCta = true}) => {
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
