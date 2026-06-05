# Zen Golf

Editorial luxury marketing site for Zen Golf — eleven acres of natural greens beneath the Aravalli hills in Gurugram.

Built with **Vite + React 18**.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Structure

```
index.html              Vite entry (meta, fonts, #root)
src/
  main.jsx              React root
  App.jsx               Page composition + Tweaks panel wiring
  styles.css            Full design system (palette, type, layout)
  components/
    lib.jsx             Shared hooks + atoms (useReveal, Reveal, Arrow, Eyebrow)
    nav.jsx             Fixed nav + mobile drawer
    hero.jsx            Full-bleed video hero
    story.jsx           Intro · stats · the range (facility grid)
    programs.jsx        Pathways · events · café
    gallery.jsx         Video gallery (lightbox) + testimonials
    contact.jsx         Booking form · contact details · footer
    tweaks-panel.jsx    Live palette/font/motion controls
public/                 Logos + favicon
```

## Notes

- Media (hero video, facility photos, gallery clips) is hot-linked from `zengolf.in`.
- The bottom-right **Tweaks** panel adjusts palette, display font, and scroll-reveal motion live.
- Original single-file prototype preserved in `Zen.zip`.
