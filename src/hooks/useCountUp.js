import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Animates `value` changes as a count-up/down tween, except the first time
 * `ready` becomes true — that reveal snaps instantly since there's no real
 * "previous" number to animate from, only a loading placeholder.
 */
export function useCountUp(value, ready = true, duration = 600) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  const frameRef = useRef(null);
  const hasRevealedRef = useRef(false);

  useEffect(() => {
    if (typeof value !== "number" || Number.isNaN(value)) {
      setDisplay(value);
      return;
    }

    if (!ready) {
      fromRef.current = value;
      return;
    }

    if (!hasRevealedRef.current) {
      hasRevealedRef.current = true;
      fromRef.current = value;
      setDisplay(value);
      return;
    }

    if (prefersReducedMotion()) {
      setDisplay(value);
      fromRef.current = value;
      return;
    }

    const from = fromRef.current;
    const to = value;
    if (from === to) return;

    const start = performance.now();
    cancelAnimationFrame(frameRef.current);

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (to - from) * eased);
      setDisplay(current);
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [value, ready, duration]);

  return display;
}
