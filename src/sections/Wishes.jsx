import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { wedding as w } from "../config/wedding";
import { I, Flora, Reveal, Title } from "../components/ui";
import { submit, listWishes, isOnline } from "../services/api";

export default function Wishes() {
  const [list, setList] = useState([]), [more, setMore] = useState(true), [err, setErr] = useState("");
  const [f, setF] = useState({ name: "", message: "", website: "" }), [busy, setBusy] = useState(false);
  const load = async (reset) => {
    try { const off = reset ? 0 : list.length, r = await listWishes(off, 6); setList((l) => (reset ? r : [...l, ...r])); setMore(r.length === 6); } catch (e) { setErr(e.message); }
  };
  useEffect(() => { load(true); }, []);
  if (!w.features.wishes) return null;
  const send = async () => {
    setBusy(true); setErr("");
    try { await submit("wishes", f); setF({ ...f, name: "", message: "" }); await load(true); } catch (e) { setErr(e.message); }
    setBusy(false);
  };
  return (
    <section className="sec ivory">
      <Flora className="tl" src={I("b01")} from="top" sway={1.2} style={{ width: "36%" }} />
      <div className="inner">
        <Title kicker="Doa & Restu" text="Ucapan" />
        <Reveal v="zoom" className="panel form">
          <input placeholder="Nama" maxLength={60} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <textarea rows="3" maxLength={300} placeholder="Tulis ucapan & doa" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          <input className="hp" tabIndex="-1" autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} aria-hidden="true" />
          <button className="btn" disabled={busy} onClick={send}>{busy ? "Mengirim..." : "Kirim Ucapan"}</button>
          {err && <small className="errmsg">{err}</small>}
        </Reveal>
        <div className="wishes"><AnimatePresence>{list.map((x) => (
          <motion.div key={x.created_at + x.name} className="wish" initial={{ opacity: 0, scale: 0.7, y: -20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 140, damping: 14 }}><b>{x.name}</b><p>{x.message}</p></motion.div>
        ))}</AnimatePresence></div>
        {more && list.length > 0 && <button className="btn sm ghost" onClick={() => load(false)}>Muat lebih banyak</button>}
      </div>
    </section>
  );
}
