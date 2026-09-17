import Link from "next/link";
import { Reveal } from "@/components/ui";
import { Plate, SectionHead, Lede, Row } from "@/components/primitives";
import CapabilityScroller from "@/components/CapabilityScroller";
import FeaturedProjects from "@/components/FeaturedProjects";
import References from "@/components/References";
import {
  company,
  businesses,
  projects,
  testimonials,
  process,
} from "@/lib/data";

export const metadata = {
  title: "Solar EPC & Electrical Infrastructure",
  description:
    "Aditya Electro Infra - Solar EPC and Electrical Infrastructure company specialising in high-voltage electrical works, transformer installation, substation bay works, utility-scale solar farms, and BESS. Serving Maharashtra, Gujarat & Madhya Pradesh.",
};

/* The measure, and the band. Every section gets the same two, so the page
   has one rhythm rather than a per-section opinion. The gap under a section
   head is owned by SectionHead itself — pages never add `mt-*` after one. */
const SHELL = "mx-auto max-w-[1340px] px-5 lg:px-8";
const BAND = "py-10 sm:py-16 lg:py-24";

/* Empty grid cells that close off a short final row, so a ruled block always
   ends on a full-width hairline instead of a rule that stops mid-air. */
const fillers = (count, cols) =>
  Array.from({ length: (cols - (count % cols)) % cols });

