/* programs.jsx — pathways · events · café */
import { Reveal, Eyebrow, Arrow } from './lib.jsx';

const VID = (n) => `https://zengolf.in/wp-content/uploads/2025/06/${n}`;

const PATHS = [
  {
    no: "Pathway 01", feat: true, title: "For Beginners",
    desc: "A complete initiation into golf — built from scratch over three unhurried months.",
    items: [
      "3 months of unlimited practice",
      "18 one-to-one lessons with certified coaches",
      "Golf equipment provided",
      "Complete hand-holding & mentorship",
      "Course layout, scoring, rules & etiquette",
    ],
    foot: "3-Month Program", cta: "Enrol now",
  },
  {
    no: "Pathway 02", title: "For Regulars",
    desc: "Flexible, accessible golf tailored to every player — at your own pace.",
    items: [
      "Pay & Play, no commitment",
      "Structured memberships for regular practice",
      "Expert coaching to refine your game",
      "Flexible payment plans",
      "Open 6 AM – 9 PM, all 7 days",
    ],
    foot: "Membership & Pay-and-Play", cta: "View plans",
  },
  {
    no: "Pathway 03", title: "For Corporates",
    desc: "Step out of the boardroom and onto the greens — offsites that actually breathe.",
    items: [
      "Team offsites & away-days",
      "Client engagement on the fairway",
      "Corporate workshops & wellness",
      "Calm, inspiring outdoor setting",
      "Catering & event support",
    ],
    foot: "Bespoke packages", cta: "Enquire",
  },
];

export function Paths({ onBook }) {
  return (
    <section className="paths sec-pad" id="paths">
      <div className="wrap-wide">
        <div className="sec-head">
          <Reveal><Eyebrow>Your Pathways</Eyebrow></Reveal>
          <Reveal delay="1">
            <h2 className="display d-md">However you arrive, there is a way in.</h2>
          </Reveal>
        </div>
        <div className="path-grid">
          {PATHS.map((p, i) => (
            <Reveal key={p.title} className={`path ${p.feat ? 'feat' : ''}`} delay={String(i)}>
              <span className="p-no">{p.no}</span>
              <h3>{p.title}</h3>
              <p className="p-desc">{p.desc}</p>
              <ul>{p.items.map(it => <li key={it}>{it}</li>)}</ul>
              <div className="p-foot">
                <div className="p-price" style={{ marginBottom: 18 }}>
                  <small>{p.foot}</small>
                </div>
                <button
                  className={`btn ${p.feat ? 'btn-gold' : 'btn-ghost'}`}
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={onBook}
                >
                  {p.cta} <Arrow />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Events({ onBook }) {
  return (
    <section className="feature dark" id="events">
      <Reveal className="feature-media">
        <video src={VID("Zengolf_video2.mp4")} autoPlay muted loop playsInline preload="metadata"></video>
      </Reveal>
      <Reveal className="feature-body" delay="1">
        <Eyebrow>Events &amp; Celebrations</Eyebrow>
        <h2 className="display d-md">Celebrate, connect &amp; tee off in style.</h2>
        <p className="lede">
          From private milestones to team golf days and vibrant community gatherings,
          enjoy stunning décor, gourmet cuisine and a serene setting — indoor or out.
          Every event, a hole-in-one experience.
        </p>
        <div className="feature-tags">
          <span className="pill"><b>Private</b> events</span>
          <span className="pill"><b>Golf</b> days</span>
          <span className="pill"><b>Community</b> gatherings</span>
        </div>
        <div style={{ marginTop: 34 }}>
          <button className="btn btn-gold" onClick={onBook}>Plan an event <Arrow /></button>
        </div>
      </Reveal>
    </section>
  );
}

export function Cafe() {
  return (
    <section className="feature rev" id="cafe">
      <Reveal className="feature-media">
        <video src={VID("Zengolf_video3.mp4")} autoPlay muted loop playsInline preload="metadata"></video>
      </Reveal>
      <Reveal className="feature-body" delay="1">
        <Eyebrow>The Café</Eyebrow>
        <h2 className="display d-md">Swig &amp; swing, with the hills in view.</h2>
        <p className="lede">
          Sip a Billi Hu coffee or settle into a gourmet plate while the Aravallis sit
          on the horizon. A calm corner of Gurugram to slow down between shots —
          good, competent food and an ambience that lingers.
        </p>
        <div className="feature-tags">
          <span className="pill">Specialty coffee</span>
          <span className="pill">Gourmet dining</span>
          <span className="pill">Aravalli views</span>
        </div>
        <div style={{ marginTop: 34 }}>
          <a className="btn btn-ghost" href="#book" onClick={(e) => { e.preventDefault(); document.querySelector('#book').scrollIntoView({ behavior: 'smooth' }); }}>
            Plan your visit <Arrow />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
