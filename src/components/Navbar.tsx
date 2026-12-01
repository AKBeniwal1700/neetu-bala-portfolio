import { useEffect, useState } from 'react';
import { Download, Menu, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Qualifications', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" aria-label="Neetu Bala Home">
          <span className="navbar__monogram" aria-hidden="true">
            {portfolioData.profile.monogram}
          </span>
          <span className="navbar__name">{portfolioData.profile.name}</span>
        </a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="navbar__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          {portfolioData.resume.available ? (
            <a
              href={portfolioData.resume.path}
              download={portfolioData.resume.downloadFilename}
              className="btn btn-primary navbar__resume-btn"
            >
              <Download size={16} aria-hidden="true" />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-secondary navbar__resume-btn"
              title="Print or save profile as PDF"
            >
              <Printer size={16} aria-hidden="true" />
              <span>Print CV</span>
            </button>
          )}

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <nav className="container navbar__mobile-links">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="navbar__mobile-link"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            ))}
            {portfolioData.resume.available ? (
              <a
                href={portfolioData.resume.path}
                download={portfolioData.resume.downloadFilename}
                className="btn btn-primary navbar__mobile-cta"
                onClick={handleLinkClick}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-secondary navbar__mobile-cta"
                onClick={() => {
                  handleLinkClick();
                  window.print();
                }}
              >
                <Printer size={16} aria-hidden="true" />
                <span>Print Profile / Save PDF</span>
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
