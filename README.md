# SAMEEY — Samuel Adeyemi Portfolio

Personal developer portfolio for Samuel Adeyemi, built with React, Vite, Tailwind CSS, Framer Motion, React Three Fiber and Simple Icons.

## Local development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run lint` — run Oxlint checks
- `npm run build` — create a production build in `dist`
- `npm run preview` — preview the production build locally

## Deployment

Build with `npm run build` and deploy the `dist` directory. For Vercel, use the Vite preset (build command `npm run build`, output directory `dist`). No environment variables are required.

Before going live, replace the root-relative `/og-preview.svg` image URLs in `index.html` (`og:image` and `twitter:image`) with absolute URLs on your final domain for full social sharing support.
