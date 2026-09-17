# Aditya Electro Infra — Website

A static, five-page business website. No build step, no dependencies, no framework.
Open `index.html` in a browser and it works.

```
index.html      Home
about.html      About Us
services.html   Services (EPC / Panels / Solar / MEP / O&M)
clients.html    Clients & Projects (logo grid + filterable portfolio)
contact.html    Contact (enquiry form + map)
assets/css/style.css
assets/js/main.js
assets/img/      <- put your photos here
```

## Running it locally

Double-click `index.html`, or serve it properly (needed if you add a build later):

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Finding the things you need to replace

Every placeholder is marked one of two ways:

- **`REPLACE`** in an HTML comment — marks a whole block (photo, logo grid, project card).
- **`[Square Brackets]`** in visible text — marks a single value (`[City]`, `[Client Name]`, `[20XX]`).

To list them all:

```bash
grep -rn "REPLACE" *.html          # blocks to swap
grep -rno "\[[A-Za-z0-9 ./]*\]" *.html   # single values to fill
```

## Replacement checklist

### 1. Contact details (appears on all five pages)
Do these with find-and-replace across every `.html` file:

| Find | Replace with |
|---|---|
| `+91 90000 00000` | main office number |
| `+91 90000 00001` | 24×7 emergency number |
| `info@adityaelectroinfra.com` | real enquiry inbox |
| `tenders@adityaelectroinfra.com` | real tenders inbox |
| `[Plot No. / Building], [Street],` | registered office address |
| `[XXAAAAA0000A1Z5]` | GSTIN |
| `[Licence No.]` | electrical contractor licence number |
| `https://www.adityaelectroinfra.com/` | your real domain (in `canonical` + `og:url`) |
| `https://wa.me/919000000000` | WhatsApp number, digits only, no `+` or spaces |

Also replace the three `href="#"` social links in the footer of every page.

### 2. Numbers that must be true
`index.html` has a stats strip with `data-count` attributes — projects delivered,
clients, capacity installed, engineers. **Put real figures here.** Inflated numbers on
a contractor's site are the first thing a procurement team checks.

### 3. Photos
Drop images into `assets/img/` and replace each dashed placeholder box. Each box states
the size it wants. Replace the whole `<div class="ph ...">…</div>` with:

```html
<img src="assets/img/your-photo.jpg" alt="Describe what is in the photo">
```

Priority order — the site looks unfinished without these:
1. Hero image (`index.html`) — site, substation or panel shop
2. Project photos (`clients.html`, 9 of them)
3. Team/workshop photo (`index.html`, `about.html`)
4. Leadership headshots (`about.html`, 4)

Compress photos before uploading (TinyPNG or `squoosh.app`). Aim under 200 KB each.

### 4. Client logos (two places)
- `index.html` — the scrolling marquee (8 items). The script duplicates the track
  automatically, so list each logo **once**.
- `clients.html` — the static logo grid (12 cells).

Replace each `<span>` with a logo image; the grayscale-to-colour hover is handled
by the stylesheet, so no inline styles are needed:

```html
<div class="logo-cell"><img src="assets/img/clients/name.png" alt="Client Name"></div>
<div class="marquee-item"><img src="assets/img/clients/name.png" alt="Client Name"></div>
```

**Check your contracts before publishing a client's name or logo** — many supply
agreements restrict this, and a client who finds their logo on your site without
permission is a call you do not want.

### 5. Projects (`clients.html`)
Nine cards, each with `data-category="epc|panels|solar|mep"`. That attribute drives the
filter buttons — keep it matching one of the chip values or the card will not appear
under any filter. Delete cards you do not need; duplicate one to add more.

### 6. Testimonials
Placeholders on `index.html` (3) and `clients.html` (2). Use real quotes with the
client's written permission to publish their name and company. If you cannot get
permission, delete the section rather than inventing quotes.

### 7. Certifications (`about.html`)
ISO 9001, ISO 45001, Class-A licence and MNRE empanelment are listed as examples with
`[XXXXX]` certificate numbers. **Delete any you do not actually hold.** Claiming a
certification you do not have is the fastest way to lose a tender.

### 8. Map (`contact.html`)
Google Maps → search your address → Share → Embed a map → copy the `<iframe>` and paste
it over the placeholder one.

## Making the contact form actually send

Right now the form opens the visitor's email client with the enquiry pre-filled. That
works, but it loses enquiries from anyone without a configured mail app. For a real
inbox, use a free form service:

1. Sign up at [Web3Forms](https://web3forms.com) or [Formspree](https://formspree.io).
2. In `contact.html`, change the form tag:
   ```html
   <form id="enquiry-form" action="https://api.web3forms.com/submit" method="POST">
     <input type="hidden" name="access_key" value="YOUR-KEY-HERE">
   ```
3. Delete the `initForm()` function and its call in `assets/js/main.js`, so it stops
   intercepting the submit.

## Publishing the site

Any static host works, free of charge:

- **Netlify** — drag the folder onto app.netlify.com/drop
- **Cloudflare Pages** / **GitHub Pages** — connect a repo
- **Any cPanel host** — upload the folder to `public_html`

Then point your domain at it and update the `canonical` / `og:url` tags.

## Before launch

- [ ] Every `REPLACE` and `[bracket]` is gone (`grep -rn "REPLACE\|\[" *.html`)
- [ ] All stats and certifications are true
- [ ] Client logos and testimonials are used with permission
- [ ] Form delivers to a real inbox — send yourself a test
- [ ] Phone links dial correctly on an actual phone
- [ ] Checked on a real phone, not just a narrow browser window
- [ ] Favicon replaced with the company logo if you have one

## Design notes

The design language and palette are matched to
[vighanahartaengineers.in](https://www.vighanahartaengineers.in/)
([source](https://github.com/atharva-ni/VighanahartaWeb)) — same Tailwind blue
scale, same grays, same interaction set, rebuilt in plain CSS with no build step.

**Palette** (CSS custom properties at the top of `style.css`):

| Token | Value | Used for |
|---|---|---|
| `--primary-600` | `#2563eb` | buttons, icons, active nav, accents |
| `--primary-700` | `#1d4ed8` | button hover |
| `--primary-50/100` | `#eff6ff` / `#dbeafe` | pill badges, focus rings |
| `--gray-900` | `#111827` | headings, footer, inner-page banners |
| `--gray-500` | `#6b7280` | body text |
| `--gray-200` | `#e5e7eb` | card and input borders |
| `--gray-50` | `#f9fafb` | alternating section backgrounds |

Change `--primary-600` and every button, icon and accent follows.

**Type:** Manrope (headings) + Inter (body), from Google Fonts.

**Patterns carried over from the reference:**
- White hero with a subtle dot grid, headline whose second line is blue
- Pill badges instead of underlined eyebrows
- Dark image-backed banners on inner pages, with breadcrumb
- Scrolling client logo marquee (pauses on hover)
- Sticky header that gains a shadow past 50px, max-height mobile dropdown
- Scroll progress bar, back-to-top button, WhatsApp float
- `rounded-lg` buttons, `rounded-xl` cards and inputs

Fully responsive, and `prefers-reduced-motion` switches off animation and the
marquee.
