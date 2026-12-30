# Portfolio Website

Personal portfolio of Arnav Karwa — AI Engineer & Software Developer showcasing experience, projects, and skills across agentic AI, MCP tooling, computer vision, and full-stack web development.

Live site: https://arnavkarwa07.github.io/Portfolio/

## Tech Stack

- React 19
- Vite 6
- React Router (`HashRouter`)
- CSS custom properties with dark (default) and light themes persisted in `localStorage`

## Pages

- `/` — Home / overview and quick navigation
- `/experience` — Internships, research experience, education, and certifications
- `/projects` — Featured and additional projects
- `/projects/:slug` — Individual project details, architecture, outcomes, and links
- `/skills` — Interactive skills map

## Scripts

- `npm run dev` — Start the local Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run lint` — Run ESLint across the repository
- `npm run preview` — Preview the production build locally
- `npm run deploy` — Build (`predeploy`) and publish `dist/` to GitHub Pages via `gh-pages`
