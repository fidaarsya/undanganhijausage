import { motion } from "motion/react";
import { I, LITE } from "./ui";

// Transisi pohon: potongan pohon tersusun dalam 3 kolom (kiri/tengah/kanan) dan 14 baris sehingga
// SELURUH layar tertutup tanpa celah, lalu masing-masing bergeser keluar kiri/kanan membuka jalan.
const SRC = ["a02", "b05", "b18"];
const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const COLS = [-30, 6, 42], ROWS = LITE ? 6 : 14;
const PIECES = Array.from({ length: COLS.length * ROWS }, (_, i) => {
  const col = i % COLS.length, row = Math.floor(i / COLS.length);
  const left = col === 0 || (col === 1 && row % 2 === 0);
  return {
    id: i, src: SRC[i % 3], left, flip: rnd(i, 5) > 0.5, rot: (rnd(i, 6) - 0.5) * 24,
    top: (row / (ROWS - 1)) * 100 - 30 + (rnd(i, 1) - 0.5) * 6,
    x: COLS[col] + (rnd(i, 2) - 0.5) * 6,
    w: 100 + rnd(i, 4) * 26,
    delay: 2.2 + rnd(i, 7) * 0.7, dur: 2.2 + rnd(i, 8) * 0.9,
  };
});
// Android / HP ringan: kanopi sudah digabung jadi 1 gambar, lalu dibelah 2 yang bergeser keluar.
// Hanya 2 layer GPU (bukan 18-42), sehingga tidak patah / tidak ada kotak putih.
function CanopyLite() {
  const T = { x: { duration: 2.6, delay: 2.4, ease: [0.5, 0, 0.2, 1] }, opacity: { duration: 0.8 }, scale: { duration: 2.6, delay: 2.4, ease: [0.5, 0, 0.2, 1] } };
  const half = (side) => (
    <motion.div className={`cp-half ${side}`} initial={{ opacity: 0, x: "0%", scale: 1.08 }} animate={{ opacity: 1, x: side === "l" ? "-104%" : "104%", scale: 1 }} transition={T} />
  );
  return <div className="canopy">{half("l")}{half("r")}</div>;
}
export default function Canopy() {
  if (LITE) return <CanopyLite />;
  return (
    <div className="canopy">
      {/* latar halus (hanya fade, tak pernah bergeser). Tertutup penuh oleh potongan pohon. */}
      <motion.div className="cp-back g" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 4.2, times: [0, 0.15, 0.55, 0.82], ease: "easeInOut" }} />
      {PIECES.map((p) => (
        <motion.div key={p.id} className="cp-piece" style={{ willChange: "transform, opacity", top: `${p.top}%`, left: `${p.x}%`, width: `${p.w}%`, zIndex: p.id % 5 }}
          initial={{ opacity: 0, scale: 1.5, rotate: p.rot }}
          animate={{ opacity: [0, 1, 1, 1, 1], scale: [1.5, 1, 1, 1.06, 1.18], rotate: [p.rot, p.rot, p.rot, p.rot + (p.left ? -7 : 7), p.rot + (p.left ? -12 : 12)], x: ["0%", "0%", "0%", "0%", `${p.left ? -130 : 130}%`], y: ["0%", "0%", "0%", "0%", `${(rnd(p.id, 9) - 0.6) * 40}%`] }}
          transition={{ duration: p.dur + 2.2 - 0.3, delay: 0.05 + rnd(p.id, 11) * 0.5, times: [0, 0.14, (p.delay - 0.2) / (p.dur + 1.9), (p.delay + 0.1) / (p.dur + 1.9), 1], ease: [0.45, 0, 0.2, 1] }}>
          <img className="cp-g" src={I(p.src + "-g")} alt="" style={{ transform: p.flip ? "scaleX(-1)" : "none" }} />
        </motion.div>
      ))}
    </div>
  );
}
