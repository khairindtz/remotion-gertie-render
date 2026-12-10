// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — KLIP 07.
// SATU segmen kontinu 2438.70-2490.00 sumber (51.3 dtk) + kartu CTA 3 dtk
// = 1629 frame (54.3 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// Segmen BERBEDA dari klip 01 (2027.72-2081.30), klip 02 (2331.9-2365.3),
// klip 03 (2081.4-2117.6), klip 04 (2254.0-2288.0), klip 05 (2301.68-2330.1),
// klip 06 (2414.48-2436.38) — tidak tumpang tindih. Momen cerita: anak
// umur 19 tahun nekat bikin investment deck dan pitching ke orang-orang
// untuk invest ke 93 Donut — itu saat gue 19 tahun. Lalu: waktunya scaling,
// pengen punya cabang, investment kayak startup-startup. Tapi kita gak tau
// dia belakangnya ada apa — mungkin dia udah diajarin sebelumnya, atau
// mulainya lebih muda, berdarah-darahnya udah lebih awal. Jaman sekarang
// muda terlihat sangat wajar aja, dan gak harusan — padahal gak harus itu.
// Miliarder itu rata-rata umur 47, bukan umur 27.
// ATURAN SUBTITLE (Kondo, 10 Des 05:10 WIB):
// - TANPA UI: tidak ada chip/kotak/bar di subtitle. Subtitle saja, bersih.
// - DIBAKAR KATA-PER-KATA: SATU KATA di layar dalam satu waktu.
// - Font Montserrat Black (900), besar, putih + outline hitam tebal.
// Gaya referensi: hook dari momen ucapan (bukan animasi), branding Growlab,
// kartu CTA akhir. Brief menang bila bentrok: tanpa animasi hook, tanpa mix
// klip, tanpa efek mengganggu pembicaraan, audio asli podcast.
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClip07Test (300f, showCta=false) + GrowlabClip07 (1629f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS} from "./growlabCaptions07";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";

export const SEG_SECONDS = 51.3;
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
  // kata terpanjang klip 07 "BERDARAH-DARAHNYA" 17 huruf butuh ~61px
  // supaya muat (17*0.95*61 = 985px < 1000px); di 72px akan meluber.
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
  | "deck"
  | "donut"
  | "age19"
  | "scale"
  | "mystery"
  | "clock"
  | "check"
  | "age47";
type Graphic = {start: number; end: number; kind: GraphicKind};
const GRAPHICS: Graphic[] = [
  // "GUE PIKIR 19 TAHUN ... DIA TUH NEKAT UNTUK BIKIN" (0.00-5.64) -> investment deck
  {start: 0.0, end: 5.64, kind: "deck"},
  // "INVESTMENT DECK DAN PITCHING ... UNTUK INVEST KE 93 DONUT" (6.54-10.74) -> donat
  {start: 6.54, end: 10.74, kind: "donut"},
  // "ITU SAAT GUE 19 TAHUN" (11.36-12.56) -> angka 19
  {start: 11.36, end: 12.56, kind: "age19"},
  // "WAKTUNYA SCALING ... PUNYA CABANG ... INVESTMENT KAYAK STARTUP" (12.78-19.82) -> cabang/scaling
  {start: 12.78, end: 19.82, kind: "scale"},
  // "TAPI YANG SATU HAL YANG KITA GAK TAU ADALAH ... DIA BELAKANGNYA TUH ADA APA" (21.50-30.38) -> misteri
  {start: 21.5, end: 30.38, kind: "mystery"},
  // "MUNGKIN DIA UDAH DIAJARIN ... MULAINYA LEBIH MUDA ... BERDARAH-DARAHNYA UDAH LEBIH AWAL" (30.82-37.42) -> mulai lebih awal
  {start: 30.82, end: 37.42, kind: "clock"},
  // "MUDA TUH TERLIHAT SEBAGAI HAL YANG SANGAT WAJAR AJA, DAN GAK HARUSAN" (37.72-44.36) -> wajar/oke
  {start: 37.72, end: 44.36, kind: "check"},
  // "MILIARDER ITU RATA-RATA UMUR 47, BUKAN UMUR 27" (44.90-51.28) -> 47 (bukan 27)
  {start: 44.9, end: 51.28, kind: "age47"},
];

