# Mohamed Yasser — Portfolio

Personal portfolio of **Mohamed Yasser**, Technical Project Manager: a single-page site with a WebGL ground, a matching case-study page for every project, light and dark themes, and reduced-motion fallbacks throughout.

Built with Next.js (App Router), React 19, TypeScript, GSAP + ScrollTrigger, plain WebGL2 and CSS Modules.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run build       # production build
npm start           # serve the production build
```

## What is on the site

- **Home**: opening wall of steel blocks, split-name hero around the portrait, About and Capabilities on the night tone, the WORK zoom turn, sticky project cards, More work, Experience and education, Contact with a message builder, and the giant footer name drawn into the ground.
- **Case studies**: `/work/[slug]`, generated from `lib/projects.ts`. A next-project card and contact section close every page.
- **404**: a styled not-found page.
- **Details**: theme is saved in `localStorage` (`my-theme`), the intro plays once per session (`sessionStorage` `my-intro`), keyboard focus has visible rings, and every animation has a `prefers-reduced-motion` path.

## Editing content

All copy and data live in `lib/`:

| File | What it holds |
| --- | --- |
| `lib/site.ts` | Name, role, location, email, social links, hero facts, experience, education, certificates, small builds |
| `lib/projects.ts` | Featured projects, case-study copy, colours, screenshots or clips |
| `lib/capabilities.ts` | What he does, tools and "also" lines |
| `lib/mark.ts` | Monogram geometry |

Copy that Mohamed has not supplied yet is marked **`TODO`** in these files, and appears as visible `TODO` text on the site on purpose. The three current projects (`todo-project-1`, `todo-project-2`, `todo-project-3`) are placeholders so the layout works end to end; replace them with the real case studies.

Open items before launch:

- real project case studies (including client permission, roles, outcomes and screenshots or clips),
- any certificates, plus in-progress education or roles,
- WhatsApp number in `lib/site.ts` (the WhatsApp action stays disabled with a visible note until then),
- availability sentence in the contact section,
- production domain and final logo / Open Graph image in `app/layout.tsx` and `app/opengraph-image.jpg`.

## Project layout

```text
app/
  layout.tsx, page.tsx, globals.css, not-found.tsx
  work/[slug]/page.tsx, page.module.css
  fonts/                     local webfonts + OFL licences
  icon.svg, opengraph-image.jpg, opengraph-image.alt.txt
components/
  Ground, Header, Bot, ThemeButton, Clip, Icon, Mark, land.ts
  home/                      Hero, About, LitText, Capabilities, WorkTurn, Projects,
                             Stack, Layers, Experience, Certificates, Contact,
                             StartProject, CopyEmail, Loader, loader-scene, flat, portrait
  work/                      Glow
lib/
  site.ts, projects.ts, capabilities.ts, mark.ts, icons.ts
  land / stage / theme / bands / tint / gl helpers
public/
  MY-CV.pdf, portrait/photo.webp, intro/wall.webp
```

## Fonts and assets

- **Hubot Sans** and **DINish** are bundled locally in `app/fonts/` under the SIL Open Font License (licence texts are kept beside the files).
- The portrait (`public/portrait/photo.webp`) and CV (`public/MY-CV.pdf`) are Mohamed's own assets.
- The WebGL ground, portrait reveal, WORK canvas and opening wall are hand-written; no graphics library is used.

## Contact form

There is no backend. The message builder opens WhatsApp (once a number exists) or the visitor's mail app with the message pre-filled; the page states that nothing is stored. Email copying uses the Clipboard API with a status message and failure fallback.

## Deployment

The site is a standard Next.js app. **Vercel** is the simplest target: import this repository, keep the default Next.js build settings, and add the final domain. `@vercel/analytics` is rendered only on Vercel; it can be removed from `app/layout.tsx` if the site is hosted elsewhere.

For any other Node host, run `npm run build` and `npm start`; for a static export the WebGL and canvas features still work, but Next.js image optimisation and the Vercel analytics integration need a server or platform equivalent.

## History

This repository previously hosted a static HTML portfolio. That site remains in the earlier git history; the current tree is the Next.js portfolio.
