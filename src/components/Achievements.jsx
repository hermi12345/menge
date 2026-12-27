import Reveal from './Reveal.jsx';
import { achievements, strengths } from '../data/profile.jsx';

export default function Achievements() {
  return (
    <section className="section split-section" id="achievements">
      <div className="container">
        <div className="split-grid">
          <Reveal>
            <div className="split-media">
              <img
                src="./images/plant-machinery-team.jpg"
                alt="Mengistu Girma Zewudie with the technical team in front of a new Gaspari polishing line"
                loading="lazy"
              />
              <div className="split-media-label" aria-hidden="true">
                <span>Experience</span>
                <span>Integrity</span>
                <span>Results</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="split-text">
              <span className="eyebrow">Why Work With Me</span>
              <h2>
                An Operator Built
                <br />
                Around Execution.
              </h2>
              <p>
                I combine deep engineering expertise with a hands on, people first approach 
                delivering clear plans, disciplined budgets and lasting operational results.
              </p>
              <p style={{ color: 'var(--muted)' }}>
                Corporate reporting to boards and group executives, with production planning,
                preventive maintenance and quality systems that keep plants running at standard.
              </p>
              <a className="btn btn-gold" href="#about">
                Learn More <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <figure className="split-quote">
              <blockquote>
                “Decisive leadership. Cost discipline. Cohesive teams delivering efficiency,
                quality, safety and profitability, every shift.”
              </blockquote>
              <figcaption>— Leadership Approach</figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal>
          <div className="section-head" style={{ marginTop: 72 }}>
            <span className="eyebrow">Track Record</span>
            <h2>Selected Achievements</h2>
          </div>
        </Reveal>

        <div className="ach-grid-light">
          {achievements.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="ach-card-light">
                <div className="ach-num-light">{String(index + 1).padStart(2, '0')}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 style={{ marginTop: 52, marginBottom: 18 }}>Key Strengths</h3>
        </Reveal>
        <div className="strength-strip">
          {strengths.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <div className="strength-chip">
                <span className="mark" aria-hidden="true">{index + 1}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
