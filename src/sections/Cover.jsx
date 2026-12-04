import { motion } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, EASE } from "../components/ui";

const guest = (new URLSearchParams(location.search).get("to") || "Nama Tamu").slice(0, 40);

// Cover: hanya foto berdua (oval) + nama + tamu + tombol. Pohon baru muncul saat tombol ditekan (lihat Canopy).
export default function Cover({ opening, onOpen }) {
  return (
    <motion.div className="cover" animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.5, delay: opening ? 1.0 : 0 }} style={{ pointerEvents: opening ? "none" : "auto" }}>
      <div className="cover-bg" style={{ backgroundImage: `url(${I("bg-mist")})` }} />
      <div className="mist" />
      <img className="cv-peacock l" src={I("a06")} alt="" />
      <img className="cv-peacock r" src={I("b14")} alt="" />
      <img className="cv-garland" src={I("a10")} alt="" />
      <div className="cover-content">
        <motion.div className="cv-photo" initial={{ opacity: 0, scale: 0.4, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 60, damping: 13, mass: 1, opacity: { duration: 0.9 } }}>
          <motion.img src={I("couple-cover")} alt="" initial={{ scale: 1.4 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }} />
        </motion.div>
        <motion.h1 className="script cv-names" initial={{ opacity: 0, y: 24, scale: 0.7, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} transition={{ delay: 0.6, type: "spring", stiffness: 70, damping: 13, opacity: { duration: 0.9, delay: 0.6 }, filter: { duration: 1, delay: 0.6 } }}>
          {w.groom.nick} &amp; {w.bride.nick}
        </motion.h1>
        <motion.div className="guest" initial={{ opacity: 0, y: 24, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 1.1, type: "spring", stiffness: 80, damping: 14 }}>
          <small>Dear,</small><b>{guest}</b>
          <motion.button className="btn dark pulse" onClick={onOpen} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}>Buka Undangan</motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
