import { createContext, useContext, useEffect, useRef, useState } from "react";

/*
 * One shared IntersectionObserver for all scroll reveals. It starts only after the gate
 * opens (`enabled`). Elements that come into view together get a small stagger.
 * The class is added straight to the DOM node, so revealing never re-renders React.
 */
const RevealCtx = createContext(null);

function show(el) {
  el.classList.add(el.dataset.revealClass || "in");
}

export function RevealProvider({ enabled, children }) {
  const [observer, setObserver] = useState(null);

  useEffect(() => {
    if (!enabled) return undefined;
    if (!("IntersectionObserver" in window)) {
      setObserver({ observe: show, unobserve() {} });
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const batch = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
        batch.forEach((el, k) => {
          if (k > 0 && !el.style.getPropertyValue("--d")) {
            el.style.setProperty("--d", Math.min(k * 0.12, 1) + "s");
          }
          show(el);
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    setObserver(io);
    return () => io.disconnect();
  }, [enabled]);

  return <RevealCtx.Provider value={observer}>{children}</RevealCtx.Provider>;
}

/** Observe `ref` once reveals are enabled. */
export function useReveal(ref) {
  const observer = useContext(RevealCtx);
  useEffect(() => {
    const el = ref.current;
    if (!observer || !el) return undefined;
    observer.observe(el);
    return () => observer.unobserve(el);
  }, [observer, ref]);
}

/** An element that fades or slides in when scrolled into view. */
export function Reveal({ as: Tag = "div", anim = "fade-up", delay, className = "", style, children, ...rest }) {
  const ref = useRef(null);
  useReveal(ref);
  const st = delay != null ? { ...style, "--d": delay + "s" } : style;
  return (
    <Tag ref={ref} className={("rv " + className).trim()} data-anim={anim} style={st} {...rest}>
      {children}
    </Tag>
  );
}
