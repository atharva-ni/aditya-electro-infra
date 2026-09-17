"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { EASE, CrossfadeFrame } from "@/components/ui";


const DWELL = 4500;

/**
 * A project's photographs, one plate.
 *
 * Several of these projects were shot at more than one stage, so the plate
 * cycles them. Every frame is mounted and stacked on the ratio box, so only
 * opacity animates and the row cannot shift. Rotation stops on hover and on
 * keyboard focus, never starts under prefers-reduced-motion, and the marks
 * beneath are real buttons - so every photograph is reachable when nothing is
 * moving (WCAG 2.2.2). `offset` staggers the rows so they do not all flip in
 * unison down the page.
 */
function ProjectPlate({ images, alt, offset = 0 }) {
  const [shown, setShown] = useState(0);
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();

  const many = images.length > 1;
  const rotating = many && !reduce && !held;

  useEffect(() => {
    if (!rotating) return;
    let tick;
    const start = setTimeout(() => {
      tick = setInterval(() => setShown((n) => (n + 1) % images.length), DWELL);
    }, offset);
    return () => {
      clearTimeout(start);
      clearInterval(tick);
    };
  }, [rotating, images.length, offset, shown]);

  return (
    <figure
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <div className="plate relative aspect-[4/3]">
        {images.map((src, n) => (
          <CrossfadeFrame key={src} show={n === shown} className="absolute inset-0">
            <Image
              src={src}
              alt={n === 0 ? alt : ""}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 22vw"
              className="object-cover"
            />
          </CrossfadeFrame>
        ))}
      </div>

      {many && (
        <figcaption className="mt-2.5 flex items-center gap-1.5">
          {images.map((src, n) => (
            <button
              key={src}
              type="button"
              onClick={() => setShown(n)}
              aria-label={`Photograph ${n + 1} of ${images.length}`}
              aria-current={n === shown ? "true" : undefined}
              className="group flex-1 py-3"
            >
              <span
                className={`block h-[2px] transition-colors duration-300 ${
                  n === shown ? "bg-primary-600" : "bg-rule group-hover:bg-rule-2"
                }`}
              />
            </button>
          ))}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * The project record, filterable by discipline.
 *
 * Entries are rows, not cards. Each row carries its photographs, the work, and
 * its particulars. Not every project is photographable - the liaisoning and
 * metering-approval work orders have nothing to show - so the plate column
 * simply collapses on those rows rather than holding an empty frame.
 *
 * The count beside each filter says what a tab holds before it is clicked, and
 * the empty state explains itself rather than showing nothing.
 */
export default function ProjectFilter({ projects, filters }) {
  const [active, setActive] = useState("all");
  const reduce = useReducedMotion();

  const counts = useMemo(() => {
    const c = { all: projects.length };
    for (const p of projects) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [projects]);

  const shown = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.category === active)),
    [projects, active]
  );

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-x-8 border-b border-rule"
        role="group"
        aria-label="Filter projects by discipline"
      >
        {filters.map((f) => {
          const on = active === f.slug;
          return (
            <button
              key={f.slug}
              type="button"
              onClick={() => setActive(f.slug)}
              aria-pressed={on}
              className={`t-body-sm relative inline-flex min-h-11 items-center gap-2 transition-colors ${
                on ? "font-medium text-ink" : "hover:text-ink"
              }`}
            >
              {f.name}
              <span className="mono caption tnum">{counts[f.slug] ?? 0}</span>
              {on && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary-600"
                />
              )}
            </button>
          );
        })}
      </div>

      <ol aria-live="polite">
        {shown.map((p, i) => (
          <motion.li
            key={p.id}
            layout={!reduce}
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: EASE, delay: Math.min(i, 6) * 0.03 }}
            className="grid gap-x-10 gap-y-5 border-b border-rule py-8 lg:grid-cols-12"
          >
            {p.images.length > 0 && (
              <div className="lg:col-span-3">
                <ProjectPlate images={p.images} alt={p.title} offset={i * 700} />
              </div>
            )}

            <div className={p.images.length > 0 ? "lg:col-span-5" : "lg:col-span-8"}>
              <h3 className="t-h4">{p.title}</h3>
              <p className="t-body-sm mt-3 max-w-[60ch]">{p.description}</p>
            </div>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 lg:col-span-4 lg:grid-cols-2">
              <div>
                <dt className="caption">Discipline</dt>
                <dd className="t-body-sm mt-0.5 text-ink">{p.categoryLabel}</dd>
              </div>
              <div>
                <dt className="caption">Client</dt>
                <dd className="t-body-sm mt-0.5 text-ink">{p.client}</dd>
              </div>
              {p.meta.map((m) => (
                <div key={m.k}>
                  <dt className="caption">{m.k}</dt>
                  <dd className="mono t-body-sm mt-0.5 text-ink">{m.v}</dd>
                </div>
              ))}
            </dl>
          </motion.li>
        ))}
      </ol>

      {shown.length === 0 && (
        <p className="t-body-sm py-16">No projects listed under this discipline yet.</p>
      )}
    </>
  );
}
