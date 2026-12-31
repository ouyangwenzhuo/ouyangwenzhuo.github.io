# Personal site

Astro, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Adding or editing a project

Each project is one Markdown file in `src/content/projects/`.

1. Copy `self-balancing-robot.md` and rename it (the file name becomes the URL: `/projects/<file-name>/`).
2. Fill in the front matter at the top: `title`, `summary` (one sentence), `areas` (one or more of the areas in `src/site.ts`, e.g. `[Embedded, Control]`; currently Embedded, Control, Hardware, Other), `year` (shown only on the project page), `tags` (tools and techniques), `order` (lower = earlier). `featured: true` puts a project in the large tile at the top of the home page; the picture block shows the first five (featured first, then by `order`). The home page and the Projects page share one card grid with area filters.
3. Put images next to it in a folder, e.g. `src/content/projects/my-project/cover.jpg`, and set `cover: ./my-project/cover.jpg` and `coverAlt`.
   No photo yet? Set `sketch` to a line drawing (`src/components/Sketch.astro`). No write-up yet? Set `page: false`: the project shows as a card without a page. `status` (the badge) is one of `in-progress`, `prototype`, `bench-tested`, `field-tested`, `complete`; leave it out for no badge (projects in Other).
4. For firmware projects, add `specs` (the facts table) and, if you measured a before/after, `proof` (drawn as bars). See `self-balancing-robot.md`.
   Optional blocks for the top of the project page, each shown only if filled in: `headline` (big title), `highlights` (three short claims), `flow` ("How it works" diagram), `demo: balance` (interactive robot, code in `src/lib/balance.js`).
5. Write the page under Problem, Approach, Challenges, Results.

### Files: where they go

| What | Where | How to use it |
|---|---|---|
| CV | `public/cv.pdf` | Replace the file; the download button always points to it. |
| Project images (jpg, png, webp) | `src/content/projects/<project>/` | Cover: `cover: ./<project>/cover.jpg` in front matter. In the body: `![what it shows](./<project>/photo.jpg)`. Astro compresses and resizes them. |
| Videos and animations (mp4) | `public/media/<project>/` | `<video src="/media/<project>/clip.mp4" autoplay muted loop playsinline></video>` plays like a GIF; use `controls preload="metadata"` instead for a normal player. |

Prefer MP4 over GIF: it is usually about a tenth of the size. Keep each video under ~10 MB (720p, H.264, a few seconds to 20 s); GitHub refuses files over 100 MB.

Captions: `<p class="caption">What to notice.</p>`. Side by side: put two images inside `<div class="media-grid">` … `</div>`, with blank lines around them.

Set `draft: true` to hide a project from the live site.

## Your details

Name, positioning line, links and email are in `src/site.ts`. The CV is `public/cv.pdf`: replace that file to update it.

## Local preview

```
npm install
npm run dev
```

## Code layout

```
src/
  site.ts                 your details + the list of areas (the only place areas are defined)
  content.config.ts       front-matter schema for project files
  content/projects/*.md   one file per project
  lib/projects.ts         sorting, grouping, prev/next, "Now" label
  layouts/Base.astro      <head>, fonts, early theme script
  components/             SiteHeader, HeroShowcase (home-page pictures), Specs (facts table), Proof (before/after bars), ProjectList (shared card grid + filters), EmailLink (mailto + copy),
                          ProjectPager, Prose (article typography), Cover, SiteHeader, ThemeToggle, SiteFooter
  pages/index.astro       home page
  pages/projects/[slug].astro  project page
  styles/global.css       colour tokens (light + dark) and shared utilities
```

Colours and text sizes are only set in `styles/global.css`. The site follows the visitor's system light/dark setting until they press the toggle; their choice is then remembered.
