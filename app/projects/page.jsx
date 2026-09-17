import Link from "next/link";
import ProjectFilter from "@/components/ProjectFilter";
import ClientLogo from "@/components/ClientLogo";
import { Reveal } from "@/components/ui";
import { SectionHead } from "@/components/primitives";
import { projects, businesses, clients } from "@/lib/data";

export const metadata = {
  title: "Projects & Clients",
  description:
    "Substations, solar parks, transformer installations, HT/LT lines and open access liaisoning delivered for government, industrial and private sector clients across Maharashtra, Gujarat & Madhya Pradesh.",
};

/* Same system as the homepage and /about - measure, band, type scale,
   hairlines. The shape is this page's own: a masthead, then the record. */
const SHELL = "mx-auto max-w-[1340px] px-5 lg:px-8";
const BAND = "py-10 sm:py-16 lg:py-24";

/* Empty cells that close a short final row on a full-width hairline. */
const fillers = (count, cols) =>
  Array.from({ length: (cols - (count % cols)) % cols });

export default function ProjectsPage() {
  // Only offer a filter for disciplines that actually have projects behind them.
  const used = new Set(projects.map((p) => p.category));
  const filters = [
    { slug: "all", name: "All projects" },
    ...businesses.filter((b) => used.has(b.slug)).map((b) => ({ slug: b.slug, name: b.name })),
  ];

  return (
    <>
      {/* -- The record -------------------------------------------------
          Masthead and record in one movement: a second heading over the
          filter row would only say again what the first one says. Entries
          are rows, not cards - there is no project photography yet, and a
          grid of empty plates would read as a broken page. */}
      <section className={`border-b border-rule ${BAND}`}>
        <div className={SHELL}>
          <nav aria-label="Breadcrumb" className="caption flex items-center gap-2">
            <Link href="/" className="ulink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Projects</span>
          </nav>

          <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="label">Projects</span>
              <h1 className="t-display mt-4">Projects delivered and commissioned.</h1>
            </div>

            <p className="t-lede text-ink lg:col-span-5 lg:self-end">
              Substations, solar parks and transmission lines, for government,
              industrial and private clients across Maharashtra, Gujarat and Madhya
              Pradesh.
            </p>
          </div>

          <div className="mt-14">
            <ProjectFilter projects={projects} filters={filters} />
          </div>
        </div>
      </section>

      {/* -- Major clients ----------------------------------------------- */}
      <section className={`bg-paper-2 ${BAND}`}>
        <div className={SHELL}>
          <SectionHead label="Major clients" title="Proud to be associated with." />

          <div className="grid gap-x-10 border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {clients.map((c, i) => (
              <Reveal
                key={c.id}
                delay={i * 0.05}
                className="flex h-full flex-col border-b border-rule py-9"
              >
                <div className="flex h-9 items-center">
                  <ClientLogo client={c} className="h-7 w-auto max-w-full" />
                </div>
                <h3 className="t-h5 mt-5">{c.name}</h3>
                {/* mt-auto keeps the industry on one baseline across the row,
                    however many lines the name above it runs to. */}
                <span className="caption mt-auto block pt-1.5">{c.industry}</span>
              </Reveal>
            ))}
            {fillers(clients.length, 4).map((_, i) => (
              <span key={`c4-${i}`} aria-hidden="true" className="hidden border-b border-rule lg:block" />
            ))}
            {fillers(clients.length, 2).map((_, i) => (
              <span key={`c2-${i}`} aria-hidden="true" className="hidden border-b border-rule sm:max-lg:block" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
