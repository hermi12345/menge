import { useEffect, useState } from 'react';
import { profile, stats } from '../data/profile.jsx';

function useCounter(target, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

const statIcons = [
  <path key="i" d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
  <path key="i" d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3zM9 12l2 2 4-4" />,
  <path key="i" d="M12 2l2.4 6.9L21 11l-6.6 2.1L12 20l-2.4-6.9L3 11l6.6-2.1L12 2zM19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z" />,
  <path key="i" d="M3 21h18M5 21V5m14 16V5M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1" />,
];

function StatCard({ stat, index }) {
  const value = useCounter(stat.value);
  return (
    <div className="stat-bar-item">
      <span className="stat-bar-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">{statIcons[index % statIcons.length]}</svg>
      </span>
      <div>
        <div className="stat-bar-num">
          {value}
          <em>{stat.suffix}</em>
        </div>
        <div className="stat-bar-label">{stat.label}</div>
        <div className="stat-bar-sub">{stat.sub}</div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner container">
        <div className="hero-text">
          <span className="eyebrow">Strategy / Operations / Results</span>
          <h1>
            Industrial
            <br />
            Leadership
            <br />
            for What’s <em>Next.</em>
          </h1>
          <p className="hero-title-line">
            {profile.name} — {profile.title} | {profile.titleLine}
          </p>
          <p className="hero-sub">
            {profile.specialisation}. Trusted leadership across coffee FMCG, mining, sugar,
            petrochemicals and textiles today, and for what’s next.
          </p>

          <div className="hero-actions">
            <a className="btn btn-gold" href={profile.cvPath} download="Mengistu-Girma-Zewudie-CV.pdf">
              Download CV <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-play" href="#experience">
              <span className="play-dot" aria-hidden="true">▶</span> Explore Experience
            </a>
          </div>

          <p className="hero-meta">
            {profile.rolesLine} · <a href={profile.phoneHref}>{profile.phoneDisplay}</a> ·{' '}
            <a href={profile.emailHref}>{profile.email}</a>
          </p>
        </div>

        <div className="hero-media">
          <img
            src="./images/ai-ceo-portrait.jpg"
            alt="Professional studio portrait of Mengistu Girma Zewudie in a navy suit"
          />
          <div className="hero-media-words" aria-hidden="true">
            <span>Operations</span>
            <span>Performance</span>
            <span>Results</span>
          </div>
          <div className="hero-media-caption">
            <strong>GM — Great Abyssinia PLC</strong>
            <span>More than production. A stronger performance.</span>
          </div>
        </div>
      </div>

      <div className="container hero-stats-wrap">
        <div className="stat-bar" aria-label="Career snapshot">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
