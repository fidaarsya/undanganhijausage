import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, Title } from "../components/ui";

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const n = w.gallery.length;
  const go = (d) => setOpen((o) => (o + d + n) % n);
  useEffect(() => {
    if (open === null) return;
    const k = (e) => e.key === "Escape" ? setOpen(null) : e.key === "ArrowRight" ? go(1) : e.key === "ArrowLeft" ? go(-1) : 0;
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [open]);
  return (
    <section id="galeri" className="sec ivory">
      <Flora className="tl" src={I("b00")} from="top" sway={0.8} par={14} style={{ width: "42%" }} />
      <div className="inner">
        <Title kicker="Momen Bahagia" text="Galeri" />
        <div className="grid">
          {w.gallery.map((g, i) => (
            <Reveal key={g} v="zoom" delay={(i % 2) * 0.18} className={`gitem${i % 3 === 0 ? " wide" : ""}`}><img src={g} alt={`Foto ${i + 1}`} loading="lazy" decoding="async" onClick={() => setOpen(i)} /></Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.img key={open} src={w.gallery[open]} alt="" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
              onClick={(e) => e.stopPropagation()} onDragEnd={(_, i) => { if (i.offset.x < -70) go(1); else if (i.offset.x > 70) go(-1); }}
              initial={{ scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.88, opacity: 0 }} />
            <button className="lb x" aria-label="Tutup" onClick={() => setOpen(null)}>✕</button>
            <button className="lb p" aria-label="Sebelumnya" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
            <button className="lb n" aria-label="Berikutnya" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
