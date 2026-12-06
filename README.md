# Personal site

Astro, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Adding or editing a project

Each project is one Markdown file in `src/content/projects/`.

1. Copy `stm32-car.md` and rename it (the file name becomes the URL: `/projects/<file-name>/`).
2. Fill in the front matter at the top: `title`, `summary` (one sentence), `category` (`embedded`, `robotics` or `research`), `type`, `year`, `tags`, `order` (lower = earlier).
3. Put images next to it in a folder, e.g. `src/content/projects/my-project/cover.jpg`, and set `cover: ./my-project/cover.jpg` and `coverAlt`.
4. Write the page under four headings: Problem, Approach, Challenges, Results & what I learned.

### Files: where they go

| What | Where | How to use it |
|---|---|---|
| CV | `public/cv.pdf` | Replace the file; the download button always points to it. |
| Project images (jpg, png, webp) | `src/content/projects/<project>/` | Cover: `cover: ./<project>/cover.jpg` in front matter. In the body: `![what it shows](./<project>/photo.jpg)`. Astro compresses and resizes them. |
| Videos and animations (mp4) | `public/media/<project>/` | `<video src="/media/<project>/clip.mp4" autoplay muted loop playsinline></video>` plays like a GIF; use `controls preload="metadata"` instead for a normal player. |

Prefer MP4 over GIF: it is usually about a tenth of the size. Keep each video under ~10 MB (720p, H.264, a few seconds to 20 s); GitHub refuses files over 100 MB.

`stm32-car.md` has a comment with copy-paste examples, including captions and side-by-side pictures.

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
  site.ts                 your details + category list (the only place categories are defined)
  content.config.ts       front-matter schema for project files
  content/projects/*.md   one file per project
  lib/projects.ts         sorting, grouping, prev/next, "Now" label
  layouts/Base.astro      <head>, fonts, early theme script
  components/             ProfileSidebar, ProjectMosaic, ProjectRow, ProjectList,
                          ProjectPager, Prose (article typography), Cover, SiteHeader, ThemeToggle, SiteFooter
  pages/index.astro       home page
  pages/projects/[slug].astro  project page
  styles/global.css       colour tokens (light + dark) and shared utilities
```

Colours are only set in `styles/global.css`. The site follows the visitor's system light/dark setting until they press the toggle; their choice is then remembered.
