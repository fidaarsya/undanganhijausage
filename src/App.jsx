import { useState, useEffect, useRef } from "react";
import { MotionConfig } from "motion/react";
import { wedding as w } from "./config/wedding";
import { MusicProvider, MusicToggle, useMusic } from "./components/ui";
import PageBg from "./components/PageBg";
import Canopy from "./components/Canopy";
import Wildlife from "./components/Wildlife";
import BottomNav from "./components/BottomNav";
import Cover from "./sections/Cover";
import Hero from "./sections/Hero";
import Couple from "./sections/Couple";
import SaveTheDate from "./sections/SaveTheDate";
import Events from "./sections/Events";
import LoveStory from "./sections/LoveStory";
import Gallery from "./sections/Gallery";
import LiveWedding from "./sections/LiveWedding";
import RSVP from "./sections/RSVP";
import Wishes from "./sections/Wishes";
import WeddingGift from "./sections/WeddingGift";
import Closing from "./sections/Closing";

function Invitation() {
  const [opening, setOpening] = useState(false), [gone, setGone] = useState(false);
  const music = useMusic();
  const [auto, setAuto] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const autoRef = useRef(auto); autoRef.current = auto;
  // gulir otomatis pelan ke bawah; berhenti jika pengunjung menyentuh/menggulir sendiri
  useEffect(() => {
    if (!gone || !auto) return;
    let raf, last = 0, pos = scrollY;
    const stop = (e) => { if (e.target.closest?.(".autoscroll")) return; setAuto(false); };
    const tick = (t) => {
      if (!autoRef.current) return;
      if (last) { if (Math.abs(scrollY - pos) > 3) pos = scrollY; pos += Math.min(0.05, (t - last) / 1000) * 38; scrollTo(0, Math.round(pos)); }
      last = t;
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) { setAuto(false); return; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const ev = ["wheel", "touchstart", "pointerdown", "keydown"];
    ev.forEach((n) => addEventListener(n, stop, { passive: true }));
    return () => { cancelAnimationFrame(raf); ev.forEach((n) => removeEventListener(n, stop)); };
  }, [gone, auto]);
  useEffect(() => { document.body.style.overflow = gone ? "" : "hidden"; if (gone) scrollTo(0, 0); }, [gone]);
  const open = () => { setOpening(true); music.play(); setTimeout(() => setGone(true), 6400); };
  return (
    <div className="app">
      {!gone && <Cover opening={opening} onOpen={open} />}
      {opening && !gone && <Canopy />}
      <PageBg on={opening} />
      <Hero on={opening} />
      <Couple /><SaveTheDate /><Events /><LoveStory /><Gallery /><LiveWedding /><RSVP /><Wishes /><WeddingGift /><Closing />
      <Wildlife active={opening} />
      {opening && <><button className={`autoscroll ${auto ? "on" : ""}`} onClick={() => setAuto((v) => !v)} aria-label={auto ? "Hentikan gulir otomatis" : "Gulir otomatis"}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{auto ? <path d="M8 5v14M16 5v14" /> : <path d="M6 9l6 6 6-6" />}</svg></button><MusicToggle /><BottomNav /></>}
    </div>
  );
}
export default function App() {
  return <MotionConfig reducedMotion="user"><MusicProvider src={w.music}><Invitation /></MusicProvider></MotionConfig>;
}
