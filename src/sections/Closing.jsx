import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, PhotoArch } from "../components/ui";

// Halaman penutup: dua pohon coklat simetris membingkai atas halaman, foto kecil di tengah, tanpa tulisan nama.
export default function Closing() {
  return (
    <section className="sec mist closing">
      <Flora className="tree-l" src={I("a02")} from="left" flip sway={0.6} style={{ width: "50%" }} />
      <Flora className="tree-r" src={I("a02")} from="right" delay={0.25} sway={0.6} style={{ width: "50%" }} />
      <div className="inner">
        <Reveal><span className="kicker">Terima kasih atas kehadiran &amp; doa restu Anda</span></Reveal>
        <PhotoArch src={w.closingPhoto} alt="Kami berdua" delay={0.15} />
        <Reveal delay={0.2} v="zoom" className="closing-text"><p className="date">{w.dateText}</p><p className="wass">Wassalamu'alaikum Wr. Wb.</p><small className="tag">{w.hashtag}</small></Reveal>
      </div>
      <Flora className="peacock-l" src={I("a06")} from="left" delay={0.4} style={{ width: "28%" }} />
      <Flora className="peacock-r" src={I("b14")} from="right" delay={0.7} flip style={{ width: "30%" }} />
      <Flora className="garland" src={I("a10")} from="bottom" style={{ width: "100%" }} />
    </section>
  );
}
