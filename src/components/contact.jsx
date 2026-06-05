/* contact.jsx — booking form, contact details, footer */
import { useState } from 'react';
import { Reveal, Eyebrow, Arrow } from './lib.jsx';

const MAP = "https://maps.app.goo.gl/oJEUkBnPpSawn7Ct8";

function BookingForm() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: '', phone: '', email: '', interest: 'Coaching & lessons', msg: '' });
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  if (sent) {
    return (
      <div className="form-card" id="bookform">
        <div className="sent">
          <div className="chk">✓</div>
          <h3 className="display">Thank you.</h3>
          <p className="fc-sub">Your request is in. The Zen Golf team will reach out shortly to
            confirm your session. See you on the greens.</p>
          <button className="btn btn-solid" style={{ marginTop: 22 }} onClick={() => { setSent(false); setF({ name: '', phone: '', email: '', interest: 'Coaching & lessons', msg: '' }); }}>
            Send another <Arrow />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" id="bookform" onSubmit={submit}>
      <h3 className="display">Book your session</h3>
      <p className="fc-sub">Tell us a little, and we’ll take it from there.</p>
      <div className="field">
        <label htmlFor="bn">Full name</label>
        <input id="bn" type="text" required value={f.name} onChange={up('name')} placeholder="Your name" />
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="bp">Phone</label>
          <input id="bp" type="tel" required value={f.phone} onChange={up('phone')} placeholder="+91 …" />
        </div>
        <div className="field">
          <label htmlFor="be">Email</label>
          <input id="be" type="email" value={f.email} onChange={up('email')} placeholder="you@email.com" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="bi">I’m interested in</label>
        <select id="bi" value={f.interest} onChange={up('interest')}>
          <option>Coaching &amp; lessons</option>
          <option>3-Month Beginner Program</option>
          <option>Pay &amp; Play / Membership</option>
          <option>Corporate offsite</option>
          <option>Private event</option>
          <option>Café reservation</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="bm">Message</label>
        <textarea id="bm" value={f.msg} onChange={up('msg')} placeholder="Preferred day & time, group size…"></textarea>
      </div>
      <button className="btn btn-gold" type="submit">Request booking <Arrow /></button>
      <p className="form-note">Or call us directly at <a href="tel:+919614971497" style={{ color: 'var(--forest)', fontWeight: 600 }}>+91 96149 71497</a></p>
    </form>
  );
}

export function Booking() {
  return (
    <section className="book sec-pad" id="book">
      <div className="wrap-wide">
        <div className="book-grid">
          <div>
            <Reveal><Eyebrow>Visit · Book · Play</Eyebrow></Reveal>
            <Reveal delay="1">
              <h2 className="display d-lg">Find your<br />zone at Zen.</h2>
            </Reveal>
            <Reveal delay="2">
              <p className="book-lede">Open every day, 6 AM to 9 PM. Whether it’s your first
                swing or your thousandth, there’s a bay waiting for you.</p>
            </Reveal>
            <Reveal delay="2">
              <div className="contact-list">
                <div className="cl">
                  <span className="lab">Call</span>
                  <span className="val"><a href="tel:+919614971497">+91 96149 71497</a></span>
                </div>
                <div className="cl">
                  <span className="lab">Email</span>
                  <span className="val"><a href="mailto:swing@zengolf.in">swing@zengolf.in</a></span>
                </div>
                <div className="cl">
                  <span className="lab">Visit</span>
                  <span className="val">
                    SEZ Rd, near Ascendas IT Park, Alahawas,<br />
                    Sector 59, Gurugram, Haryana 122102<br />
                    <a href={MAP} target="_blank" rel="noopener" style={{ color: 'var(--gold-soft)', fontWeight: 600, borderBottom: '1px solid' }}>Get directions →</a>
                  </span>
                </div>
                <div className="cl">
                  <span className="lab">Hours</span>
                  <span className="val">Mon – Sun · 6:00 AM – 9:00 PM</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay="3">
              <div className="socials">
                <a href="https://www.instagram.com/zengolf.in/" target="_blank" rel="noopener" aria-label="Instagram">IG</a>
                <a href="https://www.facebook.com/zengolf.in" target="_blank" rel="noopener" aria-label="Facebook">FB</a>
                <a href="https://api.whatsapp.com/send?phone=919614971497" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay="1"><BookingForm /></Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const links = [
    { h: "Explore", items: [["The Range", "#range"], ["Programs", "#paths"], ["Events", "#events"], ["Café", "#cafe"], ["Gallery", "#gallery"]] },
    { h: "Programs", items: [["For Beginners", "#paths"], ["For Regulars", "#paths"], ["For Corporates", "#paths"], ["Coaching", "#paths"]] },
    { h: "Visit", items: [["Book a Session", "#book"], ["Get Directions", MAP], ["Call Us", "tel:+919614971497"], ["swing@zengolf.in", "mailto:swing@zengolf.in"]] },
  ];
  const scrollTo = (e, h) => {
    if (h.startsWith('#')) { e.preventDefault(); document.querySelector(h)?.scrollIntoView({ behavior: 'smooth' }); }
  };
  return (
    <footer className="foot">
      <div className="wrap-wide">
        <div className="foot-top">
          <div className="foot-brand">
            <img src="/zen-logo-dark.png" alt="Zen Golf" />
            <p>Where mindfulness meets golf. Eleven acres of natural greens beneath the
              Aravalli hills — Gurugram’s sanctuary for the swing.</p>
          </div>
          {links.map(col => (
            <div key={col.h}>
              <h4>{col.h}</h4>
              <ul>
                {col.items.map(([t, h]) => (
                  <li key={t}><a href={h} onClick={(e) => scrollTo(e, h)} target={h.startsWith('http') ? '_blank' : undefined} rel="noopener">{t}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot-bot">
          <span>© 2026 Zenpolis Pvt Ltd. All rights reserved.</span>
          <div className="links">
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a>
            <a href="#book" onClick={(e) => scrollTo(e, '#book')}>Book a Session</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