// Investment deck: lembar presentasi + grafik batang + koin $.
const DeckArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <rect x="34" y="16" width="152" height="158" rx="10" fill="#FFFFFF" stroke="#16130E" strokeWidth="6" />
    <rect x="52" y="36" width="116" height="16" rx="8" fill="#2B3FE0" />
    <rect x="52" y="66" width="80" height="12" rx="6" fill="#B9B2A6" />
    <rect x="52" y="118" width="26" height="38" rx="4" fill="#7EC8F2" />
    <rect x="88" y="100" width="26" height="56" rx="4" fill="#2B3FE0" />
    <rect x="124" y="82" width="26" height="74" rx="4" fill="#2B9E4B" />
    <circle cx="168" cy="52" r="26" fill="#F6C453" stroke="#16130E" strokeWidth="5" />
    <text x="168" y="64" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="30" fill="#16130E">$</text>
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

// Umur 19: lencana emas angka 19.
const Age19Art: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="110" cy="95" r="76" fill="#F6C453" stroke="#16130E" strokeWidth="6" />
    <text x="110" y="122" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="84" fill="#16130E">19</text>
  </svg>
);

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

// Misteri di balik layar: kaca pembesar + tanda tanya.
const MysteryArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="102" cy="82" r="58" fill="#FFFFFF" stroke="#16130E" strokeWidth="7" />
    <line x1="144" y1="124" x2="182" y2="164" stroke="#16130E" strokeWidth="14" strokeLinecap="round" />
    <text x="102" y="106" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="72" fill="#2B3FE0">?</text>
  </svg>
);

// Mulai lebih awal: jam + bendera start di garis waktu.
const ClockArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="110" cy="88" r="62" fill="#FFFFFF" stroke="#16130E" strokeWidth="6" />
    <line x1="110" y1="88" x2="110" y2="46" stroke="#16130E" strokeWidth="8" strokeLinecap="round" />
    <line x1="110" y1="88" x2="142" y2="100" stroke="#E63946" strokeWidth="8" strokeLinecap="round" />
    <circle cx="110" cy="88" r="8" fill="#16130E" />
    <line x1="30" y1="168" x2="190" y2="168" stroke="#16130E" strokeWidth="8" strokeLinecap="round" />
    <line x1="52" y1="168" x2="52" y2="138" stroke="#2B9E4B" strokeWidth="6" strokeLinecap="round" />
    <polygon points="52,138 78,146 52,154" fill="#2B9E4B" />
  </svg>
);

// Wajar / oke: centang hijau.
const CheckArt: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="110" cy="95" r="76" fill="#2B9E4B" stroke="#16130E" strokeWidth="6" />
    <polyline points="72,98 102,128 152,66" fill="none" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Umur 47 (bukan 27): koin emas 47 + 27 dicoret merah.
const Age47Art: React.FC = () => (
  <svg width="220" height="190" viewBox="0 0 220 190">
    <circle cx="104" cy="82" r="66" fill="#F6C453" stroke="#16130E" strokeWidth="6" />
    <text x="104" y="108" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="72" fill="#16130E">47</text>
    <text x="168" y="168" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="44" fill="#E63946">27</text>
    <line x1="140" y1="140" x2="196" y2="172" stroke="#E63946" strokeWidth="8" strokeLinecap="round" />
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
      {g.kind === "deck" && <DeckArt />}
      {g.kind === "donut" && <DonutArt />}
      {g.kind === "age19" && <Age19Art />}
      {g.kind === "scale" && <ScaleArt />}
      {g.kind === "mystery" && <MysteryArt />}
      {g.kind === "clock" && <ClockArt />}
      {g.kind === "check" && <CheckArt />}
      {g.kind === "age47" && <Age47Art />}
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

export const GrowlabClip07: React.FC<{showCta?: boolean}> = ({showCta = true}) => {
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
