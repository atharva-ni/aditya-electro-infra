"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { CrossfadeFrame } from "@/components/ui";

/**
 * Capabilities, read as a scroll.
 *
 * The left panel sticks while the list scrolls past it, and updates to
 * whichever capability is currently in the middle of the viewport. That lets
 * each entry carry one line instead of a paragraph and a row of chips - the
 * detail lives in the panel, only for the one you are actually reading.
 *
 * The panel leads with a photograph that cross-fades as the active capability
 * changes. Every frame is mounted at once and stacked - the plate holds the
 * aspect ratio, the text frames all share one grid cell - so only opacity ever
 * animates. Nothing mounts, unmounts or reflows mid-scroll, and because the
 * server and the client both render `active = 0` there is no initial state to
 * hydrate around.
 *
 * Falls back to a plain list under lg, and for prefers-reduced-motion.
 */
const DESKTOP = "(min-width: 1024px)";

export default function CapabilityScroller({ items }) {
  const [active, setActive] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const refs = useRef([]);
  const rail = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Desktop: whichever entry crosses a thin band at the middle of the viewport.
  useEffect(() => {
    if (!isDesktop || reduce) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      // A thin band across the middle of the viewport: whatever crosses it wins.
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 }
    );

    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [isDesktop, reduce]);

  // Phone: whichever card the rail has snapped nearest to.
  useEffect(() => {
    if (isDesktop) return;
    const el = rail.current;
    if (!el) return;

    let frame;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const step = el.scrollWidth / items.length;
        setActive(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [isDesktop, items.length]);

  const current = items[active] ?? items[0];

  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
      {/* Sticky panel - desktop only */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-24">
          {/* The plate. Frames are stacked on the ratio box, so the crossfade
              cannot shift anything below it. */}
          <div className="plate relative aspect-[16/9]">
            {items.map((it, i) => (
              <CrossfadeFrame
                key={it.slug}
                show={i === active}
                scaleOut={0.04}
                className="absolute inset-0"
              >
                {it.image ? (
                  <Image
                    src={it.image}
                    alt={it.imageAlt ?? it.name}
                    fill
                    sizes="(min-width: 1024px) 40vw, 1px"
                    className="object-cover"
                  />
                ) : (
                  <div
                    className="ph absolute inset-0"
                    role="img"
                    aria-label={`Photograph pending: ${it.name}`}
                  >
                    <span className="label">Photograph pending</span>
                    <span className="caption mt-2 block">{it.name}</span>
                  </div>
                )}
              </CrossfadeFrame>
            ))}
          </div>

          <span className="mono t-index mt-5 block text-primary-600">
            {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>

          {/* Every caption shares one grid cell, so the block is as tall as the
              longest summary and the text crossfades in place. */}
          <div className="mt-4 grid">
            {items.map((it, i) => (
              <CrossfadeFrame
                key={it.slug}
                show={i === active}
                className="col-start-1 row-start-1"
              >
                <h3 className="t-h3">{it.name}</h3>
                <p className="t-body mt-4 max-w-[38ch]">{it.summary}</p>
              </CrossfadeFrame>
            ))}
          </div>

          {/* Progress marks, one per capability */}
          <div className="mt-7 flex gap-1.5" aria-hidden="true">
            {items.map((it, i) => (
              <span
                key={it.slug}
                className={`h-[3px] flex-1 transition-colors duration-300 ${
                  i === active ? "bg-primary-600" : "bg-rule"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* The list. A snapping rail under lg, a ruled column above it. The
          negative margin lets the rail run to both screen edges while its own
          padding keeps the first and last card on the measure. `lg:pb-56` is
          the runway the sticky panel needs and only applies once it exists. */}
      <ol
        ref={rail}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory overflow-x-auto px-5 lg:col-span-7 lg:mx-0 lg:block lg:snap-none lg:overflow-visible lg:px-0 lg:pb-56"
      >
        {items.map((b, i) => (
          <li
            key={b.slug}
            data-index={i}
            ref={(el) => (refs.current[i] = el)}
            className="w-[78vw] max-w-[340px] flex-none snap-start border-l border-rule pl-6 pr-6 lg:w-auto lg:max-w-none lg:border-l-0 lg:border-t lg:pl-0 lg:pr-0 lg:last:border-b"
          >
            {/* The plate rides in the card on a phone; above lg the sticky
                panel shows it instead, so this one steps aside. */}
            {b.image && (
              <div className="plate relative mt-7 aspect-[16/9] lg:hidden">
                <Image
                  src={b.image}
                  alt={b.imageAlt ?? b.name}
                  fill
                  sizes="(min-width: 1024px) 1px, 78vw"
                  className="object-cover"
                />
              </div>
            )}

            <div className="flex gap-5 py-7 lg:gap-6 lg:py-10">
              <span
                className={`mono t-index flex-none pt-1.5 transition-colors duration-300 ${
                  i === active ? "text-primary-600" : "text-ink-3"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3
                  className={`t-h4 transition-colors duration-300 ${
                    i === active ? "text-ink" : "text-ink-2 lg:text-ink-3"
                  }`}
                >
                  {b.name}
                </h3>
                <p className="t-body-sm mt-2 max-w-[46ch]">{b.short}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* Position in the rail, and the detail for the card you are on.
          Phones only - the sticky panel carries both above lg. */}
      <div className="lg:hidden">
        <div className="flex gap-1.5" aria-hidden="true">
          {items.map((it, i) => (
            <span
              key={it.slug}
              className={`h-[3px] flex-1 transition-colors duration-300 ${
                i === active ? "bg-primary-600" : "bg-rule"
              }`}
            />
          ))}
        </div>
        <p className="t-body-sm mt-5">{current.summary}</p>
      </div>
    </div>
  );
}
