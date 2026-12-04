// Timeline of the He Was A Genius short — "He Was A Genius" (Video 76,
// Global, Ricks Clips #2, True Toon Tales; mengikuti adegan film yang
// diceritakan Ricks Clips "He Was A Genius #shorts #movie" SEDEKAT MUNGKIN
// per perintah Kondo 5 Des 2026 — beat, shot, framing, warna, kostum SAMA;
// hanya karakter stickman kita, dunia 3D kita, suara kita, CTA yang beda).
// Vertical 9:16, 720x1280, 30 fps, 2186 frames (72.87 s voice Miles speed
// 130 + dialog karakter Briggs, words.json: ~/cartoon-shorts-10/he-was-a-genius/voice/words.json,
// 285 words, last word "day." ends f2040; pace 3.91 kata/dtk, DALAM gate).
// NARASI (yang direkam — ground truth = words.json):
// "He walked into the fanciest restaurant in town with ten dollars — and
// ordered the most expensive steak on the menu. A two-hundred-dollar steak.
// Once the waiter left, he slipped off his sunglasses and scanned the room.
// The steak arrived, golden and steaming. He didn't eat it. He pressed one
// finger into the meat, feeling for the heat inside. Then he stared into the
// waiter's soul and shook his head. 'Ice cold.' The waiter carried the plate
// back, shaking. The second steak never stood a chance. He waved it away
// without looking. Luckily, he wasn't after a free meal. Unluckily, he had a
// bigger plan. Steak after steak went back, until the head chef stormed out,
// red-faced and furious. Fearing a food critic, the chef cooked the next
// steak himself — thirty years in one plate. But the man shook his head
// again. The waiter called the chef over, and the man pointed out flaw after
// flaw, while the chef stood insulted, ready to throw him out. Then the man
// smiled. 'I'm a chef myself. Let me into your kitchen, and I'll show you
// how it's done.' The chef agreed. Here is the twist: the man had never been
// a chef. He had only worked at McDonald's. But he knew one dish by heart:
// pastry, egg wash, and the beef inside. Then he stacked three slices of
// American cheese on top, like a burger, scored patterns into the crust, and
// finished with barbecue sauce and chilies. Everyone tasted it. That night,
// the head chef was fired — and the man from McDonald's was hired in his
// place. A ten-dollar genius had cooked his way to the top. Subscribe, like,
// and share for a new true story every day!"
// Judul film TIDAK disebutkan dalam sumber — jangan klaim judul film tertentu.
// Shots timed to the voice words; camera grammar = REFERENSI Ricks Clips:
// mostly STATIS per shot + slow push-in halus + HARD CUT (tanpa dissolve).
// Gerakan kamera pro dipakai HEMAT, hanya untuk beat yang butuh: tracking
// side S5 (pelayan membawa piring MAJU, bukan treadmill), orbit pelan S13
// (macro Wellington — signature move), crane up S15 (finale golden).
// JANGAN whip pan / crash zoom / orbit gratisan. Every visual reaction lands
// 0-3 frames before its word. NO camera shake anywhere (skill TANPA
// GLITCH/TANPA GETAR), no impact kick in this video.
//
// WORLD LAYOUT (metres, y=0 floor) — HARUS SAMA dengan build.ts / cast.ts /
// world.ts (agen build/cast memakai konstanta di file ini sebagai sumber
// kebenaran tunggal):
// - Dining room: x -12..+12, z -10..+10 (lantai kayu + karpet merah, dinding
//   krem + panel kayu, langit-langit 4 m — tidak pernah masuk frame).
// - North wall z=-10: 3 jendela kisi kayu (x -8, 0, 8) + cahaya sore hangat.
// - East wall x=12: pintu dapur (z -3..-1, tinggi 2.6).
// - Kitchen: x 12..20, z -8..+6 (lantai ubin putih, dinding ubin, baja).
// - Meja PRIA: (0,0,0), pria berdiri di (0,0,-0.9) menghadap kamera (selatan).
// - Meja tamu (6): (-5,-5), (5,-5), (-6,5), (6,5), (-9.5,-1), (9,4).
// - Kompor: (15.5,0,-7.5) di dinding utara dapur; island macro: (15,0,-4).
// - Sideboard anggur di dinding barat (-11.3,0,2); chandelier di (0,3.2,0).
// Camera safety: no tall prop within 5 m of any camera path — enforced in
// world.ts (camClear) and verified by check-clearance.py. Meja tamu T3/T4
// adalah FOREGROUND yang disengaja di wide S8/S14 (di tepi frame, bukan di
// tengah) — check-clearance.py mengecualikannya dari ray check S8/S14,
// seperti pagar S4b di Video 74.
//
// 15 SHOT (dari SCRIPT.md + tabel shot tugas — batas = ujung kata words.json):
// S1 hook CU pria + kacamata hitam di meja, steak $200, low angle, push-in
//   (punch "menu." f148); S1b cut f174 CU piring steak "$200".
// S2 medium 3/4 pria melepas kacamata (262-283), memindai ruangan (292-308);
//   cut f292 ke sisi berlawanan.
// S3 CU steak + jari menekan daging (arrive 319-408, press 408-497,
//   "inside." f478-480); cut f420 ke lebih dekat.
// S4 CU wajah pria menatap pelayan + menggeleng ("Ice cold." f566-592);
//   geleng 545-561.
// S5 tracking side pelayan membawa piring kembali melewati meja-meja (MAJU).
// S6 medium steak kedua, pria melambaikan tangan menolak tanpa melihat
//   (697-726).
// S7 deadpan medium pria smug di meja ("Luckily," f737, "Unluckily," f782).
// S8 wide: steak kembali + koki kepala menyerbu keluar dapur, merah marah
//   ("stormed" f879, "furious." f918).
// S9 kitchen CU: koki memasak steak sendiri, pan + api + uap.
// S10 two-shot meja: pria geleng (1060-1088), pelayan panggil koki
//   (1101-1130), pria menunjuk cacat (1149-1194), koki terhina (1201-1246);
//   4 sub-cut sesuai beat.
// S11 medium: pria tersenyum (1274), "I'm a chef myself" (1300-1384),
//   koki setuju / mengangguk (1405-1420).
// S12 medium/OTS twist reveal ("never been a chef" f1485-1614, "McDonald's"
//   f1539, "one dish by heart" f1570-1714).
// S13 MACRO CUTAWAY BERSIH: pastry + kuas egg wash (1614-1667), daging
//   (1662-1667), 3 iris keju American (1700-1745), pola di kerak (1790-1815),
//   saus barbecue + cabai (1835-1877). Tanpa karakter. Orbit pelan.
// S14 medium-wide: semua mencicipi (1890-1907), koki dipecat (1922-1952),
//   pria dipekerjakan (1975-2017); koki jalan keluar ke arah dapur.
// S15 FINALE golden: pria memakai toque koki kepala baru + end card visual
//   (dari f2093). Crane up pelan.
// "Beef Wellington / egg wash / keju American / saus barbecue" = FAKTA
// terverifikasi (Wikipedia). Keju + saus barbecue BUKAN Wellington klasik —
// itulah leluconnya (dia memasak seperti burger fast food).
//
// RIG CHECK (every script action: BISA, or "Stage it as"):
// - "ordered the most expensive steak" -> pria di meja + piring steak $200,
//   pelayan mencatat di S2 latar — BISA.
// - "slipped off his sunglasses" -> tangan ke wajah, kacamata pindah ke
//   tangan/meja — BISA (sunglassesAt 244-266: kartu Fx kacamata bergerak
//   dari wajah ke meja; outfit pria tanpa kacamata mulai f283).
// - "pressed one finger into the meat" -> close-up tangan + jari menyentuh
//   steak — BISA (drawHandPress Fx + pressAt 408-497, steak berlekuk).
// - "stared into the waiter's soul and shook his head" -> close-up wajah
//   pria, kepala menggeleng (shakeAt) + pelayan di seberang — BISA.
// - "carried the plate back" -> pelayan jalan membawa nampan/piring (MAJU,
//   bukan treadmill) — BISA (walk cycle + translate 609-671).
// - "waved it away without looking" -> tangan melambai menolak, kepala
//   menoleh ke samping — BISA (waveAt + headTilt/look).
// - "stormed out, red-faced" -> koki jalan cepat keluar dapur, wajah merah
//   marah — BISA (fast walk + expr "angry" baru di toon.ts).
// - "cooked the next steak himself" -> close-up tangan koki di pan + api +
//   uap — BISA (pan Fx + flame Fx + steam Fx di S9).
// - "pointed out flaw after flaw" -> pria menunjuk steak berulang kali
//   (armTo bergantian) — BISA (prop ["point", k] baru di toon.ts).
// - "brushed it with egg wash" -> close-up kuas mengoles pastry (kuas di
//   tangan, kontak kelihatan) — BISA (brush Fx + egg wash sheen).
// - "stacked three slices of American cheese" -> tiga iris keju kuning
//   diletakkan satu per satu di atas daging — BISA (cheese muncul berurutan).
// - "scored patterns into the crust" -> close-up pisau menggores pola di
//   pastry — BISA (knife Fx + score lines muncul).
// - "finished with barbecue sauce and chilies" -> saus dituang melingkar +
//   cabai ditabur — BISA (sauce swirl Fx + chili Fx).
// - "Everyone tasted it" -> tamu + koki mencicipi (garpu ke mulut, mengunyah)
//   — BISA (fork Fx di mulut + chew via headTilt kecil).
// - CTA voice over end card — BISA (end card overlay dari ENDCARD_START).
//
// TABEL KONTINUITAS (every change happens ON SCREEN in the named setup):
// - Pria: di meja + kacamata (S1-S2 sampai f283) -> lepas kacamata, di meja
//   (S2 f283 - S12) -> di dapur memasak (S13, tangan saja di cutaway —
//   TIDAK KELIHATAN, hanya kuas/pisau) -> mencicipi (S14) -> toque koki
//   kepala (S15). Outfit sama (jas abu-abu, kemeja putih); kacamata hitam
//   HANYA S1-S2 f<283, lalu di meja (Fx card, S2-S15).
// - Pelayan: mencatat pesanan (S2 latar) -> membawa steak (S3 latar) ->
//   membawa kembali (S5) -> membawa steak kedua (S6) -> memanggil koki
//   (S10b) -> mencicipi (S14). Outfit sama (jas hitam + dasi kupu).
// - Koki kepala: di dapur (S8 awal) -> menyerbu keluar (S8) -> memasak
//   sendiri (S9) -> di meja mendengar cacat (S10) -> setuju (S11) ->
//   mencicipi + marah (S14) -> dipecat, jalan keluar (S14). Outfit sama
//   (toque hitam tinggi + jas hitam + syal biru).
// - Tamu: di meja-meja (S2, S8, S14). Staf dapur: di dapur (S9 latar).
// - Steak: piring 1 (S1, S3, S4) -> dibawa kembali (S5) -> piring 2 (S6,
//   ditolak) -> steak koki (S9, S10) -> Wellington (S13, S14).
// - Kacamata hitam: di wajah pria (S1-S2 f<283) -> di meja (S2 f>=283 - S15).
// - Langit/cahaya: sore hangat (S1-S14) -> golden (S15). Cahaya berubah
//   hanya saat cut.
export const FPS = 30;
export const TOTAL = 2186; // 72.87 s voice (72.84 s); end card overlays from f 2093
export const D0 = 0; // ground (m)
export const ENDCARD_START = 2093; // "Subscribe," 69.77 s: Subscribe + Like + Share (visual only)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants (single source of truth) ----------------
export const MAN_TABLE: [number, number] = [0, 0];       // pria's table (centre)
export const MAN_AT: [number, number] = [0, -0.9];       // pria stands here (north side of his table)
export const KITCHEN_DOOR: [number, number] = [11.5, -2]; // doorway dining room -> kitchen
export const STOVE: [number, number] = [15.5, -7.5];     // stove against kitchen north wall
export const MACRO_AT: [number, number] = [15, -4];      // Wellington island (macro cutaway)
export const CHANDELIER: [number, number] = [0, 0];      // chandelier above man's table
// 6 guest tables (x, z)
export const GUEST_TABLES: [number, number][] = [
  [-5, -5], [5, -5], [-6, 5], [6, 5], [-9.5, -1], [9, 4],
];
// guests stand on the far (north) side of their tables, facing the room
export const GUESTS: [number, number][] = [
  [-5, -5.8], [5, -5.8], [-6, 4.2], [6, 4.2], [-9.5, -1.8],
];
// kitchen staff (white jackets + white toques), S9 background — both at the
// north counter, inside the S9 camera wedge (verified by angle math).
export const STAFF: [number, number][] = [[13.5, -6.8], [14.8, -6.9]];
// S8 onlookers: diners who stand in the aisle to watch the chef storm past
// (inside the S8 wide wedge; the north-table guests are out of frame).
export const ONLOOKERS_S8: [number, number][] = [[3.5, 1.8], [-1.5, 2.2]];
// S14 tasters who gather near the man's table (inside the S14 wide wedge).
export const TASTERS_S14: [number, number][] = [[-2, 0.5], [2.5, 0.8]];

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
export const MENU = 148;      // "menu," 4.93 s — hook punch word
export const STEAK200 = 179;  // "$200" 5.97 s — "A two-hundred-dollar steak."
export const ONCE = 227;      // "Once" 7.57 s — "Once the waiter left,"
export const SLIPPED = 262;   // "slipped" 8.73 s — "...he slipped off his..."
export const SUNGLASSES = 275; // "sunglasses" 9.17 s
export const SCANNED = 292;   // "scanned" 9.73 s — "...and scanned the room."
export const ROOM = 302;      // "room." 10.07 s
export const STEAK_ARR = 337; // "arrived," 11.23 s — "The steak arrived,"
export const STEAMING = 371;  // "steaming." 12.37 s — "golden and steaming."
export const PRESSED = 423;   // "pressed" 14.10 s — "He pressed one finger..."
export const FINGER = 433;    // "finger" 14.43 s
export const INSIDE = 478;    // "inside." 15.93 s — "...the heat inside."
export const THEN = 503;      // "Then" 16.77 s — "Then he stared into..."
export const STARED = 509;    // "stared" 16.97 s
export const SHOOK = 540;     // "shook" 18.00 s — "...and shook his head."
export const HEAD = 548;      // "head." 18.27 s
export const ICE = 566;       // "Ice" 18.87 s — '"Ice cold."'
export const COLD = 572;      // "cold." 19.07 s
export const CARRIED = 615;   // "carried" 20.50 s — "The waiter carried..."
export const BACK = 628;      // "back," 20.93 s — "...the plate back,"
export const SHAKING = 639;   // "shaking." 21.30 s
export const SECOND = 656;    // "second" 21.87 s — "The second steak..."
export const WAVED = 699;     // "waved" 23.30 s — "He waved it away..."
export const LOOKING = 718;   // "looking." 23.93 s — "...without looking."
export const LUCKILY = 737;   // "Luckily," 24.57 s
export const UNLUCKILY = 782; // "Unluckily," 26.07 s
export const PLAN = 806;      // "plan." 26.87 s — "...a bigger plan."
export const STEAKS = 832;    // "Steak" 27.73 s — "Steak after steak..."
export const STORMED = 879;   // "stormed" 29.30 s — "...head chef stormed out,"
export const FURIOUS = 918;   // "furious." 30.60 s — "red-faced and furious."
export const FEARING = 940;  // "Fearing" 31.33 s — "Fearing a food critic,"
export const COOKED = 979;   // "cooked" 32.63 s — "...the chef cooked..."
export const HIMSELF = 999;  // "himself," 33.30 s — "...the next steak himself,"
export const PLATE = 1038;    // "plate." 34.60 s — "thirty years in one plate."
export const BUT = 1060;      // "But" 35.33 s — "But the man shook his head..."
export const SHOOK2 = 1070;   // "shook" 35.67 s (second head shake)
export const AGAIN = 1082;    // "again." 36.07 s
export const CALLED = 1108;   // "called" 36.93 s — "The waiter called..."
export const OVER = 1121;     // "over" 37.37 s — "...called the chef over,"
export const POINTED = 1149;  // "pointed" 38.30 s — "...the man pointed out..."
export const FLAW2 = 1174;    // "flaw" (2nd) 42.67 s — "flaw after flaw,"
export const INSULTED = 1207; // "insulted," 40.23 s — "...the chef stood insulted,"
export const THROW = 1235;    // "throw" 41.17 s — "...ready to throw him out."
export const THEN2 = 1259;    // "Then" 41.97 s — "Then the man smiled."
export const SMILED = 1274;   // "smiled." 42.47 s
export const CHEF_MYSELF = 1306; // "chef" 43.53 s — "'I'm a chef myself.'"
export const DONE = 1384;     // "done." 46.13 s — "...how it's done."
export const AGREED = 1412;   // "agreed." 47.07 s — "The chef agreed."
export const TWIST = 1448;    // "twist." 48.27 s — "Here is the twist:"
export const NEVER = 1485;    // "never" 49.50 s — "...had never been a chef."
export const CHEF3 = 1498;    // "chef." 49.93 s
export const MCD = 1539;      // "McDonald's," 51.30 s
export const ONE_DISH = 1575; // "one" 52.50 s — "...he knew one dish by heart:"
export const HEART = 1590;    // "heart." 53.00 s
export const PASTRY = 1614;   // "Pastry," 53.80 s — macro Wellington starts
export const EGG = 1636;      // "egg" 54.53 s — "egg wash,"
export const BEEF = 1662;     // "beef" 55.40 s — "...and the beef inside."
export const STACKED = 1700;  // "stacked" 56.67 s — "Then he stacked three..."
export const CHEESE = 1732;   // "cheese" 57.73 s — "...American cheese on top,"
export const SCORED = 1790;   // "scored" 59.67 s — "...scored patterns..."
export const PATTERNS = 1796; // "patterns" 59.87 s
export const CRUST = 1815;    // "crust," 60.50 s — "...into the crust,"
export const FINISHED = 1835; // "finished" 61.17 s — "...and finished with..."
export const SAUCE = 1854;    // "sauce" 61.80 s — "barbecue sauce and chilies."
export const CHILIES = 1868;  // "chilies." 62.27 s
export const EVERYONE = 1890; // "Everyone" 63.00 s — "Everyone tasted it."
export const TASTED = 1898;   // "tasted" 63.27 s
export const FIRED = 1952;    // "fired," 65.07 s — "...the head chef was fired,"
export const HIRED = 1999;    // "hired" 66.63 s — "...was hired in his place."
export const PLACE = 2011;    // "place." 67.03 s
export const GENIUS = 2040;   // "genius" 68.00 s — "A ten-dollar genius..."
export const TOP = 2076;      // "top." 69.20 s — "...cooked his way to the top."
export const SUBSCRIBE = 2093; // "Subscribe," 69.77 s — CTA voice starts
export const SHARE = 2132;    // "share" 71.07 s — "...like, and share..."
export const DAY = 2169;      // "day." 72.30 s — last word

