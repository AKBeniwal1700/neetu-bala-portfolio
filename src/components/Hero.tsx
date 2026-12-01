import { ArrowDown, BookOpen, Download, MapPin, Printer } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Hero() {
  const { profile, resume } = portfolioData;

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__label">
            <BookOpen size={14} aria-hidden="true" />
            <span>{profile.roleLabel}</span>
          </p>

          <h1 className="hero__title">{profile.name}</h1>
          <p className="hero__headline">{profile.headline}</p>
          <p className="hero__description">{profile.heroDescription}</p>

          <div className="hero__meta">
            <span className="hero__meta-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
            <span className="hero__meta-divider" aria-hidden="true" />
            <span className="hero__meta-item">B.Lib.I.Sc. (First Division) • M.A. Economics</span>
          </div>

          <div className="hero__actions">
            {resume.available ? (
              <a
                href={resume.path}
                download={resume.downloadFilename}
                className="btn btn-primary"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="btn btn-primary"
              >
                <Printer size={17} aria-hidden="true" />
                <span>Print / Save CV</span>
              </button>
            )}

            <a href="#about" className="btn btn-secondary">
              <span>Explore Portfolio</span>
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__portrait-frame">
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              className="hero__portrait-img"
            />
            <div className="hero__bookplate">
              <span className="hero__bookplate-label">EX LIBRIS</span>
              <span className="hero__bookplate-name">{profile.name}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