export default function HomePage() {
  // Four featured on the home page; the full record lives on /projects.
  const featured = projects.slice(0, 4);

  return (
    <>
      {/* ── Opening ───────────────────────────────────────────────────── */}
      <section className="border-b border-rule">
        <div className={SHELL}>
          <div className="grid items-center gap-x-16 gap-y-10 py-10 sm:py-16 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-6">
              <span className="label">
                Solar EPC &amp; Electrical Infrastructure since {company.founded}
              </span>

              <h1 className="t-display mt-6">
                We build and commission power infrastructure.
              </h1>

              <Lede className="mt-8">
                Substations, transformers, HT/LT lines, solar parks and BESS - for
                government, industrial and private clients across Maharashtra, Gujarat
                and Madhya Pradesh.
              </Lede>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-primary">
                  Request a site survey
                </Link>
                <Link href="/projects" className="btn btn-quiet">
                  View our projects
                </Link>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-rule pt-5">
                {["Government Licensed", "MSME Registered", "GST Certified"].map((c) => (
                  <li key={c} className="caption">
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              {/* Near-square: at 4/3 the plate stood ~110px shorter than the
                  text beside it and read as an afterthought. 11/10 brings the
                  two columns almost flush. */}
              <Plate
                caption="Substation infrastructure & solar EPC"
                spec="11 kV - 220 kV"
                ratio="aspect-[4/3] sm:aspect-[11/10]"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────────────── */}
      <section className={`border-b border-rule bg-paper-2 ${BAND}`}>
        <div className={SHELL}>
          <SectionHead label="About us" title="Nashik-based, working across three states." />

          <div className="grid gap-x-16 gap-y-8 border-t border-rule pt-7 sm:pt-9 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="t-body max-w-[58ch]">
                <strong className="font-medium text-ink">{company.name}</strong> is a Solar
                EPC and electrical infrastructure contractor, government licensed and MSME
                registered. We take substations, transformers, HT/LT lines and solar parks
                from survey through to commissioning.
              </p>
              <Link href="/about" className="btn btn-quiet mt-6 sm:mt-8">
                More about us
              </Link>
            </Reveal>

            {/* Three-up on a phone: dotted leader rows stretch to nothing at
                that width and cost three lines each. Side by side they read
                as figures and take one. */}
            <dl className="grid grid-cols-3 gap-x-6 border-t border-rule pt-5 sm:hidden">
              {[
                ["Founded", company.founded],
                ["Team", company.teamSize],
                ["States", "3"],
              ].map(([term, value]) => (
                <div key={term}>
                  <dd className="mono t-h5 text-ink">{value}</dd>
                  <dt className="caption mt-0.5">{term}</dt>
                </div>
              ))}
            </dl>

            <Reveal delay={0.1} as="dl" className="hidden sm:block lg:col-span-5">
              <Row label="Founded" value={company.founded} />
              <Row label="Team" value={company.teamSize} />
              <Row label="States served" value="3" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Capabilities ─────────────────────────────────────────────── */}
      <section className={`border-b border-rule ${BAND}`}>
        <div className={SHELL}>
          <SectionHead label="Services & expertise" title="Six capabilities, one contract.">
            Design, supply, installation and commissioning, held by a single team.
          </SectionHead>

          <CapabilityScroller
            items={businesses.map(({ slug, name, short, summary, image, imageAlt }) => ({
              slug,
              name,
              short,
              summary,
              image,
              imageAlt,
            }))}
          />
        </div>
      </section>

      {/* ── How we work ──────────────────────────────────────────────── */}
      <section className={`border-b border-rule ${BAND}`}>
        <div className={SHELL}>
          <SectionHead label="How we work" title="Four stages, enquiry to energisation.">
            The same four stages every time, so you always know what comes next.
          </SectionHead>

          <ol className="grid grid-cols-2 gap-x-6 border-t border-rule sm:gap-x-10 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 0.05} className="border-b border-rule py-6 sm:py-9">
                <span className="mono t-index text-primary-600">{p.step}</span>
                <h3 className="t-h5 mt-3">{p.title}</h3>
                <p className="t-body-sm mt-2">{p.body}</p>
              </Reveal>
            ))}
            {fillers(process.length, 4).map((_, i) => (
              <span
                key={`f4-${i}`}
                aria-hidden="true"
                className="hidden border-b border-rule lg:block"
              />
            ))}
            {fillers(process.length, 2).map((_, i) => (
              <span
                key={`f2-${i}`}
                aria-hidden="true"
                className="hidden border-b border-rule sm:max-lg:block"
              />
            ))}
          </ol>
        </div>
      </section>

      {/* ── Project record ────────────────────────────────────────────── */}
      <section className={`border-b border-rule ${BAND}`}>
        <div className={SHELL}>
          <SectionHead
            label="Recent projects & milestones"
            title="Delivered, tested and commissioned."
            aside={`${projects.length} on record`}
          />

          {/* Two at a time on a phone, cycling through the rest. */}
          <div className="lg:hidden">
            <FeaturedProjects projects={featured} />
          </div>

          {/* The record, as a table. Desktop only - it needs five columns. */}
          <div className="hidden lg:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-y border-rule-2">
                  <th scope="col" className="label py-3.5 pr-8">Project</th>
                  <th scope="col" className="label py-3.5 pr-8">Discipline</th>
                  <th scope="col" className="label py-3.5 pr-8">Client</th>
                  <th scope="col" className="label py-3.5 pr-8 text-right">Rating</th>
                  <th scope="col" className="label py-3.5 text-right">Year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {featured.map((p) => (
                  <tr key={p.id} className="align-top transition-colors hover:bg-paper-2">
                    <td className="py-6 pr-8">
                      <span className="t-h5 block">{p.title}</span>
                      <span className="t-body-sm mt-2 block max-w-[56ch]">
                        {p.description}
                      </span>
                    </td>
                    <td className="t-body-sm py-6 pr-8">{p.categoryLabel}</td>
                    <td className="t-body-sm py-6 pr-8">{p.client}</td>
                    <td className="mono t-body-sm py-6 pr-8 text-right text-ink">
                      {p.meta[0]?.v ?? "-"}
                    </td>
                    <td className="mono t-body-sm py-6 text-right text-ink-3">
                      {p.meta.find((m) => m.k === "Year")?.v ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 lg:mt-10">
            <Link href="/projects" className="btn btn-quiet">
              View all projects
            </Link>
          </div>
        </div>
      </section>

      {/* ── References ────────────────────────────────────────────────── */}
      <section className={`border-b border-rule ${BAND}`}>
        <div className={SHELL}>
          <SectionHead label="References" title="What our clients say." />

          <References items={testimonials} />
        </div>
      </section>


      {/* ── Close ─────────────────────────────────────────────────────
          Desktop only. On a phone the footer opens with the same ask, and
          two of them stacked would read as a mistake. */}
      <section className={`on-ink hidden md:block ${BAND}`}>
        <div className={SHELL}>
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="t-h2">Tell us what you need built.</h2>
              <p className="t-body mt-4 max-w-[58ch]">
                We survey the site and return a written scope, a bill of quantities and
                a dated programme. No charge.
              </p>
            </div>

            <div className="lg:col-span-5 lg:min-w-[320px] lg:justify-self-end">
              <dl className="divide-y divide-rule border-y border-rule">
                <div className="flex items-baseline justify-between gap-10 py-3.5">
                  <dt className="t-body-sm">Office</dt>
                  <dd className="mono t-body-sm text-right text-ink">
                    <a
                      href={`tel:${company.phone.replace(/\s/g, "")}`}
                      className="tap hover:underline"
                    >
                      {company.phone}
                    </a>
                    <span className="caption block">
                      <a
                        href={`tel:${company.phoneAlt.replace(/\s/g, "")}`}
                        className="tap hover:underline"
                      >
                        {company.phoneAlt}
                      </a>
                    </span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-10 py-3.5">
                  <dt className="t-body-sm">Location</dt>
                  <dd className="mono t-body-sm text-ink">Nashik, Maharashtra</dd>
                </div>
              </dl>

              <Link href="/contact" className="btn btn-primary mt-6 w-full">
                Request a site survey
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
