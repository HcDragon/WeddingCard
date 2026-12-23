import { useRef } from "react";
import C from "../content.js";
import { Reveal, useReveal } from "../lib/reveal.jsx";

export default function Closing() {
  const walkRef = useRef(null);
  useReveal(walkRef); // starts the procession walk when it comes into view
  return (
    <section className="closing" id="closing">
      <Reveal className="banner">
        <div className="banner-rod" aria-hidden="true" />
        <div className="banner-cloth">
          {C.closing.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      </Reveal>
      <div ref={walkRef} className="procession walk-wrap">
        <img className="baraat walk" src={C.assets.baraat} alt="" width="960" height="642" loading="lazy" />
      </div>
      <img className="meadow" src={C.assets.meadow} alt="" aria-hidden="true" />
    </section>
  );
}
