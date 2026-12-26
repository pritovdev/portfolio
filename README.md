# Sebastián Prieto | Portfolio

I'm a GIS Analyst, Database Developer and Civil Engineer based in Bogotá, Colombia. This is the code of my personal site, where I share my experience, skills and projects.

**Live site:** [gisprieto.dev](https://gisprieto.dev)

![Home page: a survey map with contour lines and a pipeline route](docs/home.webp)

## Features

- Survey map design, with contour lines and a pipeline route drawn in SVG
- Light and dark mode, following the visitor's device
- Works on phones, with a sidebar menu on small screens
- Contact form that sends messages without leaving the site
- Reusable components for the timeline, buttons and project cards

## Built with

- **React**: components and pages
- **React Router**: one route per page
- **Vite**: development server and production build
- **CSS Modules**: styles for each component, with shared CSS variables for the colors
- **Formspree**: delivers the contact form messages
- **Lucide** and **Overpass**: icons and font

## Run it locally

You need [Node.js](https://nodejs.org) 22.12 or later.

```bash
git clone https://github.com/pritovdev/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open http://localhost:5173.

## Deployment

The site is hosted on Hostinger, which builds and publishes the `main` branch from GitHub.

## What's next

- An interactive map of earthquakes in Colombia, using public USGS data
- A pipeline route analysis with public elevation data
- A Bogotá services finder with PostGIS and FastAPI

## Contact

- [Contact form](https://gisprieto.dev/contact)
- [LinkedIn](https://www.linkedin.com/in/sebasti%C3%A1n-prieto-tovar-1b9596206/)
