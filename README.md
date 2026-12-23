# Dura for Steel in Style: pitch website

React, Tailwind CSS and GSAP ScrollTrigger, built with Vite.

    npm install
    npm run dev      # local preview
    npm run build    # static site in dist/, host it anywhere

## Editing
- All copy, service lists and phases: `src/content.js`
- Contact form, booking link: `settings` at the top of `src/content.js` (set these before sharing)
- Colours and fonts: `@theme` at the top of `src/styles.css`
- Dura logo: `src/components/dura-logo.js` (vector traced from the supplied artwork)
- Films: `films` in `src/content.js`, stills in `public/img/film`, web copies of the videos in `public/film` (THINK Gas plays from YouTube, Vee Aura opens on Instagram)
- Our work: names and order in `work` in `src/content.js`, images in `public/img/work`, page sizes in `src/work-sizes.json`
- Proposed logo and mockups: `src/components/Mockups.jsx`
- Images: `public/img` (`name.webp` is colour-neutralised, the two `-raw.webp` files are the originals used in the before-and-after sliders)

Durations typed into the journey chapter are saved only in that browser.
