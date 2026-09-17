import Link from "next/link";
import { Reveal, Counter } from "@/components/ui";
import { Plate, SectionHead } from "@/components/primitives";
import {
  company,
  stats,
  certifications,
  coreValues,
  leadership,
  vision,
  mission,
} from "@/lib/data";

export const metadata = {
  title: "About Us",
  description:
    "Aditya Electro Infra - Solar EPC and Electrical Infrastructure company established in 2024, serving Maharashtra, Gujarat & Madhya Pradesh with high-voltage electrical works, solar parks, and BESS integration.",
};

const SHELL = "mx-auto max-w-[1340px] px-5 lg:px-8";
const BAND = "py-10 sm:py-16 lg:py-24";

const founder = leadership[0];

/* What the company does, in the terms a client searches for. Kept here rather
   than read off `businesses` - that list is the homepage service menu, this is
   a capability register. */
const capabilities = [
  "Solar EPC",
  "HV electrical infrastructure",
  "Substations, 11-220 kV",
  "BESS integration",
  "SCADA & I&C",
  "Testing & commissioning",
];

/* The register, grouped by what a buyer is actually checking. Deliberately no
   GST number and no phone numbers: pre-qualification wants credentials, and
   contact details belong on /contact and in the footer. */
const glance = [
  {
    group: "Company",
    rows: [
      ["Business name", company.name],
      ["Location", "Nashik, Maharashtra"],
      ["Established", company.founded],
      ["Registration", company.registrationType],
    ],
  },
  {
    group: "Operations",
    rows: [
      ["Industry", "Power & electrical infrastructure"],
      ["Service areas", "Maharashtra · Gujarat · Madhya Pradesh"],
      ["Team", `${company.teamSize} professionals`],
    ],
  },
  {
    group: "Registrations",
    rows: certifications.map((c) => [c.name, c.ref]),
  },
];

