# Kaustubh Gawade: Portfolio

React + Vite + Framer Motion. All content lives in `src/data.js`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs /dist
```

## Before you publish
1. `src/data.js`: set your real `email`, and add the Samadhan Setu repo URL (`href`).
2. Put your resume at `public/Kaustubh_Resume.pdf`.

## Deploy on Vercel
Push this folder to GitHub, then import the repo on vercel.com. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).

## Structure
```
src/
  data.js            content (profile, stack, journey, projects)
  styles.css         design tokens + layout
  components/
    Hero.jsx         masked headline reveal
    Toolkit.jsx      staggered card grid
    Journey.jsx      scroll-linked timeline (line draws, entries fade/slide in)
    Works.jsx        project cards (live demo + source links), pastel gradient on the focused card
    Footer.jsx       closing call to action
```
