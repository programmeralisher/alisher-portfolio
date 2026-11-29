# Alisher Rattar | Portfolio

Responsive IT portfolio built with React, TypeScript, Vite and Tailwind CSS.
Made for the Parallel and Distributed Computing portfolio task at the University of Sindh, Jamshoro.

## Run locally

```bash
npm install
npm run dev
```

Production build: `npm run build`, preview it with `npm run preview`.

## Structure

```
public/            CV (PDF) and optimized images
src/data/          All portfolio content in one file (content.ts)
src/sections/      One component per portfolio section
src/components/    Layout (Navbar, Footer, Section) and UI (Button, Tags)
```

To edit text, projects, links or screenshots, change `src/data/content.ts`. Screenshots for a project go in `public/images` and are listed in its `images` field. Add a `live` link to a project to show its "Live site" button.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel choose **Add New > Project > Import Git Repository** and select it.
3. Keep the detected Vite settings (build command `npm run build`, output directory `dist`) and deploy.

## Credits

Photos and screenshots are the author's own. Customer names and store branding in the pharmacy app screenshots are blurred. Fonts: Bricolage Grotesque (Google Fonts). Icons: Lucide.
