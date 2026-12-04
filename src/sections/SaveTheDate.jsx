import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, Title, Countdown } from "../components/ui";
import { gcalUrl } from "../services/calendar";

export default function SaveTheDate() {
  const ev = w.events[0];
  return (
    <section className="sec olive">
      <Flora className="tr" src={I("b02")} from="top" sway={1} par={14} flip style={{ width: "42%" }} />
      <Flora className="bl" src={I("b16")} from="bottom" delay={0.3} style={{ width: "62%" }} />
      <div className="inner">
        <Title kicker="Insya Allah akan dilaksanakan pada" text="Save The Date" />
        <Reveal v="zoom" className="stdcard"><Countdown date={w.date} /><p>{ev.dayText}</p>
          <div className="btns"><a className="btn sm" href={gcalUrl(ev, w)} target="_blank" rel="noreferrer">Google Calendar</a></div></Reveal>
      </div>
    </section>
  );
}
