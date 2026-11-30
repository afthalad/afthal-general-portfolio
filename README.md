# Afthal Ahmadh — general portfolio

Static single-page portfolio built with Next.js (App Router), TypeScript and
Tailwind CSS v4. It shows projects across five categories — mobile apps, web,
automation, CRM and WordPress — and the technologies behind them. Flat bento
layout, orange/white accent,
Bricolage Grotesque. Brands use their official logos in full colour:
simple-icons (CC0), the Iconify "logos" set (CC0) for AWS, monday.com and
Google Play, and the icons published on samcart.com, smartlead.ai and
heyreach.io (in `public/brands/`). Lucide icons cover things that aren't
brands, such as categories, REST APIs and webhooks.

The page is four blocks, in this order:

1. **Overview** — photo, role, tagline, years of experience and the five
   categories.
2. **Projects** — directly under the overview, with category tabs (All, Mobile
   Apps, Web, Automation, CRM, WordPress).
3. **Technologies** — four groups: development & web, automation, CRM &
   business apps, messaging & AI.
4. **Contact** — email, LinkedIn, Credly and CV links.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build the static site

```bash
npm run build
```

This writes a plain HTML/CSS/JS site to `out/` (`output: "export"` in
`next.config.ts`). Upload that folder to any static host — Netlify, Vercel,
GitHub Pages, Cloudflare Pages or a plain web server.

Stop the dev server first — `next build` and `next dev` share `.next`.

## Edit your real details

Everything personal lives in one file: [`src/config/site.ts`](src/config/site.ts).

Any field left as an empty string is treated as *not provided yet*: the site
hides the link or shows a neutral note instead of publishing a broken URL or an
invented value.

| Field | Where it shows |
| --- | --- |
| `profile.*` | Overview tile (name, role badge, tagline, photo, years of experience) |
| `contact.*` | Contact card, header and footer links |
| `categories` | Tab names and order; the "What I build" tile |
| `technologies` | Technologies section groups and items |
| `projects[]` | Project cards |

### Adding a project

Add an entry to `projects` with a `category` of `mobile`, `web`,
`automation`, `crm` or `wordpress`. Put its screenshot in `public/projects/`
and set `image`. Set `url` to a live site, store listing or repository to show
a "View Details" link. Only fill `outcome` with a result you can back up.

Apps use `icon` and `screenshots` (three phone screens in
`public/projects/apps/`, named `<slug>-1.jpg` … `<slug>-3.jpg`); websites and
scenarios use a landscape `image`; CRM platforms without a screenshot use
`brand` or `letters`. `links` holds store listings and live sites.

The app images come from the App Store and Google Play listings, and the website
images are 1440×720 captures of each live site. A category with no projects
shows "… projects are being added" under its tab.

### CV file

The CV lives in Google Drive, shared as "Anyone with the link". `contact.cvUrl`
in `src/config/site.ts` is its direct-download link,
`https://drive.google.com/uc?export=download&id=<file id>`.

To update the CV without changing the link, open the file in Drive and use
**Manage versions → Upload new version**.

## Structure

```
src/
  app/              layout (SEO metadata, font), page, global styles + theme colours
  components/
    sections/       header, intro (overview), projects, technologies, footer
    contact-tile    contact card
    category-icon   icon per project category
    ui/             button, card, badge, section, brand icons
  config/site.ts    all editable content and links
  lib/              date helper, cn()
```

The theme colours are the `--color-*` tokens at the top of
`src/app/globals.css`.
