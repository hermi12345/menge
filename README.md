# Mengistu Girma Zewudie — CEO Portfolio Website

**Senior Business Executive | Manufacturing and Industrial Operations**

Professional CV & portfolio website built with **React + Vite**. All components are **`.jsx`**.

- **Title used:** Senior Business Executive | Manufacturing and Industrial Operations
- **Area of specialisation:** Operations leadership and performance improvement in manufacturing and FMCG
- **Excluded by request:** date of birth, marital status, children
- **Images:** professional photographs used across the hero, about and portfolio sections.

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173

## Deploy on Netlify

This repo is Netlify-ready (`netlify.toml` included):

1. Push this folder to GitHub
2. Netlify → **Add new site → Import an existing project** → select the repo
3. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy — done. (Or drag-and-drop the `dist/` folder after `npm run build`.)

## Check the production build locally

```bash
npm run build
npm run preview
```

## Project structure

```
index.html                  SEO meta + Google Fonts (Fraunces + Inter)
vite.config.js              Vite + React, base './' for Netlify/previews
netlify.toml                Build, SPA redirect, image/PDF cache headers
public/
  images/                   Portfolio photographs
  docs/                     Mengistu-Girma-Zewudie-CV.pdf (download button)
src/
  main.jsx
  App.jsx
  styles.css                Full responsive design system (no CSS framework needed)
  data/profile.jsx          All CV content in one place — edit here
  components/
    Navbar.jsx              Sticky nav + mobile menu + Download CV
    Hero.jsx                Portrait, title, specialisation, animated counters
    Sectors.jsx             Gold sector strip
    About.jsx               Profile, photo collage, at-a-glance cards
    Experience.jsx          Filterable career timeline (10 roles, 2008–present)
    Expertise.jsx           8 core competencies with SVG icons
    Achievements.jsx        Selected achievements + key strengths (dark section)
    Portfolio.jsx           Filterable photo gallery + lightbox (keyboard ↑↓←→)
    Credentials.jsx         MBA + BSc, animated language bars
    Contact.jsx             Phone / WhatsApp / email cards + mailto form
    Footer.jsx
    Reveal.jsx              Scroll-reveal wrapper (IntersectionObserver)
```

## Editing content

Everything (name, roles, experience, photos, competencies) lives in `src/data/profile.jsx`.
Swap a photo by replacing the file in `public/images/` with the same name.
Replace `public/docs/Mengistu-Girma-Zewudie-CV.pdf` to update the downloadable CV.