// ---------------- animated world state (0..1, no pop-in anywhere) ----------------
/** no white flash in this video (no explosion, no lightning) */
/** FLASH PUTIH 7 FRAME (efek visual + SFX, Kondo 5 Des 2026): flash di cut ke S12
 *  (f1435, "Here is the twist") — 1 efek besar per shot, tepat di frame aksi.
 *  Infrastruktur sudah ada di tsx (flashAt(f) -> overlay putih); di sini daftar
 *  frame awal flash + kurva redanya (terang di awal, reda kuadrat — seperti kilat). */
export const FLASHES: number[] = [1435];
export const flashAt = (f: number): number => {
  for (const s of FLASHES) {
    if (f >= s && f < s + 7) {
      const u = (f - s) / 7;
      return 0.85 * (1 - u) * (1 - u);
    }
  }
  return 0;
};
/** sunglasses 1 (on the man's face) .. 0 (off, on the table): removal
 *  244-266 ("slipped off his sunglasses" f244-266); on the table ever after. */
export const sunglassesAt = (f: number): number => {
  if (f < SLIPPED) return 1;
  if (f < 283) return 1 - smooth((f - SLIPPED) / 21);
  return 0;
};
/** finger press 0 (hovering) .. 1 (pressed into the meat): descends 408-440
 *  ("pressed" f412), holds through "inside." (f469-480), releases 470-497. */