export default function AboutPage() {
  return (
    <>
      {/* -- Hero -------------------------------------------------------
          The work on the left, the statement and the action on the right.
          The breadcrumb sits above the grid rather than inside a column, so
          it still starts at the measure's left edge. Under lg the order
          flips: the headline should be the first thing on a phone, not a
          photograph. */}
      <section className="border-b border-rule">
        <div className={SHELL}>
          <div className="py-16 lg:py-24">
            <nav aria-label="Breadcrumb" className="caption flex items-center gap-2">
              <Link href="/" className="ulink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">About</span>
            </nav>

            <div className="mt-8 grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <Plate
                  ratio="aspect-[4/3] sm:aspect-[11/10]"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <span className="label">About us</span>

                <h1 className="t-display mt-4">
                  A Solar EPC and electrical infrastructure contractor.
                </h1>

                <p className="t-lede mt-8 text-ink">
                  We build and commission high-voltage electrical works and utility-scale
                  solar from our base in Nashik, across Maharashtra, Gujarat and Madhya
                  Pradesh.
                </p>

                <Link href="/projects" className="btn btn-quiet mt-9">
                  See our work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -- Figures ----------------------------------------------------
          Credibility at a glance. A short blue rule marks each one; blue is
          for key figures, and nothing else. */}
      <section className="border-b border-rule bg-paper-2 py-8 lg:py-9">
        <div className={SHELL}>
          <dl className="grid grid-cols-2 gap-x-10 gap-y-7 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal as="div" key={s.label} delay={i * 0.06}>
                <span aria-hidden="true" className="block h-[3px] w-7 bg-primary-600" />
                <dd className="mono t-h3 mt-3 text-ink">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    pad={!s.suffix && s.value < 10 ? 2 : 0}
                  />
                </dd>
                <dt className="caption mt-1">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* -- Story ------------------------------------------------------
          The story on the left, what we actually do on the right. */}
      <section className={`border-b border-rule ${BAND}`}>
        <div className={SHELL}>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="label">Our story</span>
              <h2 className="t-h2 mt-4 max-w-[20ch]">
                Set up in {company.founded}, for work that has to hold.
              </h2>

              <div className="t-body mt-8 max-w-[58ch] space-y-5">
                <p>
                  Aditya Electro Infra was founded to work on India&rsquo;s transition to
                  clean, reliable energy through high-quality engineering and execution.
                  We are a young company, with a team that has delivered complex solar
                  and electrical infrastructure projects.
                </p>
                <p>
                  We take the engineering, procurement, construction, testing and
                  commissioning on a single contract - and maintain the plant afterwards.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="border border-rule bg-paper-2 p-7">
                <h3 className="label rule-edge pb-3">Our capabilities</h3>
                <ul className="mt-1">
                  {capabilities.map((c, i) => (
                    <li
                      key={c}
                      className="flex items-baseline gap-5 border-b border-rule py-3.5 last:border-b-0"
                    >
                      <span className="mono t-index flex-none text-primary-600">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="t-body-sm text-ink">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* -- Vision & mission -------------------------------------------
          Two blocks, edged rather than boxed - a hairline and room, no
          shadow. */}
      <section className={`border-b border-rule bg-paper-2 ${BAND}`}>
        <div className={SHELL}>
          <SectionHead label="Vision & mission" title="What we are building toward." />

          <div className="grid gap-8 lg:grid-cols-2">
            {[
              ["Vision", vision],
              ["Mission", mission],
            ].map(([term, statement], i) => (
              <Reveal key={term} delay={i * 0.08}>
                <div className="h-full border border-rule bg-paper p-8 lg:p-10">
                  <h3 className="label">{term}</h3>
                  <p className="t-lede mt-5 text-ink">{statement}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -- Core values -------------------------------------------------
          Six, numbered, three across, with a rule closing each row. */}
      <section className={`border-b border-rule ${BAND}`}>
        <div className={SHELL}>
          <SectionHead label="Core values" title="What drives the work." />

          <ol className="grid gap-x-16 border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.slice(0, 6).map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={(i % 3) * 0.05}
                className="border-b border-rule py-9"
              >
                <span className="mono t-index text-primary-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="t-h5 mt-4">{v.title}</h3>
                <p className="t-body-sm mt-2.5">{v.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* -- Founder ----------------------------------------------------
          The name carries the section; the portrait is given real size. */}
      <section className={`border-b border-rule bg-paper-2 ${BAND}`}>
        <div className={SHELL}>
          <div className="flex items-baseline justify-between gap-6 border-b border-rule pb-3">
            <span className="label">Founder</span>
          </div>

          <div className="mt-10 grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <Plate ratio="aspect-[4/5]" sizes="(max-width: 1024px) 70vw, 32vw" />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8">
              <h2 className="t-h2">{founder.name}</h2>
              <p className="label mt-3">{founder.role}</p>

              <p className="t-body mt-7 max-w-[54ch]">{founder.bio}</p>

              <dl className="mt-10 grid gap-x-10 gap-y-5 border-t border-rule pt-7 sm:grid-cols-3">
                {[
                  ["Leading since", company.founded],
                  ["Team", `${company.teamSize} professionals`],
                  ["Based", "Nashik, Maharashtra"],
                ].map(([term, value]) => (
                  <div key={term}>
                    <dt className="caption">{term}</dt>
                    <dd className="t-body-sm mt-0.5 text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* -- At a glance ------------------------------------------------
          Grouped into what a buyer is checking, rather than one long run of
          label-and-value. */}
      <section className={BAND}>
        <div className={SHELL}>
          <SectionHead
            label="Company information"
            title="At a glance."
            aside="Verifiable at pre-qualification"
          />

          <div className="grid gap-x-16 gap-y-10 border-t border-rule pt-10 lg:grid-cols-3">
            {glance.map((g, i) => (
              <Reveal key={g.group} delay={i * 0.07}>
                <h3 className="label">{g.group}</h3>
                <dl className="mt-5 space-y-4">
                  {g.rows.map(([term, value]) => (
                    <div key={term}>
                      <dt className="caption">{term}</dt>
                      <dd className="t-body-sm mt-0.5 text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
