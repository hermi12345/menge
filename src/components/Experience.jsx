import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { experience, experienceFilters } from '../data/profile.jsx';

export default function Experience() {
  const [filter, setFilter] = useState('All');
  const visible =
    filter === 'All' ? experience : experience.filter((job) => job.category === filter);

  return (
    <section className="section exp-section" id="experience">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Career Journey</span>
            <h2>
              Professional <span className="gold">Experience</span>
            </h2>
            <p className="lead">
              Eighteen years across six sectors  from shift engineering at Fincha Sugar Factory to
              directing quarries, factories and a national coffee &amp; beverage portfolio.
            </p>
          </div>
        </Reveal>

        <div className="filters" role="tablist" aria-label="Filter experience by category">
          {experienceFilters.map((name) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={filter === name}
              className={`filter-btn ${filter === name ? 'active' : ''}`}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="timeline">
          {visible.map((job) => (
            <Reveal key={`${job.role}-${job.company}`}>
              <article className="tl-item">
                <div className="tl-top">
                  <div>
                    <h3>{job.role}</h3>
                    <div className="tl-company">{job.company}</div>
                    <div className="tl-sector">
                      {job.sector} · {job.location}
                    </div>
                  </div>
                  <span className="tl-period">{job.period}</span>
                </div>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="tags">
                  {job.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