export const pressAt = (f: number): number => {
  if (f < 420 || f >= 503) return 0;
  if (f < 448) return smooth((f - 420) / 28);
  if (f < 479) return 1;
  return 1 - smooth((f - 479) / 24) * 0.7;
};
/** head shake in degrees (sinusoid, ~3 shakes): first shake 545-561
 *  ("shook his head." f545-556), second shake 1168-1181 (S10a). */
export const shakeAt = (f: number): number => {
  for (const [t0, t1] of [[SHOOK, 553], [SHOOK2, 1082]] as const) {
    if (f >= t0 && f <= t1) {
      const u = (f - t0) / (t1 - t0);
      return Math.sin(u * Math.PI * 3) * 7 * (1 - u * 0.4);
    }
  }
  return 0;
};
/** chef nod (headTilt degrees, 2 nods): agreement 1523-1539 ("agreed." f1530).
 *  RUMUS HIDUP 5 Des v2: ANTISIPASI (f1398-1405 kepala terangkat -2° sebelum
 *  mengangguk) + OVERSHOOT (paruh negatif sinus melewati netral lalu kembali). */
export const nodAt = (f: number): number => {
  if (f < 1398 || f > 1420) return 0;
  if (f < 1405) return -2 * smooth((f - 1398) / 7);
  const u = (f - 1405) / 15;
  return Math.sin(u * Math.PI * 2) * 6;
};
/** man's dismissive wave 0..1: hand raises 725-734 ("waved" f728), waves
 *  734-748, lowers 748-756 ("looking." f748). */
