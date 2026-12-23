import { useMemo } from "react";

const COLORS = [["#F4D3E0", "#C99BC4"], ["#F7E3B0", "#D9A64A"], ["#FBE9EE", "#E3A8BB"], ["#E6D9F0", "#B79BC0"]];

/** Falling petals: about 18 on phones. CSS pauses them when `on` is false or the tab is hidden. */
export default function Petals({ on }) {
  const petals = useMemo(() => {
    const count = window.innerWidth < 600 ? 18 : 24;
    return Array.from({ length: count }, (_, i) => {
      const c = COLORS[i % COLORS.length];
      return {
        "--x": (Math.random() * 100).toFixed(1) + "%",
        "--s": (10 + Math.random() * 10).toFixed(0) + "px",
        "--t": (8 + Math.random() * 7).toFixed(1) + "s",
        "--delay": (-Math.random() * 14).toFixed(1) + "s",
        "--dx": ((Math.random() - 0.5) * 120).toFixed(0) + "px",
        "--c1": c[0],
        "--c2": c[1]
      };
    });
  }, []);

  return (
    <div className={"petals" + (on ? " on" : "")} aria-hidden="true">
      {petals.map((style, i) => (
        <span className="petal" style={style} key={i}><i /></span>
      ))}
    </div>
  );
}
