# Kushagra Singh — The Control Plane

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and
**Tailwind CSS v4**. The interactive Kubernetes topology uses SVG, CSS and React state. The terminal and browser-only cluster simulator load on demand. Fonts are self-hosted so builds do not require a font service.

## Local development

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

| Script              | What it does                       |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Dev server                         |
| `npm run build`     | Export production files to `out/`                   |
| `npm start`         | Serve `out/` locally         |
| `npm run lint`      | ESLint (next/core-web-vitals)      |
| `npm run typecheck` | `tsc --noEmit`                     |

## Editing content

Core portfolio content lives in two files:

- `src/lib/site.ts` — name, role, email, social links, nav items
- `src/lib/data.ts` — open-source contributions and PR links, project architecture, achievements, skills, education

## GitHub Pages deployment

The site is published at [halcyonic-01.github.io](https://halcyonic-01.github.io/).

Every push to `main` triggers the [Pages workflow](.github/workflows/nextjs.yml), which installs locked dependencies, runs `next build`, verifies the static files and deploys the `out/` directory. The repository's **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

To preview the same static export locally:

```bash
npm ci
npm run build
npm start
```

Visit http://localhost:3000. Next.js exports directory-index routes and serves the local résumé PDF, avatar, fonts and JavaScript bundles as static assets. GitHub Pages manages HTTP response headers. `NEXT_PUBLIC_SITE_URL` overrides the canonical URL for other hosting environments.

## Notes / things to personalise

- **Avatar** is loaded from `public/avatar.jpg` in the About section.
- **Projects** link to their GitHub repositories and display the architecture defined in `src/lib/data.ts`. Add a project with its architecture to the `projects` array.
- **Pull request status** is a verified snapshot. Update the status and verification date when refreshing contribution information.
- **Résumé** is the original PDF at `public/KUSHAGRA_SINGH_RESUME.pdf`. All résumé links point to it, and the old `/resume/` route forwards to the PDF. Replace this file when updating the résumé.
- **Playground** is a client-side simulation with no connection to live infrastructure.
- **OG image**: add `src/app/opengraph-image.png` (1200×630) and Next.js will wire it up
  automatically.