export const waveAt = (f: number): number => {
  if (f < 697 || f > 726) return 0;
  if (f < 704) return smooth((f - 697) / 7);
  if (f < 718) return 0.6 + 0.4 * Math.sin((f - 704) * 0.55);
  return 1 - smooth((f - 718) / 8);
};
/** steam phase 0..1 (30 f cycle): steak steam S3 (319-497) + pan steam S9. */
export const steamAt = (f: number): number => ((f % 30) / 30);
/** pan flame flicker 0.75..1: S9 cooking (1021-1156). */
export const flameAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.55) * Math.sin(f * 0.23 + 1.7);
/** Wellington build progress (S13 macro, 1729-2000): each stage 0..1.
 *  pastry 1729-1741 | egg wash sheen 1750-1773 | beef 1768-1784 |
 *  cheese slices 1/2/3 at 1811/1827/1843 | score lines 1898-1923 |
 *  sauce swirl 1940-1969 | chilies 1969-1986. */
export const wellingtonAt = (f: number) => {
  const st = (a: number, b: number) => (f < a ? 0 : f >= b ? 1 : smooth((f - a) / (b - a)));
  return {
    pastry: st(PASTRY, 1741),
    eggWash: st(EGG, 1773),
    beef: st(BEEF, 1784),
    cheeseN: f < STACKED ? 0 : f < 1827 ? 1 : f < 1843 ? 2 : 3,
    score: st(SCORED, CRUST),
    sauce: st(FINISHED, SAUCE + 9),
    chili: st(SAUCE + 9, CHILIES + 9),
  };
};
/** tasting 0..1: fork rises to the mouth 2000-2010 ("tasted" f2010), chew
 *  2010-2019, lowers after 2019. */
