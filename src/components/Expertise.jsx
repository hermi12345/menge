import Reveal from './Reveal.jsx';
import { competencies } from '../data/profile.jsx';

const icons = [
  <path key="i" d="M4 20V10m6 10V4m6 16v-8m4 8V7" />,
  <path key="i" d="M12 2v20M17 6.5C17 5 15 4 12 4s-5 1.2-5 3 2 2.7 5 3.3 5 1.4 5 3.2-2 3-5 3-5-1.3-5-3" />,
  <path key="i" d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />,
  <path key="i" d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h20M16 8h4v13M8 7h4m-4 4h4m-4 4h4" />,
  <path key="i" d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  <path key="i" d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3zM9 12l2 2 4-4" />,
  <path key="i" d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M9 8h6M9 12h6M9 16h4" />,
  <path key="i" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
];

const cardImages = [
  './images/granite-yard-visit.jpg',
  './images/site-office-planning.jpg',
  './images/mining-site-group.jpg',
  './images/plant-machinery-team.jpg',
  './images/plant-team-group.jpg',
  './images/team-discussion.jpg',
  './images/with-granite-slab.jpg',
  './images/factory-team-group.jpg',
];

export default function Expertise() {
  return (
    <section className="section expertise-section" id="expertise">
      <div className="container">
        <Reveal>
          <div className="exp-head">
            <div>
              <span className="eyebrow">Our Expertise</span>
              <h2>
                Focused Expertise.
                <br />
                Real-World Impact.
              </h2>
            </div>
            <div className="exp-head-side">
              <p>
                From plant strategy to production, maintenance, quality and people practical,
                hands on leadership with a personal approach.
              </p>
              <a className="text-link" href="#experience">
                View Full Experience <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="expertise-grid">
          {competencies.map((item, index) => (
            <Reveal key={item.title} delay={(index % 4) * 90}>
              <a className="exp-card" href="#experience" aria-label={`${item.title} — see experience`}>
                <img src={cardImages[index]} alt="" loading="lazy" aria-hidden="true" />
                <span className="exp-card-shade" aria-hidden="true" />
                <span className="exp-card-body">
                  <span className="exp-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">{icons[index % icons.length]}</svg>
                  </span>
                  <strong>{item.title}</strong>
                  <span className="exp-card-text">{item.text}</span>
                  <span className="exp-arrow" aria-hidden="true">→</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
