// Gabungan test — SATU shot: bus kuning melaju pelan di jalan 3D.
// Vertical 9:16, 720x1280, 30 fps, 90 frame (3,00 dtk).
// Bus kuning (buildBus, aksi-benda.ts) melaju +x 1,5 m/dtk dari x=-4,5;
// sopir + 3 penumpang KELIHATAN lewat lubang jendela; roda berputar sesuai
// jarak (wheelRotation); kamera trackingSide mengikuti bus (followCam);
// karakter hidup (napas 0,45 Hz + kedip); siang (day) + bloom thr 1,0 +
// god rays + rim light. Dunia 3D kita: langit biru + awan + rumah + pohon
// + semak + jalan — BUKAN latar vektor datar kit.
import { toCamFn, smootherstep, type CamMove, type CamKey } from "./assets/camera/camera3d";

export const FPS = 30;
export const TOTAL = 90; // 3,00 dtk
export type V3 = [number, number, number];
export type Light = "day";

/** Bus melaju pelan 1,5 m/dtk (jalan kaki cepat ~1,4 m/dtk — bus kota pelan). */
export const BUS_START_X = -4.5;
export const BUS_SPEED = 1.5;
/** posisi bus (x) pada frame f; bus di z=0, y=0 (getaran rideBob di world). */
export const busXAt = (f: number): number => BUS_START_X + BUS_SPEED * (f / FPS);
/** jarak tempuh bus pada frame f (meter) — untuk putaran roda. */
export const busDistanceAt = (f: number): number => BUS_SPEED * (f / FPS);
/** siang sepanjang shot (satu light, tanpa pop). */
export const lightAt = (_f: number): Light => "day";

/** Kamera: SATU shot tracking + push-in pelan (creeping, sesuai skill —
 *  tidak ada hold statis). Mulai WIDE (jarak 16 m, fov 50: bus 6,4 m utuh +
 *  dunia) lalu mendekat ke MEDIUM (jarak 8 m: 4 penumpang besar, wajah +
 *  kedip terbaca), sambil mengikuti bus (kecepatan kamera = kecepatan bus
 *  1,5 m/dtk — trackingSide/followCam sudah dibuktikan di v1 tight+wide).
 *  Titik tatap bergeser +0,8 m ke depan (pusat 4 penumpang, kursi 0-3). */
const MOVE: CamMove = (u: number): CamKey => {
  const k = smootherstep(u);
  const bx = BUS_START_X + BUS_SPEED * (u * (TOTAL / FPS));
  return {
    pos: [bx, 2.4 - 0.4 * k, 16 - 8 * k],
    look: [bx + 0.8 * k, 1.3, 0],
    fov: 50,
  };
};
export const camAt = (f: number): CamKey => toCamFn(MOVE, 0, TOTAL)(f);
