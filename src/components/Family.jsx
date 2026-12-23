import C from "../content.js";
import { Reveal } from "../lib/reveal.jsx";
import { Icon } from "./SvgSprite.jsx";

export default function Family() {
  return (
    <section className="sec family-sec" id="family">
      {C.family.map((g) => (
        <div className="fam" key={g.heading}>
          {g.icon === "kalash" && (
            <Reveal as="span" anim="fade" className="kalash-wrap">
              <Icon id="i-kalash" className="fam-kalash" />
            </Reveal>
          )}
          <Reveal as="h2" className="pill-heading">{g.heading}</Reveal>
          {g.names && (
            <ul>
              {g.names.map((n) => <Reveal as="li" key={n}>{n}</Reveal>)}
            </ul>
          )}
          {g.inline && <Reveal as="p" className="inline">{g.inline}</Reveal>}
        </div>
      ))}
    </section>
  );
}
