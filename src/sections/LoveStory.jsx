import { motion } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, Title, PhotoArch } from "../components/ui";

export default function LoveStory() {
  return (
    <section className="sec mist">
      <Flora className="tr" src={I("a09")} from="top" sway={1.2} par={14} flip style={{ width: "46%" }} />
      <div className="inner">
        <Title kicker="Perjalanan Kami" text="Love Story" />
        <div className="timeline">
          <motion.i className="line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 2.6, ease: "easeOut" }} />
          {w.story.map((s, i) => (
            <Reveal key={s.title} v="zoom" x={i % 2 ? 50 : -50} className="step">
              <PhotoArch src={s.photo} alt={s.title} className="mini" /><small>{s.date}</small><h4>{s.title}</h4><p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Flora className="bl" src={I("b09")} from="bottom" sway={1.2} style={{ width: "26%" }} />
    </section>
  );
}
