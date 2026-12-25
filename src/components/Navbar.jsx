import { useEffect, useState } from 'react';
import { profile } from '../data/profile.jsx';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="brand" href="#top" aria-label="Mengistu Girma Zewudie — home">
          <span className="brand-mark">MG</span>
          <span className="brand-text">
            <strong>Mengistu Girma Zewudie</strong>
            <span>Senior Business Executive</span>
          </span>
        </a>

        <button
          className="menu-btn"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            className="nav-cta"
            href={profile.cvPath}
            download="Mengistu-Girma-Zewudie-CV.pdf"
            onClick={() => setOpen(false)}
          >
            Download CV <span aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
