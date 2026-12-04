import { motion } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, EASE, LITE } from "../components/ui";

const D0 = 3.0; // dekorasi pinggir mulai tumbuh satu per satu saat kanopi terbuka
const F0 = 4.6;
const S = 1.4; // pengali kecepatan: makin besar makin lambat // kotak & tulisan mulai setelah kanopi hampir terbuka
const POP = { type: "spring", stiffness: 120, damping: 11 };
// teks dipecah per huruf: tiap huruf muncul kecil -> besar bergantian
const Letters = ({ text, d, step = 0.1 }) => (
  <span className="nm" aria-label={text}>
    {[...text].map((ch, i) => (
      <motion.span key={i} aria-hidden="true" style={{ display: "inline-block" }} initial={{ opacity: 0, y: 34, scale: 0.4, rotate: -8, ...(LITE ? {} : { filter: "blur(8px)" }) }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0, ...(LITE ? {} : { filter: "blur(0px)" }) }} transition={{ ...POP, delay: d + i * step, opacity: { duration: 0.6, delay: d + i * step }, filter: { duration: 0.8, delay: d + i * step } }}>{ch}</motion.span>
    ))}
  </span>
);

export default function Hero({ on }) {
  // L = lapisan dekorasi: tumbuh dari arah tertentu (kecil -> besar), lalu bergoyang terus
  const L = (src, cls, d, from, sway = 0, flip = false, oy = "100%") => (
    <motion.div className={`h-l ${cls}`} initial={{ opacity: 0, scale: 0.6, ...from }} animate={on ? { opacity: 1, x: 0, y: 0, scale: 1 } : {}} transition={{ duration: 3.2, delay: D0 + d, ease: EASE }}>
      <motion.img src={src} alt="" draggable="false" style={{ scaleX: flip ? -1 : 1, transformOrigin: `50% ${oy}` }}
        animate={on && sway ? { rotate: [-sway, sway, -sway] } : {}} transition={{ duration: 6 + d, repeat: Infinity, ease: "easeInOut" }} />
    </motion.div>
  );
  const A = (d, extra = {}) => ({ initial: { opacity: 0, ...extra.from }, animate: on ? { opacity: 1, ...extra.to } : {}, transition: { duration: extra.dur || 1.6, delay: D0 + d, ease: EASE } });
  return (
    <section id="home" className="hero">
      <div className="mist" />
      {L(I("b05-g"), "bush-l", 1.8, { x: -60 }, 0.8, false, "90%")}
      {L(I("b18-g"), "bush-r", 2.6, { x: 60 }, 0.8, true, "90%")}
      {L(I("a02-g"), "tree-l", 0, { x: -70, y: -20 }, 0.9, true, "100%")}
      {L(I("a02-y"), "tree-r", 0.9, { x: 70, y: -20 }, 0.9, false, "100%")}
      {L(I("a10"), "garland", 3.3, { y: 80 })}
      {L(I("a08"), "mag-l", 4.0, { y: 70 }, 0.8)}
      {L(I("b08"), "hyd-r", 4.7, { y: 70 }, 0.8)}
      {L(I("a06"), "peacock-l", 5.5, { x: -50 }, 1.3)}
      {L(I("b14"), "peacock-r", 6.4, { x: 50 }, 1.3, true)}
      {/* Kotak: baru mulai saat kanopi sudah terbuka (F0), supaya gerakannya terlihat jelas */}
      <motion.div className="hero-frame" initial={{ opacity: 0, scale: 0.55, y: 50 }} animate={on ? { opacity: 1, scale: 1, y: 0 } : {}} transition={{ type: "spring", stiffness: 28, damping: 12, mass: 1.3, delay: F0, opacity: { duration: 1.6, delay: F0 } }}>
        <motion.svg className="frame-svg" viewBox="0 0 300 380" preserveAspectRatio="none" initial={{ clipPath: "inset(50% 50% 50% 50%)" }} animate={on ? { clipPath: "inset(0% 0% 0% 0%)" } : {}} transition={{ duration: 3.2, delay: F0 + 0.2 * S, ease: EASE }}>
          <motion.path d="M26 6H274Q274 30 294 30V350Q274 350 274 374H26Q26 350 6 350V30Q26 30 26 6Z" fill="rgba(247,244,233,.58)" initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={{ duration: 3, delay: F0 + 0.8 * S }} />
          <path d="M26 6H274Q274 30 294 30V350Q274 350 274 374H26Q26 350 6 350V30Q26 30 26 6Z" fill="none" stroke="#bfae80" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <path d="M31 12H269Q269 36 288 36V344Q269 344 269 368H31Q31 344 12 344V36Q31 36 31 12Z" fill="none" stroke="#bfae80" strokeOpacity=".55" strokeWidth=".8" vectorEffect="non-scaling-stroke" />
        </motion.svg>
        <div className="hero-text">
          <motion.span className="kicker" initial={{ opacity: 0, letterSpacing: "0.8em", y: 12 }} animate={on ? { opacity: 1, letterSpacing: "0.32em", y: 0 } : {}} transition={{ duration: 2.4, delay: F0 + 1.0 * S, ease: EASE }}>The Wedding Of</motion.span>
          <h1 className="script names big">
            <Letters text={w.groom.nick} d={F0 + 1.5 * S} />
            <motion.em initial={{ opacity: 0, scale: 0, rotate: -220 }} animate={on ? { opacity: 1, scale: 1, rotate: 0 } : {}} transition={{ type: "spring", stiffness: 70, damping: 9, delay: F0 + 2.1 * S }}>&amp;</motion.em>
            <Letters text={w.bride.nick} d={F0 + 2.5 * S} />
          </h1>
          <motion.i className="h-rule" initial={{ scaleX: 0, opacity: 0 }} animate={on ? { scaleX: 1, opacity: 1 } : {}} transition={{ duration: 1.4, delay: F0 + 3.1 * S, ease: EASE }} />
          <motion.span className="date" initial={{ opacity: 0, letterSpacing: "0.9em", y: 14 }} animate={on ? { opacity: 1, letterSpacing: "0.4em", y: 0 } : {}} transition={{ duration: 1.8, delay: F0 + 3.2 * S, ease: EASE }}>{w.dateText}</motion.span>
        </div>
      </motion.div>
    </section>
  );
}
