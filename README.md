# Kushagra Singh — Portfolio

Personal portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript** and
**Tailwind CSS v4**. Zero runtime UI dependencies — animations are plain CSS plus one
`IntersectionObserver` hook, so the bundle stays small and the build stays boring.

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

All copy lives in two files — no need to touch components:

- `src/lib/site.ts` — name, role, email, social links, nav items
- `src/lib/data.ts` — open-source contributions, projects, achievements, skills, education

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

- **Avatar** is a monogram (`KS`) rather than a photo. To use a real photo, drop it in
  `public/` and swap the `Avatar` component in `src/components/Hero.tsx` for `next/image`.
- **Project cards** link straight to their GitHub repos via the `repo` field in
  `src/lib/data.ts`. Add a project by appending to the `projects` array.
- **OG image**: add `src/app/opengraph-image.png` (1200×630) and Next.js will wire it up
  automatically.
