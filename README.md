# Nabil Leal — Portfolio Website

Concept A "Script Page" portfolio for Nabil Leal (actor, writer, improviser,
creator), built with Astro + custom CSS + a small amount of vanilla JavaScript.
Hosted on Netlify; the contact form uses Netlify Forms. No database, no backend.

Pages: Home `/`, Bio `/bio/`, Resume `/resume/`, Photos `/photos/`,
Contact `/contact/`, form success `/thank-you/`, and a styled 404.

## Open it in VS Code

1. Unzip the project (if you received it as a zip) and open the folder in VS Code:
   **File → Open Folder…** and pick this `site` folder.
2. Open the integrated terminal (**Terminal → New Terminal**) and run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the local address Astro prints (usually http://localhost:4321).
   Edits save and refresh in the browser automatically.

Requires Node 18 or newer (built and verified on Node 24).

## Build and deploy

```bash
npm run build     # outputs the static site to dist/
npm run preview   # preview the production build locally
```

Deploy on Netlify either by connecting the Git repo (build command
`npm run build`, publish directory `dist` — already set in `netlify.toml`)
or by dragging the `dist` folder into Netlify's deploy drop zone.

### ⚠️ Before the first Netlify deploy: enable form detection

The contact form will **not** register unless form detection is switched on
first. In the Netlify dashboard go to **Site configuration → Forms → Enable
form detection**, *then* deploy. After deploying, send a test message through
the live form and check **Forms** in the dashboard (including the spam tab)
to confirm it arrives. Set the notification email under
**Site configuration → Forms → Form notifications** — use an address chosen
privately; it is never shown on the site.

Note: Netlify Forms only works while the site is hosted on Netlify. Moving
hosts later means swapping the form handler.

## Where things live

- `src/data/site.ts` — **the one file to edit** for credits, skills, accents,
  stats, bio text, and the photo list (with alt text and captions).
- `src/assets/photos/` — cleaned, resized photos (descriptive filenames).
  Astro generates responsive sizes from these at build time.
- `src/pages/` — one file per page. `src/layouts/Layout.astro` is the shared
  header/nav/footer. `src/styles/global.css` holds the design tokens and all
  styling/animations.
- `public/downloads/nabil-leal-resume.pdf` — clean one-page resume PDF linked
  from the Resume page. It intentionally contains **no phone number or email**.
- `astro.config.mjs` — set `site` to the real production URL once the domain
  is chosen (used for the sitemap and social-share image URL). Also update the
  Sitemap line in `public/robots.txt` to match.

## Accessibility & motion

Built to a WCAG 2.2 AA target: semantic landmarks, skip link, visible focus
outlines, keyboard-operable nav/filters/lightbox (Esc closes, focus returns),
labeled form fields with text errors, alt text on every photo, 44px tap
targets, and AA contrast (nav pills use a darkened blue `#4A6FAE` — the
original `#577BC1` with cream text is 4.1:1 and fails AA for normal text).
Animations honor `prefers-reduced-motion`, and all content is readable with
JavaScript disabled.

## Open items — need Rick's / Nabil's decision before launch

1. **Bio approval** — the bio text is a draft drawn from the resume; Nabil
   should approve or rewrite it (edit in `src/data/site.ts` and `src/pages/bio.astro`).
2. **Photo approval** — 19 of the 21 source images are used (7 headshots,
   6 film, 6 television). One exact duplicate still and one four-panel collage
   were dropped; screenshot bars/captions were cropped where feasible and the
   sideways poster was rotated. Nabil should confirm the final selection.
   There were no identifiable stage photos, so the Photos filter has no
   "Stage" button yet — add stage stills to `src/data/site.ts` and the filter
   list in `src/pages/photos.astro` when they exist.
3. **Darkened blue shade** — confirm `#4A6FAE` for the nav pills looks right
   (it is the AA-passing shade of the original blue).
4. **Domain** — none chosen yet. Pick one, point it at Netlify, and update
   `site` in `astro.config.mjs` + `public/robots.txt`.
5. **Form notification email** — choose privately in the Netlify dashboard
   (see the warning above). Enable form detection **before** first deploy.
6. **Reel / writing / improv proof** — no reel links, writing samples, or
   improv credits were supplied, so none are claimed on the site. Add them
   when Nabil provides them (captions required for any video).
7. **Public contact details** — phone/email stay off the site and out of the
   resume PDF unless Nabil explicitly confirms he wants them public.
