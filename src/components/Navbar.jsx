import { useEffect, useState } from 'react';
import { profile } from '../data.js';

const navLinks = [
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'journey', label: 'Journey' },
  { id: 'work', label: 'Works' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offsets = navLinks
        .map((link) => {
          const el = document.getElementById(link.id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { id: link.id, top: rect.top };
        })
        .filter(Boolean);

      const current = offsets.filter((item) => item.top <= 180).pop();
      setActive(current ? current.id : '');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`topbar ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
      <div className="wrap topbar-inner">
        <a href="#top" className="brand">
          {profile.name}
        </a>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${active === link.id ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
