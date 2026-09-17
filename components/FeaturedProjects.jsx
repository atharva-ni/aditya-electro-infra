"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { CrossfadeFrame, useMediaQuery } from "@/components/ui";

const PER_PAGE = 2;
const DWELL = 6000;
const PHONE = "(max-width: 1023px)";

function Card({ p }) {
  const year = p.meta.find((m) => m.k === "Year");

  return (
    <article className="border-b border-rule py-6 sm:py-7">
      {p.images?.[0] && (
        <div className="plate relative mb-4 aspect-[16/9]">
          <Image
            src={p.images[0]}
            alt={p.title}
            fill
            sizes="(min-width: 1024px) 1px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <h3 className="t-h5">{p.title}</h3>
      <p className="t-body-sm mt-2">{p.description}</p>

      <dl className="mt-4 flex flex-wrap items-baseline gap-x-2">
        <dt className="sr-only">Discipline</dt>
        <dd className="caption">{p.categoryLabel}</dd>
        <span aria-hidden="true" className="caption">
          &middot;
        </span>
        <dt className="sr-only">Client</dt>
        <dd className="caption">{p.client}</dd>

        <dt className="sr-only">Rating</dt>
        <dd className="mono caption mt-1 basis-full text-ink">
          {p.meta[0]?.v ?? "-"}
          {year ? ` · ${year.v}` : ""}
        </dd>
      </dl>
    </article>
  );
}

/**
 * The featured projects, two at a time, on a phone.
 *
 * The desktop table is five columns of terse values; stacked on a narrow
 * screen it becomes eight lines of label-and-value per project and throws the
 * photographs away. Here each project is a plate, a title and two compact
 * lines - and only two are shown at once, cycling through the rest, so the
 * section stays a screen rather than a scroll.
 *
 * Pages are all mounted and share one grid cell, so the block is as tall as
 * the tallest page and the crossfade cannot shift the page under a thumb.
 *
 * There are no visible controls, by request. Rotation still pauses on touch,
 * hover and keyboard focus. Under prefers-reduced-motion it does not rotate at
 * all - and because there would then be no way to reach the second page, that
 * case renders every project stacked instead, so nothing is hidden behind an
 * animation that never runs. "View all projects" sits directly beneath either
 * way.
 */
export default function FeaturedProjects({ projects }) {
  const pages = [];
  for (let i = 0; i < projects.length; i += PER_PAGE) {
    pages.push(projects.slice(i, i + PER_PAGE));
  }

  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();
  // CSS-hidden above lg; no sense running its clock there.
  const onPhone = useMediaQuery(PHONE);

  const many = pages.length > 1;
  const rotating = onPhone && many && !reduce && !held;

  useEffect(() => {
    if (!rotating) return;
    const id = setInterval(() => setActive((a) => (a + 1) % pages.length), DWELL);
    return () => clearInterval(id);
    // `active` restarts the clock after a manual jump, so a chosen page gets
    // its full dwell rather than whatever was left of the last one.
  }, [rotating, pages.length, active]);

  if (!many || reduce) {
    return (
      <div className="border-t border-rule">
        {projects.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      className="border-t border-rule"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
    >
      <div className="grid" aria-live={rotating ? "off" : "polite"}>
        {pages.map((page, i) => (
          <CrossfadeFrame key={i} show={i === active} className="col-start-1 row-start-1">
            {page.map((p) => (
              <Card key={p.id} p={p} />
            ))}
          </CrossfadeFrame>
        ))}
      </div>
    </div>
  );
}
