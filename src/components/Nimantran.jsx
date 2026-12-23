import C from "../content.js";
import { Reveal } from "../lib/reveal.jsx";
import { Icon } from "./SvgSprite.jsx";

function Person({ p }) {
  return (
    <>
      <Reveal as="p" anim="pop" className="name">{p.name}</Reveal>
      {p.lines.map((l, i) => <Reveal as="p" key={i} className="rel">{l}</Reveal>)}
    </>
  );
}

export default function Nimantran() {
  const { couple } = C;
  return (
    <section className="sec" id="nimantran">
      <Reveal className="arch" anim="draw">
        <svg className="arch-cap" viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true">
          <path className="arch-fill" d="M2 150V120C2 70 110 52 200 4C290 52 398 70 398 120V150Z" />
          <path className="arch-line" pathLength="1" d="M2 150V120C2 70 110 52 200 4C290 52 398 70 398 120V150" />
          <path className="arch-line thin" pathLength="1" d="M12 150V122C12 78 118 62 200 16C282 62 388 78 388 122V150" />
        </svg>
        <div className="arch-body">
          <img className="mini-ganesha" src={C.assets.ganesha} alt="" width="70" height="80" loading="lazy" />
          <div className="shloka2">
            {C.shloka2.map((line, i) => <Reveal as="p" key={i}>{line}</Reveal>)}
          </div>
          <div className="nimantran-text">
            <Reveal as="p" className="salute">{C.nimantran.salutation}</Reveal>
            <Reveal as="p" className="body">{C.nimantran.body}</Reveal>
          </div>
          <div className="couple">
            <Person p={couple.bride} />
            <Reveal className="joiner" anim="fade">
              <Icon id="i-couple" />
              <span>{couple.joiner}</span>
              <Icon id="i-couple" className="flip" />
            </Reveal>
            <Person p={couple.groom} />
            <Reveal as="p" className="parinay">{couple.parinay}</Reveal>
            <Reveal as="p" className="blessing">{couple.closing}</Reveal>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
