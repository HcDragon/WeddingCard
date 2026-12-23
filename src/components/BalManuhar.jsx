import C from "../content.js";
import { Reveal } from "../lib/reveal.jsx";
import { Icon } from "./SvgSprite.jsx";

export default function BalManuhar() {
  const b = C.balManuhar;
  return (
    <section className="sec bal-sec" id="bal">
      <Reveal as="span" anim="bounce" className="balloons-wrap">
        <Icon id="i-balloons" className="balloons" />
      </Reveal>
      <Reveal as="h2" anim="pop" className="pill-heading">{b.heading}</Reveal>
      <Reveal as="p" anim="pop" className="bal-quote" delay={0.15}>{b.quote}</Reveal>
      <Reveal as="p" anim="pop" className="bal-kids" delay={0.3}>{b.kids}</Reveal>
    </section>
  );
}
