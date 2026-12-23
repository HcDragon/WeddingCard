// Read once at load: honours the visitor's "reduce motion" setting.
export const reducedMotion =
  typeof window !== "undefined" &&
  !!window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
