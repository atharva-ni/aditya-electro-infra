/* Presentational primitives.
   Deliberately NOT marked "use client" - functions cannot cross a
   Server -> Client boundary, and pages pass components in as props. */

import Image from "next/image";

/**
 * Plate - a photograph with an optional caption beneath.
 * Reserves its aspect ratio, so dropping a real image in cannot shift the
 * layout. `src={null}` renders a quiet empty frame.
 */
export function Plate({
  src,
  alt = "",
  caption,
  spec,
  ratio = "aspect-[4/3]",
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}) {
  return (
    <figure className={className}>
      <div className={`plate relative ${ratio}`}>
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        ) : (
          <div
            className="ph absolute inset-0"
            role="img"
            aria-label={`Photograph pending: ${caption ?? alt ?? "image"}`}
          >
            <span className="label">Photograph pending</span>
          </div>
        )}
      </div>
      {(caption || spec) && (
        <figcaption className="mt-3 flex items-baseline justify-between gap-4">
          {caption && <span className="caption">{caption}</span>}
          {spec && <span className="mono caption flex-none">{spec}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * SectionHead - a quiet label, a sentence-case heading, an optional standfirst.
 * No pill, no icon, no colour. The rule beneath carries the structure.
 */
export function SectionHead({ label, title, children, aside, className = "" }) {
  return (
    <div className={`mb-10 ${className}`}>
      <div className="mb-5 flex items-baseline justify-between gap-6 border-b border-rule pb-3">
        {label && <span className="label">{label}</span>}
        {aside && <span className="caption flex-none">{aside}</span>}
      </div>
      <h2 className="t-h2 max-w-[20ch]">{title}</h2>
      {children && <p className="t-body mt-4 max-w-[64ch]">{children}</p>}
    </div>
  );
}

/**
 * Schedule row - label ....... value, on a dotted leader.
 * Belongs inside a <dl>; the wrapping div is valid there.
 *
 * `mono` is the house rule, not a style choice: the mono face is for real
 * technical values - ratings, numbers, registrations - so a row carrying
 * prose passes `mono={false}` and stays in the body face.
 */
export function Row({ label, value, mono = true }) {
  return (
    <div className="leader py-2.5">
      <dt className="t-body-sm">{label}</dt>
      <span className="fill" aria-hidden="true" />
      <dd className={`${mono ? "mono t-index" : "t-body-sm"} flex-none text-ink`}>
        {value}
      </dd>
    </div>
  );
}

/** Standfirst paragraph, held to a readable measure. */
export function Lede({ children, className = "" }) {
  return (
    <p className={`t-lede max-w-[64ch] ${className}`}>
      {children}
    </p>
  );
}
