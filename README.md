# Mudassar Javed Qureshi — Portfolio

React + Vite portfolio, with the original light/dark theme, Framer Motion animations and GSAP scroll sequences.

## Run locally

Use Node.js 22.12+ (Node.js 24 recommended).

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Netlify build command: `npm run build`  
Publish directory: `dist`

## Updating content

- Hero, skills and public CV download: `src/components/Hero.jsx`, `public/Mudassar_Javed_Qureshi_CV.pdf`
- Selected projects: `src/components/DevelopmentWork.jsx`
- Software engineering experience: `src/components/ExperienceSection.jsx`
- Additional experience / brand cards: `src/components/SocialMediaWork.jsx`
- Services: `src/components/WhatIHelpShape.jsx`
- Shared section sizing and responsive layout: `src/index.css`, `src/layout.css`
- Metadata: `index.html`

The included CV is the public-facing version; the street address has been shortened to city/district.
The CareAxis preview is from its supplied project portfolio; the walkthrough is a fictional-patient demo. The DocTestKit v0.3.0 graphic is an illustration, not an application screenshot.
