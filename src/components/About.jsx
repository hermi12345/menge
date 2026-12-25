import Reveal from './Reveal.jsx';
import { profile } from '../data/profile.jsx';

const highlights = [
  'Multi-site operations, plant expansions, installations and commissioning — from quarry to factory floor.',
  'Cost-reduction and performance-improvement programmes that build cohesive, high-performing teams.',
  'Engineering rigor (BSc Mechanical Engineering) combined with commercial strategy (MBA).',
  'Governance and reporting to boards, committees and group executive management.',
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <div className="about-media">
              <div className="exp-chip">
                <strong>18+</strong>
                <span>Years of leadership</span>
              </div>
              <img
                className="main"
                src="./images/ai-industrial-leader.jpg"
                alt="Mengistu Girma Zewudie in a manufacturing plant holding a hard hat, beside granite slabs"
                loading="lazy"
              />
              <img
                className="small"
                src="./images/with-granite-slab.jpg"
                alt="Mengistu Girma Zewudie smiling beside a large polished granite slab"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">Professional Profile</span>
            <h2>
              From plant engineering to <span className="gold">General Manager</span>
            </h2>
            <p className="lead">
              Senior business executive with 18+ years of progressive leadership in heavy
              manufacturing, FMCG and industrial operations, advancing from plant engineering to
              General Manager.
            </p>
            <p style={{ color: 'var(--muted)' }}>
              Proven record of directing multi-site operations, plant expansions and installations,
              cost-reduction programmes and large-scale industrial projects  with a consistent
              focus on workforce optimisation, technical innovation and alignment of operations
              with strategic goals. Currently leading the coffee FMCG and beverage portfolio at
              Great Abyssinia PLC. Combines a BSc in Mechanical Engineering with an MBA to bridge
              technical rigor and commercial strategy, building cohesive, high-performing teams
              and strengthening the systems that drive efficiency, quality, safety and profitability.
            </p>

            <ul className="checklist">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="signature">
              <div className="name">Mengistu Girma Zewudie</div>
              <div className="role">{profile.title} | {profile.titleLine}</div>
              <div style={{ color: 'var(--muted)', marginTop: 6 }}>
                {profile.rolesLine} · {profile.location}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="at-a-glance" aria-label="At a glance">
            <div className="glance">
              <strong>18+ yrs</strong>
              <span>Heavy manufacturing, FMCG &amp; industrial operations</span>
            </div>
            <div className="glance">
              <strong>6</strong>
              <span>Sectors: sugar, mining, beverages, petrochemicals, textiles &amp; coffee</span>
            </div>
            <div className="glance">
              <strong>5</strong>
              <span>Languages: Amharic, Afaan Oromo, English, Tigrigna &amp; Turkish</span>
            </div>
            <div className="glance">
              <strong>5</strong>
              <span>Companies served concurrently in an advisory &amp; technical-support portfolio</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
