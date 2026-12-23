import { useRef } from "react";
import C from "../content.js";
import { Reveal, useReveal } from "../lib/reveal.jsx";
import { Icon } from "./SvgSprite.jsx";

// A button that pulses once when it scrolls into view.
function PulseLink({ delay, children, ...rest }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <a ref={ref} data-reveal-class="in-view" style={{ "--d": delay + "s" }} {...rest}>
      {children}
    </a>
  );
}

export default function Contact() {
  const { contact } = C;
  const waHref = "https://wa.me/" + contact.rsvp.number + "?text=" + encodeURIComponent(contact.rsvp.message);
  return (
    <section className="sec contact-sec" id="contact">
      <Reveal as="h2" className="pill-heading">{contact.heading}</Reveal>
      <div className="contact-btns">
        {contact.phones.map((p, i) => (
          <PulseLink key={p.href} className="btn btn-outline" href={p.href} delay={i * 0.2}>
            <Icon id="i-phone" />
            {p.label}
          </PulseLink>
        ))}
        <PulseLink className="btn btn-wa" href={waHref} target="_blank" rel="noopener noreferrer" delay={0.4}>
          <Icon id="i-wa" />
          {contact.rsvp.button}
        </PulseLink>
      </div>
    </section>
  );
}
