# AutoLeksz

Portfolio site for Marcus Tadili, styled as a retro desktop. Next.js (App Router, TypeScript) with a
static export. Plain CSS, no UI library.

Pages: About (`/`), Work (`/work/`), Side projects (`/side-projects/`), Before that
(`/before-that/`), Tools (`/tools/`), Contact (`/contact/`).

## Run it

Requires Node 22 and npm.

```bash
npm install
npm run dev        # dev server at http://localhost:3000
npm run build      # static export into out/
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

`npm run build` writes the finished site to `out/` (one `index.html` per route, for example
`out/work/index.html`). Any static host or static file server can serve that folder. A
`postbuild` step (`scripts/flatten-segments.mjs`) copies the nested `__next.<route>/__PAGE__.txt`
prefetch files to the dotted names the client router requests (`__next.<route>.__PAGE__.txt`), so
those prefetches do not 404 on a plain static server. The build
downloads the Pixelify Sans font from Google Fonts, so it needs network access.

## Add a project

Each project is one MDX file in `content/projects/`. Add a file and it appears on its page at the
next build, no code changes needed. Projects are filtered by `section` and sorted by `order`.

```mdx
---
title: My project
meta: Role · Company · Mar 2026 – present · Remote
order: 4
section: work
stack:
  - TypeScript
  - Postgres
---

Description paragraphs go here, written as normal Markdown.
```

Frontmatter fields:

| Field     | Required | Meaning                                                                                                                                                                  |
| --------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`   | yes      | Project name, shown as the heading.                                                                                                                                      |
| `section` | yes      | `work` (the Work page), `side` (the "Things I'm building on the side" window on Side projects) or `archive` (a block in "Archive – older projects" on Side projects).     |
| `order`   | yes      | Number. Projects sort ascending within their section.                                                                                                                    |
| `meta`    | no       | The grey line under the heading. Leave it out to show no line.                                                                                                                                        |
| `stack`   | no       | List of technologies, shown as a monospace line under the text.                                                                                                          |
| `link`    | no       | A link shown under the text, with `label` and `href` keys (used by archive cards such as "Read more").                                                                   |
| `url`     | no       | Live site. Live site. It wraps the screenshot and is the target of the ad banner (see `adTagline`).                                                                           |
| `urlLabel` | no      | Domain shown in the ad banner and the screenshot's title bar. Defaults to the `url` without `https://` and the trailing slash.                                                 |
| `adTagline` | no | Tagline of the animated 468x60 banner ad under the screenshot. The banner shows only when both `url` and `adTagline` are set. |
| `adColor`, `adColorDark` | no | Banner colours as CSS colours: the main band (left 72%) and the darker end band. Default to purple `#6d28d9` / `#4c1d95`. |
| `image`   | no       | Screenshot shown in a small retro window under the heading and `meta` line, as a path under `public/` (for example `/projects/name.png`). Needs `imageAlt`, `imageWidth` and `imageHeight`. |
| `imageAlt` | with `image` | Alt text for the screenshot.                                                                                                                                      |
| `imageWidth`, `imageHeight` | with `image` | The image's pixel size, so the page does not shift while it loads. The image still scales down to fit its container.                                  |
| `images`  | no       | Side and archive media: a list of `{src, alt, width, height}` (paths under `public/`, for example `/projects/name.png`). One image is one frame with its file name in the title bar. Several make a gallery: the first is the main frame, and the others are thumbnails that swap into it when clicked. Shown after the `stack` line, before `link`. |
| `logo`    | no       | `true` with exactly one entry in `images`: shows it as a logo tile (white frame, logo centred and contained) instead of a screenshot frame. Used by Homela and Chreq. |
| `video`   | no       | Demo video in a "Media Player" window titled `<slug>.mp4`, with `src`, `poster`, `width`, `height` and `label` (a description for assistive tech). Paths are under `public/` (videos live in `public/videos/`). It is muted and loops, and starts by itself unless the visitor prefers reduced motion. Use it instead of `images`. |

The Markdown body is the description, and links inside it work as normal Markdown links. Two
components are available inside project files: `<FlowDiagram />` (the Onboardly flow diagram) and
`<Todo>text</Todo>` (a visible placeholder line).

The text of the other pages (About, Before that, Tools, Contact) lives in `components/HomeDesktop.tsx`
(About) and `components/<Page>Content.tsx`. Each `<Page>Content` component is used by its route
(`app/<page>/page.tsx`) and, with `embedded`, by the matching tab of the home desktop's Explorer window.

## Site details

- Page titles use the template `%s · AutoLeksz`; the home page title is `AutoLeksz`. Metadata lives in
  `app/layout.tsx` and each `app/<page>/page.tsx`.
- `metadataBase` in `app/layout.tsx` is a placeholder until there is a domain (see the TODO there).
- The phone menu, taskbar and active-page state come from `lib/nav.ts`.
- From 600px up the home page is an XP desktop (`components/HomeDesktop.tsx`): draggable windows
  whose state (`components/DesktopProvider.tsx`) is shared with the XP taskbar and Start menu
  (`components/XpTaskbar.tsx`) that appear on every route. Page ids, addresses and routes of the
  Explorer tabs are in `lib/desktop.ts`.
- The roaming dog is decoration drawn with CSS only (`components/Pet.tsx`). It stops moving when the
  visitor prefers reduced motion.

## Deploy to Vercel

1. Push the repository and import it in Vercel as a new project.
2. Framework preset: Next.js. Build command `npm run build`. Because `next.config.mjs` sets
   `output: 'export'`, Vercel serves the static export, and no environment variables are needed.
3. Once a domain exists, set it in `metadataBase` in `app/layout.tsx`.

## Deploy to GitHub Pages

Every push to `main` builds the static export and publishes it automatically
(`.github/workflows/pages.yml`) at https://makus014.github.io/Autoleksz/. The workflow sets
`PAGES_BASE_PATH=/Autoleksz`, which `next.config.mjs` turns into `basePath` and `assetPrefix`.
Public assets go through `withBase()` in `lib/asset.ts`. Without that variable (local dev, Vercel)
the site is served at `/` as before.
