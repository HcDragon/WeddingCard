import C from "../content.js";
import { Reveal } from "../lib/reveal.jsx";
import { Icon } from "./SvgSprite.jsx";

export default function Events() {
  return (
    <section className="sec events-sec" id="events">
      <Reveal as="span" anim="bounce" className="dholak-wrap">
        <Icon id="i-dholak" className="dholak" />
      </Reveal>
      <Reveal as="h2" className="pill-heading big">{C.events.heading}</Reveal>
      <ol className="timeline">
        {C.events.items.map((ev, i) => (
          <Reveal as="li" key={i} anim={i % 2 ? "from-right" : "from-left"} className={"ev" + (ev.note ? " featured" : "")}>
            <div className="ev-card">
              <p className="ev-name">{ev.name}</p>
              <p className="ev-date">{ev.date}</p>
              {ev.note && (
                <div className="ev-note">
                  {ev.note.map((l, k) => <p key={k}>{l}</p>)}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
