# Aditya Electro Infra — Website

Next.js 16 marketing site for an electrical EPC, panel manufacturing, solar and MEP
contractor. Information architecture follows [larsentoubro.com](https://www.larsentoubro.com/)
— capabilities presented as peer *businesses*, dated HSE commitments, a careers section
and a newsroom — at the scale of a mid-size contractor rather than a conglomerate.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 |
| Styling | Tailwind CSS 4 (`@theme` tokens in `app/globals.css`) |
| Motion | Framer Motion |
| Icons | lucide-react |
| Mail | Resend REST API (no SDK dependency) |

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the build
```

## Layout

```
app/
  layout.jsx            shell: fonts, metadata, header/footer, skip link
  page.jsx              home
  about/ businesses/ projects/ sustainability/ careers/ contact/
  api/contact/route.js  enquiry handler
  robots.js sitemap.js not-found.jsx
components/
  Header.jsx            two-tier nav (utility bar + main)
  Footer.jsx
  HomeHero.jsx          rotating hero
  PageBanner.jsx        dark image-backed inner-page header
  ProjectFilter.jsx     filterable project grid
  ContactForm.jsx       validation + focusable error summary
  primitives.jsx        Photo / Eyebrow / SectionHead  (server-safe)
  ui.jsx                Reveal / Counter                ("use client")
lib/data.js             ALL CONTENT LIVES HERE
legacy-static/          the previous plain-HTML build, kept for reference
```

### Why primitives and ui are separate files

`primitives.jsx` is deliberately **not** marked `"use client"`. Functions cannot cross a
Server → Client Component boundary, so a page that passes an icon component as a prop
(`icon={Icons.ShieldCheck}`) would crash if the receiving component were a Client
Component. Anything needing browser state lives in `ui.jsx` instead. Keep that split.

## Editing content

Almost everything is in [`lib/data.js`](lib/data.js) — company details, businesses,
projects, clients, testimonials, commitments, certifications, leadership, vacancies and
news. You should rarely need to touch JSX to change copy.

Find what is still outstanding:

```bash
grep -n "\[" lib/data.js        # every [Square Bracket] placeholder
grep -rn "REPLACE" app components
```

### Must be fixed before launch

1. **`stats` in `lib/data.js` are invented.** 450 projects / 120 clients / 85 MW / 200
   engineers are placeholders. Procurement teams check these first — put real numbers in.
2. **`certifications` are invented.** ISO 9001, ISO 45001, Class-A licence and MNRE
   empanelment are listed as examples. Delete any you do not actually hold.
3. **Client names and testimonials.** Check your supply contracts before publishing a
   client name or logo, and get written permission for quotes. If you cannot, delete
   the section rather than inventing content.
4. **`commitments` need real years.** A target with `[20XX]` against it is worse than no
   target at all.
5. **Contact details** — phone, email, addresses, GSTIN, licence number, WhatsApp, and
   the `SITE` constant in `app/layout.jsx`, `app/sitemap.js` and `app/robots.js`.
6. **`news`** — either keep it current or delete the section from `app/page.jsx`. A
   newsroom whose latest item is two years old reads worse than none.

### Photos

Every image slot renders a dashed placeholder stating the size it reserves. Drop files
under `public/` and set the path in `lib/data.js` (`image: "/businesses/epc.jpg"`), or
replace the `src={null}` prop where the slot is hard-coded.

The placeholder reserves the final aspect ratio, so swapping a real photo in cannot shift
the layout. `next/image` handles AVIF/WebP conversion and lazy loading automatically.

Priority order: hero slides → business cards → project photos → leadership portraits.

## Contact form

`POST /api/contact` validates input, then delivers through Resend. Configure:

```bash
cp .env.example .env.local
```

```
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO=info@adityaelectroinfra.com
CONTACT_FROM="Aditya Electro Infra <website@yourdomain.com>"
```

`CONTACT_FROM` must be on a domain verified in your Resend account. Until the key is set
the route returns a clear 503 telling the visitor to call instead — it never silently
drops an enquiry.

## Accessibility

Decisions already made, worth not regressing:

- **Contrast** — every text/background pair clears WCAG AA (4.5:1). `gray-400` is used
  *only* on `gray-900` grounds, where it measures 6.99:1; on white it would be 2.54:1.
  Body text is `gray-500` (4.83:1). Re-check if you change a colour.
- **`scroll-padding-top: 6rem`** in `globals.css` stops the sticky header covering an
  anchor target or a focused element (WCAG 2.2 *Focus Not Obscured*).
- **Reduced motion** — `useReducedMotion()` short-circuits every animation, and the
  logo marquee stops.
- **No-JS** — a `<noscript>` rule in `app/layout.jsx` forces reveal animations to their
  finished state, so the page is complete at rest.
- **Form** — a focusable `role="alert"` error summary links to each invalid field, and
  inline errors are kept alongside it.
- **Targets** — footer and breadcrumb links carry `min-height: 24px` (WCAG 2.2
  *Target Size*).
- Skip link, visible focus rings, `aria-current` on the active nav item.

## Deploying

Vercel is the path of least resistance: push the repo, import it, add the three
environment variables. Netlify and Cloudflare Pages work too.

Any host running Node also works — `npm run build && npm start`. The API route needs a
server, so a purely static export would drop the contact form.

Before going live, change the `SITE` constant in `app/layout.jsx`, `app/sitemap.js` and
`app/robots.js` to the real domain.

## Notes

- `AGENTS.md` and `CLAUDE.md` in the project root are generated by Next.js 16 for AI
  tooling. Set `agentRules: false` in `next.config.mjs` to stop that.
- `legacy-static/` holds the earlier plain-HTML version. Delete it once you are happy
  with this build.
# Adityaelectroinfra
