import { Fragment } from "react";
import C from "../content.js";

/**
 * "दीक्षा संग वैभव" as whole words, with "संग" styled. Never split into characters,
 * so Devanagari matras and conjuncts always render correctly.
 * With `animate`, each word gets its own reveal delay.
 */
export default function Names({ words, animate = false }) {
  return words.map((w, i) => {
    const cls = [animate ? "w" : "", w === C.couple.joiner ? "sang" : ""].join(" ").trim() || undefined;
    const style = animate ? { "--d": (0.55 + i * 0.28) + "s" } : undefined;
    return (
      <Fragment key={i}>
        <span className={cls} style={style}>{w}</span>
        {i < words.length - 1 ? " " : null}
      </Fragment>
    );
  });
}
