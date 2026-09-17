"use client";

/* Components that need browser state. Presentational primitives live in
   components/primitives.jsx so Server Components can pass icons to them. */

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * True while the viewport is below `query`'s breakpoint.
 *
 * Used only to stop timers, never to choose markup: layout stays CSS-driven so
 * there is no flash of the wrong arrangement after hydration. Starts false on
 * the server and on first paint, which is correct - nothing should be rotating
 * before the client is running anyway.
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setMatches(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);

  return matches;
}

/* The house easing. One curve for every transition on the site. */
export const EASE = [0.22, 0.61, 0.36, 1];

/**
 * One frame of a stacked crossfade.
 *
 * The caller mounts every frame at once, stacked in a single box - absolutely
 * on a ratio plate, or sharing one grid cell - and flips `show`. Only opacity
 * animates, so nothing mounts, unmounts or reflows, and the box is always as
 * tall as its tallest frame. `initial={false}` renders the resting state
 * directly, which keeps the server and the client in agreement and makes
 * reduced motion a 0s transition rather than a different element tree.
 */
export function CrossfadeFrame({ show, className = "", scaleOut = 0, children }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 1 + scaleOut }}
      transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
      aria-hidden={show ? undefined : true}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fades a block in once as it scrolls into view.
 *
 * One code path, always. Branching on `useReducedMotion()` to render a plain
 * tag instead looks tidier but breaks hydration: the server cannot read the
 * media query, so it emits the motion element's `style="opacity:0"`, the
 * client renders a bare tag, and React 19 leaves the mismatched attribute
 * in place rather than patching it - so the block stays invisible forever.
 * The resting state is forced visible in CSS instead, via `[data-reveal]`,
 * which the server and the client agree on because it is not JavaScript.
 */
export function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Counts a figure up on first view. tabular-nums stops digits reflowing.
 * `pad` sets a minimum number of digits, so a lone figure reads as 03 rather
 * than a thin 3 beside 12+ and 220.
 */
export function Counter({ value, suffix = "", duration = 1600, pad = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(value);
      return;
    }
    let raf;
    let start;
    const tick = (t) => {
      if (start === undefined) start = t;
      const p = Math.min((t - start) / duration, 1);
      setShown(Math.floor(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setShown(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} className="tnum">
      {String(shown).padStart(pad, "0")}
      {suffix}
    </span>
  );
}
