import { useState } from "react";
import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, Title } from "../components/ui";
import { submit, isOnline } from "../services/api";

export default function RSVP() {
  const [f, setF] = useState({ name: "", status: "hadir", guests: 1, message: "", website: "" });
  const [st, setSt] = useState({ s: "idle", m: "" });
  if (!w.features.rsvp) return null;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = async () => {
    setSt({ s: "load", m: "" });
    try { await submit("rsvp", f); setSt({ s: "ok", m: "Terima kasih, konfirmasi Anda sudah kami terima." }); setF({ ...f, name: "", message: "" }); }
    catch (e) { setSt({ s: "err", m: e.message }); }
  };
  return (
    <section id="rsvp" className="sec ivory">
      <Flora className="tr" src={I("b02")} from="top" flip sway={1} par={12} style={{ width: "40%" }} />
      <div className="inner">
        <Title kicker="Konfirmasi Kehadiran" text="RSVP" />
        <Reveal v="zoom" className="panel form">
          <input placeholder="Nama" maxLength={60} value={f.name} onChange={set("name")} />
          <select value={f.status} onChange={set("status")}><option value="hadir">Hadir</option><option value="tidak">Tidak Hadir</option><option value="ragu">Masih Ragu</option></select>
          <select value={f.guests} onChange={set("guests")}>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} orang</option>)}</select>
          <textarea rows="3" maxLength={300} placeholder="Pesan (opsional)" value={f.message} onChange={set("message")} />
          <input className="hp" tabIndex="-1" autoComplete="off" value={f.website} onChange={set("website")} aria-hidden="true" />
          <button className="btn" disabled={st.s === "load"} onClick={send}>{st.s === "load" ? "Mengirim..." : "Konfirmasi"}</button>
          {st.m && <small className={st.s === "ok" ? "okmsg" : "errmsg"}>{st.m}</small>}
        </Reveal>
      </div>
    </section>
  );
}
