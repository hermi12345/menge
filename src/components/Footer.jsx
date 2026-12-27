import { profile } from '../data/profile.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 16 }}>
              <span className="brand-mark">MG</span>
              <span className="brand-text">
                <strong style={{ color: '#fff' }}>{profile.name}</strong>
                <span>{profile.title}</span>
              </span>
            </div>
            <p style={{ maxWidth: 380 }}>
              {profile.title} | {profile.titleLine}. {profile.specialisation}.
            </p>
            <p>
              <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
              <br />
              <a href={profile.emailHref}>{profile.email}</a>
            </p>
          </div>

          <div>
            <h3>Explore</h3>
            <ul className="footer-links">
              <li><a href="#about">About</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#expertise">Expertise</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#credentials">Credentials</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3>For Employers</h3>
            <ul className="footer-links">
              <li>
                <a href={profile.cvPath} download="Mengistu-Girma-Zewudie-CV.pdf">
                  ↓ Download Full CV (PDF)
                </a>
              </li>
              <li><a href="#experience">General Manager · Industrial Leadership</a></li>
              <li><a href="#credentials">Education &amp; Languages</a></li>
              <li><a href="#contact">References available on request</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {profile.name}. All rights reserved.</span>
          <span>{profile.location} · {profile.rolesLine}</span>
        </div>
      </div>
    </footer>
  );
}
