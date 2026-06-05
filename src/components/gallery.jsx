/* gallery.jsx — video gallery (lightbox) + testimonials */
import { useState, useEffect } from 'react';
import { Reveal, Eyebrow } from './lib.jsx';

const GVID = (n) => `https://zengolf.in/wp-content/uploads/2025/06/${n}`;
const GALLERY = ["Zengolf_video1.mp4", "Zengolf_video4.mp4", "Zengolf_video2.mp4", "Zengolf_video3.mp4"];

const TESTI = [
  { q: "Unique for its golf-course-like feel. You can practise almost any shot you can visualise — good for beginners and accomplished golfers alike.", n: "Pradeep Kant", r: "Low-handicap golfer" },
  { q: "A solace in the middle of the hustle and bustle of Gurgaon. You can swig and swing while taking in the majestic Aravalli hills.", n: "Kareena Oberoi", r: "New to golf" },
  { q: "One of the best driving ranges in Gurgaon. Great mats and balls, and indoor simulators if you want all the data.", n: "Kumar Savar Malhotra", r: "Regular member" },
  { q: "A brilliant green place in Gurgaon. Beautiful ambience, clean and green — and the food is delicious. Best in the morning.", n: "Karan Rao", r: "Weekend regular" },
];

export function Gallery() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = open !== null ? 'hidden' : '';
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section className="gallery sec-pad" id="gallery">
      <div className="wrap-wide">
        <div className="two-col" style={{ alignItems: 'flex-end' }}>
          <div>
            <Reveal><Eyebrow>From the Range</Eyebrow></Reveal>
            <Reveal delay="1"><h2 className="display d-md">A few moments at Zen.</h2></Reveal>
          </div>
          <Reveal delay="2"><p className="lede">Mornings on the green, the sound of a clean strike, the calm after.
            Press play.</p></Reveal>
        </div>

        <div className="gal-grid">
          {GALLERY.map((v, i) => (
            <Reveal key={v} className="gal" delay={String(i)} onClick={() => setOpen(v)}>
              <video src={GVID(v)} autoPlay muted loop playsInline preload="metadata"></video>
              <span className="play"><i>▶</i>Watch</span>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          onClick={() => setOpen(null)}
          style={{ position: 'fixed', inset: 0, zIndex: 400, background: 'rgba(8,15,11,0.92)', display: 'grid', placeItems: 'center', padding: '5vw', backdropFilter: 'blur(6px)' }}
        >
          <video
            src={GVID(open)} controls autoPlay loop playsInline
            onClick={(e) => e.stopPropagation()}
            style={{ maxHeight: '88vh', maxWidth: '92vw', borderRadius: 16, boxShadow: '0 40px 100px -20px rgba(0,0,0,0.7)' }}
          ></video>
          <button
            onClick={() => setOpen(null)}
            aria-label="Close"
            style={{ position: 'absolute', top: 24, right: 28, width: 46, height: 46, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 20 }}
          >✕</button>
        </div>
      )}
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="testi sec-pad">
      <div className="wrap-wide">
        <div className="sec-head" style={{ textAlign: 'center', margin: '0 auto' }}>
          <Reveal><Eyebrow className="center">Kind Words</Eyebrow></Reveal>
          <Reveal delay="1"><h2 className="display d-md">Loved by Gurugram’s golfers.</h2></Reveal>
        </div>
        <div className="testi-grid">
          {TESTI.map((t, i) => (
            <Reveal key={t.n} className="quote" delay={String(i % 2)}>
              <span className="mark">“</span>
              <p>{t.q}</p>
              <div className="who">
                <span className="av">{t.n.charAt(0)}</span>
                <div>
                  <b>{t.n}</b>
                  <span>{t.r}</span>
                  <div className="stars">★★★★★</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
