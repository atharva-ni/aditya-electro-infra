"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Reveal, CrossfadeFrame, useMediaQuery } from "@/components/ui";

const DWELL = 7000;
const PHONE = "(max-width: 1023px)";

/* Empty cells that close a short final row on a full-width hairline. */
const fillers = (count, cols) =>
  Array.from({ length: (cols - (count % cols)) % cols });

function Quote({ t }) {
  return (
    <>
      <blockquote className="t-lede flex-1 text-ink">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6">
        <span className="t-body-sm block font-medium text-ink">{t.author}</span>
        <span className="caption">
          {t.position}, {t.org}
        </span>
      </figcaption>
    </>
  );
}

/**
 * One reference at a time, on a phone.
 *
 * Three quotes stacked is three screens of scrolling for three variations on
 * the same point; one at a time says as much and costs a quarter of the
 * height. Every quote is mounted and shares one grid cell, so the block is as
 * tall as the longest and the crossfade cannot shift the page under a thumb.
 *
 * No visible controls, matching the featured projects. Rotation pauses on
 * touch, hover and keyboard focus. Under prefers-reduced-motion it does not
 * rotate at all - and since there would then be no way to reach the other
 * quotes, that case stacks them instead, so nothing is hidden behind an
 * animation that never runs.
 */
function Rotator({ items }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();
  // The rotator is CSS-hidden above lg; no sense running its clock there.
  const onPhone = useMediaQuery(PHONE);

  const rotating = onPhone && items.length > 1 && !reduce && !held;

  useEffect(() => {
    if (!rotating) return;
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), DWELL);
    return () => clearInterval(id);
    // `active` restarts the clock so each quote gets its full dwell.
  }, [rotating, items.length, active]);

  if (reduce || items.length < 2) {
    return (
      <div className="border-t border-rule">
        {items.map((t) => (
          <figure key={t.id} className="flex flex-col border-b border-rule py-7">
            <Quote t={t} />
          </figure>
        ))}
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client references"
      className="grid border-y border-rule"
      aria-live={rotating ? "off" : "polite"}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      {items.map((t, i) => (
        <CrossfadeFrame key={t.id} show={i === active} className="col-start-1 row-start-1">
          <figure className="flex flex-col py-7">
            <Quote t={t} />
          </figure>
        </CrossfadeFrame>
      ))}
    </div>
  );
}

/**
 * References.
 *
 * Two arrangements rather than one responsive grid: a phone rotates a single
 * quote, a desktop shows all three across. Rendering both and letting CSS pick
 * avoids the flash you get from measuring the viewport in JavaScript and
 * re-rendering after hydration.
 */
export default function References({ items }) {
  return (
    <>
      <div className="lg:hidden">
        <Rotator items={items} />
      </div>

      <div className="hidden gap-x-14 border-t border-rule lg:grid lg:grid-cols-3">
        {items.map((t, i) => (
          <Reveal
            as="figure"
            key={t.id}
            delay={i * 0.06}
            className="flex flex-col border-b border-rule py-9"
          >
            <Quote t={t} />
          </Reveal>
        ))}
        {fillers(items.length, 3).map((_, i) => (
          <span key={`f-${i}`} aria-hidden="true" className="border-b border-rule" />
        ))}
      </div>
    </>
  );
}
