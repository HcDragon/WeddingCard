import C from "../content.js";
import { Reveal } from "../lib/reveal.jsx";
import { Icon } from "./SvgSprite.jsx";

export default function Shloka() {
  return (
    <section className="sec shloka" id="shloka">
      <Reveal as="span" anim="fade" className="diya-wrap">
        <Icon id="i-diya" className="diya" />
      </Reveal>
      <div className="shloka-lines">
        {C.shloka1.map((line, i) => <Reveal as="p" key={i}>{line}</Reveal>)}
      </div>
    </section>
  );
}
