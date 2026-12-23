import C from "../content.js";
import { Reveal } from "../lib/reveal.jsx";
import { Icon } from "./SvgSprite.jsx";
import Names from "./Names.jsx";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <img className="floral floral-l bloom" src={C.assets.floralLeft} alt="" aria-hidden="true" />
      <img className="floral floral-r bloom" src={C.assets.floralRight} alt="" aria-hidden="true" />
      <div className="hero-inner">
        <Reveal as="h2" className="hero-title">
          <Icon id="i-flourish" className="flourish" />
          <span>{C.hero.heading}</span>
          <Icon id="i-flourish" className="flourish flip" />
        </Reveal>
        <p className="hero-names words"><Names words={C.hero.names} animate /></p>
        <Reveal as="p" className="date-pill" delay={1.2}>{C.hero.date}</Reveal>
      </div>
      <Reveal className="procession" anim="slide-in">
        <img className="baraat bob" src={C.assets.baraat} alt="" width="960" height="642" />
      </Reveal>
      <img className="meadow" src={C.assets.meadow} alt="" aria-hidden="true" />
    </section>
  );
}
