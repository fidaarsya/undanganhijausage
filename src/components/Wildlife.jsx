import { motion, useReducedMotion } from "motion/react";
import { I } from "./ui";

const BIRDS = [{ top: 9, s: 40, dur: 19, d: 0, r: false }, { top: 16, s: 30, dur: 24, d: 6, r: true }, { top: 27, s: 34, dur: 28, d: 13, r: false }];
const FLIES = [{ top: 30, s: 44, img: "b03", dur: 26, d: 5, r: false, y: [0, -70, 20, -50, 0] }, { top: 55, s: 36, img: "b15", dur: 32, d: 14, r: true, y: [0, 60, -30, 50, 0] }, { top: 75, s: 40, img: "b03", dur: 36, d: 24, r: false, y: [0, -40, 30, -70, 0] }];
const IN = (r) => (r ? "calc(var(--W) + 90px)" : "-90px"), OUT = (r) => (r ? "-90px" : "calc(var(--W) + 90px)");

// FlyingBirds + FloatingButterflies + FallingPetals (satu PNG per hewan => gerak melayang, bukan kepakan sayap realistis)
export default function Wildlife({ active }) {
  const reduce = useReducedMotion();
  if (!active || reduce) return null;
  return (
    <div className="wildlife" aria-hidden="true">
      {BIRDS.map((b, i) => (
        <motion.img key={"b" + i} src={I("b13")} alt="" width={b.s} style={{ position: "absolute", top: `${b.top}vh`, left: 0, scaleX: b.r ? 1 : -1, opacity: 0.9 }}
          initial={{ x: IN(b.r) }} animate={{ x: OUT(b.r), y: [0, -26, 12, -18, 0], rotate: [-4, 5, -3, 4, -4] }}
          transition={{ x: { duration: b.dur, delay: b.d, repeat: Infinity, repeatDelay: 8, ease: "linear" }, y: { duration: 7, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 5, repeat: Infinity } }} />
      ))}
      {FLIES.map((b, i) => (
        <motion.div key={"f" + i} style={{ position: "absolute", top: `${b.top}vh`, left: 0 }} initial={{ x: IN(b.r) }}
          animate={{ x: OUT(b.r), y: b.y, rotate: [0, 10, -8, 6, 0] }}
          transition={{ x: { duration: b.dur, delay: b.d, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }, y: { duration: 8, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 5, repeat: Infinity } }}>
          <motion.img src={I(b.img)} alt="" width={b.s} style={{ scaleX: b.r ? -1 : 1 }} animate={{ scaleY: [1, 0.6, 1] }} transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <motion.i key={i} className="petal" style={{ left: `${(i * 41 + 7) % 100}%`, width: 9 + (i % 3) * 3, height: 9 + (i % 3) * 3 }}
          initial={{ y: "-8vh", opacity: 0 }} animate={{ y: "108vh", x: [0, 28, -18, 22], rotate: [0, 160, 320], opacity: [0, 0.85, 0.85, 0] }}
          transition={{ duration: 14 + (i % 4) * 3, delay: i * 2.1, repeat: Infinity, ease: "linear" }} />
      ))}
    </div>
  );
}
