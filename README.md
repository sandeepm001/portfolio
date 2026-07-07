# Sandeep Muthyala — Portfolio

Personal portfolio built with React, Tailwind CSS, and Framer Motion.

## Stack

- **React 19** + **Vite** — app shell and build tooling
- **Tailwind CSS v4** — styling (theme tokens defined in `src/index.css`)
- **Framer Motion** — scroll reveals, hover interactions, timeline animation

## Folder structure

```
src/
  components/       One folder per component (component + index.js barrel export)
    Navbar/
    Hero/
    About/
    Stats/
    Timeline/
    ExperienceCard/
    Skills/
    SkillBadge/
    Projects/
    ProjectCard/
    Achievements/
    Contact/
    Footer/
    SectionTitle/
  assets/
    images/
    logos/
    svg/
  data/             Static JSON content — edit these to update the site
    profile.json
    experience.json
    projects.json
    skills.json
    achievements.json
    socials.json
  services/
    api.js          Single access point for reading data (swap for a real API/CMS later)
  hooks/
    useScrolled.js
    useScrollSpy.js
  pages/
    Home.jsx        Composes all sections
  App.jsx
  main.jsx
```

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build       # production build -> dist/
npm run preview     # preview the production build locally
```

## Editing content

All real content lives in `src/data/*.json` — no need to touch component code to:
- add/update work experience (`experience.json`)
- add/remove projects (`projects.json`)
- update skills (`skills.json`)
- update achievements (`achievements.json`)
- change bio, stats, or contact info (`profile.json`, `socials.json`)

## Adding your resume

Drop your resume PDF into `public/resume.pdf` — the "Download CV" / "Download Resume"
buttons already point at `/resume.pdf` via `profile.json`.

## Adding a real photo

Replace the placeholder avatar circle in `src/components/Hero/Hero.jsx`
(look for the comment `Swap this div for a real photo`) with an `<img>` tag,
and drop the image into `src/assets/images/`.

## Deploying

This is a static Vite build, so it deploys anywhere for free:

- **Vercel** — import the GitHub repo, framework preset "Vite", zero config needed
- **Netlify** — same idea, build command `npm run build`, publish directory `dist`
- **GitHub Pages** — run `npm run build`, push the `dist/` folder to a `gh-pages` branch
