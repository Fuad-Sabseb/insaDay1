# Fuad Sabseb — Portfolio

A React + Tailwind CSS rebuild of the portfolio, built with Vite.

## Stack
- React 19 + React Router (Home / About / Projects / Contact)
- Tailwind CSS (custom dark "terminal" theme — cyan/violet accents, Space Grotesk + Inter + JetBrains Mono)
- Framer Motion (scroll reveals, page transitions, mobile nav)
- react-icons (social + UI icons)

## Getting started
```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Notes / next steps
- No profile photo was provided, so the About page uses an "FS" monogram placeholder
  (`src/pages/About.jsx`) — swap it for a real photo whenever you have one.
- The contact form opens the visitor's email client via a `mailto:` link (no backend).
  Update `CONTACT_EMAIL` in `src/pages/Contact.jsx` to your real address, or wire it up
  to a form service (Formspree, EmailJS, etc.) if you'd rather not rely on mailto.
- Edit `src/data/site.js`, `src/data/skills.js`, and `src/data/projects.js` to update
  content — the pages just render from these files.
- Colors, fonts, and shadows are defined in `tailwind.config.js` under `theme.extend`.