export const tasteAt = (f: number): number => {
  if (f < EVERYONE || f >= 1912) return 0;
  if (f < TASTED) return smooth((f - EVERYONE) / 8);
  if (f < 1907) return 1;
  return 1 - smooth((f - 1907) / 5);
};
// ---------------- dialogue lip-sync (Kondo 5 Des 2026: karakter yang
// berbicara langsung pakai suara beda + bibir bergerak sinkron) ----------------
/** Kata-kata dialog langsung pria (Briggs), dari words.json baru (Miles 130):
 *  "Ice cold." (S4) + "I'm a chef myself. Let me into your kitchen, and I'll
 *  show you how it's done." (S11). [startF, endF] per kata. */
export const DIALOGUE_WORDS: [number, number][] = [
  [566, 572],
  [572, 581],
  [1300, 1306],
  [1306, 1306],
  [1306, 1311],
  [1311, 1322],
  [1340, 1342],
  [1342, 1346],
  [1346, 1351],
  [1351, 1354],
  [1354, 1362],
  [1362, 1366],
  [1366, 1370],
  [1370, 1373],
  [1373, 1377],
  [1377, 1380],
  [1380, 1384],
  [1384, 1389],
];
/** talkAt(f): 0 = mulut diam (pakai mulut ekspresi); 0.35-1 = berbicara
 *  (mulut "O" terbuka: 1 di tengah kata, 0.35 di jeda antar-kata dalam satu
 *  kalimat dialog). */
export const talkAt = (f: number): number => {
  for (const [a, b] of DIALOGUE_WORDS) {
    if (f >= a && f <= b) {
      const u = (f - a + 1) / (b - a + 2);
      return 0.5 + 0.5 * Math.sin(Math.PI * u);
    }
  }
  for (let i = 0; i < DIALOGUE_WORDS.length - 1; i++) {
    const [, b] = DIALOGUE_WORDS[i];
    const [a2] = DIALOGUE_WORDS[i + 1];
    if (f > b && f < a2 && a2 - b <= 12) return 0.35;
  }
  return 0;
};


// ---------------- character positions ----------------
const lerpKeys = (keys: [number, number][], f: number): number => {
  let x = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, x0] = keys[i - 1], [f1, x1] = keys[i];
    if (f >= f0 && f <= f1) return x0 + (x1 - x0) * smooth((f - f0) / Math.max(1, f1 - f0));
    x = x1;
  }
  return x;
};
export type CharState = { x: number; y: number; z: number; mode: string };
/** MAN (grey suit + white shirt; sunglasses S1-S2 f<266; toque S15 only):
 *  always at his table (0,0,-0.9) except S13 (in the kitchen, unseen — the
 *  macro cutaway shows hands/tools only). Hard cuts hide repositioning. */
export const manAt = (f: number): CharState => {
  void f;
  return { x: MAN_AT[0], y: 0, z: MAN_AT[1], mode: "table" };
};
/** WAITER (black jacket + bow tie + tray): takes the order (S2, near the
 *  man's table) -> at the table for "Ice cold." (S4) -> carries the plate
 *  back (S5: walks 7.2->10.5, MAJU 1.96 m/s) -> second steak (S6) -> calls
 *  the chef (S10b) -> tastes (S14). */
const WAITER_X: [number, number][] = [
  [0, -1.5], [502, -1.5], [503, 0.85], [603, 0.85], [604, 7.2], [655, 10.5], [656, 0.75], [1258, 0.75], [1259, -1.4], [1890, -1.4], [1891, -1.2], [2186, -1.2],
];
const WAITER_Z: [number, number][] = [
  [0, 0.8], [502, 0.8], [503, -0.3], [603, -0.3], [604, -1.4], [655, -1.9], [656, 0.0], [1258, 0.0], [1259, 0.3], [1890, 0.3], [1891, 0.5], [2186, 0.5],
];
export const waiterAt = (f: number): CharState => {
  const walking = f >= 604 && f < 655;
  const mode = walking ? "walk" : f >= 1101 && f < 1130 ? "call" : "idle";
  return { x: lerpKeys(WAITER_X, f), y: 0, z: lerpKeys(WAITER_Z, f), mode };
};
/** walk phase for the waiter S5: distance along the path / 1.6 m per cycle. */
export const waiterPhase = (f: number): number => {
  if (f < 604) return 0;
  const u = clamp01((f - 604) / 51);
  const dx = (10.5 - 7.2) * u, dz = (-1.9 + 1.4) * u;
  return (Math.hypot(dx, dz) / 1.6) % 1;
};
/** HEAD CHEF (tall black toque + black jacket + blue scarf): in the kitchen
 *  (S8 start) -> STORMS out to the man's table (893-1021, 8.1 m in 108 f =
 *  2.25 m/s, brisk angry walk) -> cooks at the stove (S9) -> at the table
 *  (S10-S12) -> tastes (S14) -> FIRED: walks away toward the kitchen door
 *  (2074-2162, 5.1 m, 1.75 m/s) -> gone (S15). */
