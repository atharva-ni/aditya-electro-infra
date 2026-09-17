import NavLink from "@/components/NavLink";
import { company, navLinks } from "@/lib/data";

const SHELL = "mx-auto max-w-[1340px] px-5 lg:px-8";

const tel = (n) => `tel:${n.replace(/\s/g, "")}`;

/* The registered office as a block of its own, for phones. Above md the same
   address is the BASE column instead, so one is always hidden and only ever
   one is seen or read out. */
function Base({ className = "" }) {
  return (
    <address className={`not-italic ${className}`}>
      <h2 className="label">Registered office</h2>
      <p className="t-body-sm mt-3 max-w-[38ch]">
        {company.address.line1}, {company.address.line2}
      </p>
    </address>
  );
}

/* The wordmark set in the bottom band as texture.
   An SVG rather than a heading because textLength pins it to the exact width
   of the shell at any viewport, and the viewBox - shorter than the cap height -
   crops the feet of the letters against the edge of the page. */
function Wordmark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 46"
      preserveAspectRatio="none"
      className="w-full"
    >
      <text
        x="0"
        y="71"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fontSize="100"
        style={{ fontFamily: "inherit", fontWeight: 800, fill: "rgba(255,255,255,.05)" }}
      >
        {company.name.toUpperCase()}
      </text>
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-ink">
      {/* -- Ask ---------------------------------------------------------
          Phones only. Above md the homepage carries its own closing band, so
          a second call to action here would say the same thing twice. */}
      <div className="md:hidden">
        <div className={SHELL}>
          <div className="border-b border-rule py-10">
            <span className="label">Next step</span>

            <NavLink href="/contact" className="group mt-4 flex items-baseline gap-4">
              <h2 className="t-h2 max-w-[18ch]">Tell us what you need built.</h2>
              <span aria-hidden="true" className="t-h3 flex-none">
                &rarr;
              </span>
            </NavLink>

            <p className="t-body-sm mt-5 max-w-[52ch]">
              We survey the site and return a written scope, a bill of quantities and a
              dated programme. No charge.
            </p>
          </div>
        </div>
      </div>

      {/* -- The particulars --------------------------------------------- */}
      <div className={SHELL}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 py-10 sm:gap-x-8 md:grid-cols-12 md:gap-y-12 md:py-16 lg:gap-x-14">
          <div className="col-span-2 md:col-span-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-8 w-[3px] bg-primary-600" />
              <span className="t-h5 text-[20px]">{company.name}</span>
            </div>
            <p className="t-body-sm mt-5 max-w-[42ch]">
              Solar EPC and electrical infrastructure - substations, transformers, HT/LT
              lines, solar parks and BESS. Serving Maharashtra, Gujarat &amp; Madhya
              Pradesh.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="label">Navigation</h2>
            <ul className="mt-3 md:mt-4">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <NavLink href={l.href} className="ulink tap t-body-sm">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* One list of channels rather than a definition list of labelled
              values: the address and the numbers say what they are. */}
          <div className="md:col-span-3">
            <h2 className="label">Connect</h2>
            <ul className="mt-3 md:mt-4">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="ulink tap t-body-sm text-ink"
                >
                  {/* In a half-width column on a phone the address has to
                      wrap; the break opportunity puts it before the domain
                      rather than through the middle of "gmail". */}
                  {company.email.split("@")[0]}
                  <wbr />@{company.email.split("@")[1]}
                </a>
              </li>
              <li>
                <a href={tel(company.phone)} className="ulink tap mono t-body-sm text-ink">
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={tel(company.phoneAlt)}
                  className="ulink tap mono t-body-sm text-ink"
                >
                  {company.phoneAlt}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ulink tap t-body-sm"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <address className="not-italic hidden md:col-span-3 md:block">
            <h2 className="label">Base</h2>
            <p className="mono mt-4 text-ink uppercase">Nashik, IN</p>
            <p className="caption mt-2 max-w-[30ch]">
              {company.address.line1}, {company.address.line2}
            </p>
            <p className="caption mt-2">{company.hours}</p>
          </address>

          <Base className="col-span-2 md:hidden" />
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-rule">
        {/* Behind the small print, clipped by the foot of the page. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden select-none md:block"
        >
          <div className={SHELL}>
            <Wordmark />
          </div>
        </div>

        <div className={`relative ${SHELL}`}>
          {/* Desktop: the small print against the line the company signs
              off with. */}
          <div className="caption hidden py-6 md:flex md:items-baseline md:justify-between md:gap-6">
            <span>
              &copy; {year} {company.name}. All rights reserved.
            </span>
            <span>Powering infrastructure. Building the future.</span>
          </div>

          {/* Phone: the same two lines, stacked, held clear of the floating
              WhatsApp and back-to-top buttons in the corner. */}
          <div className="py-6 pr-16 md:hidden">
            <p className="caption">
              &copy; {year} {company.name}. All rights reserved.
            </p>
            <p className="caption">Powering infrastructure. Building the future.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
