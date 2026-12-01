import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name">{portfolioData.profile.name}</p>
          <p className="footer__role">{portfolioData.profile.title}</p>
        </div>

        <nav className="footer__links" aria-label="Footer Navigation">
          <a href="#about">About</a>
          <a href="#education">Qualifications</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer__right">
          <p className="footer__copy">
            &copy; {currentYear} {portfolioData.profile.name}. All rights reserved.
          </p>
          <a href="#top" className="footer__top-btn" aria-label="Back to top">
            <ArrowUp size={16} aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
