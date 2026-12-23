import { useCallback, useEffect, useRef, useState } from "react";
import C from "./content.js";
import { reducedMotion } from "./lib/motion.js";
import { RevealProvider } from "./lib/reveal.jsx";
import { useMusic } from "./lib/useMusic.js";
import SvgSprite from "./components/SvgSprite.jsx";
import Gate from "./components/Gate.jsx";
import Hero from "./components/Hero.jsx";
import Shloka from "./components/Shloka.jsx";
import Nimantran from "./components/Nimantran.jsx";
import Countdown from "./components/Countdown.jsx";
import Events from "./components/Events.jsx";
import Venues from "./components/Venues.jsx";
import Family from "./components/Family.jsx";
import BalManuhar from "./components/BalManuhar.jsx";
import Contact from "./components/Contact.jsx";
import Closing from "./components/Closing.jsx";
import Petals from "./components/Petals.jsx";
import MuteButton from "./components/MuteButton.jsx";

export default function App() {
  // closed -> open (doors swinging) -> gone
  const [phase, setPhase] = useState("closed");
  const [revealsOn, setRevealsOn] = useState(false);
  const [petalsOn, setPetalsOn] = useState(false);
  const music = useMusic(C.assets.music);
  const timers = useRef([]);

  const openGate = useCallback(() => {
    if (phase !== "closed") return;
    music.start(); // inside the tap: the only moment music may start
    setPhase("open");
    document.documentElement.classList.remove("gate-locked");
    window.scrollTo(0, 0);
    timers.current.push(
      setTimeout(() => {
        document.body.classList.add("opened");
        setRevealsOn(true);
      }, reducedMotion ? 150 : 450),
      setTimeout(() => setPhase("gone"), reducedMotion ? 700 : 1350)
    );
  }, [phase, music]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Pause petals while the tab is hidden.
  useEffect(() => {
    const onVis = () => document.documentElement.classList.toggle("page-hidden", document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Petals fall only while the hero or the closing section is on screen.
  useEffect(() => {
    if (!revealsOn || reducedMotion || !("IntersectionObserver" in window)) return undefined;
    const onScreen = {};
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { onScreen[en.target.id] = en.isIntersecting; });
      setPetalsOn(!!(onScreen.hero || onScreen.closing));
    }, { threshold: 0.05 });
    ["hero", "closing"].forEach((id) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, [revealsOn]);

  return (
    <RevealProvider enabled={revealsOn}>
      <SvgSprite />
      <Gate phase={phase} onOpen={openGate} />
      <main className="page">
        <Hero />
        <Shloka />
        <Nimantran />
        <Countdown />
        <Events />
        <Venues />
        <Family />
        <BalManuhar />
        <Contact />
        <Closing />
      </main>
      {!reducedMotion && <Petals on={petalsOn} />}
      <MuteButton visible={music.available && phase !== "closed"} muted={music.muted} onToggle={music.toggle} />
    </RevealProvider>
  );
}
