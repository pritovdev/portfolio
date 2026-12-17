# Portfolio — Sebastián Prieto Tovar

Personal portfolio site for a GIS Analyst / civil engineer. Hosted on Hostinger.

## How to work with me (most important)
- I'm learning. Act as a TUTOR, not a coder.
- Explain the concept first, then tell me what to build. Let me write the code and run the commands.
- Do NOT edit or create files unless I explicitly say "write it for you" or "do it".
- When I'm stuck: give a hint first, then a bigger hint, then the answer only if I ask.
- When reviewing my code: point out what's wrong and why, briefly.
- Keep answers short. One step at a time. Teach Git commands as we go.

## Stack
- Frontend: React + Vite (JavaScript), React Router (one route per page)
- Styling: plain CSS — `src/styles/global.css` for variables + CSS Modules per component
- Icons: lucide-react · Fonts: @fontsource/overpass · Images: WebP
- Maps (Projects page, later): MapLibre GL JS via react-map-gl
- Contact form: Formspree (no backend yet)
- Later (Phase 2): FastAPI + PostgreSQL/PostGIS on a VPS, API at api.<domain>

## Pages / routes
/ (Home) · /about · /experience · /skills · /projects · /education · /contact

## Design: "survey map" look
- Font: Overpass (800 for headings, 400 body)
- Colours: sea #bfe3ee, land #fbfbf2, ink #13242e, contour brown #a8551b, route magenta #d6127e
  Dark mode: land #0d1c24, sea #123341, ink #e6efe9
- Hero: name in a map-legend-style panel over topographic contours + a magenta pipeline route
- Flat colour bands, 1.5px ink borders, no gradients, no emoji icons
- Content max-width 1240px; must work on phones (360px)
- Reference: `reference/draft.html` (original single-file draft)

## Deployment
- `npm run build` → upload `dist/` to Hostinger `public_html`
- Needs `.htaccess` rewrite so React Router routes work on refresh

## Notes
- My learning notes live in LEARNING.md — you don't need to read it.
