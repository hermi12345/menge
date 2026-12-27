import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { profile } from '../data/profile.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General Manager opportunity', message: '' });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `Hello ${profile.name},\n\n${form.message}\n\n— ${form.name} (${form.email})`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Get in Touch</span>
            <h2>
              Let’s Build a <em style={{ color: 'var(--gold-deep)', fontStyle: 'italic' }}>Stronger Tomorrow.</em>
            </h2>
            <p className="lead">
              Open to senior leadership opportunities as General Manager 
              particularly in manufacturing, FMCG and industrial operations. I would welcome the
              opportunity to discuss how I can contribute to your organisation’s objectives.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <div>
              <div className="contact-card">
                <span className="ic" aria-hidden="true">☎</span>
                <div>
                  <strong>Phone</strong>
                  <a className="detail" href={profile.phoneHref}>
                    {profile.phoneDisplay}
                  </a>
                  <br />
                  <a className="detail" href={profile.whatsappHref} target="_blank" rel="noreferrer">
                    Message on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <span className="ic" aria-hidden="true">✉</span>
                <div>
                  <strong>Email</strong>
                  <a className="detail" href={profile.emailHref}>
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <span className="ic" aria-hidden="true">👔</span>
                <div>
                  <strong>LinkedIn</strong>
                  <a className="detail" href={profile.linkedin} target="_blank" rel="noreferrer">
                    {profile.linkedinDisplay} →
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <span className="ic" aria-hidden="true">⌖</span>
                <div>
                  <strong>Location</strong>
                  <span>{profile.location}</span>
                </div>
              </div>

              <div className="contact-card">
                <span className="ic" aria-hidden="true">⬇</span>
                <div>
                  <strong>Full CV</strong>
                  <a className="detail" href={profile.cvPath} download="Mengistu-Girma-Zewudie-CV.pdf">
                    Download CV (PDF) →
                  </a>
                  <br />
                  <span style={{ fontSize: '.88rem' }}>References available on request.</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 style={{ marginBottom: 18 }}>Send a Message</h3>
              <div className="form-row">
                <div>
                  <label htmlFor="cf-name">Your Name *</label>
                  <input id="cf-name" required value={form.name} onChange={update('name')} placeholder="Full name" />
                </div>
                <div>
                  <label htmlFor="cf-email">Your Email *</label>
                  <input id="cf-email" type="email" required value={form.email} onChange={update('email')} placeholder="you@company.com" />
                </div>
              </div>

              <label htmlFor="cf-subject">Subject</label>
              <select id="cf-subject" value={form.subject} onChange={update('subject')}>
                <option>General Manager opportunity</option>
                <option>Advisory / consulting engagement</option>
                <option>Speaking / media invitation</option>
                <option>Other</option>
              </select>

              <label htmlFor="cf-message">Message *</label>
              <textarea
                id="cf-message"
                required
                rows="5"
                value={form.message}
                onChange={update('message')}
                placeholder="Tell me about the role or opportunity…"
              />

              <button type="submit" className="btn btn-navy" style={{ width: '100%', justifyContent: 'center' }}>
                Send via Email →
              </button>
              
              <p className="form-note">
                Note: This button opens your default email application. If you don't have one configured, please email directly at {profile.email}
              </p>

              {sent && (
                <div className="form-success" role="status">
                  ✓ Thank you  your message is ready in your email app.
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
