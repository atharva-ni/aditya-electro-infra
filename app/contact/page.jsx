import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/ui";
import { company } from "@/lib/data";

export const metadata = {
  title: "Contact Us",
  description:
    "Talk to our engineering team about Solar EPC, substation infrastructure, HT/LT line works, or open access liaisoning. Site surveys and written quotations at no cost.",
};

/* Same system as the rest of the site - measure, band, type scale, hairlines.
   The shape is this page's own: the particulars held against the form. */
const SHELL = "mx-auto max-w-[1340px] px-5 lg:px-8";
const BAND = "py-10 sm:py-16 lg:py-24";

const tel = (n) => `tel:${n.replace(/\s/g, "")}`;

export default function ContactPage() {
  /* No icon-in-a-coloured-square: the term names the channel, the value is
     what you act on. */
  const details = [
    {
      term: "Office",
      lines: [company.address.line1, company.address.line2],
    },
    {
      term: "Telephone",
      links: [
        { href: tel(company.phone), text: company.phone, mono: true },
        { href: tel(company.phoneAlt), text: company.phoneAlt, mono: true },
      ],
    },
    {
      term: "WhatsApp",
      links: [
        {
          href: `https://wa.me/${company.whatsapp}`,
          text: company.phone,
          mono: true,
          external: true,
        },
      ],
    },
    {
      term: "Email",
      links: [{ href: `mailto:${company.email}`, text: company.email }],
    },
    { term: "Working hours", lines: [company.hours] },
  ];

  return (
    <>
      {/* -- Enquiry ------------------------------------------------------
          Masthead, particulars and the form in one movement - a second
          heading over the form would only repeat the first. */}
      <section className={BAND}>
        <div className={SHELL}>
          <nav aria-label="Breadcrumb" className="caption flex items-center gap-2">
            <Link href="/" className="ulink">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Contact</span>
          </nav>

          <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="label">Contact</span>
              <h1 className="t-display mt-4">Start with a site survey.</h1>
            </div>

            <p className="t-lede text-ink lg:col-span-5 lg:self-end">
              Send a load list, a single-line diagram, or just a description of the
              requirement. The survey and the written quotation cost you nothing.
            </p>
          </div>

          <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="label rule-edge pb-3">Reach us</h2>

              <dl>
                {details.map(({ term, lines, links }) => (
                  <div key={term} className="border-b border-rule py-5">
                    <dt className="caption">{term}</dt>
                    {lines?.map((l) => (
                      <dd key={l} className="t-body-sm mt-1 text-ink">
                        {l}
                      </dd>
                    ))}
                    {links?.map((l) => (
                      <dd key={l.href} className="mt-1">
                        <a
                          href={l.href}
                          {...(l.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className={`tap t-body-sm text-ink transition-colors hover:text-primary-700 ${
                            l.mono ? "mono" : ""
                          }`}
                        >
                          {l.text}
                        </a>
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>

              <p className="t-body-sm mt-7 max-w-[34ch]">
                Government licensed, MSME registered. Serving Maharashtra, Gujarat and
                Madhya Pradesh.
              </p>

              {/* The map sits under the particulars rather than in a band of its
                  own: it belongs with the address, and it fills the column that
                  would otherwise run out well before the form does. */}
              <h2 className="label rule-edge mt-12 pb-3">Where we are</h2>

              <div className="plate mt-5 border border-rule">
                <iframe
                  title={`${company.name} office location, Nashik`}
                  src="https://www.google.com/maps?q=Dwarka,Nashik,Maharashtra,India&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="block aspect-[4/3] w-full border-0"
                />
              </div>

              <p className="caption mt-3">
                {company.address.line1}, {company.address.line2}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-8">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

    </>
  );
}
