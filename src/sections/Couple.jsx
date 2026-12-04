import { motion } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, Title, EASE } from "../components/ui";

const Ig = ({ u }) => u ? (
  <a className="ig" href={`https://instagram.com/${u}`} target="_blank" rel="noreferrer">
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>
    <span>@{u}</span>
  </a>
) : null;

// Bingkai arch emas ganda; bunga ditaruh di LUAR pinggir bingkai (tidak menutupi orang)
const Portrait = ({ c, side, pos }) => (
  <div className={`portrait ${side}`}>
    <motion.div className="pf" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.15 }}>
      <motion.div className="pf-ring" variants={{ hide: { opacity: 0, y: 70, scale: 0.55, rotate: side === "l" ? -5 : 5 }, show: { opacity: 1, y: 0, scale: 1, rotate: 0 } }} transition={{ type: "spring", stiffness: 70, damping: 15, mass: 1, opacity: { duration: 0.9 } }}>
        <div className="pf-in"><motion.img src={c.photo} alt={c.nick} style={{ objectPosition: pos }} variants={{ hide: { scale: 1.45 }, show: { scale: 1 } }} transition={{ duration: 2.6, ease: EASE }} /><i className="glare" /></div>
      </motion.div>
      <Flora className="pf-fl l" src={I("b09")} from="bottom" delay={0.6} sway={1.2} style={{ width: "30%" }} />
      <Flora className="pf-fl r" src={I("b10")} from="bottom" delay={0.8} flip sway={1.2} style={{ width: "27%" }} />
    </motion.div>
    <Reveal delay={0.3} v="zoom" className="pf-text">
      <span className="role">{side === "l" ? "Mempelai Pria" : "Mempelai Wanita"}</span>
      <h3 className="script">{c.nick}</h3><b>{c.full}</b><small>{c.parents}</small><Ig u={c.instagram} />
    </Reveal>
  </div>
);

export default function Couple() {
  return (
    <>
      <section className="sec olive quote-sec">
        <Flora className="tl" src={I("a09")} from="top" sway={1} par={10} style={{ width: "46%" }} />
        <Flora className="tr" src={I("b01")} from="top" delay={0.3} sway={1.2} par={10} style={{ width: "26%" }} />
        <Reveal v="zoom"><div className="qphoto"><img src={w.gallery[3]} alt="" loading="lazy" /></div></Reveal>
        <Reveal delay={0.15} v="zoom" className="quote"><span className="kicker">Assalamu'alaikum Wr. Wb.</span><img className="divider sm" src={I("b07")} alt="" /><p>{w.quote}</p><b>{w.quoteSrc}</b></Reveal>
      </section>
      <section id="mempelai" className="sec mist couple">
        <Flora className="tl" src={I("b00")} from="top" sway={0.8} par={18} style={{ width: "44%" }} />
        <Flora className="tr" src={I("a05")} from="top" delay={0.4} sway={1.2} par={14} style={{ width: "28%" }} />
        <div className="inner">
          <Title kicker="Dengan memohon rahmat Allah SWT" text="Kedua Mempelai" />
          <Portrait c={w.groom} side="l" pos="center 14%" />
          <Reveal v="pop" className="medal"><motion.span className="script" initial={{ rotate: -200, scale: 0.3 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 60, damping: 10, delay: 0.25 }}>&amp;</motion.span></Reveal>
          <Portrait c={w.bride} side="r" pos="center 30%" />
        </div>
        <Flora className="bl" src={I("a08")} from="bottom" sway={0.8} par={14} style={{ width: "38%" }} />
        <Flora className="br" src={I("b08")} from="bottom" delay={0.3} sway={0.8} par={12} style={{ width: "30%" }} />
      </section>
    </>
  );
}
