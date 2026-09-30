# Mohamed Yasser — Personal Portfolio

Static, dependency-free portfolio site for **Mohamed Yasser, Technical Project Manager**.
Plain HTML + CSS + vanilla JS. No build step, no framework, no package manager.

## Run it locally

Open `index.html` directly, or serve the folder:

```bash
npx serve .            # or
python -m http.server 8080
```

## Structure

```
index.html          single page: hero, about, services, experience, work,
                    skills, credentials, approach, contact
cv.html             print-friendly CV used to export the PDF
favicon.svg
robots.txt
assets/css/styles.css   design system + all layout/responsive rules
assets/js/main.js       nav, scroll reveals, counters, copy-email, form handling
assets/img/         profile photo (original + responsive webp), monogram.svg,
                    OG cover, favicon/apple-touch icons
assets/Mohamed-Yasser-CV.pdf   downloadable CV
```

## Brand

The **M monogram** is the identity mark — traced to vector (`assets/img/monogram.svg`,
4 polygons, IoU 0.98 against the source artwork) and used in the header, footer,
CV header, `favicon.svg`, `apple-touch-icon.png`, `icon-512.png`, and the OG cover.

- Artwork blue (light surfaces): `--brand: #1456A6`
- On dark surfaces the mark uses the UI accent `--accent: #3B6FF6`
- Header/footer lockup = compact version (mark + name)

## Deploy

Any static host works as-is — upload the folder contents to **GitHub Pages, Netlify,
Vercel, Cloudflare Pages, or any shared hosting / S3**.

- **Netlify / Vercel:** drag-and-drop the folder, or connect the repo with build
  command *(empty)* and publish directory `/` (repo root of this folder).
- **GitHub Pages:** push and publish from the repository root (or `/docs`).
- No environment variables, no server code.

## Before going live (2 quick edits)

1. `index.html` → line ~12: add the canonical and Open Graph URL once the domain exists:
   ```html
   <link rel="canonical" href="https://your-domain.com/">
   <meta property="og:url" content="https://your-domain.com/">
   ```
2. `robots.txt` → replace `Sitemap: https://your-domain.com/sitemap.xml` with the real URL.

## Content rules applied

- Every fact (roles, projects, contact details, tools, education) comes from the
  CV/profile material supplied for Mohamed Yasser — nothing invented.
- **No** fake metrics, certification logos, client logos, testimonials, or category
  filters that would imply data we do not have.
- Professional development is shown honestly as *In Progress / Planned — 2026*.
- Language levels are shown as plain levels (no percentage bars).

## Contact form

The form validates in the browser and, with no backend configured, opens the
visitor's mail client pre-filled to `Mohamed.yasser.morsy.22@gmail.com`
(honest message shown in the UI). To use a real endpoint later, wire
`assets/js/main.js` → `handleSubmit()` to a Formspree / Netlify Forms / your API.

## Rebuilding the CV PDF

`cv.html` is the source. Print it to PDF (or use headless Chrome):

```bash
chrome --headless --print-to-pdf=assets/Mohamed-Yasser-CV.pdf cv.html
```
