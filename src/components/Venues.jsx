import C from "../content.js";
import { Reveal } from "../lib/reveal.jsx";
import { Icon } from "./SvgSprite.jsx";

// Cusped (multi-foil) Mughal arch, as on the printed venue frame.
function VenueCap() {
  return (
    <svg className="venue-cap" viewBox="0 0 300 96" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 96V70C2 58 12 52 24 56C26 38 44 30 58 40C66 22 88 16 102 28C112 12 134 6 150 2C166 6 188 12 198 28C212 16 234 22 242 40C256 30 274 38 276 56C288 52 298 58 298 70V96" />
    </svg>
  );
}

export default function Venues() {
  const { venues } = C;
  return (
    <section className="sec venues-sec" id="venues">
      {venues.items.map((v, i) => (
        <Reveal as="article" key={i} className="venue" delay={i * 0.1}>
          <VenueCap />
          <Icon id="i-horn" className="horn l" />
          <Icon id="i-horn" className="horn r" />
          <div className="venue-body">
            <h3 className="venue-head">{v.heading}</h3>
            <p className="venue-name">{v.name}</p>
            <p className="venue-addr">{v.address}</p>
            <a className="btn btn-maroon" href={v.map} target="_blank" rel="noopener noreferrer">
              <Icon id="i-pin" />
              {venues.mapButton}
            </a>
          </div>
        </Reveal>
      ))}
      <Reveal as="p" className="venue-note">{venues.note}</Reveal>
    </section>
  );
}
