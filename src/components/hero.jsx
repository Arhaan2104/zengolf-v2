/* hero.jsx — full-bleed video hero */
import { useState } from 'react';
import { Arrow } from './lib.jsx';

const HERO_VIDEO = "https://zengolf.in/wp-content/uploads/2025/06/HomeVideo.mp4";
const HERO_POSTER = "https://zengolf.in/wp-content/uploads/2025/06/Well-defined-target-greens.jpg";

export function Hero({ onBook }) {
  const [videoFail, setVideoFail] = useState(false);
  return (
    <section className="hero" id="top">
      <div className="hero-media" style={{ backgroundImage: `url(${HERO_POSTER})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        {!videoFail ? (
          <video
            src={HERO_VIDEO} poster={HERO_POSTER}
            autoPlay muted loop playsInline preload="auto"
            onError={() => setVideoFail(true)}
          />
        ) : (
          <div className="hero-fallback"></div>
        )}
      </div>
      <div className="hero-scrim"></div>

      <div className="wrap-wide hero-inner">
        <span className="eyebrow hero-eyebrow reveal in">Driving Range &amp; Academy · Gurugram</span>
        <h1 className="display d-xl reveal in" data-delay="1">
          Where mindfulness<br /><span className="serif-italic" style={{ color: 'var(--gold-soft)' }}>meets</span> the swing.
        </h1>
        <p className="hero-sub reveal in" data-delay="2">
          Eleven acres of natural greens beneath the Aravalli hills — a sanctuary
          for the swing, the senses, and the spirit. Play. Relax. Repeat.
        </p>
        <div className="hero-cta reveal in" data-delay="3">
          <button className="btn btn-gold" onClick={onBook}>Book a Session <Arrow /></button>
          <a className="btn btn-light" href="#range" onClick={(e) => { e.preventDefault(); document.querySelector('#range').scrollIntoView({ behavior: 'smooth' }); }}>Explore the range</a>
        </div>
      </div>

      <div className="hero-meta">
        <div className="hm"><b>11</b><span>Acres of green</span></div>
        <div className="hm"><b>330</b><span>Yard fairway</span></div>
        <div className="hm"><b>6–9</b><span>Open daily</span></div>
      </div>

      <div className="scroll-cue"><span className="ln"></span>Scroll</div>
    </section>
  );
}
