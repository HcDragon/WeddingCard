import { useCallback, useEffect, useRef, useState } from "react";

/*
 * Optional background music. Nothing plays until start() is called from the gate tap.
 * `available` stays false if the file is missing, so the mute button can stay hidden.
 */
export function useMusic(src) {
  const audioRef = useRef(null);
  const startedRef = useRef(false);
  const mutedRef = useRef(false);
  const [available, setAvailable] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!src) return undefined;
    const a = new Audio();
    a.loop = true;
    a.volume = 0.35;
    a.preload = "auto";
    const ok = () => setAvailable(true);
    const fail = () => setAvailable(false);
    a.addEventListener("canplay", ok);
    a.addEventListener("error", fail);
    a.src = src;
    audioRef.current = a;

    const onVisibility = () => {
      if (!startedRef.current || mutedRef.current) return;
      if (document.hidden) a.pause();
      else a.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      a.pause();
      a.removeEventListener("canplay", ok);
      a.removeEventListener("error", fail);
      document.removeEventListener("visibilitychange", onVisibility);
      a.removeAttribute("src");
      audioRef.current = null;
    };
  }, [src]);

  // Must be called inside the tap handler (autoplay rules, incl. in-app browsers).
  const start = useCallback(() => {
    startedRef.current = true;
    const a = audioRef.current;
    if (a && !mutedRef.current) a.play().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    const a = audioRef.current;
    if (!a) return;
    if (next) a.pause();
    else a.play().catch(() => {});
  }, []);

  return { available, muted, start, toggle };
}
