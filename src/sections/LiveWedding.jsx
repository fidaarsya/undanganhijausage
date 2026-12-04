import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, Title } from "../components/ui";

const embed = (u) => { const m = u.match(/(?:youtu\.be\/|v=|\/live\/|\/embed\/)([\w-]{11})/); return m ? `https://www.youtube.com/embed/${m[1]}` : ""; };
export default function LiveWedding() {
  if (!w.features.live || !w.live.enabled) return null;
  const e = w.live.url ? embed(w.live.url) : "";
  return (
    <section className="sec mist">
      <Flora className="br" src={I("b10")} from="bottom" sway={1} style={{ width: "30%" }} />
      <div className="inner">
        <Title kicker="Siaran Langsung" text={w.live.label} />
        <Reveal v="zoom" className="panel"><p>{w.live.note}</p>
          {e && <div className="video"><iframe src={e} title="Live" loading="lazy" allowFullScreen /></div>}
          {w.live.url ? <a className="btn" href={w.live.url} target="_blank" rel="noreferrer">Tonton Live</a> : <small className="muted">Link live streaming akan diumumkan menjelang acara.</small>}
        </Reveal>
      </div>
    </section>
  );
}
