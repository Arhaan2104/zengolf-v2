/* nav.jsx — fixed nav + mobile drawer */
import React, { useState, useEffect } from 'react';
import { Arrow } from './lib.jsx';

const LOGO_LIGHT = "/zen-logo-light.png"; // color badge + green wordmark (light bg)
const LOGO_DARK  = "/zen-logo-dark.png";  // color badge + white wordmark (dark bg)

const NAV_LINKS = [
  { label: "The Range",  href: "#range" },
  { label: "Programs",   href: "#paths" },
  { label: "Events",     href: "#events" },
  { label: "Café",       href: "#cafe" },
  { label: "Gallery",    href: "#gallery" },
];

export function Nav({ onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
  }, [drawer]);

  const go = (e, href) => {
    e.preventDefault();
    setDrawer(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const Brand = () => (
    <a className="nav-logo" href="#top" onClick={(e) => go(e, '#top')} aria-label="Zen Golf home">
      <img className="logo-dark" src={LOGO_DARK} alt="Zen Golf" />
      <img className="logo-light" src={LOGO_LIGHT} alt="Zen Golf" />
    </a>
  );

  return (
    <React.Fragment>
      <header className={`nav ${scrolled ? 'scrolled' : 'at-top'}`}>
        <div className="wrap-wide nav-inner">
          <Brand />
          <nav className="nav-links">
            {NAV_LINKS.map(l => (
              <a key={l.href} className="nav-link" href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>
            ))}
          </nav>
          <div className="nav-right">
            <a className="nav-phone" href="tel:+919614971497">+91 96149 71497</a>
            <button className="btn-nav" onClick={onBook}>Book a Session</button>
            <button className="nav-burger" aria-label="Menu" onClick={() => setDrawer(true)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`drawer ${drawer ? 'open' : ''}`}>
        <div className="drawer-top">
          <img src={LOGO_LIGHT} alt="Zen Golf" style={{ height: 36, width: 'auto' }} />
          <button className="nav-burger" style={{ color: 'var(--ink)' }} aria-label="Close" onClick={() => setDrawer(false)}>
            <span style={{ transform: 'rotate(45deg) translate(4px,4px)' }}></span>
            <span style={{ opacity: 0 }}></span>
            <span style={{ transform: 'rotate(-45deg) translate(4px,-4px)' }}></span>
          </button>
        </div>
        <nav className="drawer-links">
          {NAV_LINKS.map((l, i) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
              {l.label}<span>0{i + 1}</span>
            </a>
          ))}
        </nav>
        <div style={{ marginTop: 'auto', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn btn-solid" onClick={() => { setDrawer(false); onBook(); }}>Book a Session <Arrow /></button>
          <a className="btn btn-ghost" href="tel:+919614971497">Call us</a>
        </div>
      </div>
    </React.Fragment>
  );
}
