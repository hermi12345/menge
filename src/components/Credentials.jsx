import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import { education, languages } from '../data/profile.jsx';

export default function Credentials() {
  const [inView, setInView] = useState(false);
  const langRef = useRef(null);

  useEffect(() => {
    const el = langRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section exp-section" id="credentials">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Education &amp; Languages</span>
            <h2>
              Credentials &amp; <span className="gold">Capabilities</span>
            </h2>
            <p className="lead">
              Engineering rigor from Mekelle University, commercial strategy from St. Mary’s 
              and five languages for leading diverse teams across Ethiopia and beyond.
            </p>
          </div>
        </Reveal>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 20 }}>
            {education.map((item, index) => (
              <Reveal key={item.degree} delay={index * 120}>
                <article className="edu-card">
                  <div className="edu-badge" aria-hidden="true">
                    {index === 0 ? 'MBA' : 'BSc'}
                  </div>
                  <div>
                    <div className="edu-period">{item.period}</div>
                    <h3 style={{ margin: '6px 0 2px' }}>{item.degree}</h3>
                    <p>
                      {item.field} · <strong style={{ color: 'var(--ink)' }}>{item.institution}</strong>
                      <br />
                      {item.location}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={160}>
              <div
                style={{
                  background: 'var(--navy)',
                  borderRadius: 18,
                  padding: '26px 28px',
                  color: '#dbe6f2',
                }}
              >
                <h3 style={{ color: '#fff', marginBottom: 8 }}>References</h3>
                <p style={{ margin: 0 }}>
                  Professional references  including former COOs, board members and plant
                  directors are available on request.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div ref={langRef} style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 18, padding: '30px 28px' }}>
              <h3 style={{ marginBottom: 20 }}>Languages</h3>
              {languages.map((lang) => (
                <div className="lang-row" key={lang.name}>
                  <div className="lang-top">
                    <span style={{ color: 'var(--ink)' }}>{lang.name}</span>
                    <span>{lang.level}</span>
                  </div>
                  <div className="lang-bar" role="img" aria-label={`${lang.name}: ${lang.level}`}>
                    <div
                      className="lang-fill"
                      style={{ width: inView ? `${lang.percent}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
              <p style={{ color: 'var(--muted)', fontSize: '.92rem', marginTop: 20, marginBottom: 0 }}>
                Working across Amharic, Afaan Oromo and English daily  with conversational
                Tigrigna and Turkish supporting teams and partners in diverse regions and
                international supply relationships.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
