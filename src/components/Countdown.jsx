import { useEffect, useState } from "react";
import C from "../content.js";
import { Reveal } from "../lib/reveal.jsx";
import ScratchCard from "./ScratchCard.jsx";

const TARGET = new Date(C.countdownTarget).getTime();
const UNITS = ["days", "hours", "minutes", "seconds"];
const pad = (n) => (n < 10 ? "0" + n : String(n));

// Mango leaves and marigolds hanging along a curved rope.
function Toran() {
  const items = [];
  const n = 15;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (400 * t).toFixed(1);
    // point on the quadratic rope curve (ends y=8, control y=52)
    const y = ((1 - t) * (1 - t) * 8 + 2 * t * (1 - t) * 52 + t * t * 8).toFixed(1);
    items.push(
      i % 2 === 0 ? (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0C7 8 7 20 0 30C-7 20-7 8 0 0Z" fill="#5E8B6E" />
          <path d="M0 3V27" stroke="#3E6A50" strokeWidth="1" />
        </g>
      ) : (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0V6" stroke="#B8903F" strokeWidth="1.5" />
          <circle cy="12" r="7" fill="#E39B2D" /><circle cy="12" r="4.5" fill="#F2B544" /><circle cy="12" r="1.8" fill="#B8642A" />
          <circle cy="24" r="4.5" fill="#E39B2D" /><circle cy="24" r="2.4" fill="#F2B544" />
        </g>
      )
    );
  }
  return (
    <svg className="toran" viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 8Q200 52 400 8" fill="none" stroke="#B8903F" strokeWidth="2.5" />
      {items}
    </svg>
  );
}

function useRemaining() {
  const [now, setNow] = useState(() => Date.now());
  const done = now >= TARGET;
  useEffect(() => {
    if (done) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [done]);
  if (done) return null;
  const s = Math.floor((TARGET - now) / 1000);
  return {
    days: String(Math.floor(s / 86400)),
    hours: pad(Math.floor(s / 3600) % 24),
    minutes: pad(Math.floor(s / 60) % 60),
    seconds: pad(s % 60)
  };
}

export default function Countdown() {
  const left = useRemaining();
  const d = C.dateReveal;
  return (
    <section className="sec countdown-sec" id="countdown">
      <div className="toran-wrap">
        <Toran />
        <div className="swing">
          <div className="ropes" aria-hidden="true" />
          <div className="board">
            <div className="cd" aria-live="off">
              {left ? (
                UNITS.map((u) => (
                  <div className="u" key={u}>
                    <span className="n">{left[u]}</span>
                    <span className="l">{d.labels[u]}</span>
                  </div>
                ))
              ) : (
                <p className="done">{d.done}</p>
              )}
            </div>
          </div>
        </div>
      </div>
      <Reveal className="scratch">
        <ScratchCard />
      </Reveal>
    </section>
  );
}
