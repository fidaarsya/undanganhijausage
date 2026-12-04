import { createContext, useContext, useRef, useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1];
export const I = (n) => `/images/${n}.webp`;

// Mode ringan untuk HP Android / perangkat low-end: tanpa blur, tanpa goyang terus-menerus, pohon lebih sedikit
export const LITE = typeof navigator !== "undefined" && (/Android/i.test(navigator.userAgent) || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4);
if (LITE && typeof document !== "undefined") document.documentElement.classList.add("lite");
const nb = (o) => { if (!LITE) return o; const { filter, ...r } = o; return r; };

// ===== Animasi masuk: halus, dari kecil ke besar, dengan pegas (spring) =====
const SPRING = { type: "spring", stiffness: 110, damping: 15, mass: 0.9 };
const SOFT = { type: "spring", stiffness: 70, damping: 16, mass: 1 };
const VARS = {
  rise: { from: { opacity: 0, y: 44, scale: 0.96, filter: "blur(10px)" }, tr: { ...SOFT, opacity: { duration: 0.9 }, filter: { duration: 1.1 } } },
  zoom: { from: { opacity: 0, y: 36, scale: 0.55, filter: "blur(10px)" }, tr: { ...SPRING, opacity: { duration: 0.7 }, filter: { duration: 0.9 } } },
  pop: { from: { opacity: 0, scale: 0.2, rotate: -14, filter: "blur(6px)" }, tr: { type: "spring", stiffness: 160, damping: 11, mass: 0.8, opacity: { duration: 0.5 }, filter: { duration: 0.7 } } },
};
export const Reveal = ({ children, delay = 0, y, x = 0, v = "rise", className = "", style }) => {
  const k = VARS[v] || VARS.rise;
  return (
    <motion.div className={className} style={style} initial={{ ...nb(k.from), x, ...(y != null ? { y } : {}) }}
      whileInView={nb({ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, filter: "blur(0px)" })}
      viewport={{ once: true, amount: 0.2 }} transition={{ ...k.tr, delay }}>{children}</motion.div>
  );
};

// Posisi sudut dari nama class (tl/tr/bl/br/tree-l/peacock-r/garland) => titik pangkal animasi & goyangan
const corner = (c = "") => {
  const f = c.split(" ")[0];
  const right = f === "tr" || f === "br" || /-r$/.test(f);
  const bottom = f === "bl" || f === "br" || /peacock|garland/.test(f);
  return { ox: right ? "100%" : "0%", oy: bottom ? "100%" : "0%" };
};
const OFF = { top: { y: -40 }, bottom: { y: 40 }, left: { x: -60 }, right: { x: 60 }, none: {} };
// Ornamen: tumbuh dari sudut (kecil -> besar, sedikit berputar), lalu bergoyang pelan
export const Flora = ({ src, className = "", from = "bottom", delay = 0, sway = 0, par = 0, flip, style }) => {
  const reduce = useReducedMotion();
  const { ox, oy } = corner(className);
  const rot = ox === "100%" ? 10 : -10;
  return (
    <div className={`flora ${className}`} style={style}>
      <motion.div style={{ transformOrigin: `${ox} ${oy}` }} initial={{ opacity: 0, scale: 0.4, rotate: rot, ...OFF[from] }} whileInView={{ opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.1 }} transition={{ type: "spring", stiffness: 38, damping: 13, mass: 1.2, delay, opacity: { duration: 1.2, delay } }}>
        <motion.img src={src} alt="" draggable="false" loading="lazy" decoding="async"
          style={{ scaleX: flip ? -1 : 1, originX: ox, originY: oy }}
          animate={sway && !reduce ? { rotate: [-sway, sway, -sway] } : undefined}
          transition={{ duration: 6 + (delay % 3), repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>
    </div>
  );
};

// Judul: kicker melebar, judul naik dari balik topeng, ornamen garis memanjang
export const Title = ({ kicker, text }) => (
  <motion.div className="title" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.28 }}>
    <motion.span className="kicker" variants={{ hide: { opacity: 0, letterSpacing: "0.7em", y: 10 }, show: { opacity: 1, letterSpacing: "0.32em", y: 0 } }} transition={{ duration: 1.5, ease: EASE }}>{kicker}</motion.span>
    <span className="title-mask"><motion.h2 className="script" variants={{ hide: { y: "110%", rotate: 3, opacity: 0 }, show: { y: "0%", rotate: 0, opacity: 1 } }} transition={{ duration: 1.5, ease: EASE }}>{text}</motion.h2></span>
    <motion.img className="divider" src={I("b07")} alt="" loading="lazy" variants={{ hide: { opacity: 0, scaleX: 0.1 }, show: { opacity: 1, scaleX: 1 } }} transition={{ duration: 1.4, ease: EASE }} />
  </motion.div>
);

