# Marcus Tadili, portfolio

Personal portfolio site, styled as a retro desktop. Next.js (App Router, TypeScript) with a static
export. Plain CSS, no UI library.

## Run it

Requires Node 22 and npm.

```bash
npm install
npm run dev        # dev server at http://localhost:3000
npm run build      # static export into out/
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

`npm run build` writes the finished site to `out/`. It can be served by any static host.

## Add a project

Each project is one MDX file in `content/projects/`. Add a file and it appears on the homepage at
the next build, no code changes needed.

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

| Field     | Required | Meaning                                                                 |
| --------- | -------- | ----------------------------------------------------------------------- |
| `title`   | yes      | Project name, shown as the heading.                                     |
| `section` | yes      | `work` (the Work window) or `side` (the "Things I'm building" window). |
| `order`   | yes      | Number. Projects sort ascending within their section.                   |
| `meta`    | no       | The grey line under the heading.                                        |
| `stack`   | no       | List of technologies, shown as a monospace line under the text.        |

The Markdown body is the description. Two components are available inside project files:
`<FlowDiagram />` (the Onboardly flow diagram) and `<Todo>text</Todo>` (a visible placeholder line).

The "Before that", "Tools" and "Contact" windows are plain content in `app/page.tsx`.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose Add New, Project, and import the repository. Vercel detects Next.js; keep the
   defaults (build command `npm run build`). The `output: 'export'` setting in `next.config.mjs`
   makes it a fully static site.
3. Deploy. Every push to the production branch redeploys.

Social preview URLs use `VERCEL_PROJECT_PRODUCTION_URL` when it is set. Once there is a real domain,
set `metadataBase` in `app/layout.tsx` to it (marked with a TODO).
