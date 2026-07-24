# Sandeep Muthyala — Portfolio

Personal portfolio

## Folder structure

```
src/
  components/      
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
  data/             Static JSON content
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
    Home.jsx        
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