export const PhotoArch = ({ src, alt = "", delay = 0, onClick, className = "" }) => (
  <Reveal delay={delay} v="zoom" className={`arch ${className}`}><div className="arch-in" onClick={onClick}>
    <motion.img src={src} alt={alt} loading="lazy" decoding="async" initial={{ scale: 1.35 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: EASE, delay: delay + 0.1 }} />
    <i className="glare" /></div></Reveal>
);

export function useCountdown(date) {
  const [t, setT] = useState({ Hari: 0, Jam: 0, Menit: 0, Detik: 0 });
  useEffect(() => {
    const f = () => { const d = Math.max(0, new Date(date) - Date.now());
      setT({ Hari: Math.floor(d / 864e5), Jam: Math.floor(d / 36e5) % 24, Menit: Math.floor(d / 6e4) % 60, Detik: Math.floor(d / 1e3) % 60 }); };
    f(); const i = setInterval(f, 1000); return () => clearInterval(i);
  }, [date]);
  return t;
}
export const Countdown = ({ date, className = "" }) => {
  const t = useCountdown(date);
  return (
    <motion.div className={`count ${className}`} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.5 }} transition={{ staggerChildren: 0.14, delayChildren: 0.2 }}>
      {Object.entries(t).map(([k, v]) => (
        <motion.div key={k} variants={{ hide: { opacity: 0, scale: 0.3, y: 24, rotate: -8 }, show: { opacity: 1, scale: 1, y: 0, rotate: 0 } }} transition={{ type: "spring", stiffness: 180, damping: 12 }}>
          <b>{String(v).padStart(2, "0")}</b><small>{k}</small>
        </motion.div>
      ))}
    </motion.div>
  );
};

// ===== Musik global (satu audio untuk seluruh aplikasi) =====
const MusicCtx = createContext(null);
export const useMusic = () => useContext(MusicCtx);
export function MusicProvider({ src, children }) {
  const a = useRef(null), fade = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const play = async () => {
    const el = a.current; if (!el) return;
    try {
      el.volume = 0; await el.play(); setPlaying(true); setBlocked(false);
      clearInterval(fade.current); let v = 0;
      fade.current = setInterval(() => { v = Math.min(0.7, v + 0.035); el.volume = v; if (v >= 0.7) clearInterval(fade.current); }, 90); // fade-in ~1.8 dtk
    } catch { setBlocked(true); setPlaying(false); }
  };
  const pause = () => { clearInterval(fade.current); a.current?.pause(); setPlaying(false); };
  return (
    <MusicCtx.Provider value={{ playing, blocked, play, pause, toggle: () => (playing ? pause() : play()) }}>
      <audio ref={a} src={src} loop preload="auto" onError={() => setBlocked(true)} />{children}
    </MusicCtx.Provider>
  );
}
export const MusicToggle = () => {
  const { playing, toggle, blocked } = useMusic();
  return (
    <button className={`music ${playing ? "on" : ""} ${blocked ? "blocked" : ""}`} onClick={toggle} aria-label={playing ? "Jeda musik" : "Putar musik"}>
      {playing ? <span className="bars"><i /><i /><i /></span> : <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>}
    </button>
  );
};
