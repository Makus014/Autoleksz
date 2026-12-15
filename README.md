# AutoLeksz

Portfolio site for Marcus Tadili, styled as a retro desktop. Next.js (App Router, TypeScript) with a
static export. Plain CSS, no UI library.

Pages: About (`/`), Work (`/work/`), Side projects (`/side-projects/`), Before that
(`/before-that/`), Tools (`/tools/`), Contact (`/contact/`), Résumé (`/resume/`).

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
| `section` | yes      | `work` (the Work page), `side` (the "Things I'm building on the side" window on Side projects) or `archive` (a block in "Archive – older projects" on Side projects, which is collapsed behind a "Show older projects (N)" button until the visitor opens it, so its videos do not play until then).     |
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
| `hidden`  | no       | `true` keeps the file but leaves the project out of every page (the Side projects page and its Explorer tab, and the Work page). Use it for drafts and placeholders. Remove the line or set `false` to show it again. |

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

## Window behaviour (XP desktop, 600px and wider)

Starting layout (`initialLayout` in `lib/desktop.ts`, a pure function of the desktop area: the viewport
minus the 58px top bar and the 40px taskbar). The server renders the layout for a 1280 x 702 area; on mount
the desktop measures the real area once and `DesktopProvider` applies it (action `layout`), before the
first paint. System Properties is always fully visible inside the area and never overlapped by another
visible window. A window with no room starts minimized (it keeps its taskbar button and can be restored).
With the desktop icons in one column (area at least 635px tall, so viewport height of about 733px or more):

| Viewport width | How I work | Explorer |
| -------------- | ---------- | -------- |
| under 1124px | minimized (no room beside System Properties) | minimized |
| 1124px to 1383px | top-right | minimized |
| 1384px and up | top-right | under How I work, right-aligned, when the viewport is at least 1014px tall; otherwise minimized |
| 1796px and up | top-right | left of How I work, bottom-aligned (when the above does not apply) |

System Properties sits at the left, right of the icon columns. The measured heights the function plans
with (`ABOUT_H`, `HOW_H`) have a little slack, so re-measure and update them when those windows' content changes.

Pointer:

- **Dragging.** A window can be dragged mostly off any edge of the desktop area. At least 120px of its
  title bar stay visible sideways, and the title bar's top stays between the top of the area and the
  taskbar, so it can always be grabbed back. The same rule is re-applied when the viewport resizes
  (a window the visitor has not moved yet is kept fully inside, so the starting layout is unchanged).
- **Snap.** While dragging, when the pointer is within 8px of the left or right edge of the desktop a
  translucent blue preview shows the half it will fill; at the top edge it shows full screen (the top
  edge wins in the corners). Release to snap, move away to cancel. Dragging a snapped or maximized
  window by its title bar restores its previous size, keeping the grab point under the cursor.
  Double-clicking the title bar toggles maximize. Snapping is instant (the preview only fades in when
  the visitor has not asked for reduced motion).
- **Explorer tabs.** Click selects, the x closes (closing the last tab closes the window). Drag a tab
  sideways to reorder. Drag it more than 10px down or up, or out of the tab strip, to detach it into a
  new "AutoLeksz Explorer" window; the window follows the pointer, so it can be snapped or dropped
  onto another Explorer window's tab strip to merge back in as a tab. Dragging an Explorer window by its
  title bar and dropping it on another one's tab strip merges it too. Each Explorer window has its own
  taskbar button, tabs and active tab.
- **Opening a page** (desktop icon or Start menu) selects the existing tab for that page in any
  Explorer window; otherwise it adds a tab to the most recently focused Explorer window, or opens a new
  window if there is none.

Keyboard:

| Keys | Action |
| ---- | ------ |
| Tab to the title bar buttons | "Snap left" and "Snap right" buttons appear (they are invisible until focused), in front of Minimize / Maximize / Close. Pressing the same snap button again restores the window. |
| Maximize / Restore button | Toggles full screen (also by Enter or Space on the focused button). |
| Arrow keys, Home, End on a tab | Move between tabs (unchanged). |
| Shift+Enter on a focused tab | "Move to new window": detaches the tab into its own Explorer window and focuses it there. Needs at least two tabs. |

State (position, `snapped` = `left` / `right` / `max` / `null`, `restoreRect`, tabs per Explorer window) is in
`components/DesktopProvider.tsx`. The position rule and snap zones are in `lib/desktop.ts`, and the drag
controller (pointer following, snap preview, merge) is in `components/HomeDesktop.tsx`.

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
