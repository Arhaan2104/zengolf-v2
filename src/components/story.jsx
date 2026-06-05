/* story.jsx — intro statement · stats · the range (facility grid) */
import { Reveal, Eyebrow } from './lib.jsx';

const IMG = (n) => `https://zengolf.in/wp-content/uploads/2025/06/${n}`;
const FACILITIES = [
  { t: "Well-defined Target Greens", img: IMG("Well-defined-target-greens.jpg"), span: "fc-6" },
  { t: "Natural Turf Bays",          img: IMG("Natural-turf-bays.jpg"),          span: "fc-6" },
  { t: "Artificial Turf Bays",       img: "https://zengolf.in/wp-content/uploads/2025/04/7c277b23-e8c0-4803-8c6f-ffb2ec3a8df3.jpg", span: "fc-4" },
  { t: "Challenge Bays",             img: IMG("Challenge-bays.jpg"),             span: "fc-4" },
  { t: "Practice Bunkers",           img: IMG("Practice-bunkers.jpg"),           span: "fc-4" },
  { t: "Max Distance — 330 Yards",   stat: true,                                          span: "fc-6" },
  { t: "Separate Area for Pros",     img: IMG("Seperate-area-for-pros.jpg"),     span: "fc-3" },
  { t: "Putting & Chipping",         img: IMG("Putting-and-chipping.jpg"),       span: "fc-3" },
];

export function Intro() {
  return (
    <section className="intro sec-pad" id="story">
      <div className="wrap">
        <Reveal><Eyebrow className="center">Welcome to Zen Golf</Eyebrow></Reveal>
        <Reveal delay="1">
          <h2 className="display d-lg">
            More than a driving range — a sanctuary where
            <span className="serif-italic"> mindfulness </span>
            meets the game.
          </h2>
        </Reveal>
        <Reveal delay="2">
          <p className="lede">
            Born in Gurugram amidst nature and calm, Zen Golf is a place for self-discovery,
            community, and celebration. From coaching to gourmet dining, events to corporate
            escapes — a holistic lifestyle wrapped in the spirit of Zen.
          </p>
        </Reveal>
        <Reveal delay="3">
          <div className="pill-row">
            <span className="pill"><b>Golf</b>, gourmet &amp; gatherings — all in one serene space</span>
            <span className="pill">From <b>first-timers</b> to <b>pros</b>, everyone finds their zone</span>
          </div>
        </Reveal>
        <Reveal delay="3"><div className="intro-rule"></div></Reveal>
      </div>
    </section>
  );
}

export function Stats() {
  const data = [
    { n: "11", u: "acres", l: "Of natural greens & open sky" },
    { n: "330", u: "yds", l: "Maximum fairway distance" },
    { n: "18", u: "lessons", l: "One-to-one with certified coaches" },
    { n: "7", u: "days", l: "Open 6 AM – 9 PM, every day" },
  ];
  return (
    <section className="stats">
      <div className="wrap-wide">
        <div className="stats-grid">
          {data.map((s, i) => (
            <Reveal key={i} className="stat" delay={String(i)}>
              <b>{s.n}{s.u && <span className="u">{s.u}</span>}</b>
              <span>{s.l}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Range() {
  return (
    <section className="range sec-pad" id="range">
      <div className="wrap-wide">
        <div className="two-col">
          <div>
            <Reveal><Eyebrow>The Range</Eyebrow></Reveal>
            <Reveal delay="1">
              <h2 className="display d-md">
                Eleven acres of greens, with the
                <span className="serif-italic"> Aravalli hills </span>
                as your backdrop.
              </h2>
            </Reveal>
          </div>
          <Reveal delay="2" className="rangeText">
            <p className="lede">
              Every surface, every bay, every target is built so you can practise
              almost any shot you can visualise — whether you are finding your first
              swing or sharpening a low handicap.
            </p>
          </Reveal>
        </div>

        <div className="fac-grid">
          {FACILITIES.map((f, i) => (
            f.stat ? (
              <Reveal key={f.t} className={`fac fac-stat ${f.span}`} delay={String(i % 3)}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <div className="fac-stat-in">
                  <span className="fs-eyebrow">The long game</span>
                  <b>330<i>yd</i></b>
                  <span className="lbl">Maximum fairway distance</span>
                </div>
              </Reveal>
            ) : (
              <Reveal key={f.t} className={`fac ${f.span}`} delay={String(i % 3)}>
                <img src={f.img} alt={f.t} loading="lazy" />
                <div className="fac-cap">
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{f.t}</h3>
                </div>
              </Reveal>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
