import { useCallback, useEffect, useRef, useState } from "react";
import C from "../content.js";

/** Gold foil over the wedding date: scratch it off, or tap the button. */
export default function ScratchCard() {
  const d = C.dateReveal;
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const revealedRef = useRef(false);

  const reveal = useCallback(() => {
    revealedRef.current = true;
    setRevealed(true);
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    const cv = canvasRef.current;
    const ctx = cv.getContext("2d");
    let drawing = false, moves = 0, last = null, width = card.offsetWidth;

    function paint() {
      const r = card.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(r.width * dpr);
      cv.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0, "#E9CF86"); g.addColorStop(0.5, "#C29640"); g.addColorStop(1, "#E3C677");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, r.width, r.height);
      ctx.strokeStyle = "rgba(255,255,255,.25)";
      ctx.lineWidth = 1;
      for (let x = -r.height; x < r.width; x += 16) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + r.height, r.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + r.height, 0); ctx.lineTo(x, r.height); ctx.stroke();
      }
      ctx.fillStyle = "#5A2334";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "22px 'Tiro Devanagari Hindi', 'Nirmala UI', serif";
      ctx.fillText(d.hint, r.width / 2, r.height / 2);
    }

    function checkCleared() {
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 4 * 24) { total++; if (data[i] < 40) clear++; }
      if (clear / total > 0.45) reveal();
    }

    function pos(e) {
      const r = cv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function scratchAt(p) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 38;
      ctx.beginPath();
      ctx.moveTo((last || p).x, (last || p).y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      last = p;
      if (++moves % 8 === 0) checkCleared();
    }

    const down = (e) => {
      if (revealedRef.current) return;
      drawing = true; last = null;
      try { cv.setPointerCapture(e.pointerId); } catch (x) { /* not supported */ }
      scratchAt(pos(e));
    };
    const move = (e) => { if (drawing && !revealedRef.current) scratchAt(pos(e)); };
    const up = () => { if (drawing) { drawing = false; last = null; checkCleared(); } };
    const resize = () => {
      if (!revealedRef.current && moves === 0 && card.offsetWidth !== width) { width = card.offsetWidth; paint(); }
    };

    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    ["pointerup", "pointercancel", "pointerleave"].forEach((t) => cv.addEventListener(t, up));
    window.addEventListener("resize", resize);

    paint();
    let alive = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (alive && !revealedRef.current && moves === 0) paint(); });
    }

    return () => {
      alive = false;
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      ["pointerup", "pointercancel", "pointerleave"].forEach((t) => cv.removeEventListener(t, up));
      window.removeEventListener("resize", resize);
    };
  }, [d.hint, reveal]);

  return (
    <>
      <div ref={cardRef} className={"scratch-card" + (revealed ? " revealed" : "")}>
        <div className="scratch-under">
          <p className="scratch-date">{d.date}</p>
          <p className="scratch-day">{d.day}</p>
        </div>
        <canvas ref={canvasRef} className="scratch-canvas" aria-hidden="true" />
      </div>
      <button
        className="btn btn-maroon"
        type="button"
        onClick={reveal}
        style={revealed ? { visibility: "hidden" } : undefined}
      >
        {d.button}
      </button>
    </>
  );
}
