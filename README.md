# Alisher Rattar | IT Portfolio

Responsive portfolio website of **Alisher Rattar**, Frontend and Hybrid Mobile Developer, built for the Parallel and Distributed Computing portfolio task (additional activity) at the University of Sindh, Jamshoro.

**Live website:** [https://alisher-portfolio-pi.vercel.app/](https://alisher-portfolio-pi.vercel.app/)
**Source code:** [github.com/programmeralisher/alisher-portfolio](https://github.com/programmeralisher/alisher-portfolio)

## Overview

A single-page portfolio with an animated landing screen, followed by sections for hero, about, career objective, education, technical skills, projects, a featured case study, experience, certificates, achievements, services, events, resume and contact. Certificates and event photos open on their own pages.

## Features

- Responsive layout for desktop, tablet and mobile
- Landing page with a code-editor animation and floating technology icons
- Black-and-white photos that turn to colour on hover
- Project cards with screenshots, tech stack, role, live link and source link
- Case study of an offline-first pharmacy credit ledger app
- Certificates page (`/certificates`) and conferences page (`/events`)
- Downloadable CV (PDF) and a mailto contact button
- Accessible markup: alt text, skip link, keyboard focus styles, reduced-motion support

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS v4, Lucide icons, Simple Icons. Deployed on Vercel.

## Project structure

```
public/              CV (PDF) and optimized images
src/data/            All portfolio content in one file (content.ts)
src/sections/        One component per portfolio section, plus the landing screen
src/pages/           Certificates and Events pages
src/components/      Layout (Navbar, Footer, Section) and UI (Button, Tags, Sticker, ProjectCard)
vercel.json          Rewrites so /certificates and /events work on Vercel
```

## Run locally

Requires Node.js 18 or newer.

```bash
git clone https://github.com/programmeralisher/alisher-portfolio.git
cd alisher-portfolio
npm install
npm run dev
```

Build for production with `npm run build` and preview it with `npm run preview`.

## Editing content

Text, projects, skills, certificates, events and links live in `src/data/content.ts`. Put new images in `public/images` and reference them there.

## Deployment

The repository is connected to Vercel through its Git integration. Every push to `main` triggers a new production deployment with these settings:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Credits

Photos, screenshots and certificates are the author's own. Customer names and store branding in the pharmacy app screenshots are blurred. The J-UniVerse frontend was built with AI-assisted coding on Lovable. Font: Bricolage Grotesque (Google Fonts). Icons: Lucide and Simple Icons.
