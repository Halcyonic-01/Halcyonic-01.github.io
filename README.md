# Kushagra Singh — The Control Plane

Personal portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and
**Tailwind CSS v4**. The interactive Kubernetes topology uses SVG, CSS and React state. The terminal and browser-only cluster simulator load on demand. Fonts are self-hosted so builds do not require a font service.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Script              | What it does                       |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Dev server                         |
| `npm run build`     | Production build                   |
| `npm start`         | Serve the production build         |
| `npm run lint`      | ESLint (next/core-web-vitals)      |
| `npm run typecheck` | `tsc --noEmit`                     |

## Editing content

Core portfolio content lives in two files:

- `src/lib/site.ts` — name, role, email, social links, nav items
- `src/lib/data.ts` — open-source contributions and PR links, project architecture, achievements, skills, education

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project** and import the repo. Framework preset is detected as
   Next.js; leave the build command, output directory and install command on their defaults.
3. Add one environment variable so canonical URLs, `sitemap.xml` and Open Graph tags point at
   your real domain:

   | Name                   | Value                          | Environments |
   | ---------------------- | ------------------------------ | ------------ |
   | `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` | Production   |

   If it's unset, the app falls back to the Vercel deployment URL, then to
   `http://localhost:3000` — the build still succeeds either way.
4. Deploy.

Everything is statically prerendered, so it runs on Vercel's CDN with no serverless
functions and no external API calls at runtime.

## Notes / things to personalise

- **Avatar** is loaded from `public/avatar.jpg` in the About section.
- **Projects** link to their GitHub repositories and display the architecture defined in `src/lib/data.ts`. Add a project with its architecture to the `projects` array.
- **Pull request status** is a verified snapshot. Update the status and verification date when refreshing contribution information.
- **Résumé** is a print-friendly summary at `/resume`, generated from portfolio content.
- **Playground** is a client-side simulation with no connection to live infrastructure.
- **OG image**: add `src/app/opengraph-image.png` (1200×630) and Next.js will wire it up
  automatically.