const CHEF_X: [number, number][] = [
  [0, 11.5], [831, 11.5], [889, 7], [940, 3.5], [941, 15.5], [1059, 15.5], [1060, 0.55], [1951, 0.55], [2031, 6], [2186, 6],
];
const CHEF_Z: [number, number][] = [
  [0, -2], [831, -2], [889, -1.2], [940, -0.8], [941, -6.5], [1059, -6.5], [1060, -0.9], [1951, -0.9], [2031, -1.5], [2186, -1.5],
];
export const chefAt = (f: number): CharState => {
  const storming = f >= 832 && f < 940;
  const exiting = f >= 1952 && f < 2031;
  const mode = storming || exiting ? "walk" : f >= 940 && f < 1060 ? "cook" : "idle";
  return { x: lerpKeys(CHEF_X, f), y: 0, z: lerpKeys(CHEF_Z, f), mode };
};
/** walk phase for the chef: storm path (893-1021) + exit path (2074-2162). */
export const chefPhase = (f: number): number => {
  if (f >= 832 && f < 940) {
    const seg = (a: number, b: number, d: number) => (f <= a ? 0 : f >= b ? d : d * smooth((f - a) / (b - a)));
    const d = seg(832, 889, Math.hypot(11.5 - 7, -2 + 1.2)) + seg(889, 940, Math.hypot(7 - 3.5, -1.2 + 0.8));
    return (d / 1.6) % 1;
  }
  if (f >= 1952 && f < 2031) {
    const d = Math.hypot(6 - 0.9, -1.5 + 0.9) * smooth((f - 1952) / 79);
    return (d / 1.6) % 1;
  }
  return 0;
};
/** GUESTS: at their tables (S2, S8, S14); fixed positions from GUESTS. */
export const guestAt = (i: number): CharState => ({ x: GUESTS[i][0], y: 0, z: GUESTS[i][1], mode: "idle" });
/** KITCHEN STAFF: in the kitchen (S9 background); fixed from STAFF. */
export const staffAt = (i: number): CharState => ({ x: STAFF[i][0], y: 0, z: STAFF[i][1], mode: "idle" });

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "plate" | "scan" | "press" | "cold" | "carry" | "wave" | "deadpan" | "storm" | "cook" | "twoshot" | "chef" | "twist" | "macro" | "taste" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 227, light: "day", crowd: "hook", tau: (t) => t },        // hook: CU pria + kacamata hitam, steak $200, low angle (S1b cut f174: CU piring)
  { id: 2, a: 227, b: 326, light: "day", crowd: "scan", tau: (t) => t },      // medium 3/4: lepas kacamata, memindai ruangan
  { id: 3, a: 326, b: 503, light: "day", crowd: "press", tau: (t) => t },     // CU steak + jari menekan daging (cut f420: press)
  { id: 4, a: 503, b: 604, light: "day", crowd: "cold", tau: (t) => t },      // CU wajah pria + pelayan, geleng — "Ice cold."
  { id: 5, a: 604, b: 655, light: "day", crowd: "carry", tau: (t) => t },     // tracking side: pelayan membawa piring kembali (MAJU)
  { id: 6, a: 655, b: 737, light: "day", crowd: "wave", tau: (t) => t },      // medium: steak kedua, pria melambaikan tangan menolak
  { id: 7, a: 737, b: 832, light: "day", crowd: "deadpan", tau: (t) => t },   // deadpan medium: pria smug di meja
  { id: 8, a: 832, b: 940, light: "day", crowd: "storm", tau: (t) => t },    // wide: koki kepala menyerbu keluar dapur, merah marah
  { id: 9, a: 940, b: 1060, light: "day", crowd: "cook", tau: (t) => t },    // kitchen CU: koki memasak steak sendiri, pan + api + uap
  { id: 10, a: 1060, b: 1259, light: "day", crowd: "twoshot", tau: (t) => t }, // two-shot meja: geleng / panggil koki / tunjuk cacat / terhina
  { id: 11, a: 1259, b: 1435, light: "day", crowd: "chef", tau: (t) => t },    // medium: "I'm a chef myself", koki mengangguk setuju
  { id: 12, a: 1435, b: 1614, light: "day", crowd: "twist", tau: (t) => t },   // medium/OTS twist: "never been a chef... McDonald's"
  { id: 13, a: 1614, b: 1890, light: "day", crowd: "macro", tau: (t) => t },   // MACRO CUTAWAY BERSIH: Beef Wellington (orbit pelan)
  { id: 14, a: 1890, b: 2031, light: "day", crowd: "taste", tau: (t) => t },   // medium-wide: mencicipi, koki dipecat, pria dipekerjakan
  { id: 15, a: 2031, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t }, // FINALE golden: pria memakai toque koki kepala baru + end card
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. XFADE kosong. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- camera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });

