import { useEffect, useRef } from "react";
import C from "../content.js";
import Names from "./Names.jsx";

// One half of the card cover: jaali lattice, pointed arch and floral corners.
// Each door shows its own half (the art is twice the door's width).
function DoorArt() {
  return (
    <div className="door-art">
      <svg aria-hidden="true">
        <rect width="100%" height="100%" fill="url(#jaali)" />
      </svg>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="og" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9C8EAC" />
            <stop offset=".45" stopColor="#93A7A2" />
            <stop offset="1" stopColor="#8FA9A0" />
          </linearGradient>
        </defs>
        <path fill="url(#og)" fillRule="evenodd" d="M0 0H100V100H0Z M9 100V36C9 22 31 14 50 5C69 14 91 22 91 36V100Z" />
        <path fill="none" stroke="#EEF3EA" strokeWidth="9" vectorEffect="non-scaling-stroke" d="M9 100V36C9 22 31 14 50 5C69 14 91 22 91 36V100" />
        <path fill="none" stroke="#B8903F" strokeWidth="1.5" vectorEffect="non-scaling-stroke" d="M10.4 100V36.4C10.4 23 32 15.2 50 6.6C68 15.2 89.6 23 89.6 36.4V100" />
        <rect x="1.6" y="1" width="96.8" height="98" fill="none" stroke="#E4D6A6" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <img className="floral floral-l" src={C.assets.floralLeft} alt="" />
      <img className="floral floral-r" src={C.assets.floralRight} alt="" />
    </div>
  );
}

/**
 * Full-screen opening gate. phase: "closed" | "open" (doors swinging) | "gone".
 */
export default function Gate({ phase, onOpen }) {
  const btnRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => {
      try { btnRef.current && btnRef.current.focus({ preventScroll: true }); } catch (e) { /* older browsers */ }
    }, 300);
    return () => clearTimeout(t);
  }, []);

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

  const cls = "gate" + (phase !== "closed" ? " open" : "") + (phase === "gone" ? " gone" : "");

  return (
    <div
      className={cls}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-names"
      aria-hidden={phase === "gone" ? "true" : undefined}
      onClick={onOpen}
      onKeyDown={onKeyDown}
    >
      <div className="door door-l"><DoorArt /></div>
      <div className="door door-r"><DoorArt /></div>
      <div className="burst" aria-hidden="true" />
      <div className="gate-center">
        <div className="medallion">
          <img src={C.assets.ganesha} alt="" width="240" height="272" />
        </div>
        <div className="gate-plaque">
          <p className="gate-blessing">{C.gate.blessing}</p>
          <h1 className="gate-names" id="gate-names"><Names words={C.gate.names} /></h1>
          <button ref={btnRef} className="btn btn-gold gate-btn" type="button">{C.gate.button}</button>
        </div>
      </div>
    </div>
  );
}
