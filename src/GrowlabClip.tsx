// Klip Growlab Beyond The Podcast fase 2 (AGENT CLIPS) — clipping GROWTALK #16.
// SATU segmen kontinu 2027.72-2081.30 sumber (53.58 dtk) + kartu CTA 3 dtk
// = 1698 frame (56.6 dtk). Test 10 dtk = 300 frame pertama, tanpa CTA.
// Gaya referensi Kondo: subtitle tebal, kata aktif pill biru, hook dari momen
// ucapan (bukan animasi), motion grafik HALUS hanya di teks/chip/kartu,
// visual sesuai analogi ucapan (resep dibocorin -> kartu resep; gak bisa
// dicopy -> chip; cuma ada satu -> chip). Brief menang bila bentrok:
// tanpa animasi hook, tanpa mix klip, tanpa efek mengganggu pembicaraan,
// audio asli podcast (dipasang di stitch dari growtalk-clip.mp4, bukan musik).
// Safe area TikTok: atas 220px, bawah 380px, samping 60px.
// Komposisi: GrowlabClipTest (300f, showCta=false) + GrowlabClip (1698f).
import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {CAPTIONS, CapSeg} from "./growlabCaptions";

const FONT = "Montserrat, 'DejaVu Sans', sans-serif";
const INK = "#16130E";
const CREAM = "#FFF6E9";
const BLUE = "#2B3FE0";
const RED = "#D92B2B";

export const SEG_SECONDS = 53.58;
export const CTA_SECONDS = 3;

type Chip = {
  start: number;
  end: number;
  kind: "blue" | "recipe";
  text: string;
  stamp?: string;
};
// Clip-relative (detik). Sinkron dengan kata yang diucapkan.
const CHIPS: Chip[] = [
  // "aku DIHUJAT banyak orang" (2030.16 sumber)
  {start: 2.44, end: 5.0, kind: "blue", text: "DIHUJAT"},
  // "Lu kan kayak BOCORIN RESEPNYA" (2052.6 sumber) -> kartu resep
  {start: 24.88, end: 28.7, kind: "recipe", text: "RESEP 93 DONAT", stamp: "DIBOCORIN"},
  // "Dia gak bisa melakukan MARKETING yang sama" (2067.0 sumber)
  {start: 39.28, end: 42.0, kind: "blue", text: "GAK BISA DICOPY"},
  // "JOE cuma ada satu" (2072.48 sumber)
  {start: 44.76, end: 47.0, kind: "blue", text: "CUMA ADA SATU"},
];

function activeSeg(t: number): CapSeg | null {
  for (const s of CAPTIONS) {
    if (t >= s.start - 0.05 && t <= s.end + 0.35) return s;
  }
  return null;
}

const CaptionBar: React.FC<{t: number}> = ({t}) => {
  const seg = activeSeg(t);
  if (!seg) return null;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const appear = spring({frame: frame - Math.round(seg.start * fps), fps, config: {damping: 200}});
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        right: 40,
        bottom: 150,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: appear,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.38)",
          borderRadius: 28,
          padding: "22px 30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
        }}
      >
        {seg.lines.map((line, li) => (
          <div key={li} style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8}}>
            {line.map((w, wi) => {
              const active = t >= w.s && t <= w.e + 0.08;
              return (
                <span
                  key={wi}
                  style={{
                    fontFamily: FONT,
                    fontWeight: 900,
                    fontSize: seg.fs,
                    lineHeight: 1.05,
                    color: "#FFFFFF",
                    backgroundColor: active ? BLUE : "transparent",
                    padding: active ? "2px 14px" : "2px 4px",
                    borderRadius: active ? 14 : 0,
                    textShadow: "0 3px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.45)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {w.w}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

const ChipLayer: React.FC<{t: number}> = ({t}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const chip = CHIPS.find((c) => t >= c.start && t <= c.end);
  if (!chip) return null;
  const pop = spring({
    frame: frame - Math.round(chip.start * fps),
    fps,
    config: {damping: 200},
  });
  const fadeOut = interpolate(
    t,
    [chip.end - 0.3, chip.end],
    [1, 0],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );
  const top = 250;
  if (chip.kind === "recipe") {
    return (
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top,
          display: "flex",
          justifyContent: "center",
          opacity: fadeOut,
          transform: `scale(${pop})`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            backgroundColor: "#FFFFFF",
            borderRadius: 22,
            padding: "18px 26px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          }}
        >
          <span style={{fontFamily: FONT, fontWeight: 900, fontSize: 44, color: INK, whiteSpace: "nowrap"}}>
            {chip.text}
          </span>
          <span
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 34,
              color: "#FFFFFF",
              backgroundColor: RED,
              borderRadius: 12,
              padding: "8px 16px",
              transform: "rotate(-3deg)",
              whiteSpace: "nowrap",
            }}
          >
            {chip.stamp}
          </span>
        </div>
      </div>
    );
  }
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        justifyContent: "center",
        opacity: fadeOut,
        transform: `scale(${pop})`,
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 58,
          color: "#FFFFFF",
          backgroundColor: BLUE,
          borderRadius: 18,
          padding: "12px 30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          letterSpacing: 1,
        }}
      >
        {chip.text}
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
      {!inCta && <ChipLayer t={t} />}
      {!inCta && <CaptionBar t={t} />}
      {inCta && <CtaCard />}
    </AbsoluteFill>
  );
};
