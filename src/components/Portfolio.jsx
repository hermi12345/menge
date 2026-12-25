import { useCallback, useEffect, useMemo, useState } from 'react';
import Reveal from './Reveal.jsx';
import { portfolio, portfolioFilters } from '../data/profile.jsx';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null); // index into visible list

  const visible = useMemo(
    () => (filter === 'All' ? portfolio : portfolio.filter((item) => item.category === filter)),
    [filter]
  );

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir) => {
      setLightbox((current) => {
        if (current === null) return current;
        return (current + dir + visible.length) % visible.length;
      });
    },
    [visible.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? visible[lightbox] : null;

  return (
    <section className="section" id="portfolio">
      <div className="container">
        <Reveal>
          <div className="section-head center">
            <span className="eyebrow">In the Field</span>
            <h2>
              Portfolio On Site, <span className="gold">In the Plant</span>
            </h2>
            <p className="lead">Quarries, factories and site offices across Ethiopia.</p>
          </div>
        </Reveal>

        <div className="filters" style={{ justifyContent: 'center' }} aria-label="Filter portfolio">
          {portfolioFilters.map((name) => (
            <button
              key={name}
              type="button"
              className={`filter-btn ${filter === name ? 'active' : ''}`}
              onClick={() => {
                setFilter(name);
                setLightbox(null);
              }}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="port-grid">
          {visible.map((item, index) => (
            <Reveal key={item.src} delay={(index % 3) * 80}>
              <button
                type="button"
                className="port-card"
                onClick={() => setLightbox(index)}
                aria-label={`Enlarge photo: ${item.title}`}
              >
                <img src={item.src} alt={item.caption} loading="lazy" />
                <span className="port-body">
                  <span className="port-cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={close}>
          <button type="button" className="lb-close" onClick={close} aria-label="Close">
            ✕
          </button>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.caption} />
            <div className="lightbox-body">
              <span className="port-cat">{current.category}</span>
              <h3 style={{ marginTop: 6 }}>{current.title}</h3>
              <p>{current.caption}</p>
              <div className="lb-controls">
                <button type="button" className="lb-btn" onClick={() => step(-1)}>
                  ← Previous
                </button>
                <button type="button" className="lb-btn" onClick={() => step(1)}>
                  Next →
                </button>
                <span style={{ color: 'var(--muted)', fontSize: '.9rem' }}>
                  {(lightbox ?? 0) + 1} / {visible.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
