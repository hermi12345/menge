import { profile } from '../data/profile.jsx';

// Sticky bottom action bar — visible on mobile/tablet only (see styles.css).
export default function MobileCTA() {
  return (
    <nav className="mobile-cta" aria-label="Quick actions">
      <a className="mobile-cta-btn" href={profile.phoneHref} aria-label={`Call ${profile.phoneDisplay}`}>
        <span aria-hidden="true">☎</span> Call
      </a>
      <a
        className="mobile-cta-btn mobile-cta-btn-gold"
        href={profile.cvPath}
        download="Mengistu-Girma-Zewudie-CV.pdf"
      >
        <span aria-hidden="true">↓</span> Download CV
      </a>
      <a
        className="mobile-cta-btn"
        href={profile.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Message on WhatsApp"
      >
        <span aria-hidden="true">✆</span> WhatsApp
      </a>
    </nav>
  );
}
