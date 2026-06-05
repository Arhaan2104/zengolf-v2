/* App.jsx — composition, tweaks, reveal */
import React, { useEffect, useCallback } from 'react';
import { useReveal, useVideoAutoPause } from './components/lib.jsx';
import { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle } from './components/tweaks-panel.jsx';
import { Nav } from './components/nav.jsx';
import { Hero } from './components/hero.jsx';
import { Intro, Stats, Range } from './components/story.jsx';
import { Paths, Events, Cafe } from './components/programs.jsx';
import { Gallery, Testimonials } from './components/gallery.jsx';
import { Booking, Footer } from './components/contact.jsx';

const PALETTES = {
  "Warm paper":  { '--paper': '#f4f1ea', '--paper-deep': '#ece6d9', '--paper-card': '#faf8f3', '--ink': '#16241d', '--ink-soft': '#3a4942' },
  "Ivory":       { '--paper': '#f7f5f0', '--paper-deep': '#edeae1', '--paper-card': '#fdfcf9', '--ink': '#14201a', '--ink-soft': '#3a4942' },
  "Greige":      { '--paper': '#ebe6db', '--paper-deep': '#e1dbce', '--paper-card': '#f4f0e7', '--ink': '#1a261f', '--ink-soft': '#404e46' },
};
const FONTS = {
  "Cormorant": "'Cormorant Garamond', Georgia, serif",
  "Newsreader": "'Newsreader', Georgia, serif",
  "Spectral": "'Spectral', Georgia, serif",
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "Warm paper",
  "displayFont": "Cormorant",
  "motion": true
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useReveal();
  useVideoAutoPause();

  // apply palette
  useEffect(() => {
    const p = PALETTES[t.palette] || PALETTES["Warm paper"];
    Object.entries(p).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
  }, [t.palette]);

  // apply display font
  useEffect(() => {
    document.documentElement.style.setProperty('--font-display', FONTS[t.displayFont] || FONTS.Cormorant);
  }, [t.displayFont]);

  // motion
  useEffect(() => {
    document.body.classList.toggle('no-motion', !t.motion);
  }, [t.motion]);

  const onBook = useCallback(() => {
    const el = document.querySelector('#book');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { document.querySelector('#bn')?.focus({ preventScroll: true }); }, 700);
  }, []);

  return (
    <React.Fragment>
      <Nav onBook={onBook} />
      <main>
        <Hero onBook={onBook} />
        <Intro />
        <Stats />
        <Range />
        <Paths onBook={onBook} />
        <Events onBook={onBook} />
        <Cafe />
        <Gallery />
        <Testimonials />
        <Booking />
      </main>
      <Footer />

      <TweaksPanel>
        <TweakSection label="Palette" />
        <TweakRadio label="Paper" value={t.palette}
          options={Object.keys(PALETTES)}
          onChange={(v) => setTweak('palette', v)} />
        <TweakSection label="Typography" />
        <TweakRadio label="Display" value={t.displayFont}
          options={Object.keys(FONTS)}
          onChange={(v) => setTweak('displayFont', v)} />
        <TweakSection label="Motion" />
        <TweakToggle label="Scroll reveals" value={t.motion}
          onChange={(v) => setTweak('motion', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

export default App;
