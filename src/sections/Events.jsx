import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, Title } from "../components/ui";
import { gcalUrl } from "../services/calendar";

export default function Events() {
  return (
    <section id="acara" className="sec olive events">
            <div className="inner">
        <Title kicker="Rangkaian Acara" text="Akad & Resepsi" />
        {w.events.map((e, i) => (
          <Reveal key={e.id} v="zoom" delay={0.1} className={`evcard v${i}`}>
            <div className="evbody"><img className="ev-flora" src={I(i ? "b16" : "a10")} alt="" />
              <h3 className="script">{e.title}</h3><b>{e.dayText}</b><span>{e.timeText}</span>
              <img className="divider sm" src={I(i ? "b17" : "b07")} alt="" />
              <strong>{e.place}</strong><small>{e.address}</small>
              <div className="btns"><a className="btn sm" href={e.maps} target="_blank" rel="noreferrer">Maps</a>
                <a className="btn sm ghost" href={gcalUrl(e, w)} target="_blank" rel="noreferrer">Calendar</a></div>
            </div>
          </Reveal>
        ))}
      </div>
      <Flora className="br" src={I("b06")} from="bottom" sway={0.8} par={12} style={{ width: "34%" }} />
    </section>
  );
}
