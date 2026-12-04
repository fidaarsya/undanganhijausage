import { motion } from "motion/react";
import { I, EASE, LITE } from "./ui";

// Latar utama tetap (foto taman air terjun) di belakang SELURUH halaman; konten hanya scroll di atasnya.
export default function PageBg({ on }) {
  return (
    <div className="pagebg" aria-hidden="true">
      <motion.div className="bgbox" initial={{ scale: LITE ? 1 : 1.2 }} animate={on ? { scale: 1 } : {}} transition={{ duration: 4.5, delay: 2.0, ease: EASE }}>
        <img className="bgimg" src={I("hero-bg")} alt="" />
        <div className="fall-mist" />
      </motion.div>
      <div className="pagebg-veil" />
    </div>
  );
}