// ---- framings: tiap shot memakai ruang 3D — foreground + midground +
// background jelas, arah kamera BERVARIASI, JANGAN dua shot berurutan dari
// sudut yang sama (aturan 30°: geser ≥30° ATAU ganti 2 ukuran).
// Lensa di sini = vertical fov: 24mm→53°, 28mm→46°, 35mm→38°, 50mm→27°.
// CATATAN 9:16: horizontal half-fov cuma ~11-13° di fov 40-46 — two-shot
// HARUS menaruh kedua orang dekat garis pandang (lihat catatan posisi).
// Semua kamera dihitung supaya kaki karakter utuh (sudut vertikal kaki ≤
// ~18° di bawah sumbu pandang, dalam half-fov vertikal 20-23°).
// S1a hook — low angle CU (fov 42): pria BESAR di tengah (60-70% tinggi frame),
// meja + piring steak di foreground bawah, jendela kisi + lampu di latar.
// Push-in 0,0022 + punch 0,006 di "menu." f148.
// S1b cut f174 — CU piring steak: kamera di atas meja, steak mengisi frame.
const S1a = (f: number) => dolly([0.3, 1.2, 2.4], [0, 1.15, -0.9], pushK(f, 0, 0.0022, 0.006), { fov: 40 }); // HOOK 5 Des v2 (Kondo: hook 3 detik = shot terbaik, karakter 60-70%): kamera lebih dekat + fov 42 — pria dominan, dinding kosong hilang; GATE FIX v3: z 2.6->2.4 + fov 40, pria ~50%->~60% frame
const S1b = (f: number) => dolly([0.7, 1.3, 1.2], [0, 0.85, 0.1], pushK(f, 174, 0.0015), { fov: 36 }); // GATE FIX 5 Des v2: kamera lama [0.5,1.7,1.9] fov 40 terlalu jauh — setengah frame atas lantai/karpet kosong; v2 [0.45,1.45,1.6] fov 38 malah bikin botol menjulang menutupi steak; v3 datang dari KANAN (x +0.7) supaya botol (kiri meja) keluar frame, piring mengisi lebar frame seperti macro S13
// S2: medium 3/4 — S2a dari tenggara (pria melepas kacamata, pelayan mencatat
// di latar kiri); S2b cut f292 ("scanned"): sisi berlawanan dari barat-daya,
// pria menoleh memeriksa ruangan.
const S2a = (f: number) => dolly([2.4, 1.6, 2.4], [0, 1.3, -0.7], pushK(f, 227, 0.0015), { fov: 42 });
const S2b = (f: number) => dolly([-2.2, 1.6, 2.6], [0, 1.3, -0.7], pushK(f, 292, 0.0015), { fov: 42 });
// S3: CU steak — S3a arrive (kamera di atas meja, steak + uap); S3b cut f420
// ("pressed"): lebih dekat, tangan + jari masuk dari atas frame.
const S3a = (f: number) => dolly([0.6, 1.6, 1.7], [0, 0.85, 0.1], pushK(f, 326, 0.0015), { fov: 42 });
const S3b = (f: number) => dolly([0.35, 1.4, 1.3], [0, 0.85, 0.05], pushK(f, 420, 0.0015), { fov: 40 });
// S4: CU wajah pria + pelayan — pria di tengah, pelayan di kanan dekat sumbu
// (x 0.85), kepala menggeleng 545-561, "Ice cold." 580-592.
const S4a = (f: number) => dolly([0.1, 1.5, 2.7], [0.45, 1.4, -0.7], pushK(f, 503, 0.002), { fov: 40 }); // GATE FIX 5 Des v2: kamera lama memotong pelayan di tepi kanan (x 0.85 di luar half-fov)
// S5: tracking side — kamera mengikuti pelayan dari selatan, OFFSET TETAP
// (0.5 m di belakang + 3.5 m selatan pelayan), glide 51 f penuh sepanjang
// shot: kamera x 6.7 -> 10.0, pelayan MAJU 7.2 -> 10.5. GATE FIX 5 Des v2:
// kamera lama meluncur 9.7 m (x 1.1->10.8) sementara pelayan cuma jalan 3.3 m —
// di tengah shot (f630) pelayan 3.3 m di kanan sumbu pandang, KELUAR FRAME,
// frame isinya lantai kosong. Kamera baru bergerak SAMA dengan pelayan.
const S5a = (f: number) => dolly([6.7, 1.6, 2.1], [7.2, 1.2, -1.4], pushK(f, 604, 0.0008), { fov: 42 });
const S5b = (f: number) => dolly([10.0, 1.6, 1.6], [10.5, 1.2, -1.9], pushK(f, 604, 0.0008), { fov: 42 });
// S6: medium — steak kedua, pria melambaikan tangan menolak tanpa melihat
// (kepala menoleh ke samping, wave 725-756). Pelayan + piring di kanan.
// Kamera dari TIMUR (90° dari S7 frontal): pria + pelayan dekat sumbu.
const S6a = (f: number) => dolly([2.8, 1.55, 1.6], [0.2, 1.3, -0.5], pushK(f, 655, 0.0015), { fov: 42 });
// S7: deadpan medium — pria smug di meja, frontal, push-in pelan.
const S7a = (f: number) => dolly([0.2, 1.5, 3.0], [0, 1.3, -0.7], pushK(f, 737, 0.0015), { fov: 40 });
// S8: wide — dari barat-daya atas (meja tamu T3 jadi foreground kiri),
// koki menyerbu dari pintu dapur (x 11.5) ke meja pria, wajah merah marah.
const S8a = (f: number) => dolly([-8.5, 2.6, 8.0], [5, 1.2, -1.5], pushK(f, 832, 0.001), { fov: 50, roll: 0.07 }); // DUTCH 5 Des v2 (gaya referensi 2.5D): roll 0.07 (~4°) — koki menyerbu marah, suasana janggal; sistem kamera sudah dukung roll (world.ts rotateZ)
// S9: kitchen CU — dari tenggara dapur, koki di kompor (profil kanan),
// pan + api + uap di depan koki, staf dapur di latar.
const S9a = (f: number) => dolly([18.5, 1.7, -4.5], [15.3, 1.1, -6.6], pushK(f, 940, 0.0015), { fov: 42 });
// S10: two-shot meja, 4 sub-cut sesuai beat —
// S10a 1156-1206 two-shot pria + koki (pria geleng 1168-1181);
// S10b 1206-1252 pelayan + pria (pelayan memanggil koki, melambai);
// S10c 1252-1306 pria menunjuk cacat (point prop, kamera lebih dekat);
// S10d 1306-1375 CU koki terhina (merah marah, pria di tepi kiri).
const S10a = (f: number) => dolly([0.1, 1.55, 3.3], [0.25, 1.35, -0.8], pushK(f, 1060, 0.0015), { fov: 44 });
const S10b = (f: number) => dolly([-1.3, 1.55, 3.0], [-0.7, 1.35, -0.7], pushK(f, 1101, 0.0015), { fov: 42 });
const S10c = (f: number) => dolly([0.3, 1.5, 2.6], [0, 1.2, -0.6], pushK(f, 1149, 0.0015), { fov: 44 });
const S10d = (f: number) => dolly([1.0, 1.5, 3.6], [0.3, 1.35, -0.9], pushK(f, 1201, 0.0015), { fov: 40, roll: 0.06 }); // DUTCH 5 Des v2 (skill stickman 2.5D: min 3 dutch/low — S1a low + S8 dutch + S10d dutch): koki terhina siap mengusir = janggal/tegang, roll ~3.5°
// S11: medium — pria tersenyum (1274), "I'm a chef myself", koki mengangguk
// setuju (1405-1420). Frontal, dua orang dekat sumbu.
const S11a = (f: number) => dolly([0, 1.5, 2.9], [0.1, 1.35, -0.8], pushK(f, 1259, 0.0015), { fov: 40 }); // GATE FIX 5 Des v2: look x -0.1->0.1 — koki di x 0.55 (10° dari sumbu, setengah wajah terpotong tepi kanan); pria -0.35 + koki 0.55 kini simetris ±7°
// S12: OTS — kamera di belakang-bahu koki (koki besar di kanan foreground,
// pria di tengah-kiri): koki di-override cast.ts ke (0.3,-0.9) di shot ini,
// pria (-0.35,-0.9), kamera (1.2,1.75,0.8) — koki 9.7° dari sumbu (dalam
// half-fov ~13° di fov 42).
const S12a = (f: number) => dolly([1.2, 1.75, 0.8], [-0.1, 1.3, -0.9], pushK(f, 1435, 0.0015), { fov: 42 });
// S13: MACRO — kamera di atas island (15,-4), menunduk ~50° ke Wellington;
// orbit pelan ~25° sepanjang shot (signature move): S13a -> S13b glide 276 f.
const S13a = (f: number) => dolly([15, 2.5, -3.0], [15, 0.97, -4.0], pushK(f, 1614, 0.0008), { fov: 36 }); // GATE FIX 5 Des: lebih dekat+curam, piring dominan, panci gantung keluar frame
const S13b = (f: number) => dolly([15.59, 2.5, -3.13], [15, 0.97, -4.0], pushK(f, 1614, 0.0008), { fov: 36 });
// S14: medium-wide — dari barat-daya (meja tamu jadi foreground), semua
// mencicipi, koki dipecat + jalan keluar ke arah dapur.
const S14a = (f: number) => dolly([-6.5, 2.3, 7.0], [2.5, 1.2, -1.0], pushK(f, 1890, 0.001), { fov: 48 });
// S15: FINALE golden — medium pria + toque baru, crane up pelan (kamera naik
// 1.5 -> 2.0, look naik 1.35 -> 1.5) sepanjang shot; end card dari f2093.
const S15a = (f: number) => dolly([0.3, 1.5, 3.1], [0, 1.35, -0.8], pushK(f, 2031, 0.0012), { fov: 40 });
const S15b = (f: number) => dolly([0.3, 2.0, 3.1], [0, 1.5, -0.8], pushK(f, 2031, 0.0012), { fov: 40 });

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: S1a },
    { f: 174, cut: true, s: S1b },
  ],
  2: [
    { f: 227, s: S2a },
    { f: 292, cut: true, s: S2b },
  ],
  3: [
    { f: 326, s: S3a },
    { f: 420, cut: true, s: S3b },
  ],
  4: [{ f: 503, s: S4a }],
  5: [
    { f: 604, s: S5a },
    { f: 604, dur: 51, s: S5b },
  ],
  6: [{ f: 655, s: S6a }],
  7: [{ f: 737, s: S7a }],
  8: [{ f: 832, s: S8a }],
  9: [{ f: 940, s: S9a }],
  10: [
    { f: 1060, s: S10a },
    { f: 1101, cut: true, s: S10b },
    { f: 1149, cut: true, s: S10c },
    { f: 1201, cut: true, s: S10d },
  ],
  11: [{ f: 1259, s: S11a }],
  12: [{ f: 1435, s: S12a }],
  13: [
    { f: 1614, s: S13a },
    { f: 1614, dur: 276, s: S13b },
  ],
  14: [{ f: 1890, s: S14a }],
  15: [
    { f: 2031, s: S15a },
    { f: 2031, dur: 177, s: S15b },
  ],
};

// No impact kick in this video (no explosion, no burst — skill TANPA GETAR).
export const kickAt = (_t: number) => 0;
export const camAt = (id: number, f: number): Cam => run(CAMS[id], f);
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens: EASY version has NO depth of field (all shots sharp) ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [{ f: 0, cInf: 0 }];
export const dofAt = (_f: number) => ({ cInf: 0, focus: undefined as ((f: number) => V3) | undefined });
export const focusAt = (id: number, f: number): V3 => camAt(id, f).look;

export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
/** No foreground kits: foreground comes from world props (tables, lamps,
 *  chandelier) in build.ts, not kits. */
export const FOREGROUND: Fg[] = [];
